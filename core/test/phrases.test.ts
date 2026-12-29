// QCalc 2.3.2: the sayings of everyday sums (core/src/phrases.ts, PH-1), asked as the page asks them: the words of the language first, and a saying only for what is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spokenExpr } from '../src/spoken.ts';
import { localExpr, oneAmount, useWords } from '../src/localwords.ts';
import type { LocalWords } from '../src/localwords.ts';
import { amounts, pairOf, phraseExpr } from '../src/phrases.ts';
import { commaTwice, wholly, xIsLetter } from '../src/lex.ts';
import { parse, UNREAD } from '../src/tree.ts';

const wordsOf = (lang: string): LocalWords | null => {
  if (lang === 'en') return null;
  const w: { QCALC_WORDS?: Record<string, LocalWords> } = {};
  new Function('window', readFileSync(new URL('../../app/assets/words-' + lang + '.js', import.meta.url), 'utf8'))(w);
  return w.QCALC_WORDS![lang]!;
};
const words = (t: string): string => { const x = spokenExpr(t) || localExpr(t), one = oneAmount(x || t); return pairOf(one, t) || (one === (x || t) ? x : one); };
const read = (t: string): string => { const e = words(t) || t; return parse(e).k === 'refused' ? '' : e; };
const said = (t: string): string => ((!read(t) || / (?:for|a|à) [$€£¥]?\d/i.test(t)) && phraseExpr(t, read)) || words(t) || t;
const asked = (t: string): string => { const e = said(t); return e.includes(UNREAD) || parse(e).k === 'refused' ? '' : e; };

