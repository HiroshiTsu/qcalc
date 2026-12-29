// QCalc (feature/next-44, BS-1): a result in base 12 (or another one with letters for digits) is shown with all its zeros; and what must stay as it was: ending zeros of decimals, exponents, units, 0x.
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright'), lib = require('./lib-review210.js');
const BASE = ARGS.base(8787);
(async () => { const C = lib.counter(), browser = await chromium.launch();
  const at = async (st, list, lang) => { const H = await lib.open(browser, BASE, C, { lang: lang || 'en', numfmt: st.numfmt || 'dot', store: { settings: Object.assign({ natural: false, auto_rates: false, precision: 10 }, st) } });
    for (const [t, want] of list) { const r = await H.calc(t), got = r.shown.replace(/ (?:times 10.*)$/, ''); C.check('BS', JSON.stringify(st) + ' ' + t, got === want, got + (got === want ? '' : ' | wanted ' + want)); } await H.ctx.close(); };
  await at({ base: 12, approx: 'approx' }, [['sqrt(206)', '≈ 12.429570A'], ['1/30!', '≈ 0.000000000000000000000000000000A8A492372'], ['−sqrt(206)', '≈ −12.429570A'], ['74.48', '≈ 62.5915344'], ['12^3 × 130', '= AA000'], ['1/8', '= 0.16']]);
  await at({ base: 12, approx: 'approx', numfmt: 'comma' }, [['sqrt(206)', '≈ 12,429570A']], 'de');
  await at({ approx: 'approx' }, [['sqrt(206) to base 12', '≈ 12.429570A'], ['e^90', '≈ 1.220 403 294 × 10³⁹'], ['sqrt(2) × 10^60', '≈ 1.414 213 562 × 10⁶⁰'], ['sqrt(2) m', '≈ 1.414 213 562 m'], ['sqrt(206) to hex', '≈ 0xE.5A4A8DB']]);
  C.check('BS', 'no page errors', !C.errors.length, C.errors); await browser.close(); C.done(); })().catch((e) => { console.error(e); process.exit(1); });
