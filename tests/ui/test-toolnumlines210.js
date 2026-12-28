// (2.1.0, fix/tool-numbers-lines, B-10 A03-a and A03-b: ChatGPT's fifth review of 12-13) The boxes of the tools when the number format
// is changed: each box read in the format it was typed in, line by line for the buys of "Average cost", and written again only when the
// new text reads the same; the dates and times as they are. On the app's page (Chromium, the test server; the tools are JavaScript).
//   TL01 A03-a, kept: "1,200 100" (a decimal point, 120,000 yen) opened with a decimal comma: the total and the average the same (it was
//        1.2 × 100 = 120 yen); a line "900 200" added: 300.000 (it was 1.2 × 100 + 900 × 200)
//   TL02 A03-a, the tool open while the format is changed, then the app started again, then the format set back: the total the same each
//        time, and the box at the end exactly as typed ("1,200 100"); the text as typed kept with the values (src) until the box is typed in
//   TL03 the lines in other forms, each from a decimal point to a decimal comma unless said: "1200,100" (a comma between the price and the
//        shares), "1,200円 100株", "１，２００　１００" (full width), "1,200×100", "1,200.5 100"; from a decimal comma to a point
//        "1.200,5 100"; from a decimal comma to a space "1.500,5 100": the total each time the same as in the format typed
//   TL04 a line that cannot be held to its reading: "1,2 100" was refused with a decimal point; with a decimal comma it is not read as
//        1.2 × 100 (180.120 in all, as it was), but the line is named and the box marked; typed again ("1,5 100"): 180.150; a box of one
//        ("1,2" in the price) the same
//   TL05 A03-b: the date "R8.11.19" (a decimal point) with a decimal comma, kept and with the tool open: the box the same and read as
//        令和8年11月19日 (it was "R8,11,19", refused); the times as they are
//   TL06 the values kept before 2.1.0, without their format: "1,200 100" kept so, the app started with a decimal point, then a decimal
//        comma: 120.000 (they were read in the format of now: 120); a page without values of the tools keeps no 'qalc.tool.fmt0'
//   TL07 a tool opened with values (the example "Loan" of an empty history, toolWith) while what it kept is in the other format: the
//        values given as they are, the answer shown
//   TL--  no page errors
// Usage: node tests/ui/test-toolnumlines210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

