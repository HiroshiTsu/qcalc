// fix/persist-words-221 (2.2.1, UP-1 and UP-2 of handoff/reviews/qcalc-impl3-221.md; the owner's rule of 12-22): in the same number format
// what is kept and read is what was typed, letter by letter; only another format changes it, and then not words, dates and notes after "//".
//   PW-01  every key registered as an expression or a table of typed texts, in the number format of each of the 10 languages: words, dates,
//          versions, grouped numbers and expressions kept, read by a new page, kept and read again: the same texts (with ab9aecb1 the cell
//          "Brot, Käse" of the notes was "Brot; Käse", 22.12.2026 was 22,12,2026)
//   PW-02  the same values as 2.2.0 kept them (as typed, with no format): read the same, twice
//   PW-03  another format: the numbers of the notes, the forms and the graph are written in it; words, dates, versions, comments and notes
//          after "//" stay; "//" before a number is the engine's whole division (7,5 // 2,5) and is written in it; and back: as typed
//   PW-04  a value 2.2.0 kept is given the format of the first start: another format chosen before its tool was opened writes it in that one
//          (x^2 + 1,5 was read as x^2 + 1 and 5); a value kept since is not written again at a start
//   PW-06  one key that cannot be read at that start does not leave out the others (PW-b of the review of QCalc実装2)
//   PW-07  (PW-a) a cell the page works out (Preis · 1,5; Preis 1,5; EUR2,50; 6,000 made of pieces): the text sent to the engine is the same
//          after another number format
//   PW-08  whether a cell is words is decided in one place (QalcCore.persist.cellWord)
//   PW-05  the format changed on the page (formBefore, formAfter): as PW-03
// PW-01, PW-03, PW-04 and PW-05 fail on ab9aecb1. The engine is a stand-in (the harness of k4-fresh-persist.cjs); with the app's engine:
// tests/ui/test-upgrade221.js.
// node --test tests/refactor/persist-words-221.cjs, on another tree: node tests/refactor/persist-words-221.cjs <tree> (tests/lib/tree.cjs)
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf(), root = tree.at('app/assets');
const page = tree.list('page/app', '.js').map((f) => tree.read('page/app', f)).join('');
const core = Object.fromEntries(tree.list('core/src', '.ts').map((f) => [f.split('.')[0], require(tree.at('core/src', f))]));
const vmCode = fs.readFileSync(path.join(__dirname, '..', 'lib', 'page-vm.cjs'), 'utf8')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('getItem: (k) => (', 'getItem: (k) => (refuse(k) ? null : ')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s; s.__values=values;');
let refused = ''; // (PW-06: the key whose reading throws)
const refuse = (k) => { if (k === refused) throw new Error(k + ' is not read'); return false; };
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module', 'refuse'])(require, page, core, {}, refuse);
const plain = (v) => JSON.parse(JSON.stringify(v));
const hook = `
engineReady = true;
window.qa = { S, store, normalizeExpr, formatProblem, values: window.__values, persist: store.persist.bind(store), kept: store.kept.bind(store), form: () => store.form(), formDrafts, applyNumFmt,
  formBefore: store.formBefore.bind(store), formAfter: store.formAfter.bind(store) };`;
const setup = (numfmt, more, locale) => pageVm(root, locale || 'en-US', numfmt, 'en', [], hook, more || {});
const jsonOf = (line) => JSON.parse(String(line).replace(/^\u0001g\d+\u0001/, ''));
// what a page kept, as the next start reads it (but the settings: setup gives the format)
const keptOf = (q) => { const out = {}; for (const [k, l] of q.values) if (k.indexOf('qalc.') === 0 && k !== 'qalc.settings') { try { out[k] = jsonOf(l); } catch (e) { /* (a deletion) */ } } return out; };

