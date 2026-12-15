// Unit tests of core/src/shop.ts (node --test). The amounts are decimals in the engine's form, worked out exactly
// (fix/pilot-price-split-reading, 12-15; until then JavaScript numbers: P2, P3 of handoff/quality/pilot-price-split.md). The boxes come in
// as readAmount reads them, and the rules of the amounts are kept by the core (QRF-06).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { price, split, splitExact, unitsText, moneyScale, moneyStepText, toMoney, toPeople, toRate, toStep, toAmountDec } from '../src/shop.ts';
import type { PriceAdded, PriceRemoved } from '../src/shop.ts';
import type { Amount } from '../src/numbers.ts';

const JPY = { dec: 0 }, USD = { dec: 2 };
const A = (t: string): Amount => (t === '' ? { kind: 'empty' } : /^-?\d+(\.\d+)?$/.test(t) ? { kind: 'num', dec: t } : { kind: 'bad', why: 'chars' });
type P = { add?: boolean; price: string; tax?: string; off?: string; off2?: string; mode?: 'down' | 'near' | 'up' };
const p = (o: P, money = JPY) => price({ add: o.add !== false, price: A(o.price), tax: A(o.tax || ''), off: A(o.off || ''), off2: A(o.off2 || ''), mode: o.mode || 'down' }, money);
const added = (o: P, money = JPY): PriceAdded => { const r = p(o, money); assert.ok('add' in r && r.add, JSON.stringify(r)); return r as PriceAdded; };
const removed = (o: P, money = JPY): PriceRemoved => { const r = p(o, money); assert.ok('add' in r && !r.add, JSON.stringify(r)); return r as PriceRemoved; };

test('price: before tax, a discount then the tax (the chip of the tool)', () => {
  assert.deepEqual(added({ price: '1500', tax: '8', off: '10' }), { add: true, total: '1458', after: '1350', tax: '108', saved: '162', totalExpr: 'floor(1500 × (1 − 10%) × (1 + 8%))', afterExpr: 'floor(1500 × (1 − 10%))' });
});

test('price: with tax to before tax (1100 at 10 % is 1000; 19.999 dollars at 10 %: 18.18 and 1.819 of tax)', () => {
  assert.deepEqual(removed({ add: false, price: '1100', tax: '10' }), { add: false, before: '1000', tax: '100', beforeExpr: 'floor(1100 / (1 + 10%))' });
  const r = removed({ add: false, price: '19.999', tax: '10', mode: 'near' }, USD);
  assert.equal(r.before, '18.18');
  assert.equal(r.tax, '1.819');
});

test('price: exact in cents (1,234.50 × 1.19 is 1,469.055: 1,469.06 to the nearest cent)', () => {
  const r = added({ price: '1234.5', tax: '19', mode: 'near' }, USD);
  assert.equal(r.total, '1469.06');
  assert.equal(r.totalExpr, 'round(1234.5 × (1 + 19%) × 100) / 100');
});

test('price: every digit of a long price (P2: 12345678901234567 was 12345678901234568 as a JavaScript number)', () => {
  const r = added({ price: '12345678901234567', tax: '10' });
  assert.equal(r.total, '13580246791358023');
  assert.equal(r.tax, '1234567890123456');
  assert.equal(r.totalExpr, 'floor(12345678901234567 × (1 + 10%))');
  assert.equal(added({ price: '1000000000001' }).total, '1000000000001');
});

test('QRF-06 the rules of the price, said in the order of the boxes', () => {
  assert.deepEqual(p({ price: '-1', tax: '10' }), { bad: 'price' });
  assert.deepEqual(p({ price: 'x', tax: 'x' }), { bad: 'price' });
  assert.deepEqual(p({ price: '100', tax: '100' }), { bad: 'tax' }); // (a tax below 100 %)
  assert.deepEqual(p({ price: '100', tax: '-0.5' }), { bad: 'tax' });
  assert.deepEqual(p({ price: '100', tax: '10', off: '100.0001' }), { bad: 'off' });
  assert.deepEqual(p({ price: '100', tax: '10', off: '100', off2: '-1' }), { bad: 'off2' });
  assert.deepEqual(p({ price: '100', tax: '10', off: 'x', off2: 'x' }), { bad: 'off' });
  assert.equal(added({ price: '100', tax: '99.9999', off: '100' }).total, '0');
  assert.equal(removed({ add: false, price: '100', tax: '10', off: '500' }).before, '90'); // (the discounts are not used with tax)
  assert.deepEqual(p({ price: '100' }, { dec: 5 }), { bad: 'money' });
  assert.deepEqual(p({ price: '100' }, { dec: 1.5 }), { bad: 'money' });
});

