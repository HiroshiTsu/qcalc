import test from 'node:test';
import assert from 'node:assert/strict';
import { fractionTop, lastNumber } from '../src/typed.ts';

const made = (t: string, comma = false): string => { const r = fractionTop(t, comma); return r ? t.slice(0, r.from) + r.text + '/(□)' : t + '|'; };
test('FT-1 a fraction made after a number takes it as its upper part: the value that ÷ divides', () => {
  for (const [t, to] of [['12', '(12)/(□)'], ['6 × 12', '6 × (12)/(□)'], ['3+4.5', '3+(4.5)/(□)'], ['−12', '−(12)/(□)'], ['1,234.5', '(1,234.5)/(□)'], ['1 234.5', '(1 234.5)/(□)'], ['1.2E−5', '(1.2E−5)/(□)'], ['12 ', '(12)/(□)'], ['#12', '(#12)/(□)'],
    ['5!', '(5!)/(□)'], ['3²', '(3²)/(□)'], ['2^3', '(2^3)/(□)'], ['x^2', '(x^2)/(□)'], ['3x^2', '3(x^2)/(□)'], ['max(1,5', 'max(1,(5)/(□)'], ['.5', '(.5)/(□)']] as const) assert.equal(made(t), to, t);
  for (const [t, to] of [['2,5', '(2,5)/(□)'], ['1.234,5', '(1.234,5)/(□)'], ['max(1; 2,5', 'max(1; (2,5)/(□)']] as const) assert.equal(made(t, true), to, t);
});
test('FT-2 the last brackets, with the function or the root before them', () => {
  for (const [t, to] of [['(1+2)', '(1+2)/(□)'], ['2(1+2)', '2(1+2)/(□)'], ['5+sin(30)', '5+(sin(30))/(□)'], ['√(2)', '(√(2))/(□)'], ['(1+2)(3+4)', '(1+2)(3+4)/(□)'], ['(1+2)^2', '((1+2)^2)/(□)'], ['(1)^(2)', '((1)^(2))/(□)'], ['(1)/(2)', '(1)/(2)/(□)']] as const) assert.equal(made(t), to, t);
});
test('FT-3 nothing before it to take: as before', () => {
  for (const t of ['', '5+', '(', 'x', '12 km', 'x2', '50%', '0xF', '2^−3', '5°', "5'3", '3)', '12:30']) assert.equal(made(t), t + '|', t);
});
test('FT-4 the last number, chosen with one tap', () => {
  const of = (t: string, comma = false): string => { const r = lastNumber(t, comma); return r ? t.slice(0, r[0]) + '[' + t.slice(...r) + ']' + t.slice(r[1]) : ''; };
  for (const [t, to] of [['12 + 345678', '12 + [345678]'], ['5 − −1234', '5 − −[1234]'], ['3 × 1.2E5', '3 × [1.2E5]'], ['3 × 1.2E−5', '3 × [1.2E−5]'], ['2 + 5 km', '2 + [5] km'], ['2 + 50 km/h', '2 + [50] km/h'], ['2 + 9.8 m/s²', '2 + [9.8] m/s²'], ['100 + 15%', '100 + [15]%'], ['1 + 1,234.5', '1 + [1,234.5]'],
    ['max(1,500', 'max([1,500]'], ['max(12,55', 'max(12,[55]'], ['sin(30°', 'sin([30]°'], ['20 °C', '[20] °C']] as const) assert.equal(of(t), t.startsWith('max(12') ? '' : to, t);
  assert.equal(of('1 + 1.234,5', true), '1 + [1.234,5]');
  for (const t of ['', '12 +', 'x2', '#12', '0xF', '(3)', 'x', "5'3", '3 x', 'pi', '12:30', '2²']) assert.equal(of(t), '', t);
});
