// fix/reading-rest-221 (2.2.1): the faults of handoff/reviews/qcalc-impl2-221c-impl4.md (review/qcalc-impl2-221c) in how an expression is read by
// the tools (fxParse, engFx: it.js), and drawn and read back (mathview.js, mltex.js). Those of the trace table: trace-221.cjs (TR14, TR15).
//   GC-1  2 gcd(12, 8) is 8: the value of gcd and lcm worked out first is kept apart from the digits beside it (corrected before, fb4c1dd9)
//   FX-A  log after a number, or in capitals, is log10 for the engine as well (2log(x), LOG(x)): its text is made from what was read
//   FX-B  a space only before / : 2 /x x is 2/(x·x)
//   FX-C  exp2(x) and exp10(x) are 2^x and 10^x; FX-E log23 is log(23), as in the calculator (S4; refused until then)
//   FX-D  sin 2x ^2 and √2x ^2 are sin(2x)² and √(2x)²
//   MV-A  e^xsin(x) is eˣ·sin(x), not e^(x sin(x)); xy defined by the user stays one name
//   MV-B  17 / 5 rem 3 is 17/5 rem 3, not 17 over (5 rem 3)
//   RD-3  -2 x/3 x is (-2 x)/(3 x), as 2 x/3 x is
//   MV-F  e(x)÷e x is (e(x)÷e) x, 2x÷3 x (2x÷3) x: read back with a space in the product, they were (e x)/(e x) and (2 x)/(3 x)
//   MV-C  0x1Fx is 0x1F · x;  MV-D  30°^2 can be drawn and read back, 5%^2 read back;  MV-E  cos^-1(0.5)^2 is arccos(0.5)²
// The values: libqalculate 5.13.2, x = 1.7.
// node --test tests/refactor/review-impl4-221.cjs, on another tree: node tests/refactor/review-impl4-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf();
const root = path.resolve(process.argv[2] || path.join(__dirname, '../..'), 'app/assets');
const W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'mathview.js', 'mltex.js', 'it.js']) vm.runInContext(T.read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: (t) => t });
const { fxParse, engFx } = W.QIT.h;
const at = (f, x) => fxParse(f)({ x });
const near = (a, b, m) => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), m + ': ' + a + ' for ' + b);

