// QCalc 2.3.2: the sayings of everyday sums (core/src/phrases.ts, PH-1), asked as the page asks them: the words of the language first, and a saying only for what is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spokenExpr } from '../src/spoken.ts';
import { localExpr, oneAmount, useWords } from '../src/localwords.ts';
import type { LocalWords } from '../src/localwords.ts';
import { amounts, pairOf, phraseExpr } from '../src/phrases.ts';
import { parse } from '../src/tree.ts';

const wordsOf = (lang: string): LocalWords | null => {
  if (lang === 'en') return null;
  const w: { QCALC_WORDS?: Record<string, LocalWords> } = {};
  new Function('window', readFileSync(new URL('../../app/assets/words-' + lang + '.js', import.meta.url), 'utf8'))(w);
  return w.QCALC_WORDS![lang]!;
};
const words = (t: string): string => { const x = spokenExpr(t) || localExpr(t), one = oneAmount(x || t); return pairOf(one, t) || (one === (x || t) ? x : one); };
const read = (t: string): string => { const e = words(t) || t; return parse(e).k === 'refused' ? '' : e; };
const asked = (t: string): string => ((!read(t) || / (?:for|a|à) [$€£¥]?\d/i.test(t)) && phraseExpr(t, read)) || read(t);

const SAID: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
  en: [['8 hours at $15 an hour', '8 hours × $15/hour'], ['3 kg at $5 per kg', '3 kg × $5 per kg'], ['50 dollars a day for 7 days', '7 days × 50 dollars/day'], ['100 km at 50 km/h', '100 km ÷ (50 km/h)'],
    ['20% off 100 dollars', '(100 dollars) − 20%'], ['$100 split 4 ways', '($100) ÷ 4'], ['3 people at $20 each', '($20) × 3'], ['5 less than 10', '10 − 5'], ['increase 100 by 10%', '(100) + 10%']],
  es: [['8 horas a 15 euros la hora', '8 h × 15 EUR/h'], ['100 euros menos el 20%', '(100 EUR) − 20%'], ['100 euros entre 4 personas', '(100 EUR) ÷ 4'], ['20% de descuento de 100 euros', '(100 EUR) − 20%']],
  'pt-BR': [['3 quilos a 5 reais o quilo', '3 kg × 5 BRL/kg'], ['R$ 10 a hora', '10 BRL/h'], ['R$ 100 menos 20%', '(100 BRL) − 20%']],
  fr: [["8 heures à 15 euros l'heure", '8 h × 15 EUR/h'], ['20% de remise sur 100 euros', '(100 EUR) − 20%']], de: [['8 Stunden zu 15 Euro die Stunde', '8 h × 15 EUR/h'], ['zweieinhalb Stunden', '2.5 h']],
  it: [["8 ore a 15 euro l'ora", '8 h × 15 EUR/h'], ['100 euro meno il 20%', '(100 EUR) − 20%']], id: [['3 kilo dengan harga 5000 rupiah per kilo', '3 kg × 5000 IDR/kg'], ['Rp 5000', '5000 IDR']],
  ja: [['時給1200円で8時間', '1200 JPY/h × 8 h'], ['2時間半', '2 h + 30 min'], ['500円を3個', '500 JPY × 3'], ['5から10を引く', '5 − 10']], ko: [['시급 10000원 곱하기 8시간', '10000 KRW/h × 8 h'], ['2시간 반', '2 h + 30 min']],
  'zh-TW': [['2小時半', '2 h + 30 min'], ['500打85折', '(500) × 0.85'], ['90的三分之一', '(90) × (1/3)']]
};
// what has two readings, or none, is not worked out
const ASKED: Readonly<Record<string, readonly string[]>> = {
  en: ['2 hours 15 dollars', '5 dollars 5', 'no 5 dollars', '5 to 10 meters at 3', '3 dollars + my dollars'], es: ['el kilo 5 euros', '5 no metros', '3 metros + el metros en no cm', 'sin 5 metros', '5 euros y 5'],
  fr: ["15 l'heure", '5 euros 5', '5 à 10 mètres'], it: ["15 all'ora", 'da 5 a 10', '3 metri dal metro'], de: ['2 Stunden 15 Euro', '5 dem Meter', 'zu 5 Dollar in Euro'], 'pt-BR': ['5 a 10 metros', '15 a hora'], ko: ['5000원 3킬로'], ja: ['1000円の消費税10%'], 'zh-TW': ['500元打8折'], id: ['5 kamu meter']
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
test('PH3: what the signs say is left: 5 ha, 5 mi, sin 5 grados, 5 mA, 2 h 15 $', () => {
  try {
    useWords(null); for (const t of ['2 h 15 $', '5 ha to m²', '5 a']) assert.equal(asked(t), t);
    useWords(wordsOf('es')); for (const [t, e] of [['5 mi en metros', '5 mi to m'], ['5 ha en metros', '5 ha to m'], ['sin 5 grados', 'sin 5 deg'], ['5 mA × 3 horas', '5 mA × 3 h']] as const) assert.equal(asked(t), e, t);
  } finally { useWords(null); }
});
