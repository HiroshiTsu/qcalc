// core/src/forms.ts (fix/reading-calc-221, C1 to C6): the forms that libqalculate reads as no textbook does. The engine is not run here:
// tests/reading/reading-cross.cjs and tests/ui/test-readingcalc221.js ask it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { readForms, unclearInverse, gammas } from '../src/forms.ts';
import { readSymbols, useDefined, operandAt, partPowers } from '../src/symbols.ts';
const all = (list: readonly (readonly [string, string])[]): void => {
  for (const [typed, sent] of list) { const r = readForms(typed); assert.equal(r, sent, typed); assert.equal(readForms(r), r, 'again: ' + typed); }
};
const same = (list: readonly string[]): void => all(list.map((t) => [t, t] as const));
test('RF1 the power of a function is on its value', () => all([
  ['ln²(x)', 'ln(x)^(2)'], ['ln^2(x)', 'ln(x)^(2)'], ['ln^ 2.5(x)', 'ln(x)^(2.5)'], ['ln²³(x)', 'ln(x)^(23)'], ['arcsin²(x)', 'arcsin(x)^(2)'], ['exp²(x)y', 'exp(x)^(2)y'], ['√²(x)', '√(x)^(2)'], ['∛²x', '∛(x)^(2)'],
  ['ln² x', 'ln(x)^(2)'], ['ln²x y', 'ln(x)^(2) y'], ['ln² 2x', 'ln(2x)^(2)'], ['ln²-x', 'ln(-x)^(2)'], ['ln² |x| + |y|', 'ln(abs(x))^(2) + abs(y)'], ['2ln²(x)', '2ln(x)^(2)'], ['ln²(ln²(x))', 'ln(ln(x)^(2))^(2)'], ['ln²(x)!', '(ln(x)^(2))!'], ['ln²(x)^3', '(ln(x)^(2))^3'],
  ['ln²(x) ²', '(ln(x)^(2)) ²'], ['ln²4!', '(ln(4)^(2))!'], ['ln²(x)+ln²(y)', 'ln(x)^(2)+ln(y)^(2)'], ['ln² ln x', 'ln(ln x)^(2)'], ['ln ln²4', 'ln(ln(4)^(2))'], ['ln ln²(4)', 'ln ln(4)^(2)']
]));
test('RF1b and so is a power written with ^ before an argument without brackets (the owner, 12-22 16:15); -1 is the inverse', () => {
  all([['sin^2 x', 'sin(x)^(2)'], ['sin^2x', 'sin(x)^(2)'], ['cos^3 x', 'cos(x)^(3)'], ['ln^2 x', 'ln(x)^(2)'], ['sin^(2)(1)', 'sin(1)^(2)'], ['sin^n(1)', 'sin(1)^(n)'], ['sin^(n+1) x', 'sin(x)^(n+1)'], ['sin^\\n x', 'sin(x)^(\\n)'], ['ln^x(2)', 'ln(2)^(x)'],
    ['sin^-2(x)', 'sin(x)^(-2)'], ['sin⁻²(x)', 'sin(x)^(-2)'], ['sin⁻¹² x', 'sin(x)^(-12)'], ['sin^ 2 |x|', 'sin(abs(x))^(2)'], ['1-sin^2x+2cos^2 x y', '1-sin(x)^(2)+2cos(x)^(2) y'], ['sin^2 2x', 'sin(2x)^(2)'], ['sin^2 x!', '(sin(x)^(2))!'],
    ['√sin^2 x', '√(sin(x)^(2))'], ['ln ln²(8)^2', 'ln((ln(8)^(2))^2)'], ['sin² ln^2(8)^2', 'sin((ln(8)^(2))^2)^(2)'], ['ln(ln²(8)^2)', 'ln((ln(8)^(2))^2)'], ['ln cos^n 2x', 'ln(cos(2x)^(n))'], ['ln sin^-1 x', 'ln(sin^-1(x))'], ['sin^-1 x', 'sin^-1(x)'], ['sin^-1 0.5', 'sin^-1(0.5)'], ['sin^-1 ln x', 'sin^-1(ln x)'], ['sin⁻¹ ln x', 'sin⁻¹(ln x)'], ['log2^2 8', 'log2(8)^(2)']]);
  same(['sin^-1(x)', 'sin^(-1)(x)', 'sin^( − 1 ) x', 'sin⁻¹ x', 'sin^2(x)', 'sin^2 (x)', 'sin^2.5(x)', 'sin^2', 'sin^n', 'sin^2 + 1', 'sin^2 - x', 'sin^2 × 3', 'sin^22', 'sin^2^3 x', 'sin^2! x', 'sin^2% x', 'sin^2e3 x', 'sin^ab(1)', 'asin^2']);
  for (const [t, r] of [['log₂ sin^2 x', 'log(sin^2 x, 2)'], ['∜sin^n x y', 'root(sin^n x, 4) y'], ['log₂ sin^-1 x', 'log(sin^-1 x, 2)'], ['log₂ sin⁻¹ x', 'log(sin⁻¹ x, 2)']]) assert.equal(readSymbols(t), r, t);
});
test('RF2 5e-2 is one number after a root and a name', () => all([
  ['√5e-2', '√(5e-2)'], ['√5e−2', '√(5e−2)'], ['∛9e+2', '∛(9e+2)'], ['√5.e-2', '√(5.e-2)'], ['ln5e-2', 'ln(5e-2)'], ['ln 5e-2x', 'ln(5e-2x)'], ['√5e-2 x', '√(5e-2) x'], ['sin²3e+2', 'sin(3e+2)^(2)'], ['√√5e-2', '√(√(5e-2))'], ['√2(5e-2)', '√(2(5e-2))'],
  ['log2 6e+2', 'log2(6e+2)'], ['√0x1E-6', '√(0x1E)-6'], ['√0x1E+x', '√(0x1E)+x']
]));
test('RF3 2e3² is (2e3)²', () => all([['2e3²', '(2e3)²'], ['2.5e-3 ²', '(2.5e-3) ²'], ['.5e3⁻¹', '(.5e3)⁻¹'], ['√2e3²', '√((2e3)²)'], ['ln 7e2⁻¹', 'ln((7e2)⁻¹)'], ['1+2e3²x', '1+(2e3)²x']]));
test('RF4 a function without brackets in another', () => all([
  ['ln sin x', 'ln(sin x)'], ['ln sin 2 x', 'ln(sin 2) x'], ['sin ln 2x', 'sin(ln 2x)'], ['ln 2sin x', 'ln(2sin x)'], ['√ln x', '√(ln x)'], ['ln ln ln x', 'ln(ln(ln x))'], ['ln -sin x', 'ln(-sin x)'], ['tan² ln x', 'tan(ln x)^(2)'], ['ln sin x cos x', 'ln(sin x) cos x']
]));
test('RF5 log2 8(5) is log₂(8 · 5)', () => all([['log2 8(5)', 'log2(8(5))'], ['log10 2.5(5)', 'log10(2.5(5))'], ['log2 .5', 'log2(.5)'], ['log2 8 (5)', 'log2(8) (5)'], ['2 + log2 8', '2 + log2(8)']]));
test('RF6 50%² is (50%)²', () => all([
  ['50%²', '(50%)²'], ['50% ^2', '(50%) ^2'], ['50%⁻¹', '(50%)⁻¹'], ['1.5%^2', '(1.5%)^2'], ['x%²', '(x%)²'], ['(x+1)%²', '((x+1)%)²'], ['sin(x)%²', '(sin(x)%)²'], ['5!%²', '(5!%)²'], ['2e-3%²', '(2e-3%)²'], ['√50%²', '√((50%)²)'], ['((5)%²)%²', '((((5)%)²)%)²'],
  ['3×50%²+1', '3×(50%)²+1']
]));
test('RF7 what the engine reads well stays as typed', () => {
  same(['', 'x', '2x²', 'sin²(x)', 'sin² x', 'sin^2(x)', 'sin⁻¹(x)', 'ln⁻¹(x)', 'ln(x)²', 'ln x', 'ln 2x²', 'ln x!', 'ln sin(x)', 'ln √x', '√2x', '√(2)', '√16²', '2^50%²', 'x²%²', '50%', '50%+2', '50%3', '3^2!', '2e3^2', '2e3', '5e-2x', '(5e-2)²', '0x1E3²', '0x1E-6', 'x2e3',
    'sinx²', 'xln²', 'maxln²(x)', '\\ln²(x)', 'ln²', 'ln² +', 'ln^2', ')%²', '%²', '#1²', 'log_x²(3)', 'log2(8)', 'log2x', 'ln2(x)', 'round(2.5)', 'abs(x)²', '√', '√²', '√ ', '7'.repeat(50) + '²']);
});
test('RF8 the operand of log₂ and ∜ may be a function without brackets, and log₂² a power', () => {
  for (const [t, s] of [['log₂ sin x', 'log(sin x, 2)'], ['log₂ sin x y', 'log(sin x, 2) y'], ['∜ln 5', 'root(ln 5, 4)'], ['log₂ sin² x', 'log(sin² x, 2)'], ['log₂ sin²x', 'log(sin²x, 2)'], ['log₂²(8)', 'log(8, 2)^(2)'], ['log₂² 8 + 1', 'log(8, 2)^(2) + 1'], ['log₂²(log₃ 9)', 'log(log(9, 3), 2)^(2)'], ['log₂ sin(x)', 'log(sin(x), 2)'], ['log₂ sinx', 'log(sinx, 2)'], ['log₂ sin', 'log(sin, 2)']]) assert.equal(readSymbols(t), s, t);
  assert.deepEqual(operandAt('ln 5 x', 0), [0, 4]);
  assert.equal(readForms(readSymbols('log₂ ln sin x')), 'log(ln(sin x), 2)');
});
test('RF9 long texts, in linear time, and a number of 200,000 digits as it is', () => {
  const digits = '7'.repeat(200000);
  assert.equal(readForms(digits), digits);
  assert.equal(readForms('√' + digits + '²'), '√' + digits + '²');
  assert.equal(readForms('ln²(' + digits + ')'), 'ln(' + digits + ')^(2)');
  assert.equal(readForms(digits + '%²'), '(' + digits + '%)²');
  for (const [u, v, w] of [['ln ', 'x', ''], ['ln²(', 'x', ')'], ['√', '5e-2', ''], ['5%²+', '1', ''], ['2e3²+', '1', ''], ['(', '5', ')%²'], ['1e', '', ''], ['ln²', 'x', '']]) linear(u + '…', 5000, (n) => { assert.ok(readForms(u.repeat(n) + v + w.repeat(n)).length > 0, u); });
});
test('RF10 the space after the power of a function, and an operand written with its groups of three', () => {
  for (const [t, r] of [['sin^2 30', '§ 30'], ['2 ln^-1 .5', '2 § .5'], ['cos^ 2,5 3', '§ 3'], ['x^2 3', 'x^2 3'], ['xsin^2 3', 'x§ 3'], ['axsin^2 3', 'axsin^2 3'], ['sin^2 x', 'sin^2 x']]) assert.equal(partPowers(t), r, t);
  for (const [t, r] of [['log₂ 1 000', 'log(1 000, 2)'], ['log₂ 1 000.5x', 'log(1 000.5x, 2)'], ['log₂ 0.333 333 3', 'log(0.333 333 3, 2)'], ['log₂ .333 33', 'log(.333 33, 2)'], ['log₂ 8 00', 'log(8, 2) 00'], ['log₂ 1 0000', 'log(1, 2) 0000'], ['log₂ 1 000 000e3 x', 'log(1 000 000e3, 2) x']]) assert.equal(readSymbols(t), r, t);
  assert.equal(readForms('ln² 1 000 x'), 'ln(1000)^(2) x');
});
// (found when the branches were put together, 12-22: exp10(2e-2) was read as exp(10(2e-2)), 1.2214 for 1.0471)
test('RF6 exp2 and exp10 are names, as log2 and log10', () => {
  all([['exp2 5e-2', 'exp2(5e-2)'], ['exp10²(1)', 'exp10(1)^(2)'], ['exp2^2 1', 'exp2(1)^(2)'], ['exp2 sin 1', 'exp2(sin 1)'], ['ln exp10 2', 'ln(exp10(2))'], ['exp2 3x', 'exp2(3x)'], ['exp2(5%²)', 'exp2((5%)²)'], ['exp2(2e3²)', 'exp2((2e3)²)']]);
  same(['exp2(3)', 'exp10(2e-2)', 'exp2((x/4e+2))', 'exp2x', 'exp 2x', '2exp10(3)']);
});
test('RF11 a plus sign before an exponent', () => {
  all([['2^+x', '2^x'], ['x^+(2)', 'x^(2)'], ['x^ + 2', 'x^2'], ['2**+x', '2^x'], ['sin^+2 x', 'sin(x)^(2)'], ['2^+√x', '2^√x']]);
  same(['2^-x', '2 + x', '2^+', '2^+-3', '2^+)']);
});
test('RF13 a name that goes on with a number and its bracket is not a bare name: atan2 (it was atan(2(5e-1, 2)): two values)', () => {
  for (const s of ['atan2(5e-1, 2)', 'atan2(sin(1), cos 1)', '2atan2(1, 2e-3)', 'atan2(3, 4)', 'log3(5e-1)', 'ln2(sin(1))']) assert.equal(readForms(s), s, s);
  assert.equal(readForms('atan2(ln sin x, 1)'), 'atan2(ln(sin x), 1)');
  assert.equal(readForms('sin atan2(1e-1, 1)'), 'sin(atan2(1e-1, 1))');
  assert.equal(readForms('atan2(1, 50%²)'), 'atan2(1, (50%)²+0)');
});
test('RF14 log and round take a second value: without brackets the engine read "log 100 + 1" as log(100 +) · 1, 1 less without a word', () => {
  for (const [s, want] of [['log 100 + 1', 'log(100) + 1'], ['log x − 1', 'log(x) − 1'], ['round 1.4 + 1.4', 'round(1.4) + 1.4'], ['2 log 5 × 3', '2 log(5) × 3'], ['log 100 - log 10', 'log(100) - log(10)'],
    ['log 2 x', 'log(2) x'], ['log 2x + 1', 'log(2x) + 1'], ['log -3 + 1', 'log(-3) + 1'], ['ln log 5 + 1', 'ln(log(5)) + 1'], ['log log 50 + 1', 'log(log(50)) + 1'], ['√log 5 + 1', '√(log(5)) + 1'], ['log |x| + 1', 'log(abs(x)) + 1'], ['max(log 100 + 1, 2)', 'max(log(100) + 1, 2)'], ['solve(log x = 2)', 'solve(log(x) = 2)'], ['round2.5 + 1', 'round(2.5) + 1'], ['log 5! + 1', 'log(5)! + 1'],
    // (with a second value after it: inside brackets it is the next value of the outer function; outside all of them it is the base)
    ['max(log 8, 2)', 'max(log(8), 2)'], ['[log 8, 2]', '[log(8), 2]'], ['(1) log 8, 2', '(1) log 8, 2'], ['x, log |y| + 1', 'x, log(abs(y)) + 1'], [', log |y| + 1', ', log(abs(y)) + 1']])
    assert.equal(readForms(s), want, s);
  for (const s of ['log(100) + 1', 'log(8, 2) + 1', 'round(2.345, 1) + 1', 'ln 100 + 1', 'log2x', 'log2x + 1', 'log2 x + 1', 'log 8, 2', 'round 2.345, 1', 'log', 'log + 1', 'clog 5', 'logn(3, 2)']) assert.equal(readForms(s), s, s);
});
test('RF15 3²! is (3²)!, as it is drawn (the owner, 12-22 18:06)', () => {
  all([['3²!', '(3²)!'], ['2x²!', '2(x²)!'], ['(x+1)²!', '((x+1)²)!'], ['sin(x)²!', '(sin(x)²)!'], ['3!²!', '(3!²)!'], ['3²!!', '(3²)!!'], ['3⁻¹!', '(3⁻¹)!'], ['x₁²! + 1', '(x₁²)! + 1'], ['ln 2x²!', 'ln 2(x²)!'], ['10%²!', '((10%)²)!'], ['2e3²!', '((2e3)²)!'], ['3²³!', '(3²³)!']]);
  same(['3²!=9', '2^3²!', 'sin²!', 'log2²!', '²!', ')²!', '3!²', '3²', '5!']);
});
test('RF16 x 2% is x × 2%: one rule for A − B%', () => {
  all([['x 2%−2%', 'x (2%)−2%'], ['5+x 10%', '5+x (10%)'], ['(2/π)2%', '(2/π)(2%)'], ['3−(2/π) 2%', '3−(2/π) (2%)'], ['x² .5%', 'x² (.5%)'], ['a_1 5% × 2', 'a_1 (5%) × 2'], ['5! 10%', '5! (10%)'], ['x 2e-3%', 'x (2e-3%)'], ['[y 5%]', '[y (5%)]']]);
  same(['3x%−2%', '50%−10%', 'ln 2%', 'x mod 2%', 'x 2% y', 'x 2%3', '200 × 10%−5%', '2%', 'x2%', 'x 2%(3)']);
});
test('RF17 the inverse of ln and the others is asked', () => {
  const two = (t: string, a: string, r: string, i: string): void => assert.deepEqual(unclearInverse(t), { typed: a, reciprocal: r, inverse: i }, t);
  two('ln^-1(x)', 'ln^-1', '1/ln(x)', 'e^x'); two('2+ln⁻¹ x', 'ln⁻¹', '1/ln(x)', 'e^x'); two('2 ln^( − 1 )(5)', 'ln^(−1)', '1/ln(x)', 'e^x'); two('log₂⁻¹(8)', 'log₂⁻¹', '1/log₂(x)', '2^x');
  two('√⁻¹4', '√⁻¹', '1/√(x)', 'x^2'); two('arcsin^-1(x)', 'arcsin^-1', '1/arcsin(x)', ''); two('sin⁻¹(ln⁻¹(2))', 'ln⁻¹', '1/ln(x)', 'e^x'); two('log10^-1(2)', 'log10^-1', '1/log10(x)', '10^x');
  for (const t of ['', 'sin^-1(x)', 'sinh⁻¹ x', 'coth^-1 x', 'sech⁻¹(2)', 'ln(x)^-1', 'ln^-12 x', 'ln⁻¹² x', 'ln^-1.5 x', 'ln^-1', 'ln^-1 + 2', 'axln^-1(2)', '\\ln^-1(2)', 'ln^2 x']) assert.equal(unclearInverse(t), null, t);
});
test('RF15 the power of the other functions, with their brackets, and arcsinh', () => {
  all([['gamma²(5)', 'gamma(5)^(2)'], ['2max^2 (1,2)', '2max(1,2)^(2)'], ['erf⁻²(1)', 'erf(1)^(-2)'], ['gamma^n(5)', 'gamma(5)^(n)'], ['gamma²(max²(1,2))', 'gamma(max(1,2)^(2))^(2)'], ['log_2²(8)!', '(log_2(8)^(2))!'],
    ['arcsinh(2)', 'arsinh(2)'], ['arccosh²(3)', 'arcosh(3)^(2)'], ['ln arctanh 0.5', 'ln(artanh 0.5)'], ['1+arccsch x', '1+arcsch x']]);
  same(['km²(3)', 'min²(3)', 'foo²(3)', 'gamma²', 'gamma² 5', '\\gamma²(5)', 'x²(3)', 'myarcsinh(2)', '\\arcsinh', 'agamma²(3)']);
  assert.deepEqual(unclearInverse('2 gamma^-1(5)'), { typed: 'gamma^-1', reciprocal: '1/gamma(x)', inverse: '' }); assert.equal(unclearInverse('km⁻¹(3)'), null); assert.equal(unclearInverse('gamma⁻¹'), null);
});

