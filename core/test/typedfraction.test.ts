import test from 'node:test';
import assert from 'node:assert/strict';
import { fractionTop } from '../src/typed.ts';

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
