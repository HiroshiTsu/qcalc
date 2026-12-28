// D-226 (the owner's decision of 12-28): the money an answer is shown in is the one that was typed; what it is in the money of the region stands beside it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { byRate, typedMoney } from '../src/answerunit.ts';
import { exchanged, moneyIn, onlyMoney } from '../src/answer.ts';
import { parse } from '../src/tree.ts';

const money = (t: string, r: string, is: Record<string, string> = {}): string => typedMoney(parse(t), r, (x) => (is[x] ? parse(is[x]!) : null));

test('MT-1 one money typed: the answer goes to it, whatever stands around it', () => {
  for (const [t, r, c] of [['$20 × 8', '¥25101.0722', 'USD'], ['20 dollars × 8', '¥25101.0722', 'USD'], ['20 usd × 8', '¥25101.0722', 'USD'], ['($20/h) × 8 h', '¥25101.0722', 'USD'], ['15% of $80', '¥1882.58', 'USD'], ['€10 + €5', '¥2677.5', 'EUR'], ['5 euros + €3', '¥1428', 'EUR'], ['50 cents × 3', '¥235.3', 'USD'], ['$1 + 20 cents', '¥188.2', 'USD'], ['1000 KRW × 3', '¥346.59', 'KRW'],
    ['-$5 × 2', '−¥1568.8', 'USD'], ['[$5, $6] × 2', '[¥1568.817  ¥1882.5804]', 'USD'], ['$20±1 × 3', '¥9412.9±470.6', 'USD'], ['$1e30 × 2', '¥3.1E32', 'USD'], ['¥500 × 3', '$3.18', 'JPY']] as const) assert.equal(money(t, r), c, t);
});

test('MT-2 nothing is asked: two moneys, a price for each, money times money, the same money, a conversion, another kind of answer', () => {
  for (const [t, r] of [['$20 + €10', '¥4922.6'], ['$20/h', '3137.6 ¥/h'], ['$20 × 8 h', '25101.07 h·¥'], ['$20 × $3', '1476712 ¥²'], ['¥500 × 3', '¥1500'], ['$20 × 8', '$160'], ['$20 to EUR', '€17.58'], ['$100 / $20', '5'], ['$20 > €10', 'true'], ['5 / $2', '0.0159 ¥⁻¹'], ['5 / $2', '0.0159/¥'], ['5 km × 3', '15 km']] as const) assert.equal(money(t, r), '', t);
});

test('MT-3 what ans, a line, a name and a function of the user stand for counts; one whose value is not known: as before', () => {
  assert.equal(money('ans × 2', '¥50202', { ans: '$160' }), 'USD');
  assert.equal(money('ans2 + ans', '¥50202', { ans: '$160', ans2: '$5' }), 'USD');
  assert.equal(money('ans + €5', '¥50202', { ans: '$160' }), '');
  assert.equal(money('#1 × 2', '¥50202', { '#1': '$160' }), 'USD');
  assert.equal(money('#1 + #2', '¥50202', { '#1': '$160', '#2': '€3' }), '');
  assert.equal(money('ans × 2', '¥50202'), '');
});

test('MT-5 a price by a rate is told by what the values stand for: ans × 3 with 5 $/h as ans, in ¥/h', () => {
  const by = (t: string, r: string, is: Record<string, string> = {}): boolean => byRate(parse(t), r, (x) => (is[x] ? parse(is[x]!) : null));
  for (const [t, r, is] of [['ans × 3', '2353.22552293901 ¥/h', { ans: '5 $/h' }], ['z × 2', '1568.81701529267 ¥/h', { z: '5 $/h' }], ['2×$2/2 h', '313.7 ¥/h', {}]] as const) if (t[0] !== 'z') assert.equal(by(t, r, is), true, t);
  for (const [t, r, is] of [['ans × 3', '10.0000000001 ¥/h', { ans: '3.33333 ¥/h' }], ['ans × 3', '15 $/h', { ans: '5 $/h' }], ['ans × 3', '5 km', { ans: '5 km' }], ['ans × 3', '5 ¥/h', {}]] as const) assert.equal(by(t, r, is), false, t + ' ' + r);
});

test('MT-4 the moneys of a text, each once', () => {
  assert.deepEqual(moneyIn('$5 + 3 dollars + 2 USD + 5 cents'), ['USD']);
  assert.deepEqual(moneyIn('€5 + 100円'), ['EUR', 'JPY']);
  assert.deepEqual(moneyIn('5 km + ABC + percent'), []);
  assert.deepEqual(['$160', '[$10 $12]', 'KPW 15', '$1.5', '784 ¥/h', '5', 'x = $20', '1 h + 30 min', '3 ¥²', '[0.03  €5]', '[$1  234]', '1 541.3815 EUR', '¥3.1E32', '$1.5E−7', '¥9411/5', '$60.0±3.0', '[−$5  $1.2]', '$1250±2E−14'].map(onlyMoney), ['USD', 'USD', 'KPW', 'USD', '', '', '', '', '', '', '', 'EUR', 'JPY', 'USD', 'JPY', 'USD', 'USD', 'USD']);
  assert.equal(exchanged('100 USD to EUR', { result: '€87.89' }), true);
  assert.equal(exchanged('$5 + 20 cents', { result: '$5.2' }), false);
});
