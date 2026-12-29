// (2.1.0, feature/rounded-values: ChatGPT's fourth review of 12-13, I-04, D-036: all of it in 2.1.0) The values of the tools that are
// shown rounded, told apart from the values worked out, on the app's page (Chromium, the test server; the tools are JavaScript, no engine
// in their answers).
//   RV01 I-04 (a) with the recommended digits, a percentage that is not 0 is not shown as 0: 1 of 10,000,000 is "0.00001%" (it was "0%",
//        3 decimals); the change from 1,000,000 to 1,000,000.0001 is "+1 × 10^−8%" (it was "+0%")
//   RV02 I-04 (a) the same in the yield tool: a dividend of 0.0001 a share at 100,000 is a yield of "1 × 10^−7%" (it was "0.00%")
//   RV03 I-04 (a), not changed: money keeps its rounding: a profit of 0.0000001 (one share bought at 100, sold at 100.0000001) is "+0 円"
//        and its % stays "+0.00%" (the % of an amount shown as 0); 0 itself stays "0%"
//   RV04 I-04 (b) a value shown rounded, tapped: its sheet says the value before rounding (1 of 3: 33.333% shown, "Before rounding:
//        33.3333333333333%", worked out in JavaScript) and offers to copy either (it offered "Copy the result" only)
//   RV05 I-04 (b, c) with digits chosen (2 decimals): 33.33% shown; "Copy as shown" copies 33.33%, "Copy the value before rounding"
//        33.3333333333333%
//   RV06 not changed: a value that is not rounded (30 of 120: 25%) has no line "Before rounding" and "Copy the result" as before
//   RV07 I-04 (b) a row without an expression (the interest of a loan, money rounded to the yen): its sheet says the value before rounding
//   RV08 I-04 (b) the tiny value of RV01, tapped: shown with 3 significant digits, before rounding with 15 (1 of 30,000,000:
//        "0.00000333%", "0.00000333333333333333%")
//   RV09 Japanese: the sheet says 丸める前, and the two buttons 表示のとおりコピー, 丸める前の値をコピー
//   RV10 I-04 (#n): a value of a tool kept in the history stays as it was kept when the digits of the tool change (2 decimals kept, then 4
//        chosen): the line, and #1 × 1 worked out with it, are the same
//   RV11 not changed: "Copy" under the main answer copies the value as shown
//   RV13 I-04 (#n), not changed: the calculator with "Maximum decimal places" 2: 2/3 shown 0.67, #1 × 3 is 2 (the line's value, not the
//        digits shown), and after 6 decimals are chosen the same line gives the same
//   RV14 I-04 with R5-12: a unit price shown rounded (100 for 3: 33.333 in dollars) says its value before rounding, and kept from the same sheet the
//        line keeps 100/3 (R5-12, its input): #n × 3 = 100
//   RV15 I-04 with J5-01: the row of a split in exact steps (a sentence of shares, rounded as its purpose; shown with no-break spaces)
//        has no value before rounding, and "Copy the result" copies its sentence as before (with plain spaces)
//   RV12 I-04 (b) the statistics: the mean of 1, 2, 2 (1.67 shown: the data's decimals + 2) says "Before rounding: 1.66666666666667"; the
//        mean of 1, 2, 3 (2.00) has none
//   RV--  no page errors
// ((2.2.0, 12-20, the owner's decision of 18:56) the expected values after the decisions of 2.2.0, each with its reason:
//   - the percentages are worked out in decimals since D-060【３】 (refactor/tools-decimal): the value before rounding has every digit the
//     tool keeps (33.333333333333333333%, 20 significant digits; the tiny value 0.0000033333333333333333333%), not JavaScript's 15
//     (33.3333333333333%), and the line "Worked out in JavaScript (about 15 significant digits)" is not under it (RV04, RV05, RV08, RV09);
//     a value worked out with JavaScript's numbers still has the line (the statistics, RV12)
//   - a value of a tool kept in the history keeps the value before rounding since QRF-33 (ChatGPT's review of 2.2.0): 1 of 3 kept with 2
//     decimals (33.33% shown) keeps (100)/(3) %, so #1 × 1 is 1/3 (its exact value, shown as a fraction), not 0.3333 (RV10); the line kept
//     stays as kept when the digits change, as before
// Usage: node tests/ui/test-roundedvalues210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en', numfmt: 'dot', digits: {}, stats: null, set: {} }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: o.locale || (o.lang === 'ja' ? 'ja-JP' : 'en-US') });
  await ctx.addInitScript((o) => {
    try {
      window.__copied = [];
      const cb = { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); }, readText: () => Promise.resolve('') };
      try { Object.defineProperty(navigator, 'clipboard', { value: cb, configurable: true }); } catch (e) { }
      if (sessionStorage.getItem('rv')) return; sessionStorage.setItem('rv', '1');
      localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false, numfmt: o.numfmt }, o.set)));
      for (const [id, v] of Object.entries(o.digits)) localStorage.setItem('qalc.digits.' + id, JSON.stringify(v));
      if (o.stats) localStorage.setItem('qalc.stats', JSON.stringify(o.stats));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
}
async function closeAll(page) {
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
  });
}
async function tool(page, title) {
  await closeAll(page);
  await page.evaluate(async (title) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.textContent.includes(title)).click(); await wait(1200);
  }, title);
}
// the rows of the tool: name and value
const ROWS = () => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop();
  return Array.from(P.querySelectorAll('.tool-out .geo-row')).filter((r) => r.offsetParent).map((r) => {
    const nm = r.querySelector('.geo-name'), v = r.querySelector('.geo-val');
    return { name: nm ? Array.from(nm.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : '', value: v ? v.textContent : '' };
  });
};
async function fill(page, vals, ms) {
  return page.evaluate(async ([vals, ms, ROWS]) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    for (const [k, v] of Object.entries(vals || {})) {
      const row = P.querySelector('[data-k="' + k + '"]');
      if (!row) return { err: 'no box ' + k };
      if (row.classList.contains('tool-choice')) { row.querySelector('button[data-v="' + v + '"]').click(); continue; }
      const b = row.querySelector('input, textarea');
      b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true }));
    }
    await wait(ms || 600);
    return (new Function('return (' + ROWS + ')()'))();
  }, [vals, ms, ROWS.toString()]);
}
// a row tapped (by its name): the sheet's title and buttons
async function rowSheet(page, name) {
  return page.evaluate(async (name) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const r = Array.from(P.querySelectorAll('.tool-out .geo-row')).find((x) => x.offsetParent && x.querySelector('.geo-name').textContent.indexOf(name) === 0);
    if (!r) return { err: 'no row ' + name };
    r.click(); await wait(400);
    const sh = document.getElementById('sheet');
    if (!sh.classList.contains('open')) return { err: 'no sheet' };
    return { title: (sh.querySelector('.stitle') || {}).textContent || '', buttons: Array.from(sh.querySelectorAll('button')).map((b) => b.textContent) };
  }, name);
}
// a button of the sheet tapped: what was copied
async function sheetTap(page, label) {
  return page.evaluate(async (label) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    window.__copied.length = 0;
    const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.textContent === label);
    if (!b) return { err: 'no button ' + label };
    b.click(); await wait(300);
    return { copied: window.__copied.slice() };
  }, label);
}
const shut = (page) => page.evaluate(() => { const c = Array.from(document.querySelectorAll('#sheet.open button')).pop(); if (c) c.click(); });
const main = (r) => (Array.isArray(r) && r[0] ? r[0].value : JSON.stringify(r));

