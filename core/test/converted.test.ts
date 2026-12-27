// Unit tests of converted (core/src/asks.ts): percent, permille and permyriad as numbers, but added to something (NG-341), with "to" and "expand" kept apart (NG-327); and of
// the names that are one for the engine, x_2 and x2 (twinOf, withTwins of core/src/symbols.ts, NG-628).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { radiansOver } from '../src/measures.ts';
import { converted } from '../src/asks.ts';
import { settlePM } from '../src/engine.ts';
import { parse } from '../src/tree.ts';
import { twinOf, useDefined, withTwins } from '../src/symbols.ts';

test('CV01 percent is a number, but where it is added to something', () => {
  for (const [t, want] of [
  ['3 percent', ['', '3 (1/100)', '']],
  ['3 percent + 5', ['', '3 (1/100) + 5', '']],
  ['5 + 3 percent', ['', '5 + 3 percent', '']],
  ['5 + 3 percent + 2 percent', ['', '5 + 3 percent + 2 percent', '']],
  ['2 percent × 3 percent', ['', '2 (1/100) × 3 (1/100)', '']],
  ['2 percent + 5 to km', ['', '2 (1/100) + 5', ' to km']],
  ['expand 3 percent × x', ['expand ', '3 (1/100) × x', '']],
  ['expand (3 percent) to factors', ['expand ', '(3 (1/100))', ' to factors']],
  ['100 − 20 percent to x', ['', '100 − 20 percent', ' to x']],
  ['5 + (3 percent)', ['', '5 + (3 percent)', '']],
  ['5 + −(3 percent)', ['', '5 + −(3 percent)', '']],
  ['5 + sin(3 percent)', ['', '5 + sin(3 (1/100))', '']],
  ['5 + (3 percent)^2', ['', '5 + (3 (1/100))^2', '']],
  ['5 + 2 × 3 percent', ['', '5 + 2 × 3 percent', '']],
  ['(3 percent + 1) × 2 percent', ['', '(3 (1/100) + 1) × 2 (1/100)', '']],
  ['1/2 ppm', ['', '1/2 ppm', '']],
  ['2 permille + 3 percent', ['', '2 (1/1000) + 3 percent', '']],
  ['5 to percent', ['', '5', ' to percent']],
  ['[3 percent, 2]', ['', '[3 (1/100), 2]', '']],
  ['5 + √(3 percent)', ['', '5 + √(3 (1/100))', '']],
  ['x + 3 percent to percent', ['', 'x + 3 percent', ' to percent']]
  ] as const) assert.deepEqual(converted(t), want, t);
});
test('CV03 percent at the very beginning', () => { assert.deepEqual(converted('percent + 5'), ['', '(1/100) + 5', '']); });
test('CV04 a width of base 16 with no 0 after its point leaves the whole part alone, without the point (NG-727)', () => {
  for (const [t, want] of [['0x1B.8±0x0.7A', '0x1B'], ['0x1B.8±0x0.07A', '0x1B.8'], ['0x1B±0x0.07A', '0x1B'], ['0x1B.8±0x0', '0x1B']] as const) assert.equal(settlePM(t), want, t);
});
test('CV05 a word before = that is no name of its own is an equation (NG-826, NG-828)', () => {
  for (const [t, k] of [['rate = 5', 'rel'], ['T = 5', 'rel'], ['ab = 5', 'rel'], ['x1 = 5', 'define'], ['cost = 5', 'define'], ['x₁ = 5', 'define']] as const) assert.equal(parse(t).k, k, t);
});
test('CV02 the name of the user\'s that is this one for the engine, and a text with them', () => {
  useDefined(() => ['x1', 'm₂', 'ab12', 'T_0', 'cost']);
  try {
    for (const [n, twin, text] of [
  ['x1', '', 'x1 + 2x1'],
  ['x_1', 'x1', 'x1 + 2x1'],
  ['x₁', '', 'x₁ + 2x₁'],
  ['m2', '', 'm2 + 2m2'],
  ['m_2', '', 'm_2 + 2m_2'],
  ['m₂', '', 'm₂ + 2m₂'],
  ['ab₁₂', '', 'ab₁₂ + 2ab₁₂'],
  ['ab_12', 'ab12', 'ab12 + 2ab12'],
  ['T0', 'T_0', 'T_0 + 2T_0'],
  ['T₀', '', 'T₀ + 2T₀'],
  ['cost', '', 'cost + 2cost'],
  ['x2', '', 'x2 + 2x2'],
  ['x11', '', 'x11 + 2x11'],
  ['x', '', 'x + 2x']
    ] as const) { assert.equal(twinOf(n), twin, n); assert.equal(withTwins(n + ' + 2' + n), text, n); }
    assert.equal(withTwins('"T0" + T0 + aT0 + T0x + T01'), '"T0" + T_0 + aT0 + T0x + T01');
  } finally { useDefined(null); }
  useDefined(() => ['x2', 'x_2']);
  try { assert.equal(withTwins('x2 + x_2'), 'x2 + x_2'); } finally { useDefined(null); }
  useDefined(() => ['cost', 'T_0']);
  try { assert.equal(withTwins('T0'), 'T_0'); } finally { useDefined(null); }
  useDefined(() => ['cost']);
  try { assert.equal(withTwins('T0 + x_2'), 'T0 + x_2'); } finally { useDefined(null); }
});
test('CV-R1 the radians that an answer has over its target: taken out, or put in', () => {
  assert.equal(radiansOver('W1 rad1', 'W1', true, 'W', '1571 W·rad'), 1); assert.equal(radiansOver('N1 m1 rad-1', 'N1 m1', true, 'N m', '0.3 N·m/rad'), -1);
  // (the target has radians of its own: only what is over it, not both together)
  assert.equal(radiansOver('W1 rad1', 'W1 rad1', true, 'W·rad', '5 W·rad'), 0); assert.equal(radiansOver('m1 rad2', 'm1 rad1', true, 'm·rad', '5 m·rad^2'), 1); assert.equal(radiansOver('m1', 'm1 rad1', true, 'm·rad', '5 m'), -1);
  assert.equal(radiansOver('s-1', 's-1', false, 'deg/s', '314 s^−1'), -1); assert.equal(radiansOver('s-1', 's-1', false, '°/s', '18000°/s'), 0); assert.equal(radiansOver('K1', 'K1', false, '°C', '5 °C'), 0); assert.equal(radiansOver('m1', 'm1', false, 'm', '5 m'), 0);
});
