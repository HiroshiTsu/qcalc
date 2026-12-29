// (2.1.0, fix/csv-append-answers, B-10 R6-04: ChatGPT's sixth review of 12-14, J6-01 in part) "Import a history file", added at the end:
// a line of the file is in the history already only when its answer, its ≈ and its kind (a calculation or a line of a tool) are the same
// too, and its memo (when the file has one). Until then the minute and the expression decided it: with 1, ans + 1 (2) in the history and
// a file of the same minute 8, ans + 1 (9), #2 × 2 (18), the 9 was taken for the 2 and dropped, and the file's last line became #2 × 2:
// shown 18, and 4 when worked out again. On the page, with the engine (the last line worked out again).
//   CA01 (R6-04) the history 1, ans + 1 (2); the file 8, ans + 1 (9), #2 × 2 (18): 5 lines, the 9 kept as #4, the last line #4*2 (18,
//        and 18 worked out again); the message says that 1 line with a different answer was added with a new number
//   CA02 (R6-04) the same file read again: nothing new (5 lines)
//   CA03 (R6-04) the history exported and read back at the end, in the formats dot, comma and space: nothing new (an answer with groups of
//        digits, one with ≈, a line of a tool, a negative number); not taken for lines with another answer
//   CA04 (R6-04) the memo: a line of the file with the same minute, expression and answer, and another memo, is added (the memo kept);
//        with no memo in the file it is the line of the history (not added)
//   CA05 (R6-04) ≈: the file's ≈ 0.3333333333 is not the history's 1/3 = 0.3333333333 exact (added)
//   CA06 the sheet before adding says how many lines have a different answer; Japanese: 答えの違う 1 行
//   CA--  no page errors
// Usage: node tests/ui/test-csvappend210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }

const t0 = new Date(2026, 11, 14, 9, 12, 0).getTime();
const z = (n) => String(n).padStart(2, '0');
const d0 = new Date(t0), WHEN = d0.getFullYear() + '-' + z(d0.getMonth() + 1) + '-' + z(d0.getDate()) + ' ' + z(d0.getHours()) + ':' + z(d0.getMinutes());
const csvOf = (rows) => ['"Date","Expression","Result","Number","★","Memo","#"'].concat(rows.map(([n, e, r, memo]) => [WHEN, '"' + e + '"', '"' + r + '"', r.replace(/^≈ /, ''), '', '"' + (memo || '') + '"', n].join(','))).join('\n') + '\n';
const line = (n, expr, result, k, more) => Object.assign({ n, expr, result, base: 10, angle: 'rad', msgs: [], t: t0 + k * 1000 }, more || {});

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, acceptDownloads: true, locale: o.lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('ca')) return; sessionStorage.setItem('ca', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt || 'dot' }));
      if (o.history) { localStorage.setItem('qalc.history', JSON.stringify(o.history)); localStorage.setItem('qalc.histno', String(o.history.length)); }
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  // "Import a history file" with this text: the sheet's title (when it asks), then "Add them at the end"; the toast after
  const read = async (text) => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Import a history file|履歴を読み込む/.test(x.textContent)).click();
    })]);
    await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') });
    let title = '';
    for (let i = 0; i < 30 && !title; i++) { await sleep(200); title = await page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? (s.querySelector('.stitle') || {}).textContent || '' : ''; }); }
    await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Add (?:them|it) at the end|後ろに足す/.test(x.textContent)); if (b) b.click(); });
    let toast = '';
    for (let i = 0; i < 30 && !toast; i++) { await sleep(200); toast = await page.evaluate(() => { const t = document.querySelector('#toast'); return t && t.classList.contains('show') ? t.textContent : ''; }); }
    await sleep(400);
    return { title, toast };
  };
  // "Export the history": the file's text
  const exportText = async () => {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Export the history|履歴を書き出す/.test(x.textContent)).click();
    })]);
    return require('fs').readFileSync(await dl.path(), 'utf8');
  };
  return { ctx, page, hist, read, exportText };
}

