// QCalc 2.1.0 (fix/stats-tolerance; ChatGPT's fourth review of 12-13, R4-14) The histogram and the box plot of the statistics tool on
// the page: the data put in the tool's saved state, the chart drawn by the page. The bars are read from the canvas as the page draws
// them (the test wraps the browser's fillRect and records the bars, the product is not changed); the outliers from the caption.
//   ST01 (R4-14) bins of width 1 from 0: 0, 0.9999999999, 1, 2 → 2, 1, 1 (was 1, 2, 1: 0.9999999999 counted in [1, 2), the fixed 10⁻⁹)
//   ST02 (R4-14) 40 sets of decimals on and near the edges of the bins (widths 0.1, 0.2, 0.25, 0.5, 1, 2, 5, 0.001; values on an edge,
//        10⁻¹⁰ and 10⁻⁷ of the width below it, 10⁻⁶ above it, or inside): every count as the decimals say (a value on an edge in the bin that starts there)
//   ST03 (R4-14) the box plot: six 0s and 10⁻¹³ → 10⁻¹³ an outlier (was none: the fixed 10⁻¹² of the fences), six 0s and 1 → 1; a value
//        on a fence is not an outlier (Q1 1.1, Q3 1.3: 1.6 and 0.8 inside, 1.6000001 outside)
//   ST04 (R4-14) 40 random sets: the outliers are those beyond 1.5 × IQR worked out with exact fractions (the quartiles of the tool:
//        the medians of the lower and the upper half)
//   ST05 (N2-03) the labels of the axes of the box plot and the histogram do not run into each other and stay on the canvas (tiny values,
//        1 × 10^−14 …, and ordinary ones; 320, 411 and 640 px)
//   ST--  no page errors
// Usage: node tests/ui/test-statstol210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
let state = 1213;
const rnd = (n) => { state = (Math.imul(state, 1103515245) + 12345) >>> 0; return Math.floor(n * state / 4294967296); };

