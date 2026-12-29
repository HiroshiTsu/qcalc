// (2.1.0, fix/notes-names, B-10 R3-04: ChatGPT's third review of 12-13) The names of the calculation notes replaced once, in what was
// typed only. Each name was replaced in the line as the longer names had left it: 距離 = 5 m, m = 2, then 距離 × 4 was (5 (2)) × 4 = 40
// (the unit m of 5 m taken for the name m), not 20 m.
//   NN01 距離 = 5 m, m = 2, 距離 * 4, #1 * 4: both 20 m (it was 40 and 20 m)
//   NN02 as before: n = 2 in place of m (20 m, 20 m); a name inside a longer one (ab = 3, a = 2, ab + a = 5); ans (5, ans × 2 = 10); a name
//        defined again (x = 2, x = x + 1, x × 10 = 30); a name that is also a word of the line (rate = 3, rate × 2 = 6)
//   NN--  no page errors
// Usage: node tests/ui/test-notenames210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

// the notes with these lines: the answer of each line as shown
async function notes(browser, lines, lang) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('nn')) return; sessionStorage.setItem('nn', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
      localStorage.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'Memo 1', lines: o.lines }], cur: 1 }));
    } catch (e) { }
  }, { lines, lang: lang || 'en' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click()); await sleep(900);
  await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes|計算メモ/.test(b.textContent)).click());
  let r = null;
  for (let i = 0; i < 100; i++) {
    await sleep(300);
    r = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => (l.querySelector('.note-res') || {}).textContent || ''));
    if (r.length >= lines.length && r.slice(0, lines.length).every((x, k) => x || !lines[k].trim())) break;
  }
  await ctx.close();
  return r.slice(0, lines.length).map((x) => x.replace(/\s+/g, ' ').trim());
}

(async () => {
  const browser = await chromium.launch();
  const a = await notes(browser, ['距離 = 5 m', 'm = 2', '距離 * 4', '#1 * 4'], 'ja');
  check('NN01', '距離 = 5 m, m = 2: ' + a.join(' | '), /^= 20 m$/.test(a[2]) && /^= 20 m$/.test(a[3]), a);
  const b = await notes(browser, ['距離 = 5 m', 'n = 2', '距離 * 4', '#1 * 4'], 'ja');
  const c = await notes(browser, ['ab = 3', 'a = 2', 'ab + a', '5', 'ans * 2', 'x = 2', 'x = x + 1', 'x * 10', 'rate = 3', 'rate * 2']);
  check('NN02', 'as before: ' + b.join(' | ') + ' || ' + c.join(' | '), /^= 20 m$/.test(b[2]) && /^= 20 m$/.test(b[3]) && /^= 5$/.test(c[2]) && /^= 10$/.test(c[4]) && /^= 30$/.test(c[7]) && /^= 6$/.test(c[9]), { b, c });
  check('NN--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