// a page with the tools' boxes kept as given (o.tools: id → values); o.keep: what the page kept before, as it is (a restart)
async function open(browser, o) {
  o = Object.assign({ lang: 'ja', numfmt: 'dot', tools: {} }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('tl')) return; sessionStorage.setItem('tl', '1');
      if (localStorage.getItem('tl.again')) {
        // (the app started again: the format set to tl.fmt meanwhile, what the page kept stays)
        const f = localStorage.getItem('tl.fmt');
        if (f) { const t = localStorage.getItem('qalc.settings') || '{}', s = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); s.numfmt = f; localStorage.setItem('qalc.settings', JSON.stringify(s)); }
        localStorage.removeItem('tl.again'); localStorage.removeItem('tl.fmt');
        return;
      }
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
  await ready(page);
  return { ctx, page };
}
async function ready(page) {
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
}
// the app started again (fmt: the number format set meanwhile)
async function restart(page, fmt) {
  await page.evaluate((fmt) => { localStorage.setItem('tl.again', '1'); if (fmt) localStorage.setItem('tl.fmt', fmt); sessionStorage.removeItem('tl'); }, fmt || '');
  await page.reload();
  await ready(page);
}
async function closeAll(page) {
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) { window.qalcBack(); await wait(300); }
  });
}
async function tool(page, title) {
  await closeAll(page);
  await page.evaluate(async (title) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click(); await wait(900);
    Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => b.textContent.includes(title)).click(); await wait(1200);
  }, title);
}
// boxes set (k: value, or a list of values typed one after the other), then the rows, the message and the boxes
async function fill(page, vals, ms) {
  return page.evaluate(async ([vals, ms]) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    for (const [k, v] of Object.entries(vals || {})) {
      const b = P.querySelector('[data-k="' + k + '"] input, [data-k="' + k + '"] textarea');
      if (!b) return { err: 'no box ' + k };
      for (const x of [].concat(v)) { b.value = x; b.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(30); }
    }
    await wait(ms || 700);
    const rows = Array.from(P.querySelectorAll('.tool-out .geo-row')).filter((r) => r.offsetParent).map((r) => {
      const nm = r.querySelector('.geo-name'), sm = nm && nm.querySelector('small'), v = r.querySelector('.geo-val');
      return { name: nm ? Array.from(nm.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : '', small: sm ? sm.textContent : '', value: v ? v.textContent : '' };
    });
    const msg = P.querySelector('.geo-msg');
    const boxes = {}, bad = [];
    for (const x of P.querySelectorAll('[data-k] input, [data-k] textarea')) { const k = x.closest('[data-k]').dataset.k; boxes[k] = x.value; if (x.getAttribute('aria-invalid') === 'true') bad.push(k); }
    return { rows, msg: msg ? msg.textContent : '', boxes, bad };
  }, [vals, ms]);
}
async function setFormat(page, k) {
  await closeAll(page);
  await page.evaluate(async (k) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(400);
    Array.from(document.querySelectorAll('#drawer > button')).find((x) => /(Settings|設定)/.test(x.textContent)).click(); await wait(900);
    const sel = Array.from(document.querySelectorAll('.panel.open select')).find((s) => Array.from(s.options).some((o) => o.value === 'comma'));
    sel.value = k; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(600);
  }, k);
  await closeAll(page);
}
const kept = (page, id) => page.evaluate((id) => { const t = localStorage.getItem('qalc.tool.' + id); if (t === null) return null; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); }, id);
// a number shown in a format: '.' the decimal point (dot), ',' the decimal comma (comma and space)
const numIn = (t, dec) => { let s = String(t).replace(/[^\d.,−-]/g, '').replace('−', '-'); s = dec === ',' ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''); return Number(s); };
const rowOf = (r, re) => (r.rows || []).find((x) => re.test(x.name)) || {};
const total = (r, dec) => numIn(rowOf(r, /取得額/).value || 'NaN', dec);
const average = (r, dec) => numIn(rowOf(r, /平均取得単価/).value || 'NaN', dec);
const AVG = '平均取得単価';

