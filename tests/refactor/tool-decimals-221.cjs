// refactor/tool-numbers-221 (2.2.1, R20 of handoff/quality/root-causes-221.md): the tools read, compare and count the number typed, not the JavaScript number near it.
//   TX01  NG-700: with the decimal comma, 1.000 is 1000 in every box of the tools (it was 1); 3.14 stays 3.14, as the examples are written; with the point 1,000 is read
//   TX02  NG-701: a bound and "a whole number" are asked of the decimal typed (1.00000000000000000001 was whole); a count that JavaScript does not hold is refused
//   TX03  NG-702: a time to the last digit typed: 1700000000.001 s, .123456789, with the decimal comma (1796548260,5 was ten times as large)
//   TX04  NG-703: eleven nines: 1 − the availability exactly (5.25600e-6 min a year, not 5.25603…)
//   TX05  NG-704: boundary values of more than 15 digits (prices with 2 decimals): the neighbours of the edge typed
//   TX06  NG-705: the word of a Q format of 64 bits, the code of an A/D (1.4 V of 1.3..1.5 V, 12 bits: 2047 for 2048): from the decimal typed
//   TX07  NG-706: two keys of 17 digits are two keys (sorting, searching)
//   TX08  NG-707: a value that is not exactly the 10 digits shown has its ≈ (1234567890.00000000000000001)
// node --test tests/refactor/tool-decimals-221.cjs, on another tree: node tests/refactor/tool-decimals-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const W = { document: { createElement: () => ({}), head: { append() { } } }, navigator: { language: 'en' }, TextEncoder, TextDecoder, Intl, URL };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-trace.js', 'it-algo.js', 'it-test.js', 'it-sys.js', 'it-prac.js', 'it-mgmt.js', 'it-emb.js', 'it-num.js']) vm.runInContext(treeOf().read('app/assets', f), W);
W.QIT.add('x', () => 0);
let comma = false;
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en, ja, ...a) => en.replace(/\{(\d)\}/g, (m, k) => a[k]), sym: () => '', commaMode: () => comma, toInternal: (t) => (comma ? String(t).replace(/,(?=\d)/g, '.') : t),
  toDisplay: (t) => (comma ? String(t).replace('.', ',') : t), decSign: (t) => (comma ? String(t).replace('.', ',') : t), groupText: (t) => t });
