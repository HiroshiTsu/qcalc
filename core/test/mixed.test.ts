import { test } from 'node:test';
import assert from 'node:assert/strict';
import { follows } from '../src/mixed.ts';


test('MX-1 the parts of one value whose units are in words: 2 meters 50 centimeters was 1 m²', () => {
  for (const [a, b] of [['meter', 'cm'], ['meters', 'centimeters'], ['m', 'centimetres'], ['kilometers', 'm'], ['liter', 'ml'], ['litres', 'millilitres'], ['kilogram', 'grams'], ['kg', 'grams'], ['quart', 'cups'], ['seconds', 'milliseconds'], ['degrees', 'arcminutes']] as const) assert.ok(follows(a, b), a + ' ' + b);
  for (const [a, b] of [['cm', 'meters'], ['meters', 'liters'], ['meters', 'inches'], ['meter', 'metre'], ['grams', 'kg']] as const) assert.ok(!follows(a, b), a + ' ' + b);
});
