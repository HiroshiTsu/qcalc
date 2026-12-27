// (2.1.0, fix/stats-table-format, B-10 R6-01: ChatGPT's sixth review of 12-14) The table of the statistics kept with the number format
// it was typed in: another format chosen, its texts are written again in that one and read as the same values (not read again). Until
// then 1,234 and 2,345 (sum 3,579) typed with a decimal point were 1.234 and 2.345 (3.579) once a decimal comma was set. On the page
// (the statistics are JavaScript).
//   SF01 (R6-01) a decimal point, 1,234 and 2,345 typed (sum 3,579); a decimal comma set in Settings: the cells 1.234 and 2.345, the sum
//        3.579 (3579, with no decimals: the decimals of 1.234 are those of 1234)
//   SF02 (R6-01) back to the decimal point: 1,234 and 2,345 again, the sum 3,579
//   SF03 (R6-01) a decimal comma, 1,5 and 2,25 typed (3,75); a decimal point set: 1.5 and 2.25, the sum 3.75
//   SF04 (R6-01) the statistics open under Settings while the format is changed (dot → comma), and Back: 1.234 and 2.345, 3.579
//   SF05 (R6-01) the table of before (↶ Previous table) kept with the format (1,000 and 1 with a decimal point), a decimal comma set:
//        taken back, its sum is 1001 (1.001)
//   SF06 (R6-01) x to predict (1,500 with a decimal point, y = 2x): with a decimal comma 1.500, the predicted y 3000 (3.000)
//   SF07 (R6-01, the distributions) with a decimal comma, the normal distribution's values of before: the quantile of 0,975 is 1,96 (0.975
//        was kept and read 975: no quantile)
//   SF08 (R6-01) the width of the bins kept (1.234) is read as 1.234 with a decimal comma (it was read 1234: the width automatic)
//   SF09 (R6-01) an old table without its format, a decimal comma, 1,5 and 2,5: read as before (sum 4), nothing asked
//   SF10 (R6-01) an old table without its format, a decimal point, 1,234 and 1: asked once ("“1,234” is read as 1234: is that right?");
//        "No: 1.234 (typed with a decimal comma)" → the cells 1.234 and 1, the sum 2.234; started again: not asked, 2.234
//   SF11 Japanese: 「1,234」を 1234 と読んでいます
//   SF--  no page errors
// Usage: node tests/ui/test-statfmt210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }

async function open(browser, o) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: o.lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('sf')) return; sessionStorage.setItem('sf', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt || 'dot' }));
      if (o.stats) localStorage.setItem('qalc.stats', JSON.stringify(o.stats));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
}
const back = (page) => page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); } });
async function statsOpen(page) {
  await back(page);
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Statistics|統計/.test(b.textContent)).click(); await wait(1500);
  });
}
// the format set in Settings; keep: the panels open are left under Settings, and Back once after
async function setFormat(page, k, keep) {
  if (!keep) await back(page);
  await page.evaluate(async ([k, keep]) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer > button')).find((x) => /(Settings|設定)/.test(x.textContent)).click(); await wait(900);
    const sel = Array.from(document.querySelectorAll('.panel.open select')).find((s) => Array.from(s.options).some((o) => o.value === 'comma'));
    sel.value = k; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(600);
    if (keep) { window.qalcBack(); await wait(600); }
  }, [k, !!keep]);
}
const state = (page) => page.evaluate(() => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop();
  const rows = Array.from(P.querySelectorAll('.geo-row')).map((r) => ({ name: ((r.querySelector('.geo-name') || {}).firstChild || {}).textContent || '', val: (r.querySelector('.geo-val') || {}).textContent || '' }));
  const cells = Array.from(P.querySelectorAll('.stat-table input')).map((i) => i.value);
  const ask = P.querySelector('.stat-ask');
  return { rows, cells, ask: ask && !ask.hidden ? ask.textContent : '', askBtns: ask && !ask.hidden ? Array.from(ask.querySelectorAll('button')).map((b) => b.textContent) : [],
    px: (P.querySelector('.stat-px input') || {}).value, cap: (P.querySelector('.stat-cap') || {}).textContent || '' };
});
const val = (st, re) => (st.rows.find((r) => re.test(r.name)) || {}).val || '';
const num = (t, f) => { let s = String(t || '').replace(/[\s  ]/g, '').replace(/−/g, '-'); s = f === 'dot' ? s.replace(/,/g, '') : s.replace(/\./g, '').replace(',', '.'); return Number(s); };
const typeCells = (page, vs) => page.evaluate(async (vs) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const Q = Array.from(document.querySelectorAll('.panel.open')).pop();
  for (let i = 0; i < vs.length; i++) {
    if (Q.querySelectorAll('.stat-table input').length <= i) { const add = Array.from(Q.querySelectorAll('button')).find((b) => /^\+$|Add a row|行を足す/.test(b.textContent) || /Add a row/.test(b.getAttribute('aria-label') || '')); if (add) { add.click(); await wait(400); } }
    const inp = Q.querySelectorAll('.stat-table input')[i]; inp.value = vs[i]; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(300);
  }
  await wait(600);
}, vs);

