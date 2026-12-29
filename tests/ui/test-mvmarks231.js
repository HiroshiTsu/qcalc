// QCalc (feature/next-33, LW-2): the "…" of a notation wider than its place stays at its end when a button comes in beside it (📈, a moment later): it stood over the button.
//   MM01 the button in, after the notation: "…" within the notation, not over the button     MM02 the button out: at the new end     MM-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-mvmarks231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { lang: 'ja', locale: 'ja-JP', w: 320, h: 700, store: { settings: { natural: true, auto_rates: false, numfmt: 'dot' }, 'dev.fontscale': 1.3 } }), p = H.page;
  await p.evaluate(() => { const x = document.getElementById('expr'), t = 'integrate(sqrt(sin(x^3))+sqrt(cos(x^3))+sqrt(x+12345),0,1)'; x.focus(); x.value = t; x.setSelectionRange(0, 0); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(2500);
  await p.evaluate(() => { document.getElementById('mathview').scrollLeft = 0; }); await sleep(400);
  const look = (hide) => p.evaluate(async (hide) => { const B = document.getElementById('plotbtn'); B.hidden = hide; await new Promise((r) => setTimeout(r, 500)); const m = document.querySelector('.mv-more.mv-r'), v = document.getElementById('mathview').getBoundingClientRect(), q = m.getBoundingClientRect(), k = B.getBoundingClientRect(); return { shown: !m.hidden, end: Math.round(v.right - q.right), over: hide ? 0 : Math.round(q.right - k.left), wide: Math.round(v.width) }; }, hide);
  await look(true); const a = await look(false), z = await look(true);
  C.check('MM01', 'the button comes in', a.shown && Math.abs(a.end) <= 1 && a.over <= 0, a);
  C.check('MM02', 'the button goes', z.shown && Math.abs(z.end) <= 1 && z.wide > a.wide, z);
  C.check('MM--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