const SAID: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
  en: [['8 hours at $15 an hour', '8 hours × $15/hour'], ['3 kg at $5 per kg', '3 kg × $5 per kg'], ['50 dollars a day for 7 days', '7 days × 50 dollars/day'], ['100 km at 50 km/h', '100 km ÷ (50 km/h)'],
    ['20% off 100 dollars', '(100 dollars) − 20%'], ['$100 split 4 ways', '($100) ÷ 4'], ['3 people at $20 each', '($20) × 3'], ['5 less than 10', '10 − 5'], ['increase 100 by 10%', '(100) + 10%']],
  es: [['8 horas a 15 euros la hora', '8 h × 15 EUR/h'], ['100 euros menos el 20%', '(100 EUR) − 20%'], ['100 euros entre 4 personas', '(100 EUR) ÷ 4'], ['20% de descuento de 100 euros', '(100 EUR) − 20%']],
  'pt-BR': [['3 quilos a 5 reais o quilo', '3 kg × 5 BRL/kg'], ['R$ 10 a hora', '10 BRL/h'], ['R$ 100 menos 20%', '(100 BRL) − 20%']],
  fr: [["8 heures à 15 euros l'heure", '8 h × 15 EUR/h'], ['20% de remise sur 100 euros', '(100 EUR) − 20%']], de: [['8 Stunden zu 15 Euro die Stunde', '8 h × 15 EUR/h'], ['zweieinhalb Stunden', '2.5 h']],
  it: [["8 ore a 15 euro l'ora", '8 h × 15 EUR/h'], ['100 euro meno il 20%', '(100 EUR) − 20%']], id: [['3 kilo dengan harga 5000 rupiah per kilo', '3 kg × 5000 IDR/kg'], ['Rp 5000', '5000 IDR']],
  ja: [['時給1200円で8時間', '1200 JPY/h × 8 h'], ['2時間半', '2 h + 30 min'], ['500円を3個', '500 JPY × 3'], ['5から10を引く', '5 − 10']], ko: [['시급 10000원 곱하기 8시간', '10000 KRW/h × 8 h'], ['2시간 반', '2 h + 30 min']],
  'zh-TW': [['2小時半', '2 h + 30 min'], ['500打85折', '(500) × 0.85'], ['90的三分之一', '(90) × (1/3)'], ['500元打8折', '(500 TWD) × 0.8'], ['1000元除以4人', '(1000 TWD) ÷ 4'], ['時薪200元乘8小時', '8 h × 200 TWD/h'], ['每公斤50元買3公斤', '3 kg × 50 TWD/kg'], ['每小時200元', '200 TWD/h'], ['1公斤500元 × 3公斤', '500 TWD/kg × 3 kg']]
};
// what has two readings, or none, is not worked out
const ASKED: Readonly<Record<string, readonly string[]>> = {
  en: ['2 hours 15 dollars', '5 dollars 5', 'no 5 dollars', '5 to 10 meters at 3', '3 dollars + my dollars'], es: ['el kilo 5 euros', '5 no metros', '3 metros + el metros en no cm', 'sin 5 metros', '5 euros y 5'],
  fr: ["15 l'heure", '5 euros 5', '5 à 10 mètres'], it: ["15 all'ora", 'da 5 a 10', '3 metri dal metro'], de: ['2 Stunden 15 Euro', '5 dem Meter', 'zu 5 Dollar in Euro'], 'pt-BR': ['5 a 10 metros', '15 a hora'], ko: ['5000원 3킬로'], ja: ['1000円の消費税10%'], 'zh-TW': ['500港元打8折', '5元5', '2元3公斤'], id: ['5 kamu meter']
};
test('PH1: a saying of one reading is worked out, in the ten languages', () => {
  try { for (const [lang, l] of Object.entries(SAID)) { useWords(wordsOf(lang)); for (const [t, e] of l) { assert.equal(asked(t), e, lang + ' ' + t); assert.notEqual(parse(e).k, 'refused', e); } } } finally { useWords(null); }
});
test('PH4: a number said with a part, in words or in dozens; the same amount before and after (VO-9: 2 million and a half was 2000000 + 1/2)', () => {
  for (const [t, e] of [['half a million', '500000'], ['one and a half million', '1500000'], ['fifty dozen', '50 dozen'], ['three million two thousand and a half', '3002500'], ['a quarter of a trillion', '250000000000'], ['two and three quarters', '(2+3/4)'], ['fifteen hundred', '1500'], ['5 thousand and a half', '5500'], ['2 million and 5', '2 million 5']] as const) assert.equal(amounts(t) === t ? asked(t) : amounts(t), e, t);
  for (const t of ['2.5 million and a half', 'half', 'a third of 9', 'the second half', 'dozens', '5 and 3']) assert.equal(amounts(t), t);
});
test('PH5: a difference the smaller first is asked about, with both; the user\'s own names are no words', () => {
  const n = parse(asked('3と9の差') || phraseExpr('3と9の差', (x) => x)); assert.deepEqual(n.k === 'refused' && [n.why, n.text, n.first, n.second], ['bars', '3と9の差', '3 − 9', '9 − 3']);
});
test('PH6: after a plural, divided and multiplied agree with it: 100 euros divisés par 4 (fix/manual-232; only the singular was read)', () => {
  const L: Array<[string, string, string]> = [['fr', '100 euros divisés par 4', '÷'], ['fr', '100 euros divisés par 4 personnes', '÷'], ['fr', '1000 divisées par 4', '÷'], ['it', '100 euro divisi per 4', '÷'], ['it', '100 euro divisi per 4 persone', '÷'], ['it', '1000 divise per 4', '÷'], ['pt-BR', '100 reais divididos por 4', '÷'], ['pt-BR', '100 reais divididos por 4 pessoas', '÷'],
    ['es', '100 euros divididos entre 4', '÷'], ['es', '100 euros divididos por 4 personas', '÷'], ['es', '1000 divididas por 4', '÷'], ['fr', '20 multipliés par 4', '×'], ['it', '20 moltiplicati per 4', '×'], ['pt-BR', '20 multiplicadas por 4', '×'], ['es', '20 multiplicados por 4', '×']];
  try { for (const [lang, t, sign] of L) { useWords(wordsOf(lang)); assert.match(asked(t), new RegExp('^\\(?(?:100 (?:EUR|BRL)|1000|20)\\)? ' + sign + ' 4$'), lang + ' ' + t + ': ' + asked(t)); } } finally { useWords(null); }
});
test('PH2: a saying of two readings is asked about, a small word is no unit (WD-3)', () => {
  try { for (const [lang, l] of Object.entries(ASKED)) { useWords(wordsOf(lang)); for (const t of l) assert.equal(asked(t), '', lang + ' ' + t); } } finally { useWords(null); }
});
test('PH4: 元 is the dollar of Taiwan in the Chinese of Taiwan alone', () => {
  try { for (const lang of ['en', 'ja', 'ko', 'de']) { useWords(wordsOf(lang)); for (const t of ['500元', '500元打8折', '時薪200元乘8小時']) assert.equal(asked(t), '', lang + ' ' + t); } } finally { useWords(null); }
});