// exact decimals: a decimal text as [BigInt m, its decimals]; compare and count with a common scale
const dec = (t) => { const s = String(t); const [i, f = ''] = s.replace('-', '').split('.'); return { m: BigInt((s[0] === '-' ? '-' : '') + i + f), d: f.length }; };
const scaled = (t, D) => { const x = dec(t); return x.m * 10n ** BigInt(D - x.d); };
// the counts the decimals give: start = the largest multiple of w not above the smallest value; bin k: [start + k w, start + (k + 1) w)
function wantBins(vals, w) {
  const D = Math.max(...vals.concat([w]).map((t) => dec(t).d)), W = scaled(w, D), xs = vals.map((t) => scaled(t, D));
  const lo = xs.reduce((a, b) => (b < a ? b : a)), hi = xs.reduce((a, b) => (b > a ? b : a));
  const fl = (a, b) => (a >= 0n ? a / b : -((-a + b - 1n) / b)); // floor of a / b
  const start = fl(lo, W) * W, nb = Number(fl(hi - start, W)) + 1, counts = new Array(nb).fill(0);
  for (const x of xs) counts[Number(fl(x - start, W))]++;
  return counts;
}
// the outliers by exact fractions, as the tool's quartiles: the medians of the lower and the upper half (the middle value left out)
function wantOut(vals) {
  const D = Math.max(...vals.map((t) => dec(t).d)), xs = vals.map((t) => scaled(t, D) * 2n).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)); // (× 2: halves stay whole)
  const med = (a) => { const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2n; };
  const n = xs.length, lower = xs.slice(0, Math.floor(n / 2)), upper = xs.slice(Math.ceil(n / 2));
  const q1 = med(lower), q3 = med(upper), iqr = q3 - q1;
  // fences ×2: q1 − 1.5 iqr = (2 q1 − 3 iqr) / 2
  const out = [];
  xs.forEach((x, i) => { if (2n * x < 2n * q1 - 3n * iqr || 2n * x > 2n * q3 + 3n * iqr) out.push(i); });
  return out.length;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'en', store: { stats: { mode: 'data', cols: 1, rows: [['1']], chart: 'hist', bw: '1' } } });
  // the bars of the last drawing: fillRect of the canvas of the statistics while its alpha is that of the bars (0.75); a new size of
  // the canvas (each drawing sets it) starts the list again. In every load of the page
  await H.page.addInitScript(() => {
    window.__bars = [];
    const f = CanvasRenderingContext2D.prototype.fillRect;
    CanvasRenderingContext2D.prototype.fillRect = function (x, y, w, h) { if (this.canvas.classList.contains('st-chart') && Math.abs(this.globalAlpha - 0.75) < 1e-9) window.__bars.push([x, y, w, h]); return f.call(this, x, y, w, h); };
    // (ST05) the texts drawn on it: text, x, y, alignment, width
    window.__texts = [];
    const ft = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (t, x, y) { if (this.canvas.classList.contains('st-chart')) window.__texts.push([String(t), x, y, this.textAlign, this.measureText(String(t)).width, this.canvas.width / (window.devicePixelRatio || 1)]); return ft.apply(this, arguments); };
    const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width');
    Object.defineProperty(HTMLCanvasElement.prototype, 'width', { get() { return d.get.call(this); }, set(v) { if (this.classList.contains('st-chart')) { window.__bars = []; window.__texts = []; } d.set.call(this, v); }, configurable: true });
  });
  // the data and the chart set as the saved state of the tool, the tool opened again (the page loaded again)
  const draw = async (vals, chart, bw) => {
    await H.page.evaluate(([vals, chart, bw]) => { localStorage.setItem('qalc.stats', JSON.stringify({ mode: 'data', cols: 1, rows: vals.map((v) => [v]), chart, bw })); }, [vals, chart, bw]);
    await H.page.reload();
    await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
    await H.tool('stats');
    for (let i = 0; i < 30; i++) { if (await H.page.evaluate(() => !!(document.querySelector('.panel.open .stat-cap') || {}).textContent)) break; await sleep(200); }
    return H.page.evaluate((n) => {
      const cap = (document.querySelector('.panel.open .stat-cap') || {}).textContent || '';
      // the bars of the last drawing: heights in proportion to the counts; n values in all
      const last = window.__bars.slice();
      const sum = last.reduce((t, b) => t + b[3], 0);
      const c = document.querySelector('.panel.open canvas.st-chart');
      return { cap, bars: last.map((b) => Math.round(b[3] / sum * n)), x: last.map((b) => b[0]), W: c ? c.getBoundingClientRect().width : 0 };
    }, vals.length);
  };
  // the counts of every bin (0 for a bin with no bar): the left edge of a bar is X(start + i w) + 1, X from 30 px to W − 8 px (the page's
  // drawChart), so its bin is i; nb from the caption
  const counts = (r) => {
    const m = /(\d+) bins of width/.exec(r.cap), nb = m ? Number(m[1]) : 0, out = new Array(nb).fill(0);
    r.x.forEach((x, i) => { out[Math.round((x - 31) / ((r.W - 38) / nb))] += r.bars[i]; });
    return out;
  };
  // ST01
  const h1 = await draw(['0', '0.9999999999', '1', '2'], 'hist', '1');
  check('ST01', '(R4-14) width 1: 0, 0.9999999999, 1, 2 → 2, 1, 1', counts(h1).join() === '2,1,1' && /^3 bins of width 1 \(from 0\)/.test(h1.cap), h1);
  // ST02
  const widths = ['0.1', '0.2', '0.25', '0.5', '1', '2', '5', '0.001'], bad2 = [];
  for (let k = 0; k < 40; k++) {
    const w = widths[k % widths.length], W = Number(w), vals = [];
    const nEdge = 3 + rnd(6);
    for (let i = 0; i < nEdge; i++) {
      const e = (rnd(12) - 4) * W, kind = rnd(5);
      // an edge itself, just below it (10⁻¹⁰ or 10⁻⁷ of the width) or above it (10⁻⁶), or inside the bin
      const v = kind === 0 ? e : kind === 1 ? e - W * 1e-10 : kind === 2 ? e + W * 1e-6 : kind === 3 ? e - W * 1e-7 : e + W * (0.1 + rnd(8) / 10);
      const t = v.toFixed((String(w).split('.')[1] || '').length + 10).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
      vals.push(t === '-0' ? '0' : t);
    }
    const want = wantBins(vals, w);
    if (want.length > 60) continue;
    const r = await draw(vals, 'hist', w), got = counts(r);
    if (got.join() !== want.join()) bad2.push({ w, vals, want, got, cap: r.cap });
    if (bad2.length >= 4) break;
  }
  check('ST02', '(R4-14) 40 sets on and near the edges of the bins: the counts as the decimals say', !bad2.length, { bad: bad2 });
  // ST03
  const b1 = await draw(['0', '0', '0', '0', '0', '0', '0.0000000000001'], 'box'), b2 = await draw(['0', '0', '0', '0', '0', '0', '1'], 'box');
  // (Q1 = 1.1, the median of 0.8, 1.1, 1.1; Q3 = 1.3, of 1.3, 1.3, 1.6; the fences 1.1 − 0.3 = 0.8 and 1.3 + 0.3 = 1.6: in doubles 1.5999999999999999)
  const fence = await draw(['0.8', '1.1', '1.1', '1.2', '1.3', '1.3', '1.6'], 'box'), past = await draw(['0.8', '1.1', '1.1', '1.2', '1.3', '1.3', '1.6000001'], 'box');
  check('ST03', '(R4-14) six 0s and 1e−13: an outlier; six 0s and 1: an outlier; Q1 1.1 and Q3 1.3: 1.6 and 0.8 on the fences inside, 1.6000001 outside',
    /Outliers \(beyond 1\.5 × IQR\): 1 /.test(b1.cap) && /Outliers \(beyond 1\.5 × IQR\): 1 /.test(b2.cap) && /No outliers/.test(fence.cap) && /Outliers \(beyond 1\.5 × IQR\): 1 /.test(past.cap),
    { b1: b1.cap, b2: b2.cap, fence: fence.cap, past: past.cap });
  // ST04
  const bad4 = [];
  for (let k = 0; k < 40; k++) {
    const n = 5 + rnd(10), base = rnd(5), d = rnd(4), vals = [];
    for (let i = 0; i < n; i++) vals.push(((base * 10 ** d + rnd(30) * (rnd(5) === 0 ? 10 : 1)) / 10 ** d).toFixed(d));
    if (rnd(3) === 0) vals.push(rnd(2) ? '0.0000000000001' : '-0.0000000000001');
    const want = wantOut(vals), r = await draw(vals, 'box'), m = /Outliers \(beyond 1\.5 × IQR\): (\d+) /.exec(r.cap), got = m ? Number(m[1]) : /No outliers/.test(r.cap) ? 0 : -1;
    if (got !== want) bad4.push({ vals, want, got, cap: r.cap });
    if (bad4.length >= 4) break;
  }
  check('ST04', '(R4-14) 40 random sets: the number of outliers as exact fractions say', !bad4.length, { bad: bad4 });
  // ST05 (N2-03) the labels of the axes do not run into each other and stay on the canvas: tiny values (1 × 10^−14 …) and ordinary ones,
  // a box plot and a histogram, at 320, 411 and 640 px
  const bad5 = [];
  for (const w of [320, 411, 640]) {
    await H.page.setViewportSize({ width: w, height: 891 });
    for (const [vals, chart, bw] of [[['0', '0', '0', '0', '0', '0', '1e-13'], 'box', ''], [Array.from({ length: 9 }, (_, i) => (i + 1) + 'e-14'), 'hist', '1e-14'], [['0', '0', '0', '0', '0', '0', '1e-13'], 'hist', ''], [['1', '2', '3', '5', '8', '13', '21', '34', '55', '89'], 'box', ''], [['1', '2', '3', '5', '8', '13', '21', '34', '55', '89'], 'hist', '']]) {
      await draw(vals, chart, bw);
      await sleep(300);
      const T = await H.page.evaluate(() => window.__texts);
      const rows = {};
      for (const [t, x, y, al, tw, cw] of T) (rows[Math.round(y)] = rows[Math.round(y)] || []).push({ t, l: al === 'right' ? x - tw : al === 'left' ? x : x - tw / 2, r: al === 'right' ? x : al === 'left' ? x + tw : x + tw / 2, cw });
      for (const row of Object.values(rows)) {
        row.sort((a, b) => a.l - b.l);
        row.forEach((a, i) => { if (a.l < -0.5 || a.r > a.cw + 0.5) bad5.push({ w, chart, vals: vals.slice(-2), out: a.t }); if (i && a.l < row[i - 1].r) bad5.push({ w, chart, vals: vals.slice(-2), overlap: [row[i - 1].t, a.t] }); });
      }
    }
  }
  check('ST05', '(N2-03) the labels of the axes of the box plot and the histogram: none over another, all on the canvas (1 × 10^−14 …, 320, 411, 640 px)', !bad5.length, { n: bad5.length, bad: bad5.slice(0, 6) });
  await H.ctx.close();
  check('ST--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
