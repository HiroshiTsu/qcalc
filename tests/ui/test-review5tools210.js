// (2.1.0, fix/review5-tools: ChatGPT's fifth review of 12-13, D-038) The examples and the boxes of the tools, on the app's page
// (Chromium, the test server; the tools are JavaScript, no engine in their answers).
//   TR03 R5-03: the example "1500 円・1割引・税 8%" with a second discount of 50 % left in "More": 1,458 円 (it was 729); the first example
//        of the margin tool with other positions of 1,000,000 left: 23.33% (it was 17.50%)
//   TR3b R5-03: an example is shown in place of the user's values: they stay kept, and come back when the tool is closed and with "Back
//        to your values"; "Use this example" keeps the example (it overwrote them at once)
//   TR04 R5-04: a second discount of 120% (in "More") is marked on its box, "More" opened (it marked the first discount); with tax →
//        before tax, 1100 at 10%: 1,000 (it stayed refused for the discount)
//   TR09 R5-09: English, dollars, a decimal point: the price box says "e.g. 19.99" and 19.99 typed is read (it said "e.g. 19,99", refused);
//        with a decimal comma "e.g. 19,99"
//   TR10 R5-10: the first example of the foreign stocks says the currency it puts: English with dollars "… 150 EUR" and EUR put (it said
//        USD); Japanese with yen "150 ドルの株を 10 株" and USD
//   TR11 R5-11: the price changed and "Keep in the history" tapped before the new answer (within the 120 ms of the wait): nothing kept
//        (the answer of before was kept); once the new one is shown, it is kept
//   TR12 (found with R5-03) the loan tool opened and an amount of 5 typed, then the example "Loan" of the first screen (toolWith): the
//        amount 30,000,000 and its payment (the tool kept showing 5 and calculated with it)
//   TJ03 J5-03: the values of "More" that are not the defaults over the answer (a second discount of 5%, the unrealized gains counted),
//        while "More" is closed; none when they are the defaults
//   TR--  no page errors
// Usage: node tests/ui/test-review5tools210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'ja', numfmt: 'dot', tools: {} }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: o.locale || (o.lang === 'ja' ? 'ja-JP' : 'en-US') });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('rt')) return; sessionStorage.setItem('rt', '1');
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
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  return { ctx, page };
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
// what the tool shows: the rows, the message, the boxes (value, placeholder, marked), "More" open, the line of "More", the example note
const STATE = () => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop();
  const rows = Array.from(P.querySelectorAll('.tool-out .geo-row')).filter((r) => r.offsetParent).map((r) => {
    const nm = r.querySelector('.geo-name'), sm = nm && nm.querySelector('small'), v = r.querySelector('.geo-val');
    return { name: nm ? Array.from(nm.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : '', small: sm ? sm.textContent : '', value: v ? v.textContent : '' };
  });
  const boxes = {}, ph = {}, bad = [];
  for (const x of P.querySelectorAll('[data-k] input, [data-k] textarea')) { const k = x.closest('[data-k]').dataset.k; boxes[k] = x.value; ph[k] = x.placeholder; if (x.getAttribute('aria-invalid') === 'true') bad.push(k); }
  const chosen = {};
  for (const c of P.querySelectorAll('.tool-choice[data-k]')) { const on = c.querySelector('button.on'); chosen[c.dataset.k] = on ? on.dataset.v : ''; }
  const more = P.querySelector('details.sec-more'), extra = P.querySelector('.tool-extra'), tryN = P.querySelector('.tool-try:not([hidden])');
  return { rows, msg: (P.querySelector('.geo-msg') || {}).textContent || '', boxes, ph, bad, chosen, moreOpen: !!(more && more.open), extra: extra && extra.offsetParent ? extra.textContent : '', trying: tryN ? tryN.textContent : '',
    chips: Array.from(P.querySelectorAll('.tool-chips .area-chip')).map((b) => b.textContent) };
};
async function fill(page, vals, ms) {
  return page.evaluate(async ([vals, ms, STATE]) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    for (const [k, v] of Object.entries(vals || {})) {
      const row = P.querySelector('[data-k="' + k + '"]');
      if (!row) return { err: 'no box ' + k };
      if (row.classList.contains('tool-choice')) { row.querySelector('button[data-v="' + v + '"]').click(); continue; }
      const b = row.querySelector('input, textarea');
      b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true }));
    }
    await wait(ms || 600);
    return (new Function('return (' + STATE + ')()'))();
  }, [vals, ms, STATE.toString()]);
}
// a button of the tool tapped by its text (an example, "Back to your values", "Use this example")
async function tap(page, re, ms) {
  return page.evaluate(async ([src, ms, STATE]) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), re = new RegExp(src);
    const b = Array.from(P.querySelectorAll('button')).find((x) => re.test(x.textContent) && x.offsetParent);
    if (!b) return { err: 'no button ' + src };
    b.click(); await wait(ms || 600);
    return (new Function('return (' + STATE + ')()'))();
  }, [re.source, ms, STATE.toString()]);
}
const kept = (page, id) => page.evaluate((id) => { const t = localStorage.getItem('qalc.tool.' + id); if (t === null) return null; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); }, id);
const main = (r) => ((r.rows || [])[0] || {}).value || r.msg || r.err;

