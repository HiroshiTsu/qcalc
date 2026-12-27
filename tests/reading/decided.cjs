// The readings decided, each with its value worked out here in JavaScript from the same expression written with all its brackets (2.2.1, D-126: the
// faults that the comparison side by side cannot see, all the readers going through one function, core/src/forms.ts, and wrong together).
// [as typed, the value (null: not worked out, what to type is said), the decision, who mends it when it is not right yet]. x is 1.7. A new decision about a reading is written here first.
'use strict';
const { sin, cos, tan, asin, atan, log, log2, log10, sqrt, cbrt, exp, pow, asinh, atanh, sinh, PI, E, abs } = Math;
// (gamma for a positive number, by Lanczos: 15 digits)
const GAMMA = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
const gamma = (z) => { const t = z + 6.5; return sqrt(2 * PI) * pow(t, z - 0.5) * exp(-t) * GAMMA.reduce((s, c, i) => s + (i ? c / (z - 1 + i) : c), 0); }, zeta3 = 1.2020569031595942, half = gamma(1.5);
const x = 1.7, fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
// (SAID: QCalc cannot work it out, and must say so)
const SAID = Symbol('said');
const ROWS = [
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
  ['sin(0.5)!', gamma(sin(0.5) + 1), 'RD-1'], ['sin 0.5!', 0.7746914034386124, 'D-137'], ['√(0.5)!', gamma(sqrt(0.5) + 1), 'RD-1'], ['√0.5!', gamma(sqrt(0.5) + 1), 'RD-1'], ['2 cbrt(0.5)! + 1', 2 * gamma(cbrt(0.5) + 1) + 1, 'RD-1'], ['sin²(0.5)!', gamma(sin(0.5) ** 2 + 1), 'RD-1'],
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
  ['xln²(5)', x * log(5) ** 2, 'BG-1'], ['πln²(5)', PI * log(5) ** 2, 'BG-1'], ['e^xln²(5)', exp(x) * log(5) ** 2, 'BG-1'], ['xlog^2(5)', x * log(5) ** 2, 'BG-1'], ['sin^ 2 (3)', sin(3) ** 2, 'D-120'],
  // every sign of the ledger (core/src/symbols.ts, SYMBOLS) that QCalc computes, in an expression (tests/refactor/reading-cover-221.cjs: a new one must have a row here)
  ['2+3-1−1', 3, 'ledger'], ['2×3*2', 12, 'ledger'], ['2·3⋅2', 12, 'ledger'], ['6÷4', 1.5, 'ledger'], ['2⁄4 + 1', 1.5, 'ledger'], ['2 ± 3', '2.0±3.0', 'ledger'],
  // ± after a number is of that number, after anything else of all that stands side by side, on both sides (as the engine of 2.2.0); %, ‰, ‱ after it are parts of the value
  ['9 m ± 1 cm', '9.000±0.010 m', 'NG-510'], ['2 m/s ± 0.1 m/s', '2.00±0.10 m/s', 'NG-510'], ['3 × 9 m ± 1 cm', '27.000±0.030 m', 'NG-510'], ['9 m^2 ± 1 m^2', '9.0±1.0 m²', 'NG-510'], ['2 pi ± 1', '6.3±1.0', 'NG-510'], ['3(4+5) ± 1', '27.0±1.0', 'NG-510'], ['9±1 m', '9.0±1.0 m', 'NG-510'], ['2*9±1', '18.0±2.0', 'NG-510'],
  // a row of whole numbers with | between is "or" as a whole or not at all
  ['3|4|5|6|', 360, 'NG-138'], ['3|4|5|6|+1', 361, 'NG-138'], ['3|4|5|6|7|8|', 20160, 'NG-138'], ['3|4|5|6', 7, 'NG-138'], ['3|4|5|x|', 60 * x, 'NG-138'], ['3|x|5|6|', 90 * x, 'NG-138'], ['|-2|+5|3|1', null, 'NG-800'],
  // the E of the key ×10ⁿ in a number run into a name; … as ±; log₂ of one number
  ['ln1.5ᴇ2', Math.log(150), 'NG-813'], ['π2ᴇ3', Math.PI * 2000, 'NG-813'], ['sin1.5ᴇ−2', Math.sin(0.015), 'NG-813'], ['log₂(12,3)', null, 'NG-815'],
  // ± is weaker than a power and is of all of it; 1.5×10^3 is one number, before ± and after it (D-154)
  ['3^2 ± 1', '9.0±1.0', 'NG-512'], ['10^3 ± 5', '1000.0±5.0', 'NG-512'], ['5 ± 10^-3', '5.0000±0.0010', 'NG-512'], ['1.5×10^3 ± 5', '1500.0±5.0', 'NG-512'], ['1500 ± 5×10^1', '1500±50', 'NG-512'], ['2^(3±1)', '8.0±5.5', 'NG-512'],
  ['9±1%', '9.000±0.090', 'NG-509'], ['20 m ± 5%', '20.0±1.0 m', 'NG-509'], ['9±1‰', '9.0000±0.0090', 'NG-511'], ['9±1‱', '9.00000±0.00090', 'NG-511'], ['5‰', 0.005, 'ledger'], ['2²+2³', 12, 'ledger'], ['2⁰+2¹+2⁴+2⁵+2⁶+2⁷+2⁸+2⁹', 1011, 'ledger'], ['2⁻¹', 0.5, 'ledger'],
  ['5‼ + 1', 16, 'SL-2'], ['5!! + 1', 16, 'manual'], ['⌊2.7⌋ + 1', 3, 'ledger'], ['⌈2.1⌉ + 1', 4, 'ledger'], ['1.5E3', 1500, 'ledger'], ['1.5ᴇ3', 1500, 'SL-2'], ['2 = 3', 'false', 'ledger'], ['2 ≠ 3', 'true', 'ledger'], ['2 < 3', 'true', 'ledger'], ['2 > 3', 'false', 'ledger'], ['2 ≤ 3', 'true', 'ledger'], ['2 ≦ 3', 'true', 'ledger'], ['2 ≥ 3', 'false', 'ledger'], ['2 ≧ 3', 'false', 'ledger'],
  ['ℯ − 1', E - 1, 'ledger'], ['i²', -1, 'ledger'], ['ⅈ²', -1, 'ledger'], ['j²', SAID, 'ledger'], ['arctan 1', PI / 4, 'ledger'], ['ⅉ²', -1, 'SL-2'], ['∞ + 1', '+∞', 'ledger'], ['[1, 2] ∖ [2]', 1, 'ledger'], ['¬(1 > 2)', 1, 'ledger'], ['1 < 2 ∧ 2 < 3', 1, 'ledger'], ['1 > 2 ∨ 2 < 3', 1, 'ledger'], ['1 < 2 ⊻ 2 < 3', 0, 'ledger'], ['1 < 2 ⊕ 2 < 3', 0, 'ledger'],
  ['{1 + 2} × 3', 9, 'ledger'], ['Γ(5) + 1', 25, 'ledger'], ['cosec 1 + 1', 1 / sin(1) + 1, 'SL-1'], ['2cosec²(1)', 2 / sin(1) ** 2, 'SL-1'], ['cosech 1', 1 / sinh(1), 'SL-1'], ['sec 1', 1 / cos(1), 'ledger'], ['csc 1', 1 / sin(1), 'ledger'], ['cot 1', 1 / tan(1), 'ledger'], ['asin 0.5 + acos 0.5 + atan 1', 0.75 * PI, 'ledger'], ['arccos 0.5', PI / 3, 'ledger'], ['cosh 1 − sinh 1', exp(-1), 'ledger'], ['tanh 1', Math.tanh(1), 'ledger'], ['asinh 2', asinh(2), 'ledger'],
  ['lg 100', 2, 'ledger'], ['lb(8)', 3, 'ledger'], ['log₁₀ 100', 2, 'ledger'], ['sin 90°', 1, 'ledger'], ['sin(1 rad)', sin(1), 'ledger'], ['3′ + 6″', '3 ft + 6 in', 'ledger'],
  ['∑(k^2, 1, 3, k) + 1', 15, 'SL-2'], ['Σ(y^2, 1, 3, y) + 1', 15, 'ledger'], ['2∏(k, 1, 4, k)', 48, 'SL-2'], ['∫(y^2, 0, 3)', 9, 'ledger'], ['d/dy(y^3)', '3y²', 'ledger'], ['∂(y^3, y)', '3y²', 'SL-2'], ['lim(sin(y)/y, y, 0)', 1, 'SL-2'], ['sum(2k, 1, 3, k) + 1', 13, 'SL-6'], ['product(2k+1, 1, 2, k)', 15, 'SL-6'], ['sum(2n, n, 1, 3)', 12, 'SL-6'], ['4sum(1/k, 1, 2, k)', 6, 'SL-6'], ['integrate(2y, y)', 'y² + C', 'SL-6'], ['integrate(3y^2 + 1, y)', 'y³ + y + C', 'SL-6'], ['integrate(2t, 0, 3, t)', 9, 'SL-6'], ['tan 80% mod 1', tan(0.8) % 1, 'SL-4'], ['tan²sum(k^2, 1, 3, k)', tan(14) ** 2, 'SL-7'], ['tan²log₁₀ .3', tan(log10(0.3)) ** 2, 'SL-7'], ['x²log₂ 8', 3 * x * x, 'SL-7'],
  ['‖[3, 4]‖ + 1', 6, 'ledger'], ['dot([1, 2], [3, 4])', 11, 'ledger'], ['cross([1, 0, 0], [0, 1, 0])', '[0  0  1]', 'ledger'], ['det([1, 2; 3, 4])', -2, 'ledger'], ['Re(3+4i) + Im(3+4i)', 7, 'ledger'], ['arg(i)', PI / 2, 'ledger'], ['conj(3+4i) + 4i', 3, 'ledger'],
  ['₅C₂ + 1', 11, 'ledger'], ['₅P₂ + 1', 21, 'ledger'], ['₅H₂ + 1', 16, 'ledger'], ['1 km → m', '1000 m', 'ledger'], ['3 Ω + 2 Ω', '5 Ω', 'ledger'], ['min(1, 2) + max(1, 2)', 3, 'ledger'], ['sgn(−3)', -1, 'ledger'],
  // several values in brackets after a space: gcd (12, 8) + 1 was gcd([12 8] + 1), 1 without a word
  ['gcd (12, 8) + 1', 5, 'SL-3'], ['atan2 (1, 2) − 1', Math.atan2(1, 2) - 1, 'SL-3'], ['2 lcm (4, 6) + 1', 25, 'SL-3'], ['comb (5, 2) + 1', 11, 'SL-3'], ['gcd² (12, 8) + 1', 17, 'SL-3'], ['5 xor (2, 3)', '[7  6]', 'manual'], ['20% mod 3', 0.2, 'SL-4'], ['20% rem 3 + 1', 1.2, 'SL-4'], ['x% mod 3', 0.017, 'SL-4'], ['7 mod 50%', 0, 'manual'], ['log₂7log₂9', log2(7 * log2(9)), 'SL-5'], ['log₂ 7log₂ 9', log2(7 * log2(9)), 'SY-3'],
  ['(α+β+γ+δ+ε+ζ+η+θ+ι+κ+λ+μ+ν+ξ+ο+ρ+σ+τ+υ+φ+χ+ψ+ω) − (α+β+γ+δ+ε+ζ+η+θ+ι+κ+λ+μ+ν+ξ+ο+ρ+σ+τ+υ+φ+χ+ψ+ω)', 0, 'ledger'], ['lb 8', '8 lb', 'the unit'], ['rank([30, 10, 20])', '[3  1  2]', 'ledger'],
  // (the signs of the ledger that no function of the engine is for: said, not worked out)
  ['2ⁿ', null, 'NG-71: it was 2 with a notice'], ['[1, 2; 3, 4]ᵀ', '[1  3; 2  4]', 'the reviewer 12-23 05:01 (it was only said)'], ['[1, 2; 3, 4]⊤', '[1  3; 2  4]', 'the reviewer 12-23 05:01 (it was only said)'], ['∬(y, 0, 1)', null, 'NG-71'], ['z̄', null, 'NG-71: it was z with a notice'], ['abs(2∠3)', 2, 'ledger'], ['Θ+Λ', SAID, 'ledger'], ['Ξ+Π', SAID, 'ledger'], ['Φ+Ψ', SAID, 'ledger'], ['Δ', SAID, 'ledger'], ['I + 1', SAID, 'ledger'], ['log (100, 10) + 1', 3, 'manual'],
  // the factorial of a value that is not whole for sure (fix/factorial-221): min is the minute too; a quotient, a root, π, a function of a whole number, and a space before the !
  ['min(0.5, 2)!', half, 'NG-1'], ['2min(1.5, 2)! + 1', 2 * gamma(2.5) + 1, 'NG-1'], ['min(3, 4)!', 6, 'NG-1'], ['min²(1.5, 2)', 2.25, 'NG-1'], ['(1/2)!', half, 'NG-3'], ['(3/2)! + 1', gamma(2.5) + 1, 'NG-3'], ['(4/2)!', 2, 'NG-3'], ['sin(1)!', gamma(sin(1) + 1), 'NG-3'], ['2 sin(1)!', 2 * gamma(sin(1) + 1), 'NG-3'],
  ['0.5 !', half, 'NG-3'], ['ln √2!', 0.22619128676100345, 'D-137: √ keeps its !'], ['9 mod (1/4)!', 9 % gamma(1.25), 'NG-3'], ['ln sin (3)', log(sin(3)), 'D-130'], ['tan²50% mod 6', tan(0.5) ** 2, 'D-130'], ['2²3²!', 4 * fact(9), 'D-130'], ['(0.5) ! + 1', half + 1, 'NG-3'], ['√5!', gamma(sqrt(5) + 1), 'NG-3'], ['√4!', 2, 'NG-3'], ['π!', gamma(PI + 1), 'NG-3'], ['2e!', 2 * gamma(E + 1), 'NG-3'], ['50%!', half, 'NG-3'], ['sin(30°)!', half, 'NG-3'], ['((1/2)! + 0.5)!', gamma(half + 1.5), 'NG-3'], ['xsin(0.5)!', x * gamma(sin(0.5) + 1), 'NG-3'], ['|−1/2|!', half, 'NG-3'],
  ['gcd(4, 6)!', 2, 'manual'], ['floor(2.5)!', 2, 'manual'], ['sum(k, 1, 4, k)!', fact(10), 'manual'], // ((fix/args-semicolon-221) ";" between the values of a call; a number after a power; a word right after brackets, ! or a number; brackets not closed yet)
  ['gcd (12; 8) + 1', 5, 'NG-15'], ['lcm (4; 6) + 1', 13, 'NG-15'], ['max(1;2) + max(det([1, 2; 3, 4]); 0)', 2, 'NG-15'], ['sum(k; 1; 4; k)', 10, 'NG-15'], ['3²2log₂ 8', 54, 'NG-11'], ['3²2log₂(8)', 54, 'NG-11'],
  ['cosec^2 1', 1 / sin(1) ** 2, 'NG-12'], ['(3)mod 2', 1, 'NG-13'], ['3!mod 4', 2, 'NG-13'], ['3!mod(4)', 2, 'NG-13'], ['3mod 2', 1, 'NG-13'], ['(7)rem 5', 2, 'NG-13'], ['(7)rem(5)', 2, 'NG-13'], ['5mod(7, 3)', 5, 'NG-13'], ['3²mod 4', 1, 'NG-13'], ['(7)xor(3)', 4, 'NG-13'], ['ln²(5', log(5) ** 2, 'D-130'], ['gcd²(12, 8', 16, 'D-130'],
  // ((fix/percent-args-221) a number with its groups and %; a percentage as a value of a function; the derivative of a factorial, ψ(3) · 2! at 2)
  ['1 000% mod 7', 3, 'NG-17'], ['1 389%^2', 192.9321, 'NG-17'], ['4 973% mod 1', 0.73, 'NG-17'], ['1 000%!', fact(10), 'NG-17'], ['sin²1 000% mod 7', sin(10) ** 2, 'NG-17'], ['1 234%² + 1', 153.2756, 'NG-17'],
  ['normdist(2, 2%, 2)', 0.12219517545349978, 'NG-19'], ['normdist(2, -2%, 2)', 0.11977554886400668, 'NG-19'], ['rect_perimeter(5, 2%)', 10.04, 'NG-19'], ['rect_perimeter(5, (2%)^2)', 10.0008, 'NG-19'], ['sln(6, 200%, 3)', 4 / 3, 'NG-19'], ['2 - (3%)', 1.97, 'D-137'], ['max(3%, 2%) + 1', 1.03, 'NG-19'],
  ['diff(y!, y, 1, 2)', 2 * 0.9227843350984671, 'NG-18'], ['3diff(factorial(y), y, 1, 2)', 6 * 0.9227843350984671, 'NG-18'], ['diff((2y)!, y, 1, 1)', 4 * 0.9227843350984671, 'NG-18'], ['diff(subtract(2, y), y, 1, 3)', -1, 'D-130'], ['subtract(5, 2%)', 4.98, 'D-130'],
  ['tr([1, 2; 3, 4]) × 1', '[(1 tr)  (2 tr); (3 tr)  (4 tr)]', 'SL-8: the page gives no answer (test-bars221)']
  // NG-22 (fix/bars-end-221): bars that end together, with something after them; between two values "or" as well, so said
  , ['|2 |5.13|| 3', 30.78, 'NG-22'], ['2||2|| - 2%', 3.92, 'NG-22'], ['2 ||2|| - 2', 2, 'NG-22'], ['||2|| ||2| - 2|', 0, 'NG-22'], ['2||-3|-5|', 4, 'NG-9'], ['|2|-3||', 6, 'NG-10'], ['|2|x|+1|', 2 * x + 1, 'NG-11'], ['|x|+2|x|', 3 * x, 'NG-11'],
  ['2||2|| 3', null, 'NG-22'], ['|-2|-3|-4|', null, 'NG-12'],
  // right with the one parser in the drawing (S3): until then another value when drawn and read back; and a day in the text for the engine, read a second time (S2)
  ['4878 − 7 − 2', 4869, 'NG-26: read back 4878-7-2, a date; a date in the textbook input only with two digits each, 2026-12-23'], ['-ln^(2)0xF e', -(log(15) ** 2) * E, 'read back 0xFe, the number'],
  ['2026 - 12 - 23', 1991, 'S2'], ['9529÷7÷5', 9529 / 35, 'S2'], ['cosh⁻¹(2)', Math.acosh(2), 'S2'], ['arccoth(2)', atanh(0.5), 'S2'],
  ['[5% 10%] × 2', '[0.1  0.2]', 'NG-33'], ['[3% 4%]', '[0.03  0.04]', 'NG-33'] // (a space parts the elements, as in [5 10])
  ,
  // ((the reviewer, 12-23 04:04) kept by the tree)
  ['2 0xF', null, 'NG-35'], ['0xG', null, 'NG-36'], ['0x + 1', 1, 'NG-48'], ['3x² + 0x + 1', 3 * x * x + 1, 'NG-48'], ['0x² + 3', 3, 'NG-48'], ['2026 - 12 - 23', 1991, 'NG-47, drawn as NG-26'], ['2020−10−10', 2000, 'NG-47, drawn as NG-26'], ['90°²', '2.4674011002723396547 sr', 'the owner 12-23'], ['1e+1!', 3628800, 'NG-52'], ['10%%', null, 'NG-37'], ['|[3, 4]|', null, 'NG-38'], ['[1, 2; 3, 4]^T', '[1  3; 2  4]', 'NG-39'], ['(x+1)^2 to solve', null, 'NG-40'], ['(x+1)^2 to expand', (x + 1) * (x + 1), 'NG-134'], ['[5% 10%]', '[0.05  0.1]', 'NG-37'], ['2∗3', 6, 'S1'],
  ['||−3||-3|| +3', 12, 'NG-46'], ['2 ||-3| |4|| - 1', 23, 'NG-46'], ['||-3||4|| - 1', 11, 'NG-46'],
  ['2﹢3', 5, 'S1'], ['3inf', '+∞', 'S1']
  // (the owner, 12-23 05:35, D-137; those with S3 are still drawn the way before)
  , ['x²⁻¹', x, '2.2.0: a run of raised signs is one exponent'], ['3⁻¹⁻¹', 1 / 9, '2.2.0'], ['ln 5!', 4.787491742782046, 'D-137'], ['log₂ 8!', 15.299208018387279, 'D-137'], ['√5!', 2.5134797997227309, 'D-137'], ['100 + (10%)', 100.1, 'D-137'], ['100 + 10%', 110, 'D-137'], ['100 + -10%', 90, 'D-137'], ['diff(2t)', 2, 'D-137'],
  ['integrate(2t)', "'t'² + C", 'D-137'], ['diff(πa²)', "6.2831853071795864769'a'", 'D-137'], ['5 and 3 or 0', 1, 'and before or'], ['0 and 3 or 1', 1, 'and before or'], ['6 m/2 m/s/s', '3 s²', 'S2']
  // (the forms left to the old way until then: the reviewer, 12-23 05:01)
  , ['10:30 + 1:45', 12.25, 'S2'], ['1:30:00 to s', '5400 s', 'S2'], ['6:2', SAID, 'D-181'], ['6:02', 6 + 2 / 60, 'S2'], ['5 ft in cm', '152.4 cm', 'D-181'], ['9 to cm', SAID, 'D-181'], ['now to IST', SAID, 'D-187: India, Ireland or Israel'], ['5 m to apples', SAID, 'D-185'], ['5 choose 2', 10, 'D-195: 5 nCr 2 (said to be unknown until then, D-184)'], ['sen(30°)', 0.5, 'D-186'], ['tg 45°', 1, 'D-186'], ['sen² 30°', 0.25, 'D-186'], ['cotg(45°)', 1, 'D-186'], ['ctg 45°', 1, 'D-186'], ['4 arctg 1', PI, 'D-186'], ['arccosec(2)', PI / 6, 'D-186'], ['tgh(0) + senh(0)', 0, 'D-186'], ['5 ⊕ 3', 6, 'D-181'], ['min 3, 5', 3, 'D-181'], ['1, 2', '[1  2]', 'S2'], ['not 5', 0, 'S2'], ['not(1 > 2)', 1, 'S2: it was 0 tonnes'], ['not 1 > 2', 1, 'S2'], ['{1, 2} ∪ {2, 3}', '[1  2  3]', 'S2: a product before'],
  ['({1, 2} ∪ {2, 3}) ∩ {2}', 2, 'S2'], ['x||x|×|x||', x * x * x, 'S2'], ['³√27', 3, 'S2: it was 27 · √3'], ['2 × ³√8', 4, 'S2'], ['3³√4', 54, 'S2'], ['undefined', null, 'S2'], ['(', null, 'S2'], ['()', null, 'S2'], ['nCr(5, 2)', 10, 'NG-21']
  , ['diff(x²) where x = 3', 6, 'VA-1'], ['diff(x², x) where x = 3', 6, 'VA-1'], ['sum(k², k, 1, 3) where k = 2', 14, 'VA-1'], ['integrate(x², 0, x) where x = 3', 9, 'VA-1']
  , ['ln √ 2', 0.34657359027997264, 'NG-45'], ['√ √ 16', 2, 'NG-45'], ['sin ∛ 8', 0.9092974268256817, 'NG-45']
  // (open until the tree: NG-21, 33, 34)
  , ['[5% 10%] × 2', '[0.1  0.2]', 'NG-33'], ['[3% 4%]', '[0.03  0.04]', 'NG-33'], ['∫ x^2 dx', 'x³ / 3 + C', 'NG-34'], ['∫ 2x dx', 'x² + C', 'NG-34'], ['∫(x^2)dx', 'x³ / 3 + C', 'NG-34'], ['∫ xdx', 'x² / 2 + C', 'NG-34'], ['∫ t² dt', "'t'³ / 3 + C", 'NG-34'], ['nCr(5, 2) + 1', 11, 'NG-21'], ['nPr(8, 2)', 56, 'NG-21']
  , ['x to hex where x = 255', '0xFF', 'NG-68']
  , ['x km to m where x = 2', '2000 m', 'NG-68']
  , ['5 km to m + 3', null, 'NG-68']
  , ['5 km to m*2', null, 'NG-68']
  , ['90° − 30′ to °', '89.5°', 'NG-69']
  , ['30° + 2 × 15′ to °', '30.5°', 'NG-69']
  , ['15′ + 30° to °', '30.25°', 'NG-69']
  , ['90° − (30′ + 30″) to °', '89.491666666666666667°', 'NG-69']
  , ['1°/1′', 60, 'NG-69']
  , ['1° > 30′', 'true', 'NG-69']
  , ['6 ft − 3″ to in', '69 in', 'NG-69']
  , ['2 × 10% of 50', 10, 'NG-70']
  , ['50% of 30% of 200', 30, 'NG-70']
  , ['10% of 50 + 2', 7, 'NG-70']
  , ['100 − 10% of 50', 95, 'NG-70']
  , ['√[3]8', 2, 'NG-71']
  , ['2 seconds', '2 s', 'NG-96'], ['2 second', '2 s', 'NG-96'], ['3 m/second', '3 m/s', 'NG-96'], ['1 arcsecond to °', '0.00027777777777777777778°', 'NG-96'], ['1 section to m^2', '2589998.4703195212842 m²', 'NG-96'], ['2seconds', '2 s', 'NG-96']
  , ['limit(2x₁, x₁, 1.2)', 2.4, 'NG-92']
  , ['diff(x₁^2, x₁, 1, 3)', 6, 'NG-92']
  // (the variable of a function under another of its names)
  , ['lim(k₂, 4, k₂)', 4, 'NG-130']
  , ['lim(6 × mean, 4, mean)', 24, 'NG-130']
  , ['∂(x₁^2, x₁, 1, 3)', 6, 'NG-130']
  , ['solve(2x₁+1 = 4, x₁)', 1.5, 'NG-92']
  , ['xα where α = 1.2, x = 2', 2.4, 'NG-93']
  , ['xθ where θ = 1.2, x = 2', 2.4, 'NG-93']
  , ['rate rate where rate = 1.2', 1.44, 'NG-93']
  , ['integrate(2rate, rate, 0, 3)', 9, 'NG-93']
  , ['integrate(2rate, rate)', '"rate"² + C', 'NG-93']
  , ['diff(x₁^2, x₁)', '2 "x₁"', 'NG-93'], ['0x75 42π / π', 30018, 'NG-75'], ['0.005k!', 120, 'NG-91'], ['2kx!  where x = 3', 12000, 'NG-91'], ['2+3=', 5, 'as on a calculator'], ['2+3 =', 5, 'as on a calculator'], ['2=+3=', null, 'NG-83']
  , ['x½ where x = 4', 2, 'cover']
  , ['min²(4, 5)', 16, 'cover']
  , ['limit((1 + 1/n)^n, inf)', 2.718281828459045, 'cover']
  , ['bln(b) where b = 2', 1.3862943611198906, 'cover']
  , ['0xAF F6x where x = 2', 90092, 'cover']
  , ['3²√[3]8', 18, 'cover']
  , ['log₂ min²(4, 5)', 4, 'cover']
  , ['2nCr(5, 2)²', 200, 'cover']
  , ['1 < 2 and 2 < 3 < 4', 'true', 'cover']
  , ['2alphax where alpha = 3 and x = 2', 12, 'NG-82']
  , ['0x75 42π', 94304.32827545841, 'NG-82']
  , ['max(5,)', null, 'NG-83']
  , ['min(3,)3', null, 'NG-83']
  , ['8+%', null, 'NG-83']
  , ['4÷%', null, 'NG-83']
  , ['(=70)!', null, 'NG-83']
  , ['30×(=π)', null, 'NG-83']
  , ['4=!', null, 'NG-83']
  , ['[1, ]', null, 'NG-83']
  , ['(,1)', null, 'NG-83']
  , ['5 +', 5, 'D-144'], ['1.5+2.25/', 3.75, 'D-144'], ['max(5,', 5, 'D-144'], ['2 × 3 × (', 6, 'D-144'], ['2+*3', null, 'D-140'], ['3*/4', null, 'D-140'], ['-', null, 'D-140'], ['union([], [1 2])', '[1  2]', 'NG-102'], ['dimension([])', 0, 'NG-102'], ['setdiff([11 4], [])', '[4  11]', 'NG-102'], ['6 nCr(21, 2)', 1260, 'NG-99'], ['3 cos nCr(4, 2)', 2.8805108599510977, 'NG-99']
  , ['0x7B.C', '123 + 3/4', 'NG-102'], ['0x0.F7 + 1', 1.96484375, 'NG-102'], ['5^^3', 6, 'NG-102'], ['2 =< 3', 'true', 'NG-102'], ['2 => 3', 'false', 'NG-102'], ['1 000e3 + 1', 1000001, 'NG-102'], ['2 rem', '20 mGy', 'NG-102'], ['5 rem + 1 rem', '6 rem', 'NG-102'], ['5 rem 3', 2, 'NG-102'], ['| 2 |+2| -3 |', 8, 'NG-102'], ['1 nand 1 nor 0', null, 'D-140'] // (answered in 2.2.0 and refused by the tree at first)
  , ['2 Second', '2 s', 'NG-96'], ['2 SECOND', '2 s', 'NG-96'], ['2 Section to m^2', '5179996.9406390425684 m²', 'NG-96'], ['1 Arcsecond to °', '0.00027777777777777777778°', 'NG-96']
  , ['9_933x where x = 2', 19866, 'NG-114'], ['5_000km', '5000 km', 'NG-114'], ['1_000π', 3141.592653589793, 'NG-114']
  , ['−3 dBm to mW', '0.501187233627272285 mW', 'NG-201'], ['−10 dBW to W', '0.1 W', 'NG-201'], ['2 × −3 dBm to mW', '1.00237446725454457 mW', 'NG-201']
  , ['−5 °C + 10 K', '278.15 K', 'NG-164'], ['−40 °C = −40 °F', 'true', 'NG-164'], ['−10 °C = 14 °F', 'true', 'NG-164'], ['−5 °C < −5 °F', 'false', 'NG-164'], ['−40 °C + 0 K', '233.15 K', 'NG-164'], ['20 °C − 5 °C', '15 °C', 'NG-164'], ['−273.15 °C = 0 K', 'true', 'NG-164']
  , ['5 degrees celsius to °F', '41 °F', 'NG-165'], ['98.6 degrees fahrenheit to celsius', '37 °C', 'NG-165'], ['−40 deg F to deg C', '−40 °C', 'NG-165'], ['25 ° C to ° F', '77 °F', 'NG-165']
  , ['hex(1F)', 31, 'NG-205'], ['hex(1F 2)', 498, 'NG-413'], ['bin(1010 1100)', 172, 'NG-413'], ['hex(20%)', 0.32, 'NG-412'], ['len(2x)', 2, 'NG-412'], ['len(1+2i)', 4, 'NG-412'], ['len(x²)', 2, 'NG-412'], ['len(π)', 1, 'NG-412'], ['len(12 34)', 5, 'NG-412'], ['2 hadamard([1 2 3])', 12, 'NG-415'], ['hex 1F + 1', 32, 'NG-205'], ['100 + 2x% where x = 5', 110, 'NG-211'], ['100 − 2(3)%', 94, 'NG-211'], ['2 kx where x = 3', 6000, 'NG-207'], ['0x.8 + 1', 1.5, 'NG-209']
  , ['6 plus 2', 8, 'NG-216'], ['6 minus 2 per 4', null, 'U-07: 2 × 4 or 2 ÷ 4'], ['6 times 2', 12, 'NG-216'], ['sum(k, k, 1, 10) = 55', 'true', 'NG-215']
  , ['((x+1) where x = 2) × 3', 9, 'NG-500'], ['(x+1 where x = 2) − 0', 3, 'NG-500'], ['3(x where x = 2)', 6, 'NG-500'], ['sin(x where x = 2)', 0.90929742682568169540, 'NG-500'], ['(diff(x², x) where x = 3) + 1', 7, 'NG-500'], ['3 sec', null, 'NG-125']
  , ['d/dx x² where x = 3', 6, 'NG-133'], ['d/dx 3x² where x = 3', 18, 'NG-133'], ['2 d/dx x² where x = 3', 12, 'NG-133'], ['1 + d/dx x² where x = 3', 7, 'NG-133'], ['d/dx x²·x where x = 3', 27, 'NG-133'], ['d/dx x²/2 where x = 3', 3, 'NG-133'], ['d/dx (x+1)² where x = 3', 8, 'NG-133'], ['d/dx(x²) x where x = 3', 18, 'NG-133'], ['d²/dx² x³ where x = 3', 18, 'NG-133'], ['d^2/dx^2 x³ where x = 3', 18, 'NG-133'], ['∂/∂x x² where x = 3', 6, 'NG-133'], ['d/dx −x² where x = 3', -6, 'NG-133'], ['d/dx x² (x+1) where x = 3', 33, 'NG-133'], ['d/dx x² + 1', null, 'NG-133'], ['d/dy y³ where y = 2', 12, 'NG-133'], ['d/dx sin x where x = 0', 1, 'NG-133']
  , ['¬(¬5)', 5, 'NG-221'], ['ℑ((−1)^(1/5))^2', 0.34549150281252628795, 'NG-222'], ['2|−3|4|−5|', null, 'NG-223']
  , ['log3(9)', 2, 'NG-224'], ['log5(25) + 1', 3, 'NG-224'], ['log16(4)', 0.5, 'NG-224'], ['log7(49)²', 4, 'NG-224']
  , ['log_3(9)', 2, 'NG-313'], ['2log_3 9 + 1', 5, 'NG-313'], ['log_3(9)²', 4, 'NG-313'], ['log_3²(27)', 9, 'NG-313'], ['log_0.5(8)', -3, 'NG-313'], ['log_{3}(9)', 2, 'NG-313'], ['log_(3)(9)', 2, 'NG-313'], ['log_e(e³)', 3, 'NG-313'], ['log_2√16', 2, 'NG-313'], ['log_25 5', 0.5, 'NG-313'], ['log_10.5(110.25)', 2, 'NG-313'], ['log_x(9)', null, 'NG-315'], ['log_a(9)', null, 'NG-315'], ['log₃(9) = 2', 'true', 'NG-316'], ['log₂(8) = 2', 'false', 'NG-316'], ['log₂(n) = 3', 8, 'NG-316'], ['log_e(n) = 0', 1, 'NG-316'], ['2xlog_3x where x = 9', 36, 'NG-313']
  , ['not 1 ∧ 0', 0, 'NG-317'], ['not 0 ∨ 1', 1, 'NG-317'], ['not 1 & 0', 0, 'NG-317'], ['not 5 | 1', 1, 'NG-317'], ['not 1 > 2 ∧ 1', 1, 'NG-317'], ['0 ∨ ¬1', 0, 'NG-318'], ['¬0 ∨ 0', 1, 'NG-318'], ['¬1 ∨ (1 > 2)', 0, 'NG-318'], ['1 ∧ (0 ∨ ¬1)', 0, 'NG-318'], ['¬5 ∨ 2', -6, 'NG-318'], ['0 | ¬1', -2, 'NG-318']
  , ['log2+1', null, 'NG-320'], ['exp2·3', null, 'NG-320'], ['log10!', null, 'NG-320'], ['sin²+1', null, 'NG-320'], ['exp2−1', 0.5, 'NG-320'], ['log2 8 + 1', 4, 'NG-320']
  , ['zeta2%', -0.51878821148283134592, 'NG-319'], ['erf2%', 0.022564574691844943866, 'NG-319'], ['gamma2 3', 3, 'NG-319'], ['2erf2 + 1', 2.9906445300420216, 'NG-319'], ['erf2.5', 0.99959304798255504106, 'NG-319']
  , ['9//2 g', '4 g', 'NG-314'], ['7//2 m', '3 m', 'NG-314'], ['9 m//2 m', 4, 'NG-314'], ['100\\3 m', '33 m', 'NG-314'], ['7//2x where x = 1', 3, 'NG-314'], ['7//2 x where x = 2', 6, 'NG-314']
  , ['7××3', null, 'NG-84']
  , ['7 × × 3', null, 'NG-84']
  , ['1÷÷4', null, 'NG-84']
  , ['7×÷3', null, 'NG-84']
  , ['7**3', 343, 'NG-84']
  , ['7//3', 2, 'NG-84']
  , ['total([1 2] .* [3 4])', 11, 'NG-85']
  , ['total([1 2] ./ [4 4])', 0.75, 'NG-85']
  , ['total([1 2] .^ 2)', 5, 'NG-85']
  , ['5 + ½', 5.5, 'NG-85']
  , ['2½', 2.5, 'NG-85']
  , ['4 × ½²', 1, 'NG-85']
  , ['5‱', 0.0005, 'NG-85']
  , ['5_000', 5000, 'NG-85']
  , ['total(1…5)', 15, 'NG-85']
  , ['total(1...5)', 15, 'NG-85']
  , ['5 + 3 # total', 8, 'NG-85']
  , ['-.π', null, 'NG-85']
  , ['4+.x', null, 'NG-85']
  , ['⌊2.5)', null, 'NG-85']
  , ['5 mod^2(3)', null, 'NG-85']
  , ['1.2.3', null, 'NG-85']
  , ['1..5', null, 'NG-85']
  , [':5', null, 'NG-85']
  , ['not', null, 'NG-85']
  , ['|2, 3|', null, 'NG-85']
  , ['[1 2)', null, 'NG-85']
  , ['5)4', 20, 'D-140']
  , ['5+3)×2', 16, 'D-140']
  , ['3)!', 6, 'D-140'], ['5!!=15', 'true', 'd997ed5e: it was 5! ≠ 15'], ['5!!=16', 'false', 'd997ed5e']
  , ['log₁₀ 4!', 1.380211241711606, 'NG-72']
  , ['2kx', '2000x', 'NG-73']
  , ['2kxy', '2000xy', 'NG-73']
  , ['2.5kπ', 7853.981633974483, 'NG-73']
  , ['0x5F 4D', 24397, 'NG-75']
  , ['0xFF 4D 5E', 16731486, 'NG-75']
  , ['(10:30)', 10.5, 'D-138']
  , ['2 × (5:29)', 10.966666666666667, 'D-138']
  , ['[1:3]', '[1  2  3]', 'D-138']
  , ['(1:30:15) × 2', 3.0083333333333333, 'D-138']
  , ['tln t where t = 1.2', 0.21878586815274555, 'NG-77']
  , ['integrate(tln t, t)', "(ln('t') × 't'²) / 2 − 't'² / 4 + C", 'NG-77']
  , ['tsin t where t = 1', 0.8414709848078965, 'NG-77']
  , ['ksqrt(k) where k = 4', 8, 'NG-77']
  , ['2tln(t) where t = 1', 0, 'NG-77']
  , ['sum(ksin(k), k, 1, 2)', 2.6600658384592599, 'NG-77']
  , ['sin2θW', 0.223, 'NG-78']
  , ['sin2θ_W', 0.223, 'NG-78']
  , ['integrate(a t, a, 1, t) where t = 2', 3, 'NG-79']
  , ['√[3](8) + 1', 3, 'NG-71']
  , ['2√[4]16', 4, 'NG-71']
  , ['5 nCr 2²', 5, 'NG-71']
  , ['5 nCr 2 + 1', 11, 'NG-71']
  , ['ln⁻¹(2)', null, 'NG-71']
  , ['log⁻¹(2)', null, 'NG-71']
  , ['exp⁻¹(2)', null, 'NG-71']
  , ['log₂⁻¹(8)', null, 'NG-71']
  , ['H₃', null, 'NG-71']
  , ['H₄,₂', null, 'NG-71']
  , ['x₁ + x₁', null, 'NG-71']
  , ['x₁ where x₁ = 3', 3, 'NG-71'], ['x₁ x₂ where x₁ = 3, x₂ = 4', 12, 'NG-71: it was 9 with a notice']
  , ['a : b', null, 'NG-71']
  , ['|5|3|', null, 'NG-71']
  , ['ln|-3|!', 1.791759469228055, 'D-137']
  , ['ln 2|-3|!', 2.4849066497880004, 'D-137']
  , ['ln 2×3!', 4.1588830833596715, 'D-137']
  , ['2+3)', 5, 'S2']
  , ['(2+3))+1', 6, 'S2']
  , ['2)+3)*2', 10, 'S2']
  , ['2nCr(5, 2)', 20, 'S2']
  , ['-nCr(20, 2)', -190, 'S2']
  , ['5|3', 7, 'S2']
  , ['ℜ(1+2i)^2', 1, 'NG-135'], ['ℑ(3+2i)²', 4, 'NG-135'], ['2ℜ(3+2i)', 6, 'NG-135'], ['ℑ(1+2i)!', 2, 'NG-135'], ['5•2+1', 11, 'NG-137'], ['len(“abc”)', 3, 'NG-137'], ['2|-3|4|-5|', null, 'NG-136'], ['|-3|4|-5|', null, 'NG-136'], ['|2|-3|+1|', 7, 'NG-136'],
  // a capital K for the prefix k (2.2.2, the owner's decision D-147), said after =; K · g with a space or a sign
  ['300 km / 100 kmh / (1 h)', 3, 'D-183'], ['(100 kmh)^2/(1 m/s)^2', (100 / 3.6) ** 2, 'D-183'], ['50 kmh × 2 h / (1 km)', 100, 'D-183'], ['100 kmh⁻¹ / (1 km/h)', 100, 'D-183'], ['5 km h / (1 km·h)', 5, 'D-183'], ['5 Kg / (1 kg)', 5, 'D-147'], ['5Km/(1 m)', 5000, 'D-147'], ['3 Khz/(1 Hz)', 3000, 'D-147'], ['2 Kw/(1 W)', 2000, 'D-147'], ['2 KWH/(1 J)', 7.2e6, 'D-147'], ['4 KΩ/(1 Ω)', 4000, 'D-147'], ['5 KB/(1 B)', 5000, 'D-147'],
  ['3 Km²/(1 m²)', 3e6, 'D-147'], ['5 K g/(1 K × 1 g)', 5, 'D-147'], ['6 K·g/(2 K·g)', 3, 'D-147'], ['3 Kph/(1 km/h)', 3, 'D-147: a name of its own, as before'], ['Km where K = 2 and m = 3', 6, 'D-147: variables first'],
  // changed without a word since 2.2.0, mended or said (fix/silent-changes-221)
  ['A′ = 3', null, 'NG-326'], ["P1'=(0, 0, 1)", null, 'NG-326'], ['y″ = 3', null, 'NG-326'], ['\\frac{1}{2}', 0.5, 'NG-344'], ['2\\cdot 3', 6, 'NG-344'], ['5足す3の2乗', 14, 'NG-342'], ['2 to the power of 3', 8, 'NG-342'], ['1.5E', null, 'NG-346'], ['√∠(2π)', 1, 'NG-348'],
  ['5 d/dx', null, 'NG-329'], ['d/dx + 1', null, 'NG-329'],
  ['gcd (12), 18', 6, 'NG-235'], ['gcd (12) + 6, 27', 9, 'NG-424'], ['3 R_∞ / rydberg', 3, 'NG-215'],
  ['integrate(2x, x, x, 3) where x = 1', 8, 'NG-333'], ['integrate(x y, y, 0, x) where x = 2', 4, 'NG-336'], ['integrate(integrate(x y, y, 0, x), x, 0, 1) where z = 1', 0.125, 'NG-336'], ['limit((x²−y²)/(x−y), y, x) where x = 3', 6, 'NG-336'], ['3 × (¬1 and 1)', 0, 'NG-335'], ['1 + (¬2 or 0)', 1, 'NG-335'], ['(¬1) and 1', 0, 'NG-335'], ['¬5 + 0', -6, 'NG-335: alone, the bits as before'],
  // decided for 2.3.0
  ['9.8 m/second2/(1 m/s²)', 9.8, 'NG-567'], ['3 kΩ2/(1 kΩ²)', 3, 'NG-567'], ['5 abΩ2/(1 abΩ²)', 5, 'NG-567'], ['mean(2, nCr²(2, 1))', 3, 'NG-823'], ['3 + nCr^2(4, 2)', 39, 'NG-823'], ['kx where x = 4, kx = 5', 5, 'NG-557'],
  ['total([7 --3])', 10, 'NG-559'], ['total([7 −+3])', 4, 'NG-559'], ['total([5‰ 7])', 7.005, 'NG-560'], ['total([5 nCr 2])', 10, 'NG-562'], ['total([7 mod 3 1])', 2, 'NG-562'], ['total([1 and 0])', 0, 'NG-564'], ['total([30 s (3 s)])/(1 s)', 33, 'NG-563'],
  ['∫(2x, x) dx', null, 'NG-83: two ways'], ['∫(0, 1) x² dx', null, 'two ways'], ['a where a = 2 = 3', null, 'fix/screen-230'], ['mod = 5', null, 'NG-357'], ['replace(600%, 2, 3)', 6, 'NG-573'],
  ['∫(0, 1) x dx', null, 'NG-146'], ['∫[0, 1] x dx', null, 'NG-146'], ['∫(0, 1) 2x dx', null, 'NG-146'], ['3 + nCr²(4,2)', 39, 'NG-823'], ['|nPr⁴(3,2)|', 1296, 'NG-823'], ['mean(2, nCr^2(2,1))', 3, 'NG-823'],
  ['nsin(2) / n', Math.sin(2), 'NG-159'], ['4186 J/(kg °C) × 2 kg × 10 K / J', 83720, 'NG-379'], ['1 btu / J', 1055.05585262, 'NG-380'], ['nsin^(2)(2) / n', Math.sin(2) ** 2, 'NG-159'], ['(-10 °C = 14 °F) + 0', 1, 'NG-583'], ['(-10 °C < -20 °F) + 0', 0, 'NG-583'], ['nsin²(2) / n', Math.sin(2) ** 2, 'NG-159'], ['nsum(k, k, 1, 3) / n', null, 'D-184: a letter run on before a function of several values: said'], ['nlog₂(8) / n', 3, 'NG-159'], ['nnCr(5, 2) / n', null, 'D-184: the same'], ['nsqrt 4 / n', 2, 'NG-159'],
  ['integral_0^1 x² dx', 1 / 3, 'NG-575'], ['integral₀² x dx + 1', 3, 'NG-575'], ['integral_(0)^(2) (x + 1) dx', 4, 'NG-575'], ['integral _0^{1} x² dx', 1 / 3, 'NG-575'],
  ['5½ x', 5.5 * x, 'cover'], ['x½', x / 2, 'cover'], ['log_(4) 16', null, 'D-140'], ['x½x', x * x / 2, 'cover'], ['5 = ', 5, 'D-144'], ['integrate(', null, 'D-140'],
  ['[mod(7, 3)  mod(7, 4)]', '[1  3]', 'NG-572'], ['[7 mod(7, 4)]', '[7  3]', 'NG-572'], ['[7 5 mod 3]', '[7  2]', 'NG-561'], ['[30 min (3)]', '[(30 min)  3]', 'NG-563'], ['integral x² dx', 'x³ / 3 + C', 'NG-146'], ['3 integral x² dx + 1', 'x³ + 3C + 1', 'NG-146'],
  // (2.3.1: what is asked about, what is said, and forms that no generator writes: 'cover', the shares of cover.cjs)
  ['loge 2', null, 'cover, S-02'], ['Asinωt', null, 'cover'], ['5m30s', null, 'cover'], ['5 Mb', null, 'cover, D-184'], ['2x3', null, 'cover, D-189'], ['1920x1080', null, 'cover, D-189'], ['x2 + 1', null, 'cover, D-189'], ['x1 + 1', null, 'cover, D-189'], ['foo(3)', null, 'cover'], ['foo(', null, 'cover'],
  ['2⁺', null, 'cover, D-140'], ['log_() 8', null, 'cover, D-140'], ['min⁻¹(3, 5)', null, 'cover'], ['add 5', null, 'cover, U-07'], ['abx', null, 'cover, D-189'], ['mgx', null, 'cover, D-189'], ['log 8, 2!', null, 'cover, NG-425'],
  ['5 1 × 2', null, 'cover'], ['6:2', null, 'cover'], ['cosd 60', null, 'cover, S-01'], ['sind(30)', null, 'cover, S-01'], ['nint(2.6)', null, 'cover, S-04'], ['try1', null, 'cover, D-184'], ['3 USD2', null, 'cover, D-184'], ['5 chose 2', null, 'cover, D-184 (5 choose 2 is 10 since D-195)'], ['5 ft 6', null, 'cover, NG-201'], ['5 min 30', null, 'cover, NG-201'], ['5C2', null, 'cover, NG-203'],
  ['gcd 12, 18 + 1, 6', null, 'cover'], ['atan2 1, -2!', null, 'cover'], ['div 5, 3, 2', null, 'cover'], ['cotton', null, 'cover, D-184'], ['x dx', null, 'cover'], ['imin(3, 5)', null, 'cover, R7C-1'], ['1 = ABC', null, 'cover'], ['5 m to apples', null, 'cover, D-184'], ['3 m to dry', null, 'cover'],
  ['5 ℧ / S', 5, 'cover'], ['(5 ft 3 in) / in', 63, 'cover'], ['5′3″ / in', 63, 'cover'], ['3 dz', 36, 'cover'], ['(date(2026, 1, 1) − date(2025, 12, 31)) / day', 1, 'cover'], ['5 km → m', '5000 m', 'cover'], ['5 km in m', '5000 m', 'cover'], ['5 Ft to in', '60 in', 'cover, NG-197'], ['log_x 8', null, 'cover'], ['(5 km → m) / m', null, 'cover'], ['USD100 / USD', 100, 'cover, still-read'], ['5 m/s2(3) / (m/s²)', 5 / 3, 'cover'], ['5′(3) / ft', 15, 'cover'], ['2^-1!', 0.5, 'cover'], ['|[1, 2; 3, 4]|', null, 'cover'],
  ['5 ㎏ / kg', 5, 'cover'], ['5 ㎡ / m²', 5, 'cover'], ['(5 ㎞/h) / (km/h)', 5, 'cover'], ['zeta2', PI * PI / 6, 'cover, NG-319'], ['3 Pi', 3 * PI, 'cover'], ['(5 °R) / K', 25 / 9, 'cover'],
  ['2pimod(5, 2)', 2 * PI, 'cover, KN20'], ['2xpisin(5)', 2 * x * PI * sin(5), 'cover, KN24'], ['2pigamma(5)', 48 * PI, 'cover, KN24'], ['5 mps / (m/s)', 5, 'cover'], ['2 plus 3', 5, 'cover, NG-216'], ['2/3 of 9', 6, 'cover, NG-216'], ['(5 km per h) / (km/h)', 5, 'cover, S-25'], ['5 by 3', null, 'cover, S-25'], ['tg(1)', tan(1), 'cover'], ['LN(5)', log(5), 'cover'],
  ['5 # five', 5, 'cover'], ['hex(1F)', 31, 'cover, NG-205'], ['1:30', 1.5, 'cover'], ['2:30 pm', 14.5, 'cover, S-07'], ['12:30 am', 0.5, 'cover, S-07'], ['1½ × 2', 3, 'cover'], ['¬1 and 1', 0, 'cover, NG-335'], ['true and 1', 1, 'cover'], ['5 rem^(2)', null, 'cover'], ['(100 cm^3) / cm3', 100, 'cover'],
];
// (2.2.1, the reviewer 12-23 03:08) read wrong today, handed over and not mended: [as typed, what is right, its number]. reading-cross.cjs says how many are still so, and
// stops at one that is right now: take it up to ROWS then
const OPEN = [];
module.exports = { ROWS, SAID, OPEN };