(async () => {
  const browser = await chromium.launch();
  // CA01, CA02
  {
    const P = await open(browser, { history: [line(1, '1', '1', 1), line(2, 'ans+1', '2', 2)] });
    const CSV = csvOf([[1, '8', '8'], [2, 'ans+1', '9'], [3, '#2*2', '18']]);
    const r1 = await P.read(CSV);
    const h1 = await P.hist();
    // the last line edited in place with the same expression and = (worked out again)
    const ex = await P.page.$$('.h-expr');
    await ex[ex.length - 1].click(); await sleep(600);
    await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    let again = null;
    for (let i = 0; i < 50; i++) { await sleep(200); const h = await P.hist(); if (h.length && h[h.length - 1].edited) { again = h[h.length - 1]; break; } }
    await sleep(500);
    const nine = h1.find((l) => l.result === '9');
    check('CA01', 'the file 8, ans + 1 (9), #2 × 2 (18) added: ' + h1.map((l) => '#' + l.n + ' ' + l.expr + ' = ' + l.result).join(' | ') + '; worked out again ' + (again && again.result) + '; "' + r1.toast + '"',
      h1.length === 5 && !!nine && nine.n === 4 && h1[4].expr === '#4*2' && h1[4].result === '18' && !!again && again.result === '18'
        && /1 line with a different answer/.test(r1.toast) && /new number/.test(r1.toast), { r1, h1: h1.map((l) => [l.n, l.expr, l.result]), again: again && [again.expr, again.result] });
    const r2 = await P.read(CSV);
    const h2 = await P.hist();
    check('CA02', 'the same file read again: nothing new (' + h2.length + ' lines; "' + r2.toast + '")', h2.length === 5 && /Nothing new to add/.test(r2.toast), { r2, n: h2.length });
    check('CA06', 'the sheet before adding said: "' + r1.title + '"', /1 line with a different answer will be added as a new line/.test(r1.title), r1);
    await P.ctx.close();
  }
  // CA03: exported and read back, in three formats
  for (const numfmt of ['dot', 'comma', 'space']) {
    const hs = [line(1, '1234567*3', '3703701', 1), line(2, '1/3', '0.3333333333', 2, { approx: true }), line(3, '-2.5*1000', '-2500', 3),
      line(4, '', 'FF', 4, { tool: 'numrep', icon: '⒉', tin: '255', state: null }), line(5, '#1+1', '3703702', 5), line(6, 'ans+1', '3703703', 6)];
    const P = await open(browser, { numfmt, history: hs });
    const text = await P.exportText();
    const r = await P.read(text);
    const h = await P.hist();
    check('CA03', numfmt + ': the history exported and read back at the end: nothing new (' + h.length + ' lines; "' + r.toast + '")', h.length === hs.length && /Nothing new to add/.test(r.toast), { r, text: text.slice(0, 600), h: h.map((l) => [l.n, l.expr, l.result]) });
    await P.ctx.close();
  }
  // CA04: the memo
  {
    const P = await open(browser, { history: [line(1, '5*5', '25', 1, { note: 'area' })] });
    const r1 = await P.read(csvOf([[1, '5*5', '25', 'a garden']]));
    const h1 = await P.hist();
    const r2 = await P.read(csvOf([[1, '5*5', '25', '']]));
    const h2 = await P.hist();
    check('CA04', 'the same line with another memo is added (' + h1.length + ' lines, memos ' + h1.map((l) => l.note).join(', ') + '); with no memo in the file it is not (' + h2.length + ')',
      h1.length === 2 && h1[1].note === 'a garden' && h1[0].note === 'area' && h2.length === 2 && /Nothing new to add/.test(r2.toast), { r1, r2, h1: h1.map((l) => [l.n, l.expr, l.result, l.note]) });
    await P.ctx.close();
  }
  // CA05: ≈
  {
    const P = await open(browser, { history: [line(1, '1/3', '0.3333333333', 1)] });
    const r = await P.read(csvOf([[1, '1/3', '≈ 0.3333333333']]));
    const h = await P.hist();
    check('CA05', 'the file\'s ≈ 0.3333333333 is not the history\'s = 0.3333333333: added (' + h.length + ' lines)', h.length === 2 && !!h[1].approx && !h[0].approx, { r, h: h.map((l) => [l.n, l.expr, l.result, l.approx]) });
    await P.ctx.close();
  }
  // CA06 in Japanese
  {
    const P = await open(browser, { lang: 'ja', history: [line(1, '1', '1', 1), line(2, 'ans+1', '2', 2)] });
    const r = await P.read(csvOf([[1, '8', '8'], [2, 'ans+1', '9'], [3, '#2*2', '18']]).replace('"Date","Expression","Result","Number","★","Memo","#"', '"日時","式","結果","数値","★","メモ","#"'));
    check('CA06', 'Japanese: the sheet "' + r.title + '", the toast "' + r.toast + '"', /答えの違う 1 行/.test(r.title) && /答えの違う 1 行を新しい番号で足しました/.test(r.toast), r);
    await P.ctx.close();
  }
  check('CA--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
