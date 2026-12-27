// NG-104 (D-145, D-184): which words are said to have been read as something else, and as what.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { useDefined } from '../src/symbols.ts';
import { centsOf, dollarsOf, wordsOf } from '../src/words.ts';
import { forEngine } from '../src/write.ts';

const of = (s: string): string => { const n = parse(s); return n.k === 'other' || n.k === 'refused' ? n.k : wordsOf(n, s).map((w) => w.word + ':' + w.read).join(' '); };

test('WS1 the words of an expression that were read as something else', () => {
  for (const [s, want] of [['2 sixteen', 'refused'], ['2 abxy', 'refused'], ['2 axy', ''], ['5 kgm', ''], ['cost + 1', 'cost:cos(t)'], ['costs', 'refused'], ['5 light days to ly', 'refused'], ['5 gm + 3 HP', 'gm:g HP:hp'], ['10 mps', 'mps:m/s'], ['3 cbm', 'cbm:m³'], ['5 Kg + 3Km', 'Kg:kg Km:km'], ['100 kmh + 5 Kmh', 'kmh:km/h Kmh:km/h'], ['60 mph to kmh', ''], ['100 kph', ''], ['100 kmh⁻¹', ''], ['2 lb to Kg', 'Kg:kg'], ['5 K·g', ''], ['100 KHR', ''], ['Km where m = 3', ''], 
    ['sinx', ''], ['xsinx + lnxy', ''], ['kWh + mAh', ''], ['xyz', ''], ['six', 'refused'], ['sint where t = 2', ''], ['cost where cost = 3', ''], ['integrate(width^2, width)', ''], ['"sixteen"', ''], ['width := 3', ''], ['cos(t) + sin 30', '']]) assert.equal(of(s), want, s);
});
test('WS1b a name of the user\'s is known, its misspelling is not', () => {
  useDefined(() => ['sixteen', 'gm'], () => false, () => null);
  assert.equal(of('2 sixteen + gm'), ''); assert.equal(of('2 sixten'), 'refused');
  useDefined(() => [], () => false, () => null);
});

// (feature/next-15) money and its cents were multiplied, in square yen; the cent of the engine is the US one
const sent = (t: string): unknown => { const n = parse(t); return n.k === 'other' || n.k === 'refused' ? n.k : forEngine(n); };
test('WS9 5 dollars 50 cents, 5 Euro 50 Cent, 1 CAD 25 cents; a cent that may be one of another currency', () => {
  for (const [t, e] of Object.entries({ '5 dollars 50 cents': '(5*dollars)+(50*cents)', '5 USD 50 ¢': '(5*USD)+(50*¢)', '5 Euro 50 Cent': '(5*Euro)+(50*eurocent)', '2 € 50 eurocent': '(2*€)+(50*eurocent)', '1 CAD 25 cents': '(1*CAD)+(25*0.01*CAD)', '5 JPY 50 cents': '5*JPY*50*cents', '50 cents 5 dollars': '50*cents*5*dollars', '5 dollars × 50 cents': '(5*dollars)*(50*cents)' })) assert.equal(sent(t), e, t);
  const say = (t: string, region: string): string => { const n = parse(t); return n.k === 'other' || n.k === 'refused' ? n.k : centsOf(n, t, region).join(); };
  for (const [t, r, w] of [['5 cents', 'CAD', 'cents'], ['5 Cent', 'EUR', 'Cent'], ['5 cents', 'USD', ''], ['5 cents', 'JPY', ''], ['2 EUR + 5 cent', 'USD', 'cent'], ['5 cents to CAD', 'USD', 'cents'], ['5 Euro 50 Cent', 'EUR', ''], ['1 CAD 25 cents + 5 ¢', 'CAD', '¢'], ['5 m', 'CAD', '']]) assert.equal(say(t, r), w, t + ' ' + r);
});
// (the reviewer, 12-27 16:32) and a dollar that may be one of another country
test('WS10 5 dollars in Canada; not converted to one, nor USD', () => {
  const say = (t: string, region: string, typed = t): string => { const n = parse(t); return n.k === 'other' || n.k === 'refused' ? n.k : dollarsOf(n, t, region, typed).join(); };
  for (const [t, r, w] of [['5 dollars', 'CAD', 'dollars'], ['$5 + 10%', 'AUD', '$'], ['5 dollars 50 cents', 'CAD', 'dollars'], ['5 dollars', 'USD', ''], ['5 dollars', 'EUR', ''], ['5 dollars', 'JPY', ''], ['5 USD', 'CAD', ''], ['5 dollars to CAD', 'CAD', ''], ['5 dollars to EUR', 'CAD', 'dollars'], ['5 dollars + 2 CAD', 'USD', 'dollars'], ['5 m', 'CAD', '']]) assert.equal(say(t, r), w, t + ' ' + r);
  for (const [t, w] of [['5 dólares', 'dólares'], ['5ドル', 'ドル'], ['5 dollari', 'dollari'], ['5달러', '달러'], ['5米ドル', ''], ['5 USD', '']]) assert.equal(say('5 USD', 'CAD', t), w, t);
});
