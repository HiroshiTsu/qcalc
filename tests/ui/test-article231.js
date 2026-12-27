// QCalc 2.3.2 (fix/more-6h-231, VO-1 … VO-3): a number said or written in words, on the screen.
//   AR01 a hundred, um milhão, cent: the number. "a thousand times 3" was 3 ka (the are), "um milhão vezes 3" 3 m (µm), "cent fois 3" ¥4.7 (3 cents), with nothing said
//   AR02 refused until then: fifty point zero eight, two point five million, 八百八十四点八, 1000円の2割増し, 3 分の 5, la mitad de un millón
//   AR03 controls: the are, 5 cent, 2 um + 3 um, what was read before
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-article231.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('AR');
const T = {
  en: [['AR01', 'a thousand times 3', '3000'], ['AR01', 'a hundred plus 615', '715'], ['AR01', 'a dozen times 3', '36'], ['AR01', 'a hundred', '100'], ['AR01', 'a hundred kilometers to meters', '100000 m'], ['AR02', 'fifty point zero eight', '50.08'], ['AR02', 'two point five million', '2500000'], ['AR03', '10 a times 100', '1 ka'], ['AR03', 'two hundred and five plus 3', '208'], ['AR03', '2.5 million', '2500000']],
  'pt-BR': [['AR01', 'um milhão vezes 3', '3000000'], ['AR01', 'cem mais 3', '103'], ['AR03', '2 um + 3 um', '5 μm'], ['AR03', '2 mil mais 3', '2003']],
  fr: [['AR01', 'cent fois 3', '300'], ['AR01', 'un million fois 3', '3000000'], ['AR03', '15 pour cent de 200', '30'], ['AR03', '5 cent', /^[¥$€]/]],
  es: [['AR01', 'un millón más 3', '1000003'], ['AR02', 'la mitad de un millón', '500000'], ['AR02', '15% de cien', '15'], ['AR03', '2 mil por 3', '6000'], ['AR03', 'mil más 3', '1003']],
  de: [['AR01', 'hundert plus 3', '103'], ['AR01', 'eine Million mal 3', '3000000']], it: [['AR01', 'cento per 3', '300']], id: [['AR01', 'seribu kali 3', '3000']],
  ja: [['AR02', '八百八十四点八たす1', '885.8'], ['AR02', '1000円の2割増し', '¥1200'], ['AR02', '3 分の 5', /^1 \+ 2\/3/], ['AR03', '1000円の3割引き', '¥700'], ['AR03', '3分の5', /^1 \+ 2\/3/]]
};
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [lang, rows] of Object.entries(T)) {
      const H = await open(browser, BASE, C, { lang, numfmt: 'dot', w: 411, h: 891 });
      for (const [id, e, want] of rows) { const r = await H.calc(e), t = String(r.result).trim(); C.check(id + ' ' + lang, e, want instanceof RegExp ? want.test(t) : t === want, [t, want, r.msg]); }
      await H.ctx.close();
    }
  } catch (e) { C.check('AR..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('AR--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