(async () => {
  const browser = await chromium.launch();
  const avg = (buys, f) => ({ avgcost: Object.assign(f ? { f } : {}, { mode: 'avg', buys, fees: '' }) });

  // TL01
  let P = await open(browser, { numfmt: 'comma', tools: avg('1,200 100', '.,') });
  await tool(P.page, AVG);
  const a1 = await fill(P.page, {});
  const keptOpen = await kept(P.page, 'avgcost');
  const a2 = await fill(P.page, { buys: a1.boxes.buys + '\n900 200' });
  await P.ctx.close();
  check('TL01', 'A03-a kept "1,200 100" (point) opened with a comma: total ' + rowOf(a1, /取得額/).value + ', average ' + rowOf(a1, /平均取得単価/).value + ', box "' + a1.boxes.buys + '"; "900 200" added: ' + rowOf(a2, /取得額/).value,
    total(a1, ',') === 120000 && average(a1, ',') === 1200 && total(a2, ',') === 300000 && keptOpen.buys === '1,200 100' && keptOpen.f === '.,', { a1, a2, keptOpen });

  // TL02
  P = await open(browser, { numfmt: 'dot', tools: avg('1,200 100', '.,') });
  await tool(P.page, AVG);
  const b0 = await fill(P.page, {});
  await setFormat(P.page, 'comma');
  await tool(P.page, AVG);
  const b1 = await fill(P.page, {});
  const keptB1 = await kept(P.page, 'avgcost');
  await restart(P.page);
  await tool(P.page, AVG);
  const b2 = await fill(P.page, {});
  await setFormat(P.page, 'dot');
  await tool(P.page, AVG);
  const b3 = await fill(P.page, {});
  await restart(P.page, 'space');
  await tool(P.page, AVG);
  const b4 = await fill(P.page, {});
  await P.ctx.close();
  check('TL02', 'A03-a the tool open, point → comma → restart → point → (restart) space: ' + [b0, b1, b2, b3, b4].map((r) => rowOf(r, /取得額/).value + ' "' + r.boxes.buys + '"').join(' → '),
    total(b0, '.') === 120000 && total(b1, ',') === 120000 && total(b2, ',') === 120000 && total(b3, '.') === 120000 && total(b4, ',') === 120000 && b3.boxes.buys === '1,200 100'
      && JSON.stringify((keptB1.src || {}).buys) === JSON.stringify(['.,', '1,200 100']), { b1: b1.boxes, b4: b4.boxes, keptB1 });

  // TL03
  const forms = [['1200,100', '.,', 'comma', 120000], ['1,200円 100株', '.,', 'comma', 120000], ['１，２００　１００', '.,', 'comma', 120000], ['1,200×100', '.,', 'comma', 120000],
    ['1,200.5 100', '.,', 'comma', 120050], ['1.200,5 100', ',.', 'dot', 120050], ['1.500,5 100', ',.', 'space', 150050], ['1500.5 100\n2,000 50', '.,', 'space', 250050]];
  const got = [];
  for (const [buys, f, fmt, want] of forms) {
    P = await open(browser, { numfmt: fmt, tools: avg(buys, f) });
    await tool(P.page, AVG);
    const r = await fill(P.page, {});
    await P.ctx.close();
    got.push({ buys, fmt, box: r.boxes.buys, total: rowOf(r, /取得額/).value, msg: r.msg, ok: total(r, fmt === 'dot' ? '.' : ',') === want });
  }
  check('TL03', 'the lines in other forms: ' + got.map((g) => JSON.stringify(g.buys) + ' → ' + JSON.stringify(g.box) + ' ' + (g.total || g.msg) + (g.ok ? '' : ' ✗')).join('; '), got.every((g) => g.ok), got);

  // TL04
  P = await open(browser, { numfmt: 'comma', tools: Object.assign(avg('1,2 100\n900 200', '.,'), { price: { f: '.,', dir: 'add', price: '1,2', off: '10', tax: '10', off2: '' } }) });
  await tool(P.page, AVG);
  const c1 = await fill(P.page, {});
  const c2 = await fill(P.page, { buys: ['1,5 10', '1,5 100\n900 200'] });
  await tool(P.page, '値段');
  const c3 = await fill(P.page, {});
  const c4 = await fill(P.page, { price: ['1', '1,2'] });
  await P.ctx.close();
  check('TL04', 'a line not held to its reading: "1,2 100" (refused with a point), with a comma: "' + c1.msg + '" (rows ' + c1.rows.length + ', marked ' + c1.bad + '); typed again: ' + rowOf(c2, /取得額/).value
    + '; the price "1,2": "' + c3.msg + '", typed again: ' + ((c4.rows[0] || {}).value || c4.msg),
    c1.rows.length === 0 && /1 行目/.test(c1.msg) && /1\.234,5|1,234\.5/.test(c1.msg) && c1.bad.includes('buys') && total(c2, ',') === 180150
      && c3.rows.length === 0 && /値段/.test(c3.msg) && c3.bad.includes('price') && c4.rows.length > 0, { c1, c2: c2.rows, c3, c4: c4.rows.slice(0, 2) });

  // TL05
  P = await open(browser, { numfmt: 'comma', tools: { date: { f: '.,', mode: 'era', d1: 'R8.11.19' }, time: { f: '.,', mode: 'work', t1: '9:00', t2: '17:30', brk: '1:00', wage: '1,200.5' } } });
  await tool(P.page, '日付');
  const d1 = await fill(P.page, {});
  await tool(P.page, '時間');
  const t1 = await fill(P.page, {});
  await P.ctx.close();
  P = await open(browser, { numfmt: 'dot', tools: { date: { f: '.,', mode: 'era', d1: 'R8.11.19' } } });
  await tool(P.page, '日付');
  await fill(P.page, {});
  await setFormat(P.page, 'comma');
  await tool(P.page, '日付');
  const d2 = await fill(P.page, {});
  await P.ctx.close();
  const era = (r) => /令和8年11月19日/.test(JSON.stringify(r.rows));
  check('TL05', 'A03-b the date "R8.11.19": kept "' + d1.boxes.d1 + '" ' + (era(d1) ? '令和8年11月19日' : d1.msg) + ', the tool open "' + d2.boxes.d2 + '" → "' + d2.boxes.d1 + '" ' + (era(d2) ? '令和8年11月19日' : d2.msg)
    + '; the times ' + [t1.boxes.t1, t1.boxes.t2, t1.boxes.brk].join(' ') + ', the pay ' + t1.boxes.wage,
    d1.boxes.d1 === 'R8.11.19' && era(d1) && d2.boxes.d1 === 'R8.11.19' && era(d2) && t1.boxes.t1 === '9:00' && t1.boxes.t2 === '17:30' && t1.boxes.brk === '1:00' && t1.boxes.wage === '1.200,5', { d1, d2, t1: t1.boxes });

  // TL06
  P = await open(browser, { numfmt: 'dot', tools: avg('1,200 100') });
  const f0 = await P.page.evaluate(() => localStorage.getItem('qalc.tool.fmt0'));
  await setFormat(P.page, 'comma');
  await tool(P.page, AVG);
  const e1 = await fill(P.page, {});
  await P.ctx.close();
  P = await open(browser, { numfmt: 'dot' });
  const none = await P.page.evaluate(() => localStorage.getItem('qalc.tool.fmt0'));
  await P.ctx.close();
  check('TL06', 'values kept before 2.1.0 (no format): fmt0 ' + JSON.stringify(f0) + ', with a comma: ' + rowOf(e1, /取得額/).value + ' "' + e1.boxes.buys + '"; a page without them: ' + JSON.stringify(none),
    total(e1, ',') === 120000 && /\.,/.test(f0 || '') && none === null, { f0, e1, none });

  // TL07
  P = await open(browser, { numfmt: 'comma', tools: { loan: { f: '.,', amount: '1,000,000', rate: '1.5', years: '10', method: 'equal' } } });
  const g = await P.page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    // ((feature/retention-2612) the loan left the first screen: it is in Examples and tips, Everyday examples)
    const more = document.querySelector('.empty .ex-more'); if (more) { more.click(); await wait(800); }
    const b = Array.from(document.querySelectorAll('.panel.open .ex-row.ex-open')).find((x) => /ローン|Loan/.test(x.textContent));
    if (!b) return { err: 'no loan example' };
    b.click(); await wait(1500);
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), boxes = {};
    for (const x of P.querySelectorAll('[data-k] input')) boxes[x.closest('[data-k]').dataset.k] = x.value;
    const v = P.querySelector('.tool-out .geo-row .geo-val');
    return { label: b.textContent, boxes, first: v ? v.textContent : '', msg: (P.querySelector('.geo-msg') || {}).textContent };
  });
  await P.ctx.close();
  check('TL07', 'the example "Loan" (toolWith) over values kept with a point: ' + JSON.stringify(g.boxes) + ' → ' + (g.first || g.msg),
    !g.err && !/[.]/.test(g.boxes.rate || '') && g.boxes.amount && !/,/.test(g.boxes.amount) && !!g.first, g);

  check('TL--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
