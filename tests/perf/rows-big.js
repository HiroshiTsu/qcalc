// 2.2.1 stage 5 (handoff/plan/refactor-prevention-221.md §6, §6 of ChatGPT's plan of 12-21): the times of a history of 300 lines and of
// an answer of 200,000 digits, each part measured apart, with the app's page and its engine (tests/server/dev_server.py).
//   300 lines: R1 all lines drawn (the search opened: drawAllOlder), R2 a search typed (filterHistory, in the page), R3 the lines found
//   selected and their sum shown in the bar (one request to the engine), R4 the history saved as a CSV file (until the download).
//   200,000 digits: B1 kept (= of sqrt(2) with the precision 200,000, until the line is in the history), B2 used (#1 + 1, until its
//   line), B3 shown (the page opened again with that line, until the history is drawn), B4 worked out again (line 1 edited to sqrt(3),
//   until #1 + 1 below it has its new answer).
// Each part three times: the median and the slowest. A measurement, not a test with a limit: the numbers are written in the record of
// stage 5 (with the engine used: the PC build, or the phone's under qemu). The exit status is 1 only when a part does not finish.
// Usage: BASE=http://127.0.0.1:8877/ node tests/perf/rows-big.js [--json]   (NODE_PATH with playwright)
const { chromium, sleep, counter, open } = require('../ui/lib-invariants.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const C = counter('PERF');
const RUNS = Number(process.env.RUNS) || 3, ONLY = process.env.ONLY || '';
const say = (...a) => { if (process.env.VERBOSE) console.error(new Date().toISOString().slice(11, 19), ...a); };
const T0 = Date.UTC(2026, 11, 21, 7, 0, 0);
const rows300 = Array.from({ length: 300 }, (_, i) => ({ n: i + 1, expr: (i + 1) + ' + 0.5', result: String(i + 1.5), input: String(i + 1.5), base: 10, angle: 'rad', msgs: [], t: T0 + i * 60000, prec: 12 }));
const stat = (ts) => { const s = ts.slice().sort((a, b) => a - b); return { median: Math.round(s[(s.length - 1) >> 1]), slow: Math.round(s[s.length - 1]), runs: ts.map(Math.round) }; };
const inPage = (H, f, arg) => H.page.evaluate(f, arg);
const until = async (H, f, ms) => { const t = Date.now(); for (;;) { if (await H.page.evaluate(f)) return Date.now() - t; if (Date.now() - t > ms) return null; await sleep(20); } };

async function rows(browser) {
  const out = { R1: [], R2: [], R3: [], R4: [] };
  for (let k = 0; k < RUNS; k++) {
    const H = await open(browser, BASE, C, { w: 411, h: 891, store: { history: rows300, histno: 300 }, settings: { precision: 12 } });
    try {
      // R1: the search opened draws every line
      const t1 = Date.now();
      await inPage(H, () => { (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); });
      await sleep(300);
      await inPage(H, () => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /^\s*🔍|Search/.test(x.textContent)); if (b) b.click(); });
      const d1 = await until(H, () => document.querySelectorAll('#history .h-item').length >= 300 && !document.querySelector('.hsearch').hidden, 20000);
      out.R1.push(d1 === null ? NaN : Date.now() - t1 - 300); say('R1', out.R1);
      // R2: a word typed: the filter of the page, measured inside it
      out.R2.push(await inPage(H, () => { const i = document.querySelector('.hs-input'); const t = performance.now(); i.value = '7'; i.dispatchEvent(new Event('input')); return performance.now() - t; }));
      await inPage(H, () => { const i = document.querySelector('.hs-input'); i.value = '+'; i.dispatchEvent(new Event('input')); });
      // R3: Select: the 300 lines found selected, until the bar shows their sum
      const t3 = Date.now();
      await inPage(H, () => document.querySelector('.hs-sel').click());
      const d3 = await until(H, () => !!document.querySelector('.hs-row.sum'), 30000);
      out.R3.push(d3 === null ? NaN : Date.now() - t3); say('R3', out.R3);
    } finally { await H.ctx.close(); }
    // R4: the history saved as CSV, until the download
    const F = await open(browser, BASE, C, { w: 411, h: 891, store: { history: rows300, histno: 300 }, settings: { precision: 12 } });
    try { const t4 = Date.now(); const csv = await F.exportCsv(); out.R4.push(csv.split('\n').length > 300 ? Date.now() - t4 - 600 : NaN); say('R4', out.R4); } finally { await F.ctx.close(); }
  }
  return out;
}

