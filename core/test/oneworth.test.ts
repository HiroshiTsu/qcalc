// One amount, written with a sign and a code, and ± written in other ways (2.3.2, fix/more-3i-232: ER-11 … ER-15, MD-1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { plusMinus, useWords } from '../src/localwords.ts';
import type { LocalWords } from '../src/localwords.ts';
import { phraseExpr } from '../src/phrases.ts';
import { undone } from '../src/answer.ts';
import type { Said } from '../src/write.ts';
import { typedText } from '../src/typed.ts';
import { readTeX } from '../src/texread.ts';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? n.k + ' ' + (n.k === 'refused' ? n.first + ' | ' + n.second : '') : String(forEngine(n)); };
const words = (l: string): LocalWords | null => {
  if (l === 'en') return null;
  const w: { QCALC_WORDS?: Record<string, LocalWords> } = {};
  new Function('window', readFileSync(new URL(`../../app/assets/words-${l}.js`, import.meta.url), 'utf8'))(w);
  return w.QCALC_WORDS![l]!;
};

test('MD01 $100 USD: the sign and the code are one money, that of the code', () => {
  for (const [t, want] of [['$100 USD', '100*USD'], ['$5 CAD', '5*CAD'], ['$100USD', '100*USD'], ['€5 EUR', '5*EUR'], ['£5 GBP', '5*GBP'], ['¥500 CNY', '500*CNY'], ['¥500 JPY', '500*JPY'], ['100 $ USD', '100*USD'], ['USD $100', 'USD*100'], ['$100 dollars', '100*dollars'], ['$5 million USD', '5*million*USD'],
    ['$100 USD/h', '(100*USD)/h'], ['2 × $5 USD', '2*(5*USD)'], ['$100 USD + $20', '(100*USD)+($*20)'], ['AU $5', 'AUD*5'], ['Rs 500', 'INR*500'], ['500 Rs', '500*INR'], ['$100', '$*100'], ['$5 × 3 USD', '($*5)*(3*USD)'], ['5 AU', '5*AU'], ['$1 $2', '$*1*$*2'], ['$5$', '5*$'], ['$5 cup', '$*5*cup'], ['100 USD', '100*USD'], ['$20 h', '$*20*h']] as const) assert.equal(sent(t), want, t);
  for (const [t, want] of [['€100 USD', '€100 | 100 USD'], ['100 € USD', '100 € | 100 USD'], ['100 dollars CAD', '100 dollars | 100 CAD'], ['$5 cents', '$5 | 5 cents'], ['€5 million USD × 2', '€5 million | 5 million USD']] as const) assert.equal(sent(t), 'refused ' + want, t);
});
test('MD02 the signs of money of more than one letter, with a space and the other way round', () => {
  for (const [t, want] of [['US $100', '100 USD'], ['CA$5', '5 CAD'], ['AU$5', '5 AUD'], ['100 $ US', '100 USD'], ['$US 100', '100 USD'], ['100 $ CA', '100 CAD'], ['HK $50', '50 HKD'], ['NT$ 200', '200 TWD'], ['Rs. 500', '500 INR']] as const) assert.equal(phraseExpr(t, (x) => (parse(x).k === 'refused' ? '' : x), []), want, t);
});
test('ER13 ± $5 is of the $100 before it, and 100 ± $5 is asked about', () => {
  for (const [t, want] of [['$100 ± $5', '($*100)±($*5)'], ['€100±€5', '(€*100)±(€*5)'], ['$100 ± 5', '$*(100±5)'], ['$100 ± 5%', '$*(uncertainty(100, 5/100))'], ['$100 ± 5 USD', '($*100)±(5*USD)'], ['3 × $100 ± $5', '3*(($*100)±($*5))'], ['$1.5×10^3 ± $20', '(($*1.5)*(10^3))±($*20)'], ['$1.5×10^3 ± 20', '$*((1.5*(10^3))±20)'],
    ['$20/h ± $1/h', '(($*20)/h)±(($*1)/h)'], ['$1.5 ± $0.1/h', '(($*1.5)±($*0.1))/h'], ['9 m ± 1 cm/s', '((9*m)±(1*cm))/s'], ['5 m/s ± 1 m/s', '((5*m)/s)±((1*m)/s)'], ['5 N·m ± 1 N·m', '((5*N)*m)±((1*N)*m)']] as const) assert.equal(sent(t), want, t);
  assert.equal(sent('100 ± $5'), 'refused $100 ± $5 | 100 ± 5');
  for (const [x, want] of [[String.raw`\$100\pm\$5`, '($*100)±($*5)'], [String.raw`3\times\$100\pm\$5`, '3*(($*100)±($*5))'], [String.raw`100\pm\$5`, 'refused $100 ± $5 | 100 ± 5']] as const) assert.equal(sent(typedText(readTeX(x))), want, x);
});
test('ER14 the words for ± of the ten languages, between two values', () => {
  const W: Record<string, string[]> = { en: ['5 plus or minus 1', '5 plus-or-minus 1', '5 plus/minus 1', '5 give or take 1'], ja: ['5 プラスマイナス 1', '5 プラス・マイナス 1'], ko: ['5 플러스마이너스 1', '5 플러스 마이너스 1'], 'zh-TW': ['5 正負 1', '5 加減 1'], de: ['5 plus minus 1', '5 plusminus 1', '5 plus oder minus 1', '5 Plus/Minus 1'], es: ['5 más o menos 1', '5 más menos 1', '5 mas o menos 1'], fr: ['5 plus ou moins 1'], it: ['5 più o meno 1', '5 piu o meno 1'], 'pt-BR': ['5 mais ou menos 1', '5 mais menos 1'], id: ['5 plus minus 1', '5 kurang lebih 1'] };
  for (const [l, all] of Object.entries(W)) { useWords(words(l)); for (const t of all) assert.equal(plusMinus(t), '5 ± 1', l + ': ' + t); assert.equal(plusMinus('5 plus or minus 1'), '5 ± 1', l); for (const t of ['5 plus 1', '5 minus 1', 'plus or minus 1', '5 plus or minus', '5 + 1']) assert.equal(plusMinus(t), t, l + ': ' + t); }
  useWords(words('ja')); assert.equal(plusMinus('5kgプラスマイナス0.1kg'), '5kg±0.1kg'); useWords(null);
  assert.equal(plusMinus('5 plus minus 3'), '5 plus minus 3'); // (5 + (−3) in English)
});
test('ER15 45% ± 3% is said, and an error with no value is none', () => {
  const w = (t: string): string | undefined => { const said: Said = { read: [], variable: [], large: false, infinite: false }; const n = parse(t); if (n.k !== 'refused' && n.k !== 'other') forEngine(n, said); return said.points; };
  assert.equal(w('45% ± 3%'), '45|3'); assert.equal(w('(45%) ± 2.5% × 3'), '45|2.5'); assert.equal(w('45 ± 3%'), undefined); assert.equal(w('(45±3)%'), undefined);
  assert.equal(undone('0±(0.05i × √(ℑ(1 / √(0))²) + 0.05 × ℜ(1 / √(0)))').why, 'slope'); /* (ER-16: √0 is 0, nothing typed divides by zero) */ assert.equal(undone('(1 / 0)±(0.1 / 0²)').why, 'zero'); assert.notEqual(undone('0.10±0.50').why, 'zero'); assert.notEqual(undone('(5 kg)±(1 m)').why, 'zero');
});
test('DF01 what a name is given is read as it is alone: after := and after =', () => {
  // (without the brackets around all of it, before " to ")
  const bare = (t: string): string => { const [x, to] = [t.replace(/ to [^)]*$/, ''), / to [^)]*$/.exec(t)?.[0] ?? '']; let d = 0; for (let k = 0; k < x.length; k++) { if (x[k] === '(') d++; else if (x[k] === ')' && !--d && k < x.length - 1) return t; } return x[0] === '(' ? bare(x.slice(1, -1)) + to : t; };
  for (const t of ['2h30\'', '6" x 4"', '5 ft 6', '5 ft in cm', '20 °C in F', '1:30:00 to s', '50 Hz to rpm', '3000 rpm to Hz', '3 GHz to Hz', '2 hundred 50', 'a mile in km', '|2|3|-5|', '50 K/(90 °F/h)', '10 K/W + 1 °C/W', '5+3)×2', '$100 USD', '$100 ± $5', '100 ± $5', '9 to cm', '5 M to mol/L', 'd/dt'])
    for (const head of ['w1 := ', 'vol = ']) assert.equal(bare(sent(head + t).replace(/^(?:w1 :|vol )= /, '')), bare(sent(t)), head + t);
  // (a °C below the line stays one there; what is not typed to its end gives nothing; x = is an equation)
  assert.equal(sent('w1 := 4186 J/(kg °C)'), 'w1 := (4186*J)/(kg*°C)'); assert.equal(sent('w := 5 +'), 'refused  | '); assert.equal(sent('x+1)×2 = 6'), '((x+1)*2) = 6');
});
