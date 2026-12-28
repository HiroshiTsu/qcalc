// (2.1.0, feature/stats-two-values, B-10 R4-01 and I-03: ChatGPT's fourth review of 12-13) The rows of two values of the statistics tool
// (the quartiles, the smallest and the largest, the variances, QUARTILE.INC, the means of x and y): each value a button of its own. Until
// then the row was one button: kept in the history, min([2, 4, 6, 8]) = 2 / 8, and #n of it (2 / 8) + 1 = 1.25.
//   ST01 2, 4, 6, 8: "max" of the smallest and the largest kept in the history: max([2, 4, 6, 8]) = 8, then #n + 1 = 9; "min": 2, #n + 1 = 3
//   ST02 the other rows, the second value of each kept: Q3 (median([6, 8]) = 7.00), σ² (5.00), QUARTILE.INC Q3 (6.50), ȳ of two columns;
//        each line one value, worked out again by the engine to the same value
//   ST03 the sheet of a value has "Copy both values"; a row of one value (the sum) has not; a fraction 2/8 typed stays 1/4 (no "/" changed)
//   ST04 each value a button of 48 px or more, named for reading aloud ("Smallest / largest, max: 8")
//   ST--  no page errors
// Usage: node tests/ui/test-stattwo210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, state) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((st) => {
    try {
      if (sessionStorage.getItem('st')) return; sessionStorage.setItem('st', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.stats', JSON.stringify(st));
    } catch (e) { }
  }, state);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const tool = () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Statistics/.test(b.textContent)).click(); await wait(2000);
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), d = P.querySelector('details.stat-more'); if (d) d.open = true; await wait(300);
  });
  // the value labelled lab of the row named name: its sheet's buttons, then one of them pressed (or none: Escape)
  const value = (name, lab, choose) => page.evaluate(async ([name, lab, choose]) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const row = Array.from(P.querySelectorAll('.geo-row')).find((r) => (r.querySelector('.geo-name') || {}).firstChild && r.querySelector('.geo-name').firstChild.textContent === name);
    if (!row) return { err: 'no row ' + name };
    // (a version before 2.1.0: the row itself, one button)
    const b = (lab ? Array.from(row.querySelectorAll('.stat-v2')).find((x) => x.querySelector('small').textContent === lab) : null) || row;
    const box = b.getBoundingClientRect();
    b.click(); await wait(600);
    const opts = Array.from(document.querySelectorAll('#sheet.open button')).map((x) => x.textContent.trim());
    const title = (document.querySelector('#sheet.open .sheet-title, #sheet.open h2, #sheet.open .title') || {}).textContent || '';
    const c = choose ? Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.textContent.trim() === choose) : null;
    if (c) c.click(); else window.qalcBack();
    await wait(c ? 1500 : 700); // (kept: the line is worked out again first, 2.3.1)
    return { opts, title, h: box.height, label: b.getAttribute('aria-label') };
  }, [name, lab, choose]);
  return { ctx, page, hist, tool, value };
}

(async () => {
  const browser = await chromium.launch();
  const KEEP = 'Keep it in the history';
  // ST01, ST03, ST04
  let P = await open(browser, { mode: 'data', cols: 1, rows: [['2'], ['4'], ['6'], ['8']] });
  await P.tool();
  const mx = await P.value('Smallest / largest', 'max', KEEP);
  const mn = await P.value('Smallest / largest', 'min', KEEP);
  const sum = await P.value('Sum', null, null);
  const h1 = await P.hist();
  // #n + 1 for each kept line, and a fraction typed
  await P.page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); } });
  const calc = async (e) => { const n0 = (await P.hist()).length; await P.page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(300); await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); for (let i = 0; i < 100 && (await P.hist()).length === n0; i++) await sleep(200); await sleep(400); await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === 'AC').click()); await sleep(300); const h = await P.hist(); return h[h.length - 1]; };
  const r1 = h1[0] ? await calc('#' + h1[0].n + '+1') : {}, r2 = h1[1] ? await calc('#' + h1[1].n + '+1') : {}, fr = await calc('2/8');
  check('ST01', 'kept: ' + h1.map((l) => l.expr + ' = ' + l.result).join(' | ') + '; #n + 1: ' + r1.result + ', ' + r2.result,
    h1.length === 2 && h1[0].expr === 'max([2, 4, 6, 8])' && h1[0].result === '8' && h1[1].expr === 'min([2, 4, 6, 8])' && h1[1].result === '2' && r1.result === '9' && r2.result === '3', { h1, r1, r2 });
  check('ST03', '"Copy both values" in the sheet of a value: ' + mx.opts.includes('Copy both values') + ', of the sum: ' + sum.opts.includes('Copy both values') + '; 2/8 = ' + fr.result,
    mx.opts.includes('Copy both values') && !sum.opts.includes('Copy both values') && /^1\/4/.test(fr.result), { mx, sum, fr });
  check('ST04', 'the value buttons: ' + mx.h + ' px, "' + mx.label + '"', mx.h >= 48 && mx.label === 'Smallest / largest, max: 8', mx);
  await P.ctx.close();
  // ST02
  P = await open(browser, { mode: 'data', cols: 1, rows: [['2'], ['4'], ['6'], ['8']] });
  await P.tool();
  await P.value('Quartiles', 'Q3', KEEP); await P.value('Variance (sample / population)', 'σ²', KEEP); await P.value('Quartiles as in spreadsheets', 'Q3', KEEP);
  const h2 = await P.hist();
  await P.ctx.close();
  P = await open(browser, { mode: 'data', cols: 2, rows: [['1', '10'], ['2', '20'], ['3', '33']] });
  await P.tool();
  await P.value('Means of x and y', 'ȳ', KEEP);
  const h3 = await P.hist();
  const again = [];
  for (const l of h2.concat(h3)) again.push(await P.page.evaluate((e) => window.QalcLearn.calc(e), l.expr).then((r) => r && r.result));
  await P.ctx.close();
  const lines = h2.concat(h3);
  check('ST02', 'kept: ' + lines.map((l) => l.expr + ' = ' + l.result).join(' | ') + '; the engine: ' + again.join(', '),
    lines.length === 4 && lines.every((l) => !/\//.test(l.result)) && lines[0].result === '7.00' && lines[1].result === '5.00' && lines[2].result === '6.50' && lines[3].result === '21.00' &&
    /^7$/.test(again[0]) && /^5$/.test(again[1]) && /6\.5/.test(again[2]) && /^21$/.test(again[3]), { lines, again });
  check('ST--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