async function big(browser) {
  const out = { B1: [], B2: [], B3: [], B4: [] };
  for (let k = 0; k < RUNS; k++) {
    const H = await open(browser, BASE, C, { w: 411, h: 891, settings: { precision: 200000, time_limit: 600 } });
    let store = null;
    try {
      // (counted only when the answer has its 200,000 digits: a smaller precision set would measure something else)
      const t1 = Date.now(); const a = await H.calc('sqrt(2)'); const d1 = Date.now() - t1;
      out.B1.push(a.added && String(a.result || '').replace(/\D/g, '').length >= 199000 ? d1 : NaN);
      const t2 = Date.now(); const b = await H.calc('#1 + 1'); out.B2.push(b.added ? Date.now() - t2 : NaN); say('B1 B2', out.B1, out.B2, a.added, b.added, String(a.result || a.msg).slice(0, 40));
      store = await H.kept(['history', 'histno']);
    } finally { await H.ctx.close(); }
    // B3: the page opened again with the two lines kept
    const t3 = Date.now();
    const G = await open(browser, BASE, C, { w: 411, h: 891, settings: { precision: 200000, time_limit: 600 }, store: store || {} });
    try {
      const d3 = await until(G, () => document.querySelectorAll('#history .h-item').length >= 2, 60000);
      out.B3.push(d3 === null ? NaN : Date.now() - t3); say('B3', out.B3);
      // B4: line 1 edited to sqrt(3) (tap its expression, =), "Also the line below": until the line below has its new answer
      const before = (await G.lines())[1];
      // (a click of the pointer: the page starts the editing on pointer events, not on click())
      const ex = (await G.page.evaluateHandle(() => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 1); return it && it.querySelector('.h-expr'); })).asElement();
      await ex.scrollIntoViewIfNeeded(); await ex.click();
      await sleep(600);
      const t4 = Date.now();
      await G.page.evaluate(() => { const x = document.getElementById('expr'); x.value = 'sqrt(3)'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(document.querySelectorAll('#grid .key')).find((q) => q.textContent.trim() === '=').click(); });
      for (let i = 0; i < 600; i++) { await sleep(100); if (await G.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Also the line below/.test(x.textContent)); if (b) b.click(); return !!b; })) break; }
      let done = null;
      for (let i = 0; i < 6000 && done === null; i++) { await sleep(100); const l = (await G.lines())[1]; if (l && before && l.result !== before.result) done = Date.now() - t4; }
      out.B4.push(done === null ? NaN : done); say('B4', out.B4);
    } finally { await G.ctx.close(); }
  }
  return out;
}

(async () => {
  const browser = await chromium.launch();
  const res = {};
  try {
    if (ONLY !== 'big') Object.assign(res, await rows(browser));
    if (ONLY !== 'rows') Object.assign(res, await big(browser));
  } finally { await browser.close(); }
  const NAMES = { R1: '300 lines: all drawn', R2: '300 lines: a search typed (in the page)', R3: '300 lines: selected, the sum in the bar', R4: '300 lines: saved as CSV',
    B1: '200,000 digits: kept (= of sqrt(2))', B2: '200,000 digits: used (#1 + 1)', B3: '200,000 digits: shown (the page opened again)', B4: '200,000 digits: worked out again (line 1 edited)' };
  const table = Object.keys(NAMES).map((k) => Object.assign({ id: k, what: NAMES[k] }, stat(res[k] || [])));
  if (process.argv.includes('--json')) console.log(JSON.stringify(table, null, 1));
  else { console.log('| part | median (ms) | slowest (ms) | runs |'); console.log('|---|---|---|---|'); for (const r of table) console.log('| ' + r.id + ' ' + r.what + ' | ' + r.median + ' | ' + r.slow + ' | ' + r.runs.join(', ') + ' |'); }
  if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
  process.exit(table.some((r) => r.runs.some((x) => !Number.isFinite(x))) ? 1 : 0);
})();
