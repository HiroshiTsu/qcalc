// (2.1.0, fix/definite-integral, found with spike/cas-giac) A definite integral that the engine answers with an antiderivative: libqalculate,
// when it cannot work out the limits of some integrals to ∞, answers the indefinite integral ("Si(x) + C" for ∫₀^∞ sin x / x dx, whose value
// is π/2), and the page showed it as the answer. Now it says that the integral could not be found; the integrals it can work out are
// answered as before.
//   DI01 integrate(sin(x)/x, 0, ∞): no answer "Si(x) + C"; the message that the integral could not be found
//   DI02 integrate(1/(1+x^4), 0, ∞): the same (the engine gave the indefinite integral of 1/(1 + x⁴))
//   DI03 integrate(sin(x)/x, x, 0, ∞) (the variable second, as many calculators write it; the page reads it in the engine's order): the same
//   DI04 integrate(x^2, 0, 1) = 1/3, integrate(e^(-x^2), 0, ∞) = √π / 2: answered as before
//   DI05 integrate(y, 0, x, y) = x² / 2 (the variable of integration y; x in the limit): answered as before
//   DI06 integrate(sin(x)) (no limits): cos(x) with "+ C", answered as before
//   DI--  no page errors
// The engine's own path: on a test server with Giac (DEV_GIAC) Giac is hidden from the page; DI01 to DI03 with Giac: GC01, GC02 and GC13
// of test-giac210.js.
// Usage: node tests/ui/test-defint210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 600) : '')); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, locale: 'en-US' });
  await ctx.addInitScript(() => {
    // ((2.1.0, feature/cas-giac) the engine's own path: Giac hidden from the page when the server has it (DEV_GIAC), as GC10 of
    // test-giac210.js; the same expressions with Giac are in test-giac210.js)
    let dev;
    Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => { dev = v; delete v.giacSend; delete v.giacPresent; delete v.giacCancel; } });
    try {
      if (sessionStorage.getItem('di')) return; sessionStorage.setItem('di', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1000);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  // "=" with the expression; what came of it: a new line of the history (its answer), or the message under the field
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 60; i++) {
      await sleep(250);
      const h = await hist();
      const msg = await page.evaluate(() => (document.getElementById('msg') || {}).textContent || '');
      if (h.length > n0) return { line: String(h[h.length - 1].result), msg };
      if (msg && i > 4) return { line: null, msg };
    }
    return { line: null, msg: await page.evaluate(() => (document.getElementById('msg') || {}).textContent || '') };
  };
  const NOT_FOUND = /integral could not be found/i;
  const clear = () => page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });

  let r = await calc('integrate(sin(x)/x, 0, ∞)');
  check('DI01', '∫₀^∞ sin x / x: ' + (r.line || r.msg), r.line === null && NOT_FOUND.test(r.msg), r);
  await clear();
  r = await calc('integrate(1/(1+x^4), 0, ∞)');
  check('DI02', '∫₀^∞ 1/(1 + x⁴): ' + (r.line || r.msg).slice(0, 80), r.line === null && NOT_FOUND.test(r.msg), r);
  await clear();
  r = await calc('integrate(sin(x)/x, x, 0, ∞)');
  check('DI03', '∫ with the variable second: ' + (r.line || r.msg).slice(0, 80), r.line === null && NOT_FOUND.test(r.msg), r);
  await clear();
  const a = await calc('integrate(x^2, 0, 1)');
  const b = await calc('integrate(e^(-x^2), 0, ∞)');
  check('DI04', '∫₀¹ x² = ' + a.line + ', ∫₀^∞ e^(−x²) = ' + b.line, /^1\/3( ≈|$)/.test(String(a.line)) && /^√\(?π\)?\s*\/\s*2/.test(String(b.line)), { a, b });
  const c = await calc('integrate(y, 0, x, y)');
  check('DI05', '∫₀ˣ y dy = ' + c.line, /x²\s*\/\s*2|0\.5\s*×?\s*x²|x\^2\s*\/\s*2/.test(String(c.line)), c);
  const d = await calc('integrate(sin(x))');
  check('DI06', '∫ sin x dx = ' + d.line, /cos\(x\)/.test(String(d.line)) && /\+ C|C −|C -/.test(String(d.line)), d);
  check('DI--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
