// core/src/pairs.ts (fix/more-6b-231, GZ-1): the exact and the approximate form of a list, in one order. The texts are those the engine gave (12-27).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { about, asShown, sameOrder } from '../src/pairs.ts';
import { answerForm } from '../src/answer.ts';

test('PA1 the exact list goes in the order of the approximate one', () => {
  for (const [a, b] of [['[(2 − √(2))  (2 + √(2))  −1] ≈ [−1  0.585786437626905  3.4142135623731]', '[−1  (2 − √(2))  (2 + √(2))] ≈ [−1  0.585786437626905  3.4142135623731]'],
    ['[(−2 × √(2) − 4)  (2 × √(2) − 4)  −1] ≈ [−1  −6.82842712474619  −1.17157287525381]', '[−1  (−2 × √(2) − 4)  (2 × √(2) − 4)] ≈ [−1  −6.82842712474619  −1.17157287525381]'],
    ['[(1/2 − √(5) / 2)  (√(5) / 2 + 1/2)  3] ≈ [3  −0.618  1.618]', '[3  (1/2 − √(5) / 2)  (√(5) / 2 + 1/2)] ≈ [3  −0.618  1.618]'], // (three decimals)
    ['[((1 + √(−59)) / 6)  (1/6 − √(−59) / 6)  2] ≈ [2  (0.166666666666667 + 1.2801909579781i)  (0.166666666666667 − 1.2801909579781i)]', '[2  ((1 + √(−59)) / 6)  (1/6 − √(−59) / 6)] ≈ [2  (0.166666666666667 + 1.2801909579781i)  (0.166666666666667 − 1.2801909579781i)]'],
    ['[(1000 + √(2))  7] ≈ [7  1001.4142135623731]', '[7  (1000 + √(2))] ≈ [7  1001.4142135623731]']] as const) {
    assert.equal(sameOrder(a), b); assert.equal(answerForm(a), b); assert.equal(sameOrder(b), b, 'once is enough');
  }
});
test('PA2 what goes together already, and what cannot be told, stays', () => {
  for (const t of ['[√(3)  −√(3)  √(2)  −√(2)] ≈ [1.73205080756888  −1.73205080756888  1.4142135623731  −1.4142135623731]', '[0  −√(2)  √(2)] ≈ [0  −1.4142135623731  1.4142135623731]',
    '[((3/8) × i × √(7) + 1/8)  (1/8 + (−3/8) × i × √(7))] ≈ [(0.125 + 0.992156741649221i)  (0.125 − 0.992156741649221i)]', // (complex, in order)
    '[ln(2)  1] ≈ [1  0.693147180559945]', // (ln is not read: as the engine wrote it)
    '[(2 − √(2))  (2 + √(2))  −1] ≈ [−1  0.5  3.4142135623731]', // (0.5 is none of them)
    '[√(2)  √(2)  1] ≈ [1  1.414  1.414]', // (which is which cannot be said, and need not)
    '[1  2; 3  4] ≈ [1  2; 3  4]', '[1  2  3]', '2 − √(2) ≈ 0.585786437626905', 'x = 2 or x = 3', '', '[(2 − √(2))  −1] ≈ [−1  0.585786437626905  3]']) assert.equal(sameOrder(t), t);
});
test('PA3 about: the place of an element', () => {
  const near = (t: string, re: number, im = 0): void => { const v = about(t); assert.ok(v && Math.abs(v[0] - re) < 1e-12 && Math.abs(v[1] - im) < 1e-12, t + ' ' + String(v)); };
  near('(3 + √(5)) / 2', (3 + Math.sqrt(5)) / 2); near('−2 × √(2) − 4', -2 * Math.SQRT2 - 4); near('√(−4)', 0, 2); near('√(2 + i)', 1.45534669022535, 0.343560749722512); near('(−1/2)^2 + 3²', 9.25); near('−1.5E−3', -0.0015);
  near('2√(3)', 2 * Math.sqrt(3)); near('−2²', -4); near('1/2/4', 0.125);
  for (const t of ['ln(2)', 'x', '2 +', '(2', '1/0', 'π', '2^100']) assert.equal(about(t), null, t);
});
test('PA4 what the line keeps goes in the order of the answer', () => {
  const kept = '[(2 − √(2))  (2 + √(2))  −1]', now = '[−1  (2 − √(2))  (2 + √(2))]';
  assert.equal(asShown(kept, now + ' ≈ [−1  0.585786437626905  3.4142135623731]'), now); assert.equal(asShown(kept, '[−1  0.585786437626905  3.4142135623731]'), now); assert.equal(asShown(kept, '≈ [−1  0.586  3.41]'), now);
  for (const [i, r] of [[kept, kept], [kept, 'x = 3'], ['2 − √(2)', '2 − √(2) ≈ 0.585786437626905'], [kept, '[−1  0.58…'], ['[1  2]', '[1  2]'], [kept, undefined]] as const) assert.equal(asShown(i, r), i);
});
