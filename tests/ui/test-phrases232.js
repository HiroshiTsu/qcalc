// QCalc 2.3.2 (PH-1, WD-3): the sayings of everyday sums that have one reading are worked out; those of two are asked about; a small word of the language is no unit.
//   PH01 what is worked out (in a language where the money of the answer is asked for: the rates are the same for both sides)
//   PH02 nothing comes into the history, and a message says why
//   PH-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-phrases232.js [address]
const { chromium, open, counter } = require('./lib-review210.js');
const BASE = process.argv.slice(2).find((x) => /^http/.test(x)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter();
// each: what is typed, and the same in signs
const YES = {
  en: [['8 hours at $15 an hour', '120 $'], ['20% off 100 dollars', '80 $'], ['$100 split 4 ways', '25 $'], ['$15 an hour for 8 hours', '120 $'], ['100 km at 50 km/h', '100 km ÷ (50 km/h)'], ['half a million', '500000'], ['2 million and a half', '2500000'], ['fifty dozen', '600'], ['100 usd in eur', '100 usd to eur']],
  es: [['8 horas a 15 euros la hora', '120 €'], ['100 euros entre 4 personas', '25 €'], ['100 euros menos el 20%', '80 €']], 'pt-BR': [['R$ 5 e 50', '5.5 BRL'], ['3 quilos a 5 reais o quilo', '15 BRL']],
  fr: [["8 heures à 15 euros l'heure", '120 €'], ["2 millions d'euros", '2000000 €']], de: [['8 Stunden zu 15 Euro die Stunde', '120 €']], it: [['5 euro e 50', '5.5 €'], ["8 ore a 15 euro l'ora", '120 €']], id: [['Rp 100000 dibagi 4 orang', '25000 IDR']],
  ja: [['時給1200円で8時間', '9600円'], ['500円を3個', '1500円'], ['2時間半を分に', '2.5 h to min'], ['20と74の和', '94'], ['9から3を引いた数', '6']], ko: [['시급 10000원 곱하기 8시간', '80000 KRW']], 'zh-TW': [['500打85折', '425'], ['2小時半', '2.5 h']]
};
const NO = { en: ['2 hours 15 dollars', 'no 5 dollars'], es: ['el kilo 5 euros', '5 no metros'], fr: ["15 l'heure", '5 euros 5'], it: ["15 all'ora"], de: ['5 Dollar in das Euro', '5 dem Meter'], 'pt-BR': ['5 a 10 metros'], ko: ['5000원 3킬로'], ja: ['1時間1200円'] };
(async () => {
  const b = await chromium.launch(), bad = [], came = [];
  let n = 0;
  for (const lang of Object.keys(YES)) {
    const H = await open(b, BASE, C, { lang, numfmt: 'dot' });
    for (const [t, same] of YES[lang]) { const r = await H.calc(t), q = await H.calc(same); n++; if (r.added !== 1 || q.added !== 1 || !r.shown || r.shown !== q.shown) bad.push([lang, t, r.shown, q.shown, r.msg]); }
    for (const t of NO[lang] || []) { const r = await H.calc(t); n++; if (r.added || !r.msg || /ʼ/.test(r.msg)) came.push([lang, t, r.shown, r.msg]); }
    await H.ctx.close();
  }
  C.check('PH01', 'the sayings of one reading are worked out', n > 25 && !bad.length, bad);
  C.check('PH02', 'the others say why', !came.length, came);
  C.check('PH--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
