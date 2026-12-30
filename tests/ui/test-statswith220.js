// QCalc 2.2.0 (feature/symbols-d054, QCalc実装2, 12-20): statsWith moved from page/app/0420-what-is-new.js to 0470-statistics-2.js beside
// openStatsTool (the names the part of the card takes may not go up: D-061 ② needed commit there). As it was: two lines of the history
// selected (🕘 › Select lines, two taps) › ⋯ › "See them in the statistics": the statistics open with 36 and 0.25, and the table there
// before (77, 88) is kept as the previous table. The same on release/2.1.1 (measured 12-20) and after the move.
//   SW01 the statistics open with the two answers; the table of before kept as prev; no page errors
// Usage: node tests/ui/test-statswith220.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
(async () => {
  const b = await chromium.launch(), errors = [];
  const ctx = await b.newContext({ viewport: { width: 412, height: 900 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  const H = [['12 * 3', '36'], ['1/4', '0.25'], ['2 + 3', '5']].map(([expr, result], i) => ({ expr, result, base: 10, n: i + 1, t: 1764300000000 + i * 60000 }));
  await ctx.addInitScript((H) => { if (sessionStorage.getItem('p')) return; sessionStorage.setItem('p', '1'); localStorage.clear();
    localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true');
    localStorage.setItem('qalc.history', JSON.stringify(H)); localStorage.setItem('qalc.histno', '3');
    localStorage.setItem('qalc.stats', JSON.stringify({ cols: 1, rows: [['77'], ['88']], mode: 'data' })); }, H);
  const page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(800);
  const pick = (re) => page.evaluate((re) => { const x = Array.from(document.querySelectorAll('#sheet button, .sheet button')).find((q) => new RegExp(re).test(q.textContent)); if (x) x.click(); return !!x; }, re);
  await page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(800);
  const a = await pick('Select lines'); await sleep(800);
  for (const i of [0, 1]) { await page.locator('#history .h-item').nth(i).tap({ position: { x: 60, y: 12 } }); await sleep(400); }
  await page.evaluate(() => document.querySelector('.hs-more').click()); await sleep(800);
  const c = await page.evaluate(() => { const x = Array.from(document.querySelectorAll('button')).find((q) => q.offsetParent && /See them in the statistics/.test(q.textContent)); if (x) x.click(); return !!x; }); await sleep(1500);
  const st = JSON.parse(J(await page.evaluate(() => localStorage.getItem('qalc.stats'))));
  const title = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? (p.querySelector('.ptitle') || {}).textContent : null; });
  console.log(JSON.stringify({ a, c, title, rows: st.rows, prev: st.prev, errors }));
  const ok = a && c && title === 'Statistics' && st.rows.length === 2 && st.prev && JSON.stringify(st.prev.rows) === '[["77"],["88"]]' && !errors.length;
  console.log((ok ? 'PASS' : 'FAIL') + ' SW01  the statistics open with 36 and 0.25, 77 and 88 kept as the previous table');
  console.log(`\n${ok ? 1 : 0} passed, ${ok ? 0 : 1} failed`); await b.close(); process.exit(ok ? 0 : 1);
})();
