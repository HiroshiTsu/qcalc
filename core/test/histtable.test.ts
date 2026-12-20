// Unit tests of pmLost (core/src/engine.ts, fix/hist-table-220, the reviewer's review of the history table of 12-20, HT-1): an answer made
// from approximate lines (#n, ans) with no digit right is not shown as a number. Until then "3.5±3.5" was shown "≈ 4" (#1 mod 7 of 2^100000,
// whose answer 2 the engine's ans gives), and "4.9E30087±5.0E30087" "≈ 5E30087" (#1 − 2^100000, which is 0).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pmLost, settlePM, pmRight } from '../src/engine.ts';

test('pmLost: an a±b with a not 0 and no digit right is lost', () => {
  assert.equal(pmLost('3.5±3.5'), true); // [0, 7]: #1 × 1E30 mod 7 of an approximate #1
  assert.equal(pmLost('4.9E30087±5.0E30087'), true); // #1 − 2^100000 with #1 known to 10 digits
  assert.equal(pmLost('−1.1E37±2.2E37'), true);
  assert.equal(pmLost('0.3±0.1'), true); // 0.2 to 0.4: not even the first digit
  assert.equal(pmLost('[1±0.001  3.5±3.5]'), true); // one element lost is enough
});

test('pmLost: digits right, or 0 ± b, are not lost', () => {
  assert.equal(pmLost('3.7±0.05'), false); // 4 is right (pmRight 1)
  assert.equal(pmLost('1.34190441797742±5E-15'), false);
  assert.equal(pmLost('0±1E-16'), false); // #1 − #1 of an approximate line: ≈ 0 as before
  assert.equal(pmLost('2±0'), false);
  assert.equal(pmLost('12'), false);
  assert.equal(pmLost(''), false);
  assert.equal(pmLost('[1±0.001  2±0.001]'), false);
});

test('pmLost: an interval of the engine is lost (an answer of approximate values the engine could not write as a±b)', () => {
  assert.equal(pmLost('interval(−500000.000000001, 500000.000000001)'), true);
  assert.equal(pmLost('2 × interval(1, 3)'), true);
  assert.equal(pmLost('myinterval(1, 3)'), false); // (a name of the user that ends with "interval")
});

test('pmLost agrees with pmRight and settlePM where they meet', () => {
  for (const t of ['3.5±3.5', '0.3±0.1', '−1.1E37±2.2E37']) assert.equal(pmRight(t), 0, t);
  assert.equal(settlePM('3.7±0.05'), '4');
  assert.equal(pmRight('3.7±0.05'), 1);
});
