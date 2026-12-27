// QCalc 2.2.1 (fix/review7-refine): CW-4 of the reviewer's whole review of 12-21 with the app's own engine (tests/server/dev_server.py),
// from its probe-refine-definition.js (handoff/reviews/coordinator-20261221-whole on review/coordinator-221-whole).
//   RF01  line 1 a := sqrt(2) (approximate, without its exact form, as a line read from a file); a := 5, a, #1 + 0, a: the last a is 5
//         (it was √2: #1 + 0 worked line 1 out again for more digits, and the engine ran the definition again)
//   RF02  #1 + 0 uses the digits of line 1 with their ± (≈ 1.414213562): the line is not worked out again
//   RF--  no page errors
// Usage: node tests/ui/test-refine221.js http://127.0.0.1:8787/   (Playwright; exit 0 only when all pass)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
  const now = Date.now();
  await ctx.addInitScript((now) => { try { if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
    const hist = [{ n: 1, expr: 'a := sqrt(2)', result: '1.414213562', approx: true, base: 10, angle: 'rad', msgs: [], t: now - 60000 }];
    for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false',
      'qalc.settings': JSON.stringify({ natural: false, auto_rates: false, keep_eq: false }), 'qalc.history': JSON.stringify(hist), 'qalc.histno': '1' })) localStorage.setItem(k, v); } catch (e) {} }, now);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto((ARGS.base(8787)) + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
  await sleep(2000);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 300 && (await hist()).length === n0; i++) await sleep(300);
    await sleep(500);
    const h = await hist(); const l = h[h.length - 1];
    return l && { n: l.n, expr: l.expr, result: l.result, input: l.input, approx: l.approx };
  };
  const out = [];
  out.push(await calc('a := 5'));
  out.push(await calc('a'));
  out.push(await calc('#1 + 0'));
  out.push(await calc('a'));
  let passed = 0, failed = 0;
  const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(detail).slice(0, 800)); };
  check('RF01', 'a := 5, a, #1 + 0, a: a is still 5', !!out[3] && /^5$/.test(String(out[3].result)), out);
  check('RF02', '#1 + 0 uses the digits of line 1 with their ±: ≈ 1.414213562', !!out[2] && out[2].approx && /^1\.41421356\d?$/.test(String(out[2].result)), out[2]);
  check('RF--', 'no page errors', errs.length === 0, errs);
  console.log(`\n${passed} passed, ${failed} failed`);
  await browser.close();
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
