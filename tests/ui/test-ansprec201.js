// (2.0.1, fix/ans-precision, D-012) ans after the app started again (a new tab: a new engine, the same saved data), with the digits
// of its line: the page sends them with set_ans (no more than the precision allowed now).
//   AP01 QCalc Pro, precision 200,000: √2, started again: ans has the same 200,000 digits (math.isqrt), set_ans sent 200,000
//   AP02 1/3 (the default precision), started again: ans × 3 = 1, exact
//   AP03 √2 with the default precision (15), started again: ans = 1.4142135623731 as √2 was shown, ans² = 2
//   AP04 the free version (precision 1,000, its most): √2, started again: ans has the same 1,000 digits, set_ans sent 1,000
//   AP05 a line of 200,000 digits saved with QCalc Pro, the app started again without it (free): set_ans with 1,000, ans has 1,000
//        right digits, no time limit reached, no error
//   ((2.1.0, fix/ans-restore, MEDIUM-1 of the review of 12-12) an approximate line with an exact form (√2, e^π) gives its ans when ans
//   is first used (set_ans sent then, not at the start): AP01, AP04 and AP05 read what was sent after "ans", not before)
//   AP06 e^π with 200,000 digits, started again: the first 1 + 1 within 1 s (no set_ans at the start); then ln(ans) the same as
//        before a restart (π, 200,000 digits, from the exact form e^π with the line's digits; when that takes longer than the 15 s of
//        set_ans, as under qemu, from the line's decimal sent after it)
//   AP07 ln 2 with 200,000 digits (no exact form, its text too long to keep), started again: the first 1 + 1 within 1 s; ans has the
//        line's 200,000 digits (until 2.1.0: "undefined")
//   AP08 √2 with 200,000 digits, started again: ans² as before a restart
//   AP09 the free version: ln 2 with 1,000 digits, started again: ans has the line's 1,000 digits
//   (AP01-AP09: the app keeps no ans of its own for its next start, as when it kept none (a value over 500,000 characters) or the
//   saved one was not taken: the page gives it. AP10, AP11: as the phone does it, Engine.java gives the engine the ans it kept
//   (SharedPreferences, the test server with localStorage qalc.dev.app) before the page starts; the page sends nothing)
//   AP10 e^π with 200,000 digits and the ans the app kept, started again: the engine ready and the first 1 + 1 within 1 s, no set_ans
//        from the page; ln(ans) the same as before a restart
//   AP11 ln 2 with 200,000 digits and the ans the app kept, started again: ans has the line's digits, no set_ans from the page
//   AP12 the ans the app kept, the newest line edited in place (2 + 3 to 2 + 4), started again: ans 6, the edited line's (until 2.1.0:
//        5, the ans the app kept from the calculation before the edit)
//   ((2.1.0, fix/ans-later, LOW-4 of the review of 12-13) an = whose answer is not kept in the history (sqrt( with no argument, 1/0):
//   the engine takes it as ans all the same)
//   AP13 √2, started again (its ans held back until ans is used), the first = an error (sqrt(): no line; then ans² = 2 (until 2.1.0: the
//        held-back ans was dropped when = was sent, and ans was √())
//   AP14 the ans the app kept: 2 + 3 = 5, then 1/0 (no line), then ans × 2 = 10 (until 2.1.0: 1/0 × 2); started again: ans 10
//   AP--  no page errors
// Usage: node tests/ui/test-ansprec201.js http://127.0.0.1:8787/
//   (the engine under qemu: QCALC_TIME_LIMIT=240 for the time limit of the app in seconds, e^π with 200,000 digits takes longer
//   than the 20 s it has by default)
const ARGS = require('../lib/testrun.cjs');
const { bare } = require('../lib/sent.cjs');
const { chromium } = require('playwright');
const { execFileSync } = require('node:child_process');
const BASE = ARGS.base(8787);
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
const TIME_LIMIT = Number(process.env.QCALC_TIME_LIMIT) || 0;
async function context(browser, settings, app) {
  if (TIME_LIMIT) settings = Object.assign({ time_limit: TIME_LIMIT }, settings);
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, locale: 'en-US' });
  await ctx.addInitScript(({ settings, app }) => {
    // (the lines to the engine noted: set_ans after the start)
    window.__sent = [];
    // ((2.1.0, fix/test-waits) the requests to the engine without their answer yet: the start waited for until there are none (1.5 s was
    // too short with the engine under qemu, and the first 1 + 1 of AP06 and AP07 waited behind the start's requests)
    window.__open = new Set();
    let qb;
    Object.defineProperty(window, 'QalcBridge', { configurable: true, get: () => qb, set: (b) => {
      qb = b; const rt = b.receiveText, rv = b.receive;
      b.receiveText = (t) => { try { const o = JSON.parse(t); if (o && o.id !== undefined) window.__open.delete(o.id); } catch (e) { } return rt(t); };
      b.receive = (r) => { if (r && r.id !== undefined) window.__open.delete(r.id); return rv(r); };
    } });
    let dev;
    Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => {
      dev = v; const send = v.send.bind(v);
      v.send = (line) => { try { const o = JSON.parse(line); if (o && o.id !== undefined) window.__open.add(o.id); window.__sent.push({ cmd: o.cmd, precision: o.precision, expr: typeof o.expr === 'string' ? o.expr.slice(0, 24) + (o.expr.length > 24 ? '…' + o.expr.length : '') : undefined }); } catch (e) { } send(line); };
    } });
    try {
      if (localStorage.getItem('ap201.init')) return;
      localStorage.clear();
      localStorage.setItem('ap201.init', '1');
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.moved112', 'true');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(settings));
      if (app) localStorage.setItem('qalc.dev.app', app); // (AP10, AP11: the ans the app keeps, tests/server/dev.js)
    } catch (e) { }
  }, { settings, app });
  const T = { ctx, page: null };
  T.open = async (pro) => {
    const old = T.page;
    T.page = await ctx.newPage();
    T.page.on('pageerror', (e) => errors.push(e.message));
    if (old) await old.close();
    const t0 = Date.now();
    await T.page.goto(BASE + (pro ? '?pro=all' : '?pro=play'));
    await T.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    T.readyMs = Date.now() - t0; // (the page loaded and the engine started: init answered)
    const quiet = () => T.page.waitForFunction(() => window.__open && window.__open.size === 0, null, { timeout: 120000, polling: 100 });
    await quiet(); await sleep(400); await quiet();
  };
  T.hist = () => T.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  T.sent = () => T.page.evaluate(() => window.__sent.filter((x) => x.cmd === 'set_ans'));
  // (the time from "=" to the line in the history)
  T.timed = async (expr) => {
    const n0 = (await T.hist()).length;
    await T.page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
    await sleep(300);
    const ms = await T.page.evaluate(async (n0) => {
      const t0 = performance.now();
      Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click();
      for (;;) {
        await new Promise((r) => setTimeout(r, 10));
        try { const t = localStorage.getItem('qalc.history'); const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; if (JSON.parse(j).length > n0) return performance.now() - t0; } catch (e) { }
        if (performance.now() - t0 > 240000) return -1;
      }
    }, n0);
    await sleep(500);
    const h = (await T.hist()).pop();
    return { ms: Math.round(ms), expr: h.expr, result: String(h.result) };
  };
  T.calc = async (expr) => {
    const n0 = (await T.hist()).length;
    await T.page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
    await sleep(300);
    await T.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    try { await T.page.waitForFunction((n0) => { try { const t = localStorage.getItem('qalc.history'); const j = t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t; return JSON.parse(j).length > n0; } catch (e) { return false; } }, n0, { timeout: 240000 }); }
    catch (e) { const st = await T.page.evaluate(() => ({ msg: (document.getElementById('msg') || {}).textContent, prev: (document.getElementById('preview') || {}).textContent, sent: window.__sent.slice(-6) })); throw new Error('no line for ' + expr + ': ' + JSON.stringify(st)); }
    await sleep(700);
    const h = (await T.hist()).pop();
    return { expr: h.expr, result: String(h.result), approx: h.approx, prec: h.prec, msg: await T.page.evaluate(() => (document.getElementById('msg') || {}).textContent || '') };
  };
  // (= with an expression whose answer is not kept: no new line, the message under the field)
  T.fails = async (expr) => {
    const n0 = (await T.hist()).length;
    await T.page.evaluate((s) => { const e = document.getElementById('expr'); e.value = s; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
    await sleep(300);
    await T.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    let msg = '';
    for (let i = 0; i < 120 && !msg; i++) { await sleep(250); msg = await T.page.evaluate(() => { const m = document.getElementById('msg'); return m && /error/.test(m.className) ? m.textContent : ''; }); }
    await sleep(700);
    return { msg, lines: (await T.hist()).length - n0 };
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
  let r = await T.calc('ans'), s = await T.sent();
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
  r = await T.calc('ans'); s = await T.sent();
  check('AP04', 'free, 1,000 digits: √2 (' + (digits(f1.result).length - 1) + '), started again: ans ' + (digits(r.result).length - 1) + ' digits; set_ans ' + JSON.stringify(s),
    digits(f1.result) === REF1K && digits(r.result) === REF1K && s.length === 1 && s[0].precision === 1000, { tail: digits(r.result).slice(-12) });
  await T.ctx.close();
  // AP05
  T = await context(browser, { natural: false, auto_rates: false, precision: 200000 });
  await T.open(true);
  const p1 = await T.calc('sqrt(2)');
  await T.open(false); // (the same saved data, without QCalc Pro: 1,000 digits at most)
  r = await T.calc('ans'); s = await T.sent();
  check('AP05', 'a line of 200,000 digits (prec ' + p1.prec + '), started again without Pro: set_ans ' + JSON.stringify(s) + ', ans ' + (digits(r.result).length - 1) + ' digits, right',
    s.length === 1 && s[0].precision === 1000 && REF200K.startsWith(digits(r.result).slice(0, -1)) && digits(r.result).length - 1 >= 1000 && !/time limit|制限時間/.test(r.msg), { tail: digits(r.result).slice(-12), msg: r.msg });
  await T.ctx.close();
  // AP06: before a restart, in a context of its own: e^π and ln(ans); then e^π, a restart and the first 1 + 1 timed; then e^π, a
  // restart and ln(ans) (each its own context: the line 1 + 1 would be the newest line, ans = 2)
  // (the time limit of these is 60 s: e^π with 200,000 digits takes 22 to 24 s on a PC as slow as the runners, over the 20 s of the setting, and AP06 is about the start
  // and the digits kept, not about the speed; D-139, the reviewer 12-23)
  const ctx3 = async (prec, pro, f) => { const X = await context(browser, { natural: false, auto_rates: false, precision: prec, time_limit: Math.max(60, TIME_LIMIT || 0) }); try { return await f(X, pro); } finally { await X.ctx.close(); } };
  const lnBefore = await ctx3(200000, true, async (X) => { await X.open(true); await X.calc('e^π'); return X.calc('ln(ans)'); });
  const t6 = await ctx3(200000, true, async (X) => { await X.open(true); await X.calc('e^π'); await X.open(true); const st = await X.sent(); return { st, f: await X.timed('1+1') }; });
  const a6 = await ctx3(200000, true, async (X) => { await X.open(true); await X.calc('e^π'); await X.open(true); const l = await X.calc('ln(ans)'); return { l, sent: await X.sent() }; });
  check('AP06', 'e^π, 200,000 digits, started again: the first 1 + 1 in ' + t6.f.ms + ' ms (set_ans at the start: ' + t6.st.length + '); ln(ans) ' + (digits(a6.l.result).length - 1) + ' digits, the same as before: ' + (digits(a6.l.result) === digits(lnBefore.result)),
    // ((2.1.0, fix/test-waits) ans given by its exact form (e^π) or, when that takes longer than the 15 s of set_ans (the engine under
    // qemu), by the line's decimal (23.140692632779…): either, at 200,000 digits, as long as ln(ans) is the same as before the restart)
    t6.f.ms >= 0 && t6.f.ms < 1000 && t6.f.result === '2' && t6.st.length === 0 && digits(a6.l.result) === digits(lnBefore.result) && digits(a6.l.result).length > 199990 && a6.sent.some((x) => (/^e\^(?:π|pi)/.test(bare(x.expr)) || /^\(?23\.140692632779/.test(x.expr)) && x.precision === 200000),
    { head: digits(a6.l.result).slice(0, 20), sent: a6.sent });
  // AP07
  const t7 = await ctx3(200000, true, async (X) => { await X.open(true); await X.calc('ln(2)'); await X.open(true); return X.timed('1+1'); });
  // ((2.2.0, 12-20, the owner's decision of 18:56) the ans of the line may be given at the start or when ans is first used, as for AP01,
  // AP04 and AP05: what was sent is read after "ans" (one set_ans with 200,000 digits). Until then it was read before "ans" only, and with
  // two page tests at a time the set_ans came when ans was used and AP07 failed once (passed alone, twice), the value of ans right)
  const a7 = await ctx3(200000, true, async (X) => { await X.open(true); const l = await X.calc('ln(2)'); await X.open(true); const r = await X.calc('ans'); return { l, r, st: await X.sent() }; });
  check('AP07', 'ln 2, 200,000 digits (no exact form), started again: the first 1 + 1 in ' + t7.ms + ' ms; ans ' + (digits(a7.r.result).length - 1) + ' digits, the line\'s: ' + (digits(a7.r.result) === digits(a7.l.result)),
    t7.ms >= 0 && t7.ms < 1000 && t7.result === '2' && digits(a7.r.result) === digits(a7.l.result) && digits(a7.l.result).length > 199990 && a7.st.length === 1 && a7.st[0].precision === 200000,
    { head: digits(a7.r.result).slice(0, 20), tail: digits(a7.r.result).slice(-12), line: digits(a7.l.result).slice(-12), sent: a7.st });
  // AP08
  T = await context(browser, { natural: false, auto_rates: false, precision: 200000 });
  await T.open(true);
  await T.calc('sqrt(2)');
  const sqBefore = await T.calc('ans^2');
  await T.ctx.close();
  T = await context(browser, { natural: false, auto_rates: false, precision: 200000 });
  await T.open(true);
  await T.calc('sqrt(2)');
  await T.open(true);
  const sqAfter = await T.calc('ans^2');
  check('AP08', '√2, 200,000 digits, started again: ans² ' + sqAfter.result.slice(0, 12) + (sqAfter.approx ? ' (≈)' : '') + ', before ' + sqBefore.result.slice(0, 12) + (sqBefore.approx ? ' (≈)' : ''),
    sqAfter.result === sqBefore.result && sqAfter.approx === sqBefore.approx, { after: sqAfter.result.slice(0, 40), before: sqBefore.result.slice(0, 40) });
  await T.ctx.close();
  // AP09
  T = await context(browser, { natural: false, auto_rates: false, precision: 1000 });
  await T.open(false);
  const l9 = await T.calc('ln(2)');
  await T.open(false);
  r = await T.calc('ans');
  check('AP09', 'free, ln 2 with 1,000 digits, started again: ans ' + (digits(r.result).length - 1) + ' digits, the line\'s: ' + (digits(r.result) === digits(l9.result)), digits(r.result) === digits(l9.result) && digits(l9.result).length > 990, { tail: digits(r.result).slice(-12) });
  await T.ctx.close();
  // AP10, AP11: the ans the app keeps for its next start (Engine.java), as on the phone
  const ctxApp = async (prec, app, f) => { const X = await context(browser, { natural: false, auto_rates: false, precision: prec }, app); try { return await f(X); } finally { await X.ctx.close(); } };
  const t10 = await ctxApp(200000, 'ap10a-' + Date.now(), async (X) => { await X.open(true); await X.calc('e^π'); await X.open(true); const ready = X.readyMs; const st = await X.sent(); return { ready, st, f: await X.timed('1+1') }; });
  const a10 = await ctxApp(200000, 'ap10b-' + Date.now(), async (X) => { await X.open(true); await X.calc('e^π'); await X.open(true); const l = await X.calc('ln(ans)'); return { l, sent: await X.sent() }; });
  check('AP10', 'e^π, 200,000 digits, the ans the app kept, started again: ready in ' + t10.ready + ' ms, the first 1 + 1 in ' + t10.f.ms + ' ms (set_ans from the page: ' + (t10.st.length + a10.sent.length) + '); ln(ans) the same as before: ' + (digits(a10.l.result) === digits(lnBefore.result)),
    t10.f.ms >= 0 && t10.f.ms < 1000 && t10.f.result === '2' && t10.st.length === 0 && a10.sent.length === 0 && digits(a10.l.result) === digits(lnBefore.result) && digits(a10.l.result).length > 199990,
    { head: digits(a10.l.result).slice(0, 20), sent: a10.sent });
  const a11 = await ctxApp(200000, 'ap11-' + Date.now(), async (X) => { await X.open(true); const l = await X.calc('ln(2)'); await X.open(true); const st = await X.sent(); return { l, st, r: await X.calc('ans') }; });
  check('AP11', 'ln 2, 200,000 digits, the ans the app kept, started again: ans ' + (digits(a11.r.result).length - 1) + ' digits, the line\'s: ' + (digits(a11.r.result) === digits(a11.l.result)) + ' (set_ans from the page: ' + a11.st.length + ')',
    digits(a11.r.result) === digits(a11.l.result) && digits(a11.l.result).length > 199990 && a11.st.length === 0, { tail: digits(a11.r.result).slice(-12), line: digits(a11.l.result).slice(-12), sent: a11.st });
  // AP12
  const a12 = await ctxApp(15, 'ap12-' + Date.now(), async (X) => {
    await X.open(true);
    const l = await X.calc('2+3');
    await X.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === 'AC').click());
    await sleep(500);
    const ex = await X.page.$$('.h-expr');
    await ex[ex.length - 1].click();
    await sleep(500);
    await X.page.evaluate(() => { const e = document.getElementById('expr'); e.value = '2+4'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(300);
    await X.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    await X.page.waitForFunction(() => { try { const t = localStorage.getItem('qalc.history') || '[]'; const h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length === 1 && String(h[0].result) === '6'; } catch (e) { return false; } }, null, { timeout: 60000 });
    await sleep(1500);
    await X.open(true);
    return { l, r: await X.calc('ans') };
  });
  check('AP12', 'the ans the app kept, 2 + 3 edited to 2 + 4, started again: ans ' + a12.r.result, a12.l.result === '5' && a12.r.result === '6', a12.r);
  // AP13
  T = await context(browser, { natural: false, auto_rates: false });
  await T.open(true);
  const b13 = await T.calc('sqrt(2)');
  await T.open(true);
  const f13 = await T.fails('sqrt(');
  const a13 = await T.calc('ans^2').catch((e) => ({ result: 'no line', error: String(e.message).slice(0, 300) }));
  check('AP13', '√2 (' + b13.result + '), started again, the first = an error (' + f13.msg + ', ' + f13.lines + ' line); ans² = ' + a13.result, f13.lines === 0 && !!f13.msg && digits(a13.result) === '2', { f13, a13, sent: await T.sent() });
  await T.ctx.close();
  // AP14
  const a14 = await ctxApp(15, 'ap14-' + Date.now(), async (X) => {
    await X.open(true);
    const l = await X.calc('2+3');
    const f = await X.fails('1/0');
    const no = (e) => ({ result: 'no line', error: String(e.message).slice(0, 300) });
    const r = await X.calc('ans*2').catch(no);
    await sleep(1000);
    await X.open(true);
    return { l, f, r, again: await X.calc('ans').catch(no) };
  });
  check('AP14', 'the ans the app kept: 2 + 3 = ' + a14.l.result + ', 1/0 (' + a14.f.msg + ', ' + a14.f.lines + ' line), ans × 2 = ' + a14.r.result + '; started again: ans ' + a14.again.result,
    a14.l.result === '5' && a14.f.lines === 0 && a14.r.result === '10' && a14.again.result === '10', a14);
  check('AP--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
