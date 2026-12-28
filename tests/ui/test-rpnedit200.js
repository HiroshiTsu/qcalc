// QCalc 2.0.0 (0-C, the review of 12-06): RPN while a line of the history is edited (the band "Editing #1"): an operation key ended
// nothing, put the expression onto the stack as a new value and made a new line, and the band stayed. Now the keys type as on any
// calculator, and ENTER ends the editing.
//   RE01 RPN on, #1 = 2 + 3 and 7 on the stack; Edit expression of #1; × and 2 → the field "2 + 3×2" (no new line, the band there, the stack
//        as it was); x↔y and Drop do not take the field (Drop takes 7, X of the stack, away)
//   RE02 ENTER → #1 is 2 + 3×2 = 8 (edited in place), the band gone, no new line, nothing put on the stack
//   RE--  no page errors
// Usage: node test-rpnedit200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('re')) return; sessionStorage.setItem('re', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, rpn: true }));
      localStorage.setItem('qalc.history', JSON.stringify([{ expr: '2 + 3', result: '5', base: 10, n: 1, t: 1764900001000 }])); localStorage.setItem('qalc.histno', '1');
      localStorage.setItem('qalc.rpn', JSON.stringify({ stack: [{ v: '7' }] }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(700);
  const press = (text) => page.evaluate((text) => { const b = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === text); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }, text);
  const btn = (i) => page.evaluate((i) => { const b = document.querySelectorAll('#rpnstack .rpn-b')[i]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }, i);
  const state = () => page.evaluate(() => ({ field: document.getElementById('expr').value, band: !document.getElementById('hist-edit').hidden, hist: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').map((h) => [h.n, h.expr, h.result]),
    stack: (JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '{"stack":[]}').stack || []).map((x) => x.v) }));
  await page.locator('#history > .h-item').last().locator('.h-more').click(); await sleep(500);
  await page.locator('#sheet.open button', { hasText: 'Edit expression' }).click(); await sleep(600);
  const s0 = await state();
  await press('×'); await sleep(300); await press('2'); await sleep(300);
  const s1 = await state();
  await btn(0); await sleep(600); await btn(1); await sleep(600);
  const s2 = await state();
  check('RE01', 'editing #1: × and 2 type "2 + 3×2" (no new line, the band there, the stack 7); x↔y and Drop do not take the field (Drop takes the 7)',
    s0.band && s0.field === '2 + 3' && s1.band && s1.field.replace(/\s/g, '') === '2+3×2' && s1.hist.length === 1 && s1.stack.join() === '7' && s2.band && s2.field === s1.field && s2.hist.length === 1 && s2.stack.length === 0, { s0, s1, s2 });
  await press('ENTER'); await sleep(1800);
  const s3 = await state();
  check('RE02', 'ENTER: #1 = 2 + 3×2 = 8 in place, the band gone, no new line, nothing on the stack', !s3.band && s3.stack.length === 0 && s3.hist.length === 1 && s3.hist[0][0] === 1 && s3.hist[0][1].replace(/\s/g, '') === '2+3×2' && s3.hist[0][2] === '8' && s3.field === '', { s3, s2stack: s2.stack });
  check('RE--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
