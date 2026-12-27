// QCalc 2.2.0 (fix/hist-table-220, the reviewer's review of the history table of 12-20: handoff/reviews/coordinator-20261220-histtable/review.md).
// With the app's own engine (tests/server/dev_server.py): the history used as a table, #n, editing a line and the lines below.
//   TB01 HT-2  2^100000 (30,103 digits, too long to keep exact): #1 mod 7 = 2 and #1 − 2^100000 = 0, exact (they were ≈ 4 and ≈ 5E30087)
//   TB02 HT-1  #1 a numerical integral (≈, 15 digits): #1 × 1E30 mod 7 and (#1 − 1.34190441797742) × 1E20 make no line, and say that no digit
//              is sure (they were "≈ 4" and "interval(−500000.000000001, 500000.000000001)")
//   TB03 HT-1  not too strict: #1 − #1 is still ≈ 0, and #1 × 1E13 mod 7 still a line with the digits that are right
//   TB04 HT-3  1 … 5 with #3 pinned (shown at the top): #2 chosen, #4 held: #2 and #4 (sum 6), not #3 too (9)
//   TB05 HT-4  10, ans + 1; #1 deleted: #2 says that its line is no longer in the history (as for #1 + 1); Undo: nothing said
//   TB06 HT-6  one line below: "The line below goes on …", "Also the line below", "Edited, and the line below worked out again"
//   TB07 HT-5  300 lines #k = #(k−1) + 1, #1 edited to 1001 with the lines below; #20 deleted while they are worked out: every line left is
//              1000 + k or says it was not worked out again (none kept its old answer without a word); the status counted "of 299"
//   TB--       no page errors
// Usage: node tests/ui/test-histtable220.js http://127.0.0.1:8787/   (Playwright; exit 0 only when all pass)
const ARGS = require('../lib/testrun.cjs');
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
  // ((fix/test-tb07, D-074) the ⋯ of line n looked for again just before the tap: while lines below are worked out again the history
  // is drawn again and the button found before may be another one by then ("Element is not attached to the DOM", TB07 with two tests
  // at a time). Up to 5 tries; the line's answer is not looked at here)
  const menu = async (n, re) => {
    for (let k = 0; ; k++) {
      const el = (await page.evaluateHandle((n) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n); return it && it.querySelector('.h-more'); }, n)).asElement();
      try { await el.scrollIntoViewIfNeeded(); await el.click(); break; } catch (e) { if (k >= 4 || !/not attached|detached/i.test(String(e && e.message))) throw e; await sleep(300); }
    }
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
(async () => {
  const browser = await chromium.launch();
  // TB01
  let P = await open(browser);
  await P.calc('2^100000', 150);
  const m7 = await P.calc('#1 mod 7', 150), z = await P.calc('#1 - 2^100000', 150);
  check('TB01', '2^100000: #1 mod 7 = ' + (m7.result || m7.msg) + ', #1 − 2^100000 = ' + (z.result || z.msg), m7.result === '2' && !m7.approx && z.result === '0' && !z.approx, { m7, z });
  await P.ctx.close();
  // TB02, TB03
  P = await open(browser);
  await P.calc('integrate(e^(x^3), 0, 1)', 150);
  const a = await P.calc('#1*1E30 mod 7', 150), b = await P.calc('(#1 - 1.34190441797742)*1E20', 150);
  const sure = (x) => !x.result && /No digit of this answer is sure/.test(x.msg || '');
  check('TB02', '#1 × 1E30 mod 7: ' + (a.result || a.msg) + '; (#1 − 1.34190441797742) × 1E20: ' + (b.result || b.msg), sure(a) && sure(b), { a, b });
  const c = await P.calc('#1 - #1', 150), d = await P.calc('#1*1E13 mod 7', 150);
  check('TB03', '#1 − #1: ' + (c.result || c.msg) + '; #1 × 1E13 mod 7: ' + (d.result || d.msg), /^0(?:\.0+)?$/.test(c.result || '') && !!d.result && /^\d/.test(d.result), { c, d });
  await P.ctx.close();
  // TB04
  P = await open(browser);
  for (const e of ['1', '2', '3', '4', '5']) await P.calc(e);
  await P.menu(3, /Pin at the top/); await sleep(600);
  await P.menu(2, /Select: sum/); await sleep(800);
  const it4 = (await P.page.evaluateHandle(() => Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 4))).asElement();
  const bb = await it4.boundingBox();
  await P.page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await P.page.mouse.down(); await sleep(900); await P.page.mouse.up(); await sleep(1500);
  const sel = await P.page.evaluate(() => Array.from(document.querySelectorAll('.h-item.sel')).map((x) => x._h.n).sort());
  const bar = await selInfo(P);
  check('TB04', 'chosen ' + JSON.stringify(sel) + ': ' + bar.slice(0, 50), JSON.stringify(sel) === '[2,4]' && /Sum\s*=\s*6(?![\d.,])/.test(bar), { sel, bar });
  await P.ctx.close();
  // TB05
  P = await open(browser);
  for (const e of ['10', 'ans+1']) await P.calc(e);
  await P.menu(1, /Delete this line/); await sleep(800);
  const n1 = await P.page.evaluate(() => Array.from(document.querySelectorAll('.h-gone')).map((x) => x.textContent).join(' / '));
  await P.undoToast();
  const n2 = await P.page.evaluate(() => Array.from(document.querySelectorAll('.h-gone')).map((x) => x.textContent).join(' / '));
  check('TB05', 'ans of #1 deleted: "' + n1 + '"; after Undo: "' + n2 + '"', /#1 is no longer in the history/.test(n1) && !n2, { n1, n2 });
  await P.ctx.close();
  // TB06
  P = await open(browser);
  for (const e of ['10', '#1*2']) await P.calc(e);
  const r6 = await P.edit(1, '7', /Also the line below/);
  const h6 = await P.hist();
  check('TB06', 'sheet "' + r6.sheet.slice(0, 70) + '"; toast "' + r6.toast.slice(0, 50) + '"; #2 = ' + h6[1].result,
    /^The line below goes on from this line/.test(r6.sheet) && /Also the line below/.test(r6.sheet) && /Edited, and the line below worked out again/.test(r6.toast) && h6[1].result === '14', r6);
  await P.ctx.close();
  // TB07
  const t0 = Date.UTC(2026, 11, 20, 0, 0, 0);
  const H = [{ n: 1, expr: '1', result: '1', input: '1', base: 10, angle: 'rad', msgs: [], t: t0, ansAt: [] }];
  for (let k = 2; k <= 300; k++) H.push({ n: k, expr: '#' + (k - 1) + '+1', result: String(k), input: String(k), base: 10, angle: 'rad', msgs: [], t: t0 + k * 1000, ansAt: [k - 1] });
  P = await open(browser, { history: H, histno: 300 });
  const ex = (await P.page.evaluateHandle(() => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 1); return it && it.querySelector('.h-expr'); })).asElement();
  await ex.scrollIntoViewIfNeeded(); await ex.click(); await sleep(600);
  await P.setExpr('1001'); await sleep(400); await P.key('=');
  await P.waitSheet(); await P.clickSheet(/Also the/);
  const seen = new Set();
  const watch = setInterval(async () => { try { seen.add(await P.page.evaluate(() => (document.getElementById('status') || {}).textContent || '')); } catch (e) { } }, 120);
  await sleep(1200);
  await P.menu(20, /Delete this line/);
  for (let i = 0; i < 600 && !/Edited/.test(await P.toastText()); i++) await sleep(200);
  clearInterval(watch);
  await sleep(800);
  const h7 = await P.hist();
  const bad = h7.filter((x) => x.n > 1 && x.result !== String(1000 + x.n) && !(x.msgs || []).some((m) => m.notAgain)).map((x) => '#' + x.n + '=' + x.result);
  const counted = Array.from(seen).filter((t) => /Working out again: \d+ of 299/.test(t));
  check('TB07', 'lines ' + h7.length + ' (#20 deleted: ' + !h7.some((x) => x.n === 20) + '); old answers without a word: ' + JSON.stringify(bad.slice(0, 6)) + '; status: ' + JSON.stringify(counted.slice(0, 2)),
    h7.length === 299 && !h7.some((x) => x.n === 20) && bad.length === 0 && counted.length > 0, { bad: bad.slice(0, 20), seen: Array.from(seen).slice(0, 8) });
  await P.ctx.close();
  check('TB--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed || passed !== 8 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
