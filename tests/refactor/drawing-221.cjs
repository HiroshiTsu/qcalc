// fix/drawing-221 (2.2.1): what is drawn (QMath.toTeX, app/assets/mathview.js) and read back by the textbook input (app/assets/mltex.js) is what the engine
// works out: what was left (RD-6, MV-10, MV-11, and % between two operands).
//   DR01  5%3 is the remainder: drawn 5 % 3, a sign between two operands, not 5% · 3; 3!%2 is (3!)% · 2
//   DR02  a space ends the argument of a function without brackets: ln pi (2) is ln(π) · 2; pi and phi are no functions
//   DR03  0xF e² is 0xF · e² (0xF e is the number 0xFE); read back in brackets, for what is before it
//   DR04  - rem (x) has nothing to divide: not drawn (the engine ignores the sign)
//   DR05  a space before a number, then a factor or a power, makes the divisor wide: (x) 9x/x x is (9x²)/(x²); (x) 9/x x is (9x/x) x, as before
//   DR07  (DR-2) a quotient with ÷ before the space makes the divisor no wider: 1÷x x÷2 π is ((1/x) x/2) · π; it was drawn (1÷x x)/(2π). (DR-1) 2÷2%x
//   DR06  the names of the functions in mltex.js are those of core/src/functions.ts: sech⁻¹, exp2, round
// The readings: libqalculate 5.13.2.
// node --test tests/refactor/drawing-221.cjs, on another tree: node tests/refactor/drawing-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { console };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'mathview.js', 'mltex.js']) vm.runInContext(T.read('app/assets', f), W);
const katex = require(path.join(__dirname, '../../app/assets/katex/katex.min.js'));
const { QMath, QalcLatex } = W;
// ((2.2.1, S3) the old way of reading for the drawing and the textbook input, kept to go back to (Bridge.READ); the way of the tree: tree-draw-221.cjs)
QMath.useWay(() => 'old');
const back = (f) => { const r = QMath.toTeX(f, { unk: true }); if (!r) return null; katex.renderToString(r.tex, { throwOnError: true, strict: 'ignore' }); return QalcLatex.tidy(QalcLatex.toExpr(r.tex).expr); };
const same = (list) => { for (const [f, want] of list) assert.equal(back(f), want, f); };
test('DR01 % between two operands', () => same([['5%3', '5 % 3'], ['5% x', '5 % x'], ['3! %2', '3! % 2'], ['2x%3', '2 x % 3'], ['5%3%2', '5 % 3 % 2'], ['3!%2', '3!% 2'], ['5%', '5%'], ['5%-3', '5%-3'], ['5%×3', '5%×3'], ['2÷2%2', '2/2 % 2'],
  ['3%^2', '(3%)^2'], ['√4^2!', '√(4^2)!'], ['√16^2%', '√((16^2)%)']]));
test('DR02 a space ends an argument', () => same([['ln pi (2)', 'ln(π) 2'], ['ln pi(2)', 'ln(π (2))'], ['√phi (2)', '√(φ) 2'], ['1/pi (2)', '(1/π) 2'], ['ln x (2)', 'ln(x) 2'], ['max (1, 2)', 'max(1, 2)'], ['sin (x)', 'sin(x)']]));
test('DR03 a number of base 16 before e²', () => same([['0xF e²', '(0xF) e^2'], ['0xF e³ x', '(0xF) e^3 x'], ['0xF e', '0xFe'], ['0xF e^2', '0xFe^2'], ['0xF 2²', '0xF2^2'], ['0x1F exp(x)', '(0x1F) e^x'], ['7 mod 0xF e²', '7 mod (0xF) e^2']]));
test('DR04 a remainder of nothing', () => { for (const f of ['- rem (x)', '5 × rem (x)', '- rem x']) assert.equal(QMath.toTeX(f), null, f); same([['3 rem (x)', '3 rem (x)'], ['3 rem', '3 rem'], ['rem(7, 3)', 'rem(7, 3)'], ['-3 rem x', '-3 rem x']]); });
test('DR05 which spaces make the divisor wide', () => {
  const wide = (f) => !/\\frac\{.*\}\{x\}/.test(QMath.toTeX(f).tex);
  for (const f of ['(x) 9x/x y', '(x) 9 z/x y', 'x 9^2/x y', 'z 1.5/x y', '(x) 0x1F/x y', '(z) (x)9/x y', 'z 9!/x y', 'z 9×2/x y', 'z 2×9/x y', '-z 9z/x y', 'z 2.5e3/x y']) assert.ok(wide(f), f);
  for (const f of ['(x) 9/x y', 'x 12/x y', '2 z 3/x y', 'z 2e3/x y', 'z 2e-3/x y', 'z(9) 2/x y', '2×z 9/x y', '3 × 9/x y', '2x/x y']) assert.ok(!wide(f), f);
});
test('DR06 one list of names', () => {
  const read = (t) => QalcLatex.toExpr(t).expr;
  for (const n of W.QalcCore.functions.BARE_NAMES.filter((x) => !/\d|sqrt/.test(x))) { assert.equal(read('\\' + n + '\\left(x\\right)'), n + '(x)', n); assert.equal(read('\\' + n + ' x'), n + '(x)', n); }
  for (const n of W.QalcCore.functions.POWERED_NAMES) assert.equal(read('\\' + n + '^{-1}\\left(x\\right)'), 'arc' + n + '(x)', n);
  for (const [t, want] of [['\\lg\\left(2\\right)', 'log10(2)'], ['\\lb\\left(2\\right)', 'log2(2)'], ['\\max\\left(1,2\\right)', 'max(1,2)'], ['\\ln^{-1}\\left(x\\right)', '(ln(x))^(-1)']]) assert.equal(read(t), want, t);
});
test('DR07 a quotient, a factor after a space, and ÷ again (DR-2); a remainder right after ÷ (DR-1)', () => same([['1÷x x÷2 π', '(1/x x/2) π'], ['1÷2 x/2 π', '((1/2 x)/2) π'], ['1÷2 x y÷2 π', '1/2 x y/(2π)'], ['2 x÷2 π', '2 x/(2π)'], ['2÷2%x', '2/2 % x'], ['2÷60%(9)', '2/60 % 9']]));
