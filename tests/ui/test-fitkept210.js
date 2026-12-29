// (2.1.0, fix/fit-formula, B-10 R6-05: ChatGPT's sixth review of 12-14) The line or curve of a regression kept in the history from the
// statistics ("y = 2x"): the line keeps its kind (a formula) and its right side, and #n gives the engine the right side ((2x) + 1); it
// gave y ((y) + 1), another value once a variable y is made. On the page, with the engine.
//   FK01 (R6-05) x 1, 2, 3 and y 2, 4, 6: "Regression line" y = 2x kept from its sheet: the line keeps 2x; #n + 1 = 2x + 1 (it was y + 1)
//   FK02 (R6-05) a variable y := 5 made first: #n + 1 is still 2x + 1 (it was 6)
//   FK03 (R6-05) the exponential curve (y 2, 4, 8): kept, #n + 1 is its right side + 1 (an expression of x, no y)
//   FK04 (R6-05, R6-03) the history exported and read back into an empty history: the line a formula again, #n + 1 = 2x + 1
//   FK05 (R6-05, R6-03) a file whose line of the kind "formula" is not a formula (factorial(10^9)): not taken for #n (its answer is)
//   FK--  no page errors
// Usage: node tests/ui/test-fitkept210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const LIN = { mode: 'data', cols: 2, rows: [['1', '2'], ['2', '4'], ['3', '6']], px: '', model: 'linear' };
const EXP = { mode: 'data', cols: 2, rows: [['1', '2'], ['2', '4'], ['3', '8']], px: '', model: 'exp' };

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('fk')) return; sessionStorage.setItem('fk', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: 'dot' }));
      if (o.stats) localStorage.setItem('qalc.stats', JSON.stringify(o.stats));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(300);
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '='); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
    await page.waitForFunction((n0) => { const t = localStorage.getItem('qalc.history') || '[]'; const h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length > n0; }, n0, { timeout: 60000 }).catch(() => { });
    await sleep(300);
    const h = await hist(); return h[h.length - 1];
  };
  // the statistics (the table of o.stats): the row of the line or curve kept from its sheet; what it shows
  const keepFit = async () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.getAttribute('data-tool') === 'stats').click(); await wait(1500);
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const r = Array.from(P.querySelectorAll('.geo-row')).find((x) => /Regression (line|curve)/.test(x.textContent));
    if (!r) return '';
    const shown = r.querySelector('.geo-val').textContent;
    r.click(); await wait(400);
    Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Keep it in the history/.test(x.textContent)).click(); await wait(500);
    for (let i = 0; i < 6 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    return shown;
  });
  const exportText = async () => {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history/.test(x.textContent)).click();
    })]);
    return require('fs').readFileSync(await dl.path(), 'utf8');
  };
  const read = async (text) => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Import a history file/.test(x.textContent)).click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    await sleep(1200);
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end/.test(x.textContent)); if (b) b.click(); });
    await sleep(1500);
  };
  return { ctx, page, hist, calc, keepFit, exportText, read };
}
const isX1 = (r) => /^2\s*x\s*\+\s*1$/.test(String(r || '').replace(/[·×]/g, ''));

(async () => {
  const browser = await chromium.launch();
  let text = '';
  {
    const P = await open(browser, { stats: LIN });
    const shown = await P.keepFit();
    const h = await P.hist(), k = h[h.length - 1] || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('FK01', 'the regression line ' + shown + ' kept: ' + JSON.stringify([k.expr, k.result, k.input, !!k.formula]) + '; #' + k.n + ' + 1 = ' + (c && c.result),
      /y = 2x/.test(shown) && k.input === '2x' && !!k.formula && !!c && isX1(c.result), { shown, k, c });
    text = await P.exportText();
    await P.ctx.close();
  }
  {
    const P = await open(browser, { stats: LIN });
    await P.calc('y := 5');
    await P.keepFit();
    const h = await P.hist(), k = h[h.length - 1] || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('FK02', 'a variable y = 5 made first: #' + k.n + ' + 1 = ' + (c && c.result), !!c && isX1(c.result), { k, c });
    await P.ctx.close();
  }
  {
    const P = await open(browser, { stats: EXP });
    const shown = await P.keepFit();
    const h = await P.hist(), k = h[h.length - 1] || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('FK03', 'the exponential curve ' + shown + ' kept: ' + JSON.stringify([k.expr, k.input, !!k.formula]) + '; #' + k.n + ' + 1 = ' + (c && c.result),
      /e\^/.test(shown) && k.input === k.expr && !!k.formula && !!c && /x/.test(c.result) && /\+\s*1$/.test(c.result) && !/y/.test(c.result), { shown, k, c });
    await P.ctx.close();
  }
  {
    const P = await open(browser, {});
    await P.read(text);
    const h = await P.hist(), k = h.find((l) => l.noans) || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('FK04', 'exported and read back: ' + JSON.stringify([k.expr, k.result, k.input, !!k.formula]) + '; #' + k.n + ' + 1 = ' + (c && c.result),
      /QCalc 2\.1 kind/.test(text) && /"formula"/.test(text) && k.input === '2x' && !!k.formula && !!c && isX1(c.result), { text: text.split('\r\n').slice(0, 3), k, c });
    await P.ctx.close();
  }
  {
    const bad = '﻿"Date","Expression","Result","Number","★","Memo","#","Tool","QCalc 2.1 kind","QCalc 2.1 value"\r\n"2026-12-14 09:12","factorial(10^9)","5",5,"","",1,"","formula",""\r\n';
    const P = await open(browser, {});
    await P.read(bad);
    const h = await P.hist(), k = h[0] || {};
    const c = await P.calc('#' + k.n + ' + 1');
    check('FK05', 'a line of the kind "formula" that is not a formula: ' + JSON.stringify([k.expr, k.input, !!k.formula]) + '; #' + k.n + ' + 1 = ' + (c && c.result),
      k.expr === 'factorial(10^9)' && !k.input && !k.formula && !!c && c.result === '6', { k, c });
    await P.ctx.close();
  }
  check('FK--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
