// (2.1.0, fix/giac-stop, B-10 M02: ChatGPT's review of 12-13) "Calculating… (tap here to stop)" while Giac works out a line: Giac was
// not stopped, and its answer came into the history after the stop. On the app's page with the test server's engine and Giac; Giac's
// reply held back 4 s on the page (as the review's 模擬: its requests sent late), so that the stop comes while it works.
//   GS01 7 = 7, then laplace(sin(t), t, s) and the stop while Giac works: no line, "The calculation was stopped", Giac asked to stop
//        (it was not: its answer 1/(s² + 1) came as a line)
//   GS02 after it: ans + 1 = 8 (ans is still 7), and laplace(sin(t), t, s) again without a stop: its line as before
//   GS03 5, then an integral whose exact form Giac gives after the engine's decimal (integrate(x^4 (1 − x)^5, 0, 1): the engine's decimal
//        kept as ans first): stopped while Giac works: no line, and ans + 0 = 5 (ans as before this =)
//   GS--  no page errors
// Usage: node tests/ui/test-giacstop210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('gs')) return; sessionStorage.setItem('gs', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, angle: 'rad' }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await page.waitForFunction(() => window.QalcDev && window.QalcDev.giacPresent && window.QalcDev.giacPresent(), null, { timeout: 30000 });
  // Giac's requests held back (hold: ms) and its stops counted
  await page.evaluate(() => {
    const D = window.QalcDev, send = D.giacSend.bind(D), cancel = D.giacCancel.bind(D);
    window.__gs = { hold: 0, cancels: 0, sent: 0 };
    D.giacSend = (line) => { window.__gs.sent++; const ms = window.__gs.hold; if (ms) setTimeout(() => send(line), ms); else send(line); };
    D.giacCancel = () => { window.__gs.cancels++; cancel(); };
  });
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((h) => [h.expr, h.result]); });
  const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < (ms || 60000);) { if (await f()) return true; await sleep(100); } return false; };
  const type = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const key = (k) => page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k);
  const busy = () => page.evaluate(() => /Calculating|Stopping/.test(document.getElementById('preview').textContent));
  const msg = () => page.evaluate(() => (document.getElementById('msg') || {}).textContent || '');
  // e worked out: a line added (its [expr, result]) or the message when none came
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await type(e); await sleep(300); await key('=');
    await until(async () => (await hist()).length > n0 || (!(await busy()) && (await msg())));
    await sleep(400);
    const h = await hist(), m = await msg();
    await key('AC'); await sleep(200);
    return { line: h.length > n0 ? h[h.length - 1] : null, msg: m };
  };
  // e with Giac held back, stopped once Giac was asked: then waited until Giac's reply has surely come (hold + 3 s)
  const stopped = async (e, hold) => {
    const n0 = (await hist()).length;
    await page.evaluate((hold) => { window.__gs.hold = hold; window.__gs.sent0 = window.__gs.sent; window.__gs.cancels = 0; }, hold);
    await type(e); await sleep(300); await key('=');
    const asked = await until(() => page.evaluate(() => window.__gs.sent > window.__gs.sent0), 30000);
    await sleep(300);
    await page.evaluate(() => document.getElementById('preview').click());
    await until(async () => !(await busy()), hold + 30000);
    await sleep(hold + 3000);
    await page.evaluate(() => { window.__gs.hold = 0; });
    const h = await hist(), m = await msg(), cancels = await page.evaluate(() => window.__gs.cancels);
    await key('AC'); await sleep(200);
    return { asked, added: h.slice(n0), msg: m, cancels };
  };
  const a0 = await calc('7');
  const s1 = await stopped('laplace(sin(t), t, s)', 4000);
  check('GS01', 'stopped while Giac works: lines added ' + JSON.stringify(s1.added) + ', "' + s1.msg + '", Giac stopped ' + s1.cancels + ' time(s)',
    a0.line && a0.line[1] === '7' && s1.asked && s1.added.length === 0 && /stopped/.test(s1.msg) && s1.cancels > 0, { a0, s1 });
  const a1 = await calc('ans + 1');
  const a2 = await calc('laplace(sin(t), t, s)');
  check('GS02', 'after it: ans + 1 = ' + (a1.line && a1.line[1]) + '; laplace again: ' + JSON.stringify(a2.line),
    a1.line && a1.line[1] === '8' && a2.line && /s/.test(a2.line[1]) && /1/.test(a2.line[1]), { a1, a2 });
  const a5 = await calc('5');
  const s3 = await stopped('integrate(x^4 (1 − x)^5, 0, 1)', 4000);
  const a3 = await calc('ans + 0');
  check('GS03', 'the engine first, Giac after it, stopped: lines added ' + JSON.stringify(s3.added) + ', "' + s3.msg + '"; after 5: ans + 0 = ' + (a3.line && a3.line[1]),
    a5.line && s3.added.length === 0 && /stopped/.test(s3.msg) && a3.line && a3.line[1] === '5', { s3, a3 });
  check('GS--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
