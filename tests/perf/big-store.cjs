// The page with much kept (2.3.1, D-225): the start, the scrolling, the search, the CSV file, a key typed and the memory, with a long history, answers of 200,000
// digits and large calculation notes. A measurement, not a test with a limit. The history keeps 300 lines at most: "lines3000" is a state forced into the storage.
//   node tests/perf/big-store.cjs --base http://127.0.0.1:PORT/ [--runs 3] [--only lines300,notes]
'use strict';
const { chromium, sleep, counter, open } = require('../ui/lib-invariants.js');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const BASE = arg('base', 'http://127.0.0.1:8877/'), RUNS = Number(arg('runs', 3)), ONLY = arg('only', '').split(',').filter(Boolean), C = counter('PERF'), LEAST = process.argv.includes('--least'); // (--least: the least of the runs, where the computer has other work)
const T0 = Date.UTC(2026, 11, 21, 7, 0, 0), EX = ['7+0.5', '√(2)', '3 km + 200 m', 'sin(30)+1/3', '1/2+3/4'];
const line = (i, result) => ({ n: i + 1, expr: EX[i % EX.length], result: result || (i + 1.5) + '', input: result || (i + 1.5) + '', base: 10, angle: 'rad', msgs: [], t: T0 + i * 60000, prec: 12 });
const lines = (n, longAt) => Array.from({ length: n }, (_, i) => line(i, longAt && i % longAt === 0 ? '1.' + String(i % 9 + 1).repeat(200000) : ''));
const notes = (m, l) => ({ cur: 1, memos: Array.from({ length: m }, (_, i) => ({ id: i + 1, title: 'Note ' + (i + 1), lines: Array.from({ length: l }, (_, j) => (j % 5 === 0 ? 'Item ' + j + ': ' + (j + 1) + ' × 3' : j % 5 === 1 ? 'a' + j + ' = ' + j + ' + 1' : j % 5 === 2 ? '√(' + j + ')' : j % 5 === 3 ? '2 kg + 300 g' : 'a text only')) })) });
const CASES = {
  lines0: { history: [], histno: 0 }, lines300: { history: lines(300), histno: 300 }, lines3000: { history: lines(3000), histno: 3000 },
  digits5: { history: lines(300, 60), histno: 300 }, digits20: { history: lines(300, 15).map((h) => { if (h.result.length > 1000) delete h.input; return h; }), histno: 300 }, notes100: { notes: notes(1, 100) }, notes300: { notes: notes(1, 300) }, notes50x100: { notes: notes(50, 100) }
};
const until = async (H, f, ms) => { const t = Date.now(); for (;;) { if (await H.page.evaluate(f)) return Date.now() - t; if (Date.now() - t > ms) return NaN; await sleep(20); } };
async function once(b, name) {
  const out = {}, H = await open(b, BASE, C, { w: 411, h: 891, store: CASES[name], settings: { precision: 12 } });
  try {
    // the page once more, as an app started again: until something can be worked out (the engine's version is there), and until every line of the history is drawn
    await sleep(500); const t0 = Date.now(), n = (CASES[name].history || []).length; await H.page.reload({ waitUntil: 'commit' }); await H.page.waitForFunction(() => /\d\.\d/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { polling: 15, timeout: 40000 });
    out.start = Date.now() - t0; if (n) { await H.page.waitForFunction((k) => document.querySelectorAll('#history .h-item').length >= k, n, { polling: 15, timeout: 60000 }); out.drawn = Date.now() - t0; } await sleep(1500);
    const cdp = await H.ctx.newCDPSession(H.page); await cdp.send('HeapProfiler.collectGarbage'); out.heapKB = Math.round((await cdp.send('Runtime.getHeapUsage')).usedSize / 1024);
    out.key = await H.page.evaluate(async () => { const x = document.getElementById('expr'), l = []; for (const v of ['1', '12', '12+', '12+3', '12+34', '12+34×', '12+34×5']) { const t = performance.now(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); l.push(performance.now() - t); await new Promise((r) => setTimeout(r, 350)); } x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); return l.sort((a, c) => a - c)[3]; });
    if (/notes/.test(name)) {
      out.open = await H.page.evaluate(async (n) => { const t = performance.now(); window.qalcOpen('tools'); for (let i = 0; i < 400 && !document.querySelector('.panel.open [data-tool="memo"]'); i++) await new Promise((r) => setTimeout(r, 10)); const t1 = performance.now(); document.querySelector('.panel.open [data-tool="memo"]').click(); for (let i = 0; i < 6000; i++) { await new Promise((r) => requestAnimationFrame(r)); const p = document.querySelector('.panel.open[data-panel="notes"]') || [...document.querySelectorAll('.panel.open')].pop(); if (p && p.dataset.panel !== 'tools' && [...p.querySelectorAll('input, textarea')].some((x) => /2 kg|Item/.test(x.value))) break; } return performance.now() - t1; });
      out.answers = await H.page.evaluate(async () => { const t = performance.now(), l = [...[...document.querySelectorAll('.panel.open')].pop().querySelectorAll('.note-line')], last = l.filter((x) => /\d/.test(x.querySelector('input').value)).pop().querySelector('.note-res'); for (let i = 0; i < 20000 && !last.textContent; i++) await new Promise((r) => setTimeout(r, 4)); return performance.now() - t; }) + out.open;
      out.typed = await H.page.evaluate(async () => { const p = [...document.querySelectorAll('.panel.open')].pop(), x = [...p.querySelectorAll('input, textarea')].find((q) => /2 kg|Item/.test(q.value)); x.focus(); const l = []; for (let i = 0; i < 5; i++) { const t = performance.now(); x.value += '1'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); l.push(performance.now() - t); await new Promise((r) => setTimeout(r, 120)); } return l.sort((a, c) => a - c)[2]; });
      return out;
    }
    if (name === 'lines0') return out;
    Object.assign(out, await H.page.evaluate(async () => {
      let box = document.getElementById('history'); while (box && box.scrollHeight <= box.clientHeight + 4) box = box.parentElement; if (!box) return { frame: NaN };
      const l = [], frame = () => new Promise((r) => requestAnimationFrame(r)), t0 = performance.now(); box.scrollTop = box.scrollHeight; await frame();
      for (let i = 0; i < 400; i++) { const t = performance.now(); box.scrollTop -= 400; await frame(); await frame(); l.push(performance.now() - t); if (box.scrollTop <= 0) { await new Promise((r) => setTimeout(r, 150)); if (box.scrollTop <= 0) break; } }
      return { scroll: performance.now() - t0, frame: Math.max(...l) };
    }));
    const t1 = Date.now(); await H.page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(300);
    await H.page.evaluate(() => { const x = Array.from(document.querySelectorAll('#sheet.open button')).find((q) => /^\s*🔍|Search/.test(q.textContent)); if (x) x.click(); });
    await until(H, () => { const s = document.querySelector('.hsearch'); return !!s && !s.hidden; }, 30000); await until(H, () => { const n = document.querySelectorAll('#history .h-item').length, same = window.__h === n; window.__h = n; return same; }, 30000); out.search = Date.now() - t1 - 300;
    out.find = await H.page.evaluate(() => { const i = document.querySelector('.hs-input'), l = []; for (const v of ['7', '7.', 'km', '']) { const t = performance.now(); i.value = v; i.dispatchEvent(new Event('input')); document.body.offsetHeight; l.push(performance.now() - t); } return Math.max(...l); });
  } finally { await H.ctx.close(); }
  const F = await open(b, BASE, C, { w: 411, h: 891, store: CASES[name], settings: { precision: 12 } });
  try { const t = Date.now(), csv = await F.exportCsv(); out.csv = Date.now() - t - 600; out.csvKB = Math.round(csv.length / 1024); } finally { await F.ctx.close(); }
  return out;
}
(async () => {
  const b = await chromium.launch({ args: ['--enable-precise-memory-info'] });
  for (const name of ONLY.length ? ONLY : Object.keys(CASES)) {
    const all = []; for (let i = 0; i < RUNS; i++) try { all.push(await once(b, name)); } catch (e) { console.log(name + ': ' + String(e.message).split('\n')[0]); }
    if (process.argv.includes('--all')) console.log(all.map((x) => [x.start, x.drawn, x.search, x.typed, x.key].map((v) => Math.round(v)).join('/')).join(' ')); const mid = {}; for (const k of Object.keys(all[0] || {})) mid[k] = Math.round(all.map((x) => x[k]).sort((a, c) => a - c)[LEAST ? 0 : (all.length - 1) >> 1] * 10) / 10;
    console.log(name.padEnd(12) + JSON.stringify(mid));
  }
  if (C.errors && C.errors.length) console.log('page errors:', C.errors.slice(0, 4)); await b.close();
})();
