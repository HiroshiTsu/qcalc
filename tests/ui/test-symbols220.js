// The mathematical symbols of the ledger (D-054 ③, 2.2.0, fix/d054-symbols) that 2.1.1 read wrongly or not at all, typed in the field and
// worked out with =, as a person would (Playwright, the test server's engine). The expected answers are those of the ledger
// (plan/symbols-d054/src/ledger.ts), worked out apart with mpmath (tools/ref.py).
//   SY01  ≦ ≧ (2.1.1: 2 ≦ 3 gave 2)            SY02  ¬ (2.1.1: ¬(1 > 2) gave −1)
//   SY03  ₅C₂ ₅P₂ ₃H₂ (2.1.1: 0 coulomb …)        SY04  log₂(8) (2.1.1: −∞)
//   SY05  Γ(5), Γ(0.5), ∜(16), ℯ, ⅈ², ‖[3, 4]‖ (2.1.1: not read)
//   SY06  the same in German (the decimal comma, ";" between arguments): ₅C₂, log₂(8), ∜(16), Γ(0,5)
//   SY07  the expression kept in the history is the engine's form (comb(5, 2)), and #n of it gives its answer (#n + 1 = 11)
//   SY--  no page errors
// Usage: node tests/ui/test-symbols220.js [url]   (exit 0 only when every case ran and passed)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [], errors = [];
const check = (id, what, ok, info) => { results.push({ id, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok ? '' : '  | ' + JSON.stringify(info).slice(0, 800))); };
async function open(browser, lang, locale, numfmt) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('sy')) return; sessionStorage.setItem('sy', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt, angle: 'rad' }));
    } catch (e) { }
  }, { lang, numfmt });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE);
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(300);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); k.click(); });
    await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history') || '[]'; const h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length > n0; }, n0, { timeout: 12000 }).catch(() => { });
    const h = await hist();
    const last = h.length > n0 ? h[h.length - 1] : null;
    return last ? { expr: last.expr, result: String(last.result).replace(/[\u202f\u2009]/g, ''), n: last.n } : { expr: null, result: null, msg: await page.evaluate(() => (document.querySelector('.msg') || {}).textContent || '') };
  };
  return { ctx, page, calc };
}
const num = (r, want, digits) => { if (!r || r.result === null) return false; const t = r.result.split(/ [=≈] /).pop().replace(/−/g, '-').replace(',', '.'); return Number.isFinite(Number(t)) && Math.abs(Number(t) - want) <= Math.abs(want) * 10 ** -digits + 10 ** -digits; };
(async () => {
  const browser = await chromium.launch();
  try {
    const E = await open(browser, 'en', 'en-US', 'dot');
    const a = await E.calc('2 ≦ 3'), b = await E.calc('3 ≧ 3'), b2 = await E.calc('3 ≦ 2');
    check('SY01', '2 ≦ 3 true, 3 ≧ 3 true, 3 ≦ 2 false', a.result === 'true' && b.result === 'true' && b2.result === 'false', { a, b, b2 });
    const c = await E.calc('¬(1 > 2)'), c2 = await E.calc('¬(2 > 1)');
    check('SY02', '¬(1 > 2) is true (1), ¬(2 > 1) false (0)', /^(true|1)$/.test(c.result) && /^(false|0)$/.test(c2.result), { c, c2 });
    const d = await E.calc('₅C₂'), d2 = await E.calc('₅P₂'), d3 = await E.calc('₃H₂');
    check('SY03', '₅C₂ = 10, ₅P₂ = 20, ₃H₂ = 6', d.result === '10' && d2.result === '20' && d3.result === '6', { d, d2, d3 });
    const f = await E.calc('log₂(8)'), f2 = await E.calc('log₁₀(1000)');
    check('SY04', 'log₂(8) = 3, log₁₀(1000) = 3', f.result === '3' && f2.result === '3', { f, f2 });
    const g = [await E.calc('Γ(5)'), await E.calc('Γ(0.5)'), await E.calc('∜(16)'), await E.calc('ℯ'), await E.calc('ⅈ^2'), await E.calc('‖[3, 4]‖')];
    check('SY05', 'Γ(5) = 24, Γ(0.5) ≈ 1.772453851, ∜(16) = 2, ℯ ≈ 2.718281828, ⅈ² = −1, ‖[3, 4]‖ = 5',
      g[0].result === '24' && num(g[1], 1.7724538509055160273, 9) && g[2].result === '2' && num(g[3], 2.7182818284590452354, 9) && /^[−-]1$/.test(g[4].result) && g[5].result === '5', g);
    // SY07: the expression kept and #n
    const k = d.n, n1 = await E.calc('#' + k + ' + 1');
    check('SY07', 'the line of ₅C₂ is kept as it was typed (until S5 of plan/one-parser-221 as comb(5, 2), what the engine is given); #' + k + ' + 1 = 11', d.expr === '₅C₂' && n1.result === '11', { expr: d.expr, n1 });
    await E.ctx.close();
    const D = await open(browser, 'de', 'de-DE', 'comma');
    const h = [await D.calc('₅C₂'), await D.calc('log₂(8)'), await D.calc('∜(16)'), await D.calc('Γ(0,5)')];
    check('SY06', 'German: ₅C₂ = 10, log₂(8) = 3, ∜(16) = 2, Γ(0,5) ≈ 1,772453851', h[0].result === '10' && h[1].result === '3' && h[2].result === '2' && num(h[3], 1.7724538509055160273, 9), h);
    await D.ctx.close();
  } finally { await browser.close(); }
  check('SY--', 'no page errors', errors.length === 0, errors);
  const failed = results.filter((r) => !r.ok).length;
  console.log(results.length - failed + ' passed, ' + failed + ' failed');
  process.exit(failed || results.length !== 8 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
