// (2.1.0, fix/stats-csv-points, B-10 R6-02: ChatGPT's sixth review of 12-14, J6-03) "Save as CSV" of the statistics: every cell of every
// column written from the value the tool reads in it, the same way (the decimal sign of the number format, no groups of digits, all the
// digits typed), and each written cell read back before the file is saved. Until then the first column was written as typed and the
// others with the separator of the groups taken out: with a decimal comma, 1.5 typed in both columns (read 1.5 by the tool) was
// "1.5";"15". On the page (the statistics are JavaScript).
//   SP01 (R6-02) a decimal comma, 2 columns typed with a point (1.5, 2.5, 10.5): "1,5";"1,5", "2,5";"2,5", "10,5";"10,5" (it was
//        "1.5";"15" …); each cell read back in the format as the value typed
//   SP02 (R6-02) a decimal comma, typed in the format: 1.234,5 and −2,5, 1,5e3 and 12345678901234567890, 0,000001 and 7: written
//        1234,5 / -2,5, 1,5e3 / 12345678901234567890 (all its digits), 0,000001 / 7
//   SP03 (R6-02) a decimal point: 1,234.5 and 2.5, −0.25 and 1e-7: 1234.5 / 2.5, -0.25 / 1e-7 (both columns alike)
//   SP04 (R6-02) the format with spaces: 1 234,5 and 2,5: 1234,5 / 2,5
//   SP05 (R6-02) one column, a decimal comma, typed with a point: 1.5, 2.5 → 1,5 and 2,5 (the first column was right as typed only
//        in the format of now; read back: 1.5 and 2.5)
//   SP06 an empty cell of the second column stays empty (the row kept: 3 and empty)
//   SP--  no page errors
// Usage: node tests/ui/test-statcsvpoint210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }

async function saved(browser, numfmt, cols, rows) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('sp')) return; sessionStorage.setItem('sp', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt }));
      localStorage.setItem('qalc.stats', JSON.stringify({ mode: 'data', cols: o.cols, rows: o.rows }));
    } catch (e) { }
  }, { numfmt, cols, rows });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Statistics/.test(b.textContent)).click(); await wait(1500);
  });
  let text = null, toast = '';
  try {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }), page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(Q.querySelectorAll('button')).find((b) => /^Save as CSV/.test(b.textContent)).click(); })]);
    text = require('fs').readFileSync(await dl.path(), 'utf8').replace(/^﻿/, '');
  } catch (e) { toast = await page.evaluate(() => (document.querySelector('#toast') || {}).textContent || ''); }
  await ctx.close();
  if (text === null) return { text, toast, cells: [] };
  const sep = numfmt === 'dot' ? ',' : ';';
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  // (the cells of a line: quoted, "" inside a quote is ")
  const split = (l) => { const out = []; let cur = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; } else if (c === '"') q = true; else if (c === sep) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; };
  return { text, toast, cells: lines.slice(1).map(split) };
}
// a cell read in a format as the tool reads it (groups none here)
const val = (c, f) => Number(String(c).replace(/−/g, '-').replace(f === 'dot' ? /^$/ : ',', '.'));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

(async () => {
  const browser = await chromium.launch();
  const r1 = await saved(browser, 'comma', 2, [['1.5', '1.5'], ['2.5', '2.5'], ['10.5', '10.5']]);
  check('SP01', 'a decimal comma, typed with a point in both columns: ' + JSON.stringify(r1.cells), same(r1.cells, [['1,5', '1,5'], ['2,5', '2,5'], ['10,5', '10,5']])
    && r1.cells.every((r) => r.every((c, i) => val(c, 'comma') === [1.5, 2.5, 10.5][r1.cells.indexOf(r)])), r1);
  const r2 = await saved(browser, 'comma', 2, [['1.234,5', '−2,5'], ['1,5e3', '12345678901234567890'], ['0,000001', '7']]);
  check('SP02', 'a decimal comma, typed in the format: ' + JSON.stringify(r2.cells), same(r2.cells, [['1234,5', '-2,5'], ['1,5e3', '12345678901234567890'], ['0,000001', '7']]), r2);
  const r3 = await saved(browser, 'dot', 2, [['1,234.5', '2.5'], ['−0.25', '1e-7']]);
  check('SP03', 'a decimal point: ' + JSON.stringify(r3.cells), same(r3.cells, [['1234.5', '2.5'], ['-0.25', '1e-7']]), r3);
  const r4 = await saved(browser, 'space', 2, [['1 234,5', '2,5']]);
  check('SP04', 'spaces between the groups: ' + JSON.stringify(r4.cells), same(r4.cells, [['1234,5', '2,5']]), r4);
  const r5 = await saved(browser, 'comma', 1, [['1.5', ''], ['2.5', '']]);
  check('SP05', 'one column, a decimal comma, typed with a point: ' + JSON.stringify(r5.cells), same(r5.cells, [['1,5'], ['2,5']]), r5);
  const r6 = await saved(browser, 'dot', 2, [['1', '2'], ['3', ''], ['4', '5']]);
  check('SP06', 'an empty cell stays empty: ' + JSON.stringify(r6.cells), same(r6.cells, [['1', '2'], ['3', ''], ['4', '5']]), r6);
  check('SP--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
