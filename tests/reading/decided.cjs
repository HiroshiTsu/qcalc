// The readings decided, each with its value worked out here in JavaScript from the same expression written with all its brackets (2.2.1, D-126: the
// faults that the comparison side by side cannot see, all the readers going through one function, core/src/forms.ts, and wrong together).
// [as typed, the value (null: not worked out, what to type is said), the decision]. x is 1.7. A new decision about a reading is written here first.
'use strict';
const { sin, cos, tan, asin, atan, log, log2, log10, sqrt, cbrt, exp, pow, asinh, atanh, sinh, PI, E, abs } = Math;
const x = 1.7, fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
module.exports = [
  // powers, signs, products side by side (付録 A of the rules)
  ['-2^2', -4, 'manual'], ['2^3^2', 512, 'manual'], ['(-2)^2', 4, 'manual'], ['2^-2', 1 / 4, 'manual'], ['2x²', 2 * x * x, 'manual'], ['1/2x', 1 / (2 * x), 'manual'], ['1/2 x', x / 2, 'manual'], ['7÷2π', 7 / (2 * PI), 'D-119 ⑦'],
  ['6/2(1+2)', 1, 'manual'], ['2 x/3 π', 2 * x / (3 * PI), 'F-1'], ['x^2(x+1)', x * x * (x + 1), 'FX-1'], ['2^+x', pow(2, x), 'D-121'], ['x^+2', x * x, 'D-121'],
  // percent
  ['100+10%', 110, 'manual'], ['100−10%', 90, 'manual'], ['100+10%−10%', 99, 'manual'], ['50%−10%', 0.4, 'manual'], ['200×15%', 30, 'manual'], ['5+2×10%', 5.2, 'manual'], ['50%²', 0.25, 'D-119 ⑥'], ['5%^2', 0.0025, 'D-121'],
  ['x 2%−2%', x * 0.02 * 0.98, 'C6'], ['3×2%−2%', 0.0588, 'C6'], ['5+x 10%', 5 + x * 0.1, 'C6'], ['(x+1) 10%', (x + 1) * 0.1, 'C6'],
  // functions without brackets, and their powers
  ['sin 2x', sin(2 * x), 'manual'], ['sin 2 x', sin(2) * x, 'FX-3'], ['ln 2x', log(2 * x), 'RC-3'], ['√2x', sqrt(2 * x), 'manual'], ['√2 x', sqrt(2) * x, 'FX-3'], ['sin x cos x', sin(x) * cos(x), 'FX-1'], ['ln sin x', log(sin(x)), 'D-119 ④'],
  ['sin²(x)', sin(x) ** 2, 'D-119 ①'], ['sin² x', sin(x) ** 2, 'D-119 ①'], ['ln²(x)', log(x) ** 2, 'D-119 ①'], ['ln^2(x)', log(x) ** 2, 'D-119 ①'], ['√²(x)', x, 'D-119 ①'], ['arcsin²(0.5)', asin(0.5) ** 2, 'D-119 ①'],
  ['sin^2 x', sin(x) ** 2, 'D-120'], ['sin^2x', sin(x) ** 2, 'D-120'], ['cos^3 x', cos(x) ** 3, 'D-120'], ['ln^2 x', log(x) ** 2, 'D-120'], ['sin^(2)(1)', sin(1) ** 2, 'D-120'], ['sin^x(1)', sin(1) ** x, 'D-120'], ['sin^2 30', sin(30) ** 2, 'D-120'],
  ['sin^-1(0.5)', asin(0.5), 'D-120'], ['sin⁻¹ 0.5', asin(0.5), 'D-120'], ['tan^-1 x', atan(x), 'D-120'], ['sinh^-1(2)', asinh(2), 'D-120'], ['cos^-2(x)', cos(x) ** -2, 'D-120'], ['gamma²(5)', 576, 'C10'], ['max²(1, 3)', 9, 'C10'], ['erf^2(0)', 0, 'C10'],
  ['arcsinh(2)', asinh(2), 'C11'], ['arsinh 2', asinh(2), 'C11'], ['arctanh 0.5', atanh(0.5), 'C11'], ['sinh²(x)', sinh(x) ** 2, 'D-119 ①'],
  ['ln^-1(x)', null, 'C9'], ['√⁻¹(4)', null, 'C9'], ['gamma^-1(5)', null, 'C10'], ['x^2 3', null, 'D-072'],
  // numbers
  ['√5e-2', sqrt(0.05), 'D-119 ②'], ['ln5e-2', log(0.05), 'D-119 ②'], ['2e3²', 4e6, 'D-119 ③'], ['2e3^2', 4e6, 'D-119 ③'], ['exp10(2e-2)', pow(10, 0.02), 'fix-exp2-forms'], ['log2 8(5)', log2(40), 'D-119 ⑤'], ['log₂ 1 000', log2(1000), 'C8'], ['0xF e', 254, 'MV-3'],
  // logarithms, roots, factorials, remainders
  ['log₂ 8²', 6, 'SY-2'], ['log₂(8)²', 9, 'SY-2'], ['log₂²(8)', 9, 'D-119 ①'], ['log₂ 2x', log2(2 * x), 'SY-3'], ['∜16x', pow(16 * x, 1 / 4), 'SY-3'], ['3²!', fact(9), '3²!'], ['3^2!', 9, 'PP-1'], ['2^3!', 64, 'PP-1'],
  ['7 mod 4/2', 1.5, 'RC-1'], ['−7 mod 3', 2, 'manual'], ['2 gcd(12, 8)', 8, 'GC-1'], ['3 lcm(4, 6)', 36, 'GC-1'],
  ['log 100 + 1', log(100) + 1, 'RD-B'], ['2 log 5 × 3', 6 * log(5), 'RD-B'], ['round 1.4 + 1.4', 2.4, 'RD-B'], ['atan2(5e-1, 2)', Math.atan2(0.5, 2), 'RD-A'], ['atan2²(1, 2)', Math.atan2(1, 2) ** 2, 'C10'],
  ['-2 x/3 x', -2 / 3, 'RD-3'], ['-(2) x÷5 x', -0.4, 'RD-3'], ['e(x)÷e x', x * x, 'MV-F'], ['2x÷3 x', 2 * x * x / 3, 'MV-F'],
  ['e^x x', exp(x) * x, 'FX-1'], ['|−x|x', abs(x) * x, 'manual'], ['∛8x', cbrt(8 * x), 'manual'], ['log10 x', log10(x), 'FX-2'], ['tan x²', tan(x * x), 'manual'], ['eπ', E * PI, 'manual']
];
