// Memory keys keep the shown result, not the value the next calculation needs (real engine)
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
  const setExpr = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const press = (sel) => page.evaluate((s) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((k) => k.textContent.trim() === s); if (b) { b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); b.click(); } return !!b; }, sel);
  const memText = () => page.evaluate(() => (document.getElementById('mem-val') || {}).textContent);
  const stored = () => page.evaluate(() => localStorage.getItem('qalc.memory'));
  const out = {};
  for (const e of ['2^0.3', 'integrate(x^x, 0, 1)']) {
    await press('MC'); await sleep(500);
    await setExpr(e); await sleep(300);
    out[e] = { pressed: await press('M+') };
    for (let i = 0; i < 200 && /empty/.test(await memText()); i++) await sleep(300);
    out[e].stored = await stored(); out[e].shown = await memText();
  }
  // MR then ^10 and = : the value used
  await press('MC'); await sleep(500); await setExpr('2^0.3'); await sleep(300); await press('M+');
  for (let i = 0; i < 200 && /empty/.test(await memText()); i++) await sleep(300);
  await setExpr(''); await press('MR'); await sleep(300);
  const mr = await page.evaluate(() => document.getElementById('expr').value);
  await setExpr(mr + '^10'); await sleep(300);
  await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); k.click(); });
  for (let i = 0; i < 100 && !(await page.evaluate(() => (localStorage.getItem('qalc.history') || '').includes('^10'))); i++) await sleep(300);
  await sleep(800);
  const last = await page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); const h = a[a.length - 1]; return h && { expr: h.expr, result: h.result, input: h.input, approx: h.approx }; });
  out.mr = mr; out.mr10 = last;
  console.log(JSON.stringify({ out, errs }, null, 1));
  await browser.close();
})();
