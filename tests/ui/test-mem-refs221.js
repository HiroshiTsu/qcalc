// QCalc 2.2.1 (fix/mem-refs-221): M+ on the page with the app's engine
//   MF01  #1, #1 + 2, ans × 2, ans2 + 1, 1/3 typed: their values (until then 0 for those with #n)
//   MF02  after ans × 3 = (21, the line kept in the field): 21 (until then 63)
//   MF--  no page errors
// Usage: node test-mem-refs221.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
const errors = [];
const check = (id, name, ok, detail) => { if (!ok) failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(detail).slice(0, 600)); };
(async () => {
  const browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => {
    if (sessionStorage.getItem('mf')) return; sessionStorage.setItem('mf', '1'); localStorage.clear();
    const put = (k, v) => localStorage.setItem('qalc.' + k, JSON.stringify(v));
    put('lang', 'en'); put('moved112', true); put('news', '9.99'); put('defaults115', true); put('settings', { angle: 'deg', memkeys: true, natural: false, keep_eq: true, auto_rates: false });
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (BASE.indexOf('?') < 0 ? '?pro=all' : ''));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  const field = (t) => page.evaluate((x) => { const f = document.getElementById('expr'); f.value = x; f.dispatchEvent(new Event('input', { bubbles: true })); }, t);
  const key = (t) => page.evaluate((x) => Array.from(document.querySelectorAll('.key')).find((k) => k.textContent.trim() === x).click(), t);
  const calc = async (t) => { await field(t); await sleep(300); await key('='); await sleep(1500); };
  const plus = async () => { await key('MC'); await sleep(200); await key('M+'); await sleep(1500); return page.evaluate(() => document.getElementById('mem-val').textContent); };
  await calc('10/4'); await calc('7');
  const got = {};
  for (const e of ['#1', '#1 + 2', 'ans × 2', 'ans2 + 1', '1/3']) { await field(e); await sleep(300); got[e] = await plus(); }
  check('MF01', 'the values of what is typed', JSON.stringify(Object.values(got)) === JSON.stringify(['M = 2.5', 'M = 4.5', 'M = 14', 'M = 3.5', 'M = 1/3']), got);
  await field(''); await calc('ans × 3');
  const kept = await plus();
  check('MF02', 'the line kept after =', kept === 'M = 21', kept);
  check('MF--', 'no page errors', !errors.length, errors);
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
