// QCalc 2.3.1 (fix/device-231): with the letters of the phone at 200 % the signs of the rows (a tool, the menu, what QCalc Pro has, what is new) stay beside their names. Until then their columns
// kept the width of small letters, and 👥 lay 15 px over "Split the bill".
//   BI01 at 200 %: no sign over its name, in the tools, the menu and the panel of QCalc Pro     BI02 at 100 %: the names of the tools begin at one place     BI-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-bigicons231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch();
  for (const big of [true, false]) {
    const H = await open(b, BASE, C, { lang: 'ja', locale: 'ja-JP', w: 360, h: 780, big }), p = H.page, bad = [], at = new Set(), seen = {};
    const look = async (where, rows) => { const r = await p.evaluate((rows) => Array.from(document.querySelectorAll(rows)).flatMap((r) => { const i = r.querySelector('.ico'), n = i && i.nextSibling; if (!n || !r.getClientRects().length) return []; const box = (x) => { const g = document.createRange(); g.selectNodeContents(x); const l = Array.from(g.getClientRects()).filter((c) => c.width); return l.length ? { left: Math.min(...l.map((c) => c.left)), right: Math.max(...l.map((c) => c.right)) } : null; }; const a = box(i), t = box(n); return a && t ? [[r.innerText.replace(/\s+/g, ' ').slice(0, 14), Math.round(a.right - t.left), Math.round(t.left), Math.round(t.right - innerWidth)]] : []; }), rows); seen[where] = r.length; for (const x of r) { if (x[1] > 1 || x[3] > 0) bad.push([where].concat(x)); if (where === 'tools') at.add(x[2]); } };
    await p.click('#btn-menu, .bar button[aria-label="メニュー"]'); await sleep(600); await look('menu', '#drawer > button'); await p.evaluate(() => window.qalcBack()); await sleep(300);
    await p.evaluate(() => window.qalcOpen('tools')); await sleep(900); await look('tools', '.panel.open .tool-row'); await p.evaluate(() => { for (let i = 0; i < 6 && window.qalcBack(); i++); }); await sleep(300);
    await p.click('.bar button[aria-label="メニュー"]'); await sleep(500); await p.evaluate(() => Array.from(document.querySelectorAll('#drawer > button')).find((x) => /QCalc Pro/.test(x.innerText)).click()); await sleep(900); await look('pro', '.panel.open .pro-feat');
    if (big) C.check('BI01', 'signs beside their names at 200 %: ' + JSON.stringify(seen), seen.tools > 40 && seen.menu > 6 && !bad.length, bad);
    else C.check('BI02', 'at 100 %: beside them, and the names of the tools begin at one place', !bad.length && at.size === 1, { bad, at: Array.from(at) });
    await H.ctx.close();
  }
  C.check('BI--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
