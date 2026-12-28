// (2.1.0, feature/stats-input-guard, B-10 R4-09, I-01, I-02 of ChatGPT's fourth review of 12-13) The statistics keep your table: an
// example is tried in place of it, and a file, a paste or Clear show what they will do first when it is not plain, keep the table of
// before (Undo, "↶ Previous table") and change nothing when that cannot be saved.
//   SG01 I-01  your table 77, 88; "Test scores (1 column)" tapped: a bar "Trying the example…", the example shown, your table still saved;
//              the panel closed and opened: the example still tried, with its bar; the app started again: 77, 88 (until then the example
//              replaced it and was saved)
//   SG02 I-01  an example, then "Back to your table": 77, 88
//   SG03 I-01  an example, then "Use this example": it is saved; Undo: 77, 88
//   SG04 R4-09 2,001 values pasted into the first box: "2,000 of 2,001 rows" and "Only the first 2,000" before; Cancel: 77, 88 saved;
//              again, "Paste 2,000 rows": 2,000 rows; "↶ Previous table": 77, 88 (until then the first 2,000 without a word)
//   SG05 I-02  a CSV Score / 10 / 20 / x / 30: "3 of 4 rows", "row 4" left out (its place in the file), the first row headings, count 3,
//              total 60, mean 20; Cancel changes nothing; Read: 10, 20, 30; Undo: 77, 88
//   SG06 I-02  a CSV 2024,2025 / 1,10 / 2,20 into 2 columns: the first row data at first (numbers), "3 of 3 rows"; marked as headings:
//              "2 of 2 rows"; Read: (1, 10), (2, 20)
//   SG07 I-02  Clear: the table cleared; Undo: 77, 88
//   SG08 I-02  the table cannot be saved (the storage full for qalc.stats): a paste changes nothing (77, 88 shown and saved), said
//   SG09       a plain paste of 5, 6 into the x of row 2 of a table of 2 columns: no sheet, (1, 10), (5, 20), (6, ''); Undo: as before
//   SG10 I-01  a paste into the example tried: not saved; "Back to your table": 77, 88
//   SG--       no page errors
// Usage: node tests/ui/test-statguard210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
const MINE = { mode: 'data', cols: 1, rows: [['77', ''], ['88', '']] };

async function open(browser, stats) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((stats) => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (this === window.localStorage && sessionStorage.getItem('sg.full') && k === 'qalc.stats' && String(v).indexOf('"99"') >= 0) throw new DOMException('full', 'QuotaExceededError');
      return set.call(this, k, v);
    };
    try {
      if (sessionStorage.getItem('sg')) return; sessionStorage.setItem('sg', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.stats', JSON.stringify(stats));
    } catch (e) { }
  }, stats);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const H = { ctx, page };
  H.stats = () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((x) => /^\s*\S*\s*Tools\s*$/.test(x.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Statistics/.test(x.textContent)).click(); await wait(1500);
  });
  H.saved = () => page.evaluate(() => { const t = localStorage.getItem('qalc.stats') || '{}', o = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return { cols: o.cols, rows: o.rows, prev: o.prev || null }; });
  H.shown = () => page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(P.querySelectorAll('.stat-table input')).map((i) => i.value); });
  H.bar = () => page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = P.querySelector('.stat-try'); return b && !b.hidden ? b.textContent : ''; });
  H.tap = (re) => page.evaluate((src) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(P.querySelectorAll('button')).find((x) => new RegExp(src).test(x.textContent.trim())); if (b) b.click(); return !!b; }, re.source);
  H.sheet = () => page.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent : ''; });
  H.sheetTap = (re) => page.evaluate((src) => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => new RegExp(src).test(x.textContent.trim())); if (b) b.click(); return !!b; }, re.source);
  H.undo = () => page.evaluate(() => { const b = Array.from(document.querySelectorAll('#toast button')).find((x) => /Undo/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
  H.paste = (text, at) => page.evaluate(([text, at]) => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), inp = P.querySelectorAll('.stat-table input')[at || 0];
    inp.focus();
    const dt = new DataTransfer(); dt.setData('text', text); dt.setData('text/plain', text);
    inp.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, [text, at]);
  H.csv = async (csv) => {
    const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), H.tap(/^Import a CSV file$/)]);
    await fc.setFiles({ name: 'data.csv', mimeType: 'text/csv', buffer: Buffer.from(csv, 'utf8') });
    await sleep(1000);
  };
  return H;
}
const J = (x) => JSON.stringify(x);

