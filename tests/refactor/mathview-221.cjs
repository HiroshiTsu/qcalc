// fix/mathview-221 (2.2.1, MV-1 to MV-6 of handoff/reviews/qcalc-impl4-all.md): an expression as it is typed, drawn (QMath.toTeX,
// app/assets/mathview.js) and read back by the textbook input (QalcLatex.toExpr, app/assets/mltex.js), must stay the same expression.
//   MV01  a power, !, %, mod or a factor after ∑ ∏ ∫ d/dx lim and eˣ: outside what they act on (Σk squared is not Σ k²)
//   MV02  the sign of an exponent takes no factor: 10^-3 m is 10⁻³ · m
//   MV03  0xFF, 0b101, 0o17 and 1 000 000 are one number; the elements of a matrix are not joined
//   MV04  the value at a point: diff(f, x, n, a) and "where"; refused, not misread, beside something else
//   MV05  \sin x\cos x is sin(x)·cos(x)
//   MV06  ∫ xdx, ∫ xy dx dy and ∫ dx
//   MV07  what was right stays as it was drawn
//   MV08  KaTeX can draw them all
// node --test tests/refactor/mathview-221.cjs, on another tree: node tests/refactor/mathview-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const W = { window: {} };
vm.createContext(W);
for (const f of ['qalc-core.js', 'mathview.js', 'mltex.js']) vm.runInContext(treeOf().read('app/assets', f), W);
const { QMath, QalcLatex } = W.window;
// ((2.2.1, S3) the old way of reading for the drawing and the textbook input, kept to go back to (Bridge.READ); the way of the tree: tree-draw-221.cjs)
QMath.useWay(() => 'old');
const katex = require(path.join(__dirname, '../../app/assets/katex/katex.min.js'));
const tex = (f, o) => { const r = QMath.toTeX(f, o); return r && r.tex; };
const read = (t) => QalcLatex.toExpr(t).expr;
// typed → drawn → read back, without the brackets that change nothing to the eye of this test (spaces kept as one)
const back = (f) => read(tex(f, { unk: true }));
const same = (list) => { for (const [f, want] of list) assert.equal(back(f), want, f); };

