// (2.1.0, fix/notes-paste, B-10 R3-02: ChatGPT's third review of 12-13) Lines pasted into the calculation notes past their 300 lines. The
// lines past 300 were cut, the last one with the text after the caret: line 300 "1234", the caret after 12, "5" and "6" pasted, and line
// 300 was "125" (34 lost). Now nothing is pasted when the memo would have more than 300 lines, and a toast says why.
//   NP01 300 lines, the caret in line 300 "1234" after 12, "5\n6" pasted: the memo as it was (300 lines, "1234"), "Not pasted: a memo keeps
//        300 lines at most (it would have 301)"; the same after the page is loaded again
//   NP02 299 lines: "125" and "634" (300 lines)
//   NP03 300 lines, the caret in line 10: nothing changed (line 10 and line 300 as they were)
//   NP04 299 lines, "23" of "1234" selected, "5\n6" pasted: "15" and "64"
//   NP05 298 lines, "5\n6\n" (a line break at the end): "125", "6", "34" (300 lines)
//   NP--  no page errors
// Usage: node tests/ui/test-notepaste210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

// a memo of n lines (line k: "k", the line at `at` "1234"), the notes opened, text pasted into line `at` with the selection [a, b]:
// { lines, toast, again (the lines after the page is loaded again) }
async function paste(browser, n, at, text, a, b) {
  const lines = Array.from({ length: n }, (_, k) => String(k + 1));
  lines[at - 1] = '1234';
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((lines) => {
    try {
      if (sessionStorage.getItem('np')) return; sessionStorage.setItem('np', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'Memo 1', lines }], cur: 1 }));
    } catch (e) { }
  }, lines);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const open = () => page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((x) => /Tools/.test(x.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Calculation notes/.test(x.textContent)).click(); await wait(1500);
  });
  const saved = () => page.evaluate(() => { const t = localStorage.getItem('qalc.notes') || '{}', o = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return (o && o.kept === 1 ? o.t : o).memos[0].lines; }); // ((2.2.1) kept since stage 3: { kept: 1, nf, t })
  await open();
  const toast = await page.evaluate(async ([at, text, a, b]) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const inp = Array.from(document.querySelectorAll('.panel.open .note-line input'))[at - 1];
    inp.focus(); inp.setSelectionRange(a, b);
    const dt = new DataTransfer(); dt.setData('text', text); dt.setData('text/plain', text);
    inp.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    await wait(1200);
    return (document.getElementById('toast') || {}).textContent || '';
  }, [at, text, a, b]);
  await sleep(800);
  const after = await saved();
  await page.reload();
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const again = await saved();
  await ctx.close();
  return { lines: after, toast, again };
}

(async () => {
  const browser = await chromium.launch();
  const r1 = await paste(browser, 300, 300, '5\n6', 2, 2);
  check('NP01', '300 lines: ' + r1.lines.length + ' lines, line 300 "' + r1.lines[299] + '"; ' + r1.toast + '; loaded again: ' + r1.again.length + ', "' + r1.again[299] + '"',
    r1.lines.length === 300 && r1.lines[299] === '1234' && /Not pasted: a memo keeps 300 lines at most \(it would have 301\)/.test(r1.toast) && r1.again.length === 300 && r1.again[299] === '1234', r1);
  const r2 = await paste(browser, 299, 299, '5\n6', 2, 2);
  check('NP02', '299 lines: ' + r2.lines.slice(-2).join(', ') + ' (' + r2.lines.length + ' lines)', r2.lines.length === 300 && r2.lines[298] === '125' && r2.lines[299] === '634' && r2.again[299] === '634', r2.lines.slice(-3));
  const r3 = await paste(browser, 300, 10, '5\n6', 2, 2);
  check('NP03', '300 lines, line 10: ' + r3.lines[9] + ', line 300 ' + r3.lines[299] + ' (' + r3.lines.length + ')', r3.lines.length === 300 && r3.lines[9] === '1234' && r3.lines[299] === '300', r3.lines.slice(8, 12));
  const r4 = await paste(browser, 299, 299, '5\n6', 1, 3);
  check('NP04', '"23" selected: ' + r4.lines.slice(-2).join(', '), r4.lines.length === 300 && r4.lines[298] === '15' && r4.lines[299] === '64', r4.lines.slice(-3));
  const r5 = await paste(browser, 298, 298, '5\n6\n', 2, 2);
  check('NP05', 'a line break at the end: ' + r5.lines.slice(-3).join(', ') + ' (' + r5.lines.length + ')', r5.lines.length === 300 && r5.lines[297] === '125' && r5.lines[298] === '6' && r5.lines[299] === '34', r5.lines.slice(-4));
  check('NP--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
