// node --test spike/qnum-ts/qnum.test.ts  (Node runs the TypeScript as it is: type stripping)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readNumber, format, toEngine, add, equals, compare, isMultipleOf, type NumberFormat, type QNumber } from './qnum.ts';

const DOT: NumberFormat = { dec: '.', group: ',' }, COMMA: NumberFormat = { dec: ',', group: '.' }, SPACE: NumberFormat = { dec: ',', group: ' ' };
const num = (t: string, nf: NumberFormat = DOT): QNumber => { const r = readNumber(t, nf); assert.equal(r.kind, 'num', t); return (r as { value: QNumber }).value; };

test('three answers: empty, number, not a number (R6-12)', () => {
  assert.equal(readNumber('', DOT).kind, 'empty');
  assert.equal(readNumber('  ', DOT).kind, 'empty');
  assert.equal(readNumber('1.2.3', DOT).kind, 'bad');
  assert.equal(readNumber('1,2,3', COMMA).kind, 'bad');
});
test('never joins two numbers (R6-15, H09)', () => {
  for (const t of ['2 3', '2個3個', '1 2']) assert.equal(readNumber(t, DOT).kind, 'bad', t);
  assert.equal(toEngine(num('1 234 567,5', SPACE)), '1234567.5');
});
test('the decimal comma in every column (R6-02, R6-01, A03)', () => {
  assert.equal(toEngine(num('1,5', COMMA)), '1.5');
  assert.equal(toEngine(num('1.234', COMMA)), '1234');
  assert.equal(toEngine(num('1.234', DOT)), '1.234');
  assert.equal(readNumber('1.5', COMMA).kind, 'bad'); // 1.5 in the comma format is not 15
});
test('every digit typed is kept (R6-07, A07)', () => {
  assert.equal(toEngine(num('1000000000001')), '1000000000001');
  assert.equal(toEngine(add(num('1000000000001'), num('-1000000000000'))), '1');
  assert.equal(toEngine(add(num('0.1'), num('0.2'))), '0.3');
});
test('exponents, full-width digits, the minus sign U+2212', () => {
  assert.equal(toEngine(num('1e-3')), '0.001');
  assert.equal(toEngine(num('１２．５')), '12.5');
  assert.equal(toEngine(num('−3')), '-3');
  assert.equal(toEngine(num('1e90')), '1e90');
});
test('whole steps of money without Number (R6-14)', () => {
  assert.equal(isMultipleOf(num('5000.005'), num('0.01')), false);
  assert.equal(isMultipleOf(num('5000.01'), num('0.01')), true);
});
// property: format then read gives the same number, in three formats (a self-made generator, no library)
test('property: format → read is the identity (3 formats × 3000 numbers)', () => {
  let seed = 12345; const rnd = (n: number) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  for (const nf of [DOT, COMMA, SPACE]) for (let i = 0; i < 3000; i++) {
    const digits = String(rnd(10 ** (1 + rnd(9)))) + String(rnd(10 ** 6)).padStart(rnd(2) ? 6 : 0, '0');
    const t = (rnd(2) ? '-' : '') + digits.slice(0, Math.max(1, digits.length - rnd(8))) + (rnd(2) ? '.' + digits.slice(-1 - rnd(5)) : '');
    const q = num(t, DOT), back = num(format(q, nf).replace('−', '-'), nf);
    assert.ok(equals(q, back), t + ' / ' + format(q, nf));
  }
});
test('property: compare agrees with Number for small values', () => {
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed % 2000001 - 1000000) / 1000; };
  for (let i = 0; i < 2000; i++) { const a = rnd(), b = rnd(); assert.equal(compare(num(String(a)), num(String(b))), Math.sign(a - b)); }
});
