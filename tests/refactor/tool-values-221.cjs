// fix/tool-code-221 (2.2.1, handoff/reviews/qcalc-impl4-all.md): values of the IT tools that were wrong without a word.
//   TV01  TM-1: 09:00 is not a time zone (it was −09:00), 2026-12-06T1811 is not a time (it was the offset −18:11); + - − as before
//   TV02  TM-2: a time that the clock leaves out at the start of summer time is refused (it was an hour early); the hours beside it as before
//   TV03  PB-1: a block with odd parity made by the tool is right for the tool, and one wrong bit is found, for every size
//   TV04  DT-1: the rules of a decision table with one action merge into one, also when that takes more than 20 merges
//   TV05  HK-1: the place of a key of many digits is exact
// node --test tests/refactor/tool-values-221.cjs, on another tree: node tests/refactor/tool-values-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const W = { document: { createElement: () => ({}), head: { append() { } } }, navigator: { language: 'en' }, TextEncoder, TextDecoder, Intl, URL };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-code.js', 'it-trace.js', 'it-algo.js', 'it-test.js', 'it-prac.js']) vm.runInContext(treeOf().read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: (x) => x, toDisplay: (x) => x, decSign: (x) => x });
const { code, algo, testd, prac } = W.QIT._;
const iso = (t, z) => new Date(prac.timeLine(t, prac.zoneOf(z)).ms).toISOString();
test('TV01 the sign of an offset', () => {
  for (const z of ['09:00', '0900', '100']) assert.throws(() => prac.zoneOf(z), z);
  assert.throws(() => iso('2026-12-06T1811', 'Asia/Tokyo'));
  for (const z of ['+09:00', 'UTC+9', 'Asia/Tokyo']) assert.equal(iso('2026-12-06 18:11', z), '2026-12-06T09:11:00.000Z');
  for (const z of ['-05:00', '−5', 'GMT-5']) assert.equal(iso('2026-12-06 18:11', z), '2026-12-06T23:11:00.000Z');
  for (const o of ['-05:00', '−0500']) assert.equal(iso('2026-12-06T18:11:00' + o, 'UTC'), '2026-12-06T23:11:00.000Z');
});
test('TV02 the hour left out', () => {
  assert.throws(() => iso('2026-03-08T02:30:00', 'America/New_York'));
  assert.equal(iso('2026-03-08T01:59:59', 'America/New_York'), '2026-03-08T06:59:59.000Z');
  assert.equal(iso('2026-03-08T03:00:00', 'America/New_York'), '2026-03-08T07:00:00.000Z');
  assert.equal(iso('2026-11-01T01:30:00', 'America/New_York'), '2026-11-01T05:30:00.000Z');
});
test('TV03 parity by row and column', () => {
  for (const odd of [false, true]) for (let r = 1; r <= 5; r++) for (let c = 1; c <= 5; c++) {
    const rows = Array.from({ length: r }, (_, i) => Array.from({ length: c }, (__, j) => (i * 3 + j * j + 1) % 2).join(''));
    const p = code.parityBlock(rows, odd), all = p.withRow.concat([p.colRow]), at = r + 'x' + c + (odd ? ' odd' : ' even');
    assert.deepEqual(JSON.parse(JSON.stringify(code.parityCheck(all, odd))), { badR: [], badC: [] }, at);
    for (let i = 0; i <= r; i++) for (let j = 0; j <= c; j++) {
      const e = all.map((x, k) => (k === i ? x.slice(0, j) + (x[j] === '1' ? '0' : '1') + x.slice(j + 1) : x));
      assert.deepEqual(JSON.parse(JSON.stringify(code.parityCheck(e, odd))), { badR: [i], badC: [j] }, at + ' ' + i + ',' + j);
    }
  }
});
test('TV04 one action, one rule', () => {
  for (const n of [3, 5, 6]) assert.equal(testd.dtMerge(Array.from({ length: 2 ** n }, (_, m) => ({ v: Array.from({ length: n }, (__, k) => m >> k & 1), act: 'x' }))).length, 1, String(n));
});
test('TV05 a key of many digits', () => {
  assert.equal(algo.hashKey('12345678901234567890', 11), Number(12345678901234567890n % 11n));
  assert.equal(algo.hashKey('-3', 7), 4);
});
