// QCalc 2.3.0 (NG-352, NG-355), in the page with the engine.
//   OF01 a formula of one's own, C = 2πr: C and r are asked for (not πr), and C with r = 3 is 6π     OF02 F = m(a + b): m, a and b; F with 2, 3, 4 is 14
//   OF03 n₁ sinθ₁ = n₂ sinθ₂ asks for four quantities     MF01 the matrix form with 1:30 in its one cell is 1.5, not the row 1 to 30     OF-- no page errors
// Usage: node tests/ui/test-ownformula230.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }
(async () => {
  const browser = await chromium.launch(), page = await (await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' })).newPage(), errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(() => { for (const [k, v] of Object.entries({ lang: 'en', moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', tips: false, settings: { natural: false, auto_rates: false } })) localStorage.setItem('qalc.' + k, JSON.stringify(v)); });
  await page.goto(BASE + '?pro=all'); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
  await page.waitForFunction(() => { const row = document.querySelector('.panel.open .tool-row[data-tool="physics"]'); if (row) { row.click(); return true; } if (!document.querySelector('.panel.open')) window.qalcOpen('tools'); return false; }, null, { timeout: 20000, polling: 50 }); await sleep(900);
  const P = page.locator('.panel.open').last();
  await P.locator('.phys-sel').selectOption('own:new'); await sleep(300);
  const eq = P.locator('input[placeholder="e.g. F = m a"]');
  const run = async (f, vals) => {
    await eq.fill(f); await sleep(300);
    const names = await P.locator('.phys-find button').allInnerTexts();
    for (const [k, v] of Object.entries(vals)) await P.locator('input[aria-label="' + k + '"]').fill(v, { timeout: 3000 }).catch(() => null);
    await sleep(2500);
    return { names: names.join(' '), out: await P.locator('.geo-out-main').first().innerText({ timeout: 4000 }).catch(() => '') };
  };
  const a = await run('C = 2πr', { r: '3' }), b = await run('F = m(a + b)', { m: '2', a: '3', b: '4' }), c = await run('n1 sinθ1 = n2 sinθ2', {});
  check('OF01', 'C = 2πr: C and r; 18.84955592', a.names === 'C r' && /18\.8495/.test(a.out.replace(/\s/g, '')), a);
  check('OF02', 'F = m(a + b): F, m, a, b; 14', b.names === 'F m a b' && /= 14\b/.test(b.out), b);
  check('OF03', 'n1 sinθ1 = n2 sinθ2: four quantities', c.names === 'n1 θ1 n2 θ2', c);
  const cells = async (list) => page.evaluate(async (list) => {
    const w = (ms) => new Promise((r) => setTimeout(r, ms)), q = (s) => document.querySelector(s);
    for (const k of Object.keys(list)) { for (let i = 0; i < 40 && !q('.cf-box[data-k="' + k + '"]'); i++) await w(100); const x = q('.cf-box[data-k="' + k + '"]'); x.focus(); x.value = list[k]; x.dispatchEvent(new Event('input', { bubbles: true })); await w(200); }
    await w(2500); return (q('#cform .cf-res') || {}).textContent || '';
  }, list);
  await page.evaluate(async () => { for (let i = 0; i < 5 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 400)); } document.getElementById('tab-mat').click(); });
  await sleep(500); await page.locator('.key', { hasText: '▦' }).first().click(); await sleep(1000);
  const two = await cells({ c0_0: '1:30', c0_1: '2', c1_0: '3', c1_1: '4' });
  for (const n of [1, 1]) await page.evaluate((n) => { const b = [...document.querySelectorAll('.cf-size button')].filter((x) => /^[−-]$/.test(x.textContent.trim())); b.forEach((x) => x.click()); }, n);
  await sleep(500); const one = await cells({ c0_0: '1:30' });
  check('MF01', 'the matrix form: 1:30 is 1.5 in a cell beside others and in its only cell', /1\.5/.test(two) && !/7\s+8\s+9/.test(two) && /1\.5/.test(one) && !/7\s+8\s+9/.test(one), { two, one });
  check('OF--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(`${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
