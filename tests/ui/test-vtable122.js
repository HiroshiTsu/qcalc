// QCalc 1.22.0 (the owner's choice of 12-05, 3): the table of values of a function of x (free), from the button under the answer
//   VT01 x² − 3x: the row of next steps has "Table of values" after "Graph"; the menu of the line (⋯) has it too
//   VT02 a tap: the table of f(x) = x^2 − 3x from −5 to 5 by 1: 11 rows, x and the values worked out by the engine (40 … 10)
//   VT03 x/3 from 0 to 2: = as now for an exact value, ≈ for an approximation (1/3 ≈ 0.333…)
//   VT04 1/x and √x from −2 to 2: "—" where there is no real value (said "no real value"); the other rows have their values
//   VT05 the steps: 0 to 0.5 by 0.1 gives exactly 0, 0.1 … 0.5 (6 rows); 0 to π by π/6 gives π/6, π/3 … with sin(π/6) = 1/2
//   VT06 too many rows (0 to 1000 by 1): "At most 201 rows", no table; a step that never reaches the end: said; step 0: said
//   VT07 Copy as a table: a tab between the columns, a heading row, an empty cell where there is no value, the decimal of a value
//        that has both
//   VT08 Into the statistics: the statistics with two columns, x and y, the rows that have a value
//   VT09 Draw as points: the graph with the points (one for each row with a value)
//   VT10 Save as CSV: the Pro sheet without QCalc Pro; with it a file QCalc-values-….csv with the heading and the rows
//   VT11 Into the notes as a table (QCalc Pro): a memo as a table with the columns x and f(x) and its rows
//   VT12 German at 360 px: 0 to 1 by 0,25: x as 0,25, values with the decimal comma; nothing sticks out of the screen
//   VT--  no page errors
// Usage: node test-vtable122.js <url> [ja|en]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = ARGS.base(8787), LANG = ARGS.lang('ja');
const J = LANG === 'ja';
const T = (en, ja) => (J ? ja : en);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
async function open(browser, o) {
  o = o || {};
  const lang = o.lang || LANG;
  const ctx = await browser.newContext({ viewport: { width: o.w || 393, height: 873 }, hasTouch: true, isMobile: true, acceptDownloads: true, locale: lang === 'de' ? 'de-DE' : lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((l) => {
    window.__copied = [];
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); } } }); } catch (e) { }
    try {
      if (sessionStorage.getItem('vt')) return; sessionStorage.setItem('vt', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (o.pro ? '?pro=all' : '?pro=play'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  const H = { ctx, page };
  H.calc = async (e) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  };
  H.steps = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps .step-chip')).map((b) => b.textContent));
  H.step = async (re) => { await page.evaluate((src) => { const b = Array.from(document.querySelectorAll('#history .h-steps .step-chip')).find((x) => new RegExp(src).test(x.textContent)); b.click(); }, re.source); await sleep(400); };
  // the table: wait until it says "N rows" (or a message), then its rows
  H.table = async () => {
    await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!p) return false; const s = p.querySelector('.vt-status'), m = p.querySelector('.geo-msg'); return (s && /^\d+/.test(s.textContent) && !/\//.test(s.textContent)) || (m && m.textContent); }, null, { timeout: 60000 }).catch(() => {});
    await sleep(200);
    return page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      return { title: p.querySelector('.ptitle').textContent, f: p.querySelector('[data-k="f"] input').value, msg: p.querySelector('.geo-msg').textContent, status: p.querySelector('.vt-status').textContent,
        rows: Array.from(p.querySelectorAll('.vt-tbl tbody tr')).map((tr) => Array.from(tr.cells).map((c) => c.getAttribute('aria-label') || c.textContent)), btns: !p.querySelector('.vt-btns').hidden };
    });
  };
  H.set = async (k, v) => { await page.evaluate(([k, v]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('[data-k="' + k + '"] input'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }, [k, v]); await sleep(100); };
  H.btn = async (re) => { await page.evaluate((src) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.vt-btns button')).find((x) => new RegExp(src).test(x.textContent)); b.click(); }, re.source); await sleep(900); };
  return H;
}
const NOVAL = T('no real value', '実数の値なし');

(async () => {
  const browser = await chromium.launch();
  {
    const H = await open(browser, {});
    const { page } = H;
    await H.calc('x^2 - 3x');
    const st = await H.steps();
    await page.evaluate(() => { const l = document.querySelectorAll('#history .h-item .h-more'); const b = l[l.length - 1]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 })); b.click(); });
    await sleep(600);
    const menu = await page.evaluate(() => Array.from(document.querySelectorAll('#sheet button')).map((b) => b.textContent.trim()));
    await page.evaluate(() => window.qalcBack()); await sleep(400);
    const gi = st.indexOf(T('Graph', 'グラフ'));
    check('VT01', 'the next steps: "' + T('Table of values', '値の表') + '" after "' + T('Graph', 'グラフ') + '"; in the menu of the line too', gi >= 0 && st[gi + 1] === T('Table of values', '値の表') && menu.indexOf(T('Table of values', '値の表')) >= 0, { st, menu });
    await H.step(new RegExp(T('Table of values', '値の表')));
    const t2 = await H.table();
    const want2 = [[-5, 40], [-4, 28], [-3, 18], [-2, 10], [-1, 4], [0, 0], [1, -2], [2, -2], [3, 0], [4, 4], [5, 10]].map(([x, y]) => [String(x).replace('-', '−'), String(y).replace('-', '−')]);
    const norm = (r) => r.map((c) => c.replace(/-/g, '−'));
    check('VT02', 'the table of x^2 − 3x from −5 to 5 by 1: 11 rows, 40 … 10', t2.title === T('Table of values', '値の表') && /x(\^2|²) [−-] 3x/.test(t2.f) && t2.rows.length === 11 && JSON.stringify(t2.rows.map(norm)) === JSON.stringify(want2) && t2.btns && /11/.test(t2.status), t2);
    // VT03
    await H.set('f', 'x/3'); await H.set('a', '0'); await H.set('b', '2'); await H.set('step', '1');
    const t3 = await H.table();
    check('VT03', 'x/3 from 0 to 2: 0, 1/3 ≈ 0.333…, 2/3 ≈ 0.666… (= as now, ≈ for the approximation)', t3.rows.length === 3 && t3.rows[0][1] === '0' && /^1\/3 ≈ 0\.333/.test(t3.rows[1][1]) && /^2\/3 ≈ 0\.666/.test(t3.rows[2][1]), t3.rows);
    // VT04
    await H.set('f', '1/x'); await H.set('a', '-2'); await H.set('b', '2');
    const t4a = await H.table();
    await H.set('f', 'sqrt(x)');
    const t4b = await H.table();
    check('VT04', '1/x from −2 to 2: "—" (' + NOVAL + ') at 0; −1/2 at −2 and 1/2 at 2', t4a.rows.length === 5 && t4a.rows[2][1] === NOVAL && /^−1\/2/.test(t4a.rows[0][1]) && /^1\/2/.test(t4a.rows[4][1]), t4a.rows);
    check('VT04b', '√x: "—" at −2 and −1, 0, 1, √2 ≈ 1.414…', t4b.rows.length === 5 && t4b.rows[0][1] === NOVAL && t4b.rows[1][1] === NOVAL && t4b.rows[2][1] === '0' && t4b.rows[3][1] === '1' && /1\.414/.test(t4b.rows[4][1]), t4b.rows);
    // VT05
    await H.set('f', 'x^2'); await H.set('a', '0'); await H.set('b', '0.5'); await H.set('step', '0.1');
    const t5a = await H.table();
    await H.set('f', 'sin(x)'); await H.set('a', '0'); await H.set('b', 'pi'); await H.set('step', 'pi/6');
    const t5b = await H.table();
    check('VT05', '0 to 0.5 by 0.1: exactly 0, 0.1 … 0.5 (0.01 … 0.25); 0 to π by π/6: π/6 … with sin = 1/2 there',
      JSON.stringify(t5a.rows.map((r) => r[0])) === JSON.stringify(['0', '0.1', '0.2', '0.3', '0.4', '0.5']) && t5a.rows[5][1] === '0.25' && t5b.rows.length === 7 && /^π ?\/ ?6/.test(t5b.rows[1][0]) && /^1\/2/.test(t5b.rows[1][1]) && t5b.rows[6][1] === '0',
      { a: t5a.rows, b: t5b.rows });
    // VT06
    await H.set('f', 'x'); await H.set('a', '0'); await H.set('b', '1000'); await H.set('step', '1');
    const t6a = await H.table();
    await H.set('b', '-5');
    const t6b = await H.table();
    await H.set('b', '5'); await H.set('step', '0');
    const t6c = await H.table();
    check('VT06', 'too many rows: "' + T('At most 201 rows', '行は 201 行まで') + '…", no table; the wrong sign of the step; step 0',
      /201/.test(t6a.msg) && t6a.rows.length === 0 && !t6a.btns && t6b.msg !== '' && t6b.rows.length === 0 && t6c.msg !== '' && t6c.rows.length === 0, [t6a.msg, t6b.msg, t6c.msg]);
    // VT07 copy
    await H.set('f', '1/x'); await H.set('a', '0'); await H.set('b', '3'); await H.set('step', '1');
    const t7 = await H.table();
    await H.btn(/(Copy as a table|表としてコピー)/);
    const cp = await page.evaluate(() => window.__copied.slice(-1)[0] || '');
    const lines = cp.split('\n');
    check('VT07', 'Copy as a table: a heading, tabs, an empty cell at 0, the decimal of 1/3 (0.333…)', lines.length === 5 && /^x\t1 ?\/ ?x$/.test(lines[0]) && lines[1] === '0\t' && lines[2] === '1\t1' && /^3\t0\.333/.test(lines[4]), lines);
    // VT08 statistics
    await H.btn(/(Into the statistics|統計へ)/);
    const s8 = await page.evaluate(() => ({ panel: (Array.from(document.querySelectorAll('.panel.open')).pop() || { querySelector: () => null }).querySelector('.ptitle').textContent, st: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.stats')) || 'null') }));
    check('VT08', 'Into the statistics: two columns x and y, the 3 rows with a value', !!s8.st && s8.st.cols === 2 && s8.st.rows.length === 3 && s8.st.rows[0][0] === '1' && s8.st.rows[0][1] === '1', s8);
    await page.evaluate(() => window.qalcBack()); await sleep(500);
    // VT09 points
    await H.btn(/(Draw as points|グラフに点で描く)/);
    const s9 = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p.querySelector('.ptitle').textContent, canvas: !!p.querySelector('canvas'), exprs: ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.plot.exprs')) }; });
    check('VT09', 'Draw as points: the graph opens with the points', s9.title === T('Graph', 'グラフ') && s9.canvas, s9);
    await page.evaluate(() => window.qalcBack()); await sleep(500);
    // VT10 without Pro: the Pro sheet
    await H.btn(/(Save as CSV|CSV で保存)/);
    const s10 = await page.evaluate(() => ({ open: document.getElementById('sheet').classList.contains('open') || !!document.querySelector('.pro-sheet.open, .panel.open .pro-feat'), text: (document.getElementById('sheet').innerText || '').slice(0, 160) }));
    check('VT10a', 'Save as CSV without QCalc Pro: the Pro sheet', s10.open && /Pro/.test(s10.text + JSON.stringify(s10)), s10);
    await H.ctx.close();
  }
  {
    const H = await open(browser, { pro: true });
    const { page } = H;
    await H.calc('1/x');
    await H.step(new RegExp(T('Table of values', '値の表')));
    await H.set('a', '0'); await H.set('b', '3'); await H.set('step', '1');
    await H.table();
    const dl = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);
    await H.btn(/(Save as CSV|CSV で保存)/);
    const d = await dl;
    let name = '', text = '';
    if (d) { name = d.suggestedFilename(); text = fs.readFileSync(await d.path(), 'utf8'); }
    check('VT10b', 'with QCalc Pro: a file QCalc-values-….csv with the heading and 4 rows', /^QCalc-values-\d{8}\.csv$/.test(name) && /"x","1 ?\/ ?x"/.test(text) && text.trim().split(/\r?\n/).length === 5, { name, text: text.slice(0, 200) });
    await H.btn(/(Into the notes as a table|計算メモの表へ)/);
    await sleep(800);
    const n0 = await page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.notes')) || 'null'));
    const n = n0 && n0.kept === 1 ? n0.t : n0; // ((2.2.1, the full test of d545fd6f) the notes as kept since stage 3: { kept: 1, nf, t })
    const m = n && n.memos && n.memos.find((x) => x.kind === 'table');
    check('VT11', 'Into the notes as a table: a memo as a table, columns x and 1/x, 4 rows', !!m && /^x\|1 ?\/ ?x$/.test(m.table.cols.map((c) => c.n).join('|')) && m.table.rows.length === 4 && m.table.rows[1][1] === '1', m && { cols: m.table.cols, rows: m.table.rows });
    await H.ctx.close();
  }
  {
    const H = await open(browser, { lang: 'de', w: 360 });
    const { page } = H;
    await H.calc('x^2');
    await H.step(/Wertetabelle/);
    await H.set('a', '0'); await H.set('b', '1'); await H.set('step', '0,25');
    const t = await H.table();
    const fit = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const bad = Array.from(p.querySelectorAll('button, input, label')).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > 360.5 || r.left < -0.5); }).map((e) => e.textContent || e.value); return { sw: document.documentElement.scrollWidth, pw: p.scrollWidth, bad }; });
    check('VT12', 'German at 360 px: 0 to 1 by 0,25: x 0,25 …, 0,0625 with the decimal comma; nothing sticks out',
      t.rows.length === 5 && t.rows[1][0] === '0,25' && t.rows[1][1] === '0,0625' && fit.sw <= 360 && fit.pw <= 360 && fit.bad.length === 0, { rows: t.rows, fit });
    await H.ctx.close();
  }
  check('VT--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
