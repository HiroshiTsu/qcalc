'use strict';
/* QCalc 2.0.0 (group 3, item 25) — embedded systems, control and signals: Q-format fixed point, overflow of int8 … uint64, the LSB of
 * A/D and D/A converters, dB and dBm (with a chain of gains), the error of a UART baud rate, timer prescalers and periods, the DFT / FFT
 * (with the spectrum), moving average and first-order IIR filters, sampling and aliasing (drawn), and the response of a PID loop on a
 * first-order plant. Whole numbers in BigInt; checked by the engine where it matters. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, eng, show, showN, countIn, realIn } = H;
  Q._.emb = Q._.emb || {};
  const S = (x, d) => showN(x, d || 6);
  const S0 = (x, d) => S(x, d).replace(/^≈ /, '');
  const REAL = window.QalcCore.real, SN = (x, d) => S0(Number(REAL.need(x).toPrecision(12)), d || 6);
  // a signed percentage: +2.12 %, −3.55 %, and 0 % without a sign
  const pcS = (e, d) => (Math.abs(e) < 5e-10 ? '0' : (e > 0 ? '+' : '−') + SN(Math.abs(e), d)) + A.PCT;
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const G = (n) => A.groupText(String(n)).replace(/-/g, '−');
  const DW = 320, txtW = (t, fs) => H.txtW(t, fs);
  const lkRow = (k, cells, cls) => ({ cells, attrs: { 'data-lk': k, tabindex: '0' }, cls: cls || '' });
  const nums = (t, what, max) => H.numList(t, what, max || 4096);
  // a frequency or a time with its unit: 16 MHz, 72 MHz, 9600, 1 ms, 250 µs
  const FU = { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9, mHz: 1e-3, mhz: 1e6 }, TU = { s: 1, ms: 1e-3, us: 1e-6, 'µs': 1e-6, ns: 1e-9, min: 60 };
  function freqIn(t, what) {
    const m = /^([\d.,]+)\s*([kKmMgG]?[hH][zZ])?$/.exec(String(t || '').trim());
    const u = m && (m[2] ? H.unitKey(m[2], FU) : 'Hz');
    if (!u) throw SetErr('t.a-frequency-16-mhz-1-khz.e4ffbf', '{0}: a frequency (16 MHz, 1 kHz, 9600)', '{0}：周波数です（16 MHz、1 kHz、9600）', what);
    return realIn(m[1], what) * FU[u];
  }
  function timeIn(t, what) {
    const m = /^([\d.,]+)\s*(s|ms|us|µs|ns|min)?$/.exec(String(t || '').trim());
    if (!m) throw SetErr('t.a-time-1-ms-250-s-0-5-s.7a532e', '{0}: a time (1 ms, 250 µs, 0.5 s)', '{0}：時間です（1 ms、250 µs、0.5 s）', what);
    return realIn(m[1], what) * (m[2] ? TU[m[2]] : 1);
  }
  // a frequency shown in a fitting unit
  const fShow = (f) => { const a = Math.abs(f); return a >= 1e9 ? SN(f / 1e9) + ' GHz' : a >= 1e6 ? SN(f / 1e6) + ' MHz' : a >= 1e3 ? SN(f / 1e3) + ' kHz' : SN(f) + ' Hz'; };
  const tShow = (s, d) => { const a = Math.abs(s); return a >= 1 ? SN(s, d) + ' s' : a >= 1e-3 ? SN(s * 1e3, d) + ' ms' : a >= 1e-6 ? SN(s * 1e6, d) + ' µs' : SN(s * 1e9, d) + ' ns'; };
  const wShow = (P) => { const a = Math.abs(P); return a >= 1e3 ? SN(P / 1e3) + ' kW' : a >= 1 ? SN(P) + ' W' : a >= 1e-3 ? SN(P * 1e3) + ' mW' : a >= 1e-6 ? SN(P * 1e6) + ' µW' : SN(P * 1e9) + ' nW'; };
  const linkBtn = (label, f) => el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: label + ' ›' }, f));

  // ------------------------------------------------------------ a line chart (several series), the points linked by data-lk if asked
  function lineChart(series, o) {
    o = o || {};
    const W = DW, Hh = o.h || 180, PB = 22, PT = 14, PR = W - 8;
    // the range: the points of the series and the tops of the bars (bars start at 0)
    const all = series.flatMap((s) => s.pts).concat((o.bars || []).flatMap((b) => [[b.x, b.y], [b.x, 0]]));
    let x0 = o.x0 !== undefined ? o.x0 : Math.min(...all.map((p) => p[0])), x1 = o.x1 !== undefined ? o.x1 : Math.max(...all.map((p) => p[0]));
    let y0 = o.y0 !== undefined ? o.y0 : Math.min(...all.map((p) => p[1])), y1 = o.y1 !== undefined ? o.y1 : Math.max(...all.map((p) => p[1]));
    if (x1 === x0) x1 = x0 + 1;
    if (y1 === y0) { if (o.y1 === undefined) y1 = y0 + 1; else y0 = y1 - 1; }
    // a margin of 6 %, but not across 0 when the data stay on one side of it (a response from 0 starts on the axis)
    const pad = (y1 - y0) * 0.06;
    if (o.y0 === undefined) y0 = y0 >= 0 && y0 - pad < 0 ? 0 : y0 - pad;
    if (o.y1 === undefined) y1 = y1 <= 0 && y1 + pad > 0 ? 0 : y1 + pad;
    // the left margin wide enough for the labels of the y axis (−0,0864 is wider than 40)
    const lab = (v) => SN(v, 4);
    const PL = Math.max(o.pl || 40, Math.ceil(Math.max(txtW(lab(y0), 10), txtW(lab(y1), 10))) + 7);
    const X = (x) => PL + (x - x0) / (x1 - x0) * (PR - PL), Y = (y) => Hh - PB - (y - y0) / (y1 - y0) * (Hh - PB - PT);
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart it-mgd', role: 'img', 'aria-label': o.aria || T('t.chart.66c773', 'Chart', 'グラフ') });
    s.append(svg('line', { x1: PL, y1: Hh - PB, x2: PR, y2: Hh - PB, class: 'it-ch-ax' }), svg('line', { x1: PL, y1: PT - 4, x2: PL, y2: Hh - PB, class: 'it-ch-ax' }),
      svg('text', { x: PL - 3, y: Y(y1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, lab(y1)), svg('text', { x: PL - 3, y: Y(y0), 'text-anchor': 'end', class: 'it-ch-t' }, lab(y0)));
    // the ends of the x axis (not for bars by index: their −0.5 and N + 0.5 mean nothing)
    if (o.xends !== false) s.append(svg('text', { x: PL, y: Hh - 7, class: 'it-ch-t' }, lab(x0)), svg('text', { x: PR, y: Hh - 7, 'text-anchor': 'end', class: 'it-ch-t' }, lab(x1)));
    if (y0 < 0 && y1 > 0) s.append(svg('line', { x1: PL, x2: PR, y1: Y(0), y2: Y(0), class: 'it-ch-h' }));
    if (o.xl) s.append(svg('text', { x: (PL + PR) / 2, y: Hh - 7, 'text-anchor': 'middle', class: 'it-ch-t' }, o.xl));
    for (const h of o.hlines || []) s.append(svg('line', { x1: PL, x2: PR, y1: Y(h.y), y2: Y(h.y), class: 'it-ch-l ' + (h.c || 'c5') }));
    for (const b of o.bars || []) { const g = b.lk ? svg('g', { 'data-lk': b.lk, tabindex: '0' }, svg('title', {}, b.title || '')) : svg('g', {}); g.append(svg('rect', { x: X(b.x) - b.w / 2, y: Math.min(Y(b.y), Y(Math.max(0, y0))), width: b.w, height: Math.abs(Y(Math.max(0, y0)) - Y(b.y)), class: 'it-mgd-b1 ' + (b.c || '') })); s.append(g); }
    series.forEach((sr) => {
      if (sr.pts.length > 1 && !sr.noline) s.append(svg('path', { d: sr.pts.map((p, k) => (k ? (sr.step ? 'H' + X(p[0]).toFixed(1) + ' V' : 'L') : 'M') + (sr.step && k ? '' : X(p[0]).toFixed(1) + ' ') + Y(p[1]).toFixed(1)).join(' '), class: 'it-ch-l ' + (sr.c || 'c0') + (sr.dash ? ' it-mgd-plan' : '') })); // num-ok: draw
      if (sr.marks) sr.pts.forEach((p, i) => { const g = sr.lk ? svg('g', { 'data-lk': sr.lk + i, tabindex: '0' }) : svg('g', {}); g.append(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: sr.r || 3, class: 'it-ch-d ' + (sr.c || 'c0') })); s.append(g); });
    });
    // the legend under the chart
    const leg = series.filter((sr) => sr.label);
    if (leg.length) {
      let lx = 8, ly = Hh + 12, h2 = Hh + 18;
      for (const sr of leg) { const w = 20 + txtW(sr.label, 10) + 10; if (lx + w > W - 4 && lx > 8) { lx = 8; ly += 14; h2 += 14; } s.append(svg('line', { x1: lx, x2: lx + 14, y1: ly - 4, y2: ly - 4, class: 'it-ch-l ' + (sr.c || 'c0') + (sr.dash ? ' it-mgd-plan' : '') }), svg('text', { x: lx + 18, y: ly, class: 'it-ch-t' }, sr.label)); lx += w; }
      s.setAttribute('viewBox', `0 0 ${W} ${h2}`); s.setAttribute('height', h2);
    }
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ whole numbers of a width (BigInt)
  const TYPES = { int8: [8, 1], int16: [16, 1], int32: [32, 1], int64: [64, 1], uint8: [8, 0], uint16: [16, 0], uint32: [32, 0], uint64: [64, 0] };
  function bigIn(t, what) {
    const s = String(t || '').trim().replace(/[_\s]/g, '').replace(/^−/, '-');
    const m = /^(-?)(0x[0-9a-f]+|0b[01]+|\d+)$/i.exec(s);
    if (!m) throw SetErr('t.a-whole-number-200-128-0x7f.9b0214', '{0}: a whole number (200, −128, 0x7F)', '{0}：整数です（200、−128、0x7F）', what);
    const v = BigInt(m[2]);
    return m[1] ? -v : v;
  }
  const wrap = (v, w, sg) => { const M = 1n << BigInt(w); let r = ((v % M) + M) % M; if (sg && r >= M / 2n) r -= M; return r; };
  const bits = (v, w) => { const M = 1n << BigInt(w); return (((v % M) + M) % M).toString(2).padStart(w, '0').replace(/(\d{4})(?=\d)/g, '$1 '); };
  const hexW = (v, w) => { const M = 1n << BigInt(w); return '0x' + (((v % M) + M) % M).toString(16).toUpperCase().padStart(w / 4, '0'); };
  const bs = (v) => A.groupText(v.toString()).replace('-', '−');

  // ------------------------------------------------------------ the DFT, and the FFT (radix 2) to check it
  function dft(x) { const N = x.length, re = [], im = []; for (let k = 0; k < N; k++) { let a = 0, b = 0; for (let n = 0; n < N; n++) { const t = -2 * Math.PI * ((k * n) % N) / N; a += x[n] * Math.cos(t); b += x[n] * Math.sin(t); } re.push(a); im.push(b); } return { re, im }; }
  function fft(re, im) {
    const N = re.length; if (N <= 1) return { re: re.slice(), im: im.slice() };
    const e = fft(re.filter((_, i) => i % 2 === 0), im.filter((_, i) => i % 2 === 0)), o = fft(re.filter((_, i) => i % 2), im.filter((_, i) => i % 2));
    const R = new Array(N), I = new Array(N);
    for (let k = 0; k < N / 2; k++) { const t = -2 * Math.PI * k / N, c = Math.cos(t), s = Math.sin(t), xr = c * o.re[k] - s * o.im[k], xi = c * o.im[k] + s * o.re[k]; R[k] = e.re[k] + xr; I[k] = e.im[k] + xi; R[k + N / 2] = e.re[k] - xr; I[k + N / 2] = e.im[k] - xi; }
    return { re: R, im: I };
  }

  // ------------------------------------------------------------ a PID loop on a first-order plant with dead time
  // (EM-6, 2.3.2) τ y′ + y = K u(t − L), u = Kp e + Ki ∫e + Kd e′ held within the limits. Each step is the plant's own answer to an input that goes straight from its value at the
  // start of the step to the one at its end, the integral is by trapezoids and e′ = −y′ is the plant's; the dead time is a whole number of steps, and u is kept from both
  // sides of a step (it jumps at L, 2L …, with Kd). Until now steps of Euler: with 100 of them in τ or L the rise time was up to 10 % off and the overshoot 1.7 points, shown with 4 digits
  function pidSim(p) {
    const { K, tau, Kp, Ki, Kd, sp, tEnd, umin, umax } = p;
    const m = p.L > tEnd / 100000 ? Math.max(1, Math.ceil(p.L / p.dt)) : 0, h = m ? p.L / m : Math.max(tEnd / 120000, Math.min(p.dt, tau / (1 + Math.abs(K * Kp)) / 20)), n = Math.min(120000, Math.ceil(tEnd / h));
    const E = Math.exp(-h / tau), A1 = 1 - E, B1 = 1 - tau / h * A1, den = 1 + Kd * K / tau;
    const hold = (u) => Math.max(umin, Math.min(umax, u)), next = (y, w0, w1) => y * E + K * (w0 * A1 + (w1 - w0) * B1);
    // the control for y, the integral I and the delayed input ud; without dead time ud is u itself (one equation), or the last u where that has no answer
    const ctl = (y, I, ud, last) => { const pi = Kp * (sp - y) + Ki * I; return ud === null && den > 0 ? (pi + Kd * y / tau) / den : pi - Kd * (K * (ud === null ? last : ud) - y) / tau; };
    const UL = [], UR = [], out = []; let y = 0, I = 0;
    for (let i = 0; i <= n; i++) {
      const dl = m ? (i > m ? UL[i - m] : 0) : null, dr = m ? (i >= m ? UR[i - m] : 0) : null, raw = i ? ctl(y, I, dr, UR[i - 1]) : Kp * sp, u = hold(raw), sat = raw !== u;
      UL.push(i ? hold(ctl(y, I, dl, UR[i - 1])) : 0); UR.push(u); out.push([i * h, y, u]);
      let y1;
      if (m) y1 = i < m ? next(y, 0, 0) : next(y, UR[i - m], i + 1 > m ? UL[i + 1 - m] : 0);
      else { // without dead time the input at the end of the step hangs on y there: one equation of the first degree in it, w = g(w). With a gain so large that the steps do not follow it, the end's
        // value for the whole step: it comes to rest, where the other would swing
        const w0 = (w) => (Math.abs(K * Kp) * h > tau ? w : u), g = (w) => { const z = next(y, w0(w), w); return ctl(z, I + (sat ? 0 : h * (sp - (y + z) / 2)), null, u); }, g0 = g(0), sl = g(1) - g0, w = sl < 1 ? hold(g0 / (1 - sl)) : u;
        y1 = next(y, w0(w), w);
      }
      // no integration while the output is at its limit (anti-windup), and for a part of the step where it comes to the limit or leaves it
      const eh = h * (sp - (y + y1) / 2), r1 = ctl(y1, sat ? I : I + eh, m ? (i + 1 > m ? UL[i + 1 - m] : 0) : null, u), lim = hold(sat ? raw : r1), g = sat === (hold(r1) !== r1) ? 0 : (lim - raw) / (r1 - raw);
      I += (sat ? (g ? 1 - g : 0) : g || 1) * eh;
      if (!(Math.abs(y1) < 1e60)) break; // it grows without end
      y = y1;
    }
    return out;
  }
  function stepInfo(out, sp) {
    // overshoot, rise and settling against the final value (the usual definitions); the error against the set point
    // ((2.0.0, the review of 12-07 16:28, 32) in the direction of the final value: a set point below 0 (or a response going down) was measured
    // by the largest value and "≥ 0.1 × the final value", giving 100 % and 0 s; the response is turned over (s = −1) for the measures)
    const N = out.length, yEnd = out[N - 1][1], ref = yEnd || sp, s = ref < 0 ? -1 : 1, r = s * ref;
    let mx = -Infinity, im = 0; for (let i = 0; i < N; i++) if (s * out[i][1] > mx) { mx = s * out[i][1]; im = i; }
    // the time at which s·y is v, between the points i − 1 and i
    const when = (i, v) => { if (!i) return out[0][0]; const a = s * out[i - 1][1], b = s * out[i][1]; return a === b ? out[i][0] : out[i - 1][0] + (out[i][0] - out[i - 1][0]) * (v - a) / (b - a); };
    const over = r ? Math.max(0, (mx - r) / r) : 0;
    let settle = null; for (let i = N - 1; i >= 0; i--) { const d = s * out[i][1] - r; if (Math.abs(d) > 0.02 * r) { settle = i + 1 < N ? when(i + 1, r + Math.sign(d) * 0.02 * r) : null; break; } else if (i === 0) settle = 0; }
    const first = (v) => { for (let i = 0; i < N; i++) if (s * out[i][1] >= v) return when(i, v); return null; }, t10 = first(0.1 * r), t90 = first(0.9 * r);
    return { over, settle, rise: t10 === null || t90 === null ? null : t90 - t10, err: sp - yEnd, yEnd, peak: s * mx, tPeak: out[im][0] };
  }
  // ((2.2.1, NG-705) the stored word of a value, value × 2ⁿ to the nearest (half away from 0, as the product below and as round() of C), and the code of an A/D, from
  // the decimal typed: 0.1 in Q0.63 ended in 632 for 581, and 1.4 V of 1.3..1.5 V with 12 bits was the code 2047
  const FR = H.FR, downTo = (r) => { const q = r.n / r.d; return r.n < 0n && r.n % r.d !== 0n ? q - 1n : q; };
  const wordOf = (x, n) => { const r = FR.add(FR.mul(x.n < 0n ? FR.neg(x) : x, FR.R(1n << BigInt(n))), FR.R(1n, 2n)), w = downTo(r); return x.n < 0n ? -w : w; };
  const codeOf = (v, lo, hi, n, how) => {
    const top = (1n << BigInt(n)) - 1n, q = FR.div(FR.mul(FR.sub(v, lo), FR.R(top + 1n)), FR.sub(hi, lo)), c = downTo(how === 'round' ? FR.add(q, FR.R(1n, 2n)) : q);
    return Number(c < 0n ? 0n : c > top ? top : c); // num-ok: count (32 bits at most)
  };
  Object.assign(Q._.emb, { wordOf, codeOf, wrap, dft, fft, pidSim, stepInfo, freqIn, timeIn });

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'q', label: T('t.q-format-fixed-point.c0abdb', 'Q format (fixed point)', 'Q 形式（固定小数点）'),
      fields: [['x', T('t.value-or-the-raw-word-0x6488.2a15a4', 'Value (or the raw word: 0x6488)', '値（または生の値：0x6488）'), '3.14159', { keys: 'base', units: '0x 0b' }], ['f', T('t.format-q15-q3-12-uq8-8.acc2ec', 'Format (Q15, Q3.12, UQ8.8)', '形式（Q15、Q3.12、UQ8.8）'), 'Q3.12', { keys: 'qformat' }], ['y', T('t.multiply-by-optional.fbea27', 'Multiply by (optional)', '掛ける値（なくてもよい）'), '-0.75', { keys: 'dec' }]],
      ex: [[T('t.in-q3-12.f30b39', 'π in Q3.12', 'π を Q3.12 で'), { x: '3.14159', f: 'Q3.12', y: '-0.75' }], [T('t.q15-audio-sample.92c113', 'Q15 audio sample', 'Q15 の音声サンプル'), { x: '-0.333', f: 'Q15', y: '0.5' }], [T('t.raw-word-to-value.b15d98', 'Raw word to value', '生の値から'), { x: '0xE000', f: 'Q15', y: '' }], [T('t.too-large.bf7574', 'Too large', '範囲外'), { x: '200', f: 'UQ4.4', y: '' }]],
      hint: T('t.qm-n-m-integer-bits-and-n.596f1f', 'Qm.n: m integer bits and n fraction bits, and a sign bit in front when signed (UQ: unsigned); Q15 is Q0.15 in 16 bits. The stored word is round(value × 2ⁿ); the value is word ÷ 2ⁿ, so the step is 2⁻ⁿ. A value out of range is held at the limit (saturation). A product of two Qm.n words has 2n fraction bits: shift right by n (with rounding) to get back to Qm.n.', 'Qm.n：整数部 m ビット、小数部 n ビット、符号付きなら前に符号ビット（UQ は符号なし）。Q15 は 16 ビットの Q0.15。格納する語は round(値 × 2ⁿ)、値は 語 ÷ 2ⁿ なので刻みは 2⁻ⁿ。範囲外の値は端の値にします（飽和）。Qm.n 同士の積は小数部が 2n ビットになるので、n ビット右へシフト（丸めつき）して Qm.n に戻します。'),
      input: (v) => v.x + ' ' + v.f,
      compute: async (v, ctx) => {
        if (!opt(v.x) || !opt(v.f)) return null;
        const fm = /^\s*(U?)Q(\d{1,2})(?:\.(\d{1,2}))?\s*$/i.exec(v.f);
        if (!fm) throw SetErr('t.the-format-q15-q3-12-or-uq8.623221', 'The format: Q15, Q3.12 or UQ8.8', '形式は Q15、Q3.12、UQ8.8 のように');
        const sg = !fm[1], m = fm[3] === undefined ? 0 : Number(fm[2]), n = fm[3] === undefined ? Number(fm[2]) : Number(fm[3]), w = m + n + (sg ? 1 : 0);
        if (w < 2 || w > 64) throw SetErr('t.from-2-to-64-bits-in-all.afe776', 'From 2 to 64 bits in all', '全体で 2〜64 ビットです');
        const lo = sg ? -(1n << BigInt(w - 1)) : 0n, hi = sg ? (1n << BigInt(w - 1)) - 1n : (1n << BigInt(w)) - 1n, sc = 2 ** n;
        const notes = [], steps = [];
        let raw, x = null, typed = null;
        const sx = String(v.x).trim();
        if (/^(0x|0b)/i.test(sx)) { raw = wrap(BigInt(sx.replace(/_/g, '')), w, sg); steps.push(TF('t.the-word-read-as-bits.99ece5', 'The word {0} read as {1} bits {2}', '語 {0} を {1} ビットの{2}として読む', sx, w, sg ? T('t.two-s-complement.2519bc', 'two’s complement', '2 の補数') : T('t.unsigned.9861ca', 'unsigned', '符号なし'))); }
        else {
          typed = FR.rDec(H.numIn(sx, T('t.value.8dce17', 'Value', '値')));
          x = FR.num(typed); raw = wordOf(typed, n);
          steps.push(TF('t.2-round.a27f40', '{0} × 2^{1} = {2} → round → {3}', '{0} × 2^{1} = {2} → 丸め → {3}', SN(x, 10), n, SN(x * sc, 12), bs(raw)));
          if (raw > hi || raw < lo) { notes.push(TF('t.out-of-range-held-at.c2af6e', 'Out of range: held at {0} (saturation)', '範囲外：{0} にしました（飽和）', bs(raw > hi ? hi : lo))); raw = raw > hi ? hi : lo; }
        }
        const val = Number(raw) / sc;
        const bitsS = bits(raw, w), clean_ = bitsS.replace(/ /g, '');
        const signP = sg ? clean_.slice(0, 1) : '', intP = clean_.slice(sg ? 1 : 0, (sg ? 1 : 0) + m), fracP = clean_.slice((sg ? 1 : 0) + m);
        steps.push(TF('t.2.848f66', '{0} ÷ 2^{1} = {2}', '{0} ÷ 2^{1} = {2}', bs(raw), n, SN(val, 12)));
        const rows = [[T('t.word.44363c', 'Word', '語'), bs(raw) + ' = ' + hexW(raw, Math.ceil(w / 4) * 4)], [T('t.bits.a36a25', 'Bits', 'ビット'), (signP ? signP + ' | ' : '') + (intP || '·') + ' . ' + fracP], [T('t.value.8dce17', 'Value', '値'), SN(val, 12)],
          [T('t.step-2.eb2aa5', 'Step (2⁻ⁿ)', '刻み（2⁻ⁿ）'), SN(1 / sc, 8)], [TC('values', 't.range.a16c5b', 'Range', '範囲'), SN(Number(lo) / sc, 10) + ' … ' + SN(Number(hi) / sc, 10)]];
        if (x !== null) rows.push([T('t.rounding-error.667050', 'Rounding error', '丸め誤差'), SN(FR.num(FR.sub(FR.R(raw, 1n << BigInt(n)), typed)), 6)]);
        let ans = TF('t.word.5e4610', '{0} → {1} (word {2})', '{0} → {1}（語 {2}）', x === null ? sx : SN(x, 10), SN(val, 10), hexW(raw, Math.ceil(w / 4) * 4));
        if (opt(v.y)) {
          const yT = FR.rDec(H.numIn(v.y, T('t.multiply-by.ec0087', 'Multiply by', '掛ける値'))), y = FR.num(yT), yw = wordOf(yT, n), ry = yw > hi ? hi : yw < lo ? lo : yw;
          const prod = raw * ry, half = n ? 1n << BigInt(n - 1) : 0n, sh = n ? (prod + (prod >= 0n ? half : -half)) / (1n << BigInt(n)) : prod;
          // (EM-5, 2.3.2: 2 does not fit in Q15 and is held at 0.99997: said, as for the value itself; the product was −0.29 for −0.29 × 2 with no word)
          if (ry !== yw) notes.push('× ' + SN(y, 8) + ': ' + TF('t.out-of-range-held-at.c2af6e', 'Out of range: held at {0} (saturation)', '範囲外：{0} にしました（飽和）', bs(ry) + ' = ' + SN(FR.num(FR.R(ry, 1n << BigInt(n))), 10)));
          let r2 = sh; const ovf = r2 > hi || r2 < lo; if (ovf) r2 = r2 > hi ? hi : lo;
          steps.push(TF('t.words-2n-fraction-bits.748131', '× {0}: words {1} × {2} = {3} (2n = {4} fraction bits)', '× {0}：語 {1} × {2} = {3}（小数部 2n = {4} ビット）', SN(y, 8), bs(raw), bs(ry), bs(prod), 2 * n), TF('t.shift-right-by-with-rounding.52de8a', 'Shift right by {0} with rounding: {1} → {2}', '丸めつきで {0} ビット右へ：{1} → {2}', n, bs(sh), SN(Number(r2) / sc, 10)));
          rows.push([TF('t.x.171a94', '× {0}', '× {0}', SN(y, 8)), SN(Number(r2) / sc, 10) + ' (' + T('t.exact.b55e22', 'exact', '正確な値') + ' ' + SN(val * y, 10) + ')']);
          if (ovf) notes.push(T('t.the-product-is-out-of-range.135443', 'The product is out of range: saturated', '積が範囲外：飽和させました'));
        }
        const box = el('div', { class: 'it-bits it-qbits' }, el('div', { class: 'it-bitrow' }, ...(signP ? [el('span', { class: 'it-q-s', text: signP })] : []), el('span', { class: 'it-q-i', text: intP }), el('span', { class: 'it-q-p', text: '.' }), el('span', { class: 'it-q-f', text: fracP })),
          el('div', { class: 'it-q-cap', text: (sg ? T('t.sign.81e920', 'sign', '符号') + ' 1 · ' : '') + TF('t.integer-fraction-bits.355bd8', 'integer {0} · fraction {1} bits', '整数 {0}・小数 {1} ビット', m, n) }));
        return { ans, note: notes.join(' · '), steps, blocks: [el('div', { class: 'it-tw' }, box), table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows)], answer: ans, table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows, title: 'Q' + (m ? m + '.' : '') + n } };
      } },
    { k: 'ovf', label: T('t.integer-overflow.3a26a4', 'Integer overflow', '整数のあふれ'),
      fields: [['t', T('t.type.3deb74', 'Type', '型'), 'int8', { pick: Object.keys(TYPES).map((k) => [k, k]) }], ['a', 'a', '100', { keys: 'dec' }], ['op', TC('bits', 't.operation.430d32', 'Operation', '演算'), '+', { pick: [['+', '+'], ['-', '−'], ['*', '×'], ['<<', '<<'], ['neg', '−a']] }], ['b', 'b', '50', { keys: 'dec' }]],
      ex: [[T('t.int8-100-50.941d32', 'int8: 100 + 50', 'int8：100 + 50'), { t: 'int8', a: '100', op: '+', b: '50' }], [T('t.uint8-3-5.225b6f', 'uint8: 3 − 5', 'uint8：3 − 5'), { t: 'uint8', a: '3', op: '-', b: '5' }], [T('t.int32-a-large-product.5ed837', 'int32: a large product', 'int32：大きな積'), { t: 'int32', a: '50000', op: '*', b: '50000' }],
        [T('t.128-in-int8.ba9b68', '−(−128) in int8', 'int8 で −(−128)'), { t: 'int8', a: '-128', op: 'neg', b: '' }], [T('t.uint64-milliseconds.c94b50', 'uint64 milliseconds', 'uint64 のミリ秒'), { t: 'uint64', a: '18446744073709551615', op: '+', b: '1' }]],
      hint: T('t.a-type-of-w-bits-holds-2.cec092', 'A type of w bits holds 2ʷ values: unsigned 0 … 2ʷ − 1, signed (two’s complement) −2ʷ⁻¹ … 2ʷ⁻¹ − 1. The exact result is worked out first; the stored one keeps the low w bits (modulo 2ʷ). In C and C++, unsigned arithmetic wraps like this, but signed overflow is undefined behavior (the compiler may assume it never happens); Java and C# wrap, Rust panics in debug builds.', 'w ビットの型は 2ʷ 個の値を持ちます：符号なし 0 … 2ʷ − 1、符号付き（2 の補数）−2ʷ⁻¹ … 2ʷ⁻¹ − 1。まず正確な結果を出し、格納されるのは下位 w ビット（2ʷ の剰余）。C・C++ では符号なしはこのように回りますが、符号付きのあふれは未定義動作です（コンパイラは起きないものとみなしてよい）。Java・C# は回り、Rust はデバッグビルドで停止します。'),
      input: (v) => v.t + ': ' + v.a + ' ' + v.op + ' ' + v.b,
      compute: async (v) => {
        if (!opt(v.a)) return null;
        const [w, sg] = TYPES[v.t] || TYPES.int8, lo = sg ? -(1n << BigInt(w - 1)) : 0n, hi = sg ? (1n << BigInt(w - 1)) - 1n : (1n << BigInt(w)) - 1n;
        const a = bigIn(v.a, 'a'), unary = v.op === 'neg';
        if (!unary && !opt(v.b)) return null;
        const b = unary ? 0n : bigIn(v.b, 'b');
        const notes = [];
        for (const [nm, x] of unary ? [['a', a]] : [['a', a], ['b', b]]) if (x < lo || x > hi) notes.push(TF('t.does-not-fit-in-it-is-stored.2ab455', '{0} = {1} does not fit in {2} ({3} … {4}); it is stored as {5}', '{0} = {1} は {2}（{3} … {4}）に入りません。格納すると {5}', nm, bs(x), v.t, bs(lo), bs(hi), bs(wrap(x, w, sg))));
        const aw = wrap(a, w, sg), bw = wrap(b, w, sg);
        if (v.op === '<<' && (bw < 0n || bw >= BigInt(w))) throw SetErr('t.the-shift-must-be-from-0-to.a76711', 'The shift must be from 0 to {0}', 'シフト量は 0〜{0} です', w - 1);
        // (EM-1, 2.3.2: only the one that was chosen: a << b was worked out for a + b too, and with b of a thousand million its value has too many bits to be kept: 2000000000 + 2000000000 in int32 gave no answer)
        const exact = v.op === '+' ? aw + bw : v.op === '-' ? aw - bw : v.op === '*' ? aw * bw : v.op === '<<' ? aw << bw : -aw;
        const r = wrap(exact, w, sg), over = exact !== r;
        const opS = { '+': '+', '-': '−', '*': '×', '<<': '<<', neg: '−' }[v.op];
        const expr = unary ? '−(' + bs(aw) + ')' : bs(aw) + ' ' + opS + ' ' + bs(bw);
        const steps = [TF('t.exact.a964cd', 'Exact: {0} = {1}', '正確な値：{0} = {1}', expr, bs(exact)), TF('t.range-of.be9a12', 'Range of {0}: {1} … {2}', '{0} の範囲：{1} … {2}', v.t, bs(lo), bs(hi))];
        if (over) steps.push(TF('t.mod-2.58669f', '{0} mod 2^{1} = {2}', '{0} mod 2^{1} = {2}', bs(exact), w, bs(((exact % (1n << BigInt(w))) + (1n << BigInt(w))) % (1n << BigInt(w)))) + (sg ? TF('t.as-signed.fed2a8', ' → as signed {0}', ' → 符号付きで {0}', bs(r)) : ''));
        const lostW = exact < 0n ? 0 : Math.max(0, exact.toString(2).length - w);
        const rows = [['a', bs(aw), bits(aw, w), hexW(aw, w)]];
        if (!unary) rows.push(['b', bs(bw), bits(bw, w), hexW(bw, w)]);
        rows.push({ cells: [T('t.result.5faa59', 'Result', '結果'), bs(r), bits(r, w), hexW(r, w)], cls: over ? 'it-bad-r' : 'it-ok' });
        if (over) notes.push(sg ? T('t.signed-overflow-undefined.1e255d', 'Signed overflow: undefined behavior in C and C++', '符号付きのあふれ：C・C++ では未定義動作') : T('t.unsigned-wrap-around-modulo.7b2592', 'Unsigned wrap-around (modulo 2ʷ): defined in C', '符号なしの回り込み（2ʷ の剰余）：C でも定義どおり'));
        if (over && lostW) notes.push(TF('t.bits-lost-on-the-left.1465ba', 'Bits lost on the left: {0}', '左で失われるビット：{0}', lostW));
        const ans = over ? TF('t.overflow-is-stored-as.ca9a5d', 'Overflow: {0} is stored as {1}', 'あふれ：{0} は {1} として格納', bs(exact), bs(r)) : TF('t.no-overflow.8e1d70', '{0} = {1} (no overflow)', '{0} = {1}（あふれなし）', expr, bs(r));
        return { ans, note: notes.join(' · '), steps, blocks: [table(['', TC('base', 't.decimal.e4c3a2', 'Decimal', '10 進'), T('t.binary.66639f', 'Binary', '2 進'), T('t.hex.2eb18b', 'Hex', '16 進')], rows)], answer: v.t + ': ' + expr + ' → ' + bs(r) + (over ? ' (' + T('t.overflow.10e805', 'overflow', 'あふれ') + ')' : ''), table: { head: ['', TC('base', 't.decimal.e4c3a2', 'Decimal', '10 進'), T('t.binary.66639f', 'Binary', '2 進'), T('t.hex.2eb18b', 'Hex', '16 進')], rows: rows.map((r2) => r2.cells || r2), title: v.t } };
      } },
    { k: 'adc', label: T('t.a-d-d-a-converters.e82638', 'A/D, D/A converters', 'A/D・D/A 変換'),
      fields: [['n', T('t.bits.a36a25', 'Bits', 'ビット数'), '12', { mode: 'numeric', keys: 'count' }], ['r', T('t.range-3-3-or-5-5.a5945e', 'Range (3.3, or −5..5)', '範囲（3.3、または −5..5）'), '3.3', { keys: 'range' }], ['v', T('t.input-voltage-optional.d544fa', 'Input voltage (optional)', '入力電圧（なくてもよい）'), '1.65', { keys: 'dec' }],
        ['c', T('t.code-for-the-d-a-optional.35c9b1', 'Code for the D/A (optional)', 'D/A のコード（なくてもよい）'), '3000', { keys: 'dec' }], ['how', T('t.a-d-rounds.b711f7', 'A/D rounds', 'A/D の丸め'), 'floor', { pick: [['floor', T('t.down-most-a-d.c6541c', 'down (most A/D)', '切り捨て（多くの A/D）')], ['round', T('t.to-the-nearest.2c4553', 'to the nearest', '四捨五入')]] }]],
      ex: [[T('t.12-bits-3-3-v.e0ce2e', '12 bits, 3.3 V', '12 ビット・3.3 V'), { n: '12', r: '3.3', v: '1.65', c: '3000', how: 'floor' }], [T('t.10-bits-5-v.2acd64', '10 bits, 5 V', '10 ビット・5 V'), { n: '10', r: '5', v: '2.5', c: '512', how: 'floor' }], [T('t.16-bits-5-v.d4b844', '16 bits, ±5 V', '16 ビット・±5 V'), { n: '16', r: '-5..5', v: '-1.234', c: '', how: 'round' }]],
      hint: T('t.an-n-bit-converter-splits.9ec324', 'An n-bit converter splits its range into 2ⁿ steps: LSB = range ÷ 2ⁿ. A/D: code = ⌊(V − Vmin) ÷ LSB⌋ (or rounded), from 0 to 2ⁿ − 1; the top code stands for Vmax − 1 LSB. D/A: V = Vmin + code × LSB. The quantization error is up to 1 LSB (½ LSB when rounding); an ideal converter’s SNR for a full sine is 6.02 n + 1.76 dB.', 'n ビットの変換器は範囲を 2ⁿ 段に分けます：LSB = 範囲 ÷ 2ⁿ。A/D：コード = ⌊(V − Vmin) ÷ LSB⌋（または四捨五入）、0〜2ⁿ − 1。最大のコードは Vmax − 1 LSB を表します。D/A：V = Vmin + コード × LSB。量子化誤差は最大 1 LSB（四捨五入なら ½ LSB）、理想の変換器の正弦波の SNR は 6.02 n + 1.76 dB。'),
      input: (v) => v.n + ' bit, ' + v.r + ' V',
      compute: async (v) => {
        if (!opt(v.n) || !opt(v.r)) return null;
        const n = countIn(v.n, T('t.bits.a36a25', 'Bits', 'ビット数'), { min: 1, max: 32 }), N = 2 ** n;
        const rm = /^\s*([−-]?[\d.,]+)\s*(?:\.\.|〜|～)\s*([−-]?[\d.,]+)\s*V?\s*$/.exec(v.r);
        const volt = (t, what) => FR.rDec(H.numIn(String(t).replace(/\s*V$/, ''), what)), rg = TC('values', 't.range.a16c5b', 'Range', '範囲');
        const loV = rm ? volt(rm[1], rg) : FR.ZERO, hiV = volt(rm ? rm[2] : v.r, rg), vmin = FR.num(loV), vmax = FR.num(hiV);
        if (FR.cmp(hiV, loV) <= 0) throw SetErr('t.the-range-must-go-up-0-3-3.9b5453', 'The range must go up (0..3.3)', '範囲は小さい方から（0..3.3）');
        const lsb = (vmax - vmin) / N;
        const rows = [[TC('count', 't.steps.cdde4f', 'Steps', '段数'), '2^' + n + ' = ' + G(N)], ['LSB', SN(lsb * 1e3, 6) + ' mV'], [T('t.top-code.2ac4f8', 'Top code', '最大のコード'), G(N - 1) + ' → ' + SN(vmax - lsb, 8) + ' V'], [T('t.ideal-snr.8e2074', 'Ideal SNR', '理想の SNR'), SN(6.02 * n + 1.76, 4) + ' dB']];
        const steps = [TF('t.lsb-v-2-mv.cbae0c', 'LSB = {0} V ÷ 2^{1} = {2} mV', 'LSB = {0} V ÷ 2^{1} = {2} mV', SN(vmax - vmin), n, SN(lsb * 1e3, 6))];
        let ans = 'LSB = ' + SN(lsb * 1e3, 6) + ' mV', vIn = null, code = null;
        if (opt(v.v)) {
          const inV = volt(v.v, T('t.input-voltage.cc0d2c', 'Input voltage', '入力電圧'));
          vIn = FR.num(inV); code = codeOf(inV, loV, hiV, n, v.how);
          const q = FR.num(FR.div(FR.mul(FR.sub(inV, loV), FR.R(1n << BigInt(n))), FR.sub(hiV, loV)));
          steps.push(TF('t.code.40f81a', '({0} − {1}) ÷ {2} = {3} → code {4}', '({0} − {1}) ÷ {2} = {3} → コード {4}', SN(vIn), vmin < 0 ? '(' + SN(vmin) + ')' : SN(vmin), SN(lsb, 8), SN(q, 8), G(code)));
          rows.push([T('t.code-of-the-input.0dba78', 'Code of the input', '入力のコード'), G(code) + ' = 0x' + code.toString(16).toUpperCase() + ' = ' + code.toString(2).padStart(n, '0')], [T('t.it-stands-for.e85382', 'Voltage it stands for', '表す電圧'), SN(vmin + code * lsb, 8) + ' V (' + T('t.error.11f957', 'error', '誤差') + ' ' + SN(FR.num(FR.sub(FR.add(loV, FR.div(FR.mul(FR.R(BigInt(code)), FR.sub(hiV, loV)), FR.R(1n << BigInt(n)))), inV)) * 1e3, 4) + ' mV)']);
          if (q < 0 || q >= N) rows.push([T('t.note.2c924e', 'Note', '注意'), T('t.out-of-the-range-the-code-is.34cddb', 'Out of the range: the code is held at the end', '範囲外：コードは端の値になります')]);
          ans = TF('t.v-code.38cec3', '{0} V → code {1}', '{0} V → コード {1}', SN(vIn), G(code)) + ' (LSB ' + SN(lsb * 1e3, 6) + ' mV)';
        }
        if (opt(v.c)) {
          const c = countIn(v.c, TC('converter', 't.code.adac69', 'Code', 'コード'), { min: 0, max: N - 1 });
          steps.push(TF('t.d-a-v.63347c', 'D/A: {0} + {1} × {2} = {3} V', 'D/A：{0} + {1} × {2} = {3} V', SN(vmin), G(c), SN(lsb, 8), SN(vmin + c * lsb, 8)));
          rows.push([TF('t.d-a-of-code.d76a27', 'D/A of code {0}', 'コード {0} の D/A', G(c)), SN(vmin + c * lsb, 8) + ' V']);
          if (!opt(v.v)) ans = TF('t.code-v.856a60', 'Code {0} → {1} V', 'コード {0} → {1} V', G(c), SN(vmin + c * lsb, 8));
        }
        // the staircase near the input: 8 steps, the input marked
        const blocks = [table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows)];
        if (vIn !== null) {
          const c0 = Math.max(0, Math.min(N - 8, code - 3)), pts = [];
          for (let k = c0; k <= c0 + 8 && k <= N; k++) pts.push([vmin + k * lsb, Math.min(k, N - 1)]);
          const fx = v.how === 'round' ? -0.5 : 0;
          const st = pts.map((p) => [p[0] + fx * lsb, p[1]]);
          blocks.unshift(lineChart([{ pts: st, step: true, c: 'c2', label: T('t.code.e6fb06', 'code', 'コード') }, { pts: [[vIn, c0 - 0.5], [vIn, c0 + 8.5]], c: 'c6', label: T('t.input.140f86', 'input', '入力') }, { pts: [[vIn, code]], marks: true, noline: true, c: 'c6', r: 4.5 }],
            { aria: T('t.transfer-staircase.1d870e', 'Transfer staircase', '変換の階段'), xl: 'V', y0: c0 - 0.5, y1: c0 + 8.5, pl: 48 }));
        }
        return { ans, steps, blocks, answer: ans, table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows, title: 'A/D, D/A' } };
      } },
    { k: 'db', label: 'dB, dBm',
      fields: [['x', T('t.a-power-2-w-500-mw-13-dbm-or.d7d2de', 'A power (2 W, 500 mW, 13 dBm) or a ratio (100, 20 dB)', '電力（2 W、500 mW、13 dBm）または比（100、20 dB）'), '20 dBm', { keys: 'amount', units: 'dBm dB W mW V −' }],
        ['kind', T('t.a-ratio-of.a42cfe', 'A ratio of', '比の種類'), 'p', { pick: [['p', T('t.power-10-log.2202df', 'power (10 log)', '電力（10 log）')], ['v', T('t.voltage-20-log.f35f27', 'voltage (20 log)', '電圧（20 log）')]] }],
        ['g', T('t.gains-and-losses-after-it-in.e20b94', 'Gains and losses after it, in dB (optional)', 'その後の利得と損失（dB、なくてもよい）'), '+15 −3 −2.5', { keys: 'list', units: '+' }]],
      ex: [[T('t.wi-fi-20-dbm.a64625', 'Wi-Fi: 20 dBm', 'Wi-Fi：20 dBm'), { x: '20 dBm', kind: 'p', g: '+15 −3 −2.5' }], [T('t.2-w.282725', '2 W', '2 W'), { x: '2 W', kind: 'p', g: '' }], [T('t.a-voltage-ratio-of-10.78deaa', 'A voltage ratio of 10', '電圧比 10'), { x: '10', kind: 'v', g: '' }], [T('t.3-db-as-a-power.e5f54d', '−3 dB as a power', '−3 dB を電力比で'), { x: '-3 dB', kind: 'p', g: '' }]],
      hint: T('t.db-10-log-of-a-power-ratio.b5ec23', 'dB = 10 log₁₀ of a power ratio (20 log₁₀ of a voltage or current ratio, since power goes with its square). dBm is a power against 1 mW: 0 dBm = 1 mW, 30 dBm = 1 W; dBW against 1 W. Gains and losses in dB add up: a level in dBm plus the gains in dB gives the level in dBm. +3 dB ≈ twice the power, +10 dB = 10 times.', 'dB = 電力比の 10 log₁₀（電圧・電流の比なら 20 log₁₀。電力はその 2 乗に比例するため）。dBm は 1 mW に対する電力：0 dBm = 1 mW、30 dBm = 1 W。dBW は 1 W に対して。dB の利得と損失は足し算：dBm の値に dB の利得を足すと dBm の値になります。+3 dB ≈ 電力 2 倍、+10 dB = 10 倍。'),
      input: (v) => v.x + (opt(v.g) ? ' ' + v.g : ''),
      compute: async (v, ctx) => {
        if (!opt(v.x)) return null;
        const s = String(v.x).trim().replace('−', '-');
        const WU = { W: 1, mW: 1e-3, 'µW': 1e-6, uW: 1e-6, kW: 1e3, MW: 1e6, GW: 1e9, nW: 1e-9, pW: 1e-12 };
        const m = /^([-+]?[\d.,]+)\s*([a-zµ]+)?$/i.exec(s), u = m && (m[2] ? H.unitKey(m[2], Object.assign({ dBm: 0, dBW: 0, dB: 0 }, WU)) : '');
        if (!m || u === null) throw SetErr('t.a-power-2-w-13-dbm-or-a.c525fa', 'A power (2 W, 13 dBm) or a ratio (100, 20 dB)', '電力（2 W、13 dBm）か比（100、20 dB）です');
        const x = realIn(m[1].replace('+', ''), T('t.value.8dce17', 'Value', '値'));
        // ((2.0.0, the review of 12-07 14:38, 5) levels in dB from −300 to 300 (a ratio of 10³⁰): beyond, the power was infinite or 0)
        const dbLim = (d, what) => { if (!(Math.abs(d) <= 300)) throw SetErr('t.from-300-to-300-db.887627', '{0}: from −300 to 300 dB', '{0}：−300〜300 dB にしてください', what); return d; };
        if (/^db/i.test(u)) dbLim(x, T('t.value.8dce17', 'Value', '値'));
        const steps = [], rows = [];
        let ans, dbm = null, ratio = null;
        const k = v.kind === 'v' ? 20 : 10;
        if (/^dbm$/i.test(u) || /^dbw$/i.test(u) || WU[u] !== undefined) {
          let P;
          if (/^dbm$/i.test(u)) { dbm = x; P = 1e-3 * 10 ** (x / 10); steps.push(TF('t.p-1-mw-10-10.4b05cb', 'P = 1 mW × 10^({0} ÷ 10) = {1}', 'P = 1 mW × 10^({0} ÷ 10) = {1}', SN(x), wShow(P))); }
          else if (/^dbw$/i.test(u)) { dbm = x + 30; P = 10 ** (x / 10); steps.push(TF('t.p-1-w-10-10.ef16fb', 'P = 1 W × 10^({0} ÷ 10) = {1}', 'P = 1 W × 10^({0} ÷ 10) = {1}', SN(x), wShow(P))); }
          else { if (!(x > 0)) throw SetErr('t.a-power-must-be-more-than-0.69e860', 'A power must be more than 0', '電力は 0 より大きくしてください'); P = x * WU[u]; dbm = 10 * Math.log10(P / 1e-3); steps.push(TF('t.10-log-1-mw-dbm.701377', '10 log₁₀({0} ÷ 1 mW) = {1} dBm', '10 log₁₀({0} ÷ 1 mW) = {1} dBm', wShow(P), SN(dbm, 6))); }
          rows.push(['W', wShow(P)], ['dBm', SN(dbm, 6)], ['dBW', SN(dbm - 30, 6)]);
          ans = SN(dbm, 6) + ' dBm = ' + wShow(P);
          const e = await eng('10*log10((' + P.toPrecision(15) + ')/0.001)').catch(() => null);
          if (ctx.stale()) return null;
          if (e && Math.abs(Number(e.v) - dbm) < 1e-9 * Math.max(1, Math.abs(dbm))) rows.push([TC('proof', 't.check.4b5e84', 'Check', '確かめ'), T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました')]);
        } else if (/^db$/i.test(u)) {
          ratio = x;
          const r = 10 ** (x / k);
          steps.push(TF('t.10.288901', '10^({0} ÷ {1}) = {2}', '10^({0} ÷ {1}) = {2}', SN(x), k, SN(r, 8)));
          rows.push(['dB', SN(x)], [v.kind === 'v' ? T('t.voltage-ratio.37b9cb', 'Voltage ratio', '電圧比') : T('t.power-ratio.e80859', 'Power ratio', '電力比'), SN(r, 8)], [v.kind === 'v' ? T('t.power-ratio.e80859', 'Power ratio', '電力比') : T('t.voltage-ratio.37b9cb', 'Voltage ratio', '電圧比'), SN(v.kind === 'v' ? r * r : Math.sqrt(r), 8)]);
          ans = SN(x) + ' dB = ' + (v.kind === 'v' ? T('t.voltage.cb8dbf', 'voltage', '電圧') : T('t.power.b573f2', 'power', '電力')) + ' × ' + SN(r, 8);
        } else {
          if (!(x > 0)) throw SetErr('t.a-ratio-must-be-more-than-0.c4976c', 'A ratio must be more than 0', '比は 0 より大きくしてください');
          const d = ratio = k * Math.log10(x);
          steps.push(TF('t.log-db.546e06', '{0} log₁₀ {1} = {2} dB', '{0} log₁₀ {1} = {2} dB', k, SN(x), SN(d, 8)));
          rows.push([v.kind === 'v' ? T('t.voltage-ratio.37b9cb', 'Voltage ratio', '電圧比') : T('t.power-ratio.e80859', 'Power ratio', '電力比'), SN(x)], ['dB', SN(d, 8)]);
          ans = TF('t.times-the-db.28790f', '{0} times the {1} = {2} dB', '{1}の {0} 倍 = {2} dB', SN(x), v.kind === 'v' ? T('t.voltage.cb8dbf', 'voltage', '電圧') : T('t.power.b573f2', 'power', '電力'), SN(d, 8));
        }
        const blocks = [table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows)];
        if (opt(v.g)) {
          const gs = String(v.g).replace(/−/g, '-').trim().split(/[\s;]+/).filter(Boolean).map((g) => realIn(g.replace(/^\+/, '').replace(/dB$/i, ''), TC('signal', 't.gain.96dd91', 'Gain', '利得')));
          if (dbm === null) { // ((2.3.1, T-17) after a ratio they were left out without a word)
            const sum = gs.reduce((a, g) => a + g, ratio); dbLim(sum, 'dB');
            steps.push(SN(ratio, 6) + ' ' + gs.map((g) => (g >= 0 ? '+ ' : '− ') + SN(Math.abs(g))).join(' ') + ' = ' + SN(sum, 6) + ' dB');
            ans += ' → ' + SN(sum, 6) + ' dB';
            return { ans, steps, blocks, answer: ans, table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows, title: 'dB' } };
          }
          let lvl = dbm; const crows = [[TC('signal', 't.start.952f37', 'Start', '入力'), '', SN(lvl, 6), wShow(1e-3 * 10 ** (lvl / 10))]];
          gs.forEach((g, i) => { lvl += g; dbLim(lvl, TF('t.stage.bb94d0', 'Stage {0}', '{0} 段目', i + 1)); crows.push(lkRow('g' + i, [TF('t.stage.bb94d0', 'Stage {0}', '{0} 段目', i + 1), (g >= 0 ? '+' : '−') + SN(Math.abs(g)) + ' dB', SN(lvl, 6), wShow(1e-3 * 10 ** (lvl / 10))])); });
          steps.push(SN(dbm, 6) + ' ' + gs.map((g) => (g >= 0 ? '+ ' : '− ') + SN(Math.abs(g))).join(' ') + ' = ' + SN(lvl, 6) + ' dBm');
          ans += ' → ' + SN(lvl, 6) + ' dBm';
          // the level after each stage as a chart
          blocks.unshift(lineChart([{ pts: [[0, dbm]].concat(gs.map((g, i) => [i + 1, dbm + gs.slice(0, i + 1).reduce((a, b) => a + b, 0)])), marks: true, c: 'c2', label: 'dBm' }], { aria: T('t.level-after-each-stage.3fe926', 'Level after each stage', '段ごとのレベル'), xl: T('t.stage.ac5d84', 'stage', '段'), pl: 44 }));
          blocks.push(table([T('t.stage.ca6d0e', 'Stage', '段'), TC('signal', 't.gain.96dd91', 'Gain', '利得'), 'dBm', 'W'], crows));
        }
        return { ans, steps, blocks, answer: ans, table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows, title: 'dB' } };
      } },
    { k: 'baud', label: T('t.baud-rate-error.8d4a7e', 'Baud rate error', 'ボーレート誤差'),
      fields: [['f', T('t.clock.04f6b3', 'Clock', 'クロック'), '16 MHz', { keys: 'amount', units: 'MHz kHz Hz' }], ['b', T('t.baud-rate.5a803a', 'Baud rate', 'ボーレート'), '115200', { keys: 'dec' }], ['os', T('t.oversampling.75358a', 'Oversampling', 'オーバーサンプリング'), '16', { pick: [['16', '16'], ['8', '8']] }],
        ['fr', T('t.divisor.67764d', 'Divisor', '分周比'), 'int', { pick: [['int', T('t.whole-number.048983', 'whole number', '整数')], ['frac', T('t.with-1-16-steps.c897ae', 'with 1/16 steps', '1/16 刻み')]] }]],
      ex: [[T('t.16-mhz-115200.c20008', '16 MHz, 115200', '16 MHz・115200'), { f: '16 MHz', b: '115200', os: '16', fr: 'int' }], [T('t.doubled-speed-8.5a0523', 'Doubled speed (×8)', '倍速（×8）'), { f: '16 MHz', b: '115200', os: '8', fr: 'int' }], [T('t.72-mhz-fractional.129857', '72 MHz, fractional', '72 MHz・小数'), { f: '72 MHz', b: '921600', os: '16', fr: 'frac' }], [T('t.a-baud-rate-crystal.7a55bd', 'A baud-rate crystal', 'ボーレート用水晶'), { f: '18.432 MHz', b: '115200', os: '16', fr: 'int' }]],
      hint: T('t.the-uart-divides-the-clock.dd7254', 'The UART divides the clock: baud = clock ÷ (oversampling × divisor). The divisor is rounded (to a whole number, or to 1/16 on parts with a fractional divisor), so the real baud rate differs. Both ends together may be off by about 2–4% at most (the receiver samples the middle of each of 10 bits); under ±2% on each side is usually safe, under ±1% is good. Crystals like 18.432 MHz divide exactly.', 'UART はクロックを分周します：ボーレート = クロック ÷ (オーバーサンプリング × 分周比)。分周比は丸められる（整数、または小数の分周比を持つ部品では 1/16 刻み）ので、実際のボーレートはずれます。両端合わせたずれの許容はおよそ 2〜4%（受信側は 10 ビットそれぞれの真ん中を読む）。片側 ±2% 以内ならたいてい大丈夫、±1% 以内ならよい。18.432 MHz のような水晶はちょうど割り切れます。'),
      input: (v) => v.f + ', ' + v.b,
      compute: async (v) => {
        if (!opt(v.f) || !opt(v.b)) return null;
        const f = freqIn(v.f, T('t.clock.04f6b3', 'Clock', 'クロック')), os = Number(v.os) || 16;
        // ((2.0.0, the review of 12-07 14:38, 5) a clock and a baud rate of 0 gave "−NaN %")
        if (!(f > 0)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', T('t.clock.04f6b3', 'Clock', 'クロック'));
        const calc = (b) => { const d = f / (os * b); let dd = v.fr === 'frac' ? Math.round(d * 16) / 16 : Math.round(d); if (dd < (v.fr === 'frac' ? 1 / 16 : 1)) dd = v.fr === 'frac' ? 1 / 16 : 1; const act = f / (os * dd); return { d, dd, act, err: (act - b) / b * 100 }; };
        const b = realIn(v.b, T('t.baud-rate.5a803a', 'Baud rate', 'ボーレート'), { min: 1 }), r = calc(b);
        const grade = (e) => (Math.abs(e) <= 1 ? '✓' : Math.abs(e) <= 2 ? '△' : '✗');
        const std = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200, 230400, 460800, 921600];
        if (!std.includes(b)) std.push(b), std.sort((x, y) => x - y);
        const head = [T('t.baud-rate.5a803a', 'Baud rate', 'ボーレート'), T('t.divisor.67764d', 'Divisor', '分周比'), T('t.real.8e16e5', 'Real', '実際'), T('t.error.7f2f6a', 'Error', '誤差'), ''];
        const rows = std.map((s) => { const c = calc(s); return lkRow('b' + s, [G(s), v.fr === 'frac' ? SN(c.dd, 10) : String(c.dd), SN(c.act, 7), pcS(c.err, 3), grade(c.err)], s === b ? 'on' : Math.abs(c.err) > 2 ? 'it-bad-r' : ''); });
        const steps = [TF('t.x.0a3b3f', '{0} ÷ ({1} × {2}) = {3}', '{0} ÷ ({1} × {2}) = {3}', fShow(f), os, G(b), SN(r.d, 8)), TF('t.divisor-baud.3efc78', 'Divisor {0} → {1} ÷ ({2} × {0}) = {3} baud', '分周比 {0} → {1} ÷ ({2} × {0}) = {3}', v.fr === 'frac' ? SN(r.dd, 10) : r.dd, fShow(f), os, SN(r.act, 8)), TF('t.error.deda4a', 'Error ({0} − {1}) ÷ {1} = {2}', '誤差 ({0} − {1}) ÷ {1} = {2}', SN(r.act, 8), G(b), pcS(r.err, 4))];
        const bars = std.map((s, i) => { const c = calc(s); return { x: i, y: Math.max(-6, Math.min(6, c.err)), w: (DW - 60) / std.length * 0.6, lk: 'b' + s, c: Math.abs(c.err) > 2 ? 'it-pr-over' : s === b ? 'sel' : '', title: G(s) + ': ' + SN(c.err, 3) + A.PCT }; });
        const chart = lineChart([{ pts: [[-0.5, 0], [std.length - 0.5, 0]], noline: true }], { bars, xends: false, hlines: [{ y: 2 }, { y: -2 }], y0: -6, y1: 6, x0: -0.5, x1: std.length - 0.5, aria: T('t.error-of-each-baud-rate.e7c423', 'Error of each baud rate', 'ボーレートごとの誤差'), xl: T('t.1200-921600-baud-2.7ff1ba', '1200 … 921600 baud · ±2%', '1200 … 921600 · ±2%') });
        const ans = TF('t.error.b12e0c', 'Error {0}', '誤差 {0}', pcS(r.err, 4)) + ' ' + grade(r.err);
        return { ans: el('span', { 'data-lk': 'b' + b, tabindex: '0', text: ans }), sub: TF('t.real-baud-divisor.0d7a23', '(real {0} baud, divisor {1})', '（実際 {0}、分周比 {1}）', SN(r.act, 7), v.fr === 'frac' ? SN(r.dd, 10) : r.dd), steps,
          note: T('t.within-1-within-2-more.9fa2ae', '✓ within ±1% · △ within ±2% · ✗ more', '✓ ±1% 以内・△ ±2% 以内・✗ それより大きい'), blocks: [chart, table(head, rows)], answer: G(b) + ' @ ' + fShow(f) + ': ' + ans, table: { head, rows: rows.map((x) => x.cells), title: T('t.baud-rate-error.8d4a7e', 'Baud rate error', 'ボーレート誤差') } };
      } },
    { k: 'timer', label: T('t.timer-prescaler.6a13a2', 'Timer prescaler', 'タイマーの分周'),
      fields: [['f', T('t.clock.04f6b3', 'Clock', 'クロック'), '16 MHz', { keys: 'amount', units: 'MHz kHz Hz' }], ['want', T('t.wanted-frequency-or-period.74d9a8', 'Wanted frequency or period', '欲しい周波数か周期'), '1 kHz', { keys: 'amount', units: 'kHz Hz ms µs s' }], ['bits', TC('timer', 't.counter.f40180', 'Counter', 'カウンター'), '8', { pick: [['8', T('t.8-bits.6c0b76', '8 bits', '8 ビット')], ['16', T('t.16-bits.66977e', '16 bits', '16 ビット')], ['32', T('t.32-bits.9c2d25', '32 bits', '32 ビット')]] }],
        ['pre', T('t.prescalers-empty-any-from-1.826fd5', 'Prescalers (empty: any from 1 to 65536)', 'プリスケーラー（空なら 1〜65536 のどれでも）'), '1 8 64 256 1024', { keys: 'list' }]],
      ex: [[T('t.1-khz-on-an-8-bit-timer.f5664a', '1 kHz on an 8-bit timer', '8 ビットで 1 kHz'), { f: '16 MHz', want: '1 kHz', bits: '8', pre: '1 8 64 256 1024' }], [T('t.1-s-tick-16-bits.b80e87', '1 s tick, 16 bits', '16 ビットで 1 秒'), { f: '16 MHz', want: '1 s', bits: '16', pre: '1 8 64 256 1024' }], [T('t.any-prescaler.a6786a', 'Any prescaler', '任意のプリスケーラー'), { f: '72 MHz', want: '50 Hz', bits: '16', pre: '' }]],
      hint: T('t.the-timer-counts-clock.9e1ac2', 'The timer counts clock ÷ prescaler; after N counts it overflows (or matches the compare value): f = clock ÷ (prescaler × N), with N from 1 to 2^bits. Each prescaler gives the N nearest to the wanted value; the best one has the smallest error, then the largest N (the finest PWM steps). Registers usually hold N − 1 (and on some parts the prescaler − 1).', 'タイマーはクロック ÷ プリスケーラーで数え、N 回でオーバーフロー（または比較値に一致）します：f = クロック ÷ (プリスケーラー × N)、N は 1〜2^ビット数。プリスケーラーごとに欲しい値にいちばん近い N を求め、誤差が最小、その中で N が最大（PWM の刻みが細かい）ものを選びます。レジスタにはふつう N − 1（部品によってはプリスケーラー − 1 も）を書きます。'),
      input: (v) => v.f + ' → ' + v.want,
      compute: async (v) => {
        if (!opt(v.f) || !opt(v.want)) return null;
        const f = freqIn(v.f, T('t.clock.04f6b3', 'Clock', 'クロック'));
        const wt = String(v.want).trim();
        const want = /(s|ms|us|µs|ns)$/.test(wt) ? 1 / timeIn(wt, T('t.wanted-frequency-or-period.74d9a8', 'Wanted frequency or period', '欲しい周波数か周期')) : freqIn(wt, T('t.wanted-frequency-or-period.74d9a8', 'Wanted frequency or period', '欲しい周波数か周期'));
        const maxN = 2 ** (Number(v.bits) || 8);
        let pres;
        if (opt(v.pre)) pres = nums(v.pre, T('t.prescalers.ad945c', 'Prescalers', 'プリスケーラー'), 64).map((x) => Math.round(x)).filter((x) => x >= 1);
        else { const pmin = Math.max(1, Math.ceil(f / (want * maxN))); pres = Array.from(new Set([pmin, pmin + 1, Math.max(1, pmin - 1), Math.round(f / want / maxN * 2), 1, 2, 4, 8, 16, 64, 256, 1024].filter((p) => p >= 1 && p <= 65536))).sort((a, b) => a - b); }
        const cands = pres.map((p) => { const N = Math.round(f / (p * want)); const ok = N >= 1 && N <= maxN; const act = ok ? f / (p * N) : REAL.NONE; return { p, N, ok, act, err: ok ? (act - want) / want * 100 : REAL.NONE }; });
        // with any prescaler: the exact search of p for the smallest error (p up to 65536)
        if (!opt(v.pre)) { let best = null; for (let p = 1; p <= 65536; p++) { const N = Math.round(f / (p * want)); if (N < 1) break; if (N > maxN) continue; const e = Math.abs(f / (p * N) - want); if (!best || e < best.e - 1e-12 || (Math.abs(e - best.e) <= 1e-12 && N > best.N)) best = { p, N, e }; if (e === 0) break; } if (best && !cands.some((c) => c.p === best.p)) { const act = f / (best.p * best.N); cands.push({ p: best.p, N: best.N, ok: true, act, err: (act - want) / want * 100 }); cands.sort((a, b) => a.p - b.p); } }
        const okc = cands.filter((c) => c.ok);
        if (!okc.length) throw SetErr('t.no-prescaler-reaches-it-with.ef92ff', 'No prescaler reaches it with a {0}-bit counter', '{0} ビットのカウンターでは、どのプリスケーラーでも届きません', v.bits);
        const best = okc.slice().sort((a, b) => Math.abs(a.err) - Math.abs(b.err) || b.N - a.N)[0];
        const head = [T('t.prescaler.a1a1a8', 'Prescaler', 'プリスケーラー'), 'N', T('t.register-n-1.c0266b', 'Register N − 1', 'レジスタ N − 1'), T('t.real.8e16e5', 'Real', '実際'), T('t.error.7f2f6a', 'Error', '誤差')];
        const rows = cands.map((c) => lkRow('p' + c.p, [String(c.p), c.ok ? G(c.N) : T('t.out-of-range.9136fc', 'out of range', '範囲外'), c.ok ? G(c.N - 1) : '—', c.ok ? fShow(c.act) : '—', c.ok ? pcS(c.err, 3) : '—'], c === best ? 'it-ok' : c.ok ? '' : 'it-bad-r'));
        const steps = [TF('t.clocks-a-period.b4eb50', '{0} ÷ {1} = {2} clocks per period', '{0} ÷ {1} = 1 周期あたり {2} クロック', fShow(f), fShow(want), SN(f / want, 10))].concat(okc.slice(0, 6).map((c) => TF('t.n.a07160', '÷ {0}: N = {1} → {2}', '÷ {0}：N = {1} → {2}', c.p, G(c.N), fShow(c.act))));
        const ans = TF('t.prescaler-n.90d54d', 'Prescaler {0}, N = {1}', 'プリスケーラー {0}、N = {1}', best.p, G(best.N));
        return { ans: el('span', { 'data-lk': 'p' + best.p, tabindex: '0', text: ans }), sub: TF('t.error-register.db200c', '({0}, error {1}; register {2})', '（{0}、誤差 {1}、レジスタ {2}）', fShow(best.act), pcS(best.err, 4), G(best.N - 1)), steps,
          note: TF('t.pwm-steps-bits.dd9911', 'PWM steps: {0} ({1} bits)', 'PWM の刻み：{0}（{1} ビット）', G(best.N), SN(Math.log2(best.N), 3)), blocks: [table(head, rows)], answer: ans + ' → ' + fShow(best.act), table: { head, rows: rows.map((x) => x.cells), title: T('t.timer-prescaler.6a13a2', 'Timer prescaler', 'タイマーの分周') } };
      } },
    { k: 'dft', label: T('t.dft-fft.894fef', 'DFT, FFT', 'DFT・FFT'),
      fields: [['x', T('t.samples-x-0-x-1.2d5e0b', 'Samples x[0], x[1], …', '標本 x[0], x[1], …'), '1 2.5 1 -0.5 1 2.5 1 -0.5', { keys: 'list' }], ['fs', T('t.sampling-frequency-optional.336bcd', 'Sampling frequency (optional)', '標本化周波数（なくてもよい）'), '8 kHz', { keys: 'amount', units: 'kHz Hz MHz' }]],
      ex: [[T('t.dc-and-one-sine.984302', 'DC and one sine', '直流と正弦波 1 つ'), { x: '1 2.5 1 -0.5 1 2.5 1 -0.5', fs: '8 kHz' }], [T('t.a-square-wave.4424e9', 'A square wave', '方形波'), { x: '1 1 1 1 -1 -1 -1 -1', fs: '' }], [T('t.an-impulse.f20849', 'An impulse', 'インパルス'), { x: '1 0 0 0 0 0 0 0', fs: '' }], [T('t.two-tones-16-points.4c9106', 'Two tones, 16 points', '2 つの音・16 点'), { x: '0 1.38 1.71 1.17 0.71 0.83 1.06 0.71 0 -0.71 -1.06 -0.83 -0.71 -1.17 -1.71 -1.38', fs: '1600 Hz' }]],
      hint: T('t.x-k-x-n-e-2-i-kn-n-how-much.af5156', 'X[k] = Σₙ x[n] e^(−2πi kn/N): how much of the frequency k × fs ÷ N is in the samples (|X[k]| the size, its angle the phase). For real samples X[N − k] mirrors X[k], so 0 … N/2 is drawn; the size of a sine of amplitude A is A·N/2 (DC: N times the mean). The FFT gets the same in N log₂N steps instead of N² when N is a power of 2; here both are worked out and compared. Up to 4096 samples.', 'X[k] = Σₙ x[n] e^(−2πi kn/N)：周波数 k × fs ÷ N の成分がどれだけ含まれるか（|X[k]| が大きさ、角度が位相）。実数の標本では X[N − k] は X[k] の鏡像なので 0 … N/2 を描きます。振幅 A の正弦波の大きさは A·N/2（直流は平均の N 倍）。FFT は N が 2 のべき乗のとき、N² 回の代わりに N log₂N 回で同じ結果を出します。ここでは両方で計算して比べます。標本は 4096 個まで。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const x = nums(v.x, TC('data', 't.samples.0fb594', 'Samples', '標本'), 4096);
        if (x.length < 2) return null;
        const N = x.length, fs = opt(v.fs) ? freqIn(v.fs, T('t.sampling-frequency.8763cb', 'Sampling frequency', '標本化周波数')) : null;
        const D = dft(x), pow2 = (N & (N - 1)) === 0;
        let diff = null;
        if (pow2) { const F = fft(x.slice(), new Array(N).fill(0)); diff = Math.max(...D.re.map((r, k) => Math.hypot(r - F.re[k], D.im[k] - F.im[k]))); }
        const half = Math.floor(N / 2);
        // (EM-3, 2.3.2: what is 0 but for the rounding is measured by the samples: with a limit of 10⁻⁹ samples of 10⁻¹⁰ were "All zero", and those of 10⁷ showed 7.7 × 10⁻⁸ where
        // it is 0, and a phase of −180° beside 180°)
        const tiny = 1e-14 * x.reduce((a, b) => a + Math.abs(b), 0), clean = (v2) => (Math.abs(v2) <= tiny ? 0 : v2);
        for (let k = 0; k < N; k++) { D.re[k] = clean(D.re[k]); D.im[k] = clean(D.im[k]); }
        const mag = D.re.map((r, k) => Math.hypot(r, D.im[k]));
        const e1 = x.reduce((a, b) => a + b * b, 0), e2 = mag.reduce((a, b) => a + b * b, 0) / N;
        const fk = (k) => (fs ? fShow(k * fs / N) : 'k = ' + k);
        const head = ['k', fs ? T('t.frequency.89836a', 'Frequency', '周波数') : '', 'Re', 'Im', '|X[k]|', T('t.phase.f6371a', 'Phase', '位相')].filter((h, i) => i !== 1 || fs);
        const rows = [];
        for (let k = 0; k <= half; k++) { const r = [String(k)].concat(fs ? [fShow(k * fs / N)] : [], [SN(D.re[k], 6), SN(D.im[k], 6), SN(mag[k], 6), !mag[k] ? '—' : SN(Math.atan2(D.im[k], D.re[k]) * 180 / Math.PI, 4) + '°']); rows.push(lkRow('k' + k, r, mag[k] > 1e-9 * Math.max(...mag) && mag[k] >= 0.1 * Math.max(...mag.slice(0, half + 1)) ? 'on' : '')); }
        const peaks = mag.slice(0, half + 1).map((m, k) => [k, m]).filter(([, m]) => m > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
        const steps = [TF('t.n-one-bin.1837f7', 'N = {0}; one bin = {1}', 'N = {0}、1 つの区間 = {1}', N, fs ? fShow(fs / N) : 'fs ÷ ' + N)];
        if (N <= 8) { const k = 1; steps.push('X[1] = ' + x.map((xn, n) => (n ? (xn < 0 ? ' − ' : ' + ') : xn < 0 ? '−' : '') + SN(Math.abs(xn), 4) + '·e^(−2πi·' + n + '/' + N + ')').join('') + ' = ' + SN(D.re[k], 6) + (D.im[k] < 0 ? ' − ' : ' + ') + SN(Math.abs(D.im[k]), 6) + 'i'); }
        steps.push(TF('t.dc-x-0-x-mean.b4b607', 'DC: X[0] = Σ x = {0} (mean {1})', '直流：X[0] = Σ x = {0}（平均 {1}）', SN(D.re[0], 8), SN(D.re[0] / N, 8)), TF('t.parseval-x-x-n.c46362', 'Parseval: Σ x² = {0}, Σ |X|² ÷ N = {1}', 'パーセバル：Σ x² = {0}、Σ |X|² ÷ N = {1}', SN(e1, 8), SN(e2, 8)));
        const notes = [diff !== null ? TF('t.fft-and-dft-agree-largest.9c1c0e', 'FFT and DFT agree (largest difference {0})', 'FFT と DFT が一致（最大の差 {0}）', diff < 1e-9 ? '< 10⁻⁹' : S0(diff, 3)) : T('t.n-is-not-a-power-of-2-the.955973', 'N is not a power of 2: the DFT only', 'N が 2 のべき乗でないので DFT だけ')];
        const bars = mag.slice(0, half + 1).map((m, k) => ({ x: k, y: m, w: Math.max(2, (DW - 60) / (half + 1) * 0.6), lk: 'k' + k, title: fk(k) + ': ' + SN(m, 5) }));
        const chart = lineChart([{ pts: [[0, 0], [half, 0]], noline: true }], { bars, xends: false, y0: 0, x0: -0.5, x1: half + 0.5, aria: T('t.spectrum.9620cf', 'Spectrum', 'スペクトル'), xl: fs ? '0 … ' + fShow(fs / 2) : 'k = 0 … ' + half });
        const ans = peaks.length ? TF('t.largest-at-x.052bd4', 'Largest at {0}: |X| = {1}', 'いちばん大きいのは {0}：|X| = {1}', fk(peaks[0][0]), SN(peaks[0][1], 6)) : T('t.all-zero.3e3a66', 'All zero', 'すべて 0');
        return { ans, sub: peaks.length > 1 ? '(' + peaks.slice(1).map(([k, m]) => fk(k) + ': ' + SN(m, 5)).join(LJ()) + ')' : '', note: notes.join(' · '), steps, blocks: [chart, table(head, rows.slice(0, 600))],
          answer: 'DFT N = ' + N + ': ' + peaks.map(([k, m]) => fk(k) + ' ' + SN(m, 5)).join(LJ()), table: { head, rows: rows.map((r) => r.cells), title: 'DFT' } };
      } },
    { k: 'filt', label: T('t.moving-average-iir.5c0f4d', 'Moving average, IIR', '移動平均・IIR'),
      fields: [['x', TC('data', 't.samples.0fb594', 'Samples', '標本'), '0 0 0 10 9 11 10 12 9 10 11 10 3 10', { keys: 'list' }], ['n', T('t.moving-average-samples.502c9f', 'Moving average: samples', '移動平均：標本数'), '4', { mode: 'numeric', keys: 'count' }], ['a', T('t.iir-0-to-1.7f4d82', 'IIR: α (0 to 1)', 'IIR：α（0〜1）'), '0.3', { keys: 'dec' }], ['fs', T('t.sampling-frequency-optional.336bcd', 'Sampling frequency (optional)', '標本化周波数（なくてもよい）'), '100 Hz', { keys: 'amount', units: 'Hz kHz' }]],
      ex: [[T('t.a-noisy-step.6f41fb', 'A noisy step', 'ノイズのあるステップ'), { x: '0 0 0 10 9 11 10 12 9 10 11 10 3 10', n: '4', a: '0.3', fs: '100 Hz' }], [T('t.a-spike.0a1f4f', 'A spike', 'スパイク'), { x: '5 5 5 5 50 5 5 5 5 5', n: '3', a: '0.2', fs: '' }], [T('t.slow.c4d195', 'Slow α', 'ゆっくりの α'), { x: '0 0 10 10 10 10 10 10 10 10 10 10 10 10 10 10', n: '8', a: '0.1', fs: '1 kHz' }]],
      hint: T('t.moving-average-y-n-the-mean.a10280', 'Moving average: y[n] = the mean of the last N samples (a delay of (N − 1)/2 samples; a spike becomes 1/N as high but N samples long). First-order IIR (exponential smoothing): y[n] = y[n−1] + α (x[n] − y[n−1]); after a step it reaches 63% in about 1/α samples (time constant τ = −Ts ÷ ln(1 − α)), and its cut-off is fc = fs · (−ln(1 − α)) ÷ 2π. It needs one memory and one multiplication.', '移動平均：y[n] = 直近 N 個の標本の平均（(N − 1)/2 標本の遅れ。スパイクは高さ 1/N で N 標本分の長さになる）。1 次 IIR（指数平滑）：y[n] = y[n−1] + α (x[n] − y[n−1])。ステップのあと約 1/α 標本で 63% に達し（時定数 τ = −Ts ÷ ln(1 − α)）、遮断周波数は fc = fs · (−ln(1 − α)) ÷ 2π。記憶 1 つと掛け算 1 回で済みます。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const x = nums(v.x, TC('data', 't.samples.0fb594', 'Samples', '標本'), 5000);
        if (x.length < 2) return null;
        const N = countIn(v.n || '4', T('t.moving-average-samples.502c9f', 'Moving average: samples', '移動平均：標本数'), { min: 1, max: 1000 });
        const a = realIn(v.a || '0.3', 'α', { min: 0, max: 1 });
        if (!(a > 0)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', 'α');
        const fs = opt(v.fs) ? freqIn(v.fs, T('t.sampling-frequency.8763cb', 'Sampling frequency', '標本化周波数')) : null;
        const ma = x.map((_, i) => { const lo = Math.max(0, i - N + 1); let s = 0; for (let j = lo; j <= i; j++) s += x[j]; return s / (i - lo + 1); });
        const ir = []; let y = x[0]; for (const xi of x) { y = y + a * (xi - y); ir.push(y); }
        const tauS = a < 1 ? -1 / Math.log(1 - a) : 0;
        const head = ['n', 'x', TF('t.ma.1cee14', 'MA({0})', 'MA({0})', N), 'IIR'];
        const rows = x.map((xi, i) => lkRow('n' + i, [String(i), SN(xi, 6), SN(ma[i], 6), SN(ir[i], 6)]));
        // the first sample where the input changes, as the example of each step
        let i0 = x.findIndex((t, i) => i > 0 && t !== x[i - 1]); if (i0 < 1) i0 = 1;
        const im = Math.min(x.length - 1, i0 + N - 1), lo = Math.max(0, im - N + 1);
        const steps = [TF('t.ma-y.67e985', 'MA: y[{0}] = ({1}) ÷ {2} = {3}', 'MA：y[{0}] = ({1}) ÷ {2} = {3}', im, x.slice(lo, im + 1).map((t) => SN(t, 4)).join(' + '), im - lo + 1, SN(ma[im], 6)),
          TF('t.iir-y.a2e808', 'IIR: y[{4}] = {0} + {1} × ({2} − {0}) = {3}', 'IIR：y[{4}] = {0} + {1} × ({2} − {0}) = {3}', SN(ir[i0 - 1], 6), SN(a), SN(x[i0], 6), SN(ir[i0], 6), i0), TF('t.1-ln-1-samples.c715a1', 'τ = −1 ÷ ln(1 − {0}) = {1} samples', 'τ = −1 ÷ ln(1 − {0}) = {1} 標本', SN(a), SN(tauS, 5))];
        const notes = [];
        // (EM-2, 2.3.2: with α = 1 the output is the input: no cut-off, where the tool said "no value" for everything)
        if (fs) notes.push(TF('t.iir-cut-off-fc-ma-first-zero.2fca8e', 'IIR: τ = {0}, cut-off fc = {1}; MA: first zero at {2}', 'IIR：τ = {0}、遮断周波数 fc = {1}、MA：最初の零点 {2}', tShow(tauS / fs), a < 1 ? fShow(fs * -Math.log(1 - a) / (2 * Math.PI)) : '—', fShow(fs / N)));
        const pts = (arr) => arr.map((yy, i) => [i, yy]);
        const chart = lineChart([{ pts: pts(x), marks: true, c: 'c0', label: 'x', lk: 'n', r: 2.6, noline: false, dash: true }, { pts: pts(ma), c: 'c4', label: TF('t.ma.1cee14', 'MA({0})', 'MA({0})', N) }, { pts: pts(ir), c: 'c6', label: 'IIR α = ' + SN(a) }], { aria: T('t.input-and-outputs.f754da', 'Input and outputs', '入力と出力'), xl: 'n' });
        return { ans: TF('t.last-ma-iir.e06f42', 'Last: MA {0}, IIR {1}', '最後：MA {0}、IIR {1}', SN(ma[ma.length - 1], 6), SN(ir[ir.length - 1], 6)), sub: TF('t.samples.e9050a', '(τ ≈ {0} samples)', '（τ ≈ {0} 標本）', SN(tauS, 4)), note: notes.join(' · '), steps, blocks: [chart, table(head, rows.slice(0, 500))],
          answer: 'MA(' + N + ') ' + ma.map((t) => SN(t, 4)).join(' ') + '; IIR ' + ir.map((t) => SN(t, 4)).join(' '), table: { head, rows: rows.map((r) => r.cells), title: T('t.moving-average-iir.5c0f4d', 'Moving average, IIR', '移動平均・IIR') } };
      } },
    { k: 'samp', label: T('t.sampling-aliasing.126cc9', 'Sampling, aliasing', '標本化・エイリアス'),
      fields: [['f', T('t.signal-frequency.5b9afc', 'Signal frequency', '信号の周波数'), '7 kHz', { keys: 'amount', units: 'kHz Hz MHz' }], ['fs', T('t.sampling-frequency.8763cb', 'Sampling frequency', '標本化周波数'), '8 kHz', { keys: 'amount', units: 'kHz Hz MHz' }]],
      ex: [[T('t.7-khz-at-8-khz.90c643', '7 kHz at 8 kHz', '8 kHz で 7 kHz'), { f: '7 kHz', fs: '8 kHz' }], [T('t.fast-enough.353544', 'Fast enough', '十分速い'), { f: '1 kHz', fs: '8 kHz' }], [T('t.wagon-wheel-23-hz-at-24-fps.519a91', 'Wagon wheel: 23 Hz at 24 fps', '車輪：24 fps で 23 Hz'), { f: '23 Hz', fs: '24 Hz' }], [T('t.cd-audio.2d3f80', 'CD audio', 'CD の音'), { f: '20 kHz', fs: '44.1 kHz' }]],
      hint: T('t.sampling-at-fs-can-only-show.6ca01e', 'Sampling at fs can only show frequencies up to the Nyquist frequency fs/2; a higher frequency f looks like its alias |f − k·fs| (k the nearest whole number to f ÷ fs). So sample faster than twice the highest frequency, and filter out what is above fs/2 before the A/D (an anti-aliasing filter).', 'fs で標本化すると、ナイキスト周波数 fs/2 までしか表せません。それより高い周波数 f は、エイリアス |f − k·fs|（k は f ÷ fs にいちばん近い整数）に見えます。だから最高周波数の 2 倍より速く標本化し、A/D の前で fs/2 より上を取り除きます（アンチエイリアシングフィルター）。'),
      input: (v) => v.f + ' @ ' + v.fs,
      compute: async (v) => {
        if (!opt(v.f) || !opt(v.fs)) return null;
        const f = freqIn(v.f, T('t.signal-frequency.5b9afc', 'Signal frequency', '信号の周波数')), fs = freqIn(v.fs, T('t.sampling-frequency.8763cb', 'Sampling frequency', '標本化周波数'));
        if (!(fs > 0)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', T('t.sampling-frequency.8763cb', 'Sampling frequency', '標本化周波数'));
        const k = Math.round(f / fs), fa = Math.abs(f - k * fs), ok = f < fs / 2;
        const steps = [TF('t.nyquist-2.09e99e', 'Nyquist: {0} ÷ 2 = {1}', 'ナイキスト周波数：{0} ÷ 2 = {1}', fShow(fs), fShow(fs / 2)), TF('t.k-round.4a9ba4', 'k = round({0} ÷ {1}) = {2}; |{0} − {2} × {1}| = {3}', 'k = round({0} ÷ {1}) = {2}、|{0} − {2} × {1}| = {3}', fShow(f), fShow(fs), k, fShow(fa))];
        // the drawing: the signal, the samples, and the alias through the same samples
        const nS = 12, T1 = nS / fs, W = DW, Hh = 170, PL = 8, PR = W - 8, mid = 72, amp = 46;
        const X = (t) => PL + t / T1 * (PR - PL), Yv = (y) => mid - y * amp;
        const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.signal-samples-and-alias.1beecd', 'Signal, samples and alias', '信号・標本・エイリアス') });
        s.append(svg('line', { x1: PL, x2: PR, y1: mid, y2: mid, class: 'it-ch-h' }));
        const curve = (fr, cls, sign) => { const pts = []; const M = Math.min(2000, Math.max(200, Math.ceil(fr * T1 * 24))); for (let i = 0; i <= M; i++) { const t = T1 * i / M; pts.push(X(t).toFixed(1) + ' ' + Yv(sign * Math.sin(2 * Math.PI * fr * t)).toFixed(1)); } return svg('path', { d: 'M' + pts.join(' L'), class: cls }); }; // num-ok: draw
        s.append(curve(f, 'it-ch-l c2', 1));
        if (!ok && fa > 0) { const sgn = Math.sin(2 * Math.PI * f / fs) * Math.sin(2 * Math.PI * fa / fs) >= 0 ? 1 : -1; s.append(curve(fa, 'it-ch-l c6 it-mgd-plan', sgn)); }
        for (let n = 0; n <= nS; n++) { const t = n / fs; s.append(svg('line', { x1: X(t), x2: X(t), y1: mid, y2: Yv(Math.sin(2 * Math.PI * f * t)), class: 'it-td-edge' }), svg('circle', { cx: X(t), cy: Yv(Math.sin(2 * Math.PI * f * t)), r: 3.4, class: 'it-ch-d c6' })); }
        let lx = PL, ly = 138;
        for (const [c, t, dash] of [['c2', TF('t.signal.8ff459', 'signal {0}', '信号 {0}', fShow(f))], ['c6', T('t.samples.433cdf', 'samples', '標本'), false]].concat(!ok && fa > 0 ? [['c6', TF('t.alias.652a70', 'alias {0}', 'エイリアス {0}', fShow(fa)), true]] : [])) { const w = 20 + txtW(t, 10) + 10; if (lx + w > W - 4 && lx > PL) { lx = PL; ly += 14; } s.append(svg('line', { x1: lx, x2: lx + 14, y1: ly - 4, y2: ly - 4, class: 'it-ch-l ' + c + (dash ? ' it-mgd-plan' : '') }), svg('text', { x: lx + 18, y: ly, class: 'it-ch-t' }, t)); lx += w; }
        s.append(svg('text', { x: PL, y: 14, class: 'it-ch-t' }, TF('t.samples.9ccb9f', '{0} samples = {1}', '標本 {0} 個 = {1}', nS, tShow(T1))));
        const ans = ok ? TF('t.is-below-the-nyquist.eaf439', '{0} is below the Nyquist frequency {1}: kept', '{0} はナイキスト周波数 {1} より低い：そのまま表せる', fShow(f), fShow(fs / 2)) : TF('t.looks-like-alias.5388bf', '{0} looks like {1} (alias)', '{0} は {1} に見える（エイリアス）', fShow(f), fShow(fa));
        return { ans, sub: TF('t.sample-at-more-than.84dc1e', '(sample at more than {0})', '（{0} より速く標本化）', fShow(2 * f)), steps, blocks: [el('div', { class: 'it-tw' }, s)], answer: fShow(f) + ' @ ' + fShow(fs) + ' → ' + fShow(ok ? f : fa) };
      } },
    { k: 'pid', label: T('t.pid-response.defb42', 'PID response', 'PID の応答'),
      fields: [['K', T('t.plant-gain-k.4b39e9', 'Plant gain K', 'プラントのゲイン K'), '2', { keys: 'dec' }], ['tau', T('t.plant-time-constant.6e5411', 'Plant time constant τ', 'プラントの時定数 τ'), '5 s', { keys: 'amount', units: 's ms min' }], ['L', T('t.dead-time-l.49a08a', 'Dead time L', 'むだ時間 L'), '1 s', { keys: 'amount', units: 's ms min' }],
        ['kp', 'Kp', '1.2', { keys: 'dec' }], ['ki', 'Ki', '0.25', { keys: 'dec' }], ['kd', 'Kd', '0.5', { keys: 'dec' }], ['sp', T('t.set-point-step.a1cbac', 'Set point (step)', '目標値（ステップ）'), '1', { keys: 'dec' }], ['lim', T('t.output-limits-optional.b8f618', 'Output limits (optional)', '出力の上下限（なくてもよい）'), '0..2', { keys: 'range' }]],
      ex: [[T('t.pid.dde57e', 'PID', 'PID'), { K: '2', tau: '5 s', L: '1 s', kp: '1.2', ki: '0.25', kd: '0.5', sp: '1', lim: '0..2' }], [T('t.p-only-an-offset.a6084d', 'P only: an offset', 'P だけ：定常偏差'), { K: '2', tau: '5 s', L: '1 s', kp: '1.2', ki: '0', kd: '0', sp: '1', lim: '' }], [T('t.too-much-gain.b8f39f', 'Too much gain', 'ゲインが大きすぎ'), { K: '2', tau: '5 s', L: '1 s', kp: '3', ki: '0.8', kd: '0', sp: '1', lim: '' }]],
      hint: T('t.the-plant-dy-dt-k-u-t-l-y.8c39a8', 'The plant: τ·dy/dt = K·u(t − L) − y (first order with a dead time). The controller: u = Kp·e + Ki·∫e dt + Kd·de/dt, e = set point − y. P alone leaves an offset (steady-state error) of 1/(1 + Kp·K); the I term removes it but can overshoot; D damps. When the output is at its limit the integral stops (anti-windup). Simulated in small steps (Euler).', 'プラント：τ·dy/dt = K·u(t − L) − y（むだ時間つきの 1 次遅れ）。制御：u = Kp·e + Ki·∫e dt + Kd·de/dt、e = 目標値 − y。P だけでは定常偏差 1/(1 + Kp·K) が残り、I はそれを消しますが行き過ぎることがあり、D はおさえます。出力が上下限にある間は積分を止めます（アンチワインドアップ）。小さな刻みで計算します（オイラー法）。'),
      input: (v) => 'Kp ' + v.kp + ', Ki ' + v.ki + ', Kd ' + v.kd,
      compute: async (v) => {
        if (![v.K, v.tau, v.kp].every(opt)) return null;
        const K = realIn(v.K, 'K'), tau = timeIn(v.tau, 'τ'), L = opt(v.L) ? timeIn(v.L, 'L') : 0;
        if (!(tau > 0)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', 'τ');
        const Kp = realIn(v.kp, 'Kp'), Ki = opt(v.ki) ? realIn(v.ki, 'Ki') : 0, Kd = opt(v.kd) ? realIn(v.kd, 'Kd') : 0, sp = opt(v.sp) ? realIn(v.sp, T('t.set-point.6ca880', 'Set point', '目標値')) : 1;
        let umin = -Infinity, umax = Infinity;
        if (opt(v.lim)) { const m = /^\s*([−-]?[\d.,]+)\s*(?:\.\.|〜|～)\s*([−-]?[\d.,]+)\s*$/.exec(v.lim); if (!m) throw SetErr('t.limits-low-high-0-100.0f0406', 'Limits: low..high (0..100)', '上下限：下..上（0..100）'); umin = realIn(m[1].replace('−', '-'), T('t.output-limits.dc631d', 'Output limits', '出力の上下限')); umax = realIn(m[2].replace('−', '-'), T('t.output-limits.dc631d', 'Output limits', '出力の上下限')); }
        const tEnd = Math.max(10 * tau, 20 * L, 1e-6), dt = tEnd / 10000;
        const out = pidSim({ K, tau, L, Kp, Ki, Kd, sp, dt, tEnd, umin, umax });
        const info = stepInfo(out, sp);
        const tail = out.slice(-Math.floor(out.length / 10)).map((p) => p[1]), diverge = !Number.isFinite(info.yEnd) || Math.abs(info.yEnd) > 1e6 || Math.max(...tail) - Math.min(...tail) > 0.05 * Math.max(Math.abs(sp), Math.abs(info.yEnd));
        const thin = (arr, k) => arr.filter((_, i) => i % k === 0 || i === arr.length - 1);
        const kk = Math.max(1, Math.floor(out.length / 400));
        const yPts = thin(out, kk).map((p) => [p[0], Math.max(-5 * Math.abs(sp), Math.min(5 * Math.abs(sp), p[1]))]), uPts = thin(out, kk).map((p) => [p[0], Math.max(-5 * Math.abs(sp), Math.min(5 * Math.abs(sp), p[2]))]);
        const pOnly = Ki === 0 && Kd === 0 ? null : pidSim({ K, tau, L, Kp, Ki: 0, Kd: 0, sp, dt, tEnd, umin, umax });
        const series = [{ pts: yPts, c: 'c2', label: T('t.output-y.5e163d', 'output y', '出力 y') }, { pts: uPts, c: 'c4', label: T('t.control-u.5b872d', 'control u', '操作量 u'), dash: true }];
        if (pOnly) series.push({ pts: thin(pOnly, kk).map((p) => [p[0], p[1]]), c: 'c0', label: T('t.p-only.2d53bf', 'P only', 'P だけ'), dash: true });
        const chart = lineChart(series, { hlines: [{ y: sp }], aria: T('t.step-response.789485', 'Step response', 'ステップ応答'), xl: 't [s]', pl: 40 });
        const rows = [[T('t.overshoot.3754f7', 'Overshoot', '行き過ぎ量'), diverge ? '—' : SN(info.over * 100, 4) + A.PCT], [T('t.rise-time-10-90.f667fc', 'Rise time (10 → 90%)', '立ち上がり時間（10 → 90%）'), info.rise === null || diverge ? '—' : tShow(info.rise, 4)], [T('t.settling-time-2.058ad4', 'Settling time (±2%)', '整定時間（±2%）'), info.settle === null || diverge ? '—' : tShow(info.settle, 4)],
          [T('t.steady-state-error.3789c9', 'Steady-state error', '定常偏差'), diverge ? '—' : SN(info.err, 4)], [T('t.peak.c83dbb', 'Peak', 'ピーク'), SN(info.peak, 4) + ' @ ' + tShow(info.tPeak, 4)]];
        const steps = [TF('t.simulated-in-steps-of.dbb9b7', 'Simulated {0} in steps of {1}', '{0} を {1} 刻みで計算', tShow(tEnd), tShow(out[1][0], 3)), TF('t.p-only-would-leave-1-1-kp-k.3b73fd', 'P only would leave 1 ÷ (1 + Kp·K) = {0} of the step', 'P だけならステップの 1 ÷ (1 + Kp·K) = {0} が残る', SN(1 / (1 + Kp * K), 5))];
        const ans = diverge ? T('t.unstable-it-does-not-settle.8fcac8', 'Unstable: it does not settle', '不安定：整定しません') : TF('t.overshoot-settles-in.882cd0', 'Overshoot {0}, settles in {1}', '行き過ぎ {0}、整定 {1}', SN(info.over * 100, 3) + A.PCT, info.settle === null ? '—' : tShow(info.settle, 4));
        return { ans, sub: diverge ? '' : TF('t.steady-state-error.a3e043', '(steady-state error {0})', '（定常偏差 {0}）', SN(info.err, 3)), steps, blocks: [chart, table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows)], answer: 'PID Kp ' + Kp + ' Ki ' + Ki + ' Kd ' + Kd + ': ' + ans, table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows, title: T('t.pid-response.defb42', 'PID response', 'PID の応答') } };
      } }
  ];
  Q.add('emb', (arg) => H.modeTool('emb', T('t.embedded-control-and-signals.2b40fd', 'Embedded, control and signals', '組込み・制御・信号'), MODES(), arg));
})();
