// QCalc 2.3.1 (fix/perunit-5-231, PU-1): a price per kilogram, a pay per hour, into another money by its name alone: 3 $/h to € is 2.6367 €/h, as until 2.3.0. The gate of quantities (70 kg to N) refused it:
// "€ is a unit of another quantity; this is: s⁻¹·¥".
//   PP01 a price and a pay into a money: the money changed, per the same     PP02 #n to USD of a line that is a price     PP03 what is no such price is refused as before; money into money, and into a
//   whole price, as before     PP-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-priceper231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: { natural: true, auto_rates: false, numfmt: 'dot' } } }), p = H.page;
  const calc = async (t) => { const n = await p.evaluate(() => document.querySelectorAll('#history > .h-item').length); await p.evaluate((t) => { window.qalcBack(); const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(350); await p.keyboard.press('Enter'); for (let i = 0; i < 60; i++) { await sleep(150); const r = await p.evaluate((n) => { const l = document.querySelectorAll('#history > .h-item'), m = document.getElementById('msg').textContent; return l.length > n ? { n: l[l.length - 1]._h.n, r: String(l[l.length - 1]._h.result) } : m ? { said: m } : null; }, n); if (r && (r.r !== undefined || i > 6)) return r; } return {}; };
  // (the rates of the phone change: against the same price written whole, €/h)
  const num = (r) => Number((/^[^\d]*([\d.]+(?:E-?\d+)?)/.exec(r || '') || [])[1]), bad = [], off = [];
  for (const [t, whole, unit] of [['3 $/h to €', '3 $/h to €/h', '€/h'], ['2 $/lb to JPY', '2 $/lb to JPY/lb', '¥/lb'], ['3.5 €/kg to USD', '3.5 €/kg to USD/g', '$/g'], ['5 $/m^2 to JPY', '5 $/m^2 to JPY/m^2', '¥/m²'], ['12.5 €/h × 1.1 to USD', '12.5 €/h × 1.1 to USD/h', '$/h'], ['100 JPY/L to PEN', '100 JPY/L to PEN/L', 'PEN/L']]) {
    const x = await calc(t), y = await calc(whole); if (!x.r || !y.r || !(Math.abs(num(x.r) / num(y.r) - 1) < 1e-9) || x.r.replace(/^.*\d ?/, '') !== y.r.replace(/^.*\d ?/, '')) bad.push([t, x, y, unit]);
  }
  C.check('PP01', 'a price or a pay into a money', !bad.length, bad);
  const l = await calc('3 $/lb to €/lb'), m = await calc('#' + l.n + ' to USD');
  C.check('PP02', '#n to USD', !!m.r && /\$\/lb$/.test(m.r) && Math.abs(num(m.r) - 3) < 1e-9, [l, m]);
  for (const t of ['70 kg to N', '3 h/$ to €', '5 $ to kg', '5 kg to $', '5 m/s to km', '3 $/h to h', '3 $ × 2 $ to €']) { const x = await calc(t); if (x.r !== undefined || !x.said) off.push([t, x]); }
  for (const [t, w] of [['100 USD to EUR', /^€[\d.]+$/], ['3 $/h to €/h', /€\/h$/], ['8 USD/h × 7.5 h to PEN', /^PEN [\d.]+$/]]) { const x = await calc(t); if (!w.test(x.r || '')) off.push([t, x]); }
  C.check('PP03', 'no such price: refused as before; the rest as before', !off.length, off);
  C.check('PP--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