// BG-1 (fix/glued-power-221): a function right after x, e, i or π, a factor for the engine (xln(5) is x · ln(5)), is read as one after a number or a
// space: xln²(5) was sent as typed, and worked out as x · ln(2 · 5)
test('RF12 a function right after a letter that is a factor', () => {
  for (const [t, want] of [['xln²(5)', 'xln(5)^(2)'], ['πln²(5)', 'πln(5)^(2)'], ['xlog^2(5)', 'xlog(5)^(2)'], ['e^xln²(5)', 'e^xln(5)^(2)'], ['2xln²(5)', '2xln(5)^(2)'], ['xeln²(5)', 'xeln(5)^(2)'],
    ['1/xsqrt²(5)', '1/xsqrt(5)^(2)'], ['xsqrt²5', 'xsqrt(5)^(2)'], ['xgamma²(5)', 'xgamma(5)^(2)'], ['xsqrt5e-2', 'xsqrt(5e-2)'], ['xln sin x', 'xln(sin x)'], ['xarcsinh(2)', 'xarsinh(2)'], ['xln²(5)^3', 'x(ln(5)^(2))^3']]) assert.equal(readForms(t), want, t);
  // (as before: a longer name, a name of the engine's own, sin² that the engine reads)
  for (const t of ['axln²(5)', 'x_ln²(5)', '\\xln²(5)', 'igamma²', 'xsin²(5)', 'xln(5)', 'maxln²(5)', 'yln²(5)']) assert.equal(readForms(t), t, t);
  assert.equal(readForms('igamma²(1, 2)'), 'igamma(1, 2)^(2)');
  assert.equal((unclearInverse('xln^-1(5)') || { typed: '' }).typed, 'ln^-1');
});
// fix/reading-mid-221 (RD-1, RD-2, RD-4, RD-5, RD-7; the values are in tests/reading/decided.cjs)
test('RF18 log and round run into the letters after them, x e i before a name', () => {
  for (const [s, want] of [['logx + 1', 'log(x) + 1'], ['logx^2 − 1', 'log(x^2) − 1'], ['2logx', '2log(x)'], ['xlogx + 1', 'xlog(x) + 1'], ['logπ', 'log(π)'], ['roundxy + 1', 'round(xy) + 1'], ['xlog 5 + 1', 'xlog(5) + 1'], ['eilog 5', 'eilog(5)'],
    ['xln²(3)', 'xln(3)^(2)'], ['xgamma²(3)', 'xgamma(3)^(2)'], ['logx + logy', 'log(x) + log(y)'], ['xeixlog²(3)', 'xeixlog(3)^(2)'], ['xeixlogx + 1', 'xeixlog(x) + 1'], ['πlogx + 1', 'πlog(x) + 1']]) assert.equal(readForms(s), want, s);
  for (const s of ['logx2', 'logxa', 'logx(3)', 'alogx', 'logn 5', 'log2x', '\\logx', 'a_logx', 'ylog 5', 'x_log²(3)', 'alog²(3)', 'logarithm', 'rounded']) assert.equal(readForms(s), s, s);
  useDefined(() => ['logx', 'xlog', 'q']);
  try {
    for (const s of ['logx + 1', '2logx^2', 'xlog²(3)', 'xlog 5 + 1']) assert.equal(readForms(s), s, s);
    assert.equal(readForms('logy + 1'), 'log(y) + 1');
    assert.equal(readForms('elog 5 + 1'), 'elog(5) + 1');
  } finally { useDefined(null); }
});
test('RF19 the other functions that take a second value: sgn 1.3 + 0.9', () => {
  for (const [s, want] of [['sgn 1.3 + 0.9', 'sgn(1.3) + 0.9'], ['2 zeta 3 × 2', '2 zeta(3) × 2'], ['lambertw e - 1', 'lambertw(e) - 1'], ['ln zeta 3 + 1', 'ln(zeta(3)) + 1'], ['max(zeta 3, 1)', 'max(zeta(3), 1)']]) assert.equal(readForms(s), want, s);
  for (const s of ['sgn(1.3) + 0.9', 'zeta (3) + 1', 'zeta 3, 2', 'sort 3 + 1', 'hex 1F + 1', 'gamma 3 + 1', 'zeta', 'zeta + 1']) assert.equal(readForms(s), s, s);
});
test('RF20 5e-1! is (5e-1)!, and what is not whole goes to the gamma function', () => {
  for (const [s, want] of [['5e-1!', '(5e-1)!'], ['1e+1!', '(1e+1)!'], ['2x + .5e−2!', '2x + (.5e−2)!'], ['3.e+1!^2', '(3.e+1)!^2'], ['√5e-1!', '√(5e-1)!']]) assert.equal(readForms(s), want, s);
  for (const s of ['1e1!', '5e-1!=3', 'a5e-1!', '5e-1']) assert.equal(readForms(s), s, s);
  for (const [s, want] of [['0.5!', 'gamma(0.5 + 1)'], ['-0.5! + 1', '-gamma(0.5 + 1) + 1'], ['(0.5)!', 'gamma((0.5) + 1)'], ['5.0!', 'gamma(5.0 + 1)'], ['2.55e1!', 'gamma(2.55e1 + 1)'], ['.5!', 'gamma(.5 + 1)'], ['(5e-1)!', 'gamma((5e-1) + 1)'], ['(25e-1)!', 'gamma((25e-1) + 1)'],
    ['sin(0.5)!', 'gamma((sin(0.5)) + 1)'], ['sin 0.5!', 'gamma((sin 0.5) + 1)'], ['√0.5!', 'gamma((√0.5) + 1)'], ['2cos²(0.5)!', '2gamma((cos²(0.5)) + 1)'], ['gamma(0.5)!', 'gamma((gamma(0.5)) + 1)'], ['x(0.5)!', 'x(gamma((0.5) + 1))'], ['2(0.5)!', '2gamma((0.5) + 1)'],
    ['(5*10^(-1))!', 'gamma((5*10^(-1)) + 1)'], ['(5×10⁻¹)!', 'gamma((5×10⁻¹) + 1)'], ['((0.5)! + 0.5)!', 'gamma((gamma((0.5) + 1) + 0.5) + 1)'], ['sin(0.5)! 0.5!', 'gamma((sin(0.5)) + 1) gamma(0.5 + 1)'], ['(π 0.5)!', 'gamma((π 0.5) + 1)'], ['3^0.5!', '3^gamma(0.5 + 1)'], ['csc³0.3!', 'gamma((csc³0.3) + 1)'], ['x²0.5!', 'x²gamma(0.5 + 1)'], ['(π*0.5)!', 'gamma((π*0.5) + 1)'], ['(0.5pi)!', 'gamma((0.5pi) + 1)'], ['(e*0.5)!', 'gamma((e*0.5) + 1)'], ['(ln(0.5))!', 'gamma((ln(0.5)) + 1)'], ['(floor(0.5))!', 'gamma((floor(0.5)) + 1)'], ['(' + '0.5+'.repeat(49) + '0.25)!', 'gamma((' + '0.5+'.repeat(49) + '0.25) + 1)'], ['x1.5!', 'x(gamma(1.5 + 1))'], ['10x1.5!', '10x(gamma(1.5 + 1))'], ['a0.5!', 'a(gamma(0.5 + 1))'], ['sin0.5!', 'gamma((sin0.5) + 1)']])
    assert.equal(gammas(s), want, s);
  for (const s of ['', '5', '3!', '(3)!', '(1+2)!', 'x!', '(x + 0.5)!', 'gcd(4, 6)!', '(6/2)!', '(2x)!', 'sum(k, 1, 4, k)!', 'x(3)!', '(0.5 m)!', '[1/2, 1]!', '0.5!!', '(0.5)!!', '0.5!=1', '1e1!', '(1e+1)!', '(2.50e1)!', '(2.500e1)!', '(50e-1)!', '(100e-2)!', '0x1E-2!', '0xA1E-2!', '0e-1!', '(0.5+∞)!', '0.5)!', '(' + '0.5+'.repeat(260) + '1)!']) assert.equal(gammas(s), s, s);
  linear('0.5! + …', 5000, (n) => { assert.ok(gammas('0.5! + '.repeat(n) + '(0.5)!').endsWith('gamma((0.5) + 1)')); });
});
test('RF21 an exponent after a power, or after log₃ inside log₂, is the number\'s', () => {
  for (const [s, want] of [['√x²2e-2', '√(x²2e-2)'], ['ln x²2e-2 + 1', 'ln(x²2e-2) + 1']]) assert.equal(readForms(s), want, s);
  for (const [s, want] of [['log₂ log₃5e-1', 'log(log(5e-1, 3), 2)'], ['log₂log₂8', 'log(log(8, 2), 2)'], ['log₂ log₃9x', 'log(log(9x, 3), 2)']]) assert.equal(readSymbols(s), want, s);
});