const LANGS = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', ko: 'ko-KR', 'zh-Hant': 'zh-TW', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID' };
const TEXTS = ['Brot, Käse', 'りんご、パン', 'a; b', '22.12.2026', '1/12/2026', '2026-12-22', 'Version 2.2', 'v2.2.1', '10.20.30.40', '1.234.567,89', '1,234,567.89', '1 234 567,5', '1\u202f234,5', '1.234', '1,234',
  '1,5', '1.5', ',5', '.5', '1,', '1.', '1,5e3', 'EUR 2,50', '2.5 km', 'x^2 + 1,5', 'x^2 + 1.5', 'max(1,5; 2)', 'max(1.5, 2)', 'max(a, b)', 'f(x,y)', '[1,5 2; 3 4]', '[1;2]', '7,5 // 2,5', '3 // Mai, Juni',
  '# Kosten, 1.5; 2,5', '// a, 1.5', '"a, b" 1,5', '5\'3"', 'sin(x)\nx^2/10, 2', '', ' ', '#1 * 1,5', '０，５'];
// (a key of a pattern, qalc.it.*: one of its keys, qalc.it.x)
const PAGE = Object.fromEntries(Object.entries(core.persist.PAGE_KEYS).map(([k, e]) => [k.replace('*', 'x'), e]));
const TYPED = Object.keys(PAGE).filter((k) => (PAGE[k].kind === 'expr' || PAGE[k].kind === 'table') && !PAGE[k].own);
// a value for a key with a text at each of its paths ("*" as a list, or a record with a name)
const at = (v, parts, x, list) => {
  if (!parts.length) return x;
  const [h, ...rest] = parts, name = h === '*' ? (list ? 0 : 'k') : h, o = v === undefined ? (h === '*' && list ? [] : {}) : v;
  o[name] = at(o[name], rest, x, list);
  return o;
};
const valueOf = (key, x, list) => { if (PAGE[key].kind === 'expr') return x; let v; for (const f of PAGE[key].fields) v = at(v, f.split('.'), x, list); return v; };
const cases = () => { const out = []; for (const k of TYPED) for (const x of TEXTS) for (const list of PAGE[k].kind === 'expr' ? [true] : [true, false]) out.push([k, x, valueOf(k, x, list)]); return out; };

