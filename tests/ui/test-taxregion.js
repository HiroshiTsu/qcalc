// QCalc, the next version (feature/next-14): the buttons of the tax rate in "Price: discount and tax" are those of the country of the device, as its money is.
//   TR01.. the buttons and the rate that is there at first, by the language and the country of the phone (Mexico and Peru had the 21, 10 and 4 % of Spain; Austria and Switzerland the 19 and 7 % of Germany)
//   TR-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-taxregion.js
const { chromium } = require('playwright'), { open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = { errors: [] };
const T = [['es', 'es-MX', '16', '16'], ['es', 'es-PE', '18', '18'], ['es', 'es-ES', '21|10|4', '21'], ['es', 'es-AR', '21|10,5', '21'], ['es', 'es-419', '', ''], ['de', 'de-DE', '19|7', '19'], ['de', 'de-CH', '8.1|2.6|3.8', '8.1'],
  ['de', 'de-AT', '20|10|13', '20'], ['fr', 'fr-FR', '20|10|5,5', '20'], ['fr', 'fr-CA', '', ''], ['ja', 'ja-JP', '10|8', '10'], ['ja', 'ja', '10|8', '10'], ['de', 'de', '19|7', '19'], ['es', 'es-JP', '10|8', '10'], ['en', 'en-US', '', '']];
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const check = (id, ok, more) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (ok ? '' : ' | ' + JSON.stringify(more))); };
  for (const [i, [lang, locale, chips, first]] of T.entries()) {
    const H = await open(b, BASE, C, { lang, locale, tz: 'UTC', numfmt: chips.includes(',') ? 'comma' : 'dot' }); await H.tool('price');
    const got = await H.page.evaluate(() => { const x = [...document.querySelectorAll('.panel.open .tool-fields input')].pop(), f = x.closest('.geo-size, .tool-field') || x.parentElement;
      return { first: x.value, chips: [...f.parentElement.querySelectorAll('button')].filter((q) => q.offsetParent && /^[\d.,]+\s*%?$/.test(q.textContent.trim())).map((q) => q.textContent.replace('%', '').trim()).join('|') }; });
    check('TR' + String(i + 1).padStart(2, '0') + ' ' + lang + ' on a phone of ' + locale, got.chips === chips && got.first === first, { got, want: { chips, first } });
    await H.ctx.close();
  }
  check('TR-- no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await b.close(); console.log(`${n - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