// (one not closed yet is closed at the end, as a bracket is: ln|-8 was −∞, and is ln 8 as ln(|-8| is)
test('RF22 |x| is abs(x): after a root or a name its operand (AB-1), with its factorial, bars in bars; ‖v‖ and "or" stay', () => {
  for (const [typed, want] of [['√|-16|', '√(abs(-16))'], ['ln|-8|', 'ln(abs(-8))'], ['∛|-27|', '∛(abs(-27))'], ['sin|-1|', 'sin(abs(-1))'], ['2ln|-8|²', '2ln(abs(-8)²)'], ['ln|x|^2 + 1', 'ln(abs(x)^2) + 1'], ['log₂|x|', 'log₂(abs(x))'],
    ['ln²|x|', 'ln(abs(x))^(2)'], ['xln|x|', 'xln(abs(x))'], ['sin^-1|x|', 'sin^-1(abs(x))'], ['gamma|x|', 'gamma(abs(x))'], ['sgn|x| + 1', 'sgn(abs(x)) + 1'], ['sin|x|cos|y|', 'sin(abs(x))cos(abs(y))'], ['√|sin|x||', '√(abs(sin(abs(x))))'], ['(√|x|)', '(√(abs(x)))'],
    ['√||[3,4]||', '√((||[3,4]||))'], ['||x||!', '(||x||)!'], ['|x| + ||y||', 'abs(x) + (||y||)'], ['||x||', '(||x||)'], ['x||y||+1', 'x(||y||)+1'], ['√|(|x|+1)|', '√(abs((abs(x)+1)))'], ['ln |x|', 'ln(abs(x))'], ['π'.repeat(70) + ' + ln|x|', 'π'.repeat(70) + ' + ln(abs(x))'], ['√|x', '√(abs(x'], ['log₂|x', 'log₂(abs(x'],
    ['|x', 'abs(x'], ['ln|x', 'ln(abs(x'], ['|-8|!', 'abs(-8)!'], ['|x| !', 'abs(x) !'], ['|-3|²!', '(abs(-3)²)!'], ['|x|%²', '(abs(x)%)²'], ['x|y|!', 'x(abs(y))!'], ['3|y|!', '3abs(y)!'], ['|x|!=3', 'abs(x)!=3'],
    ['||x|-5|', 'abs(abs(x)-5)'], ['|5-|x||', 'abs(5-abs(x))'], ['||x|-|y||', 'abs(abs(x)-abs(y))'], ['|x| ÷x 5', 'abs(x) ÷x 5'], ['5 mod |x|', '5 mod abs(x)'], ['5 xor |x|', '5 xor abs(x)'], ['not |x|', 'not abs(x)'], ['2^|x|', '2^abs(x)'], ['max(|x|, 2)', 'max(abs(x), 2)'], ['[|x| 2]', '[abs(x) 2]'],
    ['2|x|+1', '2abs(x)+1'], ['2 |x| - 1', '2 abs(x) - 1'], ['x|y|−1', 'x(abs(y))−1'], ['(x)|y|+1', '(x)abs(y)+1'], ['3|x|', '3abs(x)'], ['2|x| mod 3', '2abs(x) mod 3'], ['|x||y|', 'abs(x)abs(y)'], ['x|y|²', 'x(abs(y))²'], ['2|x|y', '2abs(x)y'], ['x|y|z', 'x(abs(y))z'], ['2|-3|4', '2abs(-3)4'], ['x/2|y|+1', 'x/2abs(y)+1'], ['5-2|-3|+1', '5-2abs(-3)+1'], ['2.5|3|4', '2.5abs(3)4'], ['2|3|4x', '2abs(3)4x'], ['5|||x|', '5||abs(x)'], ['5 || |x|', '5 || abs(x)']] as const) {
    assert.equal(readForms(typed), want, typed); assert.equal(readForms(want), want, want);
  }
  for (const s of ['5|3', '5||3', '2|3|4', '2 | x | + 1', '2| x|+1', '2|x |+1', 'x|', '(|x)|+1', '1|(2|3)+1', '5 | |', 'a or b']) assert.equal(readForms(s), s, s);
  useDefined(() => ['xln']); assert.equal(readForms('xln|x|'), 'xln(abs(x))'); useDefined(null);
});
test('RF23 a power after x, e, i, π or pi and a name (BG-1), and one written ^ 2 with a space', () => {
  for (const [typed, want] of [['πln²(5)', 'πln(5)^(2)'], ['piln²(5)', 'piln(5)^(2)'], ['e^xln²(5)', 'e^xln(5)^(2)'], ['πlog 5 + 1', 'πlog(5) + 1'], ['πlogx + 1', 'πlog(x) + 1'], ['sin^ 2 (3)', 'sin(3)^(2)']] as const) assert.equal(readForms(typed), want, typed);
});

