// D-196: which divisions are told with their fraction, 1 ÷ 3 = 1/3 ≈ 0.333…: whole numbers alone, below one, with no end. The right answer is worked out here another way: by dividing on until a rest comes again.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { endless } from '../src/asks.ts';

test('EN1 every p ÷ q up to 60, against the long division', () => {
  for (let q = 1; q <= 60; q++) for (let p = 1; p <= 60; p++) {
    let r = p % q; const seen = new Set<number>(); while (r && !seen.has(r)) { seen.add(r); r = (r * 10) % q; }
    assert.equal(endless(p + '/' + q), r !== 0 && p < q, p + '/' + q);
  }
});
test('EN2 however it is written; and what is not only whole numbers', () => {
  for (const t of ['1÷3', '1 ÷ 3', '(1)/(3)', '(1/3)', '−1/3', '-1÷3', '1/(−3)', '1/3/5', '2×1/7', '1/(3×7)']) assert.equal(endless(t), true, t);
  for (const t of ['1.0÷3', '1/3.0', '2.5÷1.5', '10÷4', '1/4', '10/3', '3/3', '0/3', '1/0', '1/x', '1/3 m', '1 m ÷ 3', '1/π', '√2/3', '1/3 + 1/4', '1/3%', '1/3!', '2^3/9', 'a := 1/3', '1/3 = x', '1/3 to %', '#1/3', 'ans/3', '1/', '1,3/7', '', '1'.repeat(300) + '/3']) assert.equal(endless(t), false, t);
});
test('EN3 a value at the end of a chain, a sign before a letter, and the longest that is looked at', () => {
  for (const t of ['2/3/1', '(2/3)/1', '1/(3/2)', '1/3/1/1', '−(−1/3)']) assert.equal(endless(t), true, t);
  for (const t of ['−x/3', '-π/3', '3/−x', '−(0/3)', '0/0', '−1/0', '5/5']) assert.equal(endless(t), false, t);
  const long = (n: number): string => '1/' + '3'.repeat(n - 2); // (looked at on every key: not above 200 characters)
  assert.equal(endless(long(200)), true); assert.equal(endless(long(201)), false);
});
