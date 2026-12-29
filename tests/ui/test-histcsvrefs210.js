// (2.1.0, fix/hist-csv-refs, B-10 A01: ChatGPT's second review of 12-13) "Import a history file", added at the end: a line of the file is
// in the history already only when its minute and its expression are the same with its references (#n) written as the history's numbers.
// Until then every reference was "#" in the comparison: with 10, 20, #1 + 1 in the history, the file's #2 + 1 (21) was taken for #1 + 1
// and not added, and the file's #4 × 2 (42) became #3 × 2: shown 42, and 22 when worked out again.
//   HC01 the history 10, 20, #1 + 1 (11); the file 10, 20, #1 + 1, #2 + 1 (21), #4 × 2 (42), in the same minute: 2 lines added (#2 + 1
//        and #4 × 2 as #4 + … of the history), 5 lines; the last one shown 42 and worked out again (edited in place, the same expression) 42
//   HC02 the same file read again: nothing new (5 lines still)
//   HC03 the file read into an empty history: 5 lines, the last #4 × 2 = 42 (as before)
//   HC04 B-10 A05: a line numbered 1000000 (7): 2 + #1000000 = 9 (it was sent as "2 + #1000000", read 2 + and a comment); a number of
//        11 digits: "There is no line numbered #12345678901", no line made
//   HC--  no page errors
// Usage: node tests/ui/test-histcsvrefs210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

const t0 = new Date(2026, 11, 13, 9, 15, 0).getTime();
const z = (n) => String(n).padStart(2, '0');
const d = new Date(t0), when = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
const CSV = ['"Date","Expression","Result","Number","★","Memo","#"']
  .concat([[1, '10', '10'], [2, '20', '20'], [3, '#1+1', '11'], [4, '#2+1', '21'], [5, '#4*2', '42']].map(([n, e, r]) => [when, '"' + e + '"', '"' + r + '"', r, '', '""', n].join(','))).join('\n') + '\n';

async function open(browser, history) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((h) => {
    try {
      if (sessionStorage.getItem('hc')) return; sessionStorage.setItem('hc', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      if (h.length) { localStorage.setItem('qalc.history', JSON.stringify(h)); localStorage.setItem('qalc.histno', String(h.length)); }
    } catch (e) { }
  }, history);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  // the file read with "Import a history file", added at the end when asked: { asked: the sheet's title, toast }
  const read = async () => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Import a history file/.test(x.textContent)).click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(CSV, 'utf8') });
    await sleep(1200);
    const title = await page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent.replace(/\s+/g, ' ').slice(0, 200) : ''; });
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end/.test(x.textContent)); if (b) b.click(); });
    await sleep(1200);
    const toast = await page.evaluate(() => (document.getElementById('toast') || {}).textContent || '');
    return { title, toast };
  };
  // the last line edited in place with the same expression and = (worked out again)
  const again = async () => {
    const ex = await page.$$('.h-expr');
    await ex[ex.length - 1].click(); await sleep(600);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 50; i++) { await sleep(200); const h = await hist(); if (h.length && h[h.length - 1].edited) break; }
    await sleep(500);
    const h = await hist();
    return h[h.length - 1];
  };
  return { ctx, page, hist, read, again };
}

(async () => {
  const browser = await chromium.launch();
  const base = [{ n: 1, expr: '10', result: '10', base: 10, angle: 'rad', msgs: [], t: t0 }, { n: 2, expr: '20', result: '20', base: 10, angle: 'rad', msgs: [], t: t0 + 1000 },
    { n: 3, expr: '#1+1', result: '11', base: 10, angle: 'rad', msgs: [], t: t0 + 2000 }];
  let P = await open(browser, base);
  const r1 = await P.read();
  const h1 = await P.hist();
  const last = h1[h1.length - 1];
  const a = await P.again();
  check('HC01', 'added: ' + h1.map((l) => '#' + l.n + ' ' + l.expr + ' = ' + l.result).join(' | ') + '; the last worked out again: ' + (a && a.result) + ' (' + r1.title.slice(0, 80) + ')',
    h1.length === 5 && h1[3].expr === '#2+1' && h1[3].result === '21' && last.expr === '#' + h1[3].n + '*2' && last.result === '42' && !!a && a.result === '42', { r1, h1, a });
  const r2 = await P.read();
  const h2 = await P.hist();
  check('HC02', 'read again: ' + h2.length + ' lines; ' + (r2.toast || r2.title).slice(0, 100), h2.length === 5, { r2, h2 });
  await P.ctx.close();
  P = await open(browser, []);
  await P.read();
  const h3 = await P.hist();
  check('HC03', 'into an empty history: ' + h3.map((l) => l.expr + ' = ' + l.result).join(' | '), h3.length === 5 && h3[4].expr === '#4*2' && h3[4].result === '42', h3);
  await P.ctx.close();
  // HC04
  P = await open(browser, [{ n: 1000000, expr: '7', result: '7', base: 10, angle: 'rad', msgs: [], t: t0 }]);
  const calc = async (e) => {
    const n0 = (await P.hist()).length;
    await P.page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(300);
    await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 40 && (await P.hist()).length === n0; i++) await sleep(200);
    await sleep(400);
    const h = await P.hist(), m = await P.page.evaluate(() => (document.getElementById('msg') || {}).textContent || '');
    await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === 'AC').click()); await sleep(300);
    return h.length > n0 ? { line: h[h.length - 1].result } : { line: null, msg: m };
  };
  const big = await calc('2+#1000000'), too = await calc('2+#12345678901');
  await P.ctx.close();
  check('HC04', '#1000000: ' + (big.line || big.msg) + '; 11 digits: ' + (too.line || too.msg), big.line === '9' && too.line === null && /There is no line numbered #12345678901/.test(too.msg || ''), { big, too });
  check('HC--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