(async () => {
  const browser = await chromium.launch();
  // SG01
  {
    const H = await open(browser, MINE);
    await H.stats();
    await H.tap(/^Test scores/); await sleep(600);
    const bar = await H.bar(), shown = await H.shown(), s1 = await H.saved();
    await H.page.evaluate(() => window.qalcBack()); await sleep(600);
    await H.stats();
    const bar1 = await H.bar();
    await H.page.reload();
    await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(800);
    await H.stats();
    const shown2 = await H.shown(), bar2 = await H.bar();
    check('SG01', 'an example tried: the bar, the example shown, your table still saved; the panel closed and opened: still the example with its bar; the app started again: 77, 88',
      /Trying the example/.test(bar) && shown.length === 10 && J(s1.rows) === J(MINE.rows) && /Trying the example/.test(bar1) && J(shown2) === J(['77', '88']) && !bar2, { bar, shown: shown.length, s1, bar1, shown2, bar2 });
    await H.ctx.close();
  }
  // SG02
  {
    const H = await open(browser, MINE);
    await H.stats();
    await H.tap(/^Height and weight/); await sleep(600);
    await H.tap(/^Back to your table$/); await sleep(600);
    const shown = await H.shown(), s = await H.saved(), bar = await H.bar();
    check('SG02', 'an example, then "Back to your table": 77, 88', J(shown) === J(['77', '88']) && J(s.rows) === J(MINE.rows) && s.cols === 1 && !bar, { shown, s, bar });
    await H.ctx.close();
  }
  // SG03
  {
    const H = await open(browser, MINE);
    await H.stats();
    await H.tap(/^Test scores/); await sleep(600);
    await H.tap(/^Use this example$/); await sleep(600);
    const s1 = await H.saved(), bar = await H.bar();
    const u = await H.undo(); await sleep(600);
    const s2 = await H.saved(), shown = await H.shown();
    check('SG03', 'an example, "Use this example": saved (the table of before kept); Undo: 77, 88',
      s1.rows.length === 10 && J(s1.prev && s1.prev.rows) === J(MINE.rows) && !bar && u && J(s2.rows) === J(MINE.rows) && J(shown) === J(['77', '88']), { s1: s1.rows.length, prev: s1.prev, bar, u, s2, shown });
    await H.ctx.close();
  }
  // SG04
  {
    const H = await open(browser, MINE);
    await H.stats();
    const many = Array.from({ length: 2001 }, (_, i) => String(i + 1)).join('\n');
    await H.paste(many); await sleep(800);
    const sh = await H.sheet();
    await H.sheetTap(/^Cancel$/); await sleep(400);
    const s1 = await H.saved(), shown1 = await H.shown();
    await H.paste(many); await sleep(800);
    const go = await H.sheetTap(/^Paste 2,000 rows$/); await sleep(1200);
    const s2 = await H.saved();
    const back = await H.tap(/Previous table/); await sleep(600);
    const s3 = await H.saved();
    check('SG04', '2,001 pasted: "2,000 of 2,001 rows", "Only the first 2,000" first; Cancel keeps 77, 88; Paste 2,000 rows; ↶ Previous table: 77, 88',
      /2,000 of 2,001 rows/.test(sh) && /Only the first 2,000/.test(sh) && J(s1.rows) === J(MINE.rows) && J(shown1) === J(['77', '88']) && go && s2.rows.length === 2000 && s2.rows[1999][0] === '2000'
        && back && J(s3.rows) === J(MINE.rows), { sh: sh.slice(0, 300), s1, go, s2: s2.rows && s2.rows.length, back, s3 });
    await H.ctx.close();
  }
  // SG05
  {
    const H = await open(browser, MINE);
    await H.stats();
    await H.csv('Score\n10\n20\nx\n30\n');
    const sh = await H.sheet(), head = await H.page.evaluate(() => { const b = document.querySelector('#sheet.open .stat-read-head input'); return b ? b.checked : null; });
    await H.sheetTap(/^Cancel$/); await sleep(400);
    const s0 = await H.saved();
    await H.csv('Score\n10\n20\nx\n30\n');
    await H.sheetTap(/^Import 3 rows$/); await sleep(1000);
    const s1 = await H.saved(), t = await H.page.evaluate(() => (document.getElementById('toast') || {}).textContent || '');
    const u = await H.undo(); await sleep(600);
    const s2 = await H.saved();
    check('SG05', 'a CSV: "3 of 4 rows", row 4 left out, the first row headings, count 3 · total 60 · mean 20; Cancel nothing; Read: 10, 20, 30; Undo: 77, 88',
      /3 of 4 rows/.test(sh) && /Left out \(empty or not a number\): row 4/.test(sh) && head === true && /Count 3 · total 60 · mean 20/.test(sh) && J(s0.rows) === J(MINE.rows)
        && J(s1.rows) === J([['10', ''], ['20', ''], ['30', '']]) && /Imported 3 rows/.test(t) && u && J(s2.rows) === J(MINE.rows), { sh: sh.slice(0, 400), head, s0, s1, t, u, s2 });
    await H.ctx.close();
  }
  // SG06
  {
    const H = await open(browser, { mode: 'data', cols: 2, rows: [['1', '1']] });
    await H.stats();
    await H.csv('2024,2025\n1,10\n2,20\n');
    const sh1 = await H.sheet(), head1 = await H.page.evaluate(() => { const b = document.querySelector('#sheet.open .stat-read-head input'); return b ? b.checked : null; });
    await H.page.evaluate(() => { const b = document.querySelector('#sheet.open .stat-read-head input'); if (b) b.click(); });
    await sleep(300);
    const sh2 = await H.sheet();
    await H.sheetTap(/^Import 2 rows$/); await sleep(1000);
    const s = await H.saved();
    check('SG06', 'a CSV 2024,2025 / 1,10 / 2,20: data at first ("3 of 3 rows"); marked as headings: "2 of 2 rows"; Read: (1, 10), (2, 20)',
      head1 === false && /3 of 3 rows/.test(sh1) && /2 of 2 rows/.test(sh2) && J(s.rows) === J([['1', '10'], ['2', '20']]), { sh1: sh1.slice(0, 300), head1, sh2: sh2.slice(0, 300), s });
    await H.ctx.close();
  }
  // SG07
  {
    const H = await open(browser, MINE);
    await H.stats();
    await H.tap(/^Clear$/); await sleep(600);
    const s1 = await H.saved();
    const u = await H.undo(); await sleep(600);
    const s2 = await H.saved();
    check('SG07', 'Clear, then Undo: 77, 88', s1.rows.every((r) => !r[0]) && u && J(s2.rows) === J(MINE.rows), { s1, u, s2 });
    await H.ctx.close();
  }
  // SG08
  {
    const H = await open(browser, MINE);
    await H.stats();
    await H.page.evaluate(() => sessionStorage.setItem('sg.full', '1'));
    await H.paste('99\n98\n97'); await sleep(1000);
    const sh = await H.sheet(), shown = await H.shown(), s = await H.saved();
    check('SG08', 'the table cannot be saved: the paste changes nothing (77, 88 shown and saved), said',
      /Nothing was changed: the table could not be saved/.test(sh) && J(shown) === J(['77', '88']) && J(s.rows) === J(MINE.rows), { sh, shown, s });
    await H.ctx.close();
  }
  // SG09
  {
    const two = { mode: 'data', cols: 2, rows: [['1', '10'], ['2', '20']] };
    const H = await open(browser, two);
    await H.stats();
    await H.paste('5\n6', 2); await sleep(800);
    const sh = await H.sheet(), s1 = await H.saved();
    const u = await H.undo(); await sleep(600);
    const s2 = await H.saved();
    check('SG09', 'a plain paste of 5, 6 into the x of row 2: no sheet, (1, 10), (5, 20), (6, ""); Undo: as before',
      !sh && J(s1.rows) === J([['1', '10'], ['5', '20'], ['6', '']]) && u && J(s2.rows) === J(two.rows), { sh, s1, u, s2 });
    await H.ctx.close();
  }
  // SG10
  {
    const H = await open(browser, MINE);
    await H.stats();
    await H.tap(/^Test scores/); await sleep(600);
    await H.paste('5\n6\n7'); await sleep(800);
    const shown = await H.shown(), s1 = await H.saved();
    await H.tap(/^Back to your table$/); await sleep(600);
    const shown2 = await H.shown();
    check('SG10', 'a paste into the example tried: shown, not saved; "Back to your table": 77, 88',
      J(shown) === J(['5', '6', '7']) && J(s1.rows) === J(MINE.rows) && J(shown2) === J(['77', '88']), { shown, s1, shown2 });
    await H.ctx.close();
  }
  check('SG--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
