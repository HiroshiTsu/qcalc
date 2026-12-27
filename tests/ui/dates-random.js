// QCalc (fix/more-4f-231): types the list of dates-random.py on the screen (= after each) and writes the answers as lines of JSON.
//   BASE=http://127.0.0.1:PORT/ node tests/ui/dates-random.js l.json [zone] [lang]
const { chromium } = require('playwright'), lib = require('./lib-review210.js'), fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8787/', list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
(async () => { const C = lib.counter('DATES'), browser = await chromium.launch(), H = await lib.open(browser, BASE, C, { w: 600, h: 900, tz: process.argv[3] || 'Asia/Tokyo', lang: process.argv[4] || 'en', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', precision: 15 } } });
  for (const x of list) { const r = await H.calc(x.t); console.log(JSON.stringify({ t: x.t, want: x.want, got: r.added === 1 ? r.result : null, msg: r.msg })); } await browser.close(); })().catch((e) => { console.log(JSON.stringify({ note: String(e).slice(0, 300) })); process.exit(1); });
