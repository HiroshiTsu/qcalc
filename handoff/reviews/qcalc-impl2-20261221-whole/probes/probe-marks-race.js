// Graph: "Zeros and extrema" of sin(x), then the function changed to x^2 + 1 and drawn before the answers came (real engine)
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
  await ctx.addInitScript(() => { try { if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
    for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false',
      'qalc.settings': JSON.stringify({ natural: false, auto_rates: false, keep_eq: false }), 'qalc.plot.exprs': JSON.stringify(['sin(x)']), 'qalc.plot.min': '"-10"', 'qalc.plot.max': '"10"', 'qalc.plot.mode': '"2d"' })) localStorage.setItem(k, v); } catch (e) {} });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(process.env.BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
  await sleep(1000);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => /Graph/.test(x.textContent)).click());
  await sleep(10000);
  const btn = (re) => page.evaluate((src) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('button')).find((x) => new RegExp(src).test(x.textContent.trim())); if (!b) return false; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); b.click(); return true; }, re.source);
  const r = {};
  r.calc = await btn(/^Calculus/);
  await sleep(500);
  r.zeros = await btn(/^Zeros and extrema$/);
  await sleep(300);
  r.redraw = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ta = p.querySelector('textarea'); ta.value = 'x^2 + 1'; ta.dispatchEvent(new InputEvent('input', { bubbles: true })); const go = Array.from(p.querySelectorAll('button')).find((x) => x.textContent.trim() === 'Draw'); go.click(); return true; });
  await sleep(45000);
  r.after = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { ta: p.querySelector('textarea').value, chips: Array.from(p.querySelectorAll('.area-cross')).map((x) => x.textContent), fsel: Array.from(p.querySelectorAll('select')).map((s) => Array.from(s.options).map((o) => o.textContent).join('|')).slice(0, 2) }; });
  console.log(JSON.stringify({ r, errs }, null, 1));
  await browser.close();
})();