test('MV01 ∑ ∏ ∫ d/dx lim eˣ: what comes after them is outside', () => same([
  ['sum(k, 1, 3, k)^2', '(sum(\\k, 1, 3, \\k))^(2)'],
  ['sum(k, 1, 3, k)²', '(sum(\\k, 1, 3, \\k))^(2)'],
  ['product(k, 1, 3, k) 2', '(product(\\k, 1, 3, \\k)) 2'],
  ['product(k, 1, 3, k)!', '(product(\\k, 1, 3, \\k))!'],
  ['-sum(k, 1, 3, k) mod 4', '(-sum(\\k, 1, 3, \\k)) mod 4'],
  ['diff(x^2)(x+1)', '(diff(x^(2), x)) (x+1)'],
  ['diff(x^2)^2', '(diff(x^(2), x))^(2)'],
  ['limit(x+1, 0)^2', '(limit((x+1), 0, x))^(2)'],
  ['integrate(x, 0, 1)^2', '(integrate(x, 0, 1))^(2)'],
  ['exp(x)^2', '(e^(x))^(2)'],
  ['2e3^2', '(2*10^(3))^(2)']
]));
test('MV02 the sign of an exponent takes no factor after it', () => same([
  ['10^-3 m', '10^(-3) m'], ['2^-x y', '2^(-x) y'], ['2^-2^2', '2^(-2^(2))'], ['-2 x', '-2 x'], ['3 × -2 x', '3*-2 x']
]));
test('MV03 a number in another base and the groups of a number', () => {
  same([['0xFF+1', '0xFF+1'], ['0x1E3', '0x1E3'], ['0b101', '0b101'], ['0o17', '0o17'], ['1 000 000/2', '((1 000 000)/(2))'], ['[1 200 300]', '[1, 200, 300]'], ['0 x', '0 x'], ['0b', '0 b'],
    ['3/0xF e', '((3)/(0xFe))'], ['0xF e(2)', '0xFe (2)'], ['0b1 0+1', '0b10+1'], ['0xF exp(1)', '(0xF) e^(1)'], ['ln 0xF e', 'ln(0xF) e']]);
  assert.equal(tex('1 000.5+1', { nf: { dec: '.', group: ',' } }), '1{\\char"2C}000.5 + 1');
});
test('MV04 the value at a point', () => {
  same([['diff(x^3, x, 1, 2)', 'diff(x^(3), x, 1, 2)'], ['diff(x^3, x, 2, 2)*3', 'diff(x^(3), x, 2, 2)*3'], ['x^2+x where x = 3', 'x^(2)+x where x = 3']]);
  assert.throws(() => read('2+\\left.x^2\\right|_{x=3}'));
  assert.throws(() => read('\\left.x^2\\right|_{x=3}+1'));
});
test('MV05 a function without brackets ends at the next function', () => {
  for (const [t, want] of [['\\sin x\\cos x', 'sin(x)cos(x)'], ['\\sin\\frac{x}{2}\\cos\\frac{x}{2}', 'sin(((x)/(2)))cos(((x)/(2)))'], ['\\ln\\sin x', 'ln(sin(x))'], ['\\sin 2x+1', 'sin(2 x)+1'], ['\\sum_{n=1}^{3}n\\sin x', 'sum(n sin(x), 1, 3, n)']]) assert.equal(read(t), want, t);
});
test('MV06 the d of an integral right after a letter, and an integral of dx alone', () => {
  for (const [t, want] of [['\\int_0^1xdx', 'integrate(x, 0, 1)'], ['\\int_0^1\\int_0^2xydxdy', 'integrate(integrate(x y, 0, 2), 0, 1, y)'], ['\\int_0^1dx', 'integrate(1, 0, 1)'], ['\\int_0^1x^2dx+1', 'integrate(x^(2), 0, 1)+1']]) assert.equal(read(t), want, t);
});
test('MV07 what was right is drawn as before', () => {
  for (const [f, want] of [
    ['sum(k, 1, 3, k) × 2', '\\sum_{k=1}^{3} k \\times 2'], ['2 sum(k, 1, 3, k)', '2\\,\\sum_{k=1}^{3} k'], ['integrate(x, 0, 1) x', '\\int_{0}^{1} x\\,\\mathrm{d}x\\,x'],
    ['sin(x)^2', '\\sin\\left(x\\right)^{2}'], ['1/2x', '\\frac{1}{2x}'], ['1.5E-3', '1.5\\times 10^{-3}'], ['e^-x', 'e^{-x}']]) assert.equal(tex(f), want, f);
});
test('MV09 the power of a function before its argument, brackets or not', () => {
  for (const [f, want] of [['sin^2 x', '\\sin\\left(x\\right)^{2}'], ['sin^2 30', '\\sin\\left(30\\right)^{2}'], ['sin^2 300', '\\sin\\left(300\\right)^{2}'], ['sin^n(1)', '\\sin\\left(1\\right)^{n}'], ['sin^-1 x', '\\sin^{-1}\\left(x\\right)'], ['cos^-2(x)', '\\cos\\left(x\\right)^{-2}'], ['sin^(x+1) 2', '\\sin\\left(2\\right)^{x + 1}']]) assert.equal(tex(f), want, f);
});
test('MV10 the elements of a matrix written with spaces are those of the engine; what is right of mod', () => {
  const m = (...r) => '\\begin{bmatrix}' + r.map((x) => x.join(' & ')).join(' \\\\ ') + '\\end{bmatrix}';
  for (const [f, want] of [['[2 π]', m(['2', '\\pi '])], ['[2 x; 3 y]', m(['2', 'x'], ['3', 'y'])], ['[2 (3)]', m(['2', '\\left(3\\right)'])], ['[1 + 2 i]', m(['1 + 2', 'i'])], ['[2 sin(x)]', m(['2', '\\sin\\left(x\\right)'])],
    ['[sin 3 4]', m(['\\sin\\left(3\\right)', '4'])], ['[2 m 5]', m(['2m', '5'])], ['[2 m; 3 m]', m(['2m'], ['3m'])], ['[2, 3 x]', m(['2', '3x'])]]) assert.equal(tex(f).replace(/\\pi(?! )/g, '\\pi '), want, f);
  assert.equal(tex('[2 kg m]').includes('&'), false);
  same([['80 mod product(k, 1, 4, k) mod 6', '(80 mod product(\\k, 1, 4, \\k)) mod 6'], ['2 mod (4)0x1E³', '2 mod ((4)*0x1E^(3))']]);
});
test('MV08 KaTeX draws them', () => {
  for (const f of ['exp(x)^2', 'exp(2)²', '2e3^2', 'diff(x^2)^2', 'sum(k, 1, 3, k)^2', '0xFF^2', '1 000 000/2']) katex.renderToString(tex(f), { throwOnError: true, strict: 'ignore' });
});
test('MV11 the constants that an answer gives by their own names are drawn as people write them (γ, R☉), but not in the textbook input, where γ is a letter', () => {
  for (const [f, want] of [['−euler × π', '-\\gamma \\times \\pi'], ['x solar_radius', 'x\\,R_{\\odot}'], ['fine_structure x', '\\alpha\\,x']]) { assert.equal(tex(f), want, f); katex.renderToString(tex(f), { throwOnError: true, strict: 'ignore' }); }
});
