// core/src/arith.ts (NG-617): the values of a history file, worked out exactly.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fractionOf, unitTail } from '../src/arith.ts';
test('AR1 plain arithmetic, exactly', () => {
  for (const [t, n, d] of [['(1)/3', 1n, 3n], ['(.25*8)+1', 3n, 1n], ['(9007199254740993) - 9007199254740992', 1n, 1n], ['−2.5E−1', -1n, 4n], ['(100)/(3) %', 100n, 3n], ['2 × −3', -6n, 1n]] as const) { const v = fractionOf(t); assert.ok(v, t); assert.equal(v[0] * d, n * v[1], t); }
  for (const t of ['', '1/0', '2*', '(2', '1+foo', '4π', '√(2)', '2(3)', '2^3', '1e99999999', '1'.repeat(2001)]) assert.equal(fractionOf(t), null, t);
});
test('AR2 with π, roots and powers', () => {
  const near = (t: string, x: number): void => { const v = fractionOf(t, true); assert.ok(v, t); assert.ok(Math.abs(Number(v[0] * 10n ** 15n / v[1]) / 1e15 - x) < 1e-12, t); };
  near('4π', 4 * Math.PI); near('(2/3) × π − 0.5 × √(3)', 2 / 3 * Math.PI - Math.sqrt(3) / 2); near('π²', Math.PI ** 2); near('2^3', 8); near('4√(2)', 4 * Math.SQRT2); near('√(1/4)', 0.5); near('√0', 0); near('2(3)', 6);
  for (const t of ['√(-2)', 'π^21', 'π(', 'ln(2)', '2^2^2', '√']) assert.equal(fractionOf(t, true), null, t);
  const t0 = Date.now(); fractionOf('√(' + '7'.repeat(1900) + ')', true); assert.ok(Date.now() - t0 < 500);
});
test('AR3 the unit after a value', () => {
  assert.deepEqual(unitTail('(15625/25146) mi'), ['(15625/25146)', 'mi']); assert.deepEqual(unitTail('0.62137119 mi'), ['0.62137119', 'mi']); assert.deepEqual(unitTail('12 km/h'), ['12', 'km/h']);
  for (const t of ['12.5', '1.5 E3', 'x = 2 m', 'abc']) assert.equal(unitTail(t)[0].length > 0, true); assert.deepEqual(unitTail('12.5'), ['12.5', '']);
});
