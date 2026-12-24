// Unit tests of core/src/angles.ts (node --test): QCalc's own expressions, written in radians, for the angle setting (D-146, R10).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { radians, fullTurn } from '../src/angles.ts';

test('AG01 in radians as it is written; in another unit, and for every setting (""), each angle says rad', () => {
  for (const [t, want] of [['sin(x)', 'sin(x rad)'], ['x sin(3x) / 2', 'x sin(3x rad) / 2'], ['cos(x^2)', 'cos(x^2 rad)'], ['tan(√(x + 1))', 'tan(√(x + 1) rad)'], ['cot(π/4)', 'cot(π/4 rad)'], ['sec(x/2) + csc(2)', 'sec((x/2) rad) + csc(2 rad)'], ['sin(x + 1)', 'sin((x + 1) rad)'], ['sin(-x)', 'sin((-x) rad)'],
    ['sin(sin(x))', 'sin(sin(x rad) rad)'], ['limit(sin(x)/x, 0, x)', 'limit(sin(x rad)/x, 0, x)'], ['sin(x)^2', 'sin(x rad)^2'], ['sin(30°) + sin(x rad) + sin(2 deg)', 'sin(30°) + sin(x rad) + sin(2 deg)'], ['sinh(x) + ln(x)', 'sinh(x) + ln(x)'], ['sin(grade)', 'sin(grade rad)'],
    ['{L}*sin({th0}/2)*sin(x)', '{L}*sin({th0}/2)*sin(x rad)'], ['{a} + {b}', '{a} + {b}'], ['arcsin(1)', 'arcsin(1)'], ['sin⁻¹(1)', 'sin⁻¹(1)']]) {
    assert.equal(radians(t, 'rad'), t); for (const u of ['deg', 'gra', ''] as const) assert.equal(radians(t, u), want, t);
  }
});
test('AG02 the answer in radians too, for an inverse function', () => {
  for (const t of ['arcsin(1)', 'atan2(1, 2)', 'arg(1 + i)', 'sin⁻¹(1)', 'acos(0.5)']) { assert.equal(radians(t, 'deg', true), t + ' to rad'); assert.equal(radians(t, 'rad', true), t); }
  assert.equal(radians('sin(x)', 'deg', true), 'sin(x rad)'); assert.equal(radians('2 arcsin(1)', 'deg', true), '2 arcsin(1)');
  assert.throws(() => radians('2 + * 3', 'deg'), /radians: 2 \+ \* 3/);
});
test('AG03 a whole turn', () => { assert.deepEqual(['rad', 'deg', 'gra'].map(fullTurn), ['2π', '360', '400']); });