test('PW-01 every expression and table of typed texts, in the 10 languages: kept and read twice, letter by letter', () => {
  assert.ok(TYPED.length >= 24, TYPED.length + ' keys');
  const nfs = new Set();
  for (const [l, locale] of Object.entries(LANGS)) {
    const q = setup('auto', {}, locale), f = q.form(), bad = [];
    nfs.add(f.nf);
    for (const [k, x, v] of cases()) {
      let now = v;
      for (let i = 0; i < 2; i++) { q.persist(k, now); now = plain(q.kept(k, null)); }
      if (JSON.stringify(now) !== JSON.stringify(v)) bad.push(k + ': ' + JSON.stringify(x));
    }
    assert.deepEqual(bad.slice(0, 8), [], l + ' (' + f.nf + '), ' + bad.length + ' of ' + cases().length);
  }
  assert.equal(nfs.size, 3, 'the three number formats: ' + JSON.stringify([...nfs]));
});
// ((12-23, RW-21) not the input field: 2.2.0 kept its engine's form, "a, b" for "a; b" typed with ",": test-walkfix221.js WF15b)
const OLD = TYPED.filter((k) => k !== 'qalc.draft');
test('PW-02 what 2.2.0 kept (as typed, with no format): read the same by two starts', () => {
  for (const locale of ['ja-JP', 'de-DE', 'fr-FR']) for (const x of TEXTS) {
    const old = Object.fromEntries(OLD.map((k) => [k, valueOf(k, x, k !== 'qalc.forms' && k !== 'qalc.it.x')]));
    const a = setup('auto', old, locale), b = setup('auto', keptOf(a), locale);
    // (a table the page itself writes again when it starts is compared at the texts given)
    for (const k of OLD) { assert.deepEqual(plain(a.kept(k, null)), old[k], locale + ' ' + k); assert.deepEqual(plain(b.kept(k, null)), old[k], locale + ' ' + k + ', the 2nd start'); }
  }
});
const notes = (lines, cells) => ({ memos: [{ id: 1, title: 'Mai, 1,5', lines, table: { cols: [{ n: 'a, b', f: '' }], rows: cells.map((c) => [c]) } }], cur: 1 });
const COMMA = notes(['a = 1,5', '# Kosten, 1,5', 'a * 2,5 // Mai, Juni', '7,5 // 2,5', '1.234.567,5 + 1'], ['Brot, Käse', '22.12.2026', 'am 22.12.2026, 8 Uhr', 'Version 2.2', 'v2.2.1', '1,5 EUR', 'EUR 2,50', '1.234,5', '2,5 * 3', 'Miete - 1,5', 'Preis · 1,5', 'Preis 1,5', 'EUR2,50', 'Preis > 1,5']);
const DOT = notes(['a = 1.5', '# Kosten, 1,5', 'a * 2.5 // Mai, Juni', '7.5 // 2.5', '1234567.5 + 1'], ['Brot, Käse', '22.12.2026', 'am 22.12.2026, 8 Uhr', 'Version 2.2', 'v2.2.1', '1.5 EUR', 'EUR 2.50', '1234.5', '2.5 * 3', 'Miete - 1.5', 'Preis · 1.5', 'Preis 1.5', 'EUR2.50', 'Preis > 1.5']);
test('PW-03 another number format: the numbers written in it; words, dates, versions, comments and notes after "//" stay', () => {
  const a = setup('comma');
  a.persist('qalc.notes', COMMA); a.persist('qalc.plot.exprs', 'x^2 + 1,5\nmax(x; 2,5)'); a.persist('qalc.forms', { int: { vals: { a: '0,5' } } });
  const b = setup('dot', keptOf(a));
  assert.deepEqual(plain(b.kept('qalc.notes', null)), DOT);
  assert.equal(b.kept('qalc.plot.exprs', ''), 'x^2 + 1.5\nmax(x, 2.5)');
  assert.equal(b.kept('qalc.forms', null).int.vals.a, '0.5');
  assert.deepEqual(plain(setup('comma', keptOf(a)).kept('qalc.notes', null)), COMMA, 'the first format again: as typed');
  // typed with "." and read with ",": dates and versions stay too; a word and a number are an expression (the owner's decision of 12-22, PW-a)
  const c = setup('dot');
  c.persist('qalc.notes', DOT);
  const back = JSON.parse(JSON.stringify(COMMA).replace('1.234.567,5', '1234567,5').replace('"1.234,5"', '"1234,5"').replace('Version 2.2', 'Version 2,2'));
  assert.deepEqual(plain(setup('comma', keptOf(c)).kept('qalc.notes', null)), back);
  assert.deepEqual(plain(setup('space', keptOf(c)).kept('qalc.notes', null)), back);
});
test('PW-07 every cell the page works out is sent to the engine the same after another number format; a cell that is words is words for both', () => {
  const TOKENS = ['Preis', 'EUR', '1,5', '2.2', '22.12.2026', '2,50', ' ', ' ', '·', '⋅', '×', '-', '+', '<', '%', '√', '²', '(', ')', ';', '/', '5', 'a', ':'];
  let seed = 7;
  // (15,000 for 6,000: 2.2.1, D-140, more of them are no expression, 5 +, ×2)
  const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n); };
  const made = Array.from({ length: 15000 }, () => Array.from({ length: 1 + rnd(5) }, () => TOKENS[rnd(TOKENS.length)]).join(''));
  const cells = COMMA.memos[0].table.rows.map((r) => r[0]).concat(['Preis · 1,5', 'Preis 1,5', 'EUR2,50', 'days(22.12.2026; 1,5)'], made);
  const a = setup('comma'), b0 = notes([], cells);
  a.persist('qalc.notes', b0);
  const b = setup('dot', keptOf(a)), now = plain(b.kept('qalc.notes', null)).memos[0].table.rows.map((r) => r[0]), bad = [];
  let worked = 0;
  cells.forEach((x, i) => {
    if (core.persist.cellWord(x)) { if (now[i] !== x) bad.push([x, now[i], 'words']); return; }
    if (a.formatProblem(x)) return; // (not an expression in "," either: the page says so)
    worked++;
    if (a.normalizeExpr(x) !== b.normalizeExpr(now[i])) bad.push([x, now[i], a.normalizeExpr(x), b.normalizeExpr(now[i])]);
  });
  assert.deepEqual(bad.slice(0, 6), [], bad.length + ' of ' + cells.length);
  assert.ok(worked > 1000, worked + ' worked out');
});
test('PW-08 a cell is words in one place: the page asks the core', () => {
  const q = setup('dot');
  for (const x of ['', 'りんご', '22.12.2026', 'Am 22.12.2026', 'v2.2.1', '# 5', '// 5']) assert.equal(core.persist.cellWord(x), true, x);
  for (const x of ['5', '#5', 'Version 2.2', 'Preis · 1,5', '1.234.567', '1.234.567,5', '22.12.2026 + 1', '(2.2.1)', '2026-12-22', '５個']) assert.equal(core.persist.cellWord(x), false, x);
  assert.ok(q && /const noteWord = \(s\) => QalcCore\.persist\.cellWord\(/.test(page));
});
test('PW-04 a value of 2.2.0 is given the format of the first start; a value kept since is not written again', () => {
  const old = { 'qalc.plot.exprs': 'x^2 + 1,5', 'qalc.plot.min': '-0,5', 'qalc.conv': { kind: 'Length', va: '1,5' }, 'qalc.notes': COMMA, 'qalc.stats': { cols: 1, rows: [['1,5']], fmt: ',.' } };
  const a = setup('comma', old), kept = keptOf(a), b = setup('dot', kept);
  assert.equal(b.kept('qalc.plot.exprs', ''), 'x^2 + 1.5');
  assert.equal(b.kept('qalc.plot.min', ''), '-0.5');
  assert.equal(b.kept('qalc.conv', null).va, '1.5');
  assert.deepEqual(plain(b.kept('qalc.notes', null)), DOT);
  assert.deepEqual(kept['qalc.stats'], old['qalc.stats'], 'a table with its own format is left as it is');
  const again = setup('comma', kept), lines = (q) => ['qalc.plot.exprs', 'qalc.conv', 'qalc.notes'].map((k) => /^\u0001g(\d+)/.exec(q.values.get(k)));
  assert.deepEqual(lines(again), [null, null, null], 'not written at the next start (no generation: as the test gave them)');
  assert.equal(setup('comma', { 'qalc.plot.exprs': 5 }).values.get('qalc.plot.exprs'), '5', 'a broken value is left as it is');
});
test('PW-06 a key that throws at the first start does not leave the keys after it without their format', () => {
  const old = { 'qalc.physics.own': [{ eq: '1,5' }], 'qalc.plot.exprs': 'x^2 + 1,5', 'qalc.conv': { kind: 'Length', va: '1,5' } };
  refused = 'qalc.physics.own';
  let a; try { a = setup('comma', old); } finally { refused = ''; }
  for (const k of ['qalc.plot.exprs', 'qalc.conv']) assert.match(a.values.get(k), /"kept":1/, k);
});
test('PW-05 the number format changed on the page: the drafts of the forms on screen as PW-03', () => {
  const a = setup('comma');
  a.formDrafts.int = { vals: { f: 'max(1,5; 2)', a: '0,5' }, dir: '' };
  const was = a.formBefore();
  a.S.numfmt = 'dot'; a.applyNumFmt(); a.formAfter(was);
  assert.deepEqual(plain(a.formDrafts.int.vals), { f: 'max(1.5, 2)', a: '0.5' });
  const is = a.formBefore();
  a.S.numfmt = 'space'; a.applyNumFmt(); a.formAfter(is);
  assert.deepEqual(plain(a.formDrafts.int.vals), { f: 'max(1,5; 2)', a: '0,5' });
});
