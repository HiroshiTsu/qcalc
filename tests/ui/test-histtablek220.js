// QCalc 2.2.0 (feature/hist-table-k, D-068 ②: the owner's choice of 12-20 for the improvements of the review of the history table).
// With the app's own engine (tests/server/dev_server.py):
//   TK01 K-A  10, 20, 30 selected; ⋯ of the bar › "Put the sum into the field as a formula": the field "#1 + #2 + #3", = 60; #2 edited to 25 with
//             the lines below: the sum is 65
//   TK02 K-A  a line of a tool is not put in (its answer is text), and it is said
//   TK03 K-B  300 lines #k = #(k−1) + 1, #1 edited to 1001 with the lines below, Stop pressed while they are worked out again: the lines worked
//             out are 1000 + k, the others keep their answers with the note that they may be out of date, the toast says how many were not
//             worked out again; Undo brings every line back
//   TK04 L-1  y = 3, y + 1; #1 edited to 8: the toast says that y is still defined with its value from before
//   TK05 L-1  x = 5, x × 2; #1 edited to x = 7: nothing said about x (it is still defined by the line)
//   TK--      no page errors
// Usage: node tests/ui/test-histtablek220.js http://127.0.0.1:8787/   (Playwright; exit 0 only when all pass)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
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


const selInfo = (P) => P.page.evaluate(() => { const s = document.querySelector('.hselbar'); return s && !s.hidden ? s.textContent.replace(/\s+/g, ' ').trim() : ''; });
const field = (P) => P.page.evaluate(() => document.getElementById('expr').value);
(async () => {
  const browser = await chromium.launch();
  // TK01
  let P = await open(browser);
  for (const e of ['10', '20', '30']) await P.calc(e);
  await P.menu(1, /Select: sum/); await sleep(800);
  await P.tap(2, '.h-expr'); await P.tap(3, '.h-expr'); await sleep(800);
  await P.page.evaluate(() => document.querySelector('.hselbar .hs-more').click()); await P.waitSheet();
  const item = await P.clickSheet(/as a formula/); await sleep(800);
  const f1 = await field(P);
  await P.key('='); for (let i = 0; i < 40 && (await P.hist()).length < 4; i++) await sleep(200); await sleep(500);
  let h = await P.hist();
  const s1 = h[3] ? h[3].result : '';
  await P.key('AC'); await sleep(300);
  await P.edit(2, '25', /Also the/);
  h = await P.hist();
  check('TK01', 'item "' + item + '"; field "' + f1 + '"; = ' + s1 + '; #2 → 25: ' + (h[3] && h[3].result), !!item && f1.replace(/\s/g, '') === '#1+#2+#3' && s1 === '60' && h[3] && h[3].result === '65', { item, f1, h: h.map((x) => x.expr + '=' + x.result) });
  await P.ctx.close();
  // TK02 (a line of a tool, as a tool keeps it)
  const t0 = Date.UTC(2026, 11, 20, 1, 0, 0);
  P = await open(browser, { history: [{ n: 1, expr: '', tool: 'it', icon: '◆', tin: '1010 AND 0110', result: '0010', state: null, base: 10, angle: 'rad', msgs: [], t: t0 }, { n: 2, expr: '5', result: '5', input: '5', base: 10, angle: 'rad', msgs: [], t: t0 + 1000 }], histno: 2 });
  await P.menu(2, /Select: sum/); await sleep(800);
  await P.tap(1, '.h-expr').catch(() => {}); await sleep(800);
  await P.page.evaluate(() => document.querySelector('.hselbar .hs-more').click()); await P.waitSheet();
  await P.clickSheet(/as a formula/); await sleep(800);
  const f2 = await field(P), t2 = await P.toastText();
  check('TK02', 'field "' + f2 + '"; toast "' + t2.slice(0, 80) + '"', f2.replace(/\s/g, '') === '#2' && /tool/i.test(t2), { f2, t2 });
  await P.ctx.close();
  // TK03
  const H = [{ n: 1, expr: '1', result: '1', input: '1', base: 10, angle: 'rad', msgs: [], t: t0, ansAt: [] }];
  for (let k = 2; k <= 300; k++) H.push({ n: k, expr: '#' + (k - 1) + '+1', result: String(k), input: String(k), base: 10, angle: 'rad', msgs: [], t: t0 + k * 1000, ansAt: [k - 1] });
  P = await open(browser, { history: H, histno: 300 });
  const ex = (await P.page.evaluateHandle(() => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 1); return it && it.querySelector('.h-expr'); })).asElement();
  await ex.scrollIntoViewIfNeeded(); await ex.click(); await sleep(600);
  await P.setExpr('1001'); await sleep(400); await P.key('=');
  await P.waitSheet();
  // ((2.2.1) each request to the engine 20 ms later, and Stop pressed when it is there and some lines are done: after 0.9 s, as until then, an
  // arm64 computer had worked out all the 300 lines, and there was no Stop to press (the full test on GitHub, 12-22))
  await P.page.route((u) => /__dev\/send/.test(u.pathname), async (r) => { await sleep(20); await r.continue().catch(() => {}); });
  await P.clickSheet(/Also the/);
  const press = () => P.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#toast button')).find((x) => /^Stop$/.test(x.textContent.trim())); if (b) b.click(); return !!b; });
  await sleep(900);
  let stopped = await press();
  for (let i = 0; i < 40 && !stopped; i++) { await sleep(50); stopped = await press(); }
  for (let i = 0; i < 300 && !/Stopped|Edited/.test(await P.toastText()); i++) await sleep(200);
  const t3 = await P.toastText();
  // ((2.2.1) the history is written 0.3 s after its last change (saveHistory): read when it holds the lines worked out. Until then the test read it
  // as it was at the start of the edit now and then, every line with the note (the full test on GitHub, 12-23))
  // (and until it holds the last of them: read between two writings it had one line less than the toast says, 26 of 27; the full test on GitHub, 12-24)
  const said = Number((/Stopped: (\d+)/.exec(t3) || [])[1]), noted = (l) => l.filter((x) => x.n > 1 && (x.msgs || []).some((m) => m.stale)).length;
  for (let i = 0; i < 30; i++) { h = await P.hist(); if (h.some((x) => x.n > 1 && x.result === String(1000 + x.n)) && noted(h) === said) break; await sleep(100); }
  const done = h.filter((x) => x.n > 1 && x.result === String(1000 + x.n)).length;
  const stale = h.filter((x) => x.n > 1 && x.result === String(x.n) && (x.msgs || []).some((m) => m.stale)).length;
  const other = h.length - 1 - done - stale;
  await P.undoToast();
  const hu = await P.hist();
  const back = hu.every((x) => x.result === String(x.n) && !(x.msgs || []).some((m) => m.stale));
  check('TK03', 'Stop pressed ' + stopped + '; worked out ' + done + ', not (with the note) ' + stale + ', other ' + other + '; toast "' + t3.slice(0, 90) + '"; Undo: all back ' + back,
    stopped && done > 0 && stale > 0 && other === 0 && new RegExp('Stopped: ' + stale + ' lines below were not worked out again').test(t3) && back, { t3 });
  await P.ctx.close();
  // TK04, TK05
  P = await open(browser);
  for (const e of ['y = 3', 'y + 1']) await P.calc(e);
  for (let i = 0; i < 60 && /is now/.test(await P.toastText()); i++) await sleep(200); // (the note of the definition gone first)
  const r4 = await P.edit(1, '8', /Also the/);
  check('TK04', 'toast "' + r4.toast.slice(0, 120) + '"', /y is still defined with its value from before/.test(r4.toast), r4);
  await P.ctx.close();
  P = await open(browser);
  for (const e of ['x = 5', 'x*2']) await P.calc(e);
  for (let i = 0; i < 60 && /is now/.test(await P.toastText()); i++) await sleep(200);
  const r5 = await P.edit(1, 'x = 7', /Also the/);
  check('TK05', 'toast "' + r5.toast.slice(0, 120) + '"', /Edited/.test(r5.toast) && !/still defined/.test(r5.toast), r5);
  await P.ctx.close();
  check('TK--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed || passed !== 6 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
