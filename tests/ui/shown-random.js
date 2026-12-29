// QCalc (fix/more-4g-231): the list of shown-random.py typed on the screen, each group with its settings; the answers with their signs as lines of JSON.
//   BASE=http://127.0.0.1:PORT/ node tests/ui/shown-random.js l.json [lang]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright'), lib = require('./lib-review210.js'), fs = require('fs');
const BASE = ARGS.base(8787), list = JSON.parse(fs.readFileSync(ARGS.opt('list', ''), 'utf8'));
(async () => { const C = lib.counter('SHOWN'), browser = await chromium.launch();
  for (const g of list) {
    const H = await lib.open(browser, BASE, C, { w: 600, h: 900, lang: ARGS.lang('en'), numfmt: g.st.numfmt, store: { settings: Object.assign({ natural: false, auto_rates: false, math_view: false, next_steps: false }, g.st) } });
    for (const x of g.v) { const t = g.st.numfmt === 'dot' ? x.t : x.t.replace(/\./g, ','), r = await H.calc(t);
      const full = r.added === 1 ? await H.page.evaluate(() => { const l = document.querySelector('#history .h-item:last-of-type .h-res, #history .h-item:last-child .h-res') || Array.from(document.querySelectorAll('#history .h-item')).pop(); return l ? l.textContent : null; }) : null;
      console.log(JSON.stringify({ st: g.st, t: x.t, py: x.py, full, r, msg: r.msg })); }
    await H.ctx.close(); }
  await browser.close(); })().catch((e) => { console.log(JSON.stringify({ note: String(e).slice(0, 300) })); process.exit(1); });
