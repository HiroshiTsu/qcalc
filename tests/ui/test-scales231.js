// QCalc 2.3.1 (SC-1, PT-1): amounts in words of size, as people say money. "1 juta 200 ribu" was 200,000,000,000 and "um dólar em reais" 0.0000052 m·BRL, with nothing said.
//   SC01 each language: one number, alone and in a calculation
//   SC02 um, uma before a unit in Portuguese is one of it, and 2 um stays a length
//   SC04 (SC-2) 一百二 is 120 and 一萬二 12000 in Chinese (they were 102 and 10002); 3千5 in Japanese is asked for, no 310005
//   SC03 controls: a product that is written stays one
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-scales231.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('SC');
const T = {
  en: [['SC01', '2 million 500 thousand', '2500000'], ['SC01', '2 thousand 500', '2500'], ['SC01', '2 thousand 500 × 3', '7500'], ['SC03', '2 thousand × 500', '1000000'], ['SC03', '2.5 million', '2500000']],
  es: [['SC01', '1 millón 200 mil', '1200000'], ['SC01', '2 mil 500 por 3', '7500'], ['SC01', '15% de 2 mil 500', '375'], ['SC03', '2 mil por 500', '1000000'], ['SC03', '3 mil más 5', '3005']],
  id: [['SC01', '1 juta 200 ribu', '1200000'], ['SC01', '1 juta 200 ribu kali 3', '3600000'], ['SC03', '5 juta tambah 3', '5000003']],
  'pt-BR': [['SC01', '1 milhão 200 mil', '1200000'], ['SC02', 'um milhão vezes 3', '3000000'], ['SC02', 'um metro em centímetros', '100 cm'], ['SC02', 'uma hora em minutos', '60 min'], ['SC02', 'um dólar em reais', /^BRL \d/], ['SC02', 'o dólar em reais', /^BRL \d/], ['SC03', '2 um + 3 um', '5 μm'], ['SC03', '2 mil mais 3', '2003']],
  fr: [['SC01', '2 millions 500 mille', '2500000']], de: [['SC01', '2 Millionen 500 tausend', '2500000'], ['SC01', '2 Milliarden 500 Millionen', '2500000000']], it: [['SC01', '2 mila 500', '2500']],
  ko: [['SC03', '3만 5천', '35000']], ja: [['SC03', '1万2千', '12000'], ['SC04', '3千5足す1', 'null'], ['SC03', '3千5百足す1', '3501']],
  'zh-TW': [['SC04', '一百二加3', '123'], ['SC04', '一萬二加3', '12003'], ['SC03', '3萬5千加1', '35001'], ['SC03', '十二加1', '13']]
};
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [lang, rows] of Object.entries(T)) {
      const H = await open(browser, BASE, C, { lang, numfmt: 'dot', w: 411, h: 891 });
      for (const [id, e, want] of rows) { const r = await H.calc(e), t = String(r.result).trim(); C.check(id + ' ' + lang, e, want instanceof RegExp ? want.test(t) : t === want, [r.expr, t, want, r.msg]); }
      await H.ctx.close();
    }
  } catch (e) { C.check('SC..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('SC--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
