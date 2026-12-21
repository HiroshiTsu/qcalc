// Memory keys: two M+ in a row, and MC while an M+ is on its way (real engine)
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
  await ctx.addInitScript(() => { try { if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
    for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false',
      'qalc.settings': JSON.stringify({ natural: false, auto_rates: false, keep_eq: false, memkeys: true }) })) localStorage.setItem(k, v); } catch (e) {} });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(process.env.BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
  await sleep(1500);
  // M+ of 1 and M+ of 2 sent in the same moment (as two quick taps while the engine is busy)
  const r = await page.evaluate(async () => {
    const x = document.getElementById('expr'), set = (v) => { x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); };
    const b = (s) => Array.from(document.querySelectorAll('#memrow .key')).find((k) => k.textContent.trim() === s);
    const tap = (s) => { const k = b(s); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); k.click(); };
    tap('MC');
    set('1'); tap('M+'); set('2'); tap('M+');
    for (let i = 0; i < 100; i++) { await new Promise((r) => setTimeout(r, 200)); }
    const twoPlus = document.getElementById('mem-val').textContent;
    // M+ of 5, then MC right away
    tap('MC'); set('5'); tap('M+'); tap('MC');
    for (let i = 0; i < 100; i++) { await new Promise((r) => setTimeout(r, 200)); }
    return { twoPlus, afterMC: document.getElementById('mem-val').textContent };
  });
  console.log(JSON.stringify({ r, errs }));
  await browser.close();
})();
