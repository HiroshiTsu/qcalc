// (2.3.2, RU-1) The unit of an answer that is so much for each of something: the one that was typed, where the engine's own choice is one that nobody uses.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rateUnit } from '../src/measures.ts';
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
