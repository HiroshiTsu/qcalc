// QCalc 2.2.1 (fix/steps-angle-221): with degrees set, the steps of an integral kept in the history have the values the steps say
//   SA01  ∫ sin(x) dx from 0 to π: −cos(π) − (−cos(0)) is kept as 2, in radians (until then ≈ 0.0015, in degrees)
//   SA--  no page errors
// Usage: node test-steps-angle221.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
const errors = [];
const check = (id, name, ok, detail) => { if (!ok) failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(detail).slice(0, 800)); };
(async () => {
  const browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => {
    if (sessionStorage.getItem('sa')) return; sessionStorage.setItem('sa', '1'); localStorage.clear();
    const put = (k, v) => localStorage.setItem('qalc.' + k, JSON.stringify(v));
    put('lang', 'en'); put('moved112', true); put('news', '9.99'); put('defaults115', true); put('settings', { angle: 'deg', natural: false, keep_eq: false, auto_rates: false });
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE);
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await page.evaluate(() => { const f = document.getElementById('expr'); f.value = 'integrate(sin(x), 0, pi)'; f.dispatchEvent(new Event('input', { bubbles: true })); });
  await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
  await page.waitForFunction(() => !!document.querySelector('#history .step-chip[data-step="steps"]'), null, { timeout: 30000 });
  await page.evaluate(() => document.querySelector('#history .step-chip[data-step="steps"]').click());
  await page.waitForFunction(() => { const b = document.querySelector('#sheet .st-all'); return b && !b.disabled; }, null, { timeout: 60000 });
  await page.evaluate(() => { document.querySelector('#sheet .st-all').click(); document.querySelector('#sheet .st-keep').click(); });
  await sleep(6000);
  const h = await page.evaluate(() => JSON.parse(localStorage.getItem('qalc.history').replace(/^\u0001g\d+\u0001/, '')).map((x) => [x.expr, x.result, x.angle])), last = h[h.length - 1];
  check('SA01', 'the last step kept', h.length > 1 && last[1] === '2' && last[2] === 'rad', h);
  check('SA--', 'no page errors', !errors.length, errors);
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
