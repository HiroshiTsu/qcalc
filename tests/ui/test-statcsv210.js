// (2.1.0, fix/stats-csv, B-10 R4-04: ChatGPT's fourth review of 12-13) A CSV read into the statistics: the first row is a heading only when
// it is not a number in the columns chosen. Until then a cell that was not a number anywhere in it (東京 of 東京,10) made it one: 東京,10 /
// 大阪,20 / 京都,30, its second column read, gave 20 and 30 (the mean 25, not 20).
//   SC01 東京,10 / 大阪,20 / 京都,30, 1 column, the second: 10, 20, 30
//   SC02 場所,金額 above it: the same 3 (the heading left out)
//   SC03 2 columns of 地名,x,y (東京,1,10 / 大阪,2,20 / 京都,3,30), x the second, y the third: (1, 10), (2, 20), (3, 30), the pairs kept
//   SC04 a row with a cell empty or not a number: left out, said with its place in the file ("row 3"; (2.1.0, feature/stats-input-guard)
//        in the sheet before reading)
//   SC--  no page errors
// Usage: node tests/ui/test-statcsv210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

// the CSV read into the statistics with cols columns, the columns chosen in order (their place: 1, 2, 3): { rows, toast }
async function read(browser, csv, cols, choose) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((cols) => {
    try {
      if (sessionStorage.getItem('sc')) return; sessionStorage.setItem('sc', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.stats', JSON.stringify({ mode: 'data', cols, rows: [['1', cols === 2 ? '1' : '']] }));
    } catch (e) { }
  }, cols);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((x) => /^\s*\S*\s*Tools\s*$/.test(x.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Statistics/.test(x.textContent)).click(); await wait(1500);
  });
  const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(() => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    Array.from(P.querySelectorAll('button')).find((x) => /^Import a CSV file$/.test(x.textContent.trim())).click();
  })]);
  await fc.setFiles({ name: 'data.csv', mimeType: 'text/csv', buffer: Buffer.from(csv, 'utf8') });
  await sleep(1000);
  // ((2.1.0, feature/stats-input-guard, B-10 I-02) the columns are chosen, and the rows read confirmed, in one sheet before the table changes
  // (until then a sheet for each column, and the file read at once): the columns set in its boxes when it has them, then "Read n rows")
  await page.evaluate((choose) => {
    const sels = Array.from(document.querySelectorAll('#sheet.open .stat-read-col select'));
    sels.forEach((x, i) => { x.value = String(choose[i] - 1); x.dispatchEvent(new Event('change', { bubbles: true })); });
  }, choose);
  await sleep(300);
  const sheet = await page.evaluate(() => { const x = document.querySelector('#sheet.open'); return x ? x.textContent : ''; });
  await page.evaluate(() => { const b = document.querySelector('#sheet.open .stat-read-go'); if (b) b.click(); });
  await sleep(1000);
  const toast = await page.evaluate(() => (document.getElementById('toast') || {}).textContent || '');
  const rows = await page.evaluate(() => { const t = localStorage.getItem('qalc.stats') || '{}', o = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return o.rows; });
  await ctx.close();
  return { rows, toast, sheet };
}

(async () => {
  const browser = await chromium.launch();
  const a = await read(browser, '東京,10\n大阪,20\n京都,30\n', 1, [2]);
  check('SC01', 'no heading: ' + JSON.stringify(a.rows), JSON.stringify(a.rows) === '[["10",""],["20",""],["30",""]]', a);
  const b = await read(browser, '場所,金額\n東京,10\n大阪,20\n京都,30\n', 1, [2]);
  check('SC02', 'a heading: ' + JSON.stringify(b.rows), JSON.stringify(b.rows) === '[["10",""],["20",""],["30",""]]', b);
  const c = await read(browser, '東京,1,10\n大阪,2,20\n京都,3,30\n', 2, [2, 3]);
  check('SC03', 'x and y: ' + JSON.stringify(c.rows), JSON.stringify(c.rows) === '[["1","10"],["2","20"],["3","30"]]', c);
  const d = await read(browser, 'x,y\n1,10\n2,\n3,abc\n4,40\n', 2, [1, 2]);
  // ((2.1.0, feature/stats-input-guard, I-02) the rows left out are said in the sheet before reading, no longer in the message after it)
  check('SC04', 'rows left out: ' + JSON.stringify(d.rows) + ' · ' + d.sheet, JSON.stringify(d.rows) === '[["1","10"],["4","40"]]' && /Left out \(empty or not a number\): row 3, 4/.test(d.sheet), d);
  check('SC--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
