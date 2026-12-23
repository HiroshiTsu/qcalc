// 2.2.1, S4 of handoff/plan/one-parser-221.md: the function typed in a numerical tool (fxParse, engFx: app/assets/it.js) and the expression of "Errors of floating
// point" (exRead: it-num.js) are read by the parser of the calculator, and their values are worked out from the text the engine is given.
//   FT01 the forms of the calculator (most of them "not understood" until then: x⋅x, x⁻¹, lnx, |x|, 5%, mod, °, 2k)   FT02 the functions
//   FT03 what is drawn is the text for the engine   FT04 what has no value here is said
//   FT05 the errors of floating point: the operations one by one, and what is not one of them is said
// node --test tests/refactor/fx-tree-221.cjs
'use strict';
const vm = require('node:vm'), { test } = require('node:test'), assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-num.js']) vm.runInContext(T.read('app/assets', f), W);
W.QIT.errText(null, { tr: (id, en) => en, trf: (id, en) => en, toInternal: (t) => t, toDisplay: (t) => t, commaMode: () => false });
const { fxParse, engFx } = W.QIT.h, at = (t, x) => fxParse(t)({ x });
const near = (a, b, m) => assert.ok(a === b || Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(b)), m + ': ' + a + ', not ' + b);

test('FT01 the forms of the calculator', () => {
  const x = 1.7, S = Math.sin, C = Math.cos;
  for (const [t, v] of [['x^2(x+1)', x * x * (x + 1)], ['1/2x', 1 / (2 * x)], ['1/2 x', x / 2], ['sin(x)cos(x)', S(x) * C(x)], ['sin 2x cos x', S(2 * x) * C(x)], ['sin²(x)', S(x) ** 2], ['x⁻¹', 1 / x], ['x⋅x', x * x], ['lnx', Math.log(x)],
    ['|x-3|', 1.3], ['50%', 0.5], ['x mod 1', 0.7], ['sin(30°)', 0.5], ['2k', 2000], ['2k²', 4e6], ['1/2k', 0.0005], ['3M x', 3e6 * x], ['log(x)', Math.log10(x)], ['log₂ 8', 3], ['ℯ^x', Math.exp(x)], ['∛x', Math.cbrt(x)], ['-x^2', -x * x], ['2^3^2', 512], ['X^2', x * x], ['xx', x * x]]) near(at(t, x), v, t);
});
test('FT02 the functions', () => {
  for (const [t, v] of [['sin^-1(0.5)', Math.asin(0.5)], ['arsinh(2)', Math.asinh(2)], ['5!', 120], ['7!!', 105], ['gamma(0.5)', Math.sqrt(Math.PI)], ['floor(-1.5)', -2], ['round(-2.5)', -3], ['round(2.346, 2)', 2.35], ['trunc(-1.5)', -1], ['root(-8, 3)', -2], ['log(8, 2)', 3],
    ['max(1, x, 3)', 3], ['min([4, x])', 1.7], ['gcd(12, 18)', 6], ['lcm(4, 6)', 12], ['mod(-7, 3)', 2], ['rem(-7, 3)', -1], ['rem(x, x/2590)', 0], ['atan2(-(x-x), -2)', Math.PI], ['atan2(1, 1)', Math.PI / 4]]) near(at(t, 1.7), v, t);
  const { isNone } = W.QalcCore.real; for (const [t, x] of [['root(x, 2)', -1], ['1/x', 0], ['ln(x)', 0], ['lcm(x, 2, 2)', 2.5], ['sqrt(x)^0', -1]]) assert.ok(isNone(at(t, x)), t); // (no value is one form, never NaN: D-146)
  assert.equal(at('1/(1+exp(x))', 1000), 0); // (too large on the way is not "no value")
});
test('FT03 what is drawn is the text the engine is given', () => {
  for (const t of ['x^2(x+1)/2x', '-x^2 + 2e3π', 'sin²x cos x', '2log(x)', '5% x', 'x!', '2k x', '0.005k! x']) near(at(engFx(t), 3), at(t, 3), t);
  assert.match(engFx('2log(x)'), /log10\(/);
});
test('FT04 what has no value here is said; nothing typed is null', () => { // (2k! was in this list until NG-91: it is (2k)! now, as = reads it, D-140)
  assert.equal(fxParse(' '), null); assert.equal(engFx(''), '');
  for (const t of ['y', 'zeta(x)', '2 km', 'x+', 'x = 2', '2 3x', '[x, 2]', 'x'.repeat(201)]) assert.throws(() => fxParse(t), undefined, t);
});
test('FT05 the errors of floating point', () => {
  const { exRead, exFloat, exDec, dText, exShow } = W.QIT._.num, v = (t) => exFloat(exRead(t).t, (x) => x, []);
  for (const [t, x] of [['0.1 + 0.2', 0.30000000000000004], ['1e16 + 1 - 1e16', 0], ['2(3)', 6], ['|−2|', 2], ['5%', 0.05], ['3²', 9], ['√2²', 4 ** 0.5], ['2√4', 4], ['-2^2', -4], ['2^3^2', 512], ['6/2(1+2)', 1], ['2π', 2 * Math.PI], ['1 - 2 - 3', -4], ['8/4/2', 1]]) near(v(t), x, t);
  assert.equal(dText(exDec(exRead('1/3 + 1/3').t, 4, false)), '0.6666'); assert.equal(exShow(exRead('sqrt(1000001) - sqrt(1000000)').t), '√1000001 − √1000000');
  assert.equal(exRead(' '), null);
  for (const t of ['x', 'sin(1)', '1+', '5!', '0x1F']) assert.throws(() => exRead(t), undefined, t);
});
test('FT06 no number is refused in words: where f is not defined, and what is too large (D-146)', () => {
  const { need, NONE } = W.QalcCore.real, api = { tr: (id, en) => en, trf: (id, en) => en };
  const words = (v, at) => { try { need(v, at); } catch (e) { return W.QIT.errText(e, api); } return ''; };
  assert.match(words(NONE, 0), /^f is not defined at a point/); for (const [v, at] of [[NONE], [Infinity], [Infinity, 1]]) assert.match(words(v, at), /^These values give no number/);
});
test('FT07 what is left after whole turns of a number too large for the computer: no value, not 0 (NG-825)', () => {
  W.QIT.add('x', () => 0); W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: (t) => t, toDisplay: (t) => t, decSign: (t) => t });
  const none = W.QalcCore.real.isNone;
  for (const t of ['7³³ rem x', '2^80 mod 3', 'sin(10^13 x)', 'tan(10^13 x)', 'x mod 10^400', 'x rem 0']) assert.ok(none(fxParse(t)({ x: 1.7 })), t);
  for (const [t, v] of [['10^15 mod 7', 6], ['x mod 1', 0.7], ['−7 mod 3', 2], ['−7 rem 3', -1], ['sin(10^5 x)', Math.sin(1.7e5)], ['6 mod 3', 0]]) assert.ok(Math.abs(fxParse(t)({ x: 1.7 }) - v) < 1e-9, t);
});
