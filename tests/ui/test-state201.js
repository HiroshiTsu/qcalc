// (2.0.1, fix/state-generation) The saved state with its generations, in the page with the engine (the test server):
//   ST01 the history of 2.0.0 (plain JSON, generation 0) is read; the next save gives it generation 1 (the mark before the JSON)
//   ST02 √2 with 200,000 digits (QCalc Pro): every digit as the independent integer square root (Python's math.isqrt), saved in the
//        history with its generation
//   ST03 the app started again (a new tab: a new engine, the same saved data): the same 200,000 digits from the saved history, the
//        generation not gone down
//   ST04 ans in the new engine (the page gives it the newest saved line again, set_ans; from 2.1.0 just before the first request that
//        uses ans): the same 200,000 digits
//   ST05 #2² from the saved line: 2 (the line keeps the engine's exact form √2, 1.16.0 fix/insert-exact)
//   ST--  no page errors
// Usage: node tests/ui/test-state201.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { execFileSync } = require('node:child_process');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, info) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(info === undefined ? '' : info).slice(0, 600));
}
const DIGITS = 200000;
// (the reference: the integer square root of 2 × 10^400000, rounded to 200,000 digits, as tests/phase4/precision.sh)
const REF = execFileSync('python3', ['-c', 'import math,sys\nsys.set_int_max_str_digits(500000)\nv=str((math.isqrt(2*10**400000)+5)//10)\nprint((v[0]+"."+v[1:]).rstrip("0"))'], { maxBuffer: 1 << 24 }).toString().trim();
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, locale: 'en-US' });
  await ctx.addInitScript(() => {
    // (the lines to the engine noted: set_ans after the start)
    window.__sent = [];
    let dev;
    Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => {
      dev = v; const send = v.send.bind(v);
      v.send = (line) => { try { const o = JSON.parse(line); window.__sent.push({ cmd: o.cmd, n: line.length }); } catch (e) { } send(line); };
    } });
    try {
      if (localStorage.getItem('st201.init')) return;
      localStorage.clear();
      localStorage.setItem('st201.init', '1');
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.moved112', 'true');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, precision: 200000 }));
      // (a history as 2.0.0 saved it: plain JSON)
      localStorage.setItem('qalc.history', JSON.stringify([{ n: 1, expr: '6 × 7', result: '42' }]));
      localStorage.setItem('qalc.histno', '1');
    } catch (e) { }
  });
  let page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  const ready = () => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  const raw = () => page.evaluate(() => localStorage.getItem('qalc.history'));
  const unmark = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
  const genOf = (t) => (t && t.charCodeAt(0) === 1 ? Number(t.slice(2, t.indexOf('\u0001', 2))) : 0);
  const hist = async () => JSON.parse(unmark(await raw()) || '[]');
  const calc = async (expr, n0, ms) => {
    await page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
    await sleep(300);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    await page.waitForFunction((n0) => { try { const t = localStorage.getItem('qalc.history'); const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return JSON.parse(j).length > n0; } catch (e) { return false; } }, n0, { timeout: ms || 180000 });
    await sleep(800);
    return (await hist()).pop();
  };
  await page.goto(BASE + '?pro=all');
  await ready(); await sleep(800);
  // ST01
  const shown = await page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => x.textContent.replace(/\s+/g, ' ').trim()).join(' / '));
  const before = await raw();
  const a = await calc('sqrt(2)', 1, 240000);
  const after = await raw();
  check('ST01', 'the history of 2.0.0 (plain JSON) read; saved again with generation 1', genOf(before) === 0 && /42/.test(shown) && after.charCodeAt(0) === 1 && genOf(after) >= 1 && (await hist())[0].result === '42',
    { shown: shown.slice(0, 80), before: before.slice(0, 40), mark: JSON.stringify(after.slice(0, 6)), gen: genOf(after) });
  // ST02
  const norm = (s) => String(s || '').replace(/[^0-9.]/g, '');
  const r2 = norm(a.result);
  check('ST02', '√2 with 200,000 digits (' + (r2.length - 1) + ' digits saved): every digit as math.isqrt', a.expr && r2 === REF && r2.length - 1 === DIGITS,
    { expr: a.expr, head: r2.slice(0, 30), tail: r2.slice(-20), ref: REF.slice(-20), n: r2.length, refn: REF.length });
  // ST03
  const g1 = genOf(await raw());
  const old = page;
  page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await old.close();
  await page.goto(BASE + '?pro=all'); await ready(); await sleep(1500);
  const h3 = await hist(), g3 = genOf(await raw());
  const last = h3[h3.length - 1] || {};
  check('ST03', 'loaded again: the 200,000 digits from the saved history, generation ' + g1 + ' → ' + g3, norm(last.result) === REF && g3 >= g1,
    { n: norm(last.result).length, g1, g3 });
  // ST04
  // ((2.1.0, fix/ans-restore, MEDIUM-1) the set_ans of √2 (an approximate line with an exact form) goes just before the first request
  // that uses ans, not at the start: read after "ans")
  const b = await calc('ans', h3.length, 240000);
  const sent = await page.evaluate(() => window.__sent.filter((x) => x.cmd === 'set_ans' || x.cmd === 'init'));
  const r4 = norm(b.result);
  check('ST04', 'ans in the new engine (' + JSON.stringify(sent) + '): the same ' + (r4.length - 1) + ' digits', r4 === REF && sent.some((x) => x.cmd === 'set_ans'),
    { expr: b.expr, tail: r4.slice(-20), n: r4.length });
  // ST05
  const c = await calc('#2^2', h3.length + 1, 240000);
  check('ST05', '#2² from the saved line: ' + c.result, norm(c.result) === '2', { expr: c.expr, result: String(c.result).slice(0, 40), approx: c.approx });
  check('ST--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
