// (2.1.0, ChatGPT's sixth review of 12-14: the reviewer's own check on the page, not ChatGPT's check6.cjs (Node VM)) The three first
// items, on the page itself with the engine (Chromium and the test server): what a person does and sees.
//   RB01 R6-04 "Import a history file", added at the end: the history 1, ans + 1 (2); the file 8, ans + 1 (9), #2 × 2 (18), all in the
//        same minute. The file's ans + 1 (9) is not the history's ans + 1 (2): 5 lines, the 9 kept, the last line refers to the 9 and is
//        18 when worked out again (it was 4 lines: the 9 dropped as "the same", the last line #2 × 2 = 18 shown and 4 worked out again);
//        the file read again adds nothing
//   RB02 R6-02 the statistics, 2 columns, a decimal comma set, typed with a point (1.5, 2.5, 10.5 in both columns; the tool takes them as
//        1.5 …): "Save as CSV" writes both columns the same way, each read back as typed (it was "1.5";"15": the second column's point
//        dropped as a separator of groups)
//   RB03 R6-01 the statistics, 1 column, 1,234 and 2,345 typed with a decimal point (sum 3,579), then the format set to a decimal comma
//        in Settings: the tool opened again keeps the sum 3579 (it was 3,579 with a decimal comma: 3.579)
//   RB--  no page errors
// Usage: node tests/ui/test-review6-top210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('rb')) return; sessionStorage.setItem('rb', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt || 'dot' }));
      if (o.history) { localStorage.setItem('qalc.history', JSON.stringify(o.history)); localStorage.setItem('qalc.histno', String(o.history.length)); }
      if (o.stats) localStorage.setItem('qalc.stats', JSON.stringify(o.stats));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  return { ctx, page, hist };
}
const back = (page) => page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); } });
async function statsOpen(page) {
  await back(page);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Statistics/.test(b.textContent)).click(); await wait(1500);
  });
}
async function statsRows(page) {
  let rows = [];
  for (let i = 0; i < 40; i++) {
    rows = await page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(P.querySelectorAll('.geo-row')).map((r) => ({ name: ((r.querySelector('.geo-name') || {}).firstChild || {}).textContent || '', val: (r.querySelector('.geo-val') || {}).textContent || '' })); });
    if (rows.length && rows.every((r) => r.val && r.val !== '…')) break;
    await sleep(400);
  }
  return rows;
}
async function setFormat(page, k) {
  await back(page);
  await page.evaluate(async (k) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer > button')).find((x) => /(Settings|設定)/.test(x.textContent)).click(); await wait(900);
    const sel = Array.from(document.querySelectorAll('.panel.open select')).find((s) => Array.from(s.options).some((o) => o.value === 'comma'));
    sel.value = k; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(600);
  }, k);
}
// a number as the page shows it in a format ('dot': 1,234.5; 'comma': 1.234,5; 'space': 1 234,5)
const parse = (t, f) => { let s = String(t || '').replace(/[\s  ]/g, '').replace(/−/g, '-'); s = f === 'dot' ? s.replace(/,/g, '') : s.replace(/\./g, '').replace(',', '.'); return Number(s); };

