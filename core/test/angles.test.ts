// Unit tests of core/src/angles.ts (node --test): QCalc's own expressions, written in radians, for the angle setting (D-146, R10).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { radians, fullTurn, oneAngle, anglesTyped } from '../src/angles.ts';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { useDefined } from '../src/symbols.ts';

test('AG01 in radians as it is written; in another unit, and for every setting (""), each angle says rad', () => {
  for (const [t, want] of [['sin(x)', 'sin(x rad)'], ['x sin(3x) / 2', 'x sin(3x rad) / 2'], ['cos(x^2)', 'cos(x^2 rad)'], ['tan(√(x + 1))', 'tan(√(x + 1) rad)'], ['cot(π/4)', 'cot(π/4 rad)'], ['sec(x/2) + csc(2)', 'sec((x/2) rad) + csc(2 rad)'], ['sin(x + 1)', 'sin((x + 1) rad)'], ['sin(-x)', 'sin((-x) rad)'],
    ['sin(sin(x))', 'sin(sin(x rad) rad)'], ['limit(sin(x)/x, 0, x)', 'limit(sin(x rad)/x, 0, x)'], ['sin(x)^2', 'sin(x rad)^2'], ['sin(30°) + sin(x rad) + sin(2 deg)', 'sin(30°) + sin(x rad) + sin(2 deg)'], ['sinh(x) + ln(x)', 'sinh(x) + ln(x)'], ['sin(gram)', 'sin(gram rad)'],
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
// ---- (AN-1) an inverse function, a number in the unit of the settings, beside an angle with its unit
const sent = (t: string) => forEngine(parse(t) as Tree);
test('AG04 beside a number of arcsin( ) an angle with a unit is a number in the unit of the settings too, in a sum, a comparison, max, mod and a quotient', () => {
  for (const [t, want] of [['arctan(1) + 45°', 'arctan(1)+radtodef((45*deg)/rad)'], ['180° − 60° − arcsin(0.5)', 'radtodef((180*deg)/rad)-radtodef((60*deg)/rad)-arcsin(0.5)'], ['sin⁻¹(0.5) = 30°', 'arcsin(0.5) = radtodef((30*deg)/rad)'],
    ['2 arctan(1) ≥ 90°', '(2*arctan(1)) >= radtodef((90*deg)/rad)'], ['30° < −atan2(1, 2)/2', 'radtodef((30*deg)/rad) < ((-atan2(1, 2))/2)'], ['max(arctan(1), 30°)', 'max(arctan(1), radtodef((30*deg)/rad))'], ['arcsin(0.5) mod 20°', 'mod(arcsin(0.5), radtodef((20*deg)/rad))'],
    ['arctan(1) + π/4 rad', 'arctan(1)+radtodef(((pi/4)*rad)/rad)'], ['10°5′ + arctan(1)', 'radtodef((((10*deg)+(5*arcmin)))/rad)+arctan(1)'], ['arcsin(0.5)/45°', 'arcsin(0.5)/radtodef((45*deg)/rad)'], ['if(arctan(1) > 30°, 1, 2)', 'if(arctan(1) > radtodef((30*deg)/rad), 1, 2)'],
    ['√(4) × 30° + arctan(1)', 'radtodef((sqrt(4)*(30*deg))/rad)+arctan(1)'], ['3(arctan(1) + 45°)', '3*(arctan(1)+radtodef((45*deg)/rad))'], ['arctan(1) + 2(arctan(1) + 45°) + 30°', 'arctan(1)+(2*(arctan(1)+radtodef((45*deg)/rad)))+radtodef((30*deg)/rad)'], ['sin⁻¹(arctan(1) + 45°)', 'arcsin(arctan(1)+radtodef((45*deg)/rad))'], ['a := arctan(1) + 45°', 'a__v := arctan(1)+radtodef((45*deg)/rad)']]) assert.equal(sent(t), want, t);
});
test('AG05 in sin( ) the number of arcsin( ) goes with its unit: sin takes angles, and numbers of the unit of the settings, not the two in one sum', () => {
  assert.equal(sent('sin(arcsin(0.5) + 30°)'), 'sin(((arcsin(0.5))*rad/radtodef(1))+(30*deg))'); assert.equal(sent('cos((arctan(3/4) + 60°)/2)'), 'cos((((arctan(3/4))*rad/radtodef(1))+(60*deg))/2)');
  assert.equal(sent('sin((arctan(1) + 45°) + 30°)'), 'sin((((arctan(1)+radtodef((45*deg)/rad)))*rad/radtodef(1))+(30*deg))'); // (once: what is a number there has all of it)
  assert.equal(sent('sin(max(arctan(1), 30°))'), 'sin(max(arctan(1), radtodef((30*deg)/rad)))'); // (max( ) gives a number, and sin takes it)
});
test('AG06 anything else is as it is typed: a sum with a number of nothing, one kind alone, a hyperbolic function, a product of the two', () => {
  for (const t of ['45° + 1', 'arctan(1) + 45° + 1', 'arctan(1) + 1', '45° + 30°', 'sin(30°) + arctan(1)', 'arsinh(1) + 45°', 'arctan(1) × 30°', 'arctan(1) + 45 m', 'i × 30° + arctan(1)', '√(y) × 30° + arctan(1)', '[1 2] × 30° + arctan(1)', 'arctan(1) × arctan(2) + 30°', 'arctan(1) × 30° + 45°', '3/arctan(1) + 45°', 'max(30°, 45°) × arctan(1)', 'sin(45°)', 'arcsin(0.5) to °', '5° C + arctan(1)', 'arctan(1) + x°']) { const n = parse(t) as Tree; assert.ok(!/radtodef/.test(String(forEngine(n))), t + ' → ' + forEngine(n)); }
  for (const t of ['1 + 2 × 3', 'arcsin(0.5) + 1', '30° + 1']) { const n = parse(t) as Tree; assert.equal(oneAngle(n), n); }
});
test('AG07 what the engine read is shown as it was typed', () => {
  for (const [t, want] of [['arctan(1) + radtodef((45 degrees) / radian)', 'arctan(1) + (45 degrees)'], ['sin(((arcsin(0.5) × radians) / radtodef(1)) + (30 degrees))', 'sin((arcsin(0.5)) + (30 degrees))'], ['2 × (((arcsin(0.5) − arcsin(0.1)) radians) / radtodef(1))', '2 × ((arcsin(0.5) − arcsin(0.1)))'],
    ['radtodef(((10 degrees) + (5 arcminutes)) / radian) − arctan(1)', '((10 degrees) + (5 arcminutes)) − arctan(1)'], ['radtodef(1) + radtodef(x)', 'radtodef(1) + radtodef(x)'], ['radtodef(', 'radtodef('], ['sin((((arctan(1) + radtodef((45 degrees) / radian)) × radians) / radtodef(1)) + (30 degrees))', 'sin(((arctan(1) + (45 degrees))) + (30 degrees))'],
    ['2) + radtodef((45 degrees) / radian)', '2) + (45 degrees)'], ['x − radtodef(1)', 'x − radtodef(1)'], ['(x) / radtodef(1)', '(x) / radtodef(1)'], ['sin(x)', 'sin(x)']]) assert.equal(anglesTyped(t), want);
});
test("AG08 a name of the user's own goes by its value: an angle with its unit, a number of an inverse function, or neither", () => {
  const is: Record<string, string> = { θ: '30°', al: 'arcsin(0.5)', qq: '30', ww: '5 m', long: '30°' + ' + 1°'.repeat(60), just: '0'.repeat(197) + '30°', less: '0'.repeat(196) + '30°' };
  useDefined(() => Object.keys(is), () => false, () => null, (n) => is[n] ?? null);
  for (const [t, want] of [['θ + arcsin(0.5)', 'radtodef((θ)/rad)+arcsin(0.5)'], ['30° = al', 'radtodef((30*deg)/rad) = al'], ['al + θ', 'al+radtodef((θ)/rad)'], ['sin(al + 30°)', 'sin(((al)*rad/radtodef(1))+(30*deg))'],
    ['180° − θ', '(180*deg)-θ'], ['qq + 30°', 'qq+(30*deg)'], ['ww + arcsin(0.5)', 'ww+arcsin(0.5)'], ['al + 1', 'al+1'], ['long + arcsin(0.5)', 'long+arcsin(0.5)'], ['just + arcsin(0.5)', 'just+arcsin(0.5)'], ['less + arcsin(0.5)', 'radtodef((less)/rad)+arcsin(0.5)']]) assert.equal(sent(t), want, t);
  useDefined(null);
});
