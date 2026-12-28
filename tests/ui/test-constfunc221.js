// QCalc 2.2.1 (NG-354): a function saved in "Your variables and functions" without x, y or z had no argument: with 100 + 10%, f(3) was f × 3 = 330, without a word (2.2.0 too).
//   CF01 100 + 10% and n^2: "Enter a function of x", nothing saved, what was typed stays     CF02 x^2 + y is saved; its expression changed to 5 is refused and it stays
//   CF--  no page errors
// Usage: node tests/ui/test-constfunc221.js http://127.0.0.1:8787/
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
  await page.evaluate(() => document.getElementById('varsbtn').click()); await sleep(900);
  const P = page.locator('.panel.open').last(), save = P.locator('button', { hasText: 'Save function' });
  const expr = P.locator('input[placeholder^="e.g. pi*x^2"]'), name = P.locator('input[placeholder="e.g. hyp"]');
  const toast = () => page.evaluate(() => document.getElementById('toast').textContent), list = () => P.innerText();
  const put = async (n, e) => { await name.fill(n); await expr.fill(e); await save.click(); await sleep(900); return { toast: await toast(), kept: await expr.inputValue(), list: await list() }; };
  const a = await put('qcf', '100 + 10%'), b = await put('qcf', 'n^2');
  check('CF01', '100 + 10% and n^2: "Enter a function of x", not saved, still in the field', [a, b].every((r) => /Enter a function of x/.test(r.toast) && !/qcf\(/.test(r.list)) && a.kept === '100 + 10%' && b.kept === 'n^2', { a, b });
  const c = await put('qcf', 'x^2 + y'); for (let i = 0; i < 50 && !/qcf\(x, y\)/.test(c.list); i++) { await sleep(200); Object.assign(c, { toast: await toast(), kept: await expr.inputValue(), list: await list() }); }
  await P.locator('.dv-row', { hasText: 'qcf' }).first().locator('button').last().click(); await sleep(400);
  await page.locator('#sheet.open button', { hasText: 'Change the expression' }).click(); await sleep(400);
  await page.locator('#sheet.open .sheet-input').fill('5'); await page.locator('#sheet.open button.accent').click(); await sleep(900);
  const d = { toast: await toast(), list: await list() };
  check('CF02', 'x^2 + y is saved; changed to 5: refused, and it stays', /Saved/.test(c.toast) && c.kept === '' && /qcf\(x, y\)/.test(c.list) && /Enter a function of x/.test(d.toast) && /qcf\(x, y\)[\s\S]*x\^2 \+ y/.test(d.list), { c, d });
  await fetch(BASE + 'engine', { method: 'POST', body: JSON.stringify({ id: 1, cmd: 'delete_def', kind: 'function', name: 'qcf' }) }).catch(() => null);
  check('CF--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(`${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
