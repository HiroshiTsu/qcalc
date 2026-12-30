// QCalc 2.0.0 (0-A-2, the review of 12-06): after "Clear the whole history" a value of the RPN stack took the value of another line (the
// numbers start again at #1, and the stack kept only the number): 3 ENTER 7 ÷ (#1 ≈ 0.43), clear, 5+5 ENTER (the new #1 = 10) gave "#1 10"
// for Y and X, and × gave "#1 × #1 = 100". The same after a reset, a data file read in, and their Undo. Now a value of the stack keeps the
// number AND the time of its line (both must match); a value whose line is gone keeps its exact form (3/7) and is used as that; an
// approximate value with no exact form is used as its decimal give or take half a unit of its last digit (the answer ≈, no more digits);
// the answer kept with a value is at most SHORT_RESULT characters (a long one is used through its line).
//   RA01 3 ENTER 7 ÷ → X "#1 3/7"; Clear the whole history → X "3/7" without "#1"; 5+5 ENTER → Y "3/7", X "#1 10"; × → the
//        line "(3/7) × #1" = 30/7 ≈ 4.285 714 285 714 29, X "30/7"
//   RA02 the same, then Undo of the clear (after 5+5 ENTER): the old line is #1 again and the new one #2: Y "#1 3/7", X "#2 10"; × →
//        "#1 × #2" = 30/7
//   RA03 Reset everything (the history only) after 3 ENTER 7 ÷: X "3/7" without "#1"; 5+5 ENTER (#1) and × → "(3/7) × #1" = 30/7;
//        Undo of the reset: the line of 3/7 back, and the value of the stack that was it is "#1" again
//   RA04 a data file read in whose history has its own #1 (2 + 3 = 5): X stays "3/7" without "#1"; 10 × → "(3/7) × 10" = 30/7
//   RA05 an approximate value with no exact form: integrate(x^x, 0, 1) ENTER (≈ 0.7834305107, the digits the engine is sure of), its line
//        deleted, 2 × → the line "0.7834305107 × 2" ≈ 1.56686102 (≈, the digits that are right, no more than it had), and worked out again
//        (Edit expression, =) still ≈
//   RA06 a long answer (√2 with 3,000 digits) ENTER: the value kept on the phone is at most 2,001 characters, its exact form √(2); 1 × →
//        "#n × 1" (through its line), its 3,000 digits; after Clear the whole history, 1 × → "(√(2)) × 1"
//   RA07 settlePM (the digits that are right of "a±b"): 1.566861020±0.000000010 → 1.5668610, 0.86418987081105446±0.00000000000000029 →
//        0.86418987081105, 7.834305100E19±0.000000050E19 → 7.834305E19, −1.566861020±0.000000010 → −1.5668610, 3.0±1.0 → 3
//   RA--  no page errors
// Usage: node test-rpn200.js <url>   (the time limit of the app: 120 s, or QCALC_TIME_LIMIT seconds (the engine under qemu: 240);
// integrate(x^x, 0, 1) of RA05 takes about 20 s with the engine for the PC when the PC is busy, longer under qemu: past the 20 s of the app)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const TMP = fs.mkdtempSync(path.join(process.env.RA_TMP || os.tmpdir(), 'ra200-'));
const N = ' ';
const TIME_LIMIT = Number(process.env.QCALC_TIME_LIMIT) || 120;
const THREE7 = '3/7'; // (2.3.1, D-196: 3 ÷ 7 has its fraction, as 2 ÷ 6 had; the stack shows an exact form alone, the line above its decimals. Until then ≈ 0.428…)

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('ra')) return; sessionStorage.setItem('ra', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.skintip', '"2026-12-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, angle: 'rad', rpn: true }, o.time ? { time_limit: o.time } : {}, o.settings || {})));
    } catch (e) { }
  }, [Object.assign({ time: TIME_LIMIT }, o)]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  const ready = () => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await ready(); await sleep(700);
  const H = { ctx, page, ready };
  const press = (sel, text) => page.evaluate(([sel, text]) => {
    const b = Array.from(document.querySelectorAll(sel)).find((k) => text === undefined || k.textContent.trim() === text);
    if (!b) return false;
    b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    return true;
  }, [sel, text]);
  // ((2.1.0, fix/test-waits) a key that works out (ENTER, an operation): waited for until the page is no longer busy (QalcBusy, the test
  // server's page), not for 1.6 s (too short with the engine under qemu)
  H.idle = () => page.waitForFunction(() => !(window.QalcBusy && window.QalcBusy()), null, { timeout: Math.max(120, TIME_LIMIT + 30) * 1000, polling: 50 });
  H.keys = async (...ks) => { for (const k of ks) { if (!(await press('#grid .key', k))) throw new Error('no key ' + k); await sleep(120); if (k === 'ENTER' || /^[+−×÷√]$/.test(k)) { await H.idle(); await sleep(150); } } };
  // the sheet open (a menu, a confirmation), the drawer, a panel: waited for
  H.sheet = () => page.waitForSelector('#sheet.open', { timeout: 30000 });
  // an action that starts the page again (reset, its Undo, reading a data file): its load, then the engine ready
  H.reloads = async (f) => { const t = page.waitForEvent('load', { timeout: 120000 }); const r = await f(); await t; await ready(); await sleep(500); return r; };
  H.type = (s) => page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
  H.enter = async (s) => { await H.type(s); await sleep(300); await H.keys('ENTER'); };
  H.rows = () => page.evaluate(() => Array.from(document.querySelectorAll('#rpnstack .rpn-row')).map((r) => [(r.querySelector('.rpn-l') || {}).textContent, (r.querySelector('.rpn-n') || {}).textContent || '', (r.querySelector('.rpn-v') || {}).textContent || '']));
  H.saved = () => page.evaluate(() => (JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '{"stack":[]}').stack || []));
  H.last = () => page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').pop(); return h ? { n: h.n, expr: h.expr, result: h.result, approx: !!h.approx, unc: h.unc, input: h.input, edited: !!h.edited } : null; });
  H.hist = () => page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').map((h) => [h.n, h.expr, h.result]));
  H.clear = async () => {
    await page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await H.sheet();
    await page.locator('#sheet.open button', { hasText: 'Clear the whole history' }).click(); await sleep(600); // (NG-850: a second tap in the same place within 0.4 s is let go)
    await H.sheet();
    await page.locator('#sheet.open button', { hasText: 'Clear' }).first().click();
    await page.waitForFunction(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length === 0, null, { timeout: 30000 });
    await H.idle(); await sleep(300);
  };
  H.undo = () => page.evaluate(() => { const b = Array.from(document.querySelectorAll('#toast button')).find((x) => /Undo/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
  H.settings = async () => {
    await page.evaluate(() => { document.getElementById('btn-menu').click(); }); await page.waitForSelector('#drawer.open', { timeout: 30000 });
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙'); b.click(); });
    await page.waitForSelector('.panel.open details.adv-settings', { timeout: 30000 });
    await page.evaluate(() => { const d = document.querySelector('.panel.open details.adv-settings'); d.open = true; }); await sleep(300);
  };
  return H;
}
const x37 = (r) => r && r[0] === 'X' ? r : null;
const near = (t, v, eps) => { const m = /([\d.]+)\s*$/.exec(String(t || '').replace(/[  ,]/g, '')); return !!m && Math.abs(Number(m[1]) - v) < eps; };

(async () => {
  const browser = await chromium.launch();
  // RA01
  {
    const H = await open(browser);
    await H.keys('3', 'ENTER', '7', '÷');
    const r0 = await H.rows();
    await H.clear();
    const r1 = await H.rows();
    await H.enter('5+5');
    const r2 = await H.rows();
    await H.keys('×');
    const r3 = await H.rows(), l3 = await H.last(), s3 = await H.saved();
    const X = (r) => r[r.length - 1], Y = (r) => r[r.length - 2];
    check('RA01', 'clear, 5+5 ENTER, × → "(3/7) × #1" = 30/7 (not #1 × #1 = 100); the value of 3/7 shown as before, without "#1" once its line is gone',
      X(r0)[1] === '#1' && X(r0)[2] === THREE7 && X(r1)[1] === '' && X(r1)[2] === THREE7 && Y(r2)[1] === '' && Y(r2)[2] === THREE7 && X(r2)[1] === '#1' && X(r2)[2] === '10'
        && !!l3 && l3.expr === '(3/7) × #1' && /^30\/7 ≈ /.test(l3.result) && near(l3.result, 30 / 7, 1e-12) && s3.length === 1 && X(r3)[1] === '#2' && X(r3)[2] === '30/7', { r0, r1, r2, r3, l3, s3 });
    await H.ctx.close();
  }
  // RA02
  {
    const H = await open(browser);
    await H.keys('3', 'ENTER', '7', '÷');
    await H.clear();
    await H.enter('5+5');
    const undone = await H.undo(); await H.idle(); await sleep(500);
    const r2 = await H.rows(), h2 = await H.hist();
    await H.keys('×');
    const l3 = await H.last();
    const X = (r) => r[r.length - 1], Y = (r) => r[r.length - 2];
    check('RA02', 'Undo of the clear: Y "#1 3/7" (its line back), X "#2 10" (the new line renumbered); × → "#1 × #2" = 30/7',
      undone && h2.map((x) => x[0] + ':' + x[1]).join('|') === '1:3 / 7|2:5+5' && Y(r2)[1] === '#1' && Y(r2)[2] === THREE7 && X(r2)[1] === '#2' && X(r2)[2] === '10'
        && !!l3 && l3.expr === '#1 × #2' && near(l3.result, 30 / 7, 1e-12), { undone, h2, r2, l3 });
    await H.ctx.close();
  }
  // RA03
  {
    const H = await open(browser);
    await H.keys('3', 'ENTER', '7', '÷');
    await H.settings();
    await H.page.evaluate(() => document.querySelector('.panel.open .reset-all-row').click()); await H.sheet();
    await H.page.evaluate(() => { for (const i of document.querySelectorAll('#sheet .reset-row input')) if (i.dataset.part !== 'history') i.click(); }); await sleep(200);
    await H.reloads(() => H.page.evaluate(() => document.querySelector('#sheet .reset-go').click()));
    const r1 = await H.rows(), h1 = await H.hist();
    await H.enter('5+5');
    await H.keys('×');
    const l2 = await H.last(), h2 = await H.hist();
    await H.ctx.close();
    // Undo of the reset (a new page: a reset of the history and its Undo, with 3/7 still on the stack)
    const G = await open(browser);
    await G.keys('3', 'ENTER', '7', '÷');
    await G.settings();
    await G.page.evaluate(() => document.querySelector('.panel.open .reset-all-row').click()); await G.sheet();
    await G.page.evaluate(() => { for (const i of document.querySelectorAll('#sheet .reset-row input')) if (i.dataset.part !== 'history') i.click(); }); await sleep(200);
    await G.reloads(() => G.page.evaluate(() => document.querySelector('#sheet .reset-go').click()));
    await G.page.waitForFunction(() => Array.from(document.querySelectorAll('#toast button')).some((x) => /Undo/.test(x.textContent)), null, { timeout: 30000 });
    const ru = await G.reloads(() => G.undo());
    const r4 = await G.rows(), h4 = await G.hist();
    const X = (r) => r[r.length - 1];
    check('RA03', 'Reset (the history): X "3/7" without "#1"; 5+5 ENTER and × → "(3/7) × #1" = 30/7; Undo of the reset: X is "#1" again',
      h1.length === 0 && X(r1)[1] === '' && X(r1)[2] === THREE7 && !!l2 && l2.expr === '(3/7) × #1' && near(l2.result, 30 / 7, 1e-12)
        && ru && h4.length === 1 && h4[0][1] === '3 / 7' && X(r4)[1] === '#1' && X(r4)[2] === THREE7, { r1, h1, l2, h2, ru, r4, h4 });
    await G.ctx.close();
  }
  // RA04
  {
    const H = await open(browser);
    await H.keys('3', 'ENTER', '7', '÷');
    const file = path.join(TMP, 'data.json');
    fs.writeFileSync(file, JSON.stringify({ format: 'qcalc-backup', version: 1, app: '1.21.1', created: Date.now(), parts: ['history'], keys: { 'qalc.history': [{ expr: '2 + 3', result: '5', base: 10, n: 1, t: 1764300000000 }], 'qalc.histno': 1 } }));
    await H.settings();
    const fc = H.page.waitForEvent('filechooser', { timeout: 20000 });
    await H.page.evaluate(() => document.querySelector('.panel.open .backup-in-row').click());
    await (await fc).setFiles(file); await H.page.waitForSelector('#sheet.open .backup-go', { timeout: 30000 });
    await H.reloads(() => H.page.evaluate(() => document.querySelector('#sheet .backup-go').click()));
    const r1 = await H.rows(), h1 = await H.hist();
    await H.keys('1', '0', '×');
    const l2 = await H.last();
    const X = (r) => r[r.length - 1];
    check('RA04', 'a data file with its own #1 (2 + 3 = 5) read in: X "3/7" without "#1"; 10 × → "(3/7) × 10" = 30/7',
      h1.length === 1 && h1[0][1] === '2 + 3' && X(r1)[1] === '' && X(r1)[2] === THREE7 && !!l2 && l2.expr === '(3/7) × 10' && near(l2.result, 30 / 7, 1e-12), { r1, h1, l2 });
    await H.ctx.close();
  }
  // RA05
  {
    const H = await open(browser);
    await H.enter('integrate(x^x, 0, 1)'); await H.page.waitForFunction(() => (JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '{"stack":[]}').stack || []).some((x) => x.x), null, { timeout: 30000 }).catch(() => {});
    const l0 = await H.last(), s0 = await H.saved();
    await H.page.locator('#history > .h-item:not(.h-kept)').last().locator('.h-more').click(); await H.sheet();
    await H.page.locator('#sheet.open button', { hasText: 'Delete this line' }).click();
    await H.page.waitForFunction(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length === 0, null, { timeout: 30000 });
    await H.idle(); await sleep(300);
    const r1 = await H.rows();
    await H.keys('2', '×');
    const l2 = await H.last(), r2 = await H.rows();
    const sig = (t) => String(t || '').replace(/[^\d]/g, '').replace(/^0+/, '').length;
    // worked out again: Edit expression of that line, then =
    await H.page.locator('#history > .h-item:not(.h-kept)').last().locator('.h-more').click(); await H.sheet();
    await H.page.locator('#sheet.open button', { hasText: 'Edit expression' }).click(); await sleep(600);
    await H.keys('ENTER'); await sleep(300);
    const l3 = await H.last();
    const x0 = s0.length === 1 ? s0[0].x || '' : '';
    check('RA05', 'integrate(x^x, 0, 1) (' + x0 + ', no exact form), its line deleted, 2 × → "' + x0 + ' × 2" ≈ ' + (l2 && l2.result) + ' (no more digits than it had); worked out again: still ≈',
      !!l0 && l0.approx && /^0\.78343051\d*$/.test(x0) && r1[r1.length - 1][1] === '' && /^≈ 0\.783/.test(r1[r1.length - 1][2])
        && !!l2 && l2.expr === x0 + ' × 2' && l2.approx && sig(l2.result) <= sig(x0) && /^1\.566861/.test(l2.result) && JSON.stringify(l2.unc) === JSON.stringify([x0])
        && /^≈ 1\.566/.test(r2[r2.length - 1][2]) && !!l3 && l3.edited && l3.approx && l3.result === l2.result, { l0, s0, r1, l2, r2, l3 });
    await H.ctx.close();
  }
  // RA06
  {
    const H = await open(browser, { settings: { precision: 3000 } });
    await H.enter('sqrt(2)'); await H.page.waitForFunction(() => (JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '{"stack":[]}').stack || []).some((x) => x.x), null, { timeout: 30000 }).catch(() => {});
    const s0 = await H.saved(), len = await H.page.evaluate(() => (((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '').length);
    await H.keys('1', '×');
    const l1 = await H.last();
    await H.clear();
    await H.keys('1', '×');
    const l2 = await H.last();
    check('RA06', '√2 with 3,000 digits ENTER: the value kept is ≤ 2,001 characters (the stack kept ' + len + ' characters), its exact form (√(2)); 1 × → "#n × 1" with the 3,000 digits; after a clear "(√(2)) × 1"',
      s0.length === 1 && s0[0].v.length <= 2001 && s0[0].x === '(√(2))' && len < 2200 && !!l1 && /^#\d+ × 1$/.test(l1.expr) && l1.result.replace(/\D/g, '').length >= 2990 && !!l2 && l2.expr === '(√(2)) × 1' && l2.result.replace(/\D/g, '').length >= 2990,
      { v: s0[0] && s0[0].v.length, x: s0[0] && s0[0].x, len, l1: l1 && { expr: l1.expr, n: l1.result.length }, l2: l2 && { expr: l2.expr, n: l2.result.length } });
    // RA07 (settlePM, as the page has it: since R3 of 2.2.0 the page's settlePM calls the core's QalcCore.engine.settlePM, so the core
    // (app/assets/qalc-core.js) is read; until 12-20 the text of the function was cut out of app.js and run alone, which stopped with
    // "QalcCore is not defined")
    const core = {};
    new Function('window', fs.readFileSync(path.join(__dirname, '..', '..', 'app', 'assets', 'qalc-core.js'), 'utf8'))(core);
    const settlePM = (t) => core.QalcCore.engine.settlePM(t);
    const got7 = [['1.566861020±0.000000010', '1.5668610'], ['0.86418987081105446±0.00000000000000029', '0.86418987081105'], ['7.834305100E19±0.000000050E19', '7.834305E19'],
      ['−1.566861020±0.000000010', '−1.5668610'], ['3.0±1.0', '3']].map(([i, w]) => [i, settlePM(i), w]);
    check('RA07', 'settlePM: the digits of "a±b" that are right whatever the value in a − b … a + b', got7.every((g) => g[1] === g[2]), got7);
    await H.ctx.close();
  }
  check('RA--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
