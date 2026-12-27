// 200,000-digit answers on the page, with the engine (fix/hp200k-freeze, 2.2.0; the owner's phone, 2.1.1, 12-19: precision 200,000,
// 585((896^2.5)/(555√(5565)))√(85) gave #18; "#18 =" froze the app, and so did dragging the answer or the history). The page's thread
// is watched with the long tasks it reports: the engine works in its own process, so whatever the engine takes, the page must never
// stop answering a finger for long. 2.1.1 spent 32 s in one task on "#1 =" here (a pattern of the notes on the input, "!!").
//   HP01 = of the owner's expression: a line of 200,000 digits, no task of the page longer than LONG ms
//   HP02 #1 typed (its preview) and =: the digits of #1, no task longer than LONG ms                         (2.1.1: 32 s)
//   HP03 #1 + #2: a third line, twice the value, no task longer than LONG ms
//   (#1 has no exact form: the page sends its 200,000 digits with their uncertainty, ± half of the last digit (2.0.0, 0-B), so the
//   answer of #1 has the same digits but the last one, and #1 + #2 the same as 2 × #1 but the last two: honest, not a loss here)
//   HP04 the app started again with the 3 lines: the history read, the page ready, no task longer than LONG ms
//   HP05 a finger dragging the history up and down and the answer sideways, the page slowed down 4 times (like a phone): the longest
//        gap between two frames and the longest task under LONG ms
//   HP--  no page errors
// Usage: node tests/ui/test-hp200k.js http://127.0.0.1:8787/      exit code 0 only when every item passed
//   (the engine under qemu: QCALC_TIME_LIMIT=240, the engine's time limit in seconds; the page's limits do not change)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const EXPR = '585((896^2.5)/(555√(5565)))√(85)';
const LONG = 1000, TIME_LIMIT = Number(process.env.QCALC_TIME_LIMIT) || 120;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const check = (id, name, ok, info) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(info).slice(0, 500))); };
const errors = [];
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, locale: 'ja-JP', hasTouch: true, isMobile: true });
  await ctx.addInitScript((tl) => {
    try {
      if (!localStorage.getItem('hp.init')) {
        localStorage.clear(); localStorage.setItem('hp.init', '1');
        localStorage.setItem('qalc.lang', '"ja"'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.moved112', 'true');
        localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
        localStorage.setItem('qalc.settings', JSON.stringify({ precision: 200000, time_limit: tl }));
      }
    } catch (e) { }
    // (the tasks of the page's thread longer than 50 ms, from the start)
    window.__lt = [];
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true }); } catch (e) { }
  }, TIME_LIMIT);
  let page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(e.message));
  const ready = async () => {
    await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
    await sleep(1500);
  };
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const longest = () => page.evaluate(() => { const a = window.__lt.slice(); window.__lt = []; return a.length ? Math.max(...a) : 0; });
  const calc = async (s) => {
    const n0 = (await hist()).length;
    await page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
    await sleep(600); // (the preview of the input is worked out meanwhile)
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    await page.waitForFunction((n0) => { try { const t = localStorage.getItem('qalc.history'); const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return JSON.parse(j).length > n0; } catch (e) { return false; } },
      n0, { timeout: (TIME_LIMIT + 60) * 1000, polling: 100 });
    await sleep(1500);
    return (await hist()).pop();
  };
  const digits = (s) => String(s).split(/ ≈ /).pop().replace(/[^0-9]/g, '');
  try {
    await page.goto(BASE + '?pro=all'); await ready(); await longest();
    const a = await calc(EXPR); const lt1 = await longest();
    check('HP01', '= of ' + EXPR + ': ' + digits(a.result).length + ' digits, the longest task ' + lt1 + ' ms', digits(a.result).length >= 200000 && lt1 < LONG, { lt1, len: digits(a.result).length });
    const b = await calc('#1'); const lt2 = await longest();
    const da = digits(a.result), db = digits(b.result);
    check('HP02', '#1 (its preview) and =: ' + db.length + ' digits, those of #1, the longest task ' + lt2 + ' ms (2.1.1: 32 s)', db.length >= 199999 && da.startsWith(db) && lt2 < LONG, { lt2, len: db.length, tail: [da.slice(-12), db.slice(-12)] });
    const c = await calc('#1 + #2'); const lt3 = await longest();
    // (2 × #1 worked out here with BigInt, from the digits of #1: 3130471.7… has 7 digits before the point, 2 × it too)
    const twice = (2n * BigInt(da)).toString(), dc = digits(c.result);
    check('HP03', '#1 + #2: ' + dc.length + ' digits, 2 × #1, the longest task ' + lt3 + ' ms', dc.length >= 199998 && twice.startsWith(dc) && lt3 < LONG, { lt3, len: dc.length });
    await page.close(); page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(e.message));
    const t0 = Date.now(); await page.goto(BASE + '?pro=all'); await ready(); const tReady = Date.now() - t0; const lt4 = await longest();
    const shown = await page.evaluate(() => (document.getElementById('history').textContent || '').length);
    check('HP04', 'started again with the 3 lines: ready in ' + tReady + ' ms, ' + shown + ' characters in the history, the longest task ' + lt4 + ' ms', (await hist()).length === 3 && shown > 400000 && lt4 < LONG, { lt4, shown });
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const drag = async (sel, dx, dy) => {
      const box = await page.evaluate((sel) => { const e = document.querySelector(sel); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + Math.min(r.height / 2, 60) }; }, sel);
      await page.evaluate(() => { window.__gap = 0; let last = performance.now(); window.__run = true; const f = (t) => { window.__gap = Math.max(window.__gap, t - last); last = t; if (window.__run) requestAnimationFrame(f); }; requestAnimationFrame(f); });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x, y: box.y }] });
      for (let i = 1; i <= 15; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: box.x + dx * i, y: box.y + dy * i }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await sleep(1500);
      return page.evaluate(() => { window.__run = false; return Math.round(window.__gap); });
    };
    const gaps = [await drag('#history', 0, 20), await drag('#history', 0, -20), await drag('#preview', -15, 0)];
    const lt5 = await longest();
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    check('HP05', 'dragging the history and the answer (4 times slower): the longest frame gap ' + Math.max(...gaps) + ' ms, the longest task ' + lt5 + ' ms', Math.max(...gaps) < LONG && lt5 < LONG, { gaps, lt5 });
  } catch (e) { failed++; console.log('FAIL HP??  ' + String(e && e.stack || e).slice(0, 500)); }
  check('HP--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  console.log(JSON.stringify({ passed, failed }));
  await browser.close();
  process.exitCode = failed === 0 && passed === 6 ? 0 : 1;
})();