test('split: rounded up and down to the step, exactly', () => {
  assert.deepEqual(split(A('10000'), A('3'), '100'), { up: '3400', down: '3300', over: '200', short: '100', upExpr: 'ceil(10000 / 3 / 100) × 100', downExpr: 'floor(10000 / 3 / 100) × 100' });
  assert.deepEqual(split(A('100.01'), A('3'), '0.01'), { up: '33.34', down: '33.33', over: '0.01', short: '0.02', upExpr: 'ceil(100.01 / 3 / 0.01) × 0.01', downExpr: 'floor(100.01 / 3 / 0.01) × 0.01' });
  assert.deepEqual(split(A('0.3'), A('3'), '0.01'), { up: '0.1', down: '0.1', over: '0', short: '0', upExpr: 'ceil(0.3 / 3 / 0.01) × 0.01', downExpr: 'floor(0.3 / 3 / 0.01) × 0.01' });
});

test('split: every digit, and no margin (P3; I7: a share just above or below a whole number of steps)', () => {
  const s = split(A('1234567890123'), A('3'), '0.01');
  assert.ok(!('bad' in s));
  if (!('bad' in s)) { assert.equal(s.up, '411522630041'); assert.equal(s.over, '0'); assert.equal(s.upExpr, 'ceil(1234567890123 / 3 / 0.01) × 0.01'); }
  // 300.000000000015 for 3 at 0.01: 100.000000000005 each, rounded up 100.01 (with the margin of 1e-9 it was 100.00, short of the total)
  const a = split(A('300.000000000015'), A('3'), '0.01');
  if (!('bad' in a)) { assert.equal(a.up, '100.01'); assert.equal(a.down, '100'); }
  // 299.999999999985 for 3: 99.999999999995 each, rounded down 99.99 (with the margin it was 100.00, above the share)
  const b = split(A('299.999999999985'), A('3'), '0.01');
  if (!('bad' in b)) { assert.equal(b.down, '99.99'); assert.equal(b.up, '100'); }
});

test('QRF-06 the rules of the split', () => {
  assert.deepEqual(split(A('-1'), A('3'), '1'), { bad: 'total' });
  assert.deepEqual(split(A('x'), A('3'), '1'), { bad: 'total' });
  assert.deepEqual(split(A('100'), A('0'), '1'), { bad: 'n' });
  assert.deepEqual(split(A('100'), A('1.5'), '1'), { bad: 'n' });
  assert.deepEqual(split(A('100'), A('-3'), '1'), { bad: 'n' });
  assert.deepEqual(split(A('100'), A('3'), '0'), { bad: 'unit' });
  assert.deepEqual(split(A('100'), A('3'), '-0.01'), { bad: 'unit' });
});

test('splitExact: the shares that add up to the total (R6-14: told from the decimal as typed)', () => {
  assert.deepEqual(splitExact('10000', '3', JPY), { total: 10000n, share: 3333n, more: 1n, people: 3n });
  assert.equal(splitExact('5000.005', '3', USD), null);
  assert.deepEqual(splitExact('5000.01', '3', USD), { total: 500001n, share: 166667n, more: 0n, people: 3n });
  assert.equal(splitExact('100', '0', JPY), null);
  assert.equal(splitExact('100', '3', { dec: 7 }), null);
  assert.equal(unitsText(166667n, USD), '1666.67');
  assert.equal(unitsText(3334n, JPY), '3334');
  assert.equal(unitsText(-5n, USD), '-0.05');
});

