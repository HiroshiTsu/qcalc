// (2.0.1, fix/ans-input) A line worked out from an approximate ans, used later. The engine's exact text of "ans + 1" after √2 was
// "ans + 1": #2, the line tapped and ans after the app started again were then the ans of that moment (√2, ans+1, 10, #2 gave 11).
//   AI01 √2, ans+1, 10, #2: 2.4142135623731 (≈), not 11
//   AI02 the text to insert of the line ans+1 names no ans: (√(2)) + 1
//   AI03 #2·1 after it: still 2.414… (not 12, from the ans of then)
//   AI04 the app started again (a new tab: a new engine), the newest line made from ans: ans × 1 → 1.414… (was 11, or "undefined"
//        when the newest line was ans itself)
//   AI05 a history saved by 2.0.0 with the text "ans + 1": #2 is its decimals, 2.4142135623731 (≈), not 11
//   AI07 the same history, a line shown "ans ≈ 2.414…" with the text "ans" (ans × 1): #3 is 2.414…, not 10
//   AI06 ans2 + 0: the line two before (10, after √2, ans+1, 10, 5)
//   AI--  no page errors
// Usage: node tests/ui/test-ansinput201.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, info) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(info === undefined ? '' : info).slice(0, 600));
}
const SAVED200 = [
  { n: 1, expr: 'sqrt(2)', result: '1.4142135623731', approx: true, input: '√(2)', base: 10 },
  { n: 2, expr: 'ans+1', result: '2.4142135623731', approx: true, input: 'ans + 1', base: 10 },
  { n: 3, expr: 'ans*1', result: 'ans ≈ 2.4142135623731', approx: false, input: 'ans', base: 10 }
];
async function open(browser, hist, errors) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, locale: 'en-US' });
  await ctx.addInitScript((hist) => {
    try {
      if (localStorage.getItem('ai201.init')) return;
      localStorage.clear();
      localStorage.setItem('ai201.init', '1');
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.moved112', 'true');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      if (hist) { localStorage.setItem('qalc.history', JSON.stringify(hist)); localStorage.setItem('qalc.histno', String(hist.length)); }
    } catch (e) { }
  }, hist || null);
  const P = { ctx, page: null };
  P.load = async () => {
    const old = P.page;
    P.page = await ctx.newPage();
    P.page.on('pageerror', (e) => errors.push(e.message));
    if (old) await old.close();
    await P.page.goto(BASE + '?pro=all');
    await P.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await sleep(800);
  };
  P.hist = () => P.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  P.calc = async (expr) => {
    const n0 = (await P.hist()).length;
    await P.page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
    await sleep(300);
    await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    await P.page.waitForFunction((n0) => { try { const t = localStorage.getItem('qalc.history'); const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return JSON.parse(j).length > n0; } catch (e) { return false; } }, n0, { timeout: 60000 });
    await sleep(700);
    return (await P.hist()).pop();
  };
  await P.load();
  return P;
}
// (the decimal of a result: after "≈" when the line shows its exact form too, √(2) + 1 ≈ 2.4142135623731)
const near = (r, v) => Math.abs(Number(String(r).split(/ ≈ /).pop().replace(/[^\d.eE+−-]/g, '').replace('−', '-')) - v) < 1e-12;
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const A = await open(browser, null, errors);
  await A.calc('sqrt(2)');
  const l2 = await A.calc('ans+1');
  await A.calc('10');
  const r1 = await A.calc('#2');
  check('AI01', '√2, ans+1, 10, #2: ' + r1.result, near(r1.result, 2.4142135623731) && r1.approx, { expr: r1.expr, result: r1.result, approx: r1.approx });
  const h2 = (await A.hist())[1];
  check('AI02', 'the text to insert of "ans+1": ' + JSON.stringify(h2.input), /^\(?√\(2\)\)? \+ 1$/.test(String(h2.input)), { l2: l2.result, input: h2.input });
  const r3 = await A.calc('#2*1');
  check('AI03', '#2·1 after it: ' + r3.result, near(r3.result, 2.4142135623731), { result: r3.result });
  // AI04: the newest line ans + 1, then the app started again
  await A.calc('ans+1-1-1'); // (ans = 2.414…: the newest line is made from ans again)
  await A.load();
  const r4 = await A.calc('ans*1');
  check('AI04', 'started again, the newest line made from ans: ans × 1 = ' + r4.result, near(r4.result, 1.4142135623731), { result: r4.result, newest: (await A.hist()).slice(-2).map((h) => [h.expr, h.input]) });
  // AI06
  await A.calc('10');
  await A.calc('5');
  const r6 = await A.calc('ans2+0');
  check('AI06', 'ans2 + 0 after 10, 5: ' + r6.result, String(r6.result) === '10', { result: r6.result });
  await A.ctx.close();
  // AI05
  const B = await open(browser, SAVED200, errors);
  await B.calc('10');
  const r5 = await B.calc('#2');
  await B.calc('10');
  check('AI05', 'saved by 2.0.0 with "ans + 1": #2 = ' + r5.result, near(r5.result, 2.4142135623731), { result: r5.result, approx: r5.approx });
  const r7 = await B.calc('#3');
  check('AI07', 'saved by 2.0.0, shown "ans ≈ 2.414…": #3 = ' + r7.result, near(r7.result, 2.4142135623731), { result: r7.result, approx: r7.approx });
  await B.ctx.close();
  check('AI--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
