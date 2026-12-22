// core/src/forms.ts (fix/reading-calc-221, C1 to C6): the forms that libqalculate reads as no textbook does. The engine is not run here:
// tests/reading/reading-cross.cjs and tests/ui/test-readingcalc221.js ask it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readForms, unclearInverse } from '../src/forms.ts';
import { readSymbols, operandAt, partPowers } from '../src/symbols.ts';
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
  same(['', 'x', '2x²', 'sin²(x)', 'sin² x', 'sin^2(x)', 'sin⁻¹(x)', 'ln⁻¹(x)', 'ln(x)²', 'ln (x)^2', 'ln x', 'ln 2x²', 'ln x!', 'ln sin(x)', 'ln √x', '√2x', '√(2)', '√16²', '2^50%²', 'x²%²', '50%', '50%+2', '50%3', '3^2!', '2e3^2', '2e3', '5e-2x', '(5e-2)²', '0x1E3²', '0x1E-6', 'x2e3',
    'sinx²', 'xln²', 'maxln²(x)', '\\ln²(x)', 'ln²', 'ln²(x', 'ln² +', 'ln^2', ')%²', '%²', '#1²', 'log_x²(3)', 'log2(8)', 'log2x', 'ln2(x)', 'round(2.5)', 'abs(x)²', '√', '√²', '√ ', '7'.repeat(50) + '²']);
});
test('RF8 the operand of log₂ and ∜ may be a function without brackets, and log₂² a power', () => {
  for (const [t, s] of [['log₂ sin x', 'log(sin x, 2)'], ['log₂ sin x y', 'log(sin x, 2) y'], ['∜ln 5', 'root(ln 5, 4)'], ['log₂ sin² x', 'log(sin² x, 2)'], ['log₂ sin²x', 'log(sin²x, 2)'], ['log₂²(8)', 'log(8, 2)^(2)'], ['log₂² 8 + 1', 'log(8, 2)^(2) + 1'], ['log₂²(log₃ 9)', 'log(log(9, 3), 2)^(2)'], ['log₂ sin(x)', 'log(sin(x), 2)'], ['log₂ sinx', 'log(sinx, 2)'], ['log₂ sin', 'log(sin, 2)']]) assert.equal(readSymbols(t), s, t);
  assert.deepEqual(operandAt('ln 5 x', 0), [0, 4]);
  assert.equal(readForms(readSymbols('log₂ ln sin x')), 'log(ln(sin x), 2)');
});
test('RF9 long texts, in time, and a number of 200,000 digits as it is', () => {
  const digits = '7'.repeat(200000), t0 = process.hrtime.bigint();
  assert.equal(readForms(digits), digits);
  assert.equal(readForms('√' + digits + '²'), '√' + digits + '²');
  assert.equal(readForms('ln²(' + digits + ')'), 'ln(' + digits + ')^(2)');
  assert.equal(readForms(digits + '%²'), '(' + digits + '%)²');
  for (const [u, v, w] of [['ln ', 'x', ''], ['ln²(', 'x', ')'], ['√', '5e-2', ''], ['5%²+', '1', ''], ['2e3²+', '1', ''], ['(', '5', ')%²'], ['1e', '', ''], ['ln²', 'x', '']]) assert.ok(readForms(u.repeat(40000) + v + w.repeat(40000)).length > 0, u);
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  assert.ok(ms < 8000, ms + ' ms');
});
test('RF10 the space after the power of a function, and an operand written with its groups of three', () => {
  for (const [t, r] of [['sin^2 30', '§ 30'], ['2 ln^-1 .5', '2 § .5'], ['cos^ 2,5 3', '§ 3'], ['x^2 3', 'x^2 3'], ['xsin^2 3', 'x§ 3'], ['axsin^2 3', 'axsin^2 3'], ['sin^2 x', 'sin^2 x']]) assert.equal(partPowers(t), r, t);
  for (const [t, r] of [['log₂ 1 000', 'log(1 000, 2)'], ['log₂ 1 000.5x', 'log(1 000.5x, 2)'], ['log₂ 0.333 333 3', 'log(0.333 333 3, 2)'], ['log₂ .333 33', 'log(.333 33, 2)'], ['log₂ 8 00', 'log(8, 2) 00'], ['log₂ 1 0000', 'log(1, 2) 0000'], ['log₂ 1 000 000e3 x', 'log(1 000 000e3, 2) x']]) assert.equal(readSymbols(t), r, t);
  assert.equal(readForms('ln² 1 000 x'), 'ln(1 000)^(2) x');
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
  assert.equal(readForms('atan2(1, 50%²)'), 'atan2(1, (50%)²)');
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