(async () => {
  const browser = await chromium.launch();
  {
    const { ctx, page } = await open(browser);
    // RV01
    await tool(page, 'Percentages');
    const a = await fill(page, { mode: 'of', a: '1', b: '10000000' });
    const c = await fill(page, { mode: 'change', a: '1000000', b: '1000000.0001' });
    const z = await fill(page, { mode: 'of', a: '0', b: '5' });
    check('RV01', 'recommended digits: 1 of 10,000,000 is "0.00001%" (not "0%"); 1,000,000 → 1,000,000.0001 is "+1 × 10^−8%" (not "+0%"); 0 of 5 stays "0%"',
      main(a) === '0.00001%' && main(c) === '+1 × 10^−8%' && main(z) === '0%', { a: main(a), c: main(c), z: main(z) });
    // RV04
    await fill(page, { mode: 'of', a: '1', b: '3' });
    const s4 = await rowSheet(page, 'A is');
    check('RV04', 'a value shown rounded (1 of 3: 33.333%), tapped: "Before rounding: 33.333333333333333333%" (decimals: no line about JavaScript), copy as shown or before rounding',
      !s4.err && /33\.333%/.test(s4.title) && s4.title.includes('Before rounding: 33.333333333333333333%') && !/JavaScript/.test(s4.title)
        && s4.buttons.includes('Copy as shown') && s4.buttons.includes('Copy the value before rounding') && !s4.buttons.includes('Copy the result'), s4);
    const k4a = await sheetTap(page, 'Copy the value before rounding');
    await shut(page);
    // RV08
    await fill(page, { mode: 'of', a: '1', b: '30000000' });
    const r8 = await page.evaluate(new Function('return (' + ROWS + ')()'));
    const s8 = await rowSheet(page, 'A is');
    check('RV08', 'a tiny value: "0.00000333%" shown (3 significant digits), "Before rounding: 0.0000033333333333333333333%" (20, decimals)',
      main(r8) === '0.00000333%' && !s8.err && s8.title.includes('Before rounding: 0.0000033333333333333333333%') && !/JavaScript/.test(s8.title), { shown: main(r8), s8 });
    await shut(page);
    // RV06
    await fill(page, { mode: 'of', a: '30', b: '120' });
    const s6 = await rowSheet(page, 'A is');
    check('RV06', 'not rounded (30 of 120: 25%): no "Before rounding", "Copy the result" as before',
      !s6.err && /25%/.test(s6.title) && !/Before rounding/.test(s6.title) && s6.buttons.includes('Copy the result') && !s6.buttons.includes('Copy as shown'), s6);
    await shut(page);
    // RV11
    const k11 = await page.evaluate(async () => {
      window.__copied.length = 0;
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      const b = Array.from(P.querySelectorAll('.tool-acts button')).find((x) => x.textContent === 'Copy');
      if (!b) return { err: 'no Copy' };
      b.click(); await new Promise((r) => setTimeout(r, 300));
      return window.__copied.slice();
    });
    check('RV11', '"Copy" under the main answer copies the value as shown (25%)', Array.isArray(k11) && k11[0] === '25%', k11);
    // RV02
    await tool(page, 'Yield, PER');
    const y = await fill(page, { mode: 'value', price: '100000', div: '0.0001', eps: '', bps: '' });
    const yr = (y || []).find((r) => /yield/i.test(r.name)) || {};
    check('RV02', 'the yield of a dividend of 0.0001 at 100,000: "1 × 10^−7%" (not "0.00%")', yr.value === '1 × 10^−7%', y);
    // RV03
    await tool(page, 'Stock profit');
    const p = await fill(page, { buy: '100', sell: '100.0000001', n: '1', feeBuy: '0', feeSell: '0' });
    const pl = (p || []).find((r) => r.name === 'Profit or loss') || {}, pp = (p || []).find((r) => r.name === 'Profit or loss in %') || {};
    check('RV03', 'money keeps its rounding: a profit of 0.0000001 is "+0" (dollars "+0.00") and its % "+0.00%"', /^\+0(\.00)?\b/.test(pl.value || '') && pp.value === '+0.00%', p);
    // RV07
    await tool(page, 'Loan');
    const l = await fill(page, { amount: '1000000', rate: '1.5', years: '3', method: 'equal' });
    const li = (l || []).find((r) => /interest/i.test(r.name)) || {};
    const s7 = await rowSheet(page, li.name || 'Total interest'); // ("Total interest" since the words of 2.3.1, fix/words of 12-28: until then "Interest")
    check('RV07', 'a row without an expression (the interest of a loan), rounded to the cent: its sheet says the value before rounding and offers both copies',
      !s7.err && s7.title.includes(li.value) && /Before rounding: [\d,]+\.\d{3,}/.test(s7.title) && s7.buttons.includes('Copy the value before rounding'), { li, s7 });
    await shut(page);
    await ctx.close();
    check('RV05-pre', '(the copy of RV04: before rounding, with its %)', Array.isArray(k4a.copied) && k4a.copied[0] === '33.333333333333333333%', k4a);
  }
  // RV05: digits chosen
  {
    const { ctx, page } = await open(browser, { digits: { percent: { m: 'dec', n: 2, zeros: true } } });
    await tool(page, 'Percentages');
    const r = await fill(page, { mode: 'of', a: '1', b: '3' });
    const s = await rowSheet(page, 'A is');
    const k1 = await sheetTap(page, 'Copy as shown');
    await rowSheet(page, 'A is');
    const k2 = await sheetTap(page, 'Copy the value before rounding');
    check('RV05', 'digits chosen (2 decimals): 33.33% shown; "Copy as shown" 33.33%, "Copy the value before rounding" 33.333333333333333333%',
      main(r) === '33.33%' && !s.err && s.title.includes('Before rounding: 33.333333333333333333%') && !/JavaScript/.test(s.title) && k1.copied && k1.copied[0] === '33.33%' && k2.copied && k2.copied[0] === '33.333333333333333333%', { shown: main(r), s, k1, k2 });
    // RV10: kept, then the digits changed
    await page.evaluate(async () => {
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      Array.from(P.querySelectorAll('.tool-acts button')).find((x) => /Keep/.test(x.textContent)).click();
      // (feature/next-40b: the history is written 300 ms after a change, and later on a slow machine (567 ms was seen): waited for, 8 s at most, not for a fixed time)
      const stored = () => { const t = localStorage.getItem('qalc.history'); return JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]').length; };
      for (let i = 0; i < 80 && !stored(); i++) await new Promise((r) => setTimeout(r, 100));
    });
    const h1 = await page.evaluate(() => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.map((x) => [x.n, x.expr, x.result]); });
    await page.evaluate(() => localStorage.setItem('qalc.digits.percent', JSON.stringify({ m: 'dec', n: 4, zeros: true })));
    await closeAll(page);
    await tool(page, 'Percentages');
    const r4 = await fill(page, { mode: 'of', a: '1', b: '3' });
    const h2 = await page.evaluate(() => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.map((x) => [x.n, x.expr, x.result]); });
    await closeAll(page);
    await page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = '#1 × 1'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(300);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await page.waitForFunction(() => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.length >= 2; }, null, { timeout: 60000 }).catch(() => { });
    const h3 = await page.evaluate(() => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.map((x) => [x.n, x.expr, x.result]); });
    check('RV10', 'kept with 2 decimals (33.33%), then 4 chosen (33.3333% shown): the line kept stays as kept; #1 × 1 is its exact value 1/3 (QRF-33)',
      h1.length === 1 && /33\.33%$/.test(h1[0][2]) && main(r4) === '33.3333%' && JSON.stringify(h2) === JSON.stringify(h1) && h3.length === 2 && /^1\/3\b/.test(h3[1][2]), { h1, r4: main(r4), h2, h3 });
    await ctx.close();
  }
  // RV12: the statistics
  {
    const rs = async (rows) => {
      const { ctx, page } = await open(browser, { stats: { cols: 1, rows } });
      await tool(page, 'Statistics');
      const r = await page.evaluate(new Function('return (' + ROWS + ')()'));
      const s = await rowSheet(page, 'Mean');
      await ctx.close();
      return { mean: (r.find((x) => x.name === 'Mean') || {}).value, s };
    };
    const a = await rs([['1'], ['2'], ['2']]), b = await rs([['1'], ['2'], ['3']]);
    check('RV12', 'the statistics: the mean of 1, 2, 2 (1.67) says "Before rounding: 1.66666666666667", worked out in JavaScript (said); of 1, 2, 3 (2.00) none',
      a.mean === '1.67' && !a.s.err && a.s.title.includes('Before rounding: 1.66666666666667') && /JavaScript/.test(a.s.title) && a.s.buttons.includes('Copy the value before rounding')
        && b.mean === '2.00' && !b.s.err && !/Before rounding/.test(b.s.title) && b.s.buttons.includes('Copy the result'), { a, b });
  }
  // RV14, RV15: with R5-12 (the value kept) and J5-01 (the sentence copied)
  {
    const { ctx, page } = await open(browser);
    const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.map((x) => [x.expr, x.result, x.input || '']); });
    await tool(page, 'Unit price');
    const u = await fill(page, { p1: '100', q1: '3', p2: '200', q2: '7' });
    const ua = (u || []).find((r) => /^A per/.test(r.name)) || {};
    const s14 = await rowSheet(page, 'A per');
    await sheetTap(page, 'Keep it in the history');
    for (let i = 0; i < 80 && !(await hist()).length; i++) await sleep(100); // (feature/next-40b: the history is written 300 ms after a change, and later on a slow machine (567 ms was seen): waited for, 8 s at most, not for a fixed time)
    const h14 = await hist();
    await closeAll(page);
    await page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = '#1 × 3'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(300);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await page.waitForFunction(() => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.length >= 2; }, null, { timeout: 60000 }).catch(() => { });
    const h14b = await hist();
    check('RV14', 'a unit price 33.3 (100 for 3): "Before rounding: 33.3333333333333" in its sheet; kept from it, the line keeps 100/3 and #1 × 3 = 100 (R5-12)',
      /^33\.33+$/.test(ua.value || '') && !s14.err && s14.title.includes('Before rounding: 33.3333333333333') && s14.buttons.includes('Keep it in the history') && s14.buttons.includes('Copy the value before rounding')
        && h14.length === 1 && /100\s*\/\s*3/.test(h14[0][2]) && h14b.length === 2 && h14b[1][1] === '100', { ua, s14, h14, h14b });
    await tool(page, 'Split');
    const sp = await fill(page, { total: '100', n: '3', unit: '1' });
    const sx = (sp || []).find((r) => /^Exact, in steps of/.test(r.name)) || {};
    const s15 = await rowSheet(page, 'Exact, in steps of');
    const k15 = await sheetTap(page, 'Copy the result');
    check('RV15', 'the row of a split in exact steps (' + sx.value + '): no value before rounding, "Copy the result" copies its sentence as before (J5-01)',
      /33\.34 × 1 person, 33\.33 × 2 people/.test((sx.value || '').replace(/\u00a0/g, ' ')) && !s15.err && !/Before rounding/.test(s15.title) && s15.buttons.includes('Copy the result')
        && Array.isArray(k15.copied) && k15.copied.length === 1 && k15.copied[0].indexOf('33.34 × 1 person, 33.33 × 2 people') === 0, { sp, s15, k15 });
    await ctx.close();
  }
  // RV13: the calculator, the decimals shown and #n
  {
    const { ctx, page } = await open(browser, { set: { max_decimals: '2' } });
    const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.map((x) => [x.n, x.expr, x.result]); });
    const calc = async (e) => {
      const n0 = (await hist()).length;
      await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
      await sleep(300);
      await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
      await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history'); const h = JSON.parse(t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t || '[]'); return h.length > n0; }, n0, { timeout: 60000 }).catch(() => { });
      const h = await hist(); return h[h.length - 1];
    };
    const a = await calc('2/3'), b = await calc('#1 × 3');
    await page.evaluate(() => { const t = localStorage.getItem('qalc.settings'); const s = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); s.max_decimals = '6'; localStorage.setItem('qalc.settings', JSON.stringify(s)); });
    await page.reload();
    await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await sleep(800);
    const c = await calc('#1 × 3');
    check('RV13', 'the calculator, 2 decimals shown: 2/3 is ' + (a && a[2]) + ', #1 × 3 = ' + (b && b[2]) + '; with 6 decimals #1 × 3 = ' + (c && c[2]),
      !!a && /0\.67/.test(a[2]) && !!b && b[2] === '2' && !!c && c[2] === '2', { a, b, c });
    await ctx.close();
  }
  // RV09: Japanese
  {
    const { ctx, page } = await open(browser, { lang: 'ja' });
    await tool(page, '割合');
    await fill(page, { mode: 'of', a: '1', b: '3' });
    const s = await rowSheet(page, 'A は');
    check('RV09', 'Japanese: 丸める前：33.333333333333333333%（10 進：JavaScript の行なし）, 表示のとおりコピー, 丸める前の値をコピー',
      !s.err && s.title.includes('丸める前：33.333333333333333333%') && !/JavaScript/.test(s.title) && s.buttons.includes('表示のとおりコピー') && s.buttons.includes('丸める前の値をコピー'), s);
    await ctx.close();
  }
  check('RV--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
