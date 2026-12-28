// Signs and short words with two meanings, typed in the page (fix/more-2c-231): the line kept, or the words shown when it is asked.
//   TW01 the meant value is kept in the history   TW02 what can be read in two ways is asked, and no line is written   (en, de with the decimal comma set, ja)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-twomeanings232.js
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('TW');
const GIVE = { en: [['20 C to F', /^68 °F$/], ["5'3'' to in", /^63 in$/], ['5°30', /^5\.5°$/], ["1 h 30'", /90 min|1 h \+ 30 min|1\.5 h/], ['10% 200 g', /^20 g$/], ['6"x4"', /^24 in²$/], ['5 °K', /^5 K$/]], de: [['20 C to F', /^68 °F$/], ['2,5"x4"', /^10 in²$/]], ja: [['5°30', /^5\.5°$/]] };
const ASK = { en: ['10% 200', '5 km 300', '2 m 30 s', '5€50', '5° 30', '€5m'], de: ['10% 200', '5€50'], ja: ['10% 200', '2 kg 500'] };
(async () => {
  const b = await chromium.launch();
  for (const lang of Object.keys(GIVE)) {
    const H = await open(b, BASE, C, { lang, w: 411, h: 926, pro: true, store: { settings: { auto_rates: false, numfmt: lang === 'de' ? 'comma' : 'dot' } } }), p = H.page;
    const lines = () => p.evaluate(() => { const t = localStorage.getItem('qalc.history'), h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.map((x) => [x.expr, x.result]); });
    const ask = async (x, wait = 150) => {
      const n = (await lines()).length;
      await p.evaluate((t) => { const i = document.getElementById('expr'); i.focus(); i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); }, x);
      await sleep(200);
      await p.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((q) => q.textContent.trim() === '='); for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true })); });
      for (let i = 0; i < wait && (await lines()).length === n; i++) await sleep(100);
      return (await lines()).slice(n)[0] || null;
    };
    const got = [];
    for (const [x, w] of GIVE[lang]) { const l = await ask(x); got.push([x, l, !!l && w.test(String(l[1]).split(/ = | ≈ /).pop())]); }
    C.check('TW01 ' + lang, got.map((g) => g[0]).join(' · '), got.every((g) => g[2]), got);
    const asked = [];
    for (const x of ASK[lang]) { const l = await ask(x, 15), said = await p.evaluate(() => document.body.innerText); asked.push([x, l, said.includes(x) && /two ways|zwei Arten|zweierlei|2 つ/.test(said)]); }
    C.check('TW02 ' + lang, ASK[lang].join(' · '), asked.every((g) => !g[1] && g[2]), asked);
    await p.close();
  }
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e).slice(0, 300)); process.exit(1); });
