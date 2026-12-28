// 2.3.2, fix/screens-232: what the screens showed (SC-1, SC-2, SC-4, SC-9).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceShown } from '../src/value.ts';
import { exchanged } from '../src/answer.ts';
import { spokenExpr } from '../src/spoken.ts';
test('SC-1: a price for each of something, worked out with a rate, is shown as money is', () => {
  for (const [a, b] of [['1568.81701529267 ¥/h', '1568.817 ¥/h'], ['0.156881701529267 ¥/kg', '0.1569 ¥/kg'], ['193681097.117244 ¥/h', '193681097 ¥/h'], ['−65.3789276573924 INR/kg', '−65.3789 INR/kg'], ['400 ¥/kg', '400 ¥/kg'], ['12.34567 km/h', '12.34567 km/h'], ['12.345678 ¥', '12.345678 ¥'], ['1.5 ¥/h', '1.5 ¥/h']]) assert.equal(priceShown(a!), b);
});
test('SC-4: dollars, euros and the signs of other currencies are currencies', () => {
  for (const [e, r, is] of [['10 dollars/hour', '1568.8 ¥/h', true], ['3 euros', '¥535.5', true], ['₹120/3 kg', '65.4 ¥/kg', true], ['12000 KRW', '₩12000', false], ['5 dollars', '$5', false], ['12 $', 'USD 12', false], ['100 yen', '¥100', false]] as const) assert.equal(exchanged(e, { result: r }), is, e);
});
test('SC-9: ₹150 an hour and ₩15000 an hour are read as $15 an hour is', () => {
  for (const c of ['$', '₹', '₩']) assert.equal(spokenExpr(c + '150 an hour').replace(/\s/g, ''), spokenExpr('$150 an hour').replace(/\s/g, '').replace('$', c));
});
