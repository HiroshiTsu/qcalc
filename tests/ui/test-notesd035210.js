// (2.1.0, fix/notes-d035, B-10 R3-10 and R3-12 of ChatGPT's third review of 12-13, as the owner decided in D-035) The calculation notes:
// a pasted "x-1" stays a subtraction, and a line that relies on a line in error gives no answer.
//   ND01 R3-10 under x = 10 and y = 20, "x-1" and "y-2" pasted: the lines as pasted, 9 and 18 (until then x = −1 and y = −2)
//   ND02 R3-10 "りんご 100", "みかん 200" and "値引 -50" pasted: names and amounts as before (りんご = 100 …, 値引 = −50)
//   ND03 R3-12 5, #9, ans + 1: the third line "Fix the error on line 2 above" (until then 6)
//   ND04 R3-12 100, #?, 合計: no total, "… line 2 …" (until then Total 100)
//   ND05 R3-12 価格 = 123, 価格 = #?, 価格 × 2: "… line 2 …" (until then 246)
//   ND06 R3-12 5, #9, ans + 1, ans + 1: the fourth also "… line 2 …" (where the error began)
//   ND07 R3-12 5, a blank line, a note, ans + 1: 6 (blank lines and notes passed over as before); x = 10, y = 20, x + y, 合計: 30 and 71 (5 + 6 + 10 + 20 + 30)
//   ND08 R3-12 5, #9, ans + 1, then line 2 made #1: 5 and 6 (worked out again)
//   ND--  no page errors
// Usage: node tests/ui/test-notesd035210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, lines) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'ja-JP' });
  await ctx.addInitScript((lines) => {
    try {
      if (sessionStorage.getItem('nd')) return; sessionStorage.setItem('nd', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: 'dot' }));
      localStorage.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'M', lines }], cur: 1 }));
    } catch (e) { }
  }, lines);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /^\s*\S*\s*Tools\s*$/.test(b.textContent)).click(); await wait(800);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes/.test(b.textContent)).click(); await wait(2500);
  });
  const H = { ctx, page };
  // the lines and their results: [[text, result]]
  H.lines = async () => { await sleep(1500); await page.waitForFunction(() => !document.querySelector('.panel.open [data-old]'), null, { timeout: 30000 }); return page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((r) => [r.querySelector('input').value, (r.querySelector('.note-res') || {}).textContent || ''])); };
  H.paste = (k, text) => page.evaluate(([k, text]) => {
    const inp = document.querySelectorAll('.panel.open .note-line input')[k];
    inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
    const dt = new DataTransfer(); dt.setData('text', text); dt.setData('text/plain', text);
    inp.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, [k, text]);
  H.type = (k, v) => page.evaluate(([k, v]) => { const inp = document.querySelectorAll('.panel.open .note-line input')[k]; inp.value = v; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [k, v]);
  return H;
}
const num = (t) => String(t || '').replace(/[^\d.−-]/g, '');
const dep = (t, n) => new RegExp('Fix the error on line ' + n + ' above').test(t);

(async () => {
  const browser = await chromium.launch();
  {
    const H = await open(browser, ['x = 10', 'y = 20', '']);
    await H.paste(2, 'x-1\ny-2');
    const L = await H.lines();
    check('ND01', 'under x = 10, y = 20: "x-1", "y-2" pasted as they are, 9 and 18', L[2] && L[2][0] === 'x-1' && L[3] && L[3][0] === 'y-2' && num(L[2][1]) === '9' && num(L[3][1]) === '18', L);
    await H.ctx.close();
  }
  {
    const H = await open(browser, ['']);
    await H.paste(0, 'りんご 100\nみかん 200\n値引 -50');
    const L = await H.lines();
    check('ND02', '"りんご 100", "みかん 200", "値引 -50": names and amounts as before', L.some((l) => /^りんご\s*=\s*100$/.test(l[0])) && L.some((l) => /^みかん\s*=\s*200$/.test(l[0])) && L.some((l) => /^値引\s*=\s*[−-]50$/.test(l[0])), L);
    await H.ctx.close();
  }
  {
    const H = await open(browser, ['5', '#9', 'ans + 1']);
    const L = await H.lines();
    check('ND03', '5, #9, ans + 1: "Fix the error on line 2 above"', dep(L[2][1], 2) && !/6/.test(L[2][1]), L);
    await H.ctx.close();
  }
  {
    const H = await open(browser, ['100', '#?', '合計']);
    const L = await H.lines();
    check('ND04', '100, #?, 合計: no total, line 2', dep(L[2][1], 2) && !/100/.test(L[2][1]), L);
    await H.ctx.close();
  }
  {
    const H = await open(browser, ['価格 = 123', '価格 = #?', '価格 × 2']);
    const L = await H.lines();
    check('ND05', '価格 = 123, 価格 = #?, 価格 × 2: line 2', dep(L[2][1], 2) && !/246/.test(L[2][1]), L);
    await H.ctx.close();
  }
  {
    const H = await open(browser, ['5', '#9', 'ans + 1', 'ans + 1']);
    const L = await H.lines();
    check('ND06', '5, #9, ans + 1, ans + 1: the fourth too says line 2', dep(L[2][1], 2) && dep(L[3][1], 2), L);
    await H.ctx.close();
  }
  {
    const H = await open(browser, ['5', '', '# a note', 'ans + 1', 'x = 10', 'y = 20', 'x + y', '合計']);
    const L = await H.lines();
    check('ND07', 'a blank line and a note passed over: 6; x = 10, y = 20, x + y: 30, 合計 71',
      num(L[3][1]) === '6' && num(L[6][1]) === '30' && num(L[7][1]) === '71', L);
    await H.ctx.close();
  }
  {
    const H = await open(browser, ['5', '#9', 'ans + 1']);
    await H.lines();
    await H.type(1, '#1');
    const L = await H.lines();
    check('ND08', 'line 2 made #1: 5 and 6', num(L[1][1]) === '5' && num(L[2][1]) === '6', L);
    await H.ctx.close();
  }
  check('ND--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
