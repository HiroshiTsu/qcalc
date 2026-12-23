// core/src/forms.ts (fix/reading-calc-221, C1 to C6): the forms that libqalculate reads as no textbook does. The engine is not run here:
// tests/reading/reading-cross.cjs and tests/ui/test-readingcalc221.js ask it.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { unclearInverse } from '../src/forms.ts';
import { operandAt } from '../src/symbols.ts';
test('RF8 the operand of log₂ and ∜ may be a function without brackets, and log₂² a power', () => {
  assert.deepEqual(operandAt('ln 5 x', 0), [0, 4]);
});
test('RF17 the inverse of ln and the others is asked', () => {
  const two = (t: string, a: string, r: string, i: string): void => assert.deepEqual(unclearInverse(t), { typed: a, reciprocal: r, inverse: i }, t);
  two('ln^-1(x)', 'ln^-1', '1/ln(x)', 'e^x'); two('2+ln⁻¹ x', 'ln⁻¹', '1/ln(x)', 'e^x'); two('2 ln^( − 1 )(5)', 'ln^(−1)', '1/ln(x)', 'e^x'); two('log₂⁻¹(8)', 'log₂⁻¹', '1/log₂(x)', '2^x');
  two('√⁻¹4', '√⁻¹', '1/√(x)', 'x^2'); two('arcsin^-1(x)', 'arcsin^-1', '1/arcsin(x)', ''); two('sin⁻¹(ln⁻¹(2))', 'ln⁻¹', '1/ln(x)', 'e^x'); two('log10^-1(2)', 'log10^-1', '1/log10(x)', '10^x');
  for (const t of ['', 'sin^-1(x)', 'sinh⁻¹ x', 'coth^-1 x', 'sech⁻¹(2)', 'ln(x)^-1', 'ln^-12 x', 'ln⁻¹² x', 'ln^-1.5 x', 'ln^-1', 'ln^-1 + 2', 'axln^-1(2)', '\\ln^-1(2)', 'ln^2 x']) assert.equal(unclearInverse(t), null, t);
});
test('RF15 the power of the other functions, with their brackets, and arcsinh', () => {
  assert.deepEqual(unclearInverse('2 gamma^-1(5)'), { typed: 'gamma^-1', reciprocal: '1/gamma(x)', inverse: '' }); assert.equal(unclearInverse('km⁻¹(3)'), null); assert.equal(unclearInverse('gamma⁻¹'), null);
});

// BG-1 (fix/glued-power-221): a function right after x, e, i or π, a factor for the engine (xln(5) is x · ln(5)), is read as one after a number or a
// space: xln²(5) was sent as typed, and worked out as x · ln(2 · 5)
test('RF12 a function right after a letter that is a factor', () => {
  assert.equal((unclearInverse('xln^-1(5)') || { typed: '' }).typed, 'ln^-1');
});
