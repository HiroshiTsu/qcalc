import { test } from 'node:test';
import assert from 'node:assert/strict';
import { follows, runTogether, unitAfter } from '../src/mixed.ts';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

test('MX-1 the parts of one value whose units are in words: 2 meters 50 centimeters was 1 m²', () => {
  for (const [a, b] of [['meter', 'cm'], ['meters', 'centimeters'], ['m', 'centimetres'], ['kilometers', 'm'], ['liter', 'ml'], ['litres', 'millilitres'], ['kilogram', 'grams'], ['kg', 'grams'], ['quart', 'cups'], ['seconds', 'milliseconds'], ['degrees', 'arcminutes']] as const) assert.ok(follows(a, b), a + ' ' + b);
  for (const [a, b] of [['cm', 'meters'], ['meters', 'liters'], ['meters', 'inches'], ['meter', 'metre'], ['grams', 'kg']] as const) assert.ok(!follows(a, b), a + ' ' + b);
});
// ((2.3.1, D-229) what the mutation test found that no test asked: MUTANTS-65.txt of coord/2.2.0)
test('MX-2 an amount of money and its cents: whose hundredth it is, wherever the amount stands', () => {
  for (const [a, b, is] of [['USD', 'cent', true], ['$', '¢', true], ['dollars', 'cents', true], ['€', 'cent', true], ['euros', 'cents', true], ['EUR', 'cents', true], ['CAD', 'cents', true], ['ZAR', 'cent', true], ['JPY', 'cent', false], ['m', 'cent', false], ['€', 'eurocent', true], ['USD', 'eurocent', false]] as const) assert.equal(follows(a, b), is, a + ' ' + b);
  for (const [unit, next, want] of [['h', 'm', 'min'], ['hours', 'm', 'min'], ['km', 'm', 'm'], ['h', 's', 's'], ['€', 'cent', 'eurocent'], ['EUR', '¢', 'eurocent'], ['EUR', 'USD', 'USD'], ['USD', 'cent', 'cent']] as const) assert.equal(unitAfter(unit, next), want, unit + ' ' + next);
  // (25 cents of 1 CAD are 0.25 CAD, and those of a US dollar the engine's own cents; the first of the parts, 1 CAD, has none before it)
  for (const [t, want] of [['1 CAD 25 cents', '(1*CAD)+(25*0.01*CAD)'], ['3 m 1 CAD 25 cents', '3*m*((1*CAD)+(25*0.01*CAD))'], ['2 h 1 AUD 25 cents 3 kg', '2*h*((1*AUD)+(25*0.01*AUD))*3*kg'], ['1 USD 25 cents', '(1*USD)+(25*cents)'], ['5 € 50 cent', '(5*€)+(50*eurocent)'], ['3 m 5 € 50 cent', '3*m*((5*€)+(50*eurocent))']] as const) {
    const n = parse(t); assert.ok(n.k !== 'other' && n.k !== 'refused', t); assert.equal(forEngine(n), want, t);
  }
});
test('MX-3 1h30m20s written together: each unit after the one before it, every one of them, and nothing else (NG-537)', () => {
  const run = (n: string, w: string): string | null => { const l = runTogether(w, n); return l && l.map((x) => x.v + '@' + x.a + '-' + x.b).join(' '); };
  assert.equal(run('1', 'h30m20s'), 'h@0-1 30@1-3 min@3-4 20@4-6 s@6-7'); assert.equal(run('6', 'ft2in'), 'ft@0-2 2@2-3 in@3-5'); assert.equal(run('5', 'h30'), 'h@0-1 30@1-3 min@3-3'); assert.equal(run('1', 'm80'), 'm@0-1 80@1-3 cm@3-3');
  for (const [n, w] of [['6', 'in2ft'], ['1', 'h30m20ft'], ['6', 'ft2in3ft'], ['5', 'ft2'], ['1', 'h30min5']] as const) assert.equal(run(n, w), null, n + w);
});
