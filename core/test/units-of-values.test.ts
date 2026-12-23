// Unit tests of unitsOfValues (core/src/vars.ts, NG-549): the places of the units in the values that where gives, and of a name of the user's with a digit in a word (NG-831).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { angleAsT, asX, put, uses, unitsOfValues } from '../src/vars.ts';
import { useDefined } from '../src/symbols.ts';

// the text with « before each unit found
const seen = (s: string, names: string): string => { const at = unitsOfValues(s, names.split('')); return Array.from(s).map((c, i) => (at.has(i) ? '«' : '') + c).join(''); };
const all = (l: readonly (readonly [string, string, string])[]): void => { for (const [s, names, want] of l) assert.equal(seen(s, names), want, s); };

test('UV01 a unit right after a number of a value, in each of the values', () => all([
  ['m v where m = 2 kg and v = 3 m/s', 'mv', 'm v where m = 2 «kg and v = 3 «m/«s'],
  ['m v where m = 2 kg, v = 3 m/s', 'mv', 'm v where m = 2 «kg, v = 3 «m/«s'],
  ['m where m = 2 m', 'm', 'm where m = 2 «m'],
  ['m where \\m = 2 m', 'm', 'm where \\m = 2 «m'],
  ['5 m + m where m = 3', 'm', '5 m + m where m = 3'],
  ['5 m', 'm', '5 m'], ['5 m and m = 2 m', 'm', '5 m and m = 2 m'], ['m = 4 m, m where m = 2 m', 'm', 'm = 4 m, m where m = 2 «m'],
  ['nowhere m = 2 m', 'm', 'nowhere m = 2 m'],
  ['a where a = 2 cm and b = 3 mm and c = 4 km', 'abcm', 'a where a = 2 «cm and b = 3 «mm and c = 4 «km'],
  ['a where a = 2 m == 3 m', 'am', 'a where a = 2 «m == 3 «m']
]));
test('UV02 the numbers and what goes on after the unit', () => all([
  ['g where g = 9.8 m/s^2 and s = 1', 'gs', 'g where g = 9.8 «m/«s^2 and s = 1'], ['g where g = 9.8 m/s² and s = 1', 'gs', 'g where g = 9.8 «m/«s² and s = 1'],
  ['g where g = 9.8 m·s^-2', 'gsm', 'g where g = 9.8 «m·«s^-2'], ['g where g = 9.8 m s^(-2)', 'gsm', 'g where g = 9.8 «m «s^(-2)'], ['g where g = 9.8 m^2/s', 'gsm', 'g where g = 9.8 «m^2/«s'],
  ['q where q = 1.6E-19 C', 'qC', 'q where q = 1.6E-19 «C'], ['q where q = ½ m', 'qm', 'q where q = ½ «m'], ['q where q = 10³ m', 'qm', 'q where q = 10³ «m'],
  ['F where F = 2 kg × a and a = 3', 'Fa', 'F where F = 2 «kg × a and a = 3'], ['q where q = 2 m k s', 'qmks', 'q where q = 2 «m k s'],
  ['q where q = 2 x and x = 3', 'qx', 'q where q = 2 x and x = 3'], ['q where q = 2 y m', 'qym', 'q where q = 2 y m'], ['q where q = 2 k and k = 3', 'qk', 'q where q = 2 k and k = 3'],
  ['q where q = 2 m + 3 s and s = 1', 'qms', 'q where q = 2 «m + 3 «s and s = 1'], ['q where q = x2 m', 'qm', 'q where q = x2 m'], ['q where q = 2 qq', 'q', 'q where q = 2 qq']
]));
test('UV03 nothing between the number and the letters: their product, but beside a unit that is not given, in its own value, or of a letter that has a unit', () => all([
  ['q where q = 2a and a = 3', 'qa', 'q where q = 2a and a = 3'], ['q where q = 2m and m = 3', 'qm', 'q where q = 2m and m = 3'], ['q where q = 2m/s and m = 3 and s = 4', 'qms', 'q where q = 2m/s and m = 3 and s = 4'],
  ['q where q = 2m/s and m = 3', 'qm', 'q where q = 2«m/«s and m = 3'], ['V where V = 12V', 'V', 'V where V = 12«V'], ['m where m = 5cm and c = 3', 'mc', 'm where m = 5«cm and c = 3'],
  ['h where h = 3m and m = 2 kg', 'hm', 'h where h = 3«m and m = 2 «kg'], ['h where h = 3a and a = 2 kg', 'ha', 'h where h = 3a and a = 2 «kg'], ['h where h = 3m/t and m = 2 kg and t = 1', 'hmt', 'h where h = 3m/t and m = 2 «kg and t = 1'],
  ['h where h = 3cm and m = 2 kg and c = 1', 'hmc', 'h where h = 3«cm and m = 2 «kg and c = 1'], ['h where h = 3m and v = 2 kg and m = 1', 'hmv', 'h where h = 3m and v = 2 «kg and m = 1'],
  ['h where h = 3m/s and s = 2 kg and m = 1', 'hms', 'h where h = 3«m/«s and s = 2 «kg and m = 1'],
  ['m1 where m1 = 3m and m = 2', 'm', 'm1 where m1 = 3m and m = 2']
]));
test('UV04 a and b with a space stay letters (are and barn are hardly written), other letters are units', () => all([
  ['q where q = 2 a and a = 3', 'qa', 'q where q = 2 a and a = 3'], ['q where q = 2 b and b = 3', 'qb', 'q where q = 2 b and b = 3'], ['q where q = 2 m and m = 3', 'qm', 'q where q = 2 «m and m = 3'], ['q where q = 5 h and h = 3', 'qh', 'q where q = 5 «h and h = 3'],
  ['q where q = 2 a', 'q', 'q where q = 2 «a'], ['q where q = 2 cm/a and a = 3 and c = 1 and m = 1', 'qacm', 'q where q = 2 «cm/«a and a = 3 and c = 1 and m = 1']
]));
test('UV05 a name of the user\'s is no unit', () => {
  useDefined(() => ['s', 'cm']);
  all([['q where q = 2 m/s and m = 3', 'qm', 'q where q = 2 «m/s and m = 3'], ['q where q = 2 cm', 'q', 'q where q = 2 cm'], ['q where q = 2 s', 'q', 'q where q = 2 s']]);
  useDefined(null);
});
test('UV06 the variable after a name of the user\'s with a digit in the same word (NG-831)', () => {
  useDefined(() => ['x1', 'rate2', 'a12', 'v₀', 'ab', 'b1c2']);
  for (const [s, v, want] of [['x1x', 'x', 'x1□'], ['rate2x', 'x', 'rate2□'], ['a12x', 'x', 'a12□'], ['v₀t', 't', 'v₀□'], ['x1xx', 'x', 'x1□□'], ['x1tln(t)', 't', 'x1□ln(□)'], ['x1', 'x', 'x1'], ['rate2', 't', 'rate2'], ['b1c2t', 't', 'b1c2□'], ['a1x', 'x', 'a1x'], ['a12', 'a', 'a12'], ['x1kg', 'g', 'x1kg'], ['abx', 'x', 'ab□']] as const) assert.equal(put(s, v, '□'), want, s);
  assert.equal(uses('2x1', 'x'), false);
  useDefined(null);
});
test('UV07 θ of a polar line as the unknown t, with its space before a letter, a digit or a bracket (NG-241)', () => {
  for (const [s, want] of [['sin 2θ', 'sin 2\\t'], ['1/2θ', '1/2\\t'], ['sinθcosθ', 'sin\\t cos\\t'], ['θ(1+θ)', '\\t (1+\\t)'], ['theta2', '\\t 2'], ['\\θ + 1', '\\t + 1'], ['x', 'x']] as const) assert.equal(angleAsT(s), want, s);
  for (const [s, want] of [['a\\t', 'a\\x'], ['\\t+1', 'x+1'], ['2t', '2x']] as const) assert.equal(asX(s, 't'), want, s);
});
