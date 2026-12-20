// Unit tests of the core with numbers of 200,000 digits and more (ChatGPT's final review of 12-15, QRF-21, QRF-23): run by npm test and
// the CI, not by the mutation test for each mutant (they take a second; the edges of the limits are tested quickly in numbers.test.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDec as parseDec5, decEq as decEq5, decOf as decOf5, exactDec as exactDec5, dec, LIMITS } from '../src/numbers.ts';
import { price, split } from '../src/shop.ts';
import type { PriceAdded } from '../src/shop.ts';
import type { Amount } from '../src/numbers.ts';
const B = (t: string): bigint => BigInt(t);

test('QRF-21: an answer of more than 200,000 digits made from 200,000-digit inputs is read back and compared', () => {
  // 9 × 200,000 with 10 % of tax, floored: 200,001 digits (worked out here: (10^200000 − 1) × 11 / 10)
  const N9 = '9'.repeat(200000), want = ((10n ** 200000n - 1n) * 11n / 10n).toString();
  assert.equal(want.length, 200001);
  const d = parseDec5(want);
  assert.ok(d, 'parseDec of 200,001 digits');
  assert.equal(d.m, B(want));
  assert.ok(decEq5(want, want), 'decEq(x, x)');
  assert.ok(decEq5(want, want + '.000'), 'decEq with zeros');
  assert.ok(!decEq5(want, want.slice(0, -1) + (want.endsWith('8') ? '7' : '8')), 'decEq of another number (the last digit changed)');
  assert.ok(decOf5(want) && exactDec5(want), 'decOf and exactDec');
  assert.ok(N9.length === LIMITS.input);
  // a product of two inputs of 200,000 digits (400,000 digits) is read back too
  const sq = (B(N9) * B(N9)).toString();
  assert.ok(decEq5(sq, sq), 'decEq of 400,000 digits');
});

test('QRF-23: the zeros in front and at the end are not significant digits; dec refuses more than LIMITS.digits', () => {
  const many = '7'.repeat(LIMITS.digits);
  assert.ok(parseDec5('000' + many + '000'));
  assert.throws(() => dec(B(many + '7'), 0), RangeError);
  assert.ok(dec(B(many), 0));
});

// ---- (ChatGPT's final review of 12-15, QRF-21) the answers of 200,000-digit inputs, worked out here with BigInt
test('QRF-21: 9 × 200,000 with 10 % of tax (200,001 digits) and the split of it, read back exactly', () => {
  const N9 = '9'.repeat(200000), num = (dec: string): Amount => ({ kind: 'num', dec }), none: Amount = { kind: 'empty' };
  const r = price({ add: true, price: num(N9), tax: num('10'), off: none, off2: none, mode: 'down' }, { dec: 0 }) as PriceAdded;
  const total = ((10n ** 200000n - 1n) * 110n / 100n).toString();
  assert.equal(r.total, total);
  assert.equal(r.total.length, 200001);
  assert.ok(parseDec5(r.total) && decEq5(r.total, total), 'read back');
  assert.equal(r.tax, (BigInt(total) - BigInt(N9)).toString());
  const s = split(num(total), num('7'), '1') as { up: string; down: string; over: string };
  const T = BigInt(total);
  assert.equal(s.up, ((T + 6n) / 7n).toString());
  assert.equal(s.down, (T / 7n).toString());
  assert.equal(s.over, ((T + 6n) / 7n * 7n - T).toString());
  assert.ok(decEq5(s.up, s.up) && decEq5(s.down, s.down));
});
