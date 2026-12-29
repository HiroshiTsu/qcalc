// QCalc 2.2.1 (fix/review7-it, CW-3 of the reviewer's whole review of 12-21): a line of the tools of IT (sets, logic) made with = while
// it.js is still loading, and the field typed meanwhile, on the app's page (Chromium, the test server). it.js is held back 2.5 s by the
// test (a phone loads it slowly the first time), so that there is time to type.
//   IW01 {1, 2} ∪ {3} and =, then 789 typed (all selected first) while it.js loads: the line goes into the history, 789 stays in the field
//        (it was emptied: itCommit emptied the field after the load whatever was typed)
//   IW02 the same with 1+2 typed, then 789, then {1, 2} ∪ {3} again (the same text as the line): the field keeps what was typed (an edit,
//        though the same text)
//   IW03 control: nothing typed meanwhile: the line goes in and the field is emptied, as before
//   IW--  no page errors
// Usage: node tests/ui/test-itwait221.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 800) : ''));
}
async function open(browser) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('iw')) return; sessionStorage.setItem('iw', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.tips', 'false');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, keep_eq: false }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  // (it.js held back, as on a phone the first time)
  await page.route(/\/it\.js(\?|$)/, async (route) => { await sleep(2500); await route.continue(); });
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(500);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const field = () => page.evaluate(() => document.getElementById('expr').value);
  // the line typed and = (as a person: the keyboard into the field, the key = of the page)
  const enter = async (text) => {
    await page.focus('#expr'); await page.keyboard.press('Control+A'); await page.keyboard.type(text);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '='); k.click(); });
  };
  const typeAll = async (text) => { await page.focus('#expr'); await page.keyboard.press('Control+A'); await page.keyboard.type(text); };
  const waitLine = async (n0) => { for (let i = 0; i < 150 && (await hist()).length === n0; i++) await sleep(100); await sleep(400); return hist(); };
  return { ctx, page, hist, field, enter, typeAll, waitLine };
}
(async () => {
  const browser = await chromium.launch();
  {
    const P = await open(browser);
    await P.enter('{1, 2} ∪ {3}'); await sleep(200);
    await P.typeAll('789');
    const h = await P.waitLine(0);
    const f = await P.field();
    check('IW01', '{1, 2} ∪ {3} =, then 789 typed while it.js loads: the line in the history, 789 in the field', h.length === 1 && /\{1, 2, 3\}/.test(h[0].result || '') && f === '789', { lines: h.map((x) => [x.expr, x.result]), field: f });
    await P.ctx.close();
  }
  {
    const P = await open(browser);
    await P.enter('{1, 2} ∪ {3}'); await sleep(200);
    await P.typeAll('1+2'); await P.typeAll('789'); await P.typeAll('{1, 2} ∪ {3}');
    const h = await P.waitLine(0);
    const f = await P.field();
    check('IW02', '1+2, 789, then the same {1, 2} ∪ {3} typed while it.js loads: the field keeps what was typed', h.length === 1 && f === '{1, 2} ∪ {3}', { lines: h.map((x) => [x.expr, x.result]), field: f });
    await P.ctx.close();
  }
  {
    const P = await open(browser);
    await P.enter('{1, 2} ∪ {3}');
    const h = await P.waitLine(0);
    const f = await P.field();
    check('IW03', 'control: nothing typed meanwhile: the line in the history, the field emptied', h.length === 1 && f === '', { lines: h.map((x) => [x.expr, x.result]), field: f });
    await P.ctx.close();
  }
  check('IW--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exitCode = failed || passed !== 4 ? 1 : 0;
})().catch((e) => { console.error(e); process.exitCode = 1; });
