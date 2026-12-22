// core/src/box.ts (fix/random-walk-221, RW-10, RW-13): what a box of a tool may give the engine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unread, numbersOnly, unitWords } from '../src/box.ts';

test('BX1 no whole value: nothing goes to the engine', () => {
  for (const t of ['(', '((', '--', '+', '5 +', '5 ×', '2^', '1..2', '1.2.3', '3 × / 2', '()', '2(', '× 3', '/2', '1,2,', '1,,2', '(5+)', '2 * (', 'x =', '1 .. 2']) assert.equal(unread(t), true, t);
});
test('BX2 a value stays as it was', () => {
  for (const t of ['', ' ', '5', '-5', '−5', '2*-3', '3 × −2', '--5', '5!', '50%', '3 m/s', '27 °C', 'sqrt(2)', '√2', '2(3+4)', '(2+3', '1/3', '[1,2]', 'pi', 'π', '#3', '−(2)', '2^-1', '5°', 'rand()', '2 rand() + 1', '1e-5', 'a-b',
    '1,234.5', '1,234,567.5', '12:30', 'x^2', '2**3', '1.5', '.5', '5.', '5. + 1.', '1.5 + 2.5', '１２']) assert.equal(unread(t), false, t);
});
test('BX3 numbers alone, without a unit', () => {
  for (const t of ['5', '1/3', '√2', 'sqrt(2)', '2 * π', '-3', '2 pi', '(2+3)^2', '2e3', '1.5E-30', 'sin(1)']) assert.equal(numbersOnly(t), true, t);
  for (const t of ['', 'm', '2 m', '2 m/s^2', '27 °C', '#3', 'x', '2e', '2e3 cm', '5\'']) assert.equal(numbersOnly(t), false, t);
});
test('BX5 the unit of a size (RW-16)', () => {
  for (const [t, w] of [['2e3', []], ['1.5E-30', []], ['1e+5', []], ['5.e2', []], ['2e3 cm', ['cm']], ['5 cm + 2 in', ['cm', 'in']], ['sqrt(2) m', ['m']], ['2π', []], ['2 pi', []], ['3 e', ['e']], ['5 em', ['em']]] as [string, string[]][]) assert.deepEqual(unitWords(t), w, t);
});
test('BX4 a long number is looked at at once', () => {
  const n = '1'.repeat(200000), t0 = Date.now();
  assert.equal(unread(n + '.5'), false); assert.equal(unread('(' + n + '+'), true); assert.equal(numbersOnly(n), true);
  assert.ok(Date.now() - t0 < 1000);
});
