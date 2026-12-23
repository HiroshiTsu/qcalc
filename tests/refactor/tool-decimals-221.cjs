// refactor/tool-numbers-221 (2.2.1, R20 of handoff/quality/root-causes-221.md): the tools read, compare and count the number typed, not the JavaScript number near it.
//   TX01  NG-700: with the decimal comma, 1.000 is 1000 in every box of the tools (it was 1); 3.14 stays 3.14, as the examples are written; with the point 1,000 is read
//   TX02  NG-701: a bound and "a whole number" are asked of the decimal typed (1.00000000000000000001 was whole); a count that JavaScript does not hold is refused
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
