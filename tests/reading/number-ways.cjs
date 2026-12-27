// The ways of saying a number and an everyday sum in the ten languages (2.3.2): half a million, 2 million and a half (it was 2000000.5, VO-9), fifty dozen, two and three quarters, dos millones y medio,
// zweieinhalb Millionen, dua setengah juta, 半ダース, 一打半, 백오십만, the sum of 20 and 74, 20と74の和, 9에서 3을 빼면, 2 millions d'euros (it was in km·s·¥, VO-10). Each is made here from numbers drawn at random, so that its
// value is known without reading it; the page's reading is worked out by the engine and has to be that value, digit for digit.
// node tests/reading/number-ways.cjs [--n 12] [--seed 1] [--list]   n: texts of each form. Exit code 1: one differs or is refused; 2: nothing was compared
'use strict';
const fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '../..'), { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs');
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : Number(process.argv[i + 1]); }, N = opt('n', 12);
let seed = opt('seed', 1) * 48271 % 2147483647;
const rnd = (a, b) => { seed = seed * 48271 % 2147483647; return a + seed % (b - a + 1); }, pick = (l) => l[rnd(0, l.length - 1)];
// n in English words, by its digits
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const en = (n) => (n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? pick(['-', ' ']) + ONES[n % 10] : '') : ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? pick([' and ', ' ']) + en(n % 100) : ''));
const han = (n, d) => { const D = Array.from(d), [t, o] = [Math.floor(n / 10), n % 10]; return n < 10 ? D[n] : (t > 1 ? D[t] : '') + D[10] + (o ? D[o] : ''); }, ja = (n) => han(n, '〇一二三四五六七八九十'), ko = (n) => han(n, '영일이삼사오육칠팔구십');
const BIG = [['thousand', 1000], ['million', 1e6], ['billion', 1e9], ['trillion', 1e12]], QUARTER = [['a half', 2], ['a quarter', 1], ['three quarters', 3]];
const two = () => { const a = rnd(2, 99), b = rnd(1, a - 1); return [a, b]; };
// (values in quarters, thirds …: [numerator, denominator])
const lists = (sum, diff, prod, avg) => [() => { const [a, b] = two(); return [sum(a, b), a + b]; }, () => { const [a, b] = two(); return [diff(a, b), a - b]; }, () => { const [a, b] = two(); return [prod(a, b), a * b]; }, () => { const [a, b] = two(); return [avg(a, b), a + b, 2]; }];
const half = (one, more, big) => [() => { const [w, v] = pick(big); return [one(w), v, 2]; }, () => { const n = rnd(2, 99), [, v, w] = pick(big); return [more(n, w), (2 * n + 1) * v, 2]; }];
const FORMS = {
  en: [
    () => { const [w, v] = pick(BIG); return [pick(['half a ', 'a half ', 'half ', 'one half ', 'half of a ']) + w, v, 2]; }, () => { const [w, v] = pick(BIG); return pick([['a quarter of a ' + w, v, 4], ['a quarter ' + w, v, 4], ['three quarters of a ' + w, 3 * v, 4]]); },
    () => { const n = rnd(2, 99), [w, v] = pick(BIG), [h, q] = pick(QUARTER); return [pick([en(n), n]) + ' and ' + h + ' ' + w, (4 * n + q) * v, 4]; }, () => { const n = rnd(1, 999), [w, v] = pick(BIG), [h, q] = pick(QUARTER); return [pick([en(n), n]) + ' ' + w + ' and ' + h, (4 * n + q) * v, 4]; },
    () => { const [w, v] = pick(BIG); return ['a ' + w + ' and a half', 3 * v, 2]; }, () => { const n = rnd(2, 99), k = rnd(2, 9), [w, v] = pick(BIG); return [n + ' ' + w + ' and a half times ' + k, (2 * n + 1) * v * k, 2]; },
    () => { const n = rnd(2, 99); return [en(n) + ' dozen', 12 * n]; }, () => pick([['half a dozen', 6], ['a dozen and a half', 18]]), () => { const n = rnd(2, 99); return pick([[en(n) + ' and a half dozen', 12 * n + 6], [en(n) + ' dozen and a half', 12 * n + 6]]); },
    () => { const n = rnd(2, 99), d = pick([['third', 3], ['quarter', 4], ['fifth', 5], ['eighth', 8]]), k = rnd(1, d[1] - 1); return [en(n) + ' and ' + (k === 1 ? pick(['a ', 'one ']) + d[0] : ONES[k] + ' ' + d[0] + 's'), n * d[1] + k, d[1]]; },
    () => { const n = pick([rnd(11, 19), rnd(2, 9) * 10 + rnd(1, 9)]), r = pick([0, rnd(1, 99)]); return [en(n) + ' hundred' + (r ? ' and ' + en(r) : ''), 100 * n + r]; }, () => { const a = rnd(1, 999), b = rnd(1, 999); return [en(a) + ' million ' + en(b) + ' thousand', a * 1e6 + b * 1000]; },
    () => { const n = rnd(1, 99), r = rnd(1, 999), [w, v] = pick(BIG); return [n + ' ' + w + ' and ' + r, n * v + r]; }, () => { const l = [rnd(1, 99), rnd(1, 99), rnd(1, 99)]; return [pick(['the sum of ', 'sum of ', 'the total of ']) + l[0] + ', ' + l[1] + ' and ' + l[2], l[0] + l[1] + l[2]]; },
    () => { const l = [rnd(1, 99), rnd(1, 99), rnd(1, 99)]; return ['the average of ' + l[0] + ', ' + l[1] + ' and ' + l[2], l[0] + l[1] + l[2], 3]; }, () => { const a = rnd(10, 99), b = rnd(2, 9); return pick([['the remainder of ' + a + ' divided by ' + b, a % b], ['remainder when ' + a + ' is divided by ' + b, a % b], ['the quotient of ' + a + ' and ' + b, a, b]]); }
  ],
  ja: [...lists((a, b) => a + 'と' + b + pick(['の和', 'の和は', 'の合計', 'を足す', 'を足した数']), (a, b) => pick([a + 'と' + b + 'の差', a + 'から' + b + pick(['を引く', 'を引くと', 'を引いた数'])]), (a, b) => pick([a + 'と' + b + 'の積', a + 'に' + b + 'をかける']), (a, b) => a + 'と' + b + 'の平均'),
    () => { const n = rnd(2, 99); return pick([[n + 'ダース半', 12 * n + 6], ['半ダース', 6], [n + 'ダース', 12 * n]]); }, () => { const n = rnd(11, 99); return pick([[ja(n) + '万', n * 1e4], [ja(n) + '億', n * 1e8], ['百' + ja(n) + '万', (100 + n) * 1e4]]); }, () => { const a = rnd(10, 99), b = rnd(2, 9); return pick([[a + 'を' + b + 'で割った余り', a % b], [a + 'を' + b + 'で割る', a, b]]); },
    () => { const [a, b] = two(), k = rnd(2, 9); return ['' + a + 'と' + b + 'の差の' + k + '倍', (a - b) * k]; }, () => { const [a, b] = two(); return [ja(a) + 'と' + ja(b) + 'の和', a + b]; }],
  ko: [...lists((a, b) => pick([a + '과 ' + b + '의 합', a + '와 ' + b + '의 합은', a + '에 ' + b + '를 더하면']), (a, b) => pick([a + '와 ' + b + '의 차', a + '에서 ' + b + pick(['을 빼면', '를 빼기'])]), (a, b) => pick([a + '과 ' + b + '의 곱', a + '에 ' + b + '를 곱하면']), (a, b) => a + '와 ' + b + '의 평균'),
    () => { const n = rnd(2, 99); return pick([['반 다스', 6], [n + '다스 반', 12 * n + 6], [ko(n) + '만', n * 1e4], ['백' + ko(n) + '만', (100 + n) * 1e4]]); }, () => { const a = rnd(10, 99), b = rnd(2, 9); return pick([[a + '를 ' + b + '로 나누면', a, b], [a + '를 ' + b + '로 나눈 나머지', a % b]]); }],
  'zh-TW': [...lists((a, b) => a + pick(['與', '和', '跟']) + b + '的和', (a, b) => a + pick(['與', '和']) + b + '的差', (a, b) => a + '與' + b + '的積', (a, b) => a + '和' + b + pick(['的平均', '的平均值', '的平均數'])),
    () => { const n = rnd(2, 9); return pick([['半打', 6], [ja(n).replace('二', '兩') + '打半', 12 * n + 6], [n + '打半', 12 * n + 6]]); }, () => { const a = rnd(10, 99), b = rnd(2, 9); return [a + '除以' + b + '的餘數', a % b]; }],
  de: [...half((w) => 'eine halbe ' + w, (n, w) => { const l = ['zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht']; return n < 9 ? l[n - 2] + 'einhalb ' + w : n + ',5 ' + w; }, [['Million', 1e6, 'Millionen'], ['Milliarde', 1e9, 'Milliarden']]), () => pick([['anderthalb Millionen', 15e5], ['eineinhalb Millionen', 15e5], ['eine viertel Million', 25e4], ['ein halbes Dutzend', 6]]),
    ...lists((a, b) => pick(['die Summe von ', 'die Summe aus ', 'Summe von ']) + a + ' und ' + b, (a, b) => 'die Differenz ' + pick(['von ', 'zwischen ']) + a + ' und ' + b, (a, b) => 'das Produkt aus ' + a + ' und ' + b, (a, b) => pick(['der Durchschnitt von ', 'der Mittelwert von ']) + a + ' und ' + b)],
  es: [...half((w) => 'medio ' + w, (n, w) => n + ' ' + w + ' y medio', [['millón', 1e6, 'millones']]), () => pick([['dos y medio', 5, 2], ['dos millones y medio', 25e5], ['un millón y medio', 15e5], ['media docena', 6], ['tres cuartos de 100', 75]]),
    ...lists((a, b) => pick(['la suma de ', 'suma de ']) + a + ' y ' + b, (a, b) => 'la diferencia entre ' + a + ' y ' + b, (a, b) => 'el producto de ' + a + ' y ' + b, (a, b) => pick(['el promedio de ', 'la media de ']) + a + ' y ' + b)],
  fr: [...half((w) => 'un demi-' + w, (n, w) => n + ' ' + w + ' et demi', [['million', 1e6, 'millions']]), () => pick([['deux et demi', 5, 2], ['deux millions et demi', 25e5], ['une demi-douzaine', 6], ['trois quarts de 100', 75], ['trois quarts', 3, 4]]),
    ...lists((a, b) => 'la somme de ' + a + pick([' et ', ' et de ']) + b, (a, b) => 'la différence entre ' + a + ' et ' + b, (a, b) => 'le produit de ' + a + ' et ' + b, (a, b) => 'la moyenne de ' + a + ' et ' + b)],
  it: [...half((w) => 'mezzo ' + w, (n, w) => n + ' ' + w + ' e mezzo', [['milione', 1e6, 'milioni']]), () => pick([['due e mezzo', 5, 2], ['mezza dozzina', 6], ['tre quarti di 100', 75]]),
    ...lists((a, b) => 'la somma di ' + a + ' e ' + b, (a, b) => 'la differenza tra ' + a + ' e ' + b, (a, b) => 'il prodotto di ' + a + ' e ' + b, (a, b) => 'la media di ' + a + ' e ' + b)],
  'pt-BR': [...half((w) => 'meio ' + w, (n, w) => n + ' ' + w + ' e meio', [['milhão', 1e6, 'milhões']]), () => pick([['dois e meio', 5, 2], ['meia dúzia', 6], ['três quartos de 100', 75]]),
    ...lists((a, b) => 'a soma de ' + a + ' e ' + b, (a, b) => 'a diferença entre ' + a + ' e ' + b, (a, b) => 'o produto de ' + a + ' e ' + b, (a, b) => 'a média de ' + a + ' e ' + b)],
  id: [...half((w) => 'setengah ' + w, (n, w) => n + ' setengah ' + w, [['juta', 1e6, 'juta'], ['ribu', 1000, 'ribu']]), () => pick([['dua setengah juta', 25e5], ['satu setengah juta', 15e5], ['setengah lusin', 6], ['seperempat juta', 25e4]]),
    ...lists((a, b) => pick(['jumlah ', 'jumlah dari ']) + a + ' dan ' + b, (a, b) => pick(['selisih ', 'selisih antara ']) + a + ' dan ' + b, (a, b) => 'hasil kali ' + a + ' dan ' + b, (a, b) => 'rata-rata ' + a + ' dan ' + b)]
};
// what has two readings, or none, gives no value; and money after de, d', di: the same as with the unit alone
const ASKED = { en: ['the sum of 3 and a half million', 'half', 'two three', 'quarter to five', 'half past two'], ja: ['3と9の差', '今日と明日の差', 'AとBの和', '半径5'], ko: ['3과 9의 차', '반지름 5'], 'zh-TW': ['3與9的差', '半徑5'], es: ['la suma de 20 y 74 por 2', 'la media', 'medio', 'dos y tres'], fr: ["2 kg d'or", 'la moyenne'], de: ['die Differenz von 3 und 9', 'halb drei'], it: ['la media', "un litro d'acqua"], 'pt-BR': ['a média', 'meia noite'], id: ['selisih 3 dan 9', 'setengah'] };
const SAME = { en: [['2 million and a half dollars', '2500000 USD'], ['$2 million and a half', '2500000 USD'], ['a quarter of an hour', '0.25 h'], ['5 and a quarter miles', '5.25 mi']], fr: [["2 millions d'euros", '2000000 EUR'], ["un demi-million d'euros", '500000 EUR'], ["un quart d'heure", '0.25 h'], ["10 % d'une heure", '0.1 h']], es: [['2 millones de euros', '2000000 EUR'], ['tres cuartos de hora', '0.75 h']],
  it: [['2 milioni di euro', '2000000 EUR'], ["un quarto d'ora", '0.25 h']], 'pt-BR': [['2 milhões de reais', '2000000 BRL']], ja: [['1日半', '36 h'], ['半年', '0.5 year']], 'zh-TW': [['半小時', '0.5 h'], ['兩個半小時', '150 min']], ko: [['백만 원', '1000000 KRW']] };
