// (2.3.2, RU-1) The unit of an answer that is so much for each of something: the one that was typed, where the engine's own choice is one that nobody uses.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { measureOf, rateUnit } from '../src/measures.ts';
import { parse } from '../src/tree.ts';

const u = (typed: string, came: string, names: Readonly<Record<string, string>> = {}): string => rateUnit(parse(typed), parse(came), (n) => (names[n] ? parse(names[n]) : null));
test('RU1 a pay, a price, a use of fuel, a flow, a download: in the unit that was typed', () => {
  for (const [t, came, want] of [['10 USD/h', '0.4357 ¥/s', '¥/h'], ['10 USD/h × 1.1', '0.479 ¥/s', '¥/h'], ['$25/h + 10%', '1.2 ¥/s', '¥/h'], ['1200 €/month', '0.07 ¥/s', '¥/month'], ['0.15 €/kWh × 1.1', '45.8 €/GJ', '€/kWh'], ['10 USD/km', '1.57 ¥/m', '¥/km'],
    ['6 L/100 km × 1.2', '72000 μm²', 'L/100km'], ['42 L / 600 km', '70000 μm²', 'L/100km'], ['100 km / 7 L', '14.28 mm^−2', 'km/L'], ['300 mi / 10 gal', '12.75 mm^−2', 'mi/gal'], ['30 mpg', '12.75 mm^−2', 'mpg'],
    ['3 L/h', '833.3 mm³/s', 'L/h'], ['5 m^3/h', '1.38 mm³/μs', 'm^3/h'], ['2 g/day', '23.1 μg/s', 'g/day'], ['3 m^2/h', '833 mm²/s', 'm^2/h'], ['500 kcal/day × 2', '48.4 W', 'kcal/day'],
    ['100 MB / 8 s', '12.5 kB/ms', 'MB/s'], ['1 GB / 100 s', '10 kB/ms', 'MB/s'], ['3 MiB/s', '3 kB/ms', 'MiB/s'], ['10 Mbps × 2', '20 kilobits/ms', 'Mbit/s'], ['24 L/100 km × 50 km', '0.012 m³', 'L']] as const) assert.equal(u(t, came), want, t);
  // the answer before, a name of the user's
  assert.equal(u('ans × 2', '1.74 ¥/s', { ans: '1568.8 ¥/h' }), '¥/h'); assert.equal(u('ans × 2', '1.74 ¥/s'), '');
});
test('RU2 an answer that is well as it is stays, and one of another quantity', () => {
  for (const [t, came] of [['60 m/min', '1 m/s'], ['5 ft/s', '1.524 m/s'], ['60 km/h', '60 km/h'], ['20 N/mm^2', '20 MPa'], ['60/min', '1 Hz'], ['1000 rpm', '104.7 rad/s'], ['2 kWh/day', '83.3 W'], ['5 g/cm^3', '5000 kg/m³'], ['5 €/kg', '892.5 ¥/kg'], ['10 USD/h × 8 h', '¥12550'], ['3 L/min × 45 min', '135 L'],
    ['3 L/min + x', 'x + 3 L/min'], ['sin(3 L/min)', '0.5'], ['5 ft 3 in / 2 h', '0.2 mm/s'], ['30 cm/day', '300 mm/d'], ['10 L/s', '0.01 m³/s'], ['3 h', '10800 s'], ['2 + 3', '5'], ['5 m^3 + 50 L', '5.05 m³'], ['50 L × 30', '1.5 m³'], ['100 km/50 km/h', '2 h']] as const) assert.equal(u(t, came), '', t);
  assert.equal(u('ans × 30 L', '900 km', { ans: '30 km/L' }), ''); assert.equal(u('ans × 2', '5 m', { ans: '30 km/L' }), '');
});
test('RU-BR3 the calorie as the engine writes it, 5 kcal_th/d, is read again and stays (2.3.2, BR-3)', () => {
  assert.deepEqual([u('5 kcal_th/d × 3', '726.4 mW'), u('3 kcal_IT/h', '3.49 W')], ['kcal_th/d', 'kcal_IT/h']);
  assert.deepEqual(['5 kcal_th', '5 kcal_th/d × 3', '2 kcal_IT', '5 xcal_th'].map((t) => parse(t).k === 'refused'), [false, false, false, true]);
});
// ((2.3.1, D-229) what the mutation test found that no test asked: MUTANTS-65.txt of coord/2.2.0)
test('RU3 the unit that was typed, with its power, a percentage and a sum of its own kind', () => {
  for (const [t, came, want] of [['10 USD/m^2 × 2', '0.314 ¥/cm²', '¥/m^2'], ['3 gal/km', '7.1 mm²', 'gal/km'], ['3 L/mi', '1.86 mm²', 'L/mi'], ['3 L/km', '3 mm²', 'L/100km'], ['3 L/h × 200%', '1.6 mm³/s', 'L/h'], ['3 L/h + 10%', '0.9 mm³/s', 'L/h'], ['3 L/h + 1 gal/h', '1.9 mm³/s', 'L/h'],
    ['2 × 3 L/h', '1.6 mm³/s', 'L/h'], ['-(3 L/h)', '−0.8 mm³/s', 'L/h'], ['5 m^3 h^(-1)', '1.38 mm³/μs', 'm^3/h'], ['p := 10 USD/h', '0.4357 ¥/s', '¥/h'], ['3 L/h where x = 2', '833.3 mm³/s', 'L/h'], ['5 USD/mph × 2', '3509 s·¥/m', '¥/mph']] as const) assert.equal(u(t, came), want, t);
});
test('RU4 nothing is decided where a unit, a part or a power is not known, nor of an answer that is well as it is', () => {
  // (a sum of two kinds, a factorial, an unknown; mol is in no table; a power of two digits; what is not read)
  for (const [t, came] of [['3 L/h + 2 kg', '833.3 mm³/s'], ['2 kg + 3 L/h', '833.3 mm³/s'], ['3 L/h + x', '833.3 mm³/s'], ['x + 3 L/h', '833.3 mm³/s'], ['3 L/h + 2!', '833.3 mm³/s'], ['3 L/h × 2!', '1.6 mm³/s'], ['10% + 5%', '15%'], ['5 USD/mol', '0.785 ¥/mmol'], ['x^2/h', '5 m²/s'], ['2 m^10/h', '5 m^10/s'], ['= =', '3 mm³/s'], ['3 L/h', '= =']] as const) assert.equal(u(t, came), '', t);
  // (bits and bytes: of a second only with a thousandth of one in the answer; of an hour as it is; the bits of an hour have no short name)
  for (const [t, came] of [['10 Mbps', '10 Mbps'], ['10 Mbps', '10000 kilobits/s'], ['30 mpg', '30 mpg'], ['10 Mbps/h', '2 kilobits/ms'], ['100 MB/h', '27.78 kB/s'], ['1 GB/100 s', '10 MB/s'], ['500 kcal/day', '5.79 cal/s'], ['2 kg/km', '2 g/m'], ['5 kg/L', '5000 kg/m³'], ['10 USD/h', '1568.8 ¥/h'], ['(10 USD)^2/h', '0.1 ¥²/s']] as const) assert.equal(u(t, came), '', t);
});
test('MO1 what a number with a sign after it measures: 5° an angle, 5′ and 5″ a length, 5! and 5% nothing that is known', () => {
  const m = (t: string): string | null => { const n = parse(t); assert.ok(n.k !== 'other' && n.k !== 'refused', t); return measureOf(n); };
  assert.deepEqual(['5°', '5′', '5″', '5!', '5%', '5 cm2', '3 m^2', 'km/h', '5 ft + 3 in', '5 ft + 3 kg', '5 m^10', '5'].map(m), ['A', 'L', 'L', null, null, 'L2', 'L2', 'L T-1', 'L', null, null, '']);
});
