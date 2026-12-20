// Unit tests of core/src/clock.ts (R5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { system, fixed } from '../src/clock.ts';

test('system: the time of the phone', () => {
  const c = system(), a = Date.now(), n = c.now(), d = c.date().getTime(), b = Date.now();
  assert.ok(a <= n && n <= b && a <= d && d <= b);
  assert.ok(Object.isFrozen(c));
});

test('fixed: the time it is given, moved and set; whole ms only', () => {
  const c = fixed(1765000000000);
  assert.equal(c.now(), 1765000000000);
  assert.equal(c.date().getTime(), 1765000000000);
  c.by(60000);
  assert.equal(c.now(), 1765000060000);
  c.to(5);
  assert.equal(c.date().getTime(), 5);
  assert.throws(() => fixed(1.5), TypeError);
  assert.throws(() => c.by(0.5), TypeError);
  assert.throws(() => c.to(Number.NaN), TypeError);
  assert.ok(Object.isFrozen(c));
});
