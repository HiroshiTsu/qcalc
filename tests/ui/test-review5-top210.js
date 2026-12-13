// (2.1.0, the reviewer's of 12-13, ChatGPT's fifth review) The three found first, on the app's own page (Chromium, the test server; the
// tools are JavaScript, no engine in their answers): what a user sees, not the functions alone as in check5.cjs.
//   RV01 A03-a the average cost tool, "1,200 100" typed with a decimal point (120,000 yen), the format set to a decimal comma, the tool
//        opened again: the total and the expression the same (it was 1.2 × 100 = 120 yen); and with the tool left open meanwhile
//   RV02 A03-b the date tool, "R8.11.19" kept with a decimal point: the format set to a decimal comma, the box the same and read as
//        令和8年11月19日 (it was "R8,11,19", refused)
//   RV03 R5-01 the margin tool, bought 1 at 100, now 100, gains not counted, the cash and the line the same whole number t (1 to 99):
//        exactly on the line, so neither the first row nor the third says it is below (3 and 96 of 99 did); and 19.99 / 20 / 20.01
//        with the line 20: below, not below, not below
//   RV04 R5-02 the average cost tool, the price to reach a goal (1 share at 100, 3 more): the price shown, put back in, reaches the goal
//        (90: "86.67 or less" gave 90.0025; 101: "101.33 or more" gave 100.9975), and 80 more goals × shares in all
//   RV--  no page errors
// Usage: node tests/ui/test-review5-top210.js http://127.0.0.1:8787/
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

// a page with the tools' boxes kept as given (o.tools: id → values, f: the number format they were typed in)
async function open(browser, o) {
  o = Object.assign({ lang: 'ja', numfmt: 'dot', tools: {} }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('rv')) return; sessionStorage.setItem('rv', '1');
      localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: o.numfmt }));
      for (const [id, v] of Object.entries(o.tools)) localStorage.setItem('qalc.tool.' + id, JSON.stringify(v));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
}
// a tool opened from the menu by its title (the panels open closed first)
async function tool(page, title) {
  await page.evaluate(async (title) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.textContent.includes(title)).click(); await wait(1200);
  }, title);
}
// boxes set (k: value), then the rows shown: [{ name, small, value }] and the message
async function fill(page, vals, ms) {
  return page.evaluate(async ([vals, ms]) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    for (const [k, v] of Object.entries(vals || {})) {
      const b = P.querySelector('[data-k="' + k + '"] input, [data-k="' + k + '"] textarea');
      if (!b) return { err: 'no box ' + k };
      b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true }));
    }
    await wait(ms || 600);
    const rows = Array.from(P.querySelectorAll('.tool-out .geo-row')).map((r) => {
      const nm = r.querySelector('.geo-name'), sm = nm && nm.querySelector('small'), v = r.querySelector('.geo-val');
      return { name: nm ? Array.from(nm.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : '', small: sm ? sm.textContent : '', value: v ? v.textContent : '' };
    });
    const msg = P.querySelector('.geo-msg');
    const boxes = {};
    for (const x of P.querySelectorAll('[data-k] input, [data-k] textarea')) boxes[x.closest('[data-k]').dataset.k] = x.value;
    return { rows, msg: msg ? msg.textContent : '', boxes };
  }, [vals, ms]);
}
async function setFormat(page, k) {
  await page.evaluate(async (k) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer > button')).find((x) => /(Settings|設定)/.test(x.textContent)).click(); await wait(900);
    const sel = Array.from(document.querySelectorAll('.panel.open select')).find((s) => Array.from(s.options).some((o) => o.value === 'comma'));
    sel.value = k; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(600);
  }, k);
}
const num = (t) => Number(String(t).replace(/[^\d.,−-]/g, '').replace(/,/g, '').replace('−', '-'));

