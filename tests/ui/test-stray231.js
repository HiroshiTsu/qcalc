// QCalc 2.3.1 (WD-1): a word that is not in the table of the language and is a unit or a name by chance (no 0 × o, e 2.718, a a year, 일 a day) gives no other value without a word.
//   SY01 it is not worked out: nothing comes into the history
//   SY02 the same with the words that are known is worked out as before
//   (2.3.2, WD-2: 5 euro e 50, 1 kg e 200, 3 kg a 5 €/kg, read as 3 kg × 5 €/kg since PH-1)
//   SY-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-stray231.js [lang]
const { chromium, open, counter } = require('./lib-review210.js');
// (an address may stand as the first argument, as ui-walk.sh gives it: it was taken for a language, and nothing was tested, ST-1)
const ARGS = process.argv.slice(2), BASE = ARGS.find((x) => /^http/.test(x)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter(), ONLY = ARGS.find((x) => !/^http/.test(x));
const T = {
  'pt-BR': [['5 a hora em minutos', 'no total 5 dólares', '5 a 10 metros'], [['um metro em cm', '100 cm'], ['5 metros em cm', '500 cm']]],
  de: [['das 5 Meter in cm', 'um 5 Dollar in Euro'], [['5 Meter in cm', '500 cm']]],
  es: [['e 5 dólares en euros', 'Si 5 dólares en euros', '5 más o menos 3', 'no 5 dólares en euros'], [['5 metros en cm', '500 cm']]], it: [['1 kg e 200', '5 a 10 metri'], [['3 km e 2 m in m', '3002 m']]], ko: [['일달러를 원'], [['3만5천', '35,000']]],
  'zh-TW': [['分美元換成日圓', '一5公尺換成cm'], [['二萬五', '25,000'], ['3千5', '3500'], ['2萬5千', '25,000'], ['一公尺換成cm', '100 cm']]], ja: [['3千5', '1百5'], [['3千5百', '3500'], ['三メートルをcm', '300 cm']]]
};
(async () => {
  const b = await chromium.launch(), came = [], not = []; let tried = 0;
  for (const [lang, [no, yes]] of Object.entries(T)) {
    if (ONLY && ONLY !== lang) continue;
    tried++;
    const H = await open(b, BASE, C, { lang, numfmt: 'dot' });
    for (const t of no) { const r = await H.calc(t); if (r.added || !r.msg || /ʼ/.test(r.msg)) came.push([lang, t, r.shown, r.msg]); }
    for (const [t, want] of yes) { const r = await H.calc(t); if (r.added !== 1 || !String(r.shown || '').replace(/[\s\u2009\u202f\u00a0]+/g, ' ').trim().endsWith(want)) not.push([lang, t, r.shown, r.msg]); }
    await H.ctx.close();
  }
  C.check('SY00', 'a language was tested', tried > 0, tried);
  C.check('SY01', 'no other value without a word', !came.length, came);
  C.check('SY02', 'what is known is worked out', !not.length, not);
  C.check('SY--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
