// QCalc 2.2.0 (fix/input-hist-220, the reviewer's third review of 12-20: the input field, the history and the history as a table, with the
// app's own engine; handoff/reviews/coordinator-20261220-inputhist/review.md; the owner's decisions D-072).
//   IH01 N-1  a space between digits stops the calculation with how to write it ("2 3/4" was 23/4 = 5.75, "1 2" was 12); groups of three
//             (1 000, 1 234 567.5, 0.333 333 …), a matrix [1 2; 3 4] and 0b1010 1010 are read as before
//   IH02 N-2  the format 1 234,5: "1 234 567,5" is read (it was refused with "a space between digits would multiply them")
//   IH03 N-3  a "=" first is left out: "=2+3" is 5 (it was "false")
//   IH04 N-4  the sum of lines selected: 3 h and 20 min, i and 2, sin(1) and 1 add up (they were refused with "The units do not match");
//             3 kg and 1.5, 5 km and 3 kg are still refused
//   IH05 N-5  the search finds an answer typed as it is shown, "1,234,567"
//   IH06 N-6  "Copy as a table": the answer of x² = 4 is "x = 2 or x = -2" (it was "-2"); the answer of 2x = 10 is still 5
//   IH07 K-C  "Select" in the search: the lines found are selected, with their sum
//   IH08 IH-1…IH-4 (QCalc実装2's review of N-1, D-073): what N-1 stopped and was read before is read again — a matrix not closed
//             ([1 2; 3 4, det([1 2; 3 4 = −2) and no notice while it is typed, 0x12 34 56 and 0b1010 1010 1111 in groups, #1 2 (#1 × 2);
//             1.5 2 is still stopped, but the notice quotes the number typed ("1.5 2" would be 1.52), also with the decimal comma
//   IH--      no page errors
// Usage: node tests/ui/test-inputhist220.js http://127.0.0.1:8787/   (Playwright; exit 0 only when all pass)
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
const done = async (P) => { await P.page.evaluate(() => { const b = Array.from(document.querySelectorAll('.hselbar button')).find((x) => /^Done$/.test(x.textContent.trim())); if (b) b.click(); }); await sleep(400); };
async function sel(P, ns) {
  await P.menu(ns[0], /Select: sum/); await sleep(600);
  for (const n of ns.slice(1)) { await P.tap(n, '.h-expr'); await sleep(300); }
  let t = '';
  for (let i = 0; i < 24; i++) { await sleep(300); t = await selInfo(P); if (/Sum|cannot|match|Could/.test(t)) break; }
  await sleep(900);
  return (await selInfo(P)).replace(/Copy.*$/, '');
}
const openSearch = async (P) => { await P.page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await P.waitSheet(); await P.clickSheet(/Search the history/); await sleep(700); };
const find = async (P, q) => {
  await P.page.evaluate((q) => { const i = document.querySelector('.hs-input'); i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); }, q); await sleep(400);
  return P.page.evaluate(() => Array.from(document.querySelectorAll('.h-item')).filter((x) => !x.hidden).map((x) => x._h.n));
};
(async () => {
  const browser = await chromium.launch();
  const res = (l) => (l.result !== undefined ? l.result : 'NO LINE: ' + l.msg);
  // IH01
  let P = await open(browser);
  const a = await P.calc('2 3/4'), b = await P.calc('1 2');
  const c1 = await P.calc('1 000 + 1'), c2 = await P.calc('1 234 567.5'), c3 = await P.calc('0.333 333 333 333 333 * 3'), c4 = await P.calc('[1 2; 3 4]'), c5 = await P.calc('0b1010 1010');
  check('IH01', '2 3/4: ' + res(a) + ' | 1 2: ' + res(b) + ' | 1 000 + 1: ' + res(c1) + ' | 1 234 567.5: ' + res(c2) + ' | 0.333 333 … × 3: ' + res(c3) + ' | [1 2; 3 4]: ' + res(c4) + ' | 0b1010 1010: ' + res(c5),
    a.result === undefined && /space between digits/.test(a.msg || '') && /2 \+ 3\/4/.test(a.msg || '') && b.result === undefined && /1 × 2/.test(b.msg || '')
    && c1.result === '1001' && c2.result === '1234567.5' && /^(1|0\.9{10,})/.test(c3.result || '') && /^\[1\s+2; 3\s+4\]$/.test(c4.result || '') && c5.result === '170', { a, b });
  await P.ctx.close();
  // IH02
  P = await open(browser, { settings: { natural: false, auto_rates: false, keep_eq: false, numfmt: 'space' } });
  const s1 = await P.calc('1 234 567,5'), s2 = await P.calc('1 234,5'), s3 = await P.calc('2 3/4');
  const s4 = await P.calc('1,5 2'); // (IH08)
  check('IH02', 'format 1 234,5 — 1 234 567,5: ' + res(s1) + ' | 1 234,5: ' + res(s2) + ' | 2 3/4: ' + res(s3), s1.result === '1234567.5' && s2.result === '1234.5' && s3.result === undefined && /space between digits/.test(s3.msg || ''), { s1, s3 });
  await P.ctx.close();
  // IH03
  P = await open(browser);
  const e1 = await P.calc('=2+3'), e2 = await P.calc('= 2+3'), e3 = await P.calc('x^2 = 4');
  check('IH03', '=2+3: ' + res(e1) + ' (' + e1.expr + ') | = 2+3: ' + res(e2) + ' | x^2 = 4: ' + res(e3), e1.result === '5' && e1.expr === '2+3' && e2.result === '5' && /x = 2 or x = −2/.test(e3.result || ''), { e1, e2 });
  // IH06 (the same page: #3 is x^2 = 4)
  const q = await P.calc('2x = 10');
  await P.menu(3, /Select: sum/); await sleep(600); await P.tap(q.n, '.h-expr'); await sleep(900);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('.hselbar button')).find((x) => /Copy as a table/.test(x.textContent)).click());
  await P.waitSheet(); await P.clickSheet(/Expression and answer/); await sleep(2500);
  const tb = String(await P.page.evaluate(() => window.__clip[window.__clip.length - 1]));
  check('IH06', 'table: ' + JSON.stringify(tb), tb === 'x^2 = 4\tx = 2 or x = -2\n2x = 10\t5', tb);
  await P.ctx.close();
  // IH04
  P = await open(browser);
  const no = {};
  for (const e of ['3 h', '20 min', 'i', '2', 'sin(1)', '1', '3 kg', '1.5', '5 km', '300 m']) no[e] = (await P.calc(e, 100)).n;
  const S = {};
  for (const g of [['3 h', '20 min'], ['i', '2'], ['sin(1)', '1'], ['3 kg', '1.5'], ['5 km', '3 kg'], ['5 km', '300 m']]) { S[g.join(' + ')] = await sel(P, g.map((e) => no[e])); await done(P); }
  check('IH04', Object.keys(S).map((k) => k + ' → ' + S[k].slice(0, 60)).join(' | '),
    /Sum\s*=\s*3 h \+ 20 min/.test(S['3 h + 20 min']) && /Sum\s*=\s*2 \+ i/.test(S['i + 2']) && /Sum.*1\.841/.test(S['sin(1) + 1']) && /do not match/.test(S['3 kg + 1.5']) && /do not match/.test(S['5 km + 3 kg']) && /Sum\s*=\s*5\.3 km/.test(S['5 km + 300 m']), S);
  await P.ctx.close();
  // IH05, IH07
  P = await open(browser);
  for (const e of ['1111111+123456', '100+1', '200+1', '300+2']) await P.calc(e);
  await openSearch(P);
  const f1 = await find(P, '1,234,567'), f2 = await find(P, '1234567'), f3 = await find(P, '00+1');
  check('IH05', 'search "1,234,567": ' + JSON.stringify(f1) + '; "1234567": ' + JSON.stringify(f2), JSON.stringify(f1) === '[1]' && JSON.stringify(f2) === '[1]', { f1, f2 });
  const btn = await P.page.evaluate(() => { const x = document.querySelector('.hsearch .hs-sel:not([hidden])'); if (x) x.click(); return !!x; });
  let bar = '';
  for (let i = 0; i < 24; i++) { await sleep(300); bar = await selInfo(P); if (/Sum/.test(bar)) break; }
  const chosen = await P.page.evaluate(() => Array.from(document.querySelectorAll('.h-item.sel')).map((x) => x._h.n).sort());
  const searching = await P.page.evaluate(() => !!document.querySelector('.hsearch').getClientRects().length);
  check('IH07', 'found by "00+1": ' + JSON.stringify(f3) + '; button ' + btn + '; selected ' + JSON.stringify(chosen) + '; ' + bar.slice(0, 40) + '; search still open: ' + searching,
    JSON.stringify(f3) === '[2,3]' && btn && JSON.stringify(chosen) === '[2,3]' && /2 selected/.test(bar) && /Sum\s*=\s*302/.test(bar) && !searching, { f3, chosen, bar });
  await P.ctx.close();
  // IH08
  P = await open(browser);
  const d1 = await P.calc('[1 2; 3 4'), d2 = await P.calc('det([1 2; 3 4'), d3 = await P.calc('0x12 34 56'), d4 = await P.calc('0b1010 1010 1111');
  const d5 = await P.calc('5'), n5 = Math.max(...(await P.hist()).map((x) => x.n));
  const d6 = await P.calc('#' + n5 + ' 2');
  await P.setExpr('[1 2'); await sleep(1500); const typing = await P.msg(); await P.key('AC'); await sleep(300);
  const d7 = await P.calc('1.5 2');
  check('IH08', '[1 2; 3 4: ' + res(d1) + ' | det([1 2; 3 4: ' + res(d2) + ' | 0x12 34 56: ' + res(d3) + ' | 0b1010 1010 1111: ' + res(d4) + ' | #' + n5 + ' 2: ' + res(d6)
    + ' | typing [1 2: "' + typing + '" | 1.5 2: ' + res(d7) + ' | (format 1 234,5) 1,5 2: ' + res(s4),
    /^\[1\s+2; 3\s+4\]$/.test(d1.result || '') && /^[−-]2$/.test(d2.result || '') && d3.result === '1193046' && d4.result === '2735' && d5.result === '5' && d6.result === '10'
    && !/space between digits/.test(typing) && d7.result === undefined && /“1\.5 2” would be 1\.52/.test(d7.msg || '') && /1\.5 × 2/.test(d7.msg || '')
    && s4.result === undefined && /“1,5 2” would be 1,52/.test(s4.msg || '') && /1,5 × 2/.test(s4.msg || ''), { d1, d2, d3, d4, d6, typing, d7, s4 });
  await P.ctx.close();
  check('IH--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed || passed !== 9 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