test('GC-1 a gcd or lcm beside a number is a factor, not its last digits', () => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], 'window.qa={engineForm};');
  for (const f of ['2 gcd(12, 8)', '3 lcm(4, 6)', 'gcd(12, 8) 2', 'gcd(12, 8)2', 'gcd(12, 8) gcd(9, 6)', 'x^2 gcd(12, 8)', '0.5 gcd(12, 8)', '2e3 gcd(12, 8)']) {
    const e = q.engineForm(f).expr;
    // (left as gcd(…), or its value kept apart: no digits of the value beside digits typed)
    const bare = e.replace(/gcd\([^)]*\)|lcm\([^)]*\)/g, '(g)');
    assert.ok(!/\d\s+\d/.test(bare) && !/^\d\d+$/.test(bare), f + ' is given to the engine as ' + e);
  }
  assert.match(q.engineForm('gcd(0, 5)').expr, /5/); // (G9, why it is worked out here)
});
test('FX-A log after a number, or in capitals, is the same logarithm for the tool and for the engine', () => {
  near(at('2log(x)', 10), 2, 'the tool: 2log(10)');
  for (const f of ['2log(x)', '2log x', '2 log(x)', 'LOG(x)', 'Log(x)']) {
    let ok = true; try { at(f, 10); } catch (e) { ok = false; }
    if (ok) assert.match(engFx(f), /log10/i, f + ' is given to the engine as ' + engFx(f));
  }
});
test('FX-B a space only before /: the divisor takes its factors, as in the engine', () => {
  for (const [f, want] of [['2 /x x', 2 / (1.7 * 1.7)], ['x /2 x', 0.5], ['x^2 /3 x', 1.7 / 3], ['2/x x', 2], ['2 / x x', 2 / (1.7 * 1.7)]]) near(at(f, 1.7), want, f);
});
test('FX-C exp2 and exp10 are not exp of 2x and of 10x', () => {
  for (const [f, want] of [['exp2(x)', Math.pow(2, 1.7)], ['exp10(x)', Math.pow(10, 1.7)]]) {
    let v; try { v = at(f, 1.7); } catch (e) { continue; } // (refused: right as well)
    near(v, want, f);
  }
});
// ((2.2.1, S3) the old way of reading for the drawing and the textbook input, kept to go back to (Bridge.READ); the way of the tree: tree-draw-221.cjs)
W.QMath.useWay(() => 'old');
const tex = (f) => W.QMath.toTeX(f, { unk: true }).tex.replace(/\\,|\s/g, '');
test('MV-A a name run on after a power', () => {
  for (const [f, g] of [['e^xsin(x)', 'e^x sin(x)'], ['2^xln(x)', '2^x ln(x)'], ['e^-xsin(x)', 'e^-x sin(x)'], ['e^xx', 'e^x x']]) assert.equal(tex(f), tex(g), f);
});
test('MV-B rem after a division with spaces', () => {
  for (const [f, g] of [['17 / 5 rem 3', '17/5 rem 3'], ['17/ 5 rem 3', '17/5 rem 3'], ['x / 7 rem 3', 'x/7 rem 3']]) assert.equal(tex(f), tex(g), f);
});
test('FX-A the engine is given what the tool read', () => {
  const bare = (t) => t.replace(/[()\s]/g, ''); // (the brackets are those of write.ts since S4: the values say the rest)
  for (const [f, want] of [['2log(x)', '(2*log10(x))'], ['1/2x^2', '(1/(2*(x^2)))'], ['1/2 x^2', '((1/2)*(x^2))'], ['1/2 x x/3 x', '((((1/2)*x)*x)/(3*x))'], ['sin^2 x', '(sin(x)^2)'], ['√2x', 'sqrt((2*x))'], ['-x^2 + 2e3π', '((-(x^2))+((2e3)*pi))']]) { assert.equal(bare(engFx(f)), bare(want), f); near(at(engFx(f), 1.7), at(f, 1.7), f); }
  assert.equal(engFx(''), '');
});
test('FX-D a space before ^ after a function without brackets', () => {
  for (const [f, want] of [['sin 2x ^2', Math.sin(3.4) ** 2], ['√2x ^2', 3.4], ['ln 3x ^2', Math.log(5.1) ** 2], ['√2π ^x', Math.sqrt(2 * Math.PI) ** 1.7], ['sin 2x^2', Math.sin(2 * 1.7 * 1.7)], ['sin x ^2', Math.sin(1.7) ** 2]]) near(at(f, 1.7), want, f);
});
// (until S4 not read: the engine alone takes log23 for log2(3). The calculator reads it by its tree as log(23), and so do the tools)
test('FX-E log and exp with digits run on are read as in the calculator', () => { for (const [f, want] of [['log23', Math.log10(23)], ['log107', Math.log10(107)], ['exp23', Math.exp(23)]]) near(at(f, 0), want, f); near(at('log2 3', 0), Math.log2(3), 'log2 3'); });
const back = (f) => W.QalcLatex.toExpr(W.QMath.toTeX(f, { unk: true }).tex).expr;
const katex = require(path.join(__dirname, '../../app/assets/katex/katex.min.js'));
test('MV-A the names of the user, and names that are not products', () => {
  W.QMath.useNames((n) => n === 'xy');
  assert.equal(tex('2^xy'), '2^{\\mathrm{xy}}');
  W.QMath.useNames(() => false);
  assert.equal(tex('2^xy'), tex('2^x y'));
  assert.equal(tex('2^x2'), tex('2^x 2'));
  for (const [f, want] of [['ysin', '\\mathrm{ysin}'], ['x1', '\\mathrm{x1}'], ['ab', '\\mathrm{ab}'], ['exp(x)', 'e^{x}'], ['max(1,2)', '\\max\\left(1,2\\right)']]) assert.equal(tex(f), want, f);
});
test('MV-C a number in base 16, 2 or 8 with a factor run on', () => {
  for (const [f, want] of [['0x1Fx', '0x1F x'], ['0b101x', '0b101 x'], ['0x1Fsin(x)', '0x1F sin(x)'], ['0o17x', '0o17 x'], ['0x1F exp(x)', '(0x1F) e^(x)'], ['0x1F', '0x1F'], ['0xF e', '0xFe']]) assert.equal(back(f), want, f);
});
test('MV-D a power on ° and %', () => {
  for (const [f, want] of [['30°^2', '30°^(2)'], ['30°²', '30°^(2)'], ['5%^2', '(5%)^(2)'], ['(30°)^2', '(30°)^(2)']]) { assert.equal(back(f), want, f); katex.renderToString(W.QMath.toTeX(f).tex, { throwOnError: true, strict: 'ignore' }); }
});
test('MV-E the inverse written ^-1', () => {
  for (const [f, want] of [['cos^-1(0.5)', 'arccos(0.5)'], ['cos^-1(0.5)^2', '(arccos(0.5))^(2)'], ['sin^(-1)(x)', 'arcsin(x)'], ['sin⁻¹(x)²', '(arcsin(x))^(2)'], ['sin(x)^-1', '(sin(x))^(-1)'], ['sin²(x)^3', '((sin(x))^(2))^(3)']]) assert.equal(back(f), want, f);
});
test('MV-B rem read back', () => {
  for (const [f, want] of [['17 / 5 rem 3', '((17)/(5)) rem 3'], ['3 rem', '3 rem'], ['rem(7, 3)', 'rem(7, 3)'], ['17 rem -5', '17 rem -5']]) assert.equal(back(f).replace(/ +/g, ' '), want, f);
  assert.equal(W.QMath.toTeX('2% rem x'), null); // (the engine takes it as 2 rem x)
});
test('RD-3 a sign before a product with a space, divided: as without the sign', () => { // (each is that for the engine: −2/3, −0.4, −5/π, 7/3, −2; −2x² / 3)
  for (const [f, want] of [['-2 x/3 x', '((-2 x)/(3 x))'], ['-(2) π÷5 π', '-(2) π/(5π)'], ['(-5 x/π x)', '(((-5 x)/(π x)))'], ['+2 x/3 x', '((+2 x)/(3 x))'], ['3-2 x/3 x', '3-((2 x)/(3 x))'], ['3×-2 x/3 x', '((3*-2 x)/(3 x))'], ['-2x/3 x', '((-2 x)/(3)) x']]) assert.equal(back(f), want, f);
});
test('MV-F a product divided with ÷, and a factor after a space', () => {
  for (const [f, want] of [['e(x)÷e x', '(e (x)/e) x'], ['x(2)÷x x', '(x (2)/x) x'], ['2x÷3 x', '(2 x/3) x'], ['2(x)÷3 π', '(2(x)/3) π'], ['e(x) mod 3÷3 x', '(e (x) mod 3/3) x'], ['e(x)×2÷e x', '(e (x)*2/e) x'], ['-e(x)÷e x', '(-e (x)/e) x'], // (each is that for the engine)
    ['1÷2 x', '1/2 x'], ['7÷2 π', '7/2 π'], ['e x÷e x', 'e x/(e x)'], ['e(x)÷e', 'e (x)/e']]) assert.equal(back(f), want, f); // (as before)
});
