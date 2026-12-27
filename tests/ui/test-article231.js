// QCalc 2.3.2 (fix/more-6h-231, VO-1 … VO-3): a number said or written in words, on the screen.
//   AR01 a hundred, um milhão, cent: the number. "a thousand times 3" was 3 ka (the are), "um milhão vezes 3" 3 m (µm), "cent fois 3" ¥4.7 (3 cents), with nothing said
//   AR02 refused until then: fifty point zero eight, two point five million, 八百八十四点八, 1000円の2割増し, 3 分の 5, la mitad de un millón
//   AR04 one of a unit, the half of it (the reviewer, 12-27 23:1x): un metro en centímetros, une demi-heure, mezz'ora; a mile in km, what is 5 miles in km
//   AR06 (VO-5, VO-6) for each of them: 10 dollars an hour, 60 km à l'heure, 5 Euro das Kilo; $100 ÷ $20/h is 5 h
//   AR05 (MO-1) money and its cents: "5 dollars 50 cents" was the product of the two
//   AR03 controls: the are, 5 cent, 2 um + 3 um, what was read before
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-article231.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('AR');
const T = {
  en: [['AR06', '60 miles an hour × 2.5 hours', '150 mi'], ['AR06', '8 hours a day × 5 days', '1 d + 16 h'], ['AR06', '3 times a day × 4 days', '12'], ['AR06', '100 dollars divided by 20 dollars an hour', '5 h'], ['AR06', '$100 ÷ $20/h', '5 h'], ['AR06', '$100/$20/h', '5 h'], ['AR06', '$12 an hour times 8 hours / $1', '96'], ['AR06', 'what is 60 miles an hour in km/h', '96.56064 km/h'], ['AR06', 'an hour plus 5 minutes', '1 h + 5 min'], ['AR01', 'a thousand times 3', '3000'], ['AR01', 'a hundred plus 615', '715'], ['AR01', 'a dozen times 3', '36'], ['AR01', 'a hundred', '100'], ['AR01', 'a hundred kilometers to meters', '100000 m'], ['AR02', 'fifty point zero eight', '50.08'], ['AR02', 'two point five million', '2500000'], ['AR03', '10 a times 100', '1 ka'], ['AR03', 'two hundred and five plus 3', '208'], ['AR03', '2.5 million', '2500000'],
    ['AR04', 'a mile in km', '1.609344 km'], ['AR04', 'what is 5 miles in km', '8.04672 km'], ['AR04', 'half an hour in minutes', '30 min'], ['AR04', 'an hour and a half in minutes', '90 min'], ['AR05', '5 USD 50 to USD', '$5.5'], ['AR05', '5 dollars 50 cents to USD', '$5.5'], ['AR05', '3 EUR 50 × 2 to EUR', '€7']],
  'pt-BR': [['AR06', '60 km a hora × 2.5 horas', '150 km'], ['AR06', '8 horas ao dia × 5 dias', '1 d + 16 h'], ['AR01', 'um milhão vezes 3', '3000000'], ['AR01', 'cem mais 3', '103'], ['AR03', '2 um + 3 um', '5 μm'], ['AR03', '2 mil mais 3', '2003'], ['AR04', 'meia hora em minutos', '30 min'], ['AR05', '5 reais e 50 centavos em reais', 'BRL 5.5']],
  fr: [['AR06', "60 km à l'heure × 2 heures", '120 km'], ['AR06', "100 € / 20 € l'heure", '5 h'], ['AR01', 'cent fois 3', '300'], ['AR01', 'un million fois 3', '3000000'], ['AR03', '15 pour cent de 200', '30'], ['AR03', '5 cent', /^[¥$€]/], ['AR04', 'une demi-heure en minutes', '30 min'], ['AR04', 'une heure en minutes', '60 min'], ['AR01', 'deux cents plus 3', '203']],
  es: [['AR06', '60 km a la hora × 2 horas', '120 km'], ['AR06', '100 euros entre 20 euros la hora', '5 h'], ['AR01', 'un millón más 3', '1000003'], ['AR02', 'la mitad de un millón', '500000'], ['AR02', '15% de cien', '15'], ['AR03', '2 mil por 3', '6000'], ['AR03', 'mil más 3', '1003'], ['AR04', 'un metro en centímetros', '100 cm'], ['AR04', '2 horas y media en minutos', '150 min'], ['AR04', 'medio millón más 1', '500001']],
  de: [['AR06', '60 km in der Stunde mal 2 Stunden', '120 km'], ['AR06', '100 Euro durch 20 Euro die Stunde', '5 h'], ['AR01', 'hundert plus 3', '103'], ['AR01', 'eine Million mal 3', '3000000'], ['AR04', 'eine halbe Stunde in Minuten', '30 min'], ['AR05', '3 Euro 50 in Euro', '€3.5']], it: [['AR06', "60 km all'ora × 2 ore", '120 km'], ['AR01', 'cento per 3', '300'], ['AR04', "un'ora e mezza in minuti", '90 min']], id: [['AR01', 'seribu kali 3', '3000'], ['AR04', 'satu meter ke sentimeter', '100 cm'], ['AR04', 'setengah jam ke menit', '30 min'], ['AR01', 'satu juta dua ratus ribu', '1200000']],
  'zh-TW': [['AR02', '一百零二加1', '103'], ['AR02', '兩萬加3', '20003']],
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
