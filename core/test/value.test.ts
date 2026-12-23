// core/src/value.ts (refactor/kept-values-221): what a line of the history gives the next calculation. The functions are those of page/app/0120 of
// 2.2.0 and 2.2.1, moved: the texts are the same, only the types were added.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstPart, wrapValue, legacyInsertText, approxDecimal, wideDec, insertText, halfUlp, applyUnc, decParts, sigDigits, roundSig, decAgree, decNoEndZeros } from '../src/value.ts';

test('VA1 half a unit of the last digit', () => {
  for (const [a, b] of [['0.78343051', '5E-9'], ['12', '5E-1'], ['1.25E7', '5E4'], ['−1.5E−3', '5E-5'], ['0', '0'], ['0.000', '0'], ['0E5', '0'], ['3/7', ''], ['1.13000000000000', '5E-15'], ['1E+4', '5E3']] as const) assert.equal(halfUlp(a), b, a);
});
test('VA2 the approximate decimals of an expression with their width', () => {
  assert.equal(applyUnc('1.414 + 1', ['1.414']), '(1.414±5E-4) + 1');
  assert.equal(applyUnc('−2.5 × x', ['−2.5']), '−(2.5±5E-2) × x');
  assert.equal(applyUnc('1.13 + 11.13 + 1.131 + x1.13 + 1.13E5', ['1.13000000000000']), '(1.13±5E-15) + 11.13 + 1.131 + x1.13 + 1.13E5');
  assert.equal(applyUnc('1.23E+4 × 2', ['1.23E+4']), '(1.23E+4±5E1) × 2');
  assert.equal(applyUnc('(1.13±5E-3) + 1.13 ± 2', ['1.13']), '(1.13±5E-3) + 1.13 ± 2'); // (has one already)
  assert.equal(applyUnc('1.5 + 1.50', ['1.50']), '(1.5±5E-3) + (1.5±5E-3)');
  for (const u of [undefined, [], ['x'], [null], 'abc']) assert.equal(applyUnc('1.5', u), '1.5');
});
test('VA3 one term', () => {
  for (const t of ['5', '−1.5E−3', 'x_1', 'π', '[1 2; 3 4]', '"a b"', 'sqrt(2)', 'ln(sin(1 rad))', '1E30']) assert.equal(wrapValue(t), t);
  for (const t of ['3/7', 'sin(1) + cos(1)', '2 m', 'f(1)(2)', '1.5E+3']) assert.equal(wrapValue(t), '(' + t + ')');
  assert.equal(firstPart('π² − 4 ≈ 5.87'), 'π² − 4'); assert.equal(firstPart('1/2 = 0.5'), '1/2'); assert.equal(firstPart(''), '');
});
test('VA4 what a line gives', () => {
  assert.equal(insertText({ input: '7/3', result: '2 + 1/3 ≈ 2.33' }), '(7/3)'); assert.equal(insertText({ input: "2'k' + 1", result: '' }), '(2\\k + 1)');
  assert.equal(insertText({ input: '1.13000000000000', approx: true, result: '1.13' }), '1.13'); assert.equal(insertText({ input: '1.130', approx: false, result: '1.13' }), '1.130');
  for (const no of [{ big: true }, { cut: true }, { tool: 'x' }]) assert.equal(insertText({ input: '5', result: '5', ...no }), null);
  assert.equal(insertText({ input: 'ans + 1', result: 'ans + 1 ≈ 2.414' }), '2.414'); assert.equal(insertText({ input: 'ans', result: 'ans' }), null);
});
test('VA5 a line with its displayed text only', () => {
  for (const [h, w] of [[{ result: '0xFF 00' }, '0xFF00'], [{ result: '−1010 1010', base: 2 }, '(−0b10101010)'], [{ result: '17', base: 8 }, '(0o17)'], [{ result: 'XVI', base: -1 }, null], [{ result: 'FF.8', base: '16' }, '(0xFF.8)'],
    [{ result: 'x = 2', cmp: true }, '2'], [{ result: 'x = 2 or x = −2', cmp: true }, null], [{ result: 'true', cmp: true }, null], [{ result: '1/3 ≈ 0.333' }, '(1/3)'], [{ result: '1\u202f234.5', base: 10 }, '1234.5'], [{ result: '' }, null]] as const) assert.equal(legacyInsertText(h), w, JSON.stringify(h));
});
test('VA6 the decimal of an approximate value', () => {
  assert.equal(approxDecimal('0.78', true), '0.78'); assert.equal(approxDecimal('(-1\u202f234.5)', true), '−1234.5'); assert.equal(approxDecimal('0.78', false), '');
  for (const t of ['3/7', '√(2)', '1.13 m', '', null, undefined]) assert.equal(approxDecimal(t, true), '', String(t));
  assert.equal(wideDec({ input: '1.1300', approx: true }), '1.1300');
  for (const no of [{ approx: false }, { shownRound: true }, { big: true }, { cut: true }, { tool: 'x' }, { input: '' }, { input: 5 }]) assert.equal(wideDec({ input: '1.1300', approx: true, ...no }), '');
});
test('VA7 decimals as whole numbers', () => {
  assert.deepEqual(decParts('1.25E7'), { d: 125n, x: 5, e: '7' }); assert.deepEqual(decParts('−0.50'), { d: -50n, x: -2, e: undefined }); assert.equal(decParts('x'), null); assert.equal(decParts(null), null);
  for (const [t, n] of [['0.7834305107', 10], ['1.25E7', 3], ['120', 3], ['0.000', 1], ['x', 0], ['1.130', 4], ['−12', 2]] as const) assert.equal(sigDigits(t), n, t);
  for (const [t, k, w, u] of [['1.23456', 3, '1.23', '1E-2'], ['−1.235', 3, '−1.24', '1E-2'], ['123456', 2, '120000', '1E4'], ['9.99E5', 2, '10.0E5', '1E4'], ['0.00012345', 2, '0.00012', '1E-5'], ['1.5', 5, '1.5', '5E-2'], ['x', 2, 'x', '']] as const) assert.deepEqual(roundSig(t, k), { text: w, ulp: u }, t);
  assert.ok(decAgree('1.13', '1.1349')); assert.ok(decAgree('1.63186960841805', '1.631869608418051348')); assert.ok(!decAgree('1.13', '1.15')); assert.ok(!decAgree('2.63186960841800', '2.6318696084180513')); assert.ok(!decAgree('x', '1')); assert.ok(!decAgree('1E5000', '1'));
  for (const [t, w] of [['1.500', '1.5'], ['1.000E3', '1E3'], ['120', '120'], ['5.0', '5']] as const) assert.equal(decNoEndZeros(t), w);
});