(async () => {
  const browser = await chromium.launch();
  // RB01
  const t0 = new Date(2026, 11, 14, 9, 12, 0).getTime();
  const z = (n) => String(n).padStart(2, '0'), d = new Date(t0), when = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
  const CSV = ['"Date","Expression","Result","Number","★","Memo","#"']
    .concat([[1, '8', '8'], [2, 'ans+1', '9'], [3, '#2*2', '18']].map(([n, e, r]) => [when, '"' + e + '"', '"' + r + '"', r, '', '""', n].join(','))).join('\n') + '\n';
  const line = (n, expr, result, k) => ({ n, expr, result, base: 10, angle: 'rad', msgs: [], t: t0 + k * 1000 });
  let P = await open(browser, { history: [line(1, '1', '1', 1), line(2, 'ans+1', '2', 2)] });
  const read = async () => {
    const [fc] = await Promise.all([P.page.waitForEvent('filechooser', { timeout: 20000 }), P.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Import a history file/.test(x.textContent)).click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(CSV, 'utf8') });
    await sleep(1200);
    await P.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end/.test(x.textContent)); if (b) b.click(); });
    await sleep(1500);
  };
  await read();
  const h1 = await P.hist();
  // the last line edited in place with the same expression and = (worked out again)
  const ex = await P.page.$$('.h-expr');
  await ex[ex.length - 1].click(); await sleep(600);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
  let again = null;
  for (let i = 0; i < 50; i++) { await sleep(200); const h = await P.hist(); if (h.length && h[h.length - 1].edited) { again = h[h.length - 1]; break; } }
  await sleep(500);
  await read();
  const h2 = await P.hist();
  const nine = h1.find((l) => l.result === '9');
  check('RB01', 'R6-04 added: ' + h1.map((l) => '#' + l.n + ' ' + l.expr + ' = ' + l.result).join(' | ') + '; the last worked out again: ' + (again && again.result) + '; read again: ' + h2.length + ' lines',
    h1.length === 5 && !!nine && h1[4].expr === '#' + nine.n + '*2' && !!again && again.result === '18' && h2.length === 5, { h1: h1.map((l) => [l.n, l.expr, l.result]), again: again && [again.expr, again.result], h2: h2.length });
  await P.ctx.close();
  // RB02
  const typed = [['1.5', '1.5'], ['2.5', '2.5'], ['10.5', '10.5']];
  P = await open(browser, { numfmt: 'comma', stats: { mode: 'data', cols: 2, rows: typed } });
  await statsOpen(P.page);
  const shown2 = await statsRows(P.page);
  const [dl] = await Promise.all([P.page.waitForEvent('download', { timeout: 20000 }), P.page.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(Q.querySelectorAll('button')).find((b) => /^Save as CSV/.test(b.textContent)).click(); })]);
  const text = require('fs').readFileSync(await dl.path(), 'utf8').replace(/^﻿/, '');
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  const cells = lines.slice(1).map((l) => l.split(';').map((c) => c.replace(/^"|"$/g, '')));
  const got = cells.map((r) => r.map((c) => parse(c, 'comma')));
  // (both cells of a row written alike, and each read in the format set, a decimal comma, as the number typed)
  check('RB02', 'R6-02 a decimal comma, typed with a point: the CSV ' + lines.slice(1).join(' / ') + ' (the tool showed the mean ' + ((shown2.find((r) => /^Mean/.test(r.name)) || {}).val || '') + ')',
    got.length === typed.length && cells.every((r) => r.length === 2 && r[0] === r[1]) && got.every((r, i) => r[0] === Number(typed[i][0]) && r[1] === Number(typed[i][1])), { lines, readInCommaFormat: got });
  await P.ctx.close();
  // RB03
  P = await open(browser, { numfmt: 'dot', stats: { mode: 'data', cols: 1, rows: [['', '']] } });
  await statsOpen(P.page);
  await P.page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const Q = Array.from(document.querySelectorAll('.panel.open')).pop();
    const typeIn = async (i, v) => { const inp = Q.querySelectorAll('.stat-table input')[i]; inp.value = v; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(400); };
    await typeIn(0, '1,234');
    const add = Array.from(Q.querySelectorAll('button')).find((b) => /^\+$|Add a row|行を足す/.test(b.textContent) || /Add a row/.test(b.getAttribute('aria-label') || ''));
    if (Q.querySelectorAll('.stat-table input').length < 2 && add) { add.click(); await wait(500); }
    await typeIn(1, '2,345');
  });
  const before = await statsRows(P.page);
  const sum0 = (before.find((r) => /^Sum/.test(r.name)) || {}).val;
  const stored0 = await P.page.evaluate(() => localStorage.getItem('qalc.stats'));
  await setFormat(P.page, 'comma');
  await statsOpen(P.page);
  const after = await statsRows(P.page);
  const sum1 = (after.find((r) => /^Sum/.test(r.name)) || {}).val;
  const cellsNow = await P.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.stat-table input')).map((i) => i.value));
  check('RB03', 'R6-01 1,234 and 2,345 with a decimal point: sum ' + sum0 + ' (' + parse(sum0, 'dot') + '); the format set to a decimal comma: the cells ' + JSON.stringify(cellsNow) + ', sum ' + sum1 + ' (' + parse(sum1, 'comma') + ')',
    parse(sum0, 'dot') === 3579 && parse(sum1, 'comma') === 3579, { stored0 });
  await P.ctx.close();
  check('RB--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
