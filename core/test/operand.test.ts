// Unit tests of the Operand of core/src/result.ts (2.2.1 stage 4, K1): what a line gives the next calculation, by its kind.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exactOperand, approxOperand, noOperand, operandText, operandDecimal } from '../src/result.ts';

test('exactOperand: a decimal is a decimal, every digit; any other exact form is given to the engine as it is', () => {
  assert.deepEqual(exactOperand('1649'), { kind: 'decimal', text: '1649' });
  assert.deepEqual(exactOperand('−0.5'), { kind: 'decimal', text: '−0.5' });
  assert.deepEqual(exactOperand('9007199254740993'), { kind: 'decimal', text: '9007199254740993' });
  assert.deepEqual(exactOperand('1/7'), { kind: 'exactExpr', engineText: '1/7' });
  assert.deepEqual(exactOperand('12 kg'), { kind: 'exactExpr', engineText: '12 kg' });
  assert.deepEqual(exactOperand(''), { kind: 'unavailable', reason: 'text' });
});
test('operandText and operandDecimal: none is null, never 0 or a text shown', () => {
  assert.equal(operandText(approxOperand('0.78343051', '5E-9', 8)), '0.78343051±5E-9');
  assert.equal(operandDecimal(approxOperand('−1.5', '5E-2', 2)), '-1.5');
  assert.equal(operandDecimal(exactOperand('1/7')), null);
  assert.equal(operandText(noOperand('cut')), null);
  assert.equal(operandDecimal(noOperand('text')), null);
  assert.throws(() => approxOperand('≈ 1.5', '5E-2', 2), RangeError);
  assert.throws(() => approxOperand('1.5', '± 5E-2', 2), /approxOperand: two decimals, not \["1.5","± 5E-2"\]/);
});
