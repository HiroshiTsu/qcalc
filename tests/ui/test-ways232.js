// (2.3.2, fix/more-3g-231, WR) One meaning written in several ways: the same answer, in the one-line field and in the textbook input.
//   WA01 each group of ways has one answer in the field: the number and its unit after ÷, "a minute", N·m, W/(m·K), square meters, divided by 1/2
//   WA02 the textbook input, typed on a hardware keyboard, has the answer of the field
//   WA04 d/2 h, ans/2 h and #1/2 h are by the 2 h where d, ans and #1 are 100 km, and half of it in hours where they are 9; also the same text after the value changed
//   WA03 5 W/m·K stays as it was read, and a line under the answer says that it is by the m only, in the language of the page
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-ways232.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('WA');
const GROUPS = [['100 USD ÷ 20 USD/h', '$100 ÷ $20/h', 'USD 100 ÷ USD 20/h', '100 dollars ÷ 20 dollars per hour', '100 dollars divided by 20 dollars an hour', '(100 USD)/20 USD/h'],
  ['100 L ÷ (4 L/min)', '100 L ÷ 4 L/min', '100L/4 L a minute', '100 L divided by 4 L per minute'], ['10 J ÷ (2 N·m)', '10 J ÷ 2 N·m', '10 J ÷ 2 N*m'], ['12 m ÷ (2 W/(m·K))', '12 m ÷ 2 W/(m·K)', '12 m ÷ 2 W/m/K'],
  ['10 L ÷ (0.5 L/min)', '10 L ÷ ½ L/min', '10 L ÷ (1/2) L/min', '10 L divided by 1/2 L/min'], ['8 m² ÷ (2 m)', '8 square meters ÷ 2 m', '8 m² divided by 2 m', '8 meters squared ÷ 2 m'], ['10 ÷ (1/2)', '10 divided by 1/2', '10 ÷ ½']];
const NOTE = { en: '“/m·K” divides by m only. To divide by all of it, type /(m·K)', ja: '「/m·K」は m だけで割っています。全部で割る時は /(m·K) と入れてください', de: '„/m·K“ teilt nur durch m. Um durch alles zu teilen, /(m·K) eingeben' };
(async () => {
  const b = await chromium.launch(), page = (lang, settings) => open(b, BASE, C, { lang, w: 411, h: 926, settings });
  const pre = (p) => p.evaluate(() => document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim());
  const ask = async (p) => { let r = ''; for (let i = 0; i < 14; i++) { await sleep(300); const t = await pre(p); if (t && t === r) break; r = t; } return r; };
  const put = (p, t) => p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
  const key = (p, k) => p.evaluate((k) => [...document.querySelectorAll('#grid .key, #toolbar .key')].find((x) => x.textContent.trim() === k && x.offsetParent).click(), k); // text-ok: the signs of keys, the same in every language
  try {
    const F = await page('en', { natural: false }), T = await page('en', { natural: true, textbook: true }), other = [], unlike = [];
    await sleep(1500);
    for (const g of GROUPS) {
      let want = '';
      for (const t of g) {
        await put(F.page, ''); await sleep(250); await put(F.page, t); const v = await ask(F.page); if (!want) want = v;
        if (v !== want || !/\d/.test(v)) other.push([t, v, want]);
        await key(T.page, 'AC'); await sleep(150); await T.page.keyboard.type(t, { delay: 15 }); const w = await ask(T.page); if (w !== v) unlike.push([t, w, v]);
      }
    }
    C.check('WA01', GROUPS.flat().length + ' ways of ' + GROUPS.length + ' values: one answer each', !other.length, other);
    C.check('WA02', 'the textbook input as the field', !unlike.length, unlike);
    const kept = [];
    for (const [v, want] of [['9', '4 h + 30 min'], ['100 km', '50 km/h'], ['9', '4 h + 30 min']]) {
      await put(F.page, 'd := ' + v); await sleep(300); await key(F.page, '='); await sleep(900); await put(F.page, v); await sleep(300); await key(F.page, '='); await sleep(1200);
      const no = ((await F.kept(['history'])).history || []).slice(-1)[0].n;
      for (const t of ['d/2 h', 'ans/2 h', '#' + no + '/2 h']) { await put(F.page, ''); await sleep(250); await put(F.page, t); const r = await ask(F.page); if (!r.endsWith(want)) kept.push([v, t, r, want]); }
    }
    C.check('WA04', 'a value that is kept, by 2 h: 50 km/h after 100 km, 4 h 30 min after 9', !kept.length, kept);
    await F.ctx.close(); await T.ctx.close();
    for (const lang of Object.keys(NOTE)) {
      const H = await page(lang, { natural: false }); await sleep(800);
      await put(H.page, '5 W/m·K'); await ask(H.page); await key(H.page, '='); await sleep(1500);
      const text = await H.page.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
      C.check('WA03', lang + ': by the m only, and it is said', text.includes(NOTE[lang]), text.slice(0, 300)); await H.ctx.close();
    }
  } catch (e) { C.check('WA..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('WA--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