test('QRF-06 the checks of each kind, and the money', () => {
  assert.equal(toMoney({ dec: 0 })?.dec, 0);
  for (const d of [-1, 5, 1.5, NaN]) assert.equal(toMoney({ dec: d }), null, String(d));
  assert.equal(toPeople('3'), 3n);
  assert.equal(toPeople('15000'), 15000n);
  for (const t of ['0', '-1', '1.5', 'x']) assert.equal(toPeople(t), null, t);
  assert.ok(toRate('99.9', true));
  assert.equal(toRate('100', true), null);
  assert.ok(toRate('100', false));
  assert.equal(toRate('-0.1', false), null);
  assert.ok(toStep('0.01'));
  assert.equal(toStep('0'), null);
  assert.ok(toAmountDec('0'));
  assert.equal(toAmountDec('-0.01'), null);
  assert.throws(() => moneyStepText({ dec: 9 }), RangeError);
});

test('the steps of money', () => {
  assert.equal(moneyScale(USD), ' × 100) / 100');
  assert.equal(moneyScale(JPY), ')');
  assert.equal(moneyStepText(USD), '0.01');
  assert.equal(moneyStepText({ dec: 3 }), '0.001');
});

test('mutants: the rounding up written ceil, a discount of 100 % and rates with decimals, the edges of the checks', () => {
  assert.equal(added({ price: '2980', off: '20', tax: '10', mode: 'up' }).totalExpr, 'ceil(2980 × (1 − 20%) × (1 + 10%))');
  assert.equal(added({ price: '2980', tax: '10', mode: 'near' }).totalExpr, 'round(2980 × (1 + 10%))');
  assert.equal(added({ price: '100', off: '10', off2: '100', tax: '10' }).total, '0');
  const r = added({ price: '1999', off: '12.5', tax: '8.25', mode: 'near' }, USD); // 1999 × 0.875 = 1749.125; × 1.0825 = 1893.4278… (by hand: 1749.125 × 1.0825)
  assert.equal(r.after, '1749.13');
  assert.equal(r.total, '1893.43');
  assert.equal(added({ price: '1000', tax: '10', off: '0.5' }).total, '1094');
  assert.ok(toMoney({ dec: 4 }));
  assert.equal(toPeople('1'), 1n);
  assert.equal(toPeople('3e2'), 300n);
});

test('mutants (2): the price with tax and a tax with decimals, the exact shares of whole cents written otherwise, 0 units', () => {
  const r = removed({ add: false, price: '19.99', tax: '8.25', mode: 'near' }, USD); // 19.99 / 1.0825 = 18.4665…: 18.47, tax 1.52 (Python fractions)
  assert.equal(r.before, '18.47');
  assert.equal(r.tax, '1.52');
  assert.deepEqual(splitExact('100', '3', USD), { total: 10000n, share: 3333n, more: 1n, people: 3n }); // (100 dollars: 10,000 cents)
  assert.deepEqual(splitExact('5000.010', '3', USD), { total: 500001n, share: 166667n, more: 0n, people: 3n });
  assert.equal(unitsText(0n, USD), '0.00');
  assert.equal(unitsText(0n, JPY), '0');
});

// ---- (ChatGPT's final review of 12-15, QRF-21) the answers of 200,000-digit inputs, worked out here with BigInt
import { parseDec, decEq } from '../src/numbers.ts';
test('QRF-21: 9 × 200,000 with 10 % of tax (200,001 digits) and the split of it, read back exactly', () => {
  const N9 = '9'.repeat(200000), num = (dec: string): Amount => ({ kind: 'num', dec }), none: Amount = { kind: 'empty' };
  const r = price({ add: true, price: num(N9), tax: num('10'), off: none, off2: none, mode: 'down' }, { dec: 0 }) as PriceAdded;
  const total = ((10n ** 200000n - 1n) * 110n / 100n).toString();
  assert.equal(r.total, total);
  assert.equal(r.total.length, 200001);
  assert.ok(parseDec(r.total) && decEq(r.total, total), 'read back');
  assert.equal(r.tax, (BigInt(total) - BigInt(N9)).toString());
  const s = split(num(total), num('7'), '1') as { up: string; down: string; over: string };
  const T = BigInt(total);
  assert.equal(s.up, ((T + 6n) / 7n).toString());
  assert.equal(s.down, (T / 7n).toString());
  assert.equal(s.over, ((T + 6n) / 7n * 7n - T).toString());
  assert.ok(decEq(s.up, s.up) && decEq(s.down, s.down));
});
