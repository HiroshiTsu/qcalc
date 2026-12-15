// Unit tests of core/src/shop.ts (node --test). The answers are those of 2.1.0 (the code moved as it was).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { price, split, splitExact, unitsText, moneyScale, moneyStepText } from '../src/shop.ts';

const JPY = { dec: 0 }, USD = { dec: 2 };

test('price: before tax, a discount then the tax (the chip of the tool)', () => {
  const r = price({ add: true, price: 1500, tax: 8, off: 10, off2: 0, mode: 'down' }, JPY);
  assert.ok(r && r.add);
  if (r && r.add) {
    assert.equal(r.total, 1458);
    assert.equal(r.after, 1350);
    assert.equal(r.tax, 108);
    assert.equal(r.saved, 162);
    assert.equal(r.totalExpr, 'floor(1500 × (1 − 10%) × (1 + 8%))');
  }
});

test('price: with tax to before tax (1100 at 10 % is 1000)', () => {
  const r = price({ add: false, price: 1100, tax: 10, off: 0, off2: 0, mode: 'down' }, JPY);
  assert.ok(r && !r.add);
  if (r && !r.add) { assert.equal(r.before, 1000); assert.equal(r.tax, 100); assert.equal(r.beforeExpr, 'floor(1100 / (1 + 10%))'); }
});

test('price: exact in cents (1,234.50 × 1.19 is 1,469.055: 1,469.06 to the nearest cent)', () => {
  const r = price({ add: true, price: 1234.5, tax: 19, off: 0, off2: 0, mode: 'near' }, USD);
  assert.ok(r && r.add);
  if (r && r.add) { assert.equal(r.total, 1469.06); assert.equal(r.totalExpr, 'round(1234.5 × (1 + 19%) × 100) / 100'); }
});

test('price: 1000000000001 with no discount and no tax keeps its last yen (A07)', () => {
  const r = price({ add: true, price: 1000000000001, tax: 0, off: 0, off2: 0, mode: 'down' }, JPY);
  assert.ok(r && r.add);
  if (r && r.add) assert.equal(r.total, 1000000000001);
});

test('split: rounded up and down to the step', () => {
  const s = split(10000, 3, 100);
  assert.deepEqual([s.up, s.down, s.over, s.short], [3400, 3300, 200, 100]);
  assert.equal(s.upExpr, 'ceil(10000 / 3 / 100) × 100');
});

test('splitExact: the shares that add up to the total (R6-14: told from the decimal as typed)', () => {
  assert.deepEqual(splitExact(10000, 3, '10000', JPY), { total: 10000n, share: 3333n, more: 1n, people: 3n });
  assert.equal(splitExact(5000.005, 3, '5000.005', USD), null);
  assert.deepEqual(splitExact(5000.01, 3, '5000.01', USD), { total: 500001n, share: 166667n, more: 0n, people: 3n });
  assert.equal(unitsText(166667n, USD), '1666.67');
  assert.equal(unitsText(3334n, JPY), '3334');
});

test('the steps of money', () => {
  assert.equal(moneyScale(USD), ' × 100) / 100');
  assert.equal(moneyScale(JPY), ')');
  assert.equal(moneyStepText(USD), '0.01');
  assert.equal(moneyStepText({ dec: 3 }), '0.001');
});
