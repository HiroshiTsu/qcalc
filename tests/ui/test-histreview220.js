// QCalc 2.2.0 (fix/qrf-52-78): QCalc実装2's review of the history table (handoff/reviews/qcalc-impl2-20261220-histtable/review.md, HV-1…HV-7)
// with the app's own engine (tests/server/dev_server.py). Each case says what the app must do; FAIL until fix/qrf-52-78.
//   HV-1a  myv = 5, 2^100000 + myv, myv = 7, #2 mod 7: 0 (the line's value) or "no digit is sure", never another number (it was = 2: the
//          expression kept, worked out with myv = 7; QRF-55)
//   HV-1b  n = 100000, 2^n, #2 mod 7, n = 3, #2 mod 7: 2 or "no digit is sure" both times, never 1
//   HV-1c  degrees: (4*sin(30))^100000, #1 mod 7; radians: #1 mod 7: 2 or "no digit is sure", never a calculation in radians
//   HV-2   #1 an integral; #1*1E30 mod 7 makes no line (HT-1), and then ans is #1's value; y = #1*1E30 mod 7 makes no line, and y is not
//          defined with the lost value
//   HV-3   (QRF-56) #2 edited, #3 = 1/(#2−5) cannot be worked out again, #1 deleted meanwhile: #300 = ans + 1 (ans of #3) says so
//   HV-4   300 lines worked out again: a line deleted meanwhile keeps its Undo for its 5 s, and Stop comes back after it
//   HV-6   2050 JPY and 1 selected (the bar: the kinds do not match): "the sum as a formula" puts nothing in, and says why
//   HV--   no page errors
// Usage: node tests/ui/test-histreview220.js http://127.0.0.1:8787/ [HV-1a HV-2 …]   (Playwright; exit 0 only when all pass)
const ARGS = require('../lib/testrun.cjs');
const NEXT_ANGLE = require('./next-angle.js');
const { chromium } = require('playwright');
// Probe helpers for the history table (review of 12-20). Real engine through tests/server/dev_server.py.
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : ''));
}
async function open(browser, o = {}) {
  const ctx = await browser.newContext({ viewport: o.viewport || { width: 411, height: 891 }, locale: o.lang === 'de' ? 'de-DE' : 'en-US' });
  await ctx.addInitScript((o) => {
    window.__clip = [];
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__clip.push(t); return Promise.resolve(); }, readText: () => Promise.resolve('') }, configurable: true }); } catch (e) { }
    try {
      if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.tips', 'false');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false, keep_eq: false }, o.settings || {})));
      if (o.history) { localStorage.setItem('qalc.history', JSON.stringify(o.history)); localStorage.setItem('qalc.histno', String(o.histno || o.history.length)); }
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const key = (label) => page.evaluate((l) => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === l); if (k) k.click(); return !!k; }, label);
  const setExpr = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const msg = () => page.evaluate(() => ((document.getElementById('msg') || {}).textContent || '').trim());
  const toastText = () => page.evaluate(() => ((document.getElementById('toast') || {}).textContent || '').trim());
  const sheetText = () => page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent.replace(/\s+/g, ' ').trim() : ''; });
  const clickSheet = (re) => page.evaluate((src) => { const r = new RegExp(src); const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => r.test(x.textContent)); if (b) b.click(); return b ? b.textContent : null; }, re.source);
  const waitSheet = async (ms = 8000) => { for (let i = 0; i < ms / 100; i++) { const t = await sheetText(); if (t) return t; await sleep(100); } return ''; };
  // a new line from an expression: the line, or { msg }
  const calc = async (e, wait = 60) => {
    const n0 = (await hist()).length;
    await setExpr(e); await sleep(250);
    await key('=');
    for (let i = 0; i < wait && (await hist()).length === n0; i++) await sleep(200);
    await sleep(300);
    const h = await hist();
    const m = await msg();
    await key('AC'); await sleep(200);
    return h.length > n0 ? h[h.length - 1] : { msg: m };
  };
  const item = (n) => page.evaluateHandle((n) => Array.from(document.querySelectorAll('#history .h-item, .h-item')).find((x) => x._h && x._h.n === n) || null, n);
  // the menu ⋯ of line n, and an action of it
  const menu = async (n, re) => {
    const el = (await page.evaluateHandle((n) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n); return it && it.querySelector('.h-more'); }, n)).asElement();
    await el.scrollIntoViewIfNeeded(); await el.click();
    await waitSheet();
    const t = await sheetText();
    const b = await clickSheet(re);
    await sleep(400);
    return { sheet: t, clicked: b };
  };
  // edit line n to expr; choice: a RegExp for the sheet about the lines below (or null), returns { sheet, toast }
  const edit = async (n, expr, choice, waitEdited = true) => {
    const ex = (await page.evaluateHandle((n) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n); return it && it.querySelector('.h-expr'); }, n)).asElement();
    await ex.scrollIntoViewIfNeeded(); await ex.click();
    await sleep(600);
    await setExpr(expr); await sleep(400);
    const before = JSON.stringify((await hist()).find((x) => x.n === n));
    await key('=');
    let sh = '';
    for (let i = 0; i < 60; i++) { await sleep(200); sh = await sheetText(); if (sh) break; const now = JSON.stringify((await hist()).find((x) => x.n === n)); if (now !== before) break; }
    if (sh && choice) { await clickSheet(choice); }
    await sleep(waitEdited ? 2500 : 600);
    for (let i = 0; i < 50 && !/Edited|直しました/.test(await toastText()); i++) await sleep(200);
    return { sheet: sh, toast: await toastText(), msg: await msg() };
  };
  const tap = async (n, sel) => { const e = (await page.evaluateHandle((a) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === a[0]); return it && it.querySelector(a[1]); }, [n, sel])).asElement(); await e.scrollIntoViewIfNeeded(); await e.click(); await sleep(400); };
  const undoToast = async () => { const ok = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#toast button')).find((x) => /Undo|元に戻す|Rückgängig/.test(x.textContent)); if (b) b.click(); return !!b; }); await sleep(2500); return ok; };
  const engineValue = async (e) => { const l = await calc(e); return l.result || l.msg; };
  return { tap, ctx, page, hist, key, setExpr, msg, toastText, sheetText, clickSheet, waitSheet, calc, menu, edit, undoToast, item, engineValue };
}
const only = ARGS.words();
const want = (id) => !only.length || only.includes(id);
const shown = (v) => (v && v.result !== undefined ? String(v.result).slice(0, 40) + (v.approx ? ' (≈)' : '') + ((v.msgs || []).length ? ' ' + JSON.stringify(v.msgs.map((m) => m.text)).slice(0, 160) : '') : 'msg: ' + (v && v.msg));
const honest = (v, right) => (v && v.result !== undefined ? v.result === right : /No digit of this answer is sure|cannot be used/.test((v && v.msg) || ''));
const chain = (n0, rows) => { const t0 = Date.UTC(2026, 11, 20, 0, 0, 0); return rows.map((r, k) => Object.assign({ base: 10, angle: 'rad', msgs: [], t: t0 + k * 1000 }, r)); };
async function editBelow(P, n, expr) {
  const ex = (await P.page.evaluateHandle((n) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n); return it && it.querySelector('.h-expr'); }, n)).asElement();
  await ex.scrollIntoViewIfNeeded(); await ex.click(); await sleep(600);
  await P.setExpr(expr); await sleep(400); await P.key('=');
  await P.waitSheet(); await P.clickSheet(/Also the/);
}
(async () => {
  const browser = await chromium.launch();
  let P;
  if (want('HV-1a')) {
    P = await open(browser);
    for (const e of ['myv = 5', '2^100000 + myv', 'myv = 7']) await P.calc(e, 150);
    const d = await P.calc('#2 mod 7', 150), e = await P.calc('(2^100000 + 5) mod 7', 150);
    check('HV-1a', '#2 mod 7 = ' + shown(d) + ' (the line is 2^100000 + 5: ' + shown(e) + ')', e.result === '0' && honest(d, e.result), { d, e });
    await P.ctx.close();
  }
  if (want('HV-1b')) {
    P = await open(browser);
    for (const e of ['n = 100000', '2^n']) await P.calc(e, 150);
    const c = await P.calc('#2 mod 7', 150);
    await P.calc('n = 3', 60);
    const e = await P.calc('#2 mod 7', 150);
    check('HV-1b', '#2 mod 7 = ' + shown(c) + ', then after n = 3: ' + shown(e), honest(c, '2') && honest(e, '2'), { c, e });
    await P.ctx.close();
  }
  if (want('HV-1c')) {
    P = await open(browser, { settings: { angle: 'deg' } });
    await P.calc('(4*sin(30))^100000', 150);
    const c = await P.calc('#1 mod 7', 150);
    for (let i = 0; i < 2; i++) { await P.page.evaluate(NEXT_ANGLE); await sleep(500); }
    const ang = await P.page.evaluate(() => document.querySelector('#chip-angle .chip-unit').textContent);
    const e = await P.calc('#1 mod 7', 150);
    check('HV-1c', 'degrees: #1 mod 7 = ' + shown(c) + '; ' + ang + ': ' + shown(e), honest(c, '2') && honest(e, '2'), { c, e, ang });
    await P.ctx.close();
  }
  if (want('HV-2')) {
    P = await open(browser);
    await P.calc('integrate(e^(x^3), 0, 1)', 150);
    const a = await P.calc('#1*1E30 mod 7', 150), b = await P.calc('ans', 60);
    const c = await P.calc('y = #1*1E30 mod 7', 150), d = await P.calc('y', 60);
    check('HV-2', 'no line: ' + shown(a) + '; ans: ' + shown(b) + '; no line: ' + shown(c) + '; y: ' + shown(d),
      !!a.msg && /^1\.3419044179774/.test(b.result || '') && !!c.msg && !(d.msg && /lost its digits/.test(d.msg)), { a, b, c, d });
    await P.ctx.close();
  }
  if (want('HV-3')) {
    const rows = [{ n: 1, expr: '7', result: '7', input: '7', ansAt: [] }, { n: 2, expr: '10', result: '10', input: '10', ansAt: [1] }, { n: 3, expr: '1/(#2-5)', result: '1/5', input: '1/5', ansAt: [2] }];
    for (let k = 4; k <= 299; k++) rows.push({ n: k, expr: '#2+' + k, result: String(10 + k), input: String(10 + k), ansAt: [k - 1] });
    rows.push({ n: 300, expr: 'ans+1', result: '6/5', input: '6/5', ansAt: [3] });
    P = await open(browser, { history: chain(0, rows), histno: 300 });
    await editBelow(P, 2, '5');
    await sleep(900);
    await P.menu(1, /Delete this line/);
    for (let i = 0; i < 600 && !/Edited|Stopped/.test(await P.toastText()); i++) await sleep(200);
    await sleep(800);
    const h = await P.hist(), g = (n) => h.find((x) => x.n === n);
    const said = (x) => (x.msgs || []).some((m) => m.notAgain);
    check('HV-3', '#3: ' + shown(g(3)) + '; #300: ' + shown(g(300)), said(g(3)) && said(g(300)), { n3: g(3), n300: g(300) });
    await P.ctx.close();
  }
  if (want('HV-4')) {
    const rows = [{ n: 1, expr: '1', result: '1', input: '1', ansAt: [] }];
    for (let k = 2; k <= 300; k++) rows.push({ n: k, expr: '#' + (k - 1) + '+1', result: String(k), input: String(k), ansAt: [k - 1] });
    P = await open(browser, { history: chain(0, rows), histno: 300 });
    await editBelow(P, 1, '1001');
    await sleep(700);
    const t1 = await P.toastText();
    await P.menu(20, /Delete this line/);
    const t0 = Date.now(), seen = [];
    let stopBack = false, deleteFor = 0;
    for (let i = 0; i < 1200; i++) {
      const t = await P.toastText(), shown = await P.page.evaluate(() => document.getElementById('toast').classList.contains('show'));
      const now = (shown ? t : '(hidden)');
      if (seen[seen.length - 1] !== now) seen.push(now);
      if (/^Line deleted/.test(now)) deleteFor = Date.now() - t0;
      if (deleteFor && /Stop$/.test(now)) stopBack = true;
      if (/Edited|Stopped/.test(now)) break;
      await sleep(100);
    }
    const endAt = Date.now() - t0;
    check('HV-4', 'toast before the delete "' + t1 + '"; the Undo of the delete shown ' + deleteFor + ' ms; Stop back after it: ' + stopBack + '; toasts: ' + JSON.stringify(seen.slice(0, 8)),
      /Stop/.test(t1) && deleteFor >= 3800 && (stopBack || endAt < 6000), { seen });
    await P.ctx.close();
  }
  if (want('HV-6')) {
    P = await open(browser);
    for (const e of ['2050 JPY', '1']) await P.calc(e, 80);
    await P.menu(1, /Select: sum/); await sleep(800);
    const it = (await P.page.evaluateHandle(() => Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 2))).asElement();
    await it.click(); await sleep(2500);
    const bar = await P.page.evaluate(() => { const s = document.querySelector('.hselbar'); return s && !s.hidden ? (s.querySelector('.hs-info') || s).textContent.replace(/\s+/g, ' ').trim() : ''; });
    await P.page.evaluate(() => document.querySelector('.hs-more').click()); await P.waitSheet();
    await P.clickSheet(/as a formula/); await sleep(800);
    const field = await P.page.evaluate(() => document.getElementById('expr').value);
    const said = await P.toastText();
    check('HV-6', 'bar "' + bar + '"; field "' + field + '"; toast "' + said + '"', field === '' && /do not match/.test(said), { bar, field, said });
    await P.ctx.close();
  }
  check('HV--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