test('PH6: a price for an amount, times an amount of the same kind (PA-1: 1 hour $20 × 8 hours was 325,309,896,291 ¥·s²)', () => {
  const P: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
    en: [['1 hour $20 × 8 hours', '$20/hour × 8 hours'], ['1 kg $5 × 3 kg', '$5/kg × 3 kg'], ['100 g $2 × 350 g', '$2/(100 g) × 350 g'], ['3 kg × 1 kg $5', '3 kg × $5/kg'], ['$5 for 1 kg × 3 kg', '$5/kg × 3 kg'], ['1 dozen $3 × 4 dozen', '$3/dozen × 4 dozen'], ['per kg $5 × 3 kg', '$5/kg × 3 kg'], ['1 kg $5 × 3 m', '1 kg $5 × 3 m'], ['1 h $20 × 3', '1 h $20 × 3']],
    ja: [['1時間1000円 × 8時間', '1000 JPY/h × 8 h'], ['100グラム200円 × 350グラム', '200 JPY/(100 g) × 350 g'], ['1個100円 × 3個', '100 JPY × 3'], ['3個100円 × 6個', '100 JPY ÷ 3 × 6'], ['100円 × 3個', '100 JPY × 3'], ['200円/個 × 3', '200 JPY × 3'], ['12本 × 6', '12 × 6'], ['キロ500円', '500 JPY/kg'], ['キロ500円 × 3キロ', '500 JPY/kg × 3 kg'], ['坪50万円 × 30坪', '500000 JPY/坪 × 30 坪'], ['3キロ × 500円/キロ', '3 kg × 500 JPY/kg'], ['時速60キロ', '60 km/h'], ['3キロ + 500 m', '3 km + 500 m']],
    ko: [['1시간 10000원 × 8시간', '10000 KRW/h × 8 h'], ['킬로 5000원 × 3킬로', '5000 KRW/kg × 3 kg'], ['1개 500원 × 3개', '500 KRW × 3']], 'zh-TW': [['1公斤500台幣 × 3公斤', '500 TWD/kg × 3 kg'], ['每公斤500台幣', '500 TWD/kg']],
    de: [['1 Stunde 50 Euro × 8 Stunden', '50 EUR/h × 8 h'], ['pro Kilo 5 Euro × 3 Kilo', '5 EUR/kg × 3 kg']], es: [['la hora a 20 euros × 8 horas', '20 EUR/h × 8 h'], ['a 5 euros el kilo 3 kilos', '3 kg × 5 EUR/kg']], fr: [['le kilo à 5 euros × 3 kilos', '5 EUR/kg × 3 kg']],
    it: [['al chilo 5 euro × 3 chili', '5 EUR/kg × 3 kg']], 'pt-BR': [['o quilo 5 reais × 3 quilos', '5 BRL/kg × 3 kg']], id: [['sejam 50000 rupiah × 8 jam', '50000 IDR/h × 8 h'], ['sekilo 5000 rupiah', '5000 IDR/kg'], ['3 buah × 5000', '3 × 5000']]
  };
  const flat = (t: string): string => t.replace(/ ?(?:¥|円)/g, ' JPY').replace(/\/ /g, '/');
  try { for (const [lang, l] of Object.entries(P)) { useWords(wordsOf(lang)); for (const [t, e] of l) assert.equal(flat(asked(t)), e, lang + ' ' + t); } } finally { useWords(null); }
});
test('PH7: キロ is asked about (kg or km) where nothing beside it says which, 元 where it is no word of the language (in the Chinese of Taiwan it is the TWD); グラム200円 is for 1 g or for 100 g; a price beside its amount in a sum is asked about', () => {
  const two = (t: string): string[] => { const n = parse(said(t)); return n.k === 'refused' && n.why === 'bars' ? [n.first, n.second] : [said(t)]; };
  try {
    for (const [lang, t, a, b] of [['ja', '3キロ', '3 kg', '3 km'], ['ja', '60キロ × 2', '60 kg × 2', '60 km × 2'], ['ja', 'キロ500', '500 JPY/kg', '500 kg'], ['ja', 'グラム200円', '200 JPY/(100 g)', '200 JPY/g'], ['ja', '500元', '500 TWD', '500 CNY'], 
      ['en', '1 kg 5 dollars + 2 kg 3 dollars', '1 kg × 5 dollars', '5 dollars/(1 kg)'], ['es', 'kilo 5 euros', '1 kg × 5 EUR', '5 EUR/(1 kg)'], ['ja', '1時間1200円', '1 h × 1200 JPY', '1200 JPY/(1 h)'], ['ja', '1キロ500円', '1 kg × 500 JPY', '500 JPY/(1 kg)'], ['en', '1 kilo $5 + 3 dollars', '1 kilo × 5 $', '5 $/(1 kilo)']] as const) { useWords(wordsOf(lang)); assert.deepEqual(two(t), [a, b], lang + ' ' + t); }
    useWords(wordsOf('ja')); for (const t of ['5キロワット', '500キロカロリー', '5キロ歩く', '3人で5000円']) assert.ok(!two(t)[1], t);
  } finally { useWords(null); }
});
test('PH8: how far, how much in a time (60 miles in 2 hours was 60 mi × 1 inch × 2 h); an amount beside a time in words is asked about', () => {
  try {
    for (const [lang, t, e] of [['en', '60 miles in 2 hours', '60 miles ÷ (2 hours)'], ['en', '100 km in 2 h', '100 km ÷ (2 h)'], ['en', '1 GB in 100 s', '1 GB ÷ (100 s)'], ['en', '$100 in 8 hours', '$100 ÷ (8 hours)'], ['es', '100 km en 2 horas', '100 km ÷ (2 h)'], ['fr', '100 km en 2 heures', '100 km ÷ (2 h)'], ['de', '100 km in 2 Stunden', '100 km ÷ (2 h)'],
      ['it', '100 km in 2 ore', '100 km ÷ (2 h)'], ['pt-BR', '100 km em 2 horas', '100 km ÷ (2 h)'], ['id', '100 km dalam 2 jam', '100 km ÷ (2 h)'], ['ko', '100km를 2시간에', '100km ÷ (2 h)'], ['ja', '100kmを2時間で', '100km ÷ (2 h)'], ['ja', '2時間で100km', '100km ÷ (2 h)'],
      ['en', '20 km in 1 h 30 min', '20 km ÷ (1 h 30 min)'], ['en', '100 km in 2 hours in m/s', '100 km ÷ (2 hours) in m/s'], ['en', '5 km in 30 min + 3 km in 20 min', '5 km ÷ (30 min) + 3 km ÷ (20 min)'], ['ja', '20kmを1時間30分で', '20km ÷ (1 h 30 min)'], ['fr', '20 km en 1 heure 30 minutes', '20 km ÷ (1 h 30 min)'], ['en', '5 in 3 min', '5 in 3 min'], ['en', '2 min in 3 s', '2 min in 3 s'], ['en', '5 m 2 min', '5 m 2 min'], ['en', '3 hours in min', '3 hours in min'], ['en', '5 kg in 2 lb', '5 kg in 2 lb'], ['zh-TW', '2小時100公里', '']] as const) { useWords(wordsOf(lang)); assert.equal(asked(t), e, lang + ' ' + t); }
  } finally { useWords(null); }
});
test('PH9: English as it is said (EN-1: 2 and 1/2 cups was 1, 1 acre in square feet 903,260,160 in⁵, 3 x 4 12x)', () => {
  for (const [t, e] of [['2 and 1/2 cups', '(2+1/2) cups'], ['1 and 3/4 inch in mm', '(1+3/4) inch in mm'], ['1/2 a cup', '(1/2) cup'], ['3/4 of a mile', '3/4 of 1 mile'], ['1 acre in square feet', '1 acre in feet^2'], ['100 sq ft in m2', '100 ft^2 in m2'], ['5 cubic feet in liters', '5 feet^3 in liters'], ['5 cu ft', '5 ft^3'],
    ['100 lb per square inch', '100 lb per inch^2'], ['180 cm in feet and inches', '180 cm to +feet'], ['5000 g to pounds and ounces', '5000 g to +pounds'], ['10000 s in hours, minutes and seconds', '10000 s to +hours'], ['180 cm to ft in', '180 cm to +ft'], ['$1200 a month for a year', '1 year × $1200/month'], ['20 c to f', '20 °C to °F'], ['70 f in c', '70 °F to °C'],
    ['3 x 4', '3 × 4'], ['pi to 4 decimals', 'round(pi, 4)'], ['√2 to 10 decimal places', 'round(√2, 10)'], ['5 cm x 3', '5 cm × 3'], ['3 x $5', '3 × $5'], ['(1 + 2) x 3', '(1 + 2) × 3'], ['4 x √16', '4 × √16'], ['2 x pi', '2 × pi'], ['5! x 2', '5! × 2'], ['10 ft x 12 ft x 2 ft', '10 ft × 12 ft × 2 ft'], ['3 for 2', ''], ['2 for $5', ''], ['feet in a mile', '1 mile to feet'], ['how many seconds in a day', '1 day to seconds'], ['days in 3 weeks', '3 weeks to days'], ['100 usd eur', '100 usd to eur'], ['round 3.14159 to 2 decimals', 'round(3.14159, 2)'], ['20 degrees in fahrenheit', '20 °C to °F'], ['70° to celsius', '70 °F to °C'], ['180° to rad', '180° to rad'], ['5 miles into km', '5 miles to km'], ['8 ounces in ml', '8 fl_oz in ml'], ['5 newtons in pounds', '5 newtons to pounds'], ['5 foot pounds in joules', '5 foot lbf in joules'], ['1 light year in km', '1 ly in km'], ['5 kilowatt-hours in joules', '5 kW h in joules']] as const) assert.equal(asked(t), e, t);
  for (const t of ['x + 3 x 4', '2 x 3 x', '2x x 3', 'y = 3 x 4', '5 x', '10 in in cm', '5 ft 6 in + 2 in in cm', '2 and 5/3', '1 and 5', '1/2 of 50', 'square 5', '20 C to F', '5 c']) assert.equal(asked(t), t, t);
});
test('PH10: a whole number and a fraction with the "and" of the language (2 e 1/2 euro was 2 × e × 1/2 €)', () => {
  try {
    for (const [lang, t, e] of [['es', '2 y 1/2 tazas', '(2+1/2) cup'], ['es', '2 y 1/2 km', '(2+1/2) km'], ['it', '2 e 1/2 euro', '(2+1/2) EUR'], ['it', '2 e 1/2', '(2+1/2)'], ['pt-BR', '2 e 1/2 km', '(2+1/2) km'], ['fr', '2 et 1/2 heures', '(2+1/2) h'], ['de', '2 und 1/2 Stunden', '(2+1/2) h'], ['id', '2 dan 1/2 jam', '(2+1/2) h'],
      ['es', '1 h y 30 min', '1 h + 30 min'], ['es', '2 y 3', '2 y 3'], ['ja', '1000¥/2時間', '1000¥/2 h'], ['es', '1000 €/2 horas', '1000 €/2 h'], ['es', '(1+1/2) horas', '(1+1/2) h'], ['es', '(3/4−1/2) horas', '((3/4)−(1/2)) h'], ['en', '2 e 1/2', '2 e 1/2']] as const) { useWords(wordsOf(lang)); assert.equal(asked(t), e, lang + ' ' + t); }
  } finally { useWords(null); }
});
test('PH3: what the signs say is left: 5 ha, 5 mi, sin 5 grados, 5 mA, 2 h 15 $', () => {
  try {
    useWords(null); for (const t of ['2 h 15 $', '5 ha to m²', '5 a']) assert.equal(asked(t), t);
    useWords(wordsOf('es')); for (const [t, e] of [['5 mi en metros', '5 mi to m'], ['5 ha en metros', '5 ha to m'], ['sin 5 grados', 'sin 5 deg'], ['5 mA × 3 horas', '5 mA × 3 h']] as const) assert.equal(asked(t), e, t);
  } finally { useWords(null); }
});
test('HV-2: a part of a number is × it: viertel 8 Euro was 0.258 Euro', () => {
  try {
    for (const [lang, t] of [['de', 'viertel 8 Euro'], ['de', 'dreiviertel 8 Euro'], ['id', 'seperempat 8 kg'], ['id', 'tiga perempat 100']] as const) { useWords(wordsOf(lang)); const e = asked(t); assert.match(e, /^0\.[27]5 × \d/, lang + ' ' + t); assert.notEqual(parse(e).k, 'refused', e); }
  } finally { useWords(null); }
});
test('PH11: the questions of every day that were stopped, in the ten languages (EV-1)', () => {
  const P: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
    en: [['what percent of 200 is 50', '50 ÷ 200 to %'], ['50 out of 200', '50 ÷ 200'], ['gcd of 12, 18 and 30', 'gcd(12, 18, 30)'], ['log base 2 of 8', 'log(8, 2)'], ['absolute value of -5', 'abs((-5))'], ['20% more than 50', '(50) + 20%'], ['how many meters are 5 km', '5 km to meters'], ['the sum of the numbers from 1 to 10', 'sum(x, 1, 10)'], ['average of 80, 90, 85', '(80 + 90 + 85) ÷ 3'], ['fourth root of 16', 'root(16, 4)'], ['8 L/100km for 350 km', '350 km × 8 L/100km'], ['half of 3/4 cup in ml', '((3/4 cup) ÷ 2) to ml'], ['A dozen of what', '']],
    es: [['dos tercios de 90', '(2/3) × 90'], ['180 cm en pies y pulgadas', '180 cm to +ft'], ['cuántos metros son 5 kilómetros', '5 km to m'], ['50 euros con 20% de descuento', '(50 EUR) − 20%']],
    fr: [['deux tiers de 90', '(2/3) × 90'], ['50 euros avec une remise de 20%', '(50 EUR) − 20%']], de: [['zwei Drittel von 90', '(2/3) × 90'], ['ggT von 12 und 18', 'gcd(12, 18)']], it: [['due terzi di 90', '(2/3) × 90']], 'pt-BR': [['dois terços de 90', '(2/3) × 90']], id: [['dua pertiga dari 90', '(2/3) × 90']],
    ja: [['1から100までの和', 'sum(x, 1, 100)'], ['16の4乗根', 'root(16, 4)'], ['50は200の何%', '50 ÷ 200 to %'], ['12と18の最大公約数', 'gcd(12, 18)'], ['5000円から20%オフ', '(5000 JPY) − 20%'], ['小さじ5をmlに', '5 tsp to ml'], ['5000円を4人で', '(5000 JPY) ÷ 4']], ko: [['200 중 50은 몇 %', '50 ÷ 200 to %'], ['15의 두 배', '(15) × 2'], ['100제곱미터는 몇 평', '100 m^2 to 坪']], 'zh-TW': [['50是200的百分之幾', '50 ÷ 200 to %'], ['1台斤是幾公克', '1 × 600 g to g']]
  };
  const flat = (t: string): string => t.replace(/ ?(?:¥|円)/g, ' JPY');
  try { for (const [lang, l] of Object.entries(P)) { useWords(wordsOf(lang)); for (const [t, e] of l) assert.equal(flat(asked(t)), e, lang + ' ' + t); } } finally { useWords(null); }
});
test('PH12: the tax of 1000 yen, or 1000 yen with it; 100 dollars for 4 people, each or in all: both are shown (EV-1)', () => {
  const two = (t: string): string[] => { const n = parse(said(t)); return n.k === 'refused' && n.why === 'bars' ? [n.first, n.second].map((x) => x.replace(/ ?(?:¥|円)/g, ' JPY')) : [asked(t)]; };
  try { useWords(wordsOf('ja')); assert.deepEqual(two('1000円の消費税10%'), ['(1000 JPY) × 10%', '(1000 JPY) + 10%']); } finally { useWords(null); }
  assert.deepEqual(two('$100 for 4 people'), ['($100) ÷ 4', '($100) × 4']);
});

