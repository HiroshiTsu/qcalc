// Graph kept in one number format, opened in the other (real engine)
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function run(browser, numfmt, exprs, min, max) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
  await ctx.addInitScript(([numfmt, exprs, min, max]) => { try { if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
    for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false',
      'qalc.settings': JSON.stringify({ natural: false, auto_rates: false, keep_eq: false, numfmt }), 'qalc.plot.exprs': JSON.stringify(exprs), 'qalc.plot.min': JSON.stringify(min), 'qalc.plot.max': JSON.stringify(max), 'qalc.plot.mode': '"2d"' })) localStorage.setItem(k, v); } catch (e) {} }, [numfmt, exprs, min, max]);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(process.env.BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
  await sleep(1000);
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer button')).find((x) => /^Graph/.test(x.textContent.replace(/^\S+\s*/, '')) || /Graph/.test(x.textContent)); b.click(); });
  await sleep(12000);
  const out = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!p) return null;
    return { box: (p.querySelector('textarea') || {}).value, inputs: Array.from(p.querySelectorAll('input')).slice(0, 4).map((i) => i.value), legend: Array.from(p.querySelectorAll('.legend, .plot-legend, .pl-leg, [class*="leg"]')).map((x) => x.textContent).slice(0, 6), msg: Array.from(p.querySelectorAll('.msg, .geo-msg, .plot-msg, [class*="msg"]')).map((x) => x.textContent).filter(Boolean).slice(0, 4), text: p.textContent.slice(0, 400) }; });
  await ctx.close();
  return { numfmt, exprs, min, max, out, errs };
}
(async () => {
  const browser = await chromium.launch();
  for (const [f, e, a, b] of [['dot', ['x^2 + 1,5'], '-0,5', '2,5'], ['comma', ['max(1,2) + x'], '-0.5', '2.5'], ['dot', ['x^2 + 1.5'], '-0.5', '2.5']]) console.log(JSON.stringify(await run(browser, f, e, a, b)));
  await browser.close();
})();