(async () => {
  const browser = await chromium.launch();
  const AVG = '平均取得単価', MAR = '維持率', DATE = '日付';
  // RV01
  let P = await open(browser, { tools: { avgcost: { f: '.,', mode: 'avg', buys: '1,200 100', fees: '' } } });
  await tool(P.page, AVG);
  const a0 = await fill(P.page, {});
  await setFormat(P.page, 'comma');
  await tool(P.page, AVG);
  const a1 = await fill(P.page, {});
  await P.ctx.close();
  // (left open: the format changed while the tool is open)
  P = await open(browser, { tools: { avgcost: { f: '.,', mode: 'avg', buys: '1,200 100', fees: '' } } });
  await tool(P.page, AVG);
  await setFormat(P.page, 'comma');
  await tool(P.page, AVG);
  const a2 = await fill(P.page, {});
  await P.ctx.close();
  const total = (r) => (r.rows.find((x) => /合計|取得額|総額/.test(x.name)) || r.rows[r.rows.length - 1] || {}).value;
  check('RV01', 'A03-a: "1,200 100" (point) → comma: before ' + total(a0) + ', after ' + total(a1) + ' (box "' + a1.boxes.buys + '"), the other route ' + total(a2),
    num(total(a0)) === 120000 && num(total(a1).replace(/\./g, '').replace(',', '.')) === 120000 && num(total(a2).replace(/\./g, '').replace(',', '.')) === 120000, { a0, a1, a2 });
  // RV02
  P = await open(browser, { tools: { date: { f: '.,', mode: 'era', d1: 'R8.11.19' } } });
  await tool(P.page, DATE);
  const d0 = await fill(P.page, {});
  await setFormat(P.page, 'comma');
  await tool(P.page, DATE);
  const d1 = await fill(P.page, {});
  await P.ctx.close();
  check('RV02', 'A03-b: "R8.11.19" → comma: box "' + d1.boxes.d1 + '", ' + ((d1.rows[0] || {}).value || d1.msg), d1.boxes.d1 === 'R8.11.19' && /令和8年11月19日/.test(JSON.stringify(d1.rows)), { d0: d0.rows.slice(0, 2), d1: d1.rows.slice(0, 2), msg: d1.msg, boxes: d1.boxes });
  // RV03
  P = await open(browser, { tools: { margin: { f: '.,', cash: '1', coll: '', side: 'long', entry: '100', n: '1', now: '100', cost: '', th: '1', gains: 'no' } } });
  await tool(P.page, MAR);
  const below = [], allBelow = [], seen = {};
  for (let t = 1; t <= 99; t++) {
    const r = await fill(P.page, { cash: String(t), th: String(t) }, 250);
    const txt = r.rows.map((x) => x.name + '|' + x.small + '|' + x.value);
    if (r.rows[0] && /下回/.test(r.rows[0].small + r.rows[0].value)) below.push(t);
    if (r.rows.some((x) => /株価によらず/.test(x.small + x.value))) allBelow.push(t);
    if (t === 20 || t === 29) seen[t] = txt.slice(0, 3);
  }
  const edge = [];
  for (const cash of ['19.99', '20', '20.01']) { const r = await fill(P.page, { cash, th: '20' }, 300); edge.push(/下回/.test(r.rows[0].small + r.rows[0].value)); }
  await P.ctx.close();
  check('RV03', 'R5-01: on the line (t = 1…99): the first row "below" ' + below.length + ' (' + below.join(', ') + '), "below at any price" ' + allBelow.length + '; 19.99 / 20 / 20.01: ' + edge.join(' / '),
    below.length === 0 && allBelow.length === 0 && String(edge) === 'true,false,false', { below, allBelow: allBelow.length, seen, edge });
  // RV04
  P = await open(browser, { tools: { avgcost: { f: '.,', mode: 'target', find: 'p', n0: '1', a0: '100', x: '3', goal: '90', p: '', lot: '', buys: '', fees: '' } } });
  await tool(P.page, AVG);
  const bad = [], ex = [];
  let n = 0;
  for (const goal of [90, 101, 80, 85, 95, 99, 105, 110, 120]) for (const x of [1, 2, 3, 7, 13, 50]) {
    const r = await fill(P.page, { n0: '1', a0: '100', x: String(x), goal: String(goal) }, 250);
    const v = r.rows[0] ? num(r.rows[0].value) : NaN, cents = Math.round(v * 100), tot = 10000 + cents * x;
    // the average with the price shown: (100 + x·p) / (1 + x), against the goal: ≤ when it goes down, ≥ when it goes up
    const ok = goal < 100 ? tot <= goal * 100 * (x + 1) : tot >= goal * 100 * (x + 1);
    if (!ok) bad.push([goal, x, r.rows[0] && r.rows[0].value]);
    if (x === 3 && (goal === 90 || goal === 101)) ex.push({ goal, shown: r.rows[0] && (r.rows[0].value + ' ' + r.rows[0].small), average: tot / 100 / (x + 1) });
    n++;
  }
  await P.ctx.close();
  check('RV04', 'R5-02: the price shown put back: ' + bad.length + ' of ' + n + ' miss the goal; ' + ex.map((e) => e.goal + ' → ' + e.shown + ' gives ' + e.average).join('; '), bad.length === 0, { bad: bad.slice(0, 8), ex });
  check('RV--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
