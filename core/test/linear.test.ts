// core/test/linear.ts: it lets a time in proportion pass, and stops one that grows with the square.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
let kept = 0;
const spin = (k: number): void => { for (let i = 0; i < k; i++) kept = (kept * 31 + i) % 1000003; };
test('LT1 in proportion, and with the square of the length', () => {
  linear('in proportion', 1500, (n) => spin(n * 6000));
  assert.throws(() => linear('the square', 1500, (n) => spin(n * n)), /the square: 1500 long in/);
});