const LOCALE = { en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID' };
(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.log('no engine here: not run'); process.exit(process.env.CI ? 2 : 0); }
  const E = new Engine(at); await E.send({ cmd: 'init' });
  let compared = 0, wrong = 0;
  const bad = (lang, t, got, want) => { wrong++; console.log('DIFFERS ' + lang + '  ' + t + '\n    ' + got + '\n    ' + want); };
  const calc = async (expr) => { const r = await E.ask({ cmd: 'calc', expr, opts: OPTS, store: false, timeout: 3000, max_chars: 300 }); return r ? String(r.result) : 'no answer'; };
  for (const lang of Object.keys(FORMS)) {
    const P = pageVm(path.join(ROOT, 'app/assets'), LOCALE[lang], /^(?:en|ja|ko|zh-TW)$/.test(lang) ? 'dot' : 'comma', lang, [], 'window.qa = { normalizeExpr, engineForm, formatProblem };', {});
    const read = (t) => { const no = P.formatProblem(t), f = no ? { error: no } : P.engineForm(P.normalizeExpr(t)); return f.error ? { no: f.error } : { expr: f.expr }; }, seen = new Set();
    for (const form of FORMS[lang]) for (let i = 0; i < N; i++) {
      const [t0, a, b = 1] = form(), t = i % 4 === 3 ? t0.replace(/ /g, () => pick([' ', '  ', '\u00a0'])) : t0; // (every fourth with other spaces: 2  million and a half was 2000000.5 again)
      if (seen.has(t)) continue;
      seen.add(t); compared++;
      const f = read(t);
      if (f.no) { bad(lang, t, 'refused: ' + f.no, a + '/' + b); continue; }
      // (the difference from the value known: 0)
      const d = await calc('(' + f.expr + ')-(' + a + '/' + b + ')');
      if (d !== '0') bad(lang, t, P.normalizeExpr(t) + ' = ' + await calc(f.expr), a + '/' + b);
      else if (process.argv.includes('--list')) console.log(lang + '  ' + t + '  →  ' + P.normalizeExpr(t));
    }
    for (const t of ASKED[lang] || []) { compared++; const f = read(t); if (!f.no) bad(lang, t, P.normalizeExpr(t), 'no value'); }
    for (const [t, same] of SAME[lang] || []) { compared++; const f = read(t), g = read(same.replace('.', /^(?:en|ja|ko|zh-TW)$/.test(lang) ? '.' : ',')), x = f.no || await calc(f.expr), y = g.no || await calc(g.expr); if (f.no || x !== y) bad(lang, t, x, y); }
  }
  E.p.kill();
  console.log(JSON.stringify({ compared, wrong }));
  process.exit(wrong ? 1 : compared > 100 ? 0 : 2);
})().catch((e) => { console.error(e); process.exit(2); });
