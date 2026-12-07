'use strict';
/* QCalc 2.0.0 (group 3, item 25) — embedded systems, control and signals: Q-format fixed point, overflow of int8 … uint64, the LSB of
 * A/D and D/A converters, dB and dBm (with a chain of gains), the error of a UART baud rate, timer prescalers and periods, the DFT / FFT
 * (with the spectrum), moving average and first-order IIR filters, sampling and aliasing (drawn), and the response of a PID loop on a
 * first-order plant. Whole numbers in BigInt; checked by the engine where it matters. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, svg, block, table, SetErr, eng, show, showN, numIn } = H;
  Q._.emb = Q._.emb || {};
  const S = (x, d) => showN(x, d || 6);
  const S0 = (x, d) => S(x, d).replace(/^≈ /, '');
  const SN = (x, d) => (Number.isFinite(x) ? S0(Number(x.toPrecision(12)), d || 6) : String(x));
  // a signed percentage: +2.12 %, −3.55 %, and 0 % without a sign
  const pcS = (e, d) => (Math.abs(e) < 5e-10 ? '0' : (e > 0 ? '+' : '−') + SN(Math.abs(e), d)) + ' %';
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const G = (n) => A.groupText(String(n)).replace(/-/g, '−');
  const DW = 320, txtW = (t, fs) => H.txtW(t, fs);
  const lkRow = (k, cells, cls) => ({ cells, attrs: { 'data-lk': k, tabindex: '0' }, cls: cls || '' });
  const num = (t, what, o) => Number(numIn(t, what, o));
  const nums = (t, what, max) => H.numList(t, what, max || 4096).map(Number);
  // a frequency or a time with its unit: 16 MHz, 72 MHz, 9600, 1 ms, 250 µs
  const FU = { hz: 1, khz: 1e3, mhz: 1e6, ghz: 1e9 }, TU = { s: 1, ms: 1e-3, us: 1e-6, 'µs': 1e-6, ns: 1e-9, min: 60 };
  function freqIn(t, what) {
    const m = /^([\d.,]+)\s*([kKmMgG]?[hH][zZ])?$/.exec(String(t || '').trim());
    if (!m) throw SetErr('{0}: a frequency (16 MHz, 1 kHz, 9600)', '{0}：周波数です（16 MHz、1 kHz、9600）', what);
    return num(m[1], what) * (m[2] ? FU[m[2].toLowerCase()] : 1);
  }
  function timeIn(t, what) {
    const m = /^([\d.,]+)\s*(s|ms|us|µs|ns|min)?$/.exec(String(t || '').trim());
    if (!m) throw SetErr('{0}: a time (1 ms, 250 µs, 0.5 s)', '{0}：時間です（1 ms、250 µs、0.5 s）', what);
    return num(m[1], what) * (m[2] ? TU[m[2]] : 1);
  }
  // a frequency shown in a fitting unit
  const fShow = (f) => { const a = Math.abs(f); return a >= 1e9 ? SN(f / 1e9) + ' GHz' : a >= 1e6 ? SN(f / 1e6) + ' MHz' : a >= 1e3 ? SN(f / 1e3) + ' kHz' : SN(f) + ' Hz'; };
  const tShow = (s) => { const a = Math.abs(s); return a >= 1 ? SN(s) + ' s' : a >= 1e-3 ? SN(s * 1e3) + ' ms' : a >= 1e-6 ? SN(s * 1e6) + ' µs' : SN(s * 1e9) + ' ns'; };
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
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart it-mgd', role: 'img', 'aria-label': o.aria || T('Chart', 'グラフ') });
    s.append(svg('line', { x1: PL, y1: Hh - PB, x2: PR, y2: Hh - PB, class: 'it-ch-ax' }), svg('line', { x1: PL, y1: PT - 4, x2: PL, y2: Hh - PB, class: 'it-ch-ax' }),
      svg('text', { x: PL - 3, y: Y(y1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, lab(y1)), svg('text', { x: PL - 3, y: Y(y0), 'text-anchor': 'end', class: 'it-ch-t' }, lab(y0)));
    // the ends of the x axis (not for bars by index: their −0.5 and N + 0.5 mean nothing)
    if (o.xends !== false) s.append(svg('text', { x: PL, y: Hh - 7, class: 'it-ch-t' }, lab(x0)), svg('text', { x: PR, y: Hh - 7, 'text-anchor': 'end', class: 'it-ch-t' }, lab(x1)));
    if (y0 < 0 && y1 > 0) s.append(svg('line', { x1: PL, x2: PR, y1: Y(0), y2: Y(0), class: 'it-ch-h' }));
    if (o.xl) s.append(svg('text', { x: (PL + PR) / 2, y: Hh - 7, 'text-anchor': 'middle', class: 'it-ch-t' }, o.xl));
    for (const h of o.hlines || []) s.append(svg('line', { x1: PL, x2: PR, y1: Y(h.y), y2: Y(h.y), class: 'it-ch-l ' + (h.c || 'c5') }));
    for (const b of o.bars || []) { const g = b.lk ? svg('g', { 'data-lk': b.lk, tabindex: '0' }, svg('title', {}, b.title || '')) : svg('g', {}); g.append(svg('rect', { x: X(b.x) - b.w / 2, y: Math.min(Y(b.y), Y(Math.max(0, y0))), width: b.w, height: Math.abs(Y(Math.max(0, y0)) - Y(b.y)), class: 'it-mgd-b1 ' + (b.c || '') })); s.append(g); }
    series.forEach((sr) => {
      if (sr.pts.length > 1 && !sr.noline) s.append(svg('path', { d: sr.pts.map((p, k) => (k ? (sr.step ? 'H' + X(p[0]).toFixed(1) + ' V' : 'L') : 'M') + (sr.step && k ? '' : X(p[0]).toFixed(1) + ' ') + Y(p[1]).toFixed(1)).join(' '), class: 'it-ch-l ' + (sr.c || 'c0') + (sr.dash ? ' it-mgd-plan' : '') }));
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
    if (!m) throw SetErr('{0}: a whole number (200, −128, 0x7F)', '{0}：整数です（200、−128、0x7F）', what);
    const v = BigInt(m[2]);
    return m[1] ? -v : v;
  }
  const wrap = (v, w, sg) => { const M = 1n << BigInt(w); let r = ((v % M) + M) % M; if (sg && r >= M / 2n) r -= M; return r; };
  const bits = (v, w) => { const M = 1n << BigInt(w); return (((v % M) + M) % M).toString(2).padStart(w, '0').replace(/(\d{4})(?=\d)/g, '$1 '); };
  const hexW = (v, w) => { const M = 1n << BigInt(w); return '0x' + (((v % M) + M) % M).toString(16).toUpperCase().padStart(w / 4, '0'); };
  const bs = (v) => A.groupText(v.toString()).replace('-', '−');

  // ------------------------------------------------------------ the DFT, and the FFT (radix 2) to check it
  function dft(x) { const N = x.length, re = [], im = []; for (let k = 0; k < N; k++) { let a = 0, b = 0; for (let n = 0; n < N; n++) { const t = -2 * Math.PI * k * n / N; a += x[n] * Math.cos(t); b += x[n] * Math.sin(t); } re.push(a); im.push(b); } return { re, im }; }
  function fft(re, im) {
    const N = re.length; if (N <= 1) return { re: re.slice(), im: im.slice() };
    const e = fft(re.filter((_, i) => i % 2 === 0), im.filter((_, i) => i % 2 === 0)), o = fft(re.filter((_, i) => i % 2), im.filter((_, i) => i % 2));
    const R = new Array(N), I = new Array(N);
    for (let k = 0; k < N / 2; k++) { const t = -2 * Math.PI * k / N, c = Math.cos(t), s = Math.sin(t), xr = c * o.re[k] - s * o.im[k], xi = c * o.im[k] + s * o.re[k]; R[k] = e.re[k] + xr; I[k] = e.im[k] + xi; R[k + N / 2] = e.re[k] - xr; I[k + N / 2] = e.im[k] - xi; }
    return { re: R, im: I };
  }
  const clean = (x) => (Math.abs(x) < 1e-9 ? 0 : x);

  // ------------------------------------------------------------ a PID loop on a first-order plant with dead time (Euler steps)
  function pidSim(p) {
    const { K, tau, L, Kp, Ki, Kd, sp, dt, tEnd, umin, umax } = p;
    const n = Math.min(20000, Math.ceil(tEnd / dt)), delay = Math.round(L / dt), uq = new Array(delay + 1).fill(0);
    let y = 0, I = 0, prevE = sp, out = [];
    for (let i = 0; i <= n; i++) {
      const t = i * dt, e = sp - y;
      const D = i ? (e - prevE) / dt : 0;
      let u = Kp * e + Ki * I + Kd * D;
      const sat = u > umax || u < umin;
      u = Math.max(umin, Math.min(umax, u));
      if (!sat) I += e * dt; // no integration while the output is at its limit (anti-windup)
      uq.push(u); const ud = uq.shift();
      out.push([t, y, u]);
      y += dt * (K * ud - y) / tau;
      prevE = e;
    }
    return out;
  }
  function stepInfo(out, sp) {
    // overshoot, rise and settling against the final value (the usual definitions); the error against the set point
    // ((2.0.0, the review of 12-07 16:28, 32) in the direction of the final value: a set point below 0 (or a response going down) was measured
    // by the largest value and "≥ 0.1 × the final value", giving 100 % and 0 s; the response is turned over (s = −1) for the measures)
    const ys = out.map((p) => p[1]), yEnd = ys[ys.length - 1], ref = yEnd || sp, s = ref < 0 ? -1 : 1;
    const zs = ys.map((y) => s * y), r = s * ref, mx = Math.max(...zs);
    const over = r ? Math.max(0, (mx - r) / r) : 0;
    let settle = null; for (let i = out.length - 1; i >= 0; i--) if (Math.abs(ys[i] - ref) > 0.02 * Math.abs(ref)) { settle = i + 1 < out.length ? out[i + 1][0] : null; break; } else if (i === 0) settle = 0;
    let rise = null; const i10 = zs.findIndex((y) => y >= 0.1 * r), i90 = zs.findIndex((y) => y >= 0.9 * r); if (i10 >= 0 && i90 >= 0) rise = out[i90][0] - out[i10][0];
    return { over, settle, rise, err: sp - yEnd, yEnd, peak: s * mx, tPeak: out[zs.indexOf(mx)][0] };
  }
  Object.assign(Q._.emb, { wrap, dft, fft, pidSim, stepInfo, freqIn, timeIn });

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'q', label: T('Q format (fixed point)', 'Q 形式（固定小数点）'),
      fields: [['x', T('Value (or the raw word: 0x6488)', '値（または生の値：0x6488）'), '3.14159', {}], ['f', T('Format (Q15, Q3.12, UQ8.8)', '形式（Q15、Q3.12、UQ8.8）'), 'Q3.12', {}], ['y', T('Multiply by (optional)', '掛ける値（なくてもよい）'), '-0.75', {}]],
      ex: [[T('π in Q3.12', 'π を Q3.12 で'), { x: '3.14159', f: 'Q3.12', y: '-0.75' }], [T('Q15 audio sample', 'Q15 の音声サンプル'), { x: '-0.333', f: 'Q15', y: '0.5' }], [T('Raw word to value', '生の値から'), { x: '0xE000', f: 'Q15', y: '' }], [T('Too large', '範囲外'), { x: '200', f: 'UQ4.4', y: '' }]],
      hint: T('Qm.n: m integer bits and n fraction bits, and a sign bit in front when signed (UQ: unsigned); Q15 is Q0.15 in 16 bits. The stored word is round(value × 2ⁿ); the value is word ÷ 2ⁿ, so the step is 2⁻ⁿ. A value out of range is held at the limit (saturation). A product of two Qm.n words has 2n fraction bits: shift right by n (with rounding) to get back to Qm.n.', 'Qm.n：整数部 m ビット、小数部 n ビット、符号付きなら前に符号ビット（UQ は符号なし）。Q15 は 16 ビットの Q0.15。格納する語は round(値 × 2ⁿ)、値は 語 ÷ 2ⁿ なので刻みは 2⁻ⁿ。範囲外の値は端の値にします（飽和）。Qm.n 同士の積は小数部が 2n ビットになるので、n ビット右へシフト（丸めつき）して Qm.n に戻します。'),
      input: (v) => v.x + ' ' + v.f,
      compute: async (v, ctx) => {
        if (!opt(v.x) || !opt(v.f)) return null;
        const fm = /^\s*(U?)Q(\d{1,2})(?:\.(\d{1,2}))?\s*$/i.exec(v.f);
        if (!fm) throw SetErr('The format: Q15, Q3.12 or UQ8.8', '形式は Q15、Q3.12、UQ8.8 のように');
        const sg = !fm[1], m = fm[3] === undefined ? 0 : Number(fm[2]), n = fm[3] === undefined ? Number(fm[2]) : Number(fm[3]), w = m + n + (sg ? 1 : 0);
        if (w < 2 || w > 64) throw SetErr('From 2 to 64 bits in all', '全体で 2〜64 ビットです');
        const lo = sg ? -(1n << BigInt(w - 1)) : 0n, hi = sg ? (1n << BigInt(w - 1)) - 1n : (1n << BigInt(w)) - 1n, sc = 2 ** n;
        const notes = [], steps = [];
        let raw, x = null;
        const sx = String(v.x).trim();
        if (/^(0x|0b)/i.test(sx)) { raw = wrap(BigInt(sx.replace(/_/g, '')), w, sg); steps.push(TF('The word {0} read as {1} bits {2}', '語 {0} を {1} ビットの{2}として読む', sx, w, sg ? T('two’s complement', '2 の補数') : T('unsigned', '符号なし'))); }
        else {
          x = num(sx, T('Value', '値'));
          const r = Math.round(x * sc);
          raw = BigInt(r);
          steps.push(TF('{0} × 2^{1} = {2} → round → {3}', '{0} × 2^{1} = {2} → 丸め → {3}', SN(x, 10), n, SN(x * sc, 12), bs(raw)));
          if (raw > hi || raw < lo) { notes.push(TF('Out of range: held at {0} (saturation)', '範囲外：{0} にしました（飽和）', bs(raw > hi ? hi : lo))); raw = raw > hi ? hi : lo; }
        }
        const val = Number(raw) / sc;
        const bitsS = bits(raw, w), clean_ = bitsS.replace(/ /g, '');
        const signP = sg ? clean_.slice(0, 1) : '', intP = clean_.slice(sg ? 1 : 0, (sg ? 1 : 0) + m), fracP = clean_.slice((sg ? 1 : 0) + m);
        steps.push(TF('{0} ÷ 2^{1} = {2}', '{0} ÷ 2^{1} = {2}', bs(raw), n, SN(val, 12)));
        const rows = [[T('Word', '語'), bs(raw) + ' = ' + hexW(raw, Math.ceil(w / 4) * 4)], [T('Bits', 'ビット'), (signP ? signP + ' | ' : '') + (intP || '·') + ' . ' + fracP], [T('Value', '値'), SN(val, 12)],
          [T('Step (2⁻ⁿ)', '刻み（2⁻ⁿ）'), SN(1 / sc, 8)], [T('Range', '範囲'), SN(Number(lo) / sc, 10) + ' … ' + SN(Number(hi) / sc, 10)]];
        if (x !== null) rows.push([T('Rounding error', '丸め誤差'), SN(val - x, 6)]);
        let ans = TF('{0} → {1} (word {2})', '{0} → {1}（語 {2}）', x === null ? sx : SN(x, 10), SN(val, 10), hexW(raw, Math.ceil(w / 4) * 4));
        if (opt(v.y)) {
          const y = num(v.y, T('Multiply by', '掛ける値')), ry = BigInt(Math.max(Number(lo), Math.min(Number(hi), Math.round(y * sc))));
          const prod = raw * ry, half = n ? 1n << BigInt(n - 1) : 0n, sh = n ? (prod + (prod >= 0n ? half : -half)) / (1n << BigInt(n)) : prod;
          let r2 = sh; const ovf = r2 > hi || r2 < lo; if (ovf) r2 = r2 > hi ? hi : lo;
          steps.push(TF('× {0}: words {1} × {2} = {3} (2n = {4} fraction bits)', '× {0}：語 {1} × {2} = {3}（小数部 2n = {4} ビット）', SN(y, 8), bs(raw), bs(ry), bs(prod), 2 * n), TF('Shift right by {0} with rounding: {1} → {2}', '丸めつきで {0} ビット右へ：{1} → {2}', n, bs(sh), SN(Number(r2) / sc, 10)));
          rows.push([TF('× {0}', '× {0}', SN(y, 8)), SN(Number(r2) / sc, 10) + ' (' + T('exact', '正確な値') + ' ' + SN(val * y, 10) + ')']);
          if (ovf) notes.push(T('The product is out of range: saturated', '積が範囲外：飽和させました'));
        }
        const box = el('div', { class: 'it-bits it-qbits' }, el('div', { class: 'it-bitrow' }, ...(signP ? [el('span', { class: 'it-q-s', text: signP })] : []), el('span', { class: 'it-q-i', text: intP }), el('span', { class: 'it-q-p', text: '.' }), el('span', { class: 'it-q-f', text: fracP })),
          el('div', { class: 'it-q-cap', text: (sg ? T('sign', '符号') + ' 1 · ' : '') + TF('integer {0} · fraction {1} bits', '整数 {0}・小数 {1} ビット', m, n) }));
        return { ans, note: notes.join(' · '), steps, blocks: [el('div', { class: 'it-tw' }, box), table([T('Quantity', '項目'), T('Value', '値')], rows)], answer: ans, table: { head: [T('Quantity', '項目'), T('Value', '値')], rows, title: 'Q' + (m ? m + '.' : '') + n } };
      } },
    { k: 'ovf', label: T('Integer overflow', '整数のあふれ'),
      fields: [['t', T('Type', '型'), 'int8', { pick: Object.keys(TYPES).map((k) => [k, k]) }], ['a', 'a', '100', {}], ['op', T('Operation', '演算'), '+', { pick: [['+', '+'], ['-', '−'], ['*', '×'], ['<<', '<<'], ['neg', '−a']] }], ['b', 'b', '50', {}]],
      ex: [[T('int8: 100 + 50', 'int8：100 + 50'), { t: 'int8', a: '100', op: '+', b: '50' }], [T('uint8: 3 − 5', 'uint8：3 − 5'), { t: 'uint8', a: '3', op: '-', b: '5' }], [T('int32: a large product', 'int32：大きな積'), { t: 'int32', a: '50000', op: '*', b: '50000' }],
        [T('−(−128) in int8', 'int8 で −(−128)'), { t: 'int8', a: '-128', op: 'neg', b: '' }], [T('uint64 milliseconds', 'uint64 のミリ秒'), { t: 'uint64', a: '18446744073709551615', op: '+', b: '1' }]],
      hint: T('A type of w bits holds 2ʷ values: unsigned 0 … 2ʷ − 1, signed (two’s complement) −2ʷ⁻¹ … 2ʷ⁻¹ − 1. The exact result is worked out first; the stored one keeps the low w bits (modulo 2ʷ). In C and C++, unsigned arithmetic wraps like this, but signed overflow is undefined behaviour (the compiler may assume it never happens); Java and C# wrap, Rust panics in debug builds.', 'w ビットの型は 2ʷ 個の値を持ちます：符号なし 0 … 2ʷ − 1、符号付き（2 の補数）−2ʷ⁻¹ … 2ʷ⁻¹ − 1。まず正確な結果を出し、格納されるのは下位 w ビット（2ʷ の剰余）。C・C++ では符号なしはこのように回りますが、符号付きのあふれは未定義動作です（コンパイラは起きないものとみなしてよい）。Java・C# は回り、Rust はデバッグビルドで停止します。'),
      input: (v) => v.t + ': ' + v.a + ' ' + v.op + ' ' + v.b,
      compute: async (v) => {
        if (!opt(v.a)) return null;
        const [w, sg] = TYPES[v.t] || TYPES.int8, lo = sg ? -(1n << BigInt(w - 1)) : 0n, hi = sg ? (1n << BigInt(w - 1)) - 1n : (1n << BigInt(w)) - 1n;
        const a = bigIn(v.a, 'a'), unary = v.op === 'neg';
        if (!unary && !opt(v.b)) return null;
        const b = unary ? 0n : bigIn(v.b, 'b');
        const notes = [];
        for (const [nm, x] of unary ? [['a', a]] : [['a', a], ['b', b]]) if (x < lo || x > hi) notes.push(TF('{0} = {1} does not fit in {2} ({3} … {4}); it is stored as {5}', '{0} = {1} は {2}（{3} … {4}）に入りません。格納すると {5}', nm, bs(x), v.t, bs(lo), bs(hi), bs(wrap(x, w, sg))));
        const aw = wrap(a, w, sg), bw = wrap(b, w, sg);
        if (v.op === '<<' && (bw < 0n || bw >= BigInt(w))) throw SetErr('The shift must be from 0 to {0}', 'シフト量は 0〜{0} です', w - 1);
        const exact = { '+': aw + bw, '-': aw - bw, '*': aw * bw, '<<': aw << bw, neg: -aw }[v.op];
        const r = wrap(exact, w, sg), over = exact !== r;
        const opS = { '+': '+', '-': '−', '*': '×', '<<': '<<', neg: '−' }[v.op];
        const expr = unary ? '−(' + bs(aw) + ')' : bs(aw) + ' ' + opS + ' ' + bs(bw);
        const steps = [TF('Exact: {0} = {1}', '正確な値：{0} = {1}', expr, bs(exact)), TF('Range of {0}: {1} … {2}', '{0} の範囲：{1} … {2}', v.t, bs(lo), bs(hi))];
        if (over) steps.push(TF('{0} mod 2^{1} = {2}', '{0} mod 2^{1} = {2}', bs(exact), w, bs(((exact % (1n << BigInt(w))) + (1n << BigInt(w))) % (1n << BigInt(w)))) + (sg ? TF(' → as signed {0}', ' → 符号付きで {0}', bs(r)) : ''));
        const lostW = exact < 0n ? 0 : Math.max(0, exact.toString(2).length - w);
        const rows = [['a', bs(aw), bits(aw, w), hexW(aw, w)]];
        if (!unary) rows.push(['b', bs(bw), bits(bw, w), hexW(bw, w)]);
        rows.push({ cells: [T('Result', '結果'), bs(r), bits(r, w), hexW(r, w)], cls: over ? 'it-bad-r' : 'it-ok' });
        if (over) notes.push(sg ? T('Signed overflow: undefined behaviour in C and C++', '符号付きのあふれ：C・C++ では未定義動作') : T('Unsigned wrap-around (modulo 2ʷ): defined in C', '符号なしの回り込み（2ʷ の剰余）：C でも定義どおり'));
        if (over && lostW) notes.push(TF('Bits lost on the left: {0}', '左で失われるビット：{0}', lostW));
        const ans = over ? TF('Overflow: {0} is stored as {1}', 'あふれ：{0} は {1} として格納', bs(exact), bs(r)) : TF('{0} = {1} (no overflow)', '{0} = {1}（あふれなし）', expr, bs(r));
        return { ans, note: notes.join(' · '), steps, blocks: [table(['', T('Decimal', '10 進'), T('Binary', '2 進'), T('Hex', '16 進')], rows)], answer: v.t + ': ' + expr + ' → ' + bs(r) + (over ? ' (' + T('overflow', 'あふれ') + ')' : ''), table: { head: ['', T('Decimal', '10 進'), T('Binary', '2 進'), T('Hex', '16 進')], rows: rows.map((r2) => r2.cells || r2), title: v.t } };
      } },
    { k: 'adc', label: T('A/D, D/A converters', 'A/D・D/A 変換'),
      fields: [['n', T('Bits', 'ビット数'), '12', { mode: 'numeric' }], ['r', T('Range (3.3, or −5..5)', '範囲（3.3、または −5..5）'), '3.3', {}], ['v', T('Input voltage (optional)', '入力電圧（なくてもよい）'), '1.65', {}],
        ['c', T('Code for the D/A (optional)', 'D/A のコード（なくてもよい）'), '3000', {}], ['how', T('A/D rounds', 'A/D の丸め'), 'floor', { pick: [['floor', T('down (most A/D)', '切り捨て（多くの A/D）')], ['round', T('to the nearest', '四捨五入')]] }]],
      ex: [[T('12 bits, 3.3 V', '12 ビット・3.3 V'), { n: '12', r: '3.3', v: '1.65', c: '3000', how: 'floor' }], [T('10 bits, 5 V', '10 ビット・5 V'), { n: '10', r: '5', v: '2.5', c: '512', how: 'floor' }], [T('16 bits, ±5 V', '16 ビット・±5 V'), { n: '16', r: '-5..5', v: '-1.234', c: '', how: 'round' }]],
      hint: T('An n-bit converter splits its range into 2ⁿ steps: LSB = range ÷ 2ⁿ. A/D: code = ⌊(V − Vmin) ÷ LSB⌋ (or rounded), from 0 to 2ⁿ − 1; the top code stands for Vmax − 1 LSB. D/A: V = Vmin + code × LSB. The quantization error is up to 1 LSB (½ LSB when rounding); an ideal converter’s SNR for a full sine is 6.02 n + 1.76 dB.', 'n ビットの変換器は範囲を 2ⁿ 段に分けます：LSB = 範囲 ÷ 2ⁿ。A/D：コード = ⌊(V − Vmin) ÷ LSB⌋（または四捨五入）、0〜2ⁿ − 1。最大のコードは Vmax − 1 LSB を表します。D/A：V = Vmin + コード × LSB。量子化誤差は最大 1 LSB（四捨五入なら ½ LSB）、理想の変換器の正弦波の SNR は 6.02 n + 1.76 dB。'),
      input: (v) => v.n + ' bit, ' + v.r + ' V',
      compute: async (v) => {
        if (!opt(v.n) || !opt(v.r)) return null;
        const n = Number(numIn(v.n, T('Bits', 'ビット数'), { int: true, min: 1, max: 32 })), N = 2 ** n;
        const rm = /^\s*([−-]?[\d.,]+)\s*(?:\.\.|〜|～)\s*([−-]?[\d.,]+)\s*V?\s*$/.exec(v.r);
        const vmin = rm ? num(rm[1].replace('−', '-'), T('Range', '範囲')) : 0, vmax = rm ? num(rm[2].replace('−', '-'), T('Range', '範囲')) : num(String(v.r).replace(/\s*V$/, ''), T('Range', '範囲'));
        if (!(vmax > vmin)) throw SetErr('The range must go up (0..3.3)', '範囲は小さい方から（0..3.3）');
        const lsb = (vmax - vmin) / N;
        const rows = [[T('Steps', '段数'), '2^' + n + ' = ' + G(N)], ['LSB', SN(lsb * 1e3, 6) + ' mV'], [T('Top code', '最大のコード'), G(N - 1) + ' → ' + SN(vmax - lsb, 8) + ' V'], [T('Ideal SNR', '理想の SNR'), SN(6.02 * n + 1.76, 4) + ' dB']];
        const steps = [TF('LSB = {0} V ÷ 2^{1} = {2} mV', 'LSB = {0} V ÷ 2^{1} = {2} mV', SN(vmax - vmin), n, SN(lsb * 1e3, 6))];
        let ans = 'LSB = ' + SN(lsb * 1e3, 6) + ' mV', vIn = null, code = null;
        if (opt(v.v)) {
          vIn = num(String(v.v).replace(/\s*V$/, '').replace('−', '-'), T('Input voltage', '入力電圧'));
          const q = (vIn - vmin) / lsb;
          code = Math.max(0, Math.min(N - 1, v.how === 'round' ? Math.round(q) : Math.floor(q + 1e-12)));
          steps.push(TF('({0} − {1}) ÷ {2} = {3} → code {4}', '({0} − {1}) ÷ {2} = {3} → コード {4}', SN(vIn), vmin < 0 ? '(' + SN(vmin) + ')' : SN(vmin), SN(lsb, 8), SN(q, 8), G(code)));
          rows.push([T('Code of the input', '入力のコード'), G(code) + ' = 0x' + code.toString(16).toUpperCase() + ' = ' + code.toString(2).padStart(n, '0')], [T('It stands for', '表す電圧'), SN(vmin + code * lsb, 8) + ' V (' + T('error', '誤差') + ' ' + SN((vmin + code * lsb - vIn) * 1e3, 4) + ' mV)']);
          if (q < 0 || q >= N) rows.push([T('Note', '注意'), T('Out of the range: the code is held at the end', '範囲外：コードは端の値になります')]);
          ans = TF('{0} V → code {1}', '{0} V → コード {1}', SN(vIn), G(code)) + ' (LSB ' + SN(lsb * 1e3, 6) + ' mV)';
        }
        if (opt(v.c)) {
          const c = Number(numIn(v.c, T('Code', 'コード'), { int: true, min: 0, max: N - 1 }));
          steps.push(TF('D/A: {0} + {1} × {2} = {3} V', 'D/A：{0} + {1} × {2} = {3} V', SN(vmin), G(c), SN(lsb, 8), SN(vmin + c * lsb, 8)));
          rows.push([TF('D/A of code {0}', 'コード {0} の D/A', G(c)), SN(vmin + c * lsb, 8) + ' V']);
          if (!opt(v.v)) ans = TF('Code {0} → {1} V', 'コード {0} → {1} V', G(c), SN(vmin + c * lsb, 8));
        }
        // the staircase near the input: 8 steps, the input marked
        const blocks = [table([T('Quantity', '項目'), T('Value', '値')], rows)];
        if (vIn !== null) {
          const c0 = Math.max(0, Math.min(N - 8, code - 3)), pts = [];
          for (let k = c0; k <= c0 + 8 && k <= N; k++) pts.push([vmin + k * lsb, Math.min(k, N - 1)]);
          const fx = v.how === 'round' ? -0.5 : 0;
          const st = pts.map((p) => [p[0] + fx * lsb, p[1]]);
          blocks.unshift(lineChart([{ pts: st, step: true, c: 'c2', label: T('code', 'コード') }, { pts: [[vIn, c0 - 0.5], [vIn, c0 + 8.5]], c: 'c6', label: T('input', '入力') }, { pts: [[vIn, code]], marks: true, noline: true, c: 'c6', r: 4.5 }],
            { aria: T('Transfer staircase', '変換の階段'), xl: 'V', y0: c0 - 0.5, y1: c0 + 8.5, pl: 48 }));
        }
        return { ans, steps, blocks, answer: ans, table: { head: [T('Quantity', '項目'), T('Value', '値')], rows, title: 'A/D, D/A' } };
      } },
    { k: 'db', label: 'dB, dBm',
      fields: [['x', T('A power (2 W, 500 mW, 13 dBm) or a ratio (100, 20 dB)', '電力（2 W、500 mW、13 dBm）または比（100、20 dB）'), '20 dBm', {}],
        ['kind', T('A ratio of', '比の種類'), 'p', { pick: [['p', T('power (10 log)', '電力（10 log）')], ['v', T('voltage (20 log)', '電圧（20 log）')]] }],
        ['g', T('Gains and losses after it, in dB (optional)', 'その後の利得と損失（dB、なくてもよい）'), '+15 −3 −2.5', {}]],
      ex: [[T('Wi-Fi: 20 dBm', 'Wi-Fi：20 dBm'), { x: '20 dBm', kind: 'p', g: '+15 −3 −2.5' }], [T('2 W', '2 W'), { x: '2 W', kind: 'p', g: '' }], [T('A voltage ratio of 10', '電圧比 10'), { x: '10', kind: 'v', g: '' }], [T('−3 dB as a power', '−3 dB を電力比で'), { x: '-3 dB', kind: 'p', g: '' }]],
      hint: T('dB = 10 log₁₀ of a power ratio (20 log₁₀ of a voltage or current ratio, since power goes with its square). dBm is a power against 1 mW: 0 dBm = 1 mW, 30 dBm = 1 W; dBW against 1 W. Gains and losses in dB add up: a level in dBm plus the gains in dB gives the level in dBm. +3 dB ≈ twice the power, +10 dB = 10 times.', 'dB = 電力比の 10 log₁₀（電圧・電流の比なら 20 log₁₀。電力はその 2 乗に比例するため）。dBm は 1 mW に対する電力：0 dBm = 1 mW、30 dBm = 1 W。dBW は 1 W に対して。dB の利得と損失は足し算：dBm の値に dB の利得を足すと dBm の値になります。+3 dB ≈ 電力 2 倍、+10 dB = 10 倍。'),
      input: (v) => v.x + (opt(v.g) ? ' ' + v.g : ''),
      compute: async (v, ctx) => {
        if (!opt(v.x)) return null;
        const s = String(v.x).trim().replace('−', '-');
        const m = /^([-+]?[\d.,]+)\s*(dBm|dBW|dB|W|mW|µW|uW|kW|nW)?$/i.exec(s);
        if (!m) throw SetErr('A power (2 W, 13 dBm) or a ratio (100, 20 dB)', '電力（2 W、13 dBm）か比（100、20 dB）です');
        const x = num(m[1].replace('+', ''), T('Value', '値')), u = (m[2] || '').replace('uW', 'µW');
        // ((2.0.0, the review of 12-07 14:38, 5) levels in dB from −300 to 300 (a ratio of 10³⁰): beyond, the power was infinite or 0)
        const dbLim = (d, what) => { if (!(Math.abs(d) <= 300)) throw SetErr('{0}: from −300 to 300 dB', '{0}：−300〜300 dB にしてください', what); return d; };
        if (/^db/i.test(u)) dbLim(x, T('Value', '値'));
        const steps = [], rows = [];
        let ans, dbm = null;
        const WU = { W: 1, mW: 1e-3, 'µW': 1e-6, kW: 1e3, nW: 1e-9 };
        const k = v.kind === 'v' ? 20 : 10;
        if (/^dbm$/i.test(u) || /^dbw$/i.test(u) || WU[u] !== undefined) {
          let P;
          if (/^dbm$/i.test(u)) { dbm = x; P = 1e-3 * 10 ** (x / 10); steps.push(TF('P = 1 mW × 10^({0} ÷ 10) = {1}', 'P = 1 mW × 10^({0} ÷ 10) = {1}', SN(x), wShow(P))); }
          else if (/^dbw$/i.test(u)) { dbm = x + 30; P = 10 ** (x / 10); steps.push(TF('P = 1 W × 10^({0} ÷ 10) = {1}', 'P = 1 W × 10^({0} ÷ 10) = {1}', SN(x), wShow(P))); }
          else { if (!(x > 0)) throw SetErr('A power must be more than 0', '電力は 0 より大きくしてください'); P = x * WU[u]; dbm = 10 * Math.log10(P / 1e-3); steps.push(TF('10 log₁₀({0} ÷ 1 mW) = {1} dBm', '10 log₁₀({0} ÷ 1 mW) = {1} dBm', wShow(P), SN(dbm, 6))); }
          rows.push(['W', wShow(P)], ['dBm', SN(dbm, 6)], ['dBW', SN(dbm - 30, 6)]);
          ans = SN(dbm, 6) + ' dBm = ' + wShow(P);
          const e = await eng('10*log10((' + P.toPrecision(15) + ')/0.001)').catch(() => null);
          if (ctx.stale()) return null;
          if (e && Math.abs(Number(e.v) - dbm) < 1e-9 * Math.max(1, Math.abs(dbm))) rows.push([T('Check', '確かめ'), T('Checked by the engine', 'エンジンで確かめました')]);
        } else if (/^db$/i.test(u)) {
          const r = 10 ** (x / k);
          steps.push(TF('10^({0} ÷ {1}) = {2}', '10^({0} ÷ {1}) = {2}', SN(x), k, SN(r, 8)));
          rows.push(['dB', SN(x)], [v.kind === 'v' ? T('Voltage ratio', '電圧比') : T('Power ratio', '電力比'), SN(r, 8)], [v.kind === 'v' ? T('Power ratio', '電力比') : T('Voltage ratio', '電圧比'), SN(v.kind === 'v' ? r * r : Math.sqrt(r), 8)]);
          ans = SN(x) + ' dB = ' + (v.kind === 'v' ? T('voltage', '電圧') : T('power', '電力')) + ' × ' + SN(r, 8);
        } else {
          if (!(x > 0)) throw SetErr('A ratio must be more than 0', '比は 0 より大きくしてください');
          const d = k * Math.log10(x);
          steps.push(TF('{0} log₁₀ {1} = {2} dB', '{0} log₁₀ {1} = {2} dB', k, SN(x), SN(d, 8)));
          rows.push([v.kind === 'v' ? T('Voltage ratio', '電圧比') : T('Power ratio', '電力比'), SN(x)], ['dB', SN(d, 8)]);
          ans = TF('{0} times the {1} = {2} dB', '{1}の {0} 倍 = {2} dB', SN(x), v.kind === 'v' ? T('voltage', '電圧') : T('power', '電力'), SN(d, 8));
        }
        const blocks = [table([T('Quantity', '項目'), T('Value', '値')], rows)];
        if (opt(v.g) && dbm !== null) {
          const gs = String(v.g).replace(/−/g, '-').trim().split(/[\s;]+/).filter(Boolean).map((g) => num(g.replace(/^\+/, '').replace(/dB$/i, ''), T('Gain', '利得')));
          let lvl = dbm; const crows = [[T('Start', '入力'), '', SN(lvl, 6), wShow(1e-3 * 10 ** (lvl / 10))]];
          gs.forEach((g, i) => { lvl += g; dbLim(lvl, TF('Stage {0}', '{0} 段目', i + 1)); crows.push(lkRow('g' + i, [TF('Stage {0}', '{0} 段目', i + 1), (g >= 0 ? '+' : '−') + SN(Math.abs(g)) + ' dB', SN(lvl, 6), wShow(1e-3 * 10 ** (lvl / 10))])); });
          steps.push(SN(dbm, 6) + ' ' + gs.map((g) => (g >= 0 ? '+ ' : '− ') + SN(Math.abs(g))).join(' ') + ' = ' + SN(lvl, 6) + ' dBm');
          ans += ' → ' + SN(lvl, 6) + ' dBm';
          // the level after each stage as a chart
          blocks.unshift(lineChart([{ pts: [[0, dbm]].concat(gs.map((g, i) => [i + 1, dbm + gs.slice(0, i + 1).reduce((a, b) => a + b, 0)])), marks: true, c: 'c2', label: 'dBm' }], { aria: T('Level after each stage', '段ごとのレベル'), xl: T('stage', '段'), pl: 44 }));
          blocks.push(table([T('Stage', '段'), T('Gain', '利得'), 'dBm', 'W'], crows));
        }
        return { ans, steps, blocks, answer: ans, table: { head: [T('Quantity', '項目'), T('Value', '値')], rows, title: 'dB' } };
      } },
    { k: 'baud', label: T('Baud rate error', 'ボーレート誤差'),
      fields: [['f', T('Clock', 'クロック'), '16 MHz', {}], ['b', T('Baud rate', 'ボーレート'), '115200', {}], ['os', T('Oversampling', 'オーバーサンプリング'), '16', { pick: [['16', '16'], ['8', '8']] }],
        ['fr', T('Divisor', '分周比'), 'int', { pick: [['int', T('whole number', '整数')], ['frac', T('with 1/16 steps', '1/16 刻み')]] }]],
      ex: [[T('16 MHz, 115200', '16 MHz・115200'), { f: '16 MHz', b: '115200', os: '16', fr: 'int' }], [T('Doubled speed (×8)', '倍速（×8）'), { f: '16 MHz', b: '115200', os: '8', fr: 'int' }], [T('72 MHz, fractional', '72 MHz・小数'), { f: '72 MHz', b: '921600', os: '16', fr: 'frac' }], [T('A baud-rate crystal', 'ボーレート用水晶'), { f: '18.432 MHz', b: '115200', os: '16', fr: 'int' }]],
      hint: T('The UART divides the clock: baud = clock ÷ (oversampling × divisor). The divisor is rounded (to a whole number, or to 1/16 on parts with a fractional divisor), so the real baud rate differs. Both ends together may be off by about 2–4 % at most (the receiver samples the middle of each of 10 bits); under ±2 % on each side is usually safe, under ±1 % is good. Crystals like 18.432 MHz divide exactly.', 'UART はクロックを分周します：ボーレート = クロック ÷ (オーバーサンプリング × 分周比)。分周比は丸められる（整数、または小数の分周比を持つ部品では 1/16 刻み）ので、実際のボーレートはずれます。両端合わせたずれの許容はおよそ 2〜4 %（受信側は 10 ビットそれぞれの真ん中を読む）。片側 ±2 % 以内ならたいてい大丈夫、±1 % 以内ならよい。18.432 MHz のような水晶はちょうど割り切れます。'),
      input: (v) => v.f + ', ' + v.b,
      compute: async (v) => {
        if (!opt(v.f) || !opt(v.b)) return null;
        const f = freqIn(v.f, T('Clock', 'クロック')), os = Number(v.os) || 16;
        // ((2.0.0, the review of 12-07 14:38, 5) a clock and a baud rate of 0 gave "−NaN %")
        if (!(f > 0)) throw SetErr('{0}: more than 0', '{0}：0 より大きくしてください', T('Clock', 'クロック'));
        const calc = (b) => { const d = f / (os * b); let dd = v.fr === 'frac' ? Math.round(d * 16) / 16 : Math.round(d); if (dd < (v.fr === 'frac' ? 1 / 16 : 1)) dd = v.fr === 'frac' ? 1 / 16 : 1; const act = f / (os * dd); return { d, dd, act, err: (act - b) / b * 100 }; };
        const b = num(v.b, T('Baud rate', 'ボーレート'), { min: 1 }), r = calc(b);
        const grade = (e) => (Math.abs(e) <= 1 ? '✓' : Math.abs(e) <= 2 ? '△' : '✗');
        const std = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200, 230400, 460800, 921600];
        if (!std.includes(b)) std.push(b), std.sort((x, y) => x - y);
        const head = [T('Baud rate', 'ボーレート'), T('Divisor', '分周比'), T('Real', '実際'), T('Error', '誤差'), ''];
        const rows = std.map((s) => { const c = calc(s); return lkRow('b' + s, [G(s), v.fr === 'frac' ? SN(c.dd, 10) : String(c.dd), SN(c.act, 7), pcS(c.err, 3), grade(c.err)], s === b ? 'on' : Math.abs(c.err) > 2 ? 'it-bad-r' : ''); });
        const steps = [TF('{0} ÷ ({1} × {2}) = {3}', '{0} ÷ ({1} × {2}) = {3}', fShow(f), os, G(b), SN(r.d, 8)), TF('Divisor {0} → {1} ÷ ({2} × {0}) = {3} baud', '分周比 {0} → {1} ÷ ({2} × {0}) = {3}', v.fr === 'frac' ? SN(r.dd, 10) : r.dd, fShow(f), os, SN(r.act, 8)), TF('Error ({0} − {1}) ÷ {1} = {2}', '誤差 ({0} − {1}) ÷ {1} = {2}', SN(r.act, 8), G(b), pcS(r.err, 4))];
        const bars = std.map((s, i) => { const c = calc(s); return { x: i, y: Math.max(-6, Math.min(6, c.err)), w: (DW - 60) / std.length * 0.6, lk: 'b' + s, c: Math.abs(c.err) > 2 ? 'it-pr-over' : s === b ? 'sel' : '', title: G(s) + ': ' + SN(c.err, 3) + ' %' }; });
        const chart = lineChart([{ pts: [[-0.5, 0], [std.length - 0.5, 0]], noline: true }], { bars, xends: false, hlines: [{ y: 2 }, { y: -2 }], y0: -6, y1: 6, x0: -0.5, x1: std.length - 0.5, aria: T('Error of each baud rate', 'ボーレートごとの誤差'), xl: T('1200 … 921600 baud · ±2 %', '1200 … 921600 · ±2 %') });
        const ans = TF('Error {0}', '誤差 {0}', pcS(r.err, 4)) + ' ' + grade(r.err);
        return { ans: el('span', { 'data-lk': 'b' + b, tabindex: '0', text: ans }), sub: TF('(real {0} baud, divisor {1})', '（実際 {0}、分周比 {1}）', SN(r.act, 7), v.fr === 'frac' ? SN(r.dd, 10) : r.dd), steps,
          note: T('✓ within ±1 % · △ within ±2 % · ✗ more', '✓ ±1 % 以内・△ ±2 % 以内・✗ それより大きい'), blocks: [chart, table(head, rows)], answer: G(b) + ' @ ' + fShow(f) + ': ' + ans, table: { head, rows: rows.map((x) => x.cells), title: T('Baud rate error', 'ボーレート誤差') } };
      } },
    { k: 'timer', label: T('Timer prescaler', 'タイマーの分周'),
      fields: [['f', T('Clock', 'クロック'), '16 MHz', {}], ['want', T('Wanted frequency or period', '欲しい周波数か周期'), '1 kHz', {}], ['bits', T('Counter', 'カウンター'), '8', { pick: [['8', T('8 bits', '8 ビット')], ['16', T('16 bits', '16 ビット')], ['32', T('32 bits', '32 ビット')]] }],
        ['pre', T('Prescalers (empty: any from 1 to 65536)', 'プリスケーラー（空なら 1〜65536 のどれでも）'), '1 8 64 256 1024', {}]],
      ex: [[T('1 kHz on an 8-bit timer', '8 ビットで 1 kHz'), { f: '16 MHz', want: '1 kHz', bits: '8', pre: '1 8 64 256 1024' }], [T('1 s tick, 16 bits', '16 ビットで 1 秒'), { f: '16 MHz', want: '1 s', bits: '16', pre: '1 8 64 256 1024' }], [T('Any prescaler', '任意のプリスケーラー'), { f: '72 MHz', want: '50 Hz', bits: '16', pre: '' }]],
      hint: T('The timer counts clock ÷ prescaler; after N counts it overflows (or matches the compare value): f = clock ÷ (prescaler × N), with N from 1 to 2^bits. Each prescaler gives the N nearest to the wanted value; the best one has the smallest error, then the largest N (the finest PWM steps). Registers usually hold N − 1 (and on some parts the prescaler − 1).', 'タイマーはクロック ÷ プリスケーラーで数え、N 回でオーバーフロー（または比較値に一致）します：f = クロック ÷ (プリスケーラー × N)、N は 1〜2^ビット数。プリスケーラーごとに欲しい値にいちばん近い N を求め、誤差が最小、その中で N が最大（PWM の刻みが細かい）ものを選びます。レジスタにはふつう N − 1（部品によってはプリスケーラー − 1 も）を書きます。'),
      input: (v) => v.f + ' → ' + v.want,
      compute: async (v) => {
        if (!opt(v.f) || !opt(v.want)) return null;
        const f = freqIn(v.f, T('Clock', 'クロック'));
        const wt = String(v.want).trim();
        const want = /(s|ms|us|µs|ns)$/.test(wt) ? 1 / timeIn(wt, T('Wanted frequency or period', '欲しい周波数か周期')) : freqIn(wt, T('Wanted frequency or period', '欲しい周波数か周期'));
        const maxN = 2 ** (Number(v.bits) || 8);
        let pres;
        if (opt(v.pre)) pres = nums(v.pre, T('Prescalers', 'プリスケーラー'), 64).map((x) => Math.round(x)).filter((x) => x >= 1);
        else { const pmin = Math.max(1, Math.ceil(f / (want * maxN))); pres = Array.from(new Set([pmin, pmin + 1, Math.max(1, pmin - 1), Math.round(f / want / maxN * 2), 1, 2, 4, 8, 16, 64, 256, 1024].filter((p) => p >= 1 && p <= 65536))).sort((a, b) => a - b); }
        const cands = pres.map((p) => { const N = Math.round(f / (p * want)); const ok = N >= 1 && N <= maxN; const act = ok ? f / (p * N) : NaN; return { p, N, ok, act, err: ok ? (act - want) / want * 100 : NaN }; });
        // with any prescaler: the exact search of p for the smallest error (p up to 65536)
        if (!opt(v.pre)) { let best = null; for (let p = 1; p <= 65536; p++) { const N = Math.round(f / (p * want)); if (N < 1) break; if (N > maxN) continue; const e = Math.abs(f / (p * N) - want); if (!best || e < best.e - 1e-12 || (Math.abs(e - best.e) <= 1e-12 && N > best.N)) best = { p, N, e }; if (e === 0) break; } if (best && !cands.some((c) => c.p === best.p)) { const act = f / (best.p * best.N); cands.push({ p: best.p, N: best.N, ok: true, act, err: (act - want) / want * 100 }); cands.sort((a, b) => a.p - b.p); } }
        const okc = cands.filter((c) => c.ok);
        if (!okc.length) throw SetErr('No prescaler reaches it with a {0}-bit counter', '{0} ビットのカウンターでは、どのプリスケーラーでも届きません', v.bits);
        const best = okc.slice().sort((a, b) => Math.abs(a.err) - Math.abs(b.err) || b.N - a.N)[0];
        const head = [T('Prescaler', 'プリスケーラー'), 'N', T('Register N − 1', 'レジスタ N − 1'), T('Real', '実際'), T('Error', '誤差')];
        const rows = cands.map((c) => lkRow('p' + c.p, [String(c.p), c.ok ? G(c.N) : T('out of range', '範囲外'), c.ok ? G(c.N - 1) : '—', c.ok ? fShow(c.act) : '—', c.ok ? pcS(c.err, 3) : '—'], c === best ? 'it-ok' : c.ok ? '' : 'it-bad-r'));
        const steps = [TF('{0} ÷ {1} = {2} clocks a period', '{0} ÷ {1} = 1 周期あたり {2} クロック', fShow(f), fShow(want), SN(f / want, 10))].concat(okc.slice(0, 6).map((c) => TF('÷ {0}: N = {1} → {2}', '÷ {0}：N = {1} → {2}', c.p, G(c.N), fShow(c.act))));
        const ans = TF('Prescaler {0}, N = {1}', 'プリスケーラー {0}、N = {1}', best.p, G(best.N));
        return { ans: el('span', { 'data-lk': 'p' + best.p, tabindex: '0', text: ans }), sub: TF('({0}, error {1}; register {2})', '（{0}、誤差 {1}、レジスタ {2}）', fShow(best.act), pcS(best.err, 4), G(best.N - 1)), steps,
          note: TF('PWM steps: {0} ({1} bits)', 'PWM の刻み：{0}（{1} ビット）', G(best.N), SN(Math.log2(best.N), 3)), blocks: [table(head, rows)], answer: ans + ' → ' + fShow(best.act), table: { head, rows: rows.map((x) => x.cells), title: T('Timer prescaler', 'タイマーの分周') } };
      } },
    { k: 'dft', label: T('DFT, FFT', 'DFT・FFT'),
      fields: [['x', T('Samples x[0], x[1], …', '標本 x[0], x[1], …'), '1 2.5 1 -0.5 1 2.5 1 -0.5', {}], ['fs', T('Sampling frequency (optional)', '標本化周波数（なくてもよい）'), '8 kHz', {}]],
      ex: [[T('DC and one sine', '直流と正弦波 1 つ'), { x: '1 2.5 1 -0.5 1 2.5 1 -0.5', fs: '8 kHz' }], [T('A square wave', '方形波'), { x: '1 1 1 1 -1 -1 -1 -1', fs: '' }], [T('An impulse', 'インパルス'), { x: '1 0 0 0 0 0 0 0', fs: '' }], [T('Two tones, 16 points', '2 つの音・16 点'), { x: '0 1.38 1.71 1.17 0.71 0.83 1.06 0.71 0 -0.71 -1.06 -0.83 -0.71 -1.17 -1.71 -1.38', fs: '1600 Hz' }]],
      hint: T('X[k] = Σₙ x[n] e^(−2πi kn/N): how much of the frequency k × fs ÷ N is in the samples (|X[k]| the size, its angle the phase). For real samples X[N − k] mirrors X[k], so 0 … N/2 is drawn; the size of a sine of amplitude A is A·N/2 (DC: N times the mean). The FFT gets the same in N log₂N steps instead of N² when N is a power of 2; here both are worked out and compared. Up to 4096 samples.', 'X[k] = Σₙ x[n] e^(−2πi kn/N)：周波数 k × fs ÷ N の成分がどれだけ含まれるか（|X[k]| が大きさ、角度が位相）。実数の標本では X[N − k] は X[k] の鏡像なので 0 … N/2 を描きます。振幅 A の正弦波の大きさは A·N/2（直流は平均の N 倍）。FFT は N が 2 のべき乗のとき、N² 回の代わりに N log₂N 回で同じ結果を出します。ここでは両方で計算して比べます。標本は 4096 個まで。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const x = nums(v.x, T('Samples', '標本'), 4096);
        if (x.length < 2) return null;
        const N = x.length, fs = opt(v.fs) ? freqIn(v.fs, T('Sampling frequency', '標本化周波数')) : null;
        const D = dft(x), pow2 = (N & (N - 1)) === 0;
        let diff = null;
        if (pow2) { const F = fft(x.slice(), new Array(N).fill(0)); diff = Math.max(...D.re.map((r, k) => Math.hypot(r - F.re[k], D.im[k] - F.im[k]))); }
        const mag = D.re.map((r, k) => Math.hypot(r, D.im[k])), half = Math.floor(N / 2);
        const e1 = x.reduce((a, b) => a + b * b, 0), e2 = mag.reduce((a, b) => a + b * b, 0) / N;
        const fk = (k) => (fs ? fShow(k * fs / N) : 'k = ' + k);
        const head = ['k', fs ? T('Frequency', '周波数') : '', 'Re', 'Im', '|X[k]|', T('Phase', '位相')].filter((h, i) => i !== 1 || fs);
        const rows = [];
        for (let k = 0; k <= half; k++) { const r = [String(k)].concat(fs ? [fShow(k * fs / N)] : [], [SN(clean(D.re[k]), 6), SN(clean(D.im[k]), 6), SN(clean(mag[k]), 6), mag[k] < 1e-9 ? '—' : SN(Math.atan2(D.im[k], D.re[k]) * 180 / Math.PI, 4) + '°']); rows.push(lkRow('k' + k, r, mag[k] > 1e-9 * Math.max(...mag) && mag[k] >= 0.1 * Math.max(...mag.slice(0, half + 1)) ? 'on' : '')); }
        const peaks = mag.slice(0, half + 1).map((m, k) => [k, m]).filter(([, m]) => m > 1e-9).sort((a, b) => b[1] - a[1]).slice(0, 3);
        const steps = [TF('N = {0}; one bin = {1}', 'N = {0}、1 つの区間 = {1}', N, fs ? fShow(fs / N) : 'fs ÷ ' + N)];
        const tiny = 1e-9 * Math.max(1, ...x.map(Math.abs)) * N, cl = (v2) => (Math.abs(v2) < tiny ? 0 : v2);
        if (N <= 8) { const k = 1; steps.push('X[1] = ' + x.map((xn, n) => (n ? (xn < 0 ? ' − ' : ' + ') : xn < 0 ? '−' : '') + SN(Math.abs(xn), 4) + '·e^(−2πi·' + n + '/' + N + ')').join('') + ' = ' + SN(cl(D.re[k]), 6) + (cl(D.im[k]) < 0 ? ' − ' : ' + ') + SN(Math.abs(cl(D.im[k])), 6) + 'i'); }
        steps.push(TF('DC: X[0] = Σ x = {0} (mean {1})', '直流：X[0] = Σ x = {0}（平均 {1}）', SN(cl(D.re[0]), 8), SN(cl(D.re[0]) / N, 8)), TF('Parseval: Σ x² = {0}, Σ |X|² ÷ N = {1}', 'パーセバル：Σ x² = {0}、Σ |X|² ÷ N = {1}', SN(e1, 8), SN(e2, 8)));
        const notes = [diff !== null ? TF('FFT and DFT agree (largest difference {0})', 'FFT と DFT が一致（最大の差 {0}）', diff < 1e-9 ? '< 10⁻⁹' : S0(diff, 3)) : T('N is not a power of 2: the DFT only', 'N が 2 のべき乗でないので DFT だけ')];
        const bars = mag.slice(0, half + 1).map((m, k) => ({ x: k, y: clean(m), w: Math.max(2, (DW - 60) / (half + 1) * 0.6), lk: 'k' + k, title: fk(k) + ': ' + SN(m, 5) }));
        const chart = lineChart([{ pts: [[0, 0], [half, 0]], noline: true }], { bars, xends: false, y0: 0, x0: -0.5, x1: half + 0.5, aria: T('Spectrum', 'スペクトル'), xl: fs ? '0 … ' + fShow(fs / 2) : 'k = 0 … ' + half });
        const ans = peaks.length ? TF('Largest at {0}: |X| = {1}', 'いちばん大きいのは {0}：|X| = {1}', fk(peaks[0][0]), SN(peaks[0][1], 6)) : T('All zero', 'すべて 0');
        return { ans, sub: peaks.length > 1 ? '(' + peaks.slice(1).map(([k, m]) => fk(k) + ': ' + SN(m, 5)).join(LJ()) + ')' : '', note: notes.join(' · '), steps, blocks: [chart, table(head, rows.slice(0, 600))],
          answer: 'DFT N = ' + N + ': ' + peaks.map(([k, m]) => fk(k) + ' ' + SN(m, 5)).join(LJ()), table: { head, rows: rows.map((r) => r.cells), title: 'DFT' } };
      } },
    { k: 'filt', label: T('Moving average, IIR', '移動平均・IIR'),
      fields: [['x', T('Samples', '標本'), '0 0 0 10 9 11 10 12 9 10 11 10 3 10', {}], ['n', T('Moving average: samples', '移動平均：標本数'), '4', { mode: 'numeric' }], ['a', T('IIR: α (0 to 1)', 'IIR：α（0〜1）'), '0.3', {}], ['fs', T('Sampling frequency (optional)', '標本化周波数（なくてもよい）'), '100 Hz', {}]],
      ex: [[T('A noisy step', 'ノイズのあるステップ'), { x: '0 0 0 10 9 11 10 12 9 10 11 10 3 10', n: '4', a: '0.3', fs: '100 Hz' }], [T('A spike', 'スパイク'), { x: '5 5 5 5 50 5 5 5 5 5', n: '3', a: '0.2', fs: '' }], [T('Slow α', 'ゆっくりの α'), { x: '0 0 10 10 10 10 10 10 10 10 10 10 10 10 10 10', n: '8', a: '0.1', fs: '1 kHz' }]],
      hint: T('Moving average: y[n] = the mean of the last N samples (a delay of (N − 1)/2 samples; a spike becomes 1/N as high but N samples long). First-order IIR (exponential smoothing): y[n] = y[n−1] + α (x[n] − y[n−1]); after a step it reaches 63 % in about 1/α samples (time constant τ = −Ts ÷ ln(1 − α)), and its cut-off is fc = fs · (−ln(1 − α)) ÷ 2π. It needs one memory and one multiplication.', '移動平均：y[n] = 直近 N 個の標本の平均（(N − 1)/2 標本の遅れ。スパイクは高さ 1/N で N 標本分の長さになる）。1 次 IIR（指数平滑）：y[n] = y[n−1] + α (x[n] − y[n−1])。ステップのあと約 1/α 標本で 63 % に達し（時定数 τ = −Ts ÷ ln(1 − α)）、遮断周波数は fc = fs · (−ln(1 − α)) ÷ 2π。記憶 1 つと掛け算 1 回で済みます。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const x = nums(v.x, T('Samples', '標本'), 5000);
        if (x.length < 2) return null;
        const N = Number(numIn(v.n || '4', T('Moving average: samples', '移動平均：標本数'), { int: true, min: 1, max: 1000 }));
        const a = num(v.a || '0.3', 'α', { min: 0, max: 1 });
        if (!(a > 0)) throw SetErr('{0}: more than 0', '{0}：0 より大きくしてください', 'α');
        const fs = opt(v.fs) ? freqIn(v.fs, T('Sampling frequency', '標本化周波数')) : null;
        const ma = x.map((_, i) => { const lo = Math.max(0, i - N + 1); let s = 0; for (let j = lo; j <= i; j++) s += x[j]; return s / (i - lo + 1); });
        const ir = []; let y = x[0]; for (const xi of x) { y = y + a * (xi - y); ir.push(y); }
        const tauS = a < 1 ? -1 / Math.log(1 - a) : 0;
        const head = ['n', 'x', TF('MA({0})', 'MA({0})', N), 'IIR'];
        const rows = x.map((xi, i) => lkRow('n' + i, [String(i), SN(xi, 6), SN(ma[i], 6), SN(ir[i], 6)]));
        // the first sample where the input changes, as the example of each step
        let i0 = x.findIndex((t, i) => i > 0 && t !== x[i - 1]); if (i0 < 1) i0 = 1;
        const im = Math.min(x.length - 1, i0 + N - 1), lo = Math.max(0, im - N + 1);
        const steps = [TF('MA: y[{0}] = ({1}) ÷ {2} = {3}', 'MA：y[{0}] = ({1}) ÷ {2} = {3}', im, x.slice(lo, im + 1).map((t) => SN(t, 4)).join(' + '), im - lo + 1, SN(ma[im], 6)),
          TF('IIR: y[{4}] = {0} + {1} × ({2} − {0}) = {3}', 'IIR：y[{4}] = {0} + {1} × ({2} − {0}) = {3}', SN(ir[i0 - 1], 6), SN(a), SN(x[i0], 6), SN(ir[i0], 6), i0), TF('τ = −1 ÷ ln(1 − {0}) = {1} samples', 'τ = −1 ÷ ln(1 − {0}) = {1} 標本', SN(a), SN(tauS, 5))];
        const notes = [];
        if (fs) notes.push(TF('IIR: τ = {0}, cut-off fc = {1}; MA: first zero at {2}', 'IIR：τ = {0}、遮断周波数 fc = {1}、MA：最初の零点 {2}', tShow(tauS / fs), fShow(fs * -Math.log(1 - a) / (2 * Math.PI)), fShow(fs / N)));
        const pts = (arr) => arr.map((yy, i) => [i, yy]);
        const chart = lineChart([{ pts: pts(x), marks: true, c: 'c0', label: 'x', lk: 'n', r: 2.6, noline: false, dash: true }, { pts: pts(ma), c: 'c4', label: TF('MA({0})', 'MA({0})', N) }, { pts: pts(ir), c: 'c6', label: 'IIR α = ' + SN(a) }], { aria: T('Input and outputs', '入力と出力'), xl: 'n' });
        return { ans: TF('Last: MA {0}, IIR {1}', '最後：MA {0}、IIR {1}', SN(ma[ma.length - 1], 6), SN(ir[ir.length - 1], 6)), sub: TF('(τ ≈ {0} samples)', '（τ ≈ {0} 標本）', SN(tauS, 4)), note: notes.join(' · '), steps, blocks: [chart, table(head, rows.slice(0, 500))],
          answer: 'MA(' + N + ') ' + ma.map((t) => SN(t, 4)).join(' ') + '; IIR ' + ir.map((t) => SN(t, 4)).join(' '), table: { head, rows: rows.map((r) => r.cells), title: T('Moving average, IIR', '移動平均・IIR') } };
      } },
    { k: 'samp', label: T('Sampling, aliasing', '標本化・エイリアス'),
      fields: [['f', T('Signal frequency', '信号の周波数'), '7 kHz', {}], ['fs', T('Sampling frequency', '標本化周波数'), '8 kHz', {}]],
      ex: [[T('7 kHz at 8 kHz', '8 kHz で 7 kHz'), { f: '7 kHz', fs: '8 kHz' }], [T('Fast enough', '十分速い'), { f: '1 kHz', fs: '8 kHz' }], [T('Wagon wheel: 23 Hz at 24 fps', '車輪：24 fps で 23 Hz'), { f: '23 Hz', fs: '24 Hz' }], [T('CD audio', 'CD の音'), { f: '20 kHz', fs: '44.1 kHz' }]],
      hint: T('Sampling at fs can only show frequencies up to the Nyquist frequency fs/2; a higher frequency f looks like its alias |f − k·fs| (k the nearest whole number to f ÷ fs). So sample faster than twice the highest frequency, and filter out what is above fs/2 before the A/D (an anti-aliasing filter).', 'fs で標本化すると、ナイキスト周波数 fs/2 までしか表せません。それより高い周波数 f は、エイリアス |f − k·fs|（k は f ÷ fs にいちばん近い整数）に見えます。だから最高周波数の 2 倍より速く標本化し、A/D の前で fs/2 より上を取り除きます（アンチエイリアシングフィルター）。'),
      input: (v) => v.f + ' @ ' + v.fs,
      compute: async (v) => {
        if (!opt(v.f) || !opt(v.fs)) return null;
        const f = freqIn(v.f, T('Signal frequency', '信号の周波数')), fs = freqIn(v.fs, T('Sampling frequency', '標本化周波数'));
        if (!(fs > 0)) throw SetErr('{0}: more than 0', '{0}：0 より大きくしてください', T('Sampling frequency', '標本化周波数'));
        const k = Math.round(f / fs), fa = Math.abs(f - k * fs), ok = f < fs / 2;
        const steps = [TF('Nyquist: {0} ÷ 2 = {1}', 'ナイキスト周波数：{0} ÷ 2 = {1}', fShow(fs), fShow(fs / 2)), TF('k = round({0} ÷ {1}) = {2}; |{0} − {2} × {1}| = {3}', 'k = round({0} ÷ {1}) = {2}、|{0} − {2} × {1}| = {3}', fShow(f), fShow(fs), k, fShow(fa))];
        // the drawing: the signal, the samples, and the alias through the same samples
        const nS = 12, T1 = nS / fs, W = DW, Hh = 170, PL = 8, PR = W - 8, mid = 72, amp = 46;
        const X = (t) => PL + t / T1 * (PR - PL), Yv = (y) => mid - y * amp;
        const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('Signal, samples and alias', '信号・標本・エイリアス') });
        s.append(svg('line', { x1: PL, x2: PR, y1: mid, y2: mid, class: 'it-ch-h' }));
        const curve = (fr, cls, sign) => { const pts = []; const M = Math.min(2000, Math.max(200, Math.ceil(fr * T1 * 24))); for (let i = 0; i <= M; i++) { const t = T1 * i / M; pts.push(X(t).toFixed(1) + ' ' + Yv(sign * Math.sin(2 * Math.PI * fr * t)).toFixed(1)); } return svg('path', { d: 'M' + pts.join(' L'), class: cls }); };
        s.append(curve(f, 'it-ch-l c2', 1));
        if (!ok && fa > 0) { const sgn = Math.sin(2 * Math.PI * f / fs) * Math.sin(2 * Math.PI * fa / fs) >= 0 ? 1 : -1; s.append(curve(fa, 'it-ch-l c6 it-mgd-plan', sgn)); }
        for (let n = 0; n <= nS; n++) { const t = n / fs; s.append(svg('line', { x1: X(t), x2: X(t), y1: mid, y2: Yv(Math.sin(2 * Math.PI * f * t)), class: 'it-td-edge' }), svg('circle', { cx: X(t), cy: Yv(Math.sin(2 * Math.PI * f * t)), r: 3.4, class: 'it-ch-d c6' })); }
        let lx = PL, ly = 138;
        for (const [c, t, dash] of [['c2', TF('signal {0}', '信号 {0}', fShow(f))], ['c6', T('samples', '標本'), false]].concat(!ok && fa > 0 ? [['c6', TF('alias {0}', 'エイリアス {0}', fShow(fa)), true]] : [])) { const w = 20 + txtW(t, 10) + 10; if (lx + w > W - 4 && lx > PL) { lx = PL; ly += 14; } s.append(svg('line', { x1: lx, x2: lx + 14, y1: ly - 4, y2: ly - 4, class: 'it-ch-l ' + c + (dash ? ' it-mgd-plan' : '') }), svg('text', { x: lx + 18, y: ly, class: 'it-ch-t' }, t)); lx += w; }
        s.append(svg('text', { x: PL, y: 14, class: 'it-ch-t' }, TF('{0} samples = {1}', '標本 {0} 個 = {1}', nS, tShow(T1))));
        const ans = ok ? TF('{0} is below the Nyquist frequency {1}: kept', '{0} はナイキスト周波数 {1} より低い：そのまま表せる', fShow(f), fShow(fs / 2)) : TF('{0} looks like {1} (alias)', '{0} は {1} に見える（エイリアス）', fShow(f), fShow(fa));
        return { ans, sub: TF('(sample at more than {0})', '（{0} より速く標本化）', fShow(2 * f)), steps, blocks: [el('div', { class: 'it-tw' }, s)], answer: fShow(f) + ' @ ' + fShow(fs) + ' → ' + fShow(ok ? f : fa) };
      } },
    { k: 'pid', label: T('PID response', 'PID の応答'),
      fields: [['K', T('Plant gain K', 'プラントのゲイン K'), '2', {}], ['tau', T('Plant time constant τ', 'プラントの時定数 τ'), '5 s', {}], ['L', T('Dead time L', 'むだ時間 L'), '1 s', {}],
        ['kp', 'Kp', '1.2', {}], ['ki', 'Ki', '0.25', {}], ['kd', 'Kd', '0.5', {}], ['sp', T('Set point (step)', '目標値（ステップ）'), '1', {}], ['lim', T('Output limits (optional)', '出力の上下限（なくてもよい）'), '0..2', {}]],
      ex: [[T('PID', 'PID'), { K: '2', tau: '5 s', L: '1 s', kp: '1.2', ki: '0.25', kd: '0.5', sp: '1', lim: '0..2' }], [T('P only: an offset', 'P だけ：定常偏差'), { K: '2', tau: '5 s', L: '1 s', kp: '1.2', ki: '0', kd: '0', sp: '1', lim: '' }], [T('Too much gain', 'ゲインが大きすぎ'), { K: '2', tau: '5 s', L: '1 s', kp: '3', ki: '0.8', kd: '0', sp: '1', lim: '' }]],
      hint: T('The plant: τ·dy/dt = K·u(t − L) − y (first order with a dead time). The controller: u = Kp·e + Ki·∫e dt + Kd·de/dt, e = set point − y. P alone leaves an offset (steady-state error) of 1/(1 + Kp·K); the I term removes it but can overshoot; D damps. When the output is at its limit the integral stops (anti-windup). Simulated in small steps (Euler).', 'プラント：τ·dy/dt = K·u(t − L) − y（むだ時間つきの 1 次遅れ）。制御：u = Kp·e + Ki·∫e dt + Kd·de/dt、e = 目標値 − y。P だけでは定常偏差 1/(1 + Kp·K) が残り、I はそれを消しますが行き過ぎることがあり、D はおさえます。出力が上下限にある間は積分を止めます（アンチワインドアップ）。小さな刻みで計算します（オイラー法）。'),
      input: (v) => 'Kp ' + v.kp + ', Ki ' + v.ki + ', Kd ' + v.kd,
      compute: async (v) => {
        if (![v.K, v.tau, v.kp].every(opt)) return null;
        const K = num(v.K, 'K'), tau = timeIn(v.tau, 'τ'), L = opt(v.L) ? timeIn(v.L, 'L') : 0;
        if (!(tau > 0)) throw SetErr('{0}: more than 0', '{0}：0 より大きくしてください', 'τ');
        const Kp = num(v.kp, 'Kp'), Ki = opt(v.ki) ? num(v.ki, 'Ki') : 0, Kd = opt(v.kd) ? num(v.kd, 'Kd') : 0, sp = opt(v.sp) ? num(v.sp, T('Set point', '目標値')) : 1;
        let umin = -Infinity, umax = Infinity;
        if (opt(v.lim)) { const m = /^\s*([−-]?[\d.,]+)\s*(?:\.\.|〜|～)\s*([−-]?[\d.,]+)\s*$/.exec(v.lim); if (!m) throw SetErr('Limits: low..high (0..100)', '上下限：下..上（0..100）'); umin = num(m[1].replace('−', '-'), T('Output limits', '出力の上下限')); umax = num(m[2].replace('−', '-'), T('Output limits', '出力の上下限')); }
        const tEnd = Math.max(10 * tau, 20 * L, 1e-6), dt = Math.max(tEnd / 10000, Math.min(tau, L || tau) / 100);
        const out = pidSim({ K, tau, L, Kp, Ki, Kd, sp, dt, tEnd, umin, umax });
        const info = stepInfo(out, sp);
        const tail = out.slice(-Math.floor(out.length / 10)).map((p) => p[1]), diverge = !Number.isFinite(info.yEnd) || Math.abs(info.yEnd) > 1e6 || Math.max(...tail) - Math.min(...tail) > 0.05 * Math.max(Math.abs(sp), Math.abs(info.yEnd));
        const thin = (arr, k) => arr.filter((_, i) => i % k === 0 || i === arr.length - 1);
        const kk = Math.max(1, Math.floor(out.length / 400));
        const yPts = thin(out, kk).map((p) => [p[0], Math.max(-5 * Math.abs(sp), Math.min(5 * Math.abs(sp), p[1]))]), uPts = thin(out, kk).map((p) => [p[0], Math.max(-5 * Math.abs(sp), Math.min(5 * Math.abs(sp), p[2]))]);
        const pOnly = Ki === 0 && Kd === 0 ? null : pidSim({ K, tau, L, Kp, Ki: 0, Kd: 0, sp, dt, tEnd, umin, umax });
        const series = [{ pts: yPts, c: 'c2', label: T('output y', '出力 y') }, { pts: uPts, c: 'c4', label: T('control u', '操作量 u'), dash: true }];
        if (pOnly) series.push({ pts: thin(pOnly, kk).map((p) => [p[0], p[1]]), c: 'c0', label: T('P only', 'P だけ'), dash: true });
        const chart = lineChart(series, { hlines: [{ y: sp }], aria: T('Step response', 'ステップ応答'), xl: 't [s]', pl: 40 });
        const rows = [[T('Overshoot', '行き過ぎ量'), diverge ? '—' : SN(info.over * 100, 4) + ' %'], [T('Rise time (10 → 90 %)', '立ち上がり時間（10 → 90 %）'), info.rise === null || diverge ? '—' : tShow(info.rise)], [T('Settling time (±2 %)', '整定時間（±2 %）'), info.settle === null || diverge ? '—' : tShow(info.settle)],
          [T('Steady-state error', '定常偏差'), diverge ? '—' : SN(info.err, 4)], [T('Peak', 'ピーク'), SN(info.peak, 5) + ' @ ' + tShow(info.tPeak)]];
        const steps = [TF('Simulated {0} in steps of {1}', '{0} を {1} 刻みで計算', tShow(tEnd), tShow(dt)), TF('P only would leave 1 ÷ (1 + Kp·K) = {0} of the step', 'P だけならステップの 1 ÷ (1 + Kp·K) = {0} が残る', SN(1 / (1 + Kp * K), 5))];
        const ans = diverge ? T('Unstable: it does not settle', '不安定：整定しません') : TF('Overshoot {0}, settles in {1}', '行き過ぎ {0}、整定 {1}', SN(info.over * 100, 3) + ' %', info.settle === null ? '—' : tShow(info.settle));
        return { ans, sub: diverge ? '' : TF('(steady-state error {0})', '（定常偏差 {0}）', SN(info.err, 3)), steps, blocks: [chart, table([T('Quantity', '項目'), T('Value', '値')], rows)], answer: 'PID Kp ' + Kp + ' Ki ' + Ki + ' Kd ' + Kd + ': ' + ans, table: { head: [T('Quantity', '項目'), T('Value', '値')], rows, title: T('PID response', 'PID の応答') } };
      } }
  ];
  Q.add('emb', (arg) => H.modeTool('emb', T('Embedded, control and signals', '組込み・制御・信号'), MODES(), arg));
})();
