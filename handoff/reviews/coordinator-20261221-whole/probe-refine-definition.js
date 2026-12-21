// #n of an approximate line that is a definition: is the definition run again? (real engine)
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
  await page.goto(process.env.BASE + '?pro=all');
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
  console.log(JSON.stringify({ out, errs }, null, 1));
  await browser.close();
})();
