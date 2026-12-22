// fix/old-kept-guard-221 (2.2.1, T7 of appendix D of the refactoring plan): a new thing in what the page keeps must also be right for what an
// older version kept without it (UP-2: the number format kept since 2.2.1 did not reach what 2.2.0 had kept).
// tests/refactor/old-kept-221.json has every key the page keeps (core/src/persist.ts PAGE_KEYS: kind, typed texts, words, own format) and every part
// of a line of the history (core/src/history.ts ROW_KINDS), with the version it is from. 2.2.0 = as main ee35115e kept it.
//   OK-01  the page's registry and the list are the same: a key, a kind, a typed text or a part of a line added, changed or taken away stops here
//          until it is in the list, "since" the version it is in, with "old": the test that starts from what an older version kept ("file ID")
//   OK-02  what is newer than 2.2.0 names such a test, and the test is there
//   OK-03  the guard finds one put in: a key, a typed text, a part of a line, another kind, and one taken away
// Whether that test is enough is for the reviewer: this only stops a change nobody thought of.
// node --test tests/refactor/old-kept-221.cjs, on another tree: node tests/refactor/old-kept-221.cjs <tree>
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf();
const { PAGE_KEYS } = require(tree.at('core/src', 'persist.ts')), { ROW_KINDS } = require(tree.at('core/src', 'history.ts'));
const LIST = JSON.parse(fs.readFileSync(path.join(__dirname, 'old-kept-221.json'), 'utf8'));

// what decides how a kept value is read: { name: text }
const shapes = (keys, row) => Object.assign(
  Object.fromEntries(Object.entries(keys).map(([k, e]) => [k, [e.kind].concat(e.own ? ['own ' + e.own] : [], (e.fields || []).map((f) => f + (e.words && e.words[f] ? ' (words)' : ''))).join(', ')])),
  Object.fromEntries(Object.entries(row).map(([k, kind]) => ['line.' + k, kind])));
const differ = (now, list) => [].concat(
  Object.keys(now).filter((k) => !list[k]).map((k) => 'new: ' + k + ' (' + now[k] + ')'),
  Object.keys(now).filter((k) => list[k] && list[k].kept !== now[k]).map((k) => 'changed: ' + k + ' (' + list[k].kept + ' -> ' + now[k] + ')'),
  Object.keys(list).filter((k) => !now[k]).map((k) => 'gone: ' + k));
const newer = (v) => { const [a, b] = [v, '2.2.0'].map((x) => x.split('.').map(Number)); for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };

test('OK-01 what the page keeps is what the list says', () => {
  assert.deepEqual(differ(shapes(PAGE_KEYS, ROW_KINDS), LIST), [], 'put it in tests/refactor/old-kept-221.json with "since" and "old": a test that starts from what an older version kept');
});
test('OK-02 what is newer than 2.2.0 has a test from what an older version kept', () => {
  const bad = [];
  for (const [k, e] of Object.entries(LIST)) {
    if (!/^\d+\.\d+\.\d+$/.test(e.since || '')) { bad.push(k + ': no version'); continue; }
    if (!newer(e.since)) continue;
    const m = /^(tests\/\S+) (\S+)$/.exec(e.old || ''), file = m && path.join(__dirname, '..', '..', m[1]);
    if (!m || !fs.existsSync(file) || !new RegExp("['\"]" + m[2] + "[ '\"]").test(fs.readFileSync(file, 'utf8'))) bad.push(k + ': no test "' + (e.old || '') + '"');
  }
  assert.deepEqual(bad, []);
});
test('OK-03 the guard finds one put in', () => {
  const now = shapes(PAGE_KEYS, ROW_KINDS), list = Object.fromEntries(Object.entries(now).map(([k, kept]) => [k, { kept }]));
  const conv = PAGE_KEYS['qalc.conv'], found = (keys, row) => differ(shapes(Object.assign({}, PAGE_KEYS, keys), Object.assign({}, ROW_KINDS, row)), list);
  assert.deepEqual(found({}, {}), []);
  assert.deepEqual(found({ 'qalc.x': { kind: 'expr', part: 'settings' } }, {}), ['new: qalc.x (expr)']);
  assert.deepEqual(found({ 'qalc.conv': Object.assign({}, conv, { fields: conv.fields.concat('zz') }) }, {}), ['changed: qalc.conv (' + now['qalc.conv'] + ' -> ' + now['qalc.conv'] + ', zz)']);
  assert.deepEqual(found({}, { nf: 'text' }), ['new: line.nf (text)']);
  assert.deepEqual(found({}, { note: 'engine' }), ['changed: line.note (text -> engine)']);
  assert.deepEqual(differ(now, Object.assign({ 'qalc.old': { kept: 'text' } }, list)), ['gone: qalc.old']);
});
