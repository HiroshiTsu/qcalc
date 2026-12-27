// QCalc 2.3.2 (fix/more-7h-231): "Other units" of Details.
//   DU01 (M7-10) 20 °C has °F or °C and K, no J (E = kT); 440 Hz has no J (E = hν)
//   DU02 (M7-11) 72 km/h has 38.8769 knots (kn is asked back since 2.3.1: kN or a knot)
//   DU03 the usual ones: 5 km, 100 kg, 1 kWh
//   DU-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-detailunits232.js
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('DU');
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE + '?pro=all', C, { lang: 'en', pro: true, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } }), p = H.page;
  const L = ['20 °C', '440 Hz', '72 km/h', '5 km', '100 kg', '1 kWh'], got = {};
  for (const t of L) await H.calc(t);
  await H.calc('0');
  for (const [i, t] of L.entries()) {
    const it = p.locator('#history .h-item').nth(i);
    await it.evaluate((x) => x.scrollIntoView({ block: 'center' })); await sleep(150);
    await it.locator('.h-more').click(); await sleep(400);
    await p.locator('#sheet.open button').filter({ hasText: /^Details/ }).first().click(); // text-ok: the item of the menu
    let u = '', n = 0;
    for (let k = 0; k < 60 && n < 4; k++) { await sleep(200); const x = await p.evaluate(() => Array.from(document.querySelectorAll('.dt-row')).map((r) => (r.dataset.row === 'unit' ? '[' : '') + r.querySelector('.dt-val').textContent + ']').join(' ')); n = x === u && !/…/.test(x) ? n + 1 : 0; u = x; }
    got[t] = u.replace(/[\u202f\u2009\u00a0]/g, ' ');
    await p.evaluate(() => window.qalcBack()); await sleep(400);
  }
  C.check('DU01', 'a temperature and a frequency', /\[293\.15 K\]/.test(got['20 °C']) && !/ J\]/.test(got['20 °C'] + got['440 Hz']), [got['20 °C'], got['440 Hz']]);
  C.check('DU02', 'a speed in knots', /\[20 m\/s\]/.test(got['72 km/h']) && /\[38\.876\d* knots\]/.test(got['72 km/h']), got['72 km/h']);
  C.check('DU03', 'the usual ones', /\[5000 m\]/.test(got['5 km']) && /\[100000 g\]/.test(got['100 kg']) && /\[3600000 J\]/.test(got['1 kWh']), got);
  C.check('DU--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
