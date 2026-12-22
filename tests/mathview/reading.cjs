// (2.1.0, fix/mathview-reading, found with spike/mathlive) The math view (mathview.js, QMath.toTeX) draws an expression as the engine
// reads it. Each case: the expression as typed, the engine's reading (its "parsed", libqalculate 5.13.2), and the TeX the math view must
// draw for it.
//   MV01–MV06 a factor after a space following a divisor with no space around "/" or "÷" is not in the divisor (1/2 π = (1/2)·π)
//   MV07–MV09 the same with no space, or with spaces around "/", as before (1/2π = 1/(2π))
//   MV10–MV12 2e3, 1.5e−2 and 2E3 are numbers (2 × 10³); 2e is 2·e, as before
//   MV13–MV17 the variable second, as the page reads it before the engine (G6): sum(f, k, 1, 100), integrate(f, t, 0, 3),
//             integrate(f, t), limit(f, x, 0), product(f, k, 1, 5)
//   MV18–MV20 the engine's own order, as before: sum(x^2, 1, 10), integrate(x^2, 0, 1), limit(f, 0, x, 1)
//   MV24–MV36 under a root without brackets: its powers and the factors with no space (∜ too: SY-3) (√2x is √(2x); it was drawn √2 x)
//   MV40–MV48 %, ° and ′ after a power are of the power, not of its exponent (16^2% is (16²)%; it was drawn 16 to the power of 2%); ! is of the exponent
//   MV49–MV53 an exponent with a sign ends as one without (10^-3 x is (10^−3)·x; it was drawn 10 to the power of −3x)
// Usage, from the root of the repository: node tests/mathview/reading.cjs [app/assets/mathview.js]
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const win = {}, file = process.argv[2] || 'app/assets/mathview.js';
// (the core first, as index.html loads them: the names of the functions)
for (const f of [path.join(path.dirname(file), 'qalc-core.js'), file]) vm.runInNewContext(fs.readFileSync(f, 'utf8'), { window: win });
const CASES = [
  ['MV01', '1/2 π', '(1 / 2) × pi', '\\frac{1}{2}\\,\\pi'],
  ['MV02', '6/2 (1+2)', '(6 / 2) × (1 + 2)', '\\frac{6}{2}\\,\\left(1 + 2\\right)'],
  ['MV03', '4/3 π r^3', '(4 / 3) × (pi × r³)', '\\frac{4}{3}\\,\\pi\\,r^{3}'],
  ['MV04', '1/2 x y', '(1 / 2) × (x × y)', '\\frac{1}{2}\\,x\\,y'],
  ['MV05', '1/2^3 x', '(1 / (2³)) × x', '\\frac{1}{2^{3}}\\,x'],
  ['MV06', '1/2 sqrt(2)', '(1 / 2) × sqrt(2)', '\\frac{1}{2}\\,\\sqrt{2}'],
  ['MV07', '1/2π', '1 / (2 × pi)', '\\frac{1}{2\\pi}'],
  ['MV08', '1 / 2 π', '1 / (2 × pi)', '\\frac{1}{2\\pi}'],
  ['MV09', '6/2(1+2)', '6 / (2 × (1 + 2))', '\\frac{6}{2\\left(1 + 2\\right)}'],
  ['MV10', '2e3', '2 × 10³', '2\\times 10^{3}'],
  ['MV11', '1.5e−2', '1.5 × (10^−2)', '1.5\\times 10^{-2}'],
  ['MV12', '2e', '2 × e', '2e'],
  ['MV13', 'sum(1/k^2, k, 1, 100)', 'sum(1/k², 1, 100, k)', '\\sum_{k=1}^{100} \\frac{1}{k^{2}}'],
  ['MV14', 'integrate(t^2, t, 0, 3)', 'integrate(t², 0, 3, t)', '\\int_{0}^{3} t^{2}\\,\\mathrm{d}t'],
  ['MV15', 'integrate(t^2, t)', 'integrate(t², undefined, undefined, t)', '\\int t^{2}\\,\\mathrm{d}t'],
  ['MV16', 'limit(sin(x)/x, x, 0)', 'limit(sin(x)/x, 0, x)', '\\lim_{x \\to 0} \\frac{\\sin\\left(x\\right)}{x}'],
  ['MV17', 'product(k, k, 1, 5)', 'product(k, 1, 5, k)', '\\prod_{k=1}^{5} k'],
  ['MV18', 'sum(x^2, 1, 10)', 'sum(x², 1, 10)', '\\sum_{x=1}^{10} x^{2}'],
  ['MV19', 'integrate(x^2, 0, 1)', 'integrate(x², 0, 1)', '\\int_{0}^{1} x^{2}\\,\\mathrm{d}x'],
  ['MV20', 'limit(x ln(x), 0, x, 1)', 'limit(x × ln(x), 0, x, 1)', '\\lim_{x \\to 0^{+}} \\left(x\\,\\ln\\left(x\\right)\\right)'],
  // ((2.1.0, feature/math-display) a differential equation: diff(y, x) is drawn y′, and of order 2 and 3 y″ and y‴ (they were drawn y′)
  ['MV21', 'dsolve(diff(y, x) = y)', 'dsolve(diff(y, x) = y)', '\\operatorname{dsolve}\\left(y\' = y\\right)'],
  ['MV22', 'dsolve(diff(y, x, 2) = −y)', 'dsolve(diff(y, x, 2) = −y)', '\\operatorname{dsolve}\\left(y\'\' = -y\\right)'],
  ['MV23', 'dsolve(diff(y, x, 3) + y = 0, 1)', 'dsolve(diff(y, x, 3) + y = 0, 1)', '\\operatorname{dsolve}\\left(y\'\'\' + y = 0,\\quad y(0) = 1\\right)'],
  // ((2.2.1, fix/nested-log-221, SY-2, SY-4) what is under a root without brackets
  ['MV24', '√16²', 'sqrt(16²)', '\\sqrt{16^{2}}'],
  ['MV25', '√16^2 + 1', 'sqrt(16²) + 1', '\\sqrt{16^{2}} + 1'],
  ['MV26', '∜16²', 'root(16², 4)', '\\sqrt[4]{16^{2}}'],
  ['MV27', '√(16)²', 'sqrt(16)²', '\\sqrt{16}^{2}'],
  ['MV28', '√2x', 'sqrt(2 × x)', '\\sqrt{2x}'],
  ['MV29', '√2 x', 'sqrt(2) × x', '\\sqrt{2}\\,x'],
  ['MV30', '1/√2x', '1 / sqrt(2 × x)', '\\frac{1}{\\sqrt{2x}}'],
  ['MV31', '√5²!', 'factorial(sqrt(5²))', '\\sqrt{5^{2}}!'],
  ['MV32', '∜16x', 'root(16 × x, 4)', '\\sqrt[4]{16x}'],
  ['MV35', '∜16 x', 'root(16, 4) × x', '\\sqrt[4]{16}\\,x'],
  ['MV36', '∜(16)x', 'root(16, 4) × x', '\\sqrt[4]{16}\\,x'],
  ['MV33', '∛8x²', 'cbrt(8 × x²)', '\\sqrt[3]{8x^{2}}'],
  ['MV34', '√x²y', 'sqrt(x² × y)', '\\sqrt{x^{2}\\,y}'],
  ['MV40', '16^2%', '16² × percent', '\\left(16^{2}\\right)\\%'],
  ['MV41', '√16^2%', 'sqrt(16² × percent)', '\\sqrt{\\left(16^{2}\\right)\\%}'],
  ['MV42', '2^-3%', '(2^−3) × percent', '\\left(2^{-3}\\right)\\%'],
  ['MV43', '2^3^2%', '(2^(3^2)) × percent', '\\left(2^{3^{2}}\\right)\\%'],
  ['MV44', '2^3°', '2³ degrees', '\\left(2^{3}\\right)^{\\circ}'],
  ['MV45', '2^(3%)', '2^(3 × percent)', '2^{3\\%}'],
  ['MV46', '2^√4%', '2^sqrt(4 × percent)', '2^{\\sqrt{4\\%}}'],
  ['MV47', '2^3!%', '(2^factorial(3)) × percent', '\\left(2^{3!}\\right)\\%'],
  ['MV48', '2^3!', '2^factorial(3)', '2^{3!}'],
  ['MV49', '10^-3 x', '(10^−3) × x', '10^{-3}\\,x'],
  ['MV50', '2^-3x', '(2^−3) × x', '2^{-3}\\,x'],
  ['MV51', '2^-3^2', '2^(−(3^2))', '2^{-3^{2}}'],
  ['MV52', '2^-(3x)', '2^−(3 × x)', '2^{-\\left(3x\\right)}'],
  ['MV53', '−2x^2', '−2 × x²', '-2x^{2}']
];
let passed = 0, failed = 0;
for (const [id, expr, reading, want] of CASES) {
  const r = win.QMath.toTeX(expr);
  const got = r ? r.tex : null;
  const ok = got === want;
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + expr + '  (the engine: ' + reading + ')  ' + (ok ? got : 'drawn ' + JSON.stringify(got) + ', must be ' + JSON.stringify(want)));
}
console.log(passed + ' passed, ' + failed + ' failed');
if (failed) process.exitCode = 1;