test('MG-2, MG-3 (the 7th round): 3 백 is not 3 and 100; x that the notes have is a value', () => {
  for (const t of ['3 백', '16 백', '2.5 십', '2½ 백', '3 이천']) assert.equal(amounts(t), t, t);
  for (const [t, e] of [['백오십만', '1500000'], ['이천 원', '2000 원'], ['5 + 백', '5 + 100']]) assert.equal(amounts(t), e, t);
  assert.equal(pairOf('3 x 5 ft', '3 x 5 ft'), '3 × 5 ft'); assert.equal(pairOf('3 x 5 ft', '3 x 5 ft', ['rent', 'x']), ''); assert.equal(pairOf('3 x 5 ft', '3 x 5 ft', ['rent']), '3 × 5 ft');
});

const twoOf = (t: string): string[] => { const l = said(t).split(UNREAD + UNREAD); return l.length > 2 ? l.slice(1, 3) : [asked(t)]; };
test('OF-1 (2.3.1, D-227): log of 100 plus 1, 1+4の逆数, 4th root of 16 factorial: of all of it or of the one value, both are said', () => {
  const P: Readonly<Record<string, readonly (readonly [string, string, string?])[]>> = {
    en: [['fourth root of 16 plus 3', 'root(16 + 3, 4)', 'root(16, 4) + 3'], ['log of 100 plus 1', 'log(100 + 1)', 'log(100) + 1'], ['factorial of 5 plus 1', 'factorial(5 + 1)', 'factorial(5) + 1'], ['reciprocal of 4 times 2', '1 ÷ (4 × 2)', '1 ÷ 4 × 2'], ['log of 5 squared', 'log(5^2)', 'log(5)^2'], ['cube root of 200 multiplied by 3 hours', 'cbrt(200 × 3 hours)', 'cbrt(200) × 3 hours'], ['4th root of 16 factorial', 'root(16!, 4)', 'root(16, 4)!'], ['minus(5) squared', '(−(5))^2', '−(5)^2'],
      ['4th root of 16', 'root(16, 4)'], ['4th root of 16 squared', 'root((16^2), 4)'], ['log of 10^5', 'log((10^5))'], ['log of (100 + 1)', 'log(((100 + 1)))'], ['log of 3/4', 'log((3/4))'], ['reciprocal of 5 squared', '1 ÷ (5^2)']],
    es: [['logaritmo de 100 más 1', 'log(100 + 1)', 'log(100) + 1']], ja: [['1+4の逆数', '1 ÷ (1+4)', '1 + 1 ÷ 4'], ['3-8の絶対値', 'abs(3-8)', '3 - abs(8)'], ['4の逆数', '1 ÷ 4'], ['1/3 の絶対値', 'abs((1/3))'], ['60 km/h の逆数', '1 ÷ (60 km/h)']]
  };
  try { for (const [lang, l] of Object.entries(P)) { useWords(wordsOf(lang)); for (const [t, a, b] of l) assert.deepEqual(twoOf(t), b ? [a, b] : [a], lang + ' ' + t); } } finally { useWords(null); }
});
test('PH13 (2.3.1, D-227): a saying and something more, a list with a comma and an and, 兩小時半', () => {
  const P: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
    en: [['$100 split 4 ways + 5', '(($100) ÷ 4) + 5'], ['10 + $100 split 4 ways', '']], id: [['jumlah 3, 4, dan 5', '3 + 4 + 5']], 'zh-TW': [['兩小時半換成分鐘', '2.5 h to min']]
  };
  try { for (const [lang, l] of Object.entries(P)) { useWords(wordsOf(lang)); for (const [t, e] of l) assert.equal(asked(t), e, lang + ' ' + t); } } finally { useWords(null); }
});
test('MS-1 (2.3.1): 1000 meters squared is 1000 m² or the square of 1000 m, both are said; 1 meter squared is one', () => {
  useWords(null);
  const P: readonly (readonly [string, string, string?])[] = [['1000 meters squared', '1000 meters^2', '(1000 meters)^2'], ['5.5 kilometres cubed', '5.5 kilometres^3', '(5.5 kilometres)^3'], ['1000 meters squared to acres', '1000 meters^2 to acres', '(1000 meters)^2 to acres'], ['1 meter squared', '1 meter^2'], ['5 dollars squared', ''], ['5 blahs squared', '']];
  for (const [t, a, b] of P) assert.deepEqual(twoOf(t), b ? [a, b] : [a], t);
});
test('G-2 (2.4.0): x is a letter in all of an expression or in none of it (diff(2 x 3, x) was diff(2 × 3, x) = 0)', () => {
  for (const t of ['diff(2 x 3, x)', 'integrate(2 x 3, x)', 'solve(2 x 3 = 12, x)', 'solve(2 x 3 = 12)', 'sum(2 x 3, x, 1, 5)', 'plot(2 x 3)', 'f(x) = 2 x 3', 'x = 2 x 3', '2 x 3 + x', '2 x 3 where x = 5', 'd/dx (2 x 3)', '∫ 2 x 3 dx', '[2 x 3, x]', 'ln x + 2 x 3']) {
    assert.ok(xIsLetter(t), t);
    for (const part of ['2 x 3', '(2 x 3)']) wholly(t, () => assert.equal(pairOf(part, part), '', t)); // (a part of it, read alone)
  }
  for (const t of ['2 x 3', '(1 + 2) x 3', '10 ft x 12 ft x 2 ft', 'max(2 x 3, 5 x 2)', '√(3 x 12)', '3 x 4 = 12', '3 x $5', '2 x pi', '5! x 2', 'exp(2)', '0x1F', '2 X 3', '6" x 4"']) assert.ok(!xIsLetter(t), t);
  assert.equal(wholly('max(2 x 3, 4)', () => pairOf('2 x 3', '2 x 3')), '2 × 3');
  assert.equal(pairOf('2 x 3', '2 x 3'), '2 × 3'); // (and nothing is left of the one before)
});
test('IP-7 (2.4.0): the key of the comma tapped twice before a digit, and not a text between two commas', () => {
  for (const t of ['1,,5', '3×1,,5+2', 'max(1,,5)']) assert.ok(commaTwice(t), t);
  for (const t of ['1,5', '1;,5', '1, ,5', '[4,21,"comma",4]', '"a,,5"', "[1,'x',2]"]) assert.ok(!commaTwice(t), t);
});
test('the power of a bracket after sine of (2.4.0): sine of (30°)^2, ((1+3)×2)², ^-1 were refused', () => {
  const read = (t: string): string => (parse(t).k === 'refused' ? '' : t);
  for (const [t, want] of [['sine of (30°)^2', 'sin((30°)^2)'], ['cosine of ((1+3)×2)²', 'cos(((1+3)×2)²)'], ['the tangent of (1+3)^-1', 'tan((1+3)^-1)'], ['2 × sine of (30°)^(2) + 1', '2 × sin((30°)^(2)) + 1']] as const) assert.equal(phraseExpr(t, read), want, t);
  for (const t of ['sine of (30°)^2.5', 'sine of (30°)^2^3', 'sine of (2)(3)^2']) assert.equal(phraseExpr(t, read), '', t);
});
