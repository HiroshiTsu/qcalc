// Unit tests of core/src/shop.ts (node --test). The amounts are decimals in the engine's form, worked out exactly
// (fix/pilot-price-split-reading, 12-15; until then JavaScript numbers: P2, P3 of handoff/quality/pilot-price-split.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { price, split, splitExact, unitsText, moneyScale, moneyStepText } from '../src/shop.ts';

const JPY = { dec: 0 }, USD = { dec: 2 };
const p = (o: { add?: boolean; price: string; tax?: string; off?: string; off2?: string; mode?: 'down' | 'near' | 'up' }, money = JPY) =>
  price({ add: o.add !== false, price: o.price, tax: o.tax || '0', off: o.off || '0', off2: o.off2 || '0', mode: o.mode || 'down' }, money);

test('price: before tax, a discount then the tax (the chip of the tool)', () => {
  const r = p({ price: '1500', tax: '8', off: '10' });
  assert.deepEqual(r, { add: true, total: '1458', after: '1350', tax: '108', saved: '162', totalExpr: 'floor(1500 × (1 − 10%) × (1 + 8%))', afterExpr: 'floor(1500 × (1 − 10%))' });
});

test('price: with tax to before tax (1100 at 10 % is 1000; 19.999 dollars at 10 %: 18.18 and 1.819 of tax)', () => {
  assert.deepEqual(p({ add: false, price: '1100', tax: '10' }), { add: false, before: '1000', tax: '100', beforeExpr: 'floor(1100 / (1 + 10%))' });
  const r = p({ add: false, price: '19.999', tax: '10', mode: 'near' }, USD);
  assert.ok(r && !r.add);
  if (r && !r.add) { assert.equal(r.before, '18.18'); assert.equal(r.tax, '1.819'); }
});

test('price: exact in cents (1,234.50 × 1.19 is 1,469.055: 1,469.06 to the nearest cent)', () => {
  const r = p({ price: '1234.5', tax: '19', mode: 'near' }, USD);
  assert.ok(r && r.add);
  if (r && r.add) { assert.equal(r.total, '1469.06'); assert.equal(r.totalExpr, 'round(1234.5 × (1 + 19%) × 100) / 100'); }
});

test('price: every digit of a long price (P2: 12345678901234567 was 12345678901234568 as a JavaScript number)', () => {
  const r = p({ price: '12345678901234567', tax: '10' });
  assert.ok(r && r.add);
  if (r && r.add) { assert.equal(r.total, '13580246791358023'); assert.equal(r.tax, '1234567890123456'); assert.equal(r.totalExpr, 'floor(12345678901234567 × (1 + 10%))'); }
  const a = p({ price: '1000000000001' });
  assert.ok(a && a.add);
  if (a && a.add) assert.equal(a.total, '1000000000001');
});

test('split: rounded up and down to the step, exactly', () => {
  assert.deepEqual(split('10000', '3', '100'), { up: '3400', down: '3300', over: '200', short: '100', upExpr: 'ceil(10000 / 3 / 100) × 100', downExpr: 'floor(10000 / 3 / 100) × 100' });
  assert.deepEqual(split('100.01', '3', '0.01'), { up: '33.34', down: '33.33', over: '0.01', short: '0.02', upExpr: 'ceil(100.01 / 3 / 0.01) × 0.01', downExpr: 'floor(100.01 / 3 / 0.01) × 0.01' });
  assert.deepEqual(split('0.3', '3', '0.01'), { up: '0.1', down: '0.1', over: '0', short: '0', upExpr: 'ceil(0.3 / 3 / 0.01) × 0.01', downExpr: 'floor(0.3 / 3 / 0.01) × 0.01' });
});

test('split: every digit (P3: the expression was cut to 12 significant digits, 1234567890123 written 1234567890120)', () => {
  const s = split('1234567890123', '3', '0.01');
  assert.ok(s);
  if (s) { assert.equal(s.up, '411522630041'); assert.equal(s.over, '0'); assert.equal(s.upExpr, 'ceil(1234567890123 / 3 / 0.01) × 0.01'); }
  assert.equal(split('100', '0', '1'), null);
  assert.equal(split('100', '1.5', '1'), null);
});

test('splitExact: the shares that add up to the total (R6-14: told from the decimal as typed)', () => {
  assert.deepEqual(splitExact('10000', '3', JPY), { total: 10000n, share: 3333n, more: 1n, people: 3n });
  assert.equal(splitExact('5000.005', '3', USD), null);
  assert.deepEqual(splitExact('5000.01', '3', USD), { total: 500001n, share: 166667n, more: 0n, people: 3n });
  assert.equal(unitsText(166667n, USD), '1666.67');
  assert.equal(unitsText(3334n, JPY), '3334');
});

test('the steps of money', () => {
  assert.equal(moneyScale(USD), ' × 100) / 100');
  assert.equal(moneyScale(JPY), ')');
  assert.equal(moneyStepText(USD), '0.01');
  assert.equal(moneyStepText({ dec: 3 }), '0.001');
});
