// Screens of the question of "Export the history" (2.2.0, fix/r2-safestore, SS-02): ui-review/histexport-ask-360-{ja,en}.png. Usage: node tests/ui/shots-histexport220.js [url]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const line = (n, o) => Object.assign({ expr: '1+1', result: '2', base: 10, angle: 'rad', msgs: [], t: 1765000000000 + n * 60000, n }, o);
(async () => {
  const b = await chromium.launch();
  for (const [lang, loc] of [['ja', 'ja-JP'], ['en', 'en-US']]) {
    const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, locale: loc, deviceScaleFactor: 2 });
    await ctx.addInitScript((o) => { if (sessionStorage.getItem('x')) return; sessionStorage.setItem('x', '1'); localStorage.clear(); localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false })); localStorage.setItem('qalc.history', JSON.stringify(o.h)); }, { lang, h: [line(1, {}), line(1234567890, { expr: '2+2', result: '4' })] });
    const p = await ctx.newPage();
    await p.goto((ARGS.base(8787)) + '?pro=all');
    await p.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await p.waitForTimeout(800);
    await p.evaluate(async () => { const w = (ms) => new Promise((r) => setTimeout(r, ms)); (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await w(500); Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history|履歴を書き出す/.test(x.textContent)).click(); });
    await p.waitForTimeout(900);
    await p.screenshot({ path: require('path').join(__dirname, '..', '..', 'ui-review', 'histexport-ask-360-') + lang + '.png' });
    await ctx.close();
  }
  await b.close();
})();