(async () => {
  const browser = await chromium.launch();
  // SF01, SF02
  {
    const { ctx, page } = await open(browser, { numfmt: 'dot', stats: { mode: 'data', cols: 1, rows: [['', '']] } });
    await statsOpen(page); await typeCells(page, ['1,234', '2,345']);
    const s0 = await state(page);
    await setFormat(page, 'comma'); await statsOpen(page);
    const s1 = await state(page);
    check('SF01', 'a decimal comma set: the cells ' + s1.cells.slice(0, 2).join(' and ') + ', the sum ' + val(s1, /^Sum/) + ' (it was ' + val(s0, /^Sum/) + ')',
      num(val(s0, /^Sum/), 'dot') === 3579 && s1.cells[0] === '1.234' && s1.cells[1] === '2.345' && val(s1, /^Sum/) === '3.579', { s0, s1 });
    await setFormat(page, 'dot'); await statsOpen(page);
    const s2 = await state(page);
    check('SF02', 'back to the decimal point: ' + s2.cells.slice(0, 2).join(' and ') + ', the sum ' + val(s2, /^Sum/), s2.cells[0] === '1,234' && s2.cells[1] === '2,345' && num(val(s2, /^Sum/), 'dot') === 3579, s2);
    // SF04: open under Settings
    await setFormat(page, 'comma', true);
    const s4 = await state(page);
    check('SF04', 'the statistics open under Settings: ' + s4.cells.slice(0, 2).join(' and ') + ', the sum ' + val(s4, /^Sum/), s4.cells[0] === '1.234' && s4.cells[1] === '2.345' && val(s4, /^Sum/) === '3.579', s4);
    await ctx.close();
  }
  // SF03
  {
    const { ctx, page } = await open(browser, { numfmt: 'comma', stats: { mode: 'data', cols: 1, rows: [['', '']] } });
    await statsOpen(page); await typeCells(page, ['1,5', '2,25']);
    await setFormat(page, 'dot'); await statsOpen(page);
    const s = await state(page);
    check('SF03', 'a decimal comma to a point: ' + s.cells.slice(0, 2).join(' and ') + ', the sum ' + val(s, /^Sum/), s.cells[0] === '1.5' && s.cells[1] === '2.25' && num(val(s, /^Sum/), 'dot') === 3.75, s);
    await ctx.close();
  }
  // SF05, SF06
  {
    const { ctx, page } = await open(browser, { numfmt: 'dot', stats: { mode: 'data', cols: 1, rows: [['1,234', ''], ['2,345', '']], prev: { cols: 1, rows: [['1,000', ''], ['1', '']] }, fmt: '.,' } });
    await setFormat(page, 'comma'); await statsOpen(page);
    await page.evaluate(async () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = P.querySelector('.stat-prev'); if (b) b.click(); await new Promise((r) => setTimeout(r, 800)); });
    const s = await state(page);
    check('SF05', 'the table of before taken back with a decimal comma: ' + s.cells.slice(0, 2).join(' and ') + ', the sum ' + val(s, /^Sum/), num(val(s, /^Sum/), 'comma') === 1001, s);
    await ctx.close();
  }
  {
    const { ctx, page } = await open(browser, { numfmt: 'dot', stats: { mode: 'data', cols: 2, rows: [['1', '2'], ['2', '4'], ['3', '6']], px: '1,500', fmt: '.,' } });
    await setFormat(page, 'comma'); await statsOpen(page);
    const s = await state(page);
    const y = (s.rows.find((r) => /^(Predicted|y at)/i.test(r.name)) || s.rows.find((r) => /1\.500|1500/.test(r.name)) || {}).val || '';
    check('SF06', 'x to predict with a decimal comma: ' + s.px + ', the predicted y ' + y, s.px === '1.500' && /^3\.000\b/.test(y), s);
    await ctx.close();
  }
  // SF07
  {
    const { ctx, page } = await open(browser, { numfmt: 'comma', stats: { mode: 'dist', cols: 1, rows: [['1', '']], dist: { k: 'norm', P: {}, at: {} } } });
    await statsOpen(page);
    await sleep(800);
    const d = await page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const q = P.querySelectorAll('.stat-range input, .stat-dist input'); return { inputs: Array.from(P.querySelectorAll('.stat-dist input')).map((i) => i.value), rows: Array.from(P.querySelectorAll('.stat-dist .geo-row')).map((r) => r.textContent), msg: (P.querySelector('.stat-dist .geo-msg') || {}).textContent }; });
    const qrow = d.rows.find((r) => /quantile|Quantile/.test(r)) || '';
    check('SF07', 'the normal distribution with a decimal comma: the values ' + d.inputs.join(' | ') + '; ' + qrow, d.inputs.includes('0,975') && /quantile1,9599/.test(qrow) && !d.msg, d);
    await ctx.close();
  }
  // SF08
  {
    const { ctx, page } = await open(browser, { numfmt: 'comma', stats: { mode: 'data', cols: 1, rows: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => [String(v), '']), chart: 'hist', bw: '1.234', fmt: ',.' } });
    await statsOpen(page);
    const s = await state(page);
    check('SF08', 'the width of the bins 1.234 kept, with a decimal comma: "' + s.cap + '"', /width 1,234\b/.test(s.cap) && !/automatic/.test(s.cap), s);
    await ctx.close();
  }
  // SF09
  {
    const { ctx, page } = await open(browser, { numfmt: 'comma', stats: { mode: 'data', cols: 1, rows: [['1,5', ''], ['2,5', '']] } });
    await statsOpen(page);
    const s = await state(page);
    check('SF09', 'an old table (no format), a decimal comma, 1,5 and 2,5: the sum ' + val(s, /^Sum/) + ', asked: "' + s.ask + '"', num(val(s, /^Sum/), 'comma') === 4 && !s.ask, s);
    await ctx.close();
  }
  // SF10
  {
    const { ctx, page } = await open(browser, { numfmt: 'dot', stats: { mode: 'data', cols: 1, rows: [['1,234', ''], ['1', '']] } });
    await statsOpen(page);
    const s0 = await state(page);
    await page.evaluate(async () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(P.querySelectorAll('.stat-ask button')).find((x) => /decimal comma/.test(x.textContent)); if (b) b.click(); await new Promise((r) => setTimeout(r, 800)); });
    const s1 = await state(page);
    await page.reload();
    await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await sleep(800);
    await statsOpen(page);
    const s2 = await state(page);
    check('SF10', 'an old table (no format), a decimal point, 1,234 and 1: asked "' + s0.ask + '" [' + s0.askBtns.join(' | ') + ']; then ' + s1.cells.slice(0, 2).join(' and ') + ' = ' + val(s1, /^Sum/) + '; started again: ' + val(s2, /^Sum/) + ', asked "' + s2.ask + '"',
      /“1,234” is read as 1234: is that right\?/.test(s0.ask) && s0.askBtns.some((b) => /No: 1\.234 \(typed with a decimal comma\)/.test(b)) && s1.cells[0] === '1.234' && num(val(s1, /^Sum/), 'dot') === 2.234 && !s1.ask && num(val(s2, /^Sum/), 'dot') === 2.234 && !s2.ask, { s0, s1, s2 });
    await ctx.close();
  }
  // SF11
  {
    const { ctx, page } = await open(browser, { lang: 'ja', numfmt: 'dot', stats: { mode: 'data', cols: 1, rows: [['1,234', ''], ['1', '']] } });
    await statsOpen(page);
    const s = await state(page);
    check('SF11', 'Japanese: "' + s.ask + '"', /「1,234」を 1234 と読んでいます/.test(s.ask) && s.askBtns.some((b) => /いいえ：1\.234/.test(b)), s);
    await ctx.close();
  }
  check('SF--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
