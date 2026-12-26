// QCalc 2.3.1 (D-195): the words of the language of the page for the calculations of every day, on the screen: typed, the answer while typing, =, the line in the history.
//   WL01 each language: its texts give the answer of the same in signs; the line has the expression as it was read
//   WL02 a word that is not known is named as it was typed, and nothing comes into the history
//   WL03 in English, and in another language, the same words are not read
//   WL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-wordslang231.js [lang]
const { chromium, open, counter } = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = counter(), ONLY = process.argv.slice(2).find((x) => /^[a-z]{2}(?:-[A-Z]{2})?$/.test(x));
// [typed, the end of the answer, the number format]
const TEXTS = {
  es: { ok: [['15% de 200', '30'], ['5 pulgadas a cm', '12.7 cm'], ['10 entre 4', '2.5'], ['raíz cuadrada de 16 más 9', '13'], ['60 km por hora a m/s', '16.66666666666667 m/s'], ['2,5 más 3', '5,5', 'comma'], ['25 grados centígrados a grados Fahrenheit', '77 °F']], no: ['5 manzanas más 3', 'manzanas'] }
};
(async () => {
  const b = await chromium.launch(), digits = (t) => t.replace(/[\s\u2009\u202f\u00a0]/g, ''), bad = [], left = [];
  for (const [lang, T] of Object.entries(TEXTS)) {
    if (ONLY && ONLY !== lang) continue;
    for (const nf of ['dot', 'comma']) {
      const L = T.ok.filter((x) => (x[2] || 'dot') === nf); if (!L.length) continue;
      const H = await open(b, BASE, C, { lang, numfmt: nf });
      for (const [t, want] of L) { const r = await H.calc(t), got = digits(String(r.shown || '')); if (r.added !== 1 || !got.replace(/(\.\d{12})\d+/, '$1').endsWith(digits(want).replace(/(\.\d{12})\d+/, '$1')) || r.expr === t) bad.push([lang, t, r.expr, r.shown, r.msg]); }
      if (nf === 'dot') { const r = await H.calc(T.no[0]); if (r.added || !r.msg.includes(T.no[1])) left.push([lang, T.no[0], r]); }
      await H.ctx.close();
    }
  }
  C.check('WL01', 'the words of the language are read', !bad.length, bad);
  C.check('WL02', 'a word that is not known is named', !left.length, left);
  const E = await open(b, BASE, C, { lang: 'en' }), en = []; for (const [, T] of Object.entries(TEXTS)) { const r = await E.calc(T.ok[0][0]); if (r.added) en.push([T.ok[0][0], r]); }
  C.check('WL03', 'in English these words are not read', !en.length, en); await E.ctx.close();
  C.check('WL--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
