// QCalc 2.3.2 (fix/more-7f-231, M7-6): lines selected in the history, their numbers to the statistics.
//   SU01 5 ft 3 in, 6 ft and 5.5 ft are three heights (63, 72, 66 in), not one with two left out
//   SU02 5 km, 300 m and 2 mi go in in the unit of the first, 20 °C with 300 K too; the unit is said
//   SU03 5 km and 3 kg, and 5 km and 3, and 300 K and 1 J, are refused with the reason, as before
//   SU-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-selunits232.js
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('SU');
(async () => {
  const b = await chromium.launch();
  // the data of the statistics after "See them in the statistics", and what was said
  const stats = async (lines) => {
    const H = await open(b, BASE + '?pro=all', C, { lang: 'en', pro: true, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } }), p = H.page;
    for (const t of lines) await H.calc(t);
    await p.locator('#history .h-item .h-more').first().click(); await sleep(600);
    await p.locator('#sheet.open [data-k="select"], #sheet.open button').filter({ hasText: /^Select/ }).first().click(); // text-ok: the item of the menu
    await sleep(700);
    for (let z = 0; z < 10; z++) { const left = await p.evaluate(() => { const x = Array.from(document.querySelectorAll('#history .h-item')).filter((q) => !q.classList.contains('sel')); if (x[0]) x[0].click(); return x.length; }); if (!left) break; await sleep(250); }
    await p.locator('.hselbar .hs-more').click(); await sleep(500);
    await p.locator('#sheet.open button').filter({ hasText: /statistics/ }).first().click(); // text-ok: the item of the menu
    let said = '';
    for (let i = 0; i < 40 && !said; i++) { await sleep(100); said = await p.evaluate(() => (document.querySelector('#toast') || {}).textContent || ''); }
    await sleep(700);
    const data = await p.evaluate((n) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return P ? Array.from(P.querySelectorAll('input')).filter((x) => x.offsetParent && x.type !== 'checkbox').map((x) => x.value).slice(0, n) : []; }, lines.length);
    await H.ctx.close();
    return { said, data: data.join(' ') };
  };
  const ft = await stats(['5 ft 3 in', '6 ft', '5.5 ft']);
  C.check('SU01', 'heights in feet and inches', ft.data === '63 72 66' && /\(in\)/.test(ft.said), ft);
  const km = await stats(['5 km', '300 m', '2 mi']), k = await stats(['20 °C', '300 K']);
  C.check('SU02', 'one kind of quantity in several units', km.data === '5 0.3 3.218688' && /\(km\)/.test(km.said) && /^(?:68 80\.33|20 26\.85)$/.test(k.data), { km, k });
  const kg = await stats(['5 km', '3 kg']), one = await stats(['5 km', '3']), kt = await stats(['300 K', '1 J']);
  C.check('SU03', 'different kinds refused', !kg.data && !one.data && !kt.data && /do not match/.test(kt.said) && /do not match/.test(kg.said) && /do not match/.test(one.said), { kg, one, kt });
  C.check('SU--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