(async () => {
  const browser = await chromium.launch();
  const PRICE = '値段：割引と税', MAR = '維持率';

  // TR03
  let P = await open(browser);
  await tool(P.page, PRICE);
  await fill(P.page, { price: '1000', off2: '50' });
  const p1 = await tap(P.page, /1500 円・1割引・税 8%/);
  await tool(P.page, MAR);
  await fill(P.page, { cash: '500000', entry: '1000', n: '1000', now: '1000', oAmt: '1000000' });
  const m1 = await tap(P.page, /保証金 100 万円/);
  await P.ctx.close();
  check('TR03', 'R5-03 examples with values left in "More": the price ' + main(p1) + ' (1,458円), the margin ' + main(m1) + ' (23.33%)',
    main(p1) === '1,458円' && main(m1) === '23.33%', { p1: p1.rows.slice(0, 2), m1: m1.rows.slice(0, 1), boxes: [p1.boxes, m1.boxes] });

  // TR3b
  P = await open(browser);
  await tool(P.page, PRICE);
  await fill(P.page, { price: '1000', off2: '50' });
  const t1 = await tap(P.page, /1500 円・1割引・税 8%/);
  const k1 = await kept(P.page, 'price');
  await tool(P.page, PRICE); // (closed and opened again)
  const t2 = await fill(P.page, {});
  await tap(P.page, /1500 円・1割引・税 8%/);
  const t3 = Object.assign({ boxes: {} }, await tap(P.page, /^自分の値に戻る$/));
  await tap(P.page, /1500 円・1割引・税 8%/);
  const t4 = Object.assign({ boxes: {} }, await tap(P.page, /^この例から始める$/));
  const k4 = await kept(P.page, 'price');
  await tool(P.page, PRICE);
  const t5 = await fill(P.page, {});
  await P.ctx.close();
  check('TR3b', 'R5-03 an example in place of your values: "' + t1.trying + '"; kept ' + (k1 && k1.price) + '/' + (k1 && k1.off2) + '; closed and opened: ' + t2.boxes.price + '/' + t2.boxes.off2
    + '; back: ' + t3.boxes.price + '/' + t3.boxes.off2 + ' (' + main(t3) + '); used: kept ' + (k4 && k4.price) + '/' + (k4 && k4.off2) + ', opened ' + t5.boxes.price,
    /表示しています/.test(t1.trying) && k1 && k1.price === '1000' && k1.off2 === '50' && t2.boxes.price === '1000' && t2.boxes.off2 === '50' && !t2.trying
      && t3.boxes.price === '1000' && t3.boxes.off2 === '50' && !t3.trying && t4.trying === '' && k4 && k4.price === '1500' && k4.off2 === '' && t5.boxes.price === '1500', { t1: t1.boxes, k1, t2: t2.boxes, t3: t3.boxes, k4 });

  // TR04
  P = await open(browser);
  await tool(P.page, PRICE);
  const r1 = await fill(P.page, { dir: 'add', price: '1000', tax: '10', off: '', off2: '120' });
  const r2 = await fill(P.page, { dir: 'remove', price: '1100' });
  await P.ctx.close();
  check('TR04', 'R5-04 a second discount of 120%: "' + r1.msg + '" on ' + r1.bad + ', More ' + (r1.moreOpen ? 'open' : 'closed') + '; with tax 1100 at 10%: ' + main(r2),
    /割引/.test(r1.msg) && String(r1.bad) === 'off2' && r1.moreOpen && main(r2) === '1,000円', { r1, r2: r2.rows });

  // TR09
  P = await open(browser, { lang: 'en' });
  await tool(P.page, 'Price: discount and tax');
  const n1 = await fill(P.page, { price: '' }, 300);
  const n2 = await fill(P.page, { price: n1.ph.price.replace(/^e\.g\.\s*/, ''), tax: '0', off: '' });
  await P.ctx.close();
  P = await open(browser, { lang: 'en', numfmt: 'comma' });
  await tool(P.page, 'Price: discount and tax');
  const n3 = await fill(P.page, { price: '' }, 300);
  await P.ctx.close();
  check('TR09', 'R5-09 the example of the price box: "' + n1.ph.price + '" → ' + main(n2) + '; with a decimal comma "' + n3.ph.price + '"',
    n1.ph.price === 'e.g. 19.99' && /^19\.99/.test(main(n2)) && n3.ph.price === 'e.g. 19,99', { n1: n1.ph, n2: n2.rows.slice(0, 1), msg: n2.msg, n3: n3.ph });

  // TR10
  P = await open(browser, { lang: 'en' });
  await tool(P.page, 'Foreign stocks');
  const f0 = await fill(P.page, {}, 200);
  const f1 = Object.assign({ boxes: {} }, await tap(P.page, /^10 shares at 150/));
  await P.ctx.close();
  P = await open(browser, { lang: 'ja', locale: 'ja-JP' });
  await tool(P.page, '外国株');
  const g0 = await fill(P.page, {}, 200);
  const g1 = Object.assign({ boxes: {} }, await tap(P.page, /の株を 10 株/));
  await P.ctx.close();
  check('TR10', 'R5-10 the first example of the foreign stocks: "' + f0.chips[0] + '" puts ' + f1.boxes.cur + '; "' + g0.chips[0] + '" puts ' + g1.boxes.cur + '; the second "' + g0.chips[1] + '"',
    f0.chips[0] === '10 shares at 150 ' + f1.boxes.cur && f1.boxes.cur === 'EUR' && g0.chips[0] === '150 ドルの株を 10 株' && g1.boxes.cur === 'USD' && /120 ドル（140 円）/.test(g0.chips[1]), { f0: f0.chips, g0: g0.chips });

  // TR11
  P = await open(browser);
  await tool(P.page, PRICE);
  await fill(P.page, { dir: 'add', price: '1000', tax: '10', off: '', off2: '' });
  const h0 = await P.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).length; });
  const race = await P.page.evaluate(async () => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), b = P.querySelector('[data-k="price"] input');
    b.value = '2000'; b.dispatchEvent(new InputEvent('input', { bubbles: true }));
    const keep = () => Array.from(P.querySelectorAll('.tool-acts button')).find((x) => /履歴に残す/.test(x.textContent));
    keep().click(); // (at once: the answer of 1000 still on the screen)
    await wait(700);
    const k2 = keep(); k2.click();
    // (feature/next-40b: the history is written 300 ms after a change, and later on a slow machine (567 ms was seen): waited for, 8 s at most, not for a fixed time)
    const read = () => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); };
    for (let i = 0; i < 80 && !read().length; i++) await wait(100);
    await wait(700); // (a second line, were there one)
    return read().map((h) => [h.expr, h.result]);
  });
  await P.ctx.close();
  const added = race.slice(h0);
  check('TR11', 'R5-11 Keep tapped before the new answer, then after it: ' + JSON.stringify(added),
    added.length === 1 && /2000/.test(added[0][0]) && /^2\D?200(\.00)?円?$/.test(added[0][1]), { h0, race });

  // TJ03
  P = await open(browser);
  await tool(P.page, PRICE);
  const j1 = await fill(P.page, { dir: 'add', price: '1000', tax: '10', off: '', off2: '5' });
  const j1o = await P.page.evaluate(async (STATE) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), d = P.querySelector('details.sec-more'); d.open = true; await new Promise((r) => setTimeout(r, 300)); const s = (new Function('return (' + STATE + ')()'))(); d.open = false; await new Promise((r) => setTimeout(r, 300)); return s; }, STATE.toString());
  const j2 = await fill(P.page, { off2: '' });
  await tool(P.page, MAR);
  const j3 = await fill(P.page, { cash: '1000000', entry: '1000', n: '3000', now: '900', gains: 'yes' });
  const j4 = await fill(P.page, { gains: 'no' });
  await P.ctx.close();
  check('TJ03', 'J5-03 the values of "More" over the answer: "' + j1.extra + '" (with "More" open: "' + j1o.extra + '"); none: "' + j2.extra + '"; "' + j3.extra + '"; none: "' + j4.extra + '"',
    /続けての割引（%）：5/.test(j1.extra) && j1o.extra === '' && j2.extra === '' && /評価益：含める/.test(j3.extra) && j4.extra === '' && main(j1) === '1,045円', { j1: [j1.extra, main(j1)], j3: [j3.extra, main(j3)] });

  // TR12
  P = await open(browser);
  await tool(P.page, 'ローン');
  await fill(P.page, { amount: '5', rate: '1', years: '35' });
  await closeAll(P.page);
  const w = await P.page.evaluate(async (STATE) => {
    const wait = (t) => new Promise((r) => setTimeout(r, t));
    // ((feature/retention-2612) the loan left the first screen: it is in Examples and tips, Everyday examples)
    const more = document.querySelector('.empty .ex-more'); if (more) { more.click(); await wait(800); }
    const s = Array.from(document.querySelectorAll('.panel.open .ex-row.ex-open')).find((x) => /ローン/.test(x.textContent));
    if (!s) return { err: 'no loan example' };
    s.click(); await wait(1500);
    return Object.assign({ label: s.textContent }, (new Function('return (' + STATE + ')()'))());
  }, STATE.toString());
  await P.ctx.close();
  check('TR12', 'a tool opened before, then the example "' + w.label + '" (toolWith): the amount ' + (w.boxes || {}).amount + ', ' + main(w),
    (w.boxes || {}).amount === '30000000' && /84,685|84,686/.test(main(w)), { boxes: w.boxes, rows: (w.rows || []).slice(0, 1) });

  check('TR--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