const H = W.QIT.h, { prac, testd, emb, algo } = W.QIT._;
const inComma = (f) => { comma = true; try { return f(); } finally { comma = false; } };
const refused = (f, how) => assert.throws(f, (e) => (e.user === true && how.test(H.errText(e))) || assert.fail(String(e && e.user ? H.errText(e) : e && e.message || e)));
const ratio = (r) => Number(r.n) / Number(r.d);
test('TX01 the groups of the decimal comma', () => {
  inComma(() => {
    for (const [t, want] of [['1.000', 1000], ['12.500', 12500], ['1.000.000', 1e6], ['1.500,5', 1500.5], ['1,5', 1.5], ['1,000', 1], ['3.14', 3.14], ['0.125', 0.125]]) assert.equal(H.realIn(t, 'x'), want, t);
    assert.equal(ratio(H.FR.rIn('1.000', 'x')), 1000); assert.equal(ratio(H.FR.rIn('12,5 %', 'x')), 0.125);
    assert.deepEqual(Array.from(H.numList('1.000 2,5 3.14', 'x', 9)), [1000, 2.5, 3.14]);
    assert.equal(emb.freqIn('1.000 Hz', 'f'), 1000); assert.equal(emb.freqIn('44.1 kHz', 'f'), 44100); assert.equal(emb.freqIn('18,432 MHz', 'f'), 18432000);
    assert.equal(H.toEng('1.000 Hz'), '1000 Hz'); assert.equal(H.toEng('3.4 kHz + 1,5 kHz'), '3.4 kHz + 1.5 kHz');
  });
  assert.equal(H.realIn('1,000', 'x'), 1000); refused(() => H.realIn('1,5', 'x'), /not a number/);
  assert.equal(inComma(() => H.exampleOf({ fields: [['f', '', '18.432 MHz', {}], ['a', '', '3.14', {}]] }, {}).f), '18,432 MHz');
});
test('TX01b the groups of a number to change its base', () => {
  const v = (t, b) => { const x = W.QIT._.num.baseParse(t, b); return (x.neg ? -1 : 1) * Number(x.p) / Number(x.q); };
  assert.equal(v('1,000', 10), 1000); assert.equal(v('0.625', 10), 0.625); assert.equal(v('1,5', 10), 1.5); assert.equal(v('1.1', 2), 1.5); assert.equal(v('-12 000', 10), -12000);
  inComma(() => { assert.equal(v('1.000', 10), 1000); assert.equal(v('0,625', 10), 0.625); assert.equal(v('1.101', 2), 1.625); });
});
test('TX02 bounds and whole numbers', () => {
  refused(() => H.countIn('1.00000000000000000001', 'n'), /a whole number/);
  refused(() => H.realIn('100.00000000000000001', 'n', { max: 100 }), /at most 100/);
  refused(() => H.realIn('0.99999999999999999999', 'n', { min: 1 }), /at least 1/);
  refused(() => H.countIn('9007199254740993', 'n'), /too large/);
  assert.equal(H.countIn('9007199254740991', 'n'), 9007199254740991); assert.equal(H.countIn('2.0', 'n', { min: 1, max: 9 }), 2);
  refused(() => H.FR.rIn('100.00000000000000001', 'n', { max: 100 }), /at most 100/);
});
const T = (t, z) => prac.timeLine(t, prac.zoneOf(z || 'UTC'));
test('TX03 a time to its last digit', () => {
  for (const [t, ms, sec] of [['1700000000.001', 1700000000001, '1700000000.001'], ['1796548260.057 s', 1796548260057, '1796548260.057'], ['1.1 s', 1100, '1.1'], ['1700000000.123456789', 1700000000123, '1700000000.123456789'], ['-1.5', -1500, '-1.5'],
    ['1,796,548,260', 1796548260000, '1796548260'], ['1700000000123', 1700000000123, '1700000000.123'], ['250 ms', 250, '0.25'], ['2023-11-14T22:13:20.001Z', 1700000000001, '1700000000.001'], ['2023-11-14T22:13:20.123456789Z', 1700000000123, '1700000000.123456789']]) {
    const r = T(t); assert.equal(r.ms, ms, t); assert.equal(prac.secText(r), sec, t);
  }
  assert.equal(prac.isoAt(T('1700000000.123456789'), 0), '2023-11-14T22:13:20.123456789Z'); assert.equal(prac.isoAt(T('1700000000.5'), 0), '2023-11-14T22:13:20.500Z'); assert.equal(prac.isoAt(T('1700000000'), 540), '2023-11-15T07:13:20+09:00');
  assert.equal(prac.isoAt(T('-0.5'), 0), '1969-12-31T23:59:59.500Z');
  inComma(() => { assert.equal(prac.secText(T('1796548260,5')), '1796548260.5'); assert.equal(prac.secText(T('1.796.548.260')), '1796548260'); });
});
test('TX04 eleven nines', () => {
  const min = (t) => prac.downOf(H.FR.rIn(t, 'a'), 525600);
  assert.equal(min('99.999999999 %'), 5.256e-6); assert.equal(min('99.9999999999 %'), 5.256e-7); assert.equal(min('99.95 %'), 262.8); assert.equal(min('100 %'), 0);
});
test('TX05 boundaries of long numbers', () => {
  const P = testd.stepOf('0.01'), c = testd.classLine('price 0.01..12345678901234567.89', 0, P);
  assert.equal(testd.stepText(c.b, P), '12345678901234567.89'); assert.equal(testd.stepText(c.b + P.st, P), '12345678901234567.90'); assert.equal(testd.stepText(c.a - P.st, P), '0.00');
  const Q = testd.stepOf('1'), d = testd.classLine('id 1..9007199254740993', 0, Q); assert.equal(testd.stepText(d.b, Q), '9007199254740993');
  const N = testd.classLine('t −5.5 .. 5', 0, testd.stepOf('0.5')); assert.equal(testd.stepText(N.a, testd.stepOf('0.5')), '-5.5');
  assert.throws(() => testd.classLine('t 1.005..2', 0, P), (e) => /not a multiple/.test(H.errText(e)));
});
test('TX06 words and codes', () => {
  const D = (t) => H.FR.rIn(t, 'x');
  assert.equal(emb.wordOf(D('0.1'), 63), 922337203685477581n); assert.equal(emb.wordOf(D('-0.1'), 63), -922337203685477581n);
  assert.equal(emb.wordOf(D('3.14159'), 12), BigInt(Math.round(3.14159 * 4096))); assert.equal(emb.wordOf(D('0.5'), 15), 16384n);
  const code = (v, lo, hi, n, how) => emb.codeOf(D(v), D(lo), D(hi), n, how || 'floor');
  assert.equal(code('1.4', '1.3', '1.5', 12), 2048); assert.equal(code('-0.8', '-1.7', '0.1', 16), 32768); assert.equal(code('0.3', '0.1', '0.9', 16), 16384); assert.equal(code('1.65', '0', '3.3', 12), 2048); assert.equal(code('2.5', '0', '5', 10), 512); assert.equal(code('-1.234', '-5', '5', 16, 'round'), 24681);
  assert.equal(code('9', '0', '5', 10), 1023); assert.equal(code('-9', '0', '5', 10), 0);
});
test('TX07 keys of 17 digits', () => {
  refused(() => algo.keyNums('9007199254740993 9007199254740992', 9), /digits/); refused(() => algo.keyNums('0.12345678901234567891', 9), /digits/);
  assert.deepEqual(Array.from(algo.keyNums('5 3.25 9007199254740992 1e3', 9)), [5, 3.25, 9007199254740992, 1000]);
});
test('TX08 = and ≈', () => {
  assert.equal(H.show('1234567890.00000000000000001'), '≈ 1234567890'); assert.equal(H.show('1234567890.00000000000'), '1234567890'); assert.equal(H.show('0.12345678901'), '≈ 0.1234567890'.replace(/0$/, '')); assert.equal(H.show('1.5'), '1.5'); assert.equal(H.show('0.99840064995'), '≈ 0.99840065');
  assert.equal(H.FR.near(H.FR.R(1n, 3n), 4), 0.3333); assert.equal(H.FR.near(H.FR.R(-99840064995n, 100000000000n), 10), -0.99840065); assert.equal(H.FR.near(H.FR.R(1n, 1000003n), 6), 9.99997e-7); assert.equal(H.FR.near(H.FR.R(0n), 5), 0);
});
