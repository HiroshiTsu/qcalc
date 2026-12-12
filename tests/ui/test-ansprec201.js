// (2.0.1, fix/ans-precision, D-012) ans after the app started again (a new tab: a new engine, the same saved data), with the digits
// of its line: the page sends them with set_ans (no more than the precision allowed now).
//   AP01 QCalc Pro, precision 200,000: √2, started again: ans has the same 200,000 digits (math.isqrt), set_ans sent 200,000
//   AP02 1/3 (the default precision), started again: ans × 3 = 1, exact
//   AP03 √2 with the default precision (15), started again: ans = 1.4142135623731 as √2 was shown, ans² = 2
//   AP04 the free version (precision 1,000, its most): √2, started again: ans has the same 1,000 digits, set_ans sent 1,000
//   AP05 a line of 200,000 digits saved with QCalc Pro, the app started again without it (free): set_ans with 1,000, ans has 1,000
//        right digits, no time limit reached, no error
//   AP--  no page errors
// Usage: node tests/ui/test-ansprec201.js http://127.0.0.1:8787/
const { chromium } = require('playwright');
const { execFileSync } = require('node:child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, info) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(info === undefined ? '' : info).slice(0, 600));
}
const sqrt2 = (n) => execFileSync('python3', ['-c', 'import math,sys\nsys.set_int_max_str_digits(500000)\nn=' + n + '\nv=str((math.isqrt(2*10**(2*n))+5)//10)\nprint((v[0]+"."+v[1:]).rstrip("0"))'], { maxBuffer: 1 << 24 }).toString().trim();
const REF200K = sqrt2(200000), REF1K = sqrt2(1000);
const errors = [];
// a context with the settings given; tabs opened in it share the saved data, each tab with an engine of its own
async function context(browser, settings) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, locale: 'en-US' });
  await ctx.addInitScript((settings) => {
    // (the lines to the engine noted: set_ans after the start)
    window.__sent = [];
    let dev;
    Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => {
      dev = v; const send = v.send.bind(v);
      v.send = (line) => { try { const o = JSON.parse(line); window.__sent.push({ cmd: o.cmd, precision: o.precision }); } catch (e) { } send(line); };
    } });
    try {
      if (localStorage.getItem('ap201.init')) return;
      localStorage.clear();
      localStorage.setItem('ap201.init', '1');
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.moved112', 'true');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(settings));
    } catch (e) { }
  }, settings);
  const T = { ctx, page: null };
  T.open = async (pro) => {
    const old = T.page;
    T.page = await ctx.newPage();
    T.page.on('pageerror', (e) => errors.push(e.message));
    if (old) await old.close();
    await T.page.goto(BASE + (pro ? '?pro=all' : '?pro=play'));
    await T.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await sleep(1500);
  };
  T.hist = () => T.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  T.sent = () => T.page.evaluate(() => window.__sent.filter((x) => x.cmd === 'set_ans'));
  T.calc = async (expr) => {
    const n0 = (await T.hist()).length;
    await T.page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
    await sleep(300);
    await T.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    await T.page.waitForFunction((n0) => { try { const t = localStorage.getItem('qalc.history'); const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return JSON.parse(j).length > n0; } catch (e) { return false; } }, n0, { timeout: 240000 });
    await sleep(700);
    const h = (await T.hist()).pop();
    return { expr: h.expr, result: String(h.result), approx: h.approx, prec: h.prec, msg: await T.page.evaluate(() => (document.getElementById('msg') || {}).textContent || '') };
  };
  return T;
}
const digits = (s) => String(s).split(/ ≈ /).pop().replace(/[^0-9.]/g, '');
(async () => {
  const browser = await chromium.launch();
  // AP01
  let T = await context(browser, { natural: false, auto_rates: false, precision: 200000 });
  await T.open(true);
  await T.calc('sqrt(2)');
  await T.open(true);
  let s = await T.sent(), r = await T.calc('ans');
  check('AP01', 'Pro, 200,000 digits: √2, started again: ans ' + (digits(r.result).length - 1) + ' digits; set_ans ' + JSON.stringify(s), digits(r.result) === REF200K && s.length === 1 && s[0].precision === 200000,
    { tail: digits(r.result).slice(-16), n: r.result.length });
  await T.ctx.close();
  // AP02, AP03
  T = await context(browser, { natural: false, auto_rates: false });
  await T.open(true);
  await T.calc('1/3');
  await T.open(true);
  r = await T.calc('ans*3');
  check('AP02', '1/3, started again: ans × 3 = ' + r.result + (r.approx ? ' (≈)' : ' (exact)'), r.result === '1' && !r.approx, r);
  // (the newest line √2 itself: a line "ans" made from it is fix/ans-input's case, not this branch's)
  const b1 = await T.calc('sqrt(2)');
  await T.open(true);
  const a1 = await T.calc('ans'), a2 = await T.calc('ans^2');
  check('AP03', 'the default precision: √2 = ' + b1.result + '; started again: ans ' + a1.result + ', ans² ' + a2.result, a1.result === b1.result && digits(a1.result) === '1.4142135623731' && digits(a2.result) === '2', { b1, a1, a2 });
  await T.ctx.close();
  // AP04
  T = await context(browser, { natural: false, auto_rates: false, precision: 1000 });
  await T.open(false);
  const f1 = await T.calc('sqrt(2)');
  await T.open(false);
  s = await T.sent(); r = await T.calc('ans');
  check('AP04', 'free, 1,000 digits: √2 (' + (digits(f1.result).length - 1) + '), started again: ans ' + (digits(r.result).length - 1) + ' digits; set_ans ' + JSON.stringify(s),
    digits(f1.result) === REF1K && digits(r.result) === REF1K && s.length === 1 && s[0].precision === 1000, { tail: digits(r.result).slice(-12) });
  await T.ctx.close();
  // AP05
  T = await context(browser, { natural: false, auto_rates: false, precision: 200000 });
  await T.open(true);
  const p1 = await T.calc('sqrt(2)');
  await T.open(false); // (the same saved data, without QCalc Pro: 1,000 digits at most)
  s = await T.sent(); r = await T.calc('ans');
  check('AP05', 'a line of 200,000 digits (prec ' + p1.prec + '), started again without Pro: set_ans ' + JSON.stringify(s) + ', ans ' + (digits(r.result).length - 1) + ' digits, right',
    s.length === 1 && s[0].precision === 1000 && REF200K.startsWith(digits(r.result).slice(0, -1)) && digits(r.result).length - 1 >= 1000 && !/time limit|制限時間/.test(r.msg), { tail: digits(r.result).slice(-12), msg: r.msg });
  await T.ctx.close();
  check('AP--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
