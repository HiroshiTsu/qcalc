// The readings decided, each with its value worked out here in JavaScript from the same expression written with all its brackets (2.2.1, D-126: the
// faults that the comparison side by side cannot see, all the readers going through one function, core/src/forms.ts, and wrong together).
// [as typed, the value (null: not worked out, what to type is said), the decision]. x is 1.7. A new decision about a reading is written here first.
'use strict';
const { sin, cos, tan, asin, atan, log, log2, log10, sqrt, cbrt, exp, pow, asinh, atanh, sinh, PI, E, abs } = Math;
// (gamma for a positive number, by Lanczos: 15 digits)
const GAMMA = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
const gamma = (z) => { const t = z + 6.5; return sqrt(2 * PI) * pow(t, z - 0.5) * exp(-t) * GAMMA.reduce((s, c, i) => s + (i ? c / (z - 1 + i) : c), 0); }, zeta3 = 1.2020569031595942, half = gamma(1.5);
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
  ['e^x x', exp(x) * x, 'FX-1'], ['|−x|x', abs(x) * x, 'manual'], ['∛8x', cbrt(8 * x), 'manual'], ['log10 x', log10(x), 'FX-2'], ['tan x²', tan(x * x), 'manual'], ['eπ', E * PI, 'manual'],
  // the factorial of a function's value, and of a number with an exponent; log and the others that take a second value (RD-1, RD-2, RD-4, RD-5), and the
  // sign of an exponent after a root or a log of another function (RD-7)
  ['sin(0.5)!', gamma(sin(0.5) + 1), 'RD-1'], ['sin 0.5!', gamma(sin(0.5) + 1), 'RD-1'], ['√(0.5)!', gamma(sqrt(0.5) + 1), 'RD-1'], ['√0.5!', gamma(sqrt(0.5) + 1), 'RD-1'], ['2 cbrt(0.5)! + 1', 2 * gamma(cbrt(0.5) + 1) + 1, 'RD-1'], ['sin²(0.5)!', gamma(sin(0.5) ** 2 + 1), 'RD-1'],
  ['0.5!', half, 'manual'], ['(0.5)!', half, 'manual'], ['2(0.5)!', 2 * half, 'RD-1'], ['x(0.5)!', x * half, 'RD-1'], ['-0.5!', -half, 'manual'], ['sin(0.5!)', sin(half), 'manual'],
  ['5e-1!', half, 'RD-4'], ['1e+1!', fact(10), 'RD-4'], ['25e-1!', gamma(3.5), 'RD-4'], ['-5e-1!', -half, 'RD-4'], ['5e-1! + 1', half + 1, 'RD-4'], ['2×3e+0!', 12, 'RD-4'], ['1e1!', fact(10), 'manual'], ['√5e-1!', gamma(sqrt(0.5) + 1), 'RD-4'], ['2.55e1!/25.5!', 1, 'RD-4'], ['(5×10^(-1))!', half, 'RD-4'], ['((0.5)! + 0.5)!', gamma(half + 1.5), 'RD-4'], ['(0.5×4)!', 2, 'manual'], ['3!', 6, 'manual'], ['(1+2)!', 6, 'manual'],
  ['logx + 1', log(x) + 1, 'RD-2'], ['logx − 1', log(x) - 1, 'RD-2'], ['2logx^2 + 1', 2 * log(x * x) + 1, 'RD-2'], ['xlogx + 1', x * log(x) + 1, 'RD-2'], ['logπ + 1', log(PI) + 1, 'RD-2'], ['roundx + 1', 3, 'RD-2'], ['xlog 5 + 1', x * log(5) + 1, 'RD-2'], ['log2x + 1', log2(x) + 1, 'RD-2'], ['logx', log(x), 'manual'], ['lnx + 1', log(x) + 1, 'manual'],
  ['sgn 1.3 + 0.9', 1.9, 'RD-5'], ['zeta 3 + 1', zeta3 + 1, 'RD-5'], ['2 zeta 3 × 2', 4 * zeta3, 'RD-5'], ['lambertw e + 1', 2, 'RD-5'], ['norm 3 + 2', 5, 'RD-5'], ['zeta 2 − π^2/6', 0, 'RD-5'], ['sgn(1.3) + 0.9', 1.9, 'manual'],
  ['√x²2e-2', sqrt(x * x * 0.02), 'RD-7'], ['log₂ x²5e-1', log2(x * x * 0.5), 'RD-7'], ['log₂ log₃5e+1', log2(log(50) / log(3)), 'RD-7'], ['log₂log₂8e+0', log2(3), 'RD-7'], ['log₃5e-1', log(0.5) / log(3), 'RD-7'], ['log₂ log₃9x', log2(log(9 * x) / log(3)), 'SY-2'],
  // |x| right after a root or the name of a function is its operand, with its power (ln|x|² as ln x²); its factorial; bars in bars; beside a number (D-130)
  ['√|-16|', 4, 'AB-1'], ['ln|-8|', log(8), 'AB-1'], ['∛|-27|', 3, 'AB-1'], ['sin|-1|', sin(1), 'AB-1'], ['2ln|-8|²', 2 * log(64), 'AB-1'], ['ln|-8|^2', log(64), 'AB-1'], ['ln |-8| + 1', log(8) + 1, 'AB-1'], ['√|-16|+1', 5, 'AB-1'], ['log₂|-8|', 3, 'AB-1'], ['log₂|-8|²', 6, 'AB-1'],
  ['ln²|-8|', log(8) ** 2, 'AB-1'], ['sin^2|x|', sin(x) ** 2, 'AB-1'], ['∛|-x|²', cbrt(x * x), 'AB-1'], ['gamma|-4|', 6, 'AB-1'], ['xln|-8|', x * log(8), 'AB-1'], ['πsin|-1|', PI * sin(1), 'AB-1'], ['log|-8| + 1', log(8) + 1, 'AB-1'], ['√|sin|-1||', sqrt(sin(1)), 'AB-1'], ['sin|-1|cos|-1|', sin(1) * cos(1), 'AB-1'], ['arctan|-x|', atan(x), 'AB-1'],
  ['√(|-16|)', 4, 'manual'], ['|-8|!', fact(8), 'AB-1 ②'], ['2^|-3|!', 64, 'AB-1 ②'], ['|-3|²!', fact(9), '3²!'], ['√|-4|!', 2, 'AB-1 ②'], ['|-0.5|!', half, 'AB-1 ②'],
  ['2|-3|+1', 7, 'AB-2'], ['x|-3| − 1', 3 * x - 1, 'AB-2'], ['2|x|x', 2 * x * x, 'AB-2'], ['2|-3|4', 24, 'AB-2'], ['x/2|x|+1', 1.5, 'AB-2'], ['5-2|-3|+1', 0, 'AB-2'], ['2|-3|²', 18, 'AB-2'], ['5|3', 7, 'manual'], ['2 | 3 | 4', 7, 'manual'], ['5|3|8', 15, 'manual'], ['||-3|-5|', 2, 'AB-3'], ['|5-|-3||', 2, 'AB-3'], ['||-3||', 3, 'manual'],
  // a power after x, e, i or π and a name (BG-1), and one written with a space
  ['xln²(5)', x * log(5) ** 2, 'BG-1'], ['πln²(5)', PI * log(5) ** 2, 'BG-1'], ['e^xln²(5)', exp(x) * log(5) ** 2, 'BG-1'], ['xlog^2(5)', x * log(5) ** 2, 'BG-1'], ['sin^ 2 (3)', sin(3) ** 2, 'D-120']
];