// refactor/reading-symbols-221 (SL-1 to SL-7; the values are in tests/reading/decided.cjs)
test('RF30 a name, a space and brackets with several values: the space goes', () => {
  for (const [s, want] of [['gcd (12, 8) + 1', 'gcd(12, 8) + 1'], ['2 lcm  (4, 6)', '2 lcm(4, 6)'], ['f (g (1, 2), 3)', 'f(g(1, 2), 3)'], ['xor (5, 2) − 1', 'xor(5, 2) − 1'], ['1 + dot ([1, 2], [3, 4])', '1 + dot([1, 2], [3, 4])'], ['gcd² (12, 8)', 'gcd(12, 8)^(2)']]) assert.equal(readForms(s), want, s);
  for (const s of ['x_1 (x) y', 'gcd ([12, 8])', '5 xor (2, 3)', '(1) mod (2, 3)', 'a and (1, 2)', '\\k (1, 2)', '5 (1, 2)', 'gcd (12, 8', 'gcd (12) + (1, 2)']) assert.equal(readForms(s), s, s);
});
test('RF31 a number with % before mod and rem', () => {
  for (const [s, want] of [['20% mod 3', '(20%) mod 3'], ['x + 20 % rem 3', 'x + (20 %) rem 3'], ['tan 80% mod 1', 'tan (80%) mod 1']]) assert.equal(readForms(s), want, s);
  for (const s of ['20% model', '7 mod 50%', '20%3']) assert.equal(readForms(s), s, s);
});
test('RF32 the signs of the ledger the engine has no name for', () => {
  for (const [s, want] of [['cosec 1', 'csc 1'], ['2cosec²(1)', '2csc²(1)'], ['cosech x', 'csch x'], ['5‼', '5!!'], ['1.5ᴇ−3', '1.5E−3'], ['2∏(k, 1, 4, k)', '2 product(k, 1, 4, k)'], ['∑ (k, 1, 4, k)', 'sum (k, 1, 4, k)'], ['∂(x, x)', 'diff(x, x)'], ['lim(x, x, 0)', 'limit(x, x, 0)'], ['ⅉ²', 'i ²'],
    ['log₂7log₂9', 'log(7log(9, 2), 2)'], ['x²log₂ 8', 'x²log(8, 2)'], ['tan 80% mod 1 + log₂ 8% mod 3', 'tan 80% mod 1 + log(8%, 2) mod 3']]) assert.equal(readSymbols(s), want, s);
  for (const s of ['xcosec 1', 'cosecant', 'limit(x, 0)', 'lim + 1', 'xlim(x)', '∏ + 1', 'aᴇ3']) assert.equal(readSymbols(s), s, s);
  useDefined(() => ['cosec', 'lim']);
  try { for (const s of ['cosec 1', 'lim(2)']) assert.equal(readSymbols(s), s, s); useDefined(() => ['q']); assert.equal(readSymbols('cosec 1'), 'csc 1'); } finally { useDefined(null); }
});
test('RF33 a factorial of a value that is not whole goes to gamma whatever makes the value (NG-1, NG-2, NG-3); it is of the outermost function without brackets', () => {
  for (const [s, want] of [['min(0.5, 2)!', 'gamma((min(0.5, 2)) + 1)'], ['5 min(0.5, 2)! + 1', '5 gamma((min(0.5, 2)) + 1) + 1'], ['max(1/2; 0.1)!', 'gamma((max(1/2; 0.1)) + 1)'], ['li(5)!', 'gamma((li(5)) + 1)'],
    ['(1/2)!', 'gamma((1/2) + 1)'], ['(7 ÷ 2)!', 'gamma((7 ÷ 2) + 1)'], ['sin(1)!', 'gamma((sin(1)) + 1)'], ['0.5 !', 'gamma(0.5 + 1)'], ['(0.5) !', 'gamma((0.5) + 1)'], ['√2!', 'gamma((√2) + 1)'], ['π!', 'gamma(π + 1)'], ['2e!', '2gamma(e + 1)'],
    ['ln √2!', 'gamma((ln √2) + 1)'], ['√ln(2)!', 'gamma((√ln(2)) + 1)'], ['ln 2(1/2)!', 'gamma((ln 2(1/2)) + 1)'], ['cos²√2!', 'gamma((cos²√2) + 1)'], ['ln log(3)!', 'gamma((ln log(3)) + 1)'], ['ln log (3)!', 'gamma((ln log (3)) + 1)'], ['sin(2)(1/2)!', 'sin(2)gamma((1/2) + 1)'],
    ['xsin(0.5)!', 'xgamma((sin(0.5)) + 1)'], ['9 mod (1/4)!', '9 mod gamma((1/4) + 1)'], ['mod(9, 0.5)!', 'gamma((mod(9, 0.5)) + 1)'], ['9 xor 0.5!', '9 xor gamma(0.5 + 1)'], ['2^(1/2)!', '2^gamma((1/2) + 1)'], ['sin0.5!', 'gamma((sin0.5) + 1)'], ['(1/0)!', 'gamma((1/0) + 1)'],
    ['gamma 0.5!', 'gamma((gamma 0.5) + 1)'], ['max0.5!', 'max(gamma(0.5 + 1))'], ['min 0.5!', 'min gamma(0.5 + 1)'], ['arcsec 0.5!', 'arcsec gamma(0.5 + 1)'], ['mod 0.5!', 'mod gamma(0.5 + 1)'], ['√√!', '√√!'], ['sin(0.5', 'sin(0.5'],
    ['(0.5' + '+1'.repeat(497) + '0)!', 'gamma((0.5' + '+1'.repeat(497) + '0) + 1)'], ['(0.5' + '+1'.repeat(498) + ')!', '(0.5' + '+1'.repeat(498) + ')!']] as const)
    assert.equal(gammas(s), want, s);
  // (whole for sure, or not a number: the engine reads these well, and has all the digits of a large one)
  for (const s of ['(6/2)!', '(6/1)!', 'sin(0.5)!=1', 'sin(0.5)!!', '(6 ÷ 3) !', '3000!', 'gcd(4, 6)!', 'floor(5)!', '(x/2)!', 'sin(x)!', '(3 m)!', 'min(x, 2)!', '2 min!', 'x!!', '(1/2)!!', '(1/2)!=1', '3 !']) assert.equal(gammas(s), s, s);
  useDefined(() => ['h', 'q', 'n'], (n) => n === 'h', (n) => n === 'n');
  try {
    for (const [s, want] of [['h(0.5)!', 'gamma((h(0.5)) + 1)'], ['h(3)!', 'gamma((h(3)) + 1)'], ['2h(1/2)! + 1', '2gamma((h(1/2)) + 1) + 1'], ['q!', 'gamma(q + 1)'], ['q !', 'gamma(q + 1)'], ['(q + 1)!', 'gamma((q + 1) + 1)'], ['n!', 'n!'], ['(y + 0.5)!', '(y + 0.5)!'], ['q!=1', 'q!=1'], ['q!!', 'q!!'], ['(n + 1)!', '(n + 1)!'], ['\\q!', '\\q!']] as const)
      assert.equal(gammas(s), want, s);
  } finally { useDefined(null); }
});
test('RF34 the space before the brackets of a function goes: ln sin (3) was ln(sin()) · 3', () => {
  for (const [s, want] of [['ln sin (3)', 'ln sin(3)'], ['√tan (1)', '√tan(1)'], ['ln 2log (3)', 'ln 2log(3)'], ['ln (x)^2', 'ln(x)^2'], ['sin (x) y', 'sin(x) y'], ['log sin (3)', 'log(sin(3))']] as const) assert.equal(readForms(s), want, s);
  for (const s of ['x (3)', 'ln 2 (3)', '5 mod (3)', 'ln (3']) assert.equal(readForms(s), s, s);
});
test('RF35 50% after a power, before mod, a power or a factorial, is 0.5: tan²50% mod 6 left the % out', () => {
  for (const [s, want] of [['tan²50% mod 6', 'tan²(50%) mod 6'], ['2²50%²', '2²(50%)²'], ['2²3²!', '2²(3²)!'], ['50%!', '(50%)!'], ['min²(1, 2)', 'min(1, 2)^(2)']] as const) assert.equal(readForms(s), want, s);
  for (const s of ['2^50%²', '2 min²', '5 min² + 1', '3 min²(2)']) assert.equal(readForms(s), s, s);
});
test('RF36 (NG-13) a word between two values right after a number, brackets, a power, ! or %: (7)rem 5 was 35 rem', () => {
  for (const [s, want] of [['(3)mod 2', '(3) mod 2'], ['3!mod 2', '3! mod 2'], ['3mod 2', '3 mod 2'], ['2.5rem 2', '2.5 rem 2'], ['x²mod 2', 'x² mod 2'], ['50%mod 2', '(50%) mod 2'], ['(7)and 5', '(7) and 5'], ['(7)or 8', '(7) or 8'], ['(7)xor(3)', '(7) xor (3)'],
    ['5 mod(3)', '5 mod (3)'], ['5 mod (3)', '5 mod (3)'], ['5  mod 3', '5  mod 3'], ['[1, 2, 3]cross[3, 2, 1]', '[1, 2, 3] cross [3, 2, 1]'], ['|7|mod 5', 'abs(7) mod 5'], ['(3 km)to m', '(3 km) to m'], ['(1)mod(2)mod(3)', '(1) mod (2) mod (3)'], ['x mod(2)', 'x mod (2)'], ['π  rem(2)', 'π  rem (2)']] as const)
    assert.equal(readForms(s), want, s);
  for (const s of ['5mod(7, 3)', 'sin mod(2)', '7 and rem(5)', 'not rem(5)', 'sin rem(5)', '5 mod(7, 3)', '(2)rem(7; 3)', 'x2mod 3', 'a_1and 2', '(3)model', '(3)total', 'mod(7, 3)', '2 + mod(7, 3)', '3 % 2']) assert.equal(readForms(s), s, s);
});
test('RF37 a power of a function whose brackets are not closed yet: ln²(5 is ln(5)²', () => {
  for (const [s, want] of [['ln²(5', 'ln(5)^(2)'], ['ln²(x', 'ln(x)^(2)'], ['ln² sin(5', 'ln(sin(5))^(2)'], ['√sin(5e-1', '√(sin(5e-1))'], ['√sin(5', '√sin(5'], ['ln(5) + ln(2', 'ln(5) + ln(2'], ['gcd²(12, 8', 'gcd(12, 8)^(2)'], ['2[1, ln²(5', '2[1, ln(5)^(2)]'], ['{ln²((5', '{ln((5))^(2)}'], ['ln²(5) + (3', 'ln(5)^(2) + (3']] as const) assert.equal(readForms(s), want, s);
});
test('RF38 (NG-17) a number written with its groups is one number: 1 000% mod 7 was 1 · (000%) mod 7; in [ ] a space parts the elements', () => {
  for (const [s, want] of [['1 000% mod 7', '(1000%) mod 7'], ['1 389%^2', '(1389%)^2'], ['1\u00a0000%²', '(1000%)²'], ['1 234 567.5%²', '(1234567.5%)²'], ['0.333 333 3% mod 1', '(0.3333333%) mod 1'], ['2 + 1 000%²', '2 + (1000%)²'], ['1 000e-1!', '(1000e-1)!'],
    ['sin²1 000% mod 7', 'sin²(1000%) mod 7'], ['sin^-1 300%²', 'sin^-1((300%)²)'], ['sin^−1 1 000%²', 'sin^−1((1000%)²)'], ['[1 200%², 3]', '[1 (200%)², 3]'], ['[(1 200%²), 3]', '[((1200%)²), 3]'], ['[1] 1 200%²', '[1] (1200%)²'], ['(1) 1 200%²', '(1) (1200%)²'], ['a_1 200%²', 'a_1 (200%)²'],
    ['{1 200%²}', '{(1200%)²}'], ['x^-1 200%²', 'x^-(1200%)²']] as const) assert.equal(readForms(s), want, s);
  for (const [s, want] of [['1 234.5!', 'gamma(1234.5 + 1)'], ['1 000!', '1000!'], ['[1 0.5!]', '[1 gamma(0.5 + 1)]'], ['1 000', '1 000']] as const) assert.equal(gammas(s), want, s);
});
test('RF39 (NG-19) a percentage as a value of a function with several values, or of one of the user\'s: normdist(2, 2%, 2) worked with x − 2% as x · 0.98', () => {
  useDefined(() => ['h'], (n) => n === 'h');
  try {
    for (const [s, want] of [['normdist(2, 2%, 2)', 'normdist(2, (2/100), 2)'], ['normdist(2%, -2.5 %; 2)', 'normdist((2/100), (-2.5 /100); 2)'], ['sln(5,1 000%', 'sln(5,(1000/100)'], ['sln(5, sin(1)%)', 'sln(5, sin(1)%+0)'], ['sln(5, (2%), 1)', 'sln(5, (2%)+0, 1)'], ['sln(5, ((2%)^2), 1)', 'sln(5, ((2%)^2)+0, 1)'],
      ['sln(5, 5‰)', 'sln(5, 5‰+0)'], ['h(5%)', 'h((5/100))'], ['2h(x%)', '2h(x%+0)'], ['sln(sln(1, 2%), 3)', 'sln(sln(1, (2/100)), 3)'], ['sln(5%, 2) + 3%', 'sln((5/100), 2) + 3%'], ['sln((1, 2%), 3)', 'sln((1, 2%)+0, 3)'], ['sln(2, 3%); 5%', 'sln(2, (3/100)); 5%'],
      ['sln(2, 3%) + (5%', 'sln(2, (3/100)) + (5%'], ['min²(3%, 2)', 'min((3/100), 2)^(2)']] as const) assert.equal(readForms(s), want, s);
    for (const s of ['2 − (3%)', '100 + 2%', 'sin(50%)', 'sin(sin(50%), 2)', 'x(5%, 2)', 'solve(x = 2%, x)', 'if(x > 2%, 1, 0)', 'base(10%, 2)', 'code(5, 2%)', 'sln([2%, 3], 2)', 'hex(70%)', '2%, 3', '5‰', '2%), 3(', '(2%, 3)']) assert.equal(readForms(s), s, s);
  } finally { useDefined(null); }
});
test('RF40 (NG-18) what is differentiated has gamma for every factorial with an unknown: diff(x!, x) was digamma(x + 1) · (x + 1)!', () => {
  for (const [s, want] of [['diff(x!, x)', 'diff(gamma(x + 1), x)'], ['diff(x !, x) + x!', 'diff(gamma(x + 1), x) + x!'], ['3diff(3! x!, x)', '3diff(3! gamma(x + 1), x)'], ['xdiff(2x!, x)', 'xdiff(2gamma(x + 1), x)'], ['diff(xy!, y)', 'diff(x(gamma(y + 1)), y)'], ['derivative ((2x)!, x)', 'derivative (gamma((2x) + 1), x)'],
    ['diff(sin x!, x)', 'diff(gamma((sin x) + 1), x)'], ['diff(\\k!, \\k)', 'diff(gamma(\\k + 1), \\k)'], ['diff(a_1!, a_1)', 'diff(gamma(a_1 + 1), a_1)'], ['extremum(x!, x)', 'extremum(gamma(x + 1), x)'], ['diff(factorial(x), x)', 'diff(gamma(1 + x), x)'], ['diff(2factorial (x) + 3!, x)', 'diff(2gamma(1 + x) + 3!, x)'],
    ['diff([x!, y!], x, y!)', 'diff([gamma(x + 1), gamma(y + 1)], x, y!)'], ['diff(e^x!', 'diff(e^gamma(x + 1)'], ['diff(diff(x!, x), x)', 'diff(diff(gamma(x + 1), x), x)'], ['diff({x!}, x!)', 'diff({gamma(x + 1)}, x!)'], ['diff(diff(x, x) + x!, x)', 'diff(diff(x, x) + gamma(x + 1), x)'], ['diff(1 000 + 0!, x)y!', 'diff(1000 + 0!, x)y!'], ['max(1 000, diff(x!, x))', 'max(1000, diff(gamma(x + 1), x))']] as const) assert.equal(gammas(s), want, s);
  for (const s of ['x!', 'factorial(x)', 'mydiff(x!, x)', 'diff(x, x!)', 'diff(3!, x)', 'diff(x!!, x)', 'diff(x!=1, x)', 'diff(x, x) + factorial(x)', '\\diff(x!, x)']) assert.equal(gammas(s), s, s);
});
test('RF41 (NG-18) a function of the user\'s with a factorial is written out in what is differentiated', () => {
  const F: Record<string, { sig?: string; expr: string; body?: string }> = { h: { expr: 'factorial(\\x)' }, g: { expr: 'factorial(\\x)*\\y' }, k: { expr: 'h(x)+1' }, s: { expr: 'x^2' }, r: { expr: 'r(x)' }, t: { sig: 't(a)', expr: 'a! at' }, p: { sig: 'p(a; b)', expr: 'factorial(are) × barns', body: 'factorial(\\x)*\\y' } };
  useDefined(() => Object.keys(F), (n) => n in F, undefined, (n) => F[n] || null);
  try {
    for (const [s, want] of [['diff(h(x), x)', 'diff((gamma(1 + (x))), x)'], ['diff(2h(2x) + s(x), x) + h(x)', 'diff(2(gamma(1 + (2x))) + s(x), x) + h(x)'], ['diff(g(x, max(1, 2)), x)', 'diff((gamma(1 + (x))*(max(1, 2))), x)'], ['diff(k(x), x)', 'diff(((gamma(1 + ((x))))+1), x)'], ['diff(h(h(x)), x)', 'diff((gamma(1 + ((gamma(1 + (x)))))), x)'],
      ['diff(t(x), x)', 'diff((gamma((x) + 1) at), x)'], ['diff(p(x, 3), x)', 'diff((gamma(1 + (x))*(3)), x)']] as const) assert.equal(gammas(s), want, s);
    for (const s of ['h(x)', 'diff(g(x), x)', 'diff(p(x), x)', 'diff(s(x), x)', 'diff(h(x', 'diff(x, h(x))']) assert.equal(gammas(s), s, s);
    assert.ok(gammas('diff(r(x), x)').length < 300);
  } finally { useDefined(null); }
});
test('RF42 subtract(a, b) is written as a subtraction: with an unknown the engine lost the second value, and its derivative was 0', () => {
  for (const [s, want] of [['subtract(5, x)', '((5)-( x))'], ['2subtract (5,x,1)²', '2((5)-(x)-(1))²'], ['diff(subtract(2, x), x)', 'diff(((2)-( x)), x)'], ['subtract(max(1, 2), subtract(3, 1)) + (1, 2)', '((max(1, 2))-( ((3)-( 1)))) + (1, 2)'], ['subtract([1, 2], [3; 4])', '(([1, 2])-( [3; 4]))'], ['subtract(5, 2%)', '((5)-( (2/100)))']] as const) assert.equal(readForms(s), want, s);
  for (const s of ['subtract([5, 2])', 'subtract(5', 'subtract(5, 2', 'subtract + (1, 2)', 'mysubtract(5, 2)']) assert.equal(readForms(s), s, s);
});
test('RF43 a name of the user\'s is looked for around the place asked about, whole: not one before it, nor the start of a longer one', () => {
  try {
    useDefined(() => ['ab']); assert.equal(readForms('ab logx + 1'), 'ab log(x) + 1'); assert.equal(readForms('ab + 1'), 'ab + 1');
    useDefined(() => ['xlog']); assert.equal(readForms('xlogx + 1'), 'xlog x + 1'); assert.equal(readForms('xlog + 1'), 'xlog + 1');
    useDefined(() => ['logx', 'zz']); assert.equal(readForms('logx + 1'), 'logx + 1'); assert.equal(readForms('2logx + 1'), '2logx + 1'); assert.equal(readForms('xlogx + 1'), 'xlog(x) + 1');
  } finally { useDefined(null); }
});
