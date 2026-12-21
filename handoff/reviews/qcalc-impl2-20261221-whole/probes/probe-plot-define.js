// Graph: a function box with a definition (zv := x^2, save(7, "zq") + x, f(x) := x^2): is something defined? (real engine)
const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  const out = {};
  for (const fx of ['zv := x^2', 'x + save(7, "zq")']) {
    const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
    await ctx.addInitScript(() => { window.__reqs = []; const of = window.fetch; window.fetch = function (u, o) { try { if (o && o.body && /plot|calc/.test(String(o.body))) window.__reqs.push(String(o.body).slice(0, 200)); } catch (e) {} return of.apply(this, arguments); }; });
    await ctx.addInitScript(() => { try { if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
      for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false',
        'qalc.settings': JSON.stringify({ natural: false, auto_rates: false, keep_eq: false }), 'qalc.plot.exprs': JSON.stringify(['x^2']), 'qalc.plot.mode': '"2d"' })) localStorage.setItem(k, v); } catch (e) {} });
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', (e) => errs.push(e.message));
    await page.goto(process.env.BASE + '?pro=all');
    await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
    await sleep(800);
    await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => /Graph/.test(x.textContent)).click());
    await sleep(6000);
    await page.evaluate((v) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ta = p.querySelector('textarea'); ta.value = v; ta.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(p.querySelectorAll('button')).find((x) => x.textContent.trim() === 'Draw').click(); }, fx);
    await sleep(12000);
    const msg = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('[class*="msg"], .plot-err, [role="alert"]')).map((x) => x.textContent).filter(Boolean).join(' | ').slice(0, 200); });
    await page.evaluate(() => { for (const p of Array.from(document.querySelectorAll('.panel.open'))) { const c = p.querySelector('.pclose, .close, [aria-label="Close"]'); if (c) c.click(); } });
    await sleep(800);
    const defs = {};
    for (const n of ['zv', 'zq']) {
            await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, n);
      await sleep(400);
      await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
      for (let i = 0; i < 40; i++) { await sleep(300); const t = await page.evaluate(() => localStorage.getItem('qalc.history') || ''); if (t.includes('"' + 'expr":"' + 'z')) break; }
      await sleep(600);
      defs[n] = await page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); const h = a[a.length - 1]; return h ? h.expr + ' = ' + h.result : (document.getElementById('preview') || {}).textContent; });
    }
    const drawn = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('select option')).map((o) => o.textContent).slice(0, 3); });
    const reqs = await page.evaluate(() => window.__reqs.filter((x) => /plot/.test(x)).slice(-3));
    out[fx] = { msg, drawn, defs, reqs, errs };
    await ctx.close();
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
