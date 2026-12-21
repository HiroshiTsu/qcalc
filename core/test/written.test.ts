// Unit tests of writtenPowers and writtenNumber (core/src/numbers.ts, 2.2.1 stage 4, §4): one reading of a written number for the table copy
// (sheetNumber of 0400), the CSV's column of numbers (plainNumber of 0550) and the statistics (readCell). GOLDEN: what sheetNumber and
// plainNumber gave at cdf579c6 for 31 texts ([text, sheetNumber, plainNumber]); the core must give the same.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writtenPowers, writtenNumber, readCell } from '../src/numbers.ts';

const GOLDEN: [string, string, string][] = [["1.5 × 10⁵", "1.5E+5", "1.5E+5"], ["1.0 × 10^−3", "1.0E-3", "1.0E-3"], ["2.5 × 10^-3", "2.5E-3", "2.5E-3"], ["2.5 × 10 ^ 3", "2.5E+3", "2.5E+3"], ["4.2E7", "4.2E+7", "4.2E+7"], ["4.2E-7", "4.2E-7", "4.2E-7"], ["4.2E+7", "4.2E+7", "4.2E+7"], ["4.2E−7", "4.2E-7", "4.2E-7"], ["1.50E+8", "1.50E+8", "1.50E+8"], ["0x10", "0x10", ""], ["0b101", "0b101", ""], ["−5", "-5", "-5"], ["-5", "-5", "-5"], ["5", "5", "5"], ["1.5 × 100 m", "1.5 × 100 m", ""], ["12 kg", "12 kg", ""], ["1.5 × 10⁻³", "1.5E-3", "1.5E-3"], ["3 × 10⁺²", "3E+2", "3E+2"], ["¥1,782", "¥1,782", ""], ["1/7 ≈ 0.142857142857", "1/7 ≈ 0.142857142857", "0.142857142857"], ["x = 2", "x = 2", "2"], ["1 234", "1 234", ""], ["1 234.5", "1 234.5", "1234.5"], ["2.5 × 10³ m", "2.5E+3 m", ""], ["−1.2E−20", "-1.2E-20", "-1.2E-20"], ["abc", "abc", ""], ["", "", ""], ["1.2.3", "1.2.3", ""], ["7 × 10^2 + 1", "7E+2 + 1", ""], ["(1.5 × 10⁵)", "(1.5E+5)", ""], ["9999999999999999999999999999999999999999", "9999999999999999999999999999999999999999", "9999999999999999999999999999999999999999"]];

test('writtenPowers is sheetNumber and writtenNumber plainNumber as they were (31 texts, cdf579c6)', () => {
  for (const [t, sheet, plain] of GOLDEN) {
    assert.equal(writtenPowers(t), sheet, 'sheet ' + t);
    assert.equal(writtenNumber(t.split(/ [≈=] /).pop() as string) || '', plain, 'plain ' + t);
  }
});

// (§4: the statistics read a written number as the table copy and the CSV do; another base is no number for any of them)
test('the statistics read the same numbers: × 10ⁿ, E±n, − ; 0x10 none', () => {
  const DOT = { dec: '.', group: ',' }, COMMA = { dec: ',', group: '.' };
  for (const [t, want] of [['1.5 × 10⁵', '1.5E+5'], ['1.0 × 10^−3', '1.0E-3'], ['4.2E7', '4.2E+7'], ['−1.2E−20', '-1.2E-20'], ['3 × 10⁺²', '3E+2']] as [string, string][]) {
    assert.equal(readCell(t, DOT), want, t);
    assert.equal(writtenNumber(t), want, t);
  }
  assert.equal(readCell('1,5 × 10⁵', COMMA), '1.5E+5');
  for (const t of ['0x10', '0b101', '1.5 × 100 m', '12 kg']) { assert.equal(readCell(t, DOT), null, t); assert.equal(writtenNumber(t), null, t); }
});
