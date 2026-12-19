'use strict';
/* QCalc 2.0.0 (group 3, item 19) — queues, reliability, performance and networks: M/M/1, Erlang B and C (M/M/c), the availability of
 * series, parallel and k-out-of-n systems with their diagram (checked over all the states of the devices), MTBF and MTTR, CPI, MIPS and
 * the clock, the effective access time of caches, the average access time of disks, RAID (capacity, the blocks drawn, availability),
 * transfer times and line utilization, IPv4 subnets in binary, and the amount of data of images and video. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, svg, block, table, SetErr, eng, qty, show, showN, numIn } = H;
  Q._.sys = Q._.sys || {};
  const S = (x, d) => showN(x, d || 6);

  // ------------------------------------------------------------ exact fractions (BigInt) for decimals typed
  const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  const R = (n, d) => { d = d === undefined ? 1n : d; if (d === 0n) throw SetErr('t.division-by-0.bd3624', 'Division by 0', '0 で割っています'); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
  const ONE = R(1n), ZERO = R(0n);
  const add = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
  const mul = (a, b) => R(a.n * b.n, a.d * b.d), div = (a, b) => R(a.n * b.d, a.d * b.n);
  const pw = (a, k) => { let r = ONE; for (let i = 0; i < k; i++) r = mul(r, a); return r; };
  const num = (r) => { const s = Number(r.n) / Number(r.d); if (Number.isFinite(s)) return s; const k = r.n.toString().length - r.d.toString().length; return Number(r.n / 10n ** BigInt(Math.max(0, k - 15))) / Number(r.d) * 10 ** Math.max(0, k - 15); };
  // an internal decimal text ("0.95", "1e-3") as a fraction
  function rDec(s) {
    const m = /^(-?)(\d*)(?:\.(\d*))?(?:e([-+]?\d+))?$/i.exec(String(s).trim());
    if (!m || !(m[2] + (m[3] || ''))) throw SetErr('t.not-a-number.505a7b', 'Not a number: {0}', '数として読めません：{0}', s);
    let n = BigInt((m[2] || '0') + (m[3] || '')), d = 10n ** BigInt((m[3] || '').length);
    const e = Number(m[4] || 0);
    if (Math.abs(e) > 400) throw SetErr('t.too-large.b2eb6a', '{0}: too large', '{0}：大きすぎます', s);
    if (e > 0) n *= 10n ** BigInt(e); else if (e < 0) d *= 10n ** BigInt(-e);
    return R(m[1] ? -n : n, d);
  }
  // the decimal of a fraction when it ends (the denominator only 2s and 5s), else null
  function rDecStr(r) {
    let d = r.d, a = 0, b = 0;
    while (d % 2n === 0n) { d /= 2n; a++; }
    while (d % 5n === 0n) { d /= 5n; b++; }
    if (d !== 1n || Math.max(a, b) > 60) return null;
    const k = Math.max(a, b), q = (r.n < 0n ? -r.n : r.n) * 10n ** BigInt(k) / r.d;
    let s = q.toString();
    if (k) { s = s.padStart(k + 1, '0'); s = s.slice(0, s.length - k) + '.' + s.slice(s.length - k); s = s.replace(/\.?0+$/, ''); }
    return (r.n < 0n ? '-' : '') + s;
  }
  // a fraction shown: exact when it ends in up to 10 decimals (=), else ≈ with 10 digits
  const rs = (r, d) => { const s = rDecStr(r); return s !== null ? show(s, false) : showN(num(r), d || 10); };
  // a number typed (in the language of the page) as a fraction; % divides by 100; "9/10" as a fraction
  function rIn(t, what, o) {
    o = o || {};
    const s = String(t == null ? '' : t).trim();
    if (!s && o.empty !== undefined) return o.empty;
    const fr = /^(\d+)\s*\/\s*(\d+)$/.exec(s);
    let r = fr ? R(BigInt(fr[1]), BigInt(fr[2])) : rDec(numIn(s.replace(/\s*%$/, ''), what));
    if (/%$/.test(s)) r = div(r, R(100n));
    if (o.min !== undefined && num(r) < o.min) throw SetErr('t.at-least.814e2a', '{0}: at least {1}', '{0}：{1} 以上にしてください', what, S(o.min));
    if (o.max !== undefined && num(r) > o.max) throw SetErr('t.at-most.839543', '{0}: at most {1}', '{0}：{1} 以下にしてください', what, S(o.max));
    if (o.pos && !(r.n > 0n)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', what);
    return r;
  }
  const prIn = (t, what) => { const r = rIn(t, what); if (r.n < 0n || r.n > r.d) throw SetErr('t.a-probability-from-0-to-1-or.8883ac', '{0}: a probability from 0 to 1 (or %)', '{0}：確率は 0〜1（または %）です', what); return r; };
  const eqv = (t) => (/^≈/.test(t) ? t : '= ' + t);
  const pc = (x, d) => S(x * 100, d || 4) + ' %';
  // an efficiency: 80 %, 80 (more than 1: per cent) or 0.8; empty: 100 %
  const effIn = (t) => { const s = String(t || '').trim(); if (!s) return ONE; let r = rIn(s, T('t.efficiency.12c4ff', 'Efficiency', '伝送効率'), { pos: true }); if (!/%$/.test(s) && num(r) > 1) r = div(r, R(100n)); return r; };
  // units typed: Mbps as Mbit/s, KB as kB (1000 B), and Japanese words for time and data
  // (no change of the decimal sign here: qty() and numIn() do it)
  const unitFix = (t) => String(t || '').trim().replace(/ミリ秒/g, ' ms').replace(/マイクロ秒/g, ' µs').replace(/ナノ秒/g, ' ns').replace(/秒/g, ' s').replace(/分/g, ' min').replace(/時間/g, ' h').replace(/日/g, ' d')
    .replace(/バイト/g, ' B').replace(/ビット/g, ' bit').replace(/(?<![A-Za-z])([kKMGTP]?)bps\b/g, (m, p) => (p === 'K' ? 'k' : p) + 'bit/s').replace(/(?<![A-Za-z])K(B|bit)\b/g, 'k$1').replace(/\s+/g, ' ').trim();
  const hasU = (t) => /[a-zµ]/i.test(t);
  const qtyOr = async (t, u) => { try { return await qty(t, u); } catch (e) { return null; } };
  // a time in seconds shown in a fitting unit
  function tShow(s) {
    const a = Math.abs(s);
    if (a >= 3600) { const h = Math.floor(s / 3600), m = Math.floor((s - h * 3600) / 60), x = s - h * 3600 - m * 60; return S(s / 3600, 6) + ' h (' + h + ' h ' + m + ' min ' + S(x, 4).replace(/^≈ /, '') + ' s)'; }
    if (a >= 60) return S(s / 60, 6) + ' min (' + S(s, 6).replace(/^≈ /, '') + ' s)';
    if (a >= 1 || a === 0) return S(s, 6) + ' s';
    if (a >= 1e-3) return S(s * 1e3, 6) + ' ms';
    if (a >= 1e-6) return S(s * 1e6, 6) + ' µs';
    return S(s * 1e9, 6) + ' ns';
  }
  // bytes with the decimal (kB, MB …) and the binary (KiB, MiB …) units
  function bShow(b) {
    const x = typeof b === 'bigint' ? Number(b) : b;
    const u = (base, names) => { let k = 0, v = x; while (Math.abs(v) >= base && k < names.length - 1) { v /= base; k++; } return k ? S(v, 6) + ' ' + names[k] : ''; };
    const d = u(1000, ['B', 'kB', 'MB', 'GB', 'TB', 'PB', 'EB']), bi = u(1024, ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB']);
    return (typeof b === 'bigint' ? A.groupText(b.toString()) : S(x)) + ' B' + (d ? ' (' + d + ' = ' + bi + ')' : '');
  }
  // a large round number as m × 10ⁿ (n a multiple of 3), else all its digits
  const sup = (n) => String(n).replace(/[-0-9]/g, (c) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]);
  function big(x) {
    const a = Math.abs(x);
    if (!Number.isFinite(x) || a < 1e7) return S(x);
    const e = Math.floor(Math.log10(a) / 3) * 3, m = x / 10 ** e, mr = Number(m.toPrecision(4));
    return Math.abs(mr - m) > 1e-9 * Math.abs(m) ? S(x) : S(mr) + ' × 10' + sup(e);
  }
  const par = (t) => (/×/.test(t) ? '(' + t + ')' : t);
  const chooseC = (n, k) => { let r = 1n; for (let i = 0; i < k; i++) r = r * BigInt(n - i) / BigInt(i + 1); return r; };

  // ------------------------------------------------------------ a small chart (lines of points, one marked)
  function chart(series, o) {
    o = o || {};
    const W = 320, Hh = 170, L = 40, B = 22, all = series.flatMap((s) => s.pts);
    if (!all.length) return '';
    let x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0])), y0 = o.y0 !== undefined ? o.y0 : Math.min(...all.map((p) => p[1])), y1 = o.y1 !== undefined ? o.y1 : Math.max(...all.map((p) => p[1]));
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    const X = (x) => L + (x - x0) / (x1 - x0) * (W - L - 8), Y = (y) => Hh - B - (y - y0) / (y1 - y0) * (Hh - B - 8);
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': o.aria || T('t.chart.66c773', 'Chart', 'グラフ') });
    const lab = (x) => S(x, 3).replace(/^≈ /, '');
    s.append(svg('line', { x1: L, y1: Hh - B, x2: W - 6, y2: Hh - B, class: 'it-ch-ax' }), svg('line', { x1: L, y1: 6, x2: L, y2: Hh - B, class: 'it-ch-ax' }),
      svg('text', { x: L - 3, y: Y(y1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, lab(y1)), svg('text', { x: L - 3, y: Y(y0), 'text-anchor': 'end', class: 'it-ch-t' }, lab(y0)),
      svg('text', { x: L, y: Hh - 6, class: 'it-ch-t' }, lab(x0)), svg('text', { x: W - 8, y: Hh - 6, 'text-anchor': 'end', class: 'it-ch-t' }, lab(x1)));
    if (o.xl) s.append(svg('text', { x: (L + W) / 2, y: Hh - 6, 'text-anchor': 'middle', class: 'it-ch-t' }, o.xl));
    if (o.yl) s.append(svg('text', { x: L + 4, y: 14, class: 'it-ch-t' }, o.yl));
    series.forEach((sr, i) => {
      if (sr.pts.length > 1 && !sr.noline) s.append(svg('path', { d: sr.pts.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(Math.min(y1, Math.max(y0, p[1]))).toFixed(1)).join(' '), class: 'it-ch-l c' + (sr.c !== undefined ? sr.c : i) }));
      if (sr.marks) sr.pts.forEach((p) => s.append(svg('circle', { cx: X(p[0]), cy: Y(Math.min(y1, Math.max(y0, p[1]))), r: 4, class: 'it-ch-d c' + (sr.c !== undefined ? sr.c : i) })));
    });
    return el('div', { class: 'it-tw' }, s);
  }
  const linkBtn = (label, f) => el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: label + ' ›' }, f));

  // ------------------------------------------------------------ Erlang B (the recursion; stable for large c)
  function erlangB(c, a) { let b = 1; for (let k = 1; k <= c; k++) b = a * b / (k + a * b); return b; }
  const erlangC = (c, a) => { if (a >= c) return 1; const b = erlangB(c, a); return c * b / (c - a * (1 - b)); };

  // ------------------------------------------------------------ reliability: a system of devices
  // Writing: devices side by side are in series (a space or -), "|" puts in parallel, ( ) groups, k/n( … | … ) needs k of the n working;
  // a device: its availability (0.9 or 90 %) or a name whose value is given in the list (A=0.9). The same name twice: the same device.
  function relParse(src, vals) {
    const s = String(src || '');
    let i = 0, leaves = 0;
    const sp = () => { while (i < s.length && /[\s\-·×*→—]/.test(s[i])) i++; };
    const peek = () => { sp(); return s[i]; };
    const kofn = () => { sp(); const m = /^(\d+)\s*\/\s*(\d+)\s*\(/.exec(s.slice(i)); return m; };
    const leaf = (name, p, label) => { if (++leaves > 60) throw SetErr('t.up-to-devices.c7b022', 'Up to {0} devices', '装置は {0} 個までです', 60); return { t: 'leaf', name, p, label }; };
    function factor() {
      sp();
      const km = kofn();
      if (km) {
        i += km[0].length;
        const k = Number(km[1]), n = Number(km[2]);
        if (!(n >= 1 && n <= 12)) throw SetErr('t.k-n-n-from-1-to-12.d02bae', 'k/n: n from 1 to 12', 'k/n の n は 1〜12 です');
        if (!(k >= 1 && k <= n)) throw SetErr('t.k-from-1-to-n.4ca9a2', '{0}/{1}: k from 1 to n', '{0}/{1}：k は 1〜n です', k, n);
        const e = par();
        if (peek() !== ')') throw SetErr('t.is-missing.263273', '“)” is missing', '「)」がありません');
        i++;
        let kids = e.t === 'par' ? e.kids : [e];
        if (kids.length === 1 && n > 1) kids = Array.from({ length: n }, (z, j) => (kids[0].t === 'leaf' && kids[0].name ? leaf(kids[0].name + '#' + (j + 1), kids[0].p, kids[0].label) : kids[0].t === 'leaf' ? leaf(null, kids[0].p, kids[0].label) : kids[0]));
        if (kids.length !== n) throw SetErr('t.needs-devices-now.46f368', '{0}/{1}( … ) needs {1} devices (now {2})', '{0}/{1}( … ) には装置が {1} 個要ります（今 {2} 個）', k, n, kids.length);
        return { t: 'kofn', k, n, kids };
      }
      if (s[i] === '(') { i++; const e = par(); if (peek() !== ')') throw SetErr('t.is-missing.263273', '“)” is missing', '「)」がありません'); i++; return e; }
      const mn = /^\d+(?:[.,]\d+)?(?:\s*%)?/.exec(s.slice(i));
      if (mn) { i += mn[0].length; const p = prIn(mn[0], T('t.availability.681b5b', 'Availability', '稼働率')); return leaf(null, p, rs(p)); }
      const mw = /^[\p{L}_][\p{L}\p{N}_']*/u.exec(s.slice(i));
      if (mw) {
        i += mw[0].length;
        if (!vals.has(mw[0])) throw SetErr('t.no-value-for-add-0-9-to-the.3e20e4', 'No value for “{0}” (add {0}=0.9 to the list)', '「{0}」の値がありません（一覧に {0}=0.9 を足してください）', mw[0]);
        return leaf(mw[0], vals.get(mw[0]), rs(vals.get(mw[0])));
      }
      throw SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」のところが読めません', s.slice(i, i + 8) || '…');
    }
    function ser() {
      const kids = [];
      while (true) { const c = peek(); if (c === undefined || c === '|' || c === '∥' || c === ')') break; kids.push(factor()); }
      if (!kids.length) throw SetErr('t.a-device-is-missing-before.6300b5', 'A device is missing (before “|” or “)”, or at the end)', '装置がありません（「|」「)」の前か終わり）');
      return kids.length > 1 ? { t: 'ser', kids } : kids[0];
    }
    function par() {
      const kids = [ser()];
      while (peek() === '|' || peek() === '∥') { i++; kids.push(ser()); }
      return kids.length > 1 ? { t: 'par', kids } : kids[0];
    }
    if (!s.trim()) return null;
    const e = par();
    if (peek() !== undefined) throw SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」のところが読めません', s.slice(i, i + 8));
    return e;
  }
  function relVals(t) {
    const m = new Map();
    const parts = String(t || '').replace(/\s*=\s*/g, '=').split(A.commaMode() ? /[;\s]+/ : /[,;\s]+/).filter(Boolean);
    for (const p of parts) {
      const k = p.indexOf('=');
      if (k < 1) throw SetErr('t.values-write-them-as-a-0-9.c6d13e', 'Values: write them as A=0.9', '値は A=0.9 のように書いてください');
      m.set(p.slice(0, k), prIn(p.slice(k + 1), p.slice(0, k)));
    }
    return m;
  }
  const relSrc = (e) => e.t === 'leaf' ? (e.name ? e.name.replace(/#\d+$/, '') : e.label) : e.t === 'ser' ? e.kids.map((k) => (k.t === 'par' ? '(' + relSrc(k) + ')' : relSrc(k))).join(' ') : e.t === 'par' ? e.kids.map(relSrc).join(' | ') : e.k + '/' + e.n + '(' + e.kids.map(relSrc).join(' | ') + ')';
  // the availability by the formulas of the blocks, the steps from the inside out
  function relFormula(e, steps) {
    if (e.t === 'leaf') return e.p;
    const vs = e.kids.map((k) => relFormula(k, steps));
    let r;
    if (e.t === 'ser') { r = vs.reduce(mul, ONE); steps.push(TF('t.in-series.1c26b0', 'In series {0}: {1} = {2}', '直列 {0}：{1} = {2}', relSrc(e), vs.map((v) => rs(v)).join(' × '), rs(r))); }
    else if (e.t === 'par') { r = sub(ONE, vs.reduce((a, v) => mul(a, sub(ONE, v)), ONE)); steps.push(TF('t.in-parallel-1.b7e704', 'In parallel {0}: 1 − {1} = {2}', '並列 {0}：1 − {1} = {2}', '(' + relSrc(e) + ')', vs.map((v) => '(1 − ' + rs(v) + ')').join(' × '), rs(r))); }
    else {
      const same = vs.every((v) => v.n === vs[0].n && v.d === vs[0].d);
      if (same) {
        const p = vs[0], q = sub(ONE, p), terms = [];
        r = ZERO;
        for (let j = e.k; j <= e.n; j++) { const t = mul(R(chooseC(e.n, j)), mul(pw(p, j), pw(q, e.n - j))); r = add(r, t); terms.push('C(' + e.n + ',' + j + ')·' + rs(p) + (j > 1 ? '^' + j : '') + (e.n - j ? '·' + rs(q) + (e.n - j > 1 ? '^' + (e.n - j) : '') : '')); }
        steps.push(TF('t.of-working.a67b31', '{0} of {1} working: {2} = {3}', '{1} 台中 {0} 台以上が動く：{2} = {3}', e.k, e.n, terms.join(' + '), rs(r)));
      } else {
        // the distribution of the number working, one device at a time
        let dp = [ONE];
        for (const v of vs) { const nd = Array(dp.length + 1).fill(ZERO); dp.forEach((x, j) => { nd[j] = add(nd[j], mul(x, sub(ONE, v))); nd[j + 1] = add(nd[j + 1], mul(x, v)); }); dp = nd; }
        r = dp.slice(e.k).reduce(add, ZERO);
        steps.push(TF('t.of-working-p-at-least.1560ac', '{0} of {1} working ({2}): P(at least {0}) = {3}', '{1} 台中 {0} 台以上（{2}）：P({0} 台以上) = {3}', e.k, e.n, vs.map((v) => rs(v)).join(', '), rs(r)));
      }
    }
    return r;
  }
  // over all the states of the devices (each working or not): the exact availability, also when a device appears twice
  function relAll(e) {
    const comps = [], idx = new Map();
    let uid = 0;
    const names = [];
    const walk = (x) => { if (x.t === 'leaf') { const key = x.name || ('#' + (uid++)); if (!idx.has(key)) { idx.set(key, comps.length); comps.push(x.p); names.push(x.name ? x.name.replace(/#(\d+)$/, '$1') : '#' + (comps.length) + ' (' + x.label + ')'); } x.ci = idx.get(key); } else x.kids.forEach(walk); };
    walk(e);
    const N = comps.length;
    if (N > 20) return { N, r: null };
    const ok = (x, st) => x.t === 'leaf' ? !!(st >> x.ci & 1) : x.t === 'ser' ? x.kids.every((k) => ok(k, st)) : x.t === 'par' ? x.kids.some((k) => ok(k, st)) : x.kids.filter((k) => ok(k, st)).length >= x.k;
    if (N <= 12) {
      let r = ZERO;
      const list = [];
      for (let st = 0; st < 1 << N; st++) if (ok(e, st)) { let p = ONE; for (let j = 0; j < N; j++) p = mul(p, st >> j & 1 ? comps[j] : sub(ONE, comps[j])); r = add(r, p); if (N <= 6) list.push([st, p]); }
      return { N, r, exact: true, names, comps, list };
    }
    const f = comps.map(num);
    let r = 0;
    for (let st = 0; st < 1 << N; st++) if (ok(e, st)) { let p = 1; for (let j = 0; j < N; j++) p *= st >> j & 1 ? f[j] : 1 - f[j]; r += p; }
    return { N, rf: r };
  }
  // the diagram: boxes in series left to right, parallel ones stacked between two rails
  function relDraw(e) {
    const FS = 12, GAP = 16, VG = 8, RAIL = 14;
    const size = (x) => {
      if (x.t === 'leaf') { x.w = Math.max(40, H.txtW(x.name ? x.name.replace(/#\d+$/, '') + ' ' + x.label : x.label, FS) + 14); x.h = 26; }
      else if (x.t === 'ser') { x.kids.forEach(size); x.w = x.kids.reduce((s, k) => s + k.w, 0) + GAP * (x.kids.length - 1); x.h = Math.max(...x.kids.map((k) => k.h)); }
      else { x.kids.forEach(size); x.w = Math.max(...x.kids.map((k) => k.w)) + 2 * RAIL; x.h = x.kids.reduce((s, k) => s + k.h, 0) + VG * (x.kids.length - 1) + (x.t === 'kofn' ? 16 : 0); }
    };
    size(e);
    const W = e.w + 40, Hh = e.h + 12;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-rel', role: 'img', 'aria-label': T('t.reliability-block-diagram.14ad14', 'Reliability block diagram', '信頼性ブロック図') });
    const line = (x1, y1, x2, y2) => s.append(svg('line', { x1, y1, x2, y2, class: 'it-rel-l' }));
    const draw = (x, X, Y) => { // Y: the top
      const mid = Y + x.h / 2;
      if (x.t === 'leaf') {
        s.append(svg('rect', { x: X, y: Y, width: x.w, height: x.h, rx: 5, class: 'it-rel-b' }));
        const g = svg('text', { x: X + x.w / 2, y: Y + 17, 'text-anchor': 'middle', class: 'it-rel-t' });
        if (x.name) g.append(svg('tspan', { class: 'it-rel-n' }, x.name.replace(/#\d+$/, '') + ' '), svg('tspan', {}, x.label)); else g.textContent = x.label;
        s.append(g);
      } else if (x.t === 'ser') {
        let cx = X;
        x.kids.forEach((k, j) => { draw(k, cx, mid - k.h / 2); if (j < x.kids.length - 1) line(cx + k.w, mid, cx + k.w + GAP, mid); cx += k.w + GAP; });
      } else {
        const top = Y + (x.t === 'kofn' ? 16 : 0), xl = X + 4, xr = X + x.w - 4;
        if (x.t === 'kofn') s.append(svg('text', { x: X + 2, y: Y + 11, class: 'it-rel-k' }, x.k + '/' + x.n));
        let cy = top;
        const mids = [];
        x.kids.forEach((k) => { const kx = X + RAIL + (x.w - 2 * RAIL - k.w) / 2; draw(k, kx, cy); const m = cy + k.h / 2; mids.push(m); line(xl, m, kx, m); line(kx + k.w, m, xr, m); cy += k.h + VG; });
        line(xl, Math.min(mids[0], mid), xl, Math.max(mids[mids.length - 1], mid)); line(xr, Math.min(mids[0], mid), xr, Math.max(mids[mids.length - 1], mid));
        line(X, mid, xl, mid); line(xr, mid, X + x.w, mid);
      }
    };
    draw(e, 20, 6);
    const m = 6 + e.h / 2;
    line(4, m, 20, m); line(20 + e.w, m, W - 4, m);
    s.append(svg('circle', { cx: 4, cy: m, r: 3, class: 'it-rel-p' }), svg('circle', { cx: W - 4, cy: m, r: 3, class: 'it-rel-p' }));
    return el('div', { class: 'it-tw' }, s);
  }
  Object.assign(Q._.sys, { relParse: (s, v) => relParse(s, relVals(v)), relFormula, relAll, num, rDecStr, erlangB, erlangC });

  // ------------------------------------------------------------ IPv4
  function ipNum(s) {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(s).trim());
    if (!m) return null;
    const o = m.slice(1).map(Number);
    if (o.some((x) => x > 255)) return null;
    return ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3];
  }
  const ipStr = (n) => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255].join('.');
  const maskOf = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
  function ipIn(t) {
    const s = String(t || '').trim().replace(/\s+/g, ' ');
    if (!s) return null;
    const m = /^([\d.]+)\s*(?:\/\s*(\d{1,2})|[ /]\s*([\d.]+))?$/.exec(s);
    const ip = m ? ipNum(m[1]) : null;
    if (ip === null) throw SetErr('t.not-an-ipv4-address-as-192.1cb6c2', 'Not an IPv4 address: {0} (as 192.168.10.77/26)', 'IPv4 アドレスとして読めません：{0}（192.168.10.77/26 のように）', H.clipT(s, 24));
    let p;
    if (m[2] !== undefined) { p = Number(m[2]); if (p > 32) throw SetErr('t.the-prefix-length-is-0-to-32.f80246', 'The prefix length is 0 to 32', 'プレフィックス長は 0〜32 です'); }
    else if (m[3] !== undefined) {
      const mk = ipNum(m[3]);
      if (mk === null) throw SetErr('t.not-a-subnet-mask.8bbe8a', 'Not a subnet mask: {0}', 'サブネットマスクとして読めません：{0}', m[3]);
      const inv = ~mk >>> 0;
      if ((inv & (inv + 1)) !== 0) throw SetErr('t.the-1s-of-a-mask-must-be.a1fd65', 'The 1s of a mask must be together on the left: {0}', 'マスクの 1 は左に続けて並べます：{0}', m[3]);
      p = 32 - Math.round(Math.log2(inv + 1));
    } else throw SetErr('t.add-the-prefix-26-or-the.831892', 'Add the prefix (/26) or the mask (255.255.255.192)', 'プレフィックス（/26）かマスク（255.255.255.192）を付けてください');
    return { ip, p };
  }
  function ipInfo(ip, p) {
    const mask = maskOf(p), net = (ip & mask) >>> 0, bc = (net | (~mask >>> 0)) >>> 0;
    const hosts = p >= 31 ? 2 ** (32 - p) : 2 ** (32 - p) - 2;
    const first = p >= 31 ? net : net + 1, last = p >= 31 ? bc : bc - 1;
    return { mask, net, bc, hosts, first, last };
  }
  Object.assign(Q._.sys, { ipIn, ipInfo, ipStr });
  // the 32 bits, the network part marked
  function bits(n, p) {
    const box = el('span', { class: 'it-ipb' });
    for (let i = 0; i < 32; i++) {
      if (i && i % 8 === 0) box.append(el('span', { class: 'it-ipd', text: '.' }));
      box.append(el('span', { class: i < p ? 'it-ipn' : 'it-iph', text: String(n >>> (31 - i) & 1) }));
    }
    return box;
  }

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'mm1', label: 'M/M/1',
      fields: [['lam', T('t.arrivals-per-unit-time-6-h.adea35', 'Arrivals: λ per unit time (6/h) or the mean interval (10 min)', '到着：単位時間あたり λ（6/h）か平均到着間隔（10 min）'), '6/h', {}], ['ts', T('t.mean-service-time-ts.33a245', 'Mean service time Ts', '平均サービス時間 Ts'), '6 min', {}]],
      ex: [[T('t.counter.f40180', 'Counter', '窓口'), { lam: '6/h', ts: '6 min' }], [T('t.interval-given.62b173', 'Interval given', '到着間隔で'), { lam: '10 min', ts: '8 min' }], [T('t.printer.058303', 'Printer', 'プリンター'), { lam: '30/h', ts: '90 s' }], [T('t.no-units.79d24b', 'No units', '単位なし'), { lam: '0.5', ts: '1.6' }]],
      hint: T('t.one-server-random-arrivals.88c780', 'One server, random arrivals and service (exponential). ρ = λ × Ts (utilization, below 1). Mean wait in the queue Wq = ρ/(1 − ρ) × Ts; time in the system W = Wq + Ts; people waiting Lq = ρ²/(1 − ρ), in the system L = ρ/(1 − ρ). Near ρ = 1 the wait grows without limit. Give both with units (6/h, 6 min) or both without (the same unit of time).', '窓口 1 つ、到着とサービスがランダム（指数分布）。ρ = λ × Ts（利用率、1 未満）。待ち時間 Wq = ρ/(1 − ρ) × Ts、応答時間（系内時間）W = Wq + Ts、待ち行列の長さ Lq = ρ²/(1 − ρ)、系内の人数 L = ρ/(1 − ρ)。ρ が 1 に近いと待ち時間は限りなく延びます。2 つとも単位付き（6/h、6 min）か、2 つとも単位なし（同じ時間の単位）で入れてください。'),
      input: (v) => 'λ: ' + v.lam + ', Ts: ' + v.ts,
      compute: async (v, ctx) => {
        const lt = unitFix(v.lam), tt = unitFix(v.ts);
        if (!lt || !tt) return null;
        if (hasU(lt) !== hasU(tt)) throw SetErr('t.give-both-with-units-6-h-and.30fed9', 'Give both with units (6/h and 6 min), or both without', '2 つとも単位付き（6/h と 6 min）か、2 つとも単位なしにしてください');
        if (/[;{}[\]]/.test(lt + tt) || lt.length > 40 || tt.length > 40) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', lt.length > 40 ? lt : tt);
        let rhoE, u = '', byInterval = false;
        if (hasU(tt)) {
          if (!(await qtyOr(tt, 's'))) throw SetErr('t.ts-a-time-6-min.d6084e', 'Ts: a time (6 min)', 'Ts は時間です（6 min）');
          if (await qtyOr(lt, 's')) { byInterval = true; rhoE = '((' + A.toInternal(tt) + ')/(' + A.toInternal(lt) + '))'; }
          else if (await qtyOr(lt, 'Hz')) rhoE = '((' + A.toInternal(lt) + ')*(' + A.toInternal(tt) + '))';
          else throw SetErr('t.per-a-time-6-h-or-a-time-10.6ec0c5', 'λ: per a time (6/h) or a time (10 min)', 'λ は「時間あたり」（6/h）か時間（10 min）です');
          const um = /(ms|µs|s|min|h|d)\s*$/.exec(tt);
          u = um ? um[1] : 's';
        } else rhoE = '((' + numIn(lt, 'λ', { min: 0 }) + ')*(' + numIn(tt, 'Ts', { min: 0 }) + '))';
        const tsE = u ? '((' + A.toInternal(tt) + ')/(1 ' + u + '))' : '(' + numIn(tt, 'Ts') + ')';
        const rho = await eng(rhoE);
        if (ctx.stale()) return null;
        if (!rho) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', lt);
        const r = Number(rho.v);
        if (!(r > 0)) throw SetErr('t.must-be-more-than-0.6dc336', 'ρ must be more than 0', 'ρ は 0 より大きくしてください');
        if (r >= 1) throw SetErr('t.1-the-queue-grows-without.f7e322', 'ρ = {0} ≥ 1: the queue grows without end (more servers or faster service)', 'ρ = {0} ≥ 1：行列は限りなく延びます（窓口を増やすかサービスを速く）', show(rho.v, rho.approx));
        const [wq, w, ts, L, Lq] = await Promise.all([eng(rhoE + '/(1-' + rhoE + ')*' + tsE), eng(tsE + '/(1-' + rhoE + ')'), eng(tsE), eng(rhoE + '/(1-' + rhoE + ')'), eng(rhoE + '^2/(1-' + rhoE + ')')]);
        if (ctx.stale() || !wq || !w || !ts) return null;
        const U = u ? ' ' + u : '', R_ = show(rho.v, rho.approx);
        const pts = []; for (let x = 0; x <= 0.951; x += 0.01) pts.push([x, 1 / (1 - x)]);
        // (exact when ρ is: 0.4 × 0.6³ = 0.0864)
        const rr = rho.approx ? null : rDec(rho.v), om = rr ? rs(sub(ONE, rr)) : S(1 - r);
        const tblRows = Array.from({ length: 8 }, (z, n) => [String(n), rr ? rs(mul(sub(ONE, rr), pw(rr, n))) : S((1 - r) * r ** n, 5)]);
        tblRows.push(['≥ 8', rr ? rs(pw(rr, 8)) : S(r ** 8, 5)]);
        return { ans: 'Wq = ' + show(wq.v, wq.approx) + U, sub: '(W = ' + show(w.v, w.approx) + U + ', ρ = ' + R_ + ')',
          note: TF('t.people-waiting-lq-in-the.a90485', 'People waiting Lq = {0}, in the system L = {1}; the probability of waiting = ρ', '待っている人数 Lq = {0}、系内の人数 L = {1}、待たされる確率 = ρ', show(Lq.v, Lq.approx), show(L.v, L.approx)),
          steps: [byInterval ? TF('t.ts-the-mean-interval.baf0b5', 'ρ = Ts ÷ the mean interval = {0} ÷ {1} = {2}', 'ρ = Ts ÷ 平均到着間隔 = {0} ÷ {1} = {2}', v.ts, v.lam, R_) : TF('t.ts.8aa29e', 'ρ = λ × Ts = {0} × {1} = {2}', 'ρ = λ × Ts = {0} × {1} = {2}', v.lam, v.ts, R_),
            TF('t.wq-1-ts.c057df', 'Wq = ρ/(1 − ρ) × Ts = {0}/{1} × {2} = {3}', 'Wq = ρ/(1 − ρ) × Ts = {0}/{1} × {2} = {3}', R_, om, show(ts.v, ts.approx) + U, show(wq.v, wq.approx) + U),
            TF('t.w-wq-ts.4e20cd', 'W = Wq + Ts = {0} + {1} = {2}', 'W = Wq + Ts = {0} + {1} = {2}', show(wq.v, wq.approx), show(ts.v, ts.approx), show(w.v, w.approx) + U)],
          blocks: [chart([{ pts, c: 2 }, { pts: [[r, 1 / (1 - r)]], marks: true, noline: true, c: 6 }], { y0: 0, y1: 20, xl: 'ρ', yl: 'W / Ts', aria: T('t.time-in-the-system-against.aa996e', 'Time in the system against ρ', 'ρ と応答時間') }),
            table([T('t.people-in-the-system.0052cd', 'People in the system', '系内の人数'), T('t.probability.d9fdae', 'Probability', '確率')], tblRows)],
          answer: 'M/M/1 ρ = ' + R_ + ': Wq = ' + show(wq.v, wq.approx) + U + ', W = ' + show(w.v, w.approx) + U };
      } },
    { k: 'erl', label: T('t.erlang-b-c.987534', 'Erlang B, C', 'アーラン B・C'),
      fields: [['a', T('t.traffic-a-in-erlangs.9bbab6', 'Traffic A in erlangs (= arrivals × mean holding time, e.g. 120/h × 5 min)', '呼量 A（アーラン）（= 到着数 × 平均保留時間、120/h × 5 min など）'), '10', {}], ['c', T('t.lines-servers-c.ed3722', 'Lines (servers) c', '回線数（窓口数）c'), '12', { mode: 'numeric' }],
        ['tgt', T('t.target-loss-rate-to-find-c.ef8a7d', 'Target loss rate (to find c)', '目標の呼損率（c を求める）'), '1 %', {}], ['ts', T('t.mean-holding-time-for-the.9ef8cc', 'Mean holding time (for the wait, M/M/c)', '平均保留時間（待ち時間、M/M/c）'), '', {}]],
      ex: [[T('t.call-centre.8f9463', 'Call centre', 'コールセンター'), { a: '10', c: '12', tgt: '1 %', ts: '3 min' }], [T('t.from-and-time.82f7dd', 'From λ and time', 'λ と時間から'), { a: '120/h × 5 min', c: '14', tgt: '0.5 %', ts: '5 min' }], [T('t.small.c74fd9', 'Small', '小さい'), { a: '2', c: '3', tgt: '', ts: '' }]],
      hint: T('t.erlang-b-the-share-of-calls.74c902', 'Erlang B: the share of calls lost when all c lines are busy (no queue): B(c, A) = (Aᶜ/c!) ÷ Σₖ₌₀ᶜ Aᵏ/k!, worked by B(k) = A·B(k−1) ÷ (k + A·B(k−1)). Erlang C: the probability of waiting when calls queue (M/M/c, A < c): C = c·B ÷ (c − A(1 − B)); mean wait Wq = C × Ts ÷ (c − A).', 'アーラン B 式：c 回線がすべてふさがると呼が失われる（待たない）ときの呼損率 B(c, A) = (Aᶜ/c!) ÷ Σₖ₌₀ᶜ Aᵏ/k!（B(k) = A・B(k−1) ÷ (k + A・B(k−1)) で計算）。アーラン C 式：待つとき（M/M/c、A < c）の待たされる確率 C = c・B ÷ (c − A(1 − B))、平均待ち時間 Wq = C × Ts ÷ (c − A)。'),
      input: (v) => 'A = ' + v.a + ', c = ' + v.c,
      compute: async (v, ctx) => {
        const at = unitFix(v.a).replace(/×/g, '*');
        if (!at) return null;
        let a;
        if (hasU(at)) { if (at.length > 40 || /[;{}[\]]/.test(at)) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', at); const r = await eng(A.toInternal(at)); if (!r) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', at); a = Number(r.v); }
        else a = Number(numIn(at, 'A'));
        if (!(a > 0 && a <= 5000)) throw SetErr('t.a-more-than-0-at-most.338147', 'A: more than 0, at most {0}', 'A は 0 より大きく {0} 以下です', 5000);
        const c = String(v.c).trim() ? Number(numIn(v.c, 'c', { int: true, min: 1, max: 10000 })) : null;
        const tgt = String(v.tgt || '').trim() ? num(prIn(v.tgt, T('t.target.61ad50', 'Target', '目標'))) : null;
        let tsS = null;
        if (String(v.ts || '').trim()) { const t = unitFix(v.ts); const q = hasU(t) ? await qty(t, 's') : { v: numIn(t, 'Ts') }; tsS = Number(q.v); }
        let cNeed = null;
        if (tgt !== null && tgt > 0) { let b = 1; for (let k = 1; k <= 20000; k++) { b = a * b / (k + a * b); if (b <= tgt) { cNeed = k; break; } } }
        if (c === null && cNeed === null) return null;
        const cc = c || cNeed, B = erlangB(cc, a), C = erlangC(cc, a);
        const chk = cc <= 300 ? await eng('(' + a + '^' + cc + '/' + cc + '!)/sum(' + a + '^x/x!;0;' + cc + ';x)') : null;
        if (ctx.stale()) return null;
        const lo = Math.max(1, Math.min(cc, cNeed || cc) - 3), hi = Math.min(Math.max(cc, cNeed || cc) + 3, lo + 40);
        const rows = []; for (let k = lo; k <= hi; k++) { const b = erlangB(k, a); rows.push({ cells: [String(k), S(b, 5) + ' (' + pc(b, 3) + ')', a < k ? S(erlangC(k, a), 5) : '—'], cls: k === cc ? 'sel' : (k === cNeed ? 'it-ok' : '') }); }
        const notes = [];
        if (cNeed !== null) notes.push(TF('t.lines-needed-for-a-loss-rate.07b0fc', 'Lines needed for a loss rate of at most {0}: {1}', '呼損率 {0} 以下に要る回線数：{1}', pc(tgt, 4), cNeed));
        if (a < cc) notes.push(TF('t.erlang-c-waiting-m-m-c.9321fc', 'Erlang C (waiting, M/M/c): {0}', 'アーラン C（待たされる確率、M/M/c）：{0}', S(C, 5)) + (tsS !== null ? ' · ' + TF('t.mean-wait-wq.b1c496', 'mean wait Wq = {0}', '平均待ち時間 Wq = {0}', tShow(C * tsS / (cc - a))) : ''));
        else notes.push(TF('t.a-c-with-a-queue-m-m-c-the.a7008b', 'A ≥ c: with a queue (M/M/c) the wait grows without end', 'A ≥ c：待つとき（M/M/c）は待ち行列が限りなく延びます'));
        if (chk) notes.push(TF('t.the-engine-b.e351a1', 'The engine: B = {0}', 'エンジン：B = {0}', show(chk.v, chk.approx)));
        return { ans: 'B = ' + S(B, 6), sub: '(' + pc(B, 4) + '; c = ' + cc + ', A = ' + S(a) + ' erl)', note: notes.join(' · '),
          steps: [TF('t.b-0-1-b-k-a-b-k-1-k-a-b-k-1.f8614e', 'B(0) = 1; B(k) = A·B(k−1) ÷ (k + A·B(k−1)), A = {0}', 'B(0) = 1、B(k) = A・B(k−1) ÷ (k + A・B(k−1))、A = {0}', S(a)), TF('t.b-1-b-2-b.08990b', 'B(1) = {0}, B(2) = {1}, …, B({2}) = {3}', 'B(1) = {0}、B(2) = {1}、…、B({2}) = {3}', S(erlangB(1, a), 5), S(erlangB(2, a), 5), cc, S(B, 6))],
          blocks: [table(['c', 'B (' + T('t.loss.c9279f', 'loss', '呼損') + ')', 'C (' + T('t.wait.daaad3', 'wait', '待ち') + ')'], rows)], answer: 'Erlang B(c = ' + cc + ', A = ' + S(a) + ') ' + eqv(S(B, 6)) + (cNeed !== null ? '; c for ≤ ' + pc(tgt, 4) + ': ' + cNeed : ''),
          table: { head: ['c', 'B', 'C'], rows: rows.map((r) => r.cells), title: 'Erlang A = ' + S(a) } };
      } },
    { k: 'rel', label: T('t.availability-of-systems.3f6e79', 'Availability of systems', 'システムの稼働率'),
      fields: [['s', T('t.system-space-series-parallel.88790e', 'System (space: series, |: parallel, 2/3( … ): 2 of 3)', 'システム（空白：直列、|：並列、2/3( … )：3 台中 2 台）'), '0.9 (0.8 | 0.8) 0.95', { signs: [['|', T('t.parallel.afc129', 'Parallel', '並列')], ['( )', T('t.brackets.19ab36', 'Brackets', 'かっこ')], ['2/3(', T('t.2-of-3.8ef5cc', '2 of 3', '3 台中 2 台')], ['%', '%']] }],
        ['vals', T('t.values-of-names-a-0-9-b-0-95.e86672', 'Values of names (A=0.9 B=0.95)', '名前の値（A=0.9 B=0.95）'), '', {}]],
      ex: [[T('t.series-and-parallel.5e2122', 'Series and parallel', '直列と並列'), { s: '0.9 (0.8 | 0.8) 0.95', vals: '' }], [T('t.names.2b7c08', 'Names', '名前で'), { s: 'Web (AP1 | AP2) DB', vals: 'Web=0.99 AP1=0.95 AP2=0.95 DB=0.999' }], ['2/3', { s: '2/3(0.9)', vals: '' }],
        [T('t.same-device-twice.d2bf13', 'Same device twice', '同じ装置が 2 か所'), { s: '(A B | A C)', vals: 'A=0.9 B=0.8 C=0.7' }], [T('t.duplicated-pairs.db9173', 'Duplicated pairs', '二重化の組'), { s: '(0.9 0.9 | 0.9 0.9)', vals: '' }]],
      hint: T('t.in-series-every-device-must.fbbf4b', 'In series every device must work: A = A₁ × A₂. In parallel one is enough: A = 1 − (1 − A₁)(1 − A₂). k of n: at least k of the n work, Σ C(n, i)·pⁱ·(1 − p)ⁿ⁻ⁱ for i ≥ k. Worked from the inside out; the answer is checked over all the states of the devices (each working or not). A name used twice is the same device: then only the check over all the states is right.', '直列はすべて動く必要があります：A = A₁ × A₂。並列は 1 つ動けばよい：A = 1 − (1 − A₁)(1 − A₂)。n 台中 k 台：k 台以上動く確率 Σ C(n, i)・pⁱ・(1 − p)ⁿ⁻ⁱ（i ≥ k）。内側から順に計算し、答えは装置のすべての状態（動く・止まる）で確かめます。同じ名前は同じ装置です。そのときは、すべての状態で調べた値だけが正しい値です。'),
      input: (v) => v.s + (String(v.vals || '').trim() ? ' (' + v.vals + ')' : ''),
      compute: async (v) => {
        const e = relParse(v.s, relVals(v.vals));
        if (!e) return null;
        const steps = [], f = relFormula(e, steps), all = relAll(e);
        const names = new Map(); const cnt = (x) => { if (x.t === 'leaf') { if (x.name && !/#\d+$/.test(x.name)) names.set(x.name, (names.get(x.name) || 0) + 1); } else x.kids.forEach(cnt); }; cnt(e);
        const shared = Array.from(names).filter(([, n]) => n > 1).map(([k]) => k);
        let ans, note;
        if (shared.length) {
          if (all.r === undefined && all.rf === undefined) throw SetErr('t.up-to-different-devices-when.4be0c4', 'Up to {0} different devices when one appears twice', '同じ装置が 2 か所にあるときは、違う装置は {0} 個までです', 20);
          ans = all.r ? rs(all.r) : S(all.rf, 10);
          note = TF('t.appears-more-than-once-the.3bc00b', '{0} appears more than once (the same device): the formulas of the blocks would give {1}, which is wrong here; over all {2} states of the {3} devices: {4}', '{0} が 2 か所以上にあります（同じ装置）：ブロックの式では {1} となり、ここでは誤りです。{3} 個の装置の全 {2} 状態で調べると {4}', shared.join(', '), rs(f), 2 ** all.N, all.N, ans);
          // the steps: the states in which the system works, each with its probability
          steps.length = 0;
          steps.push(TF('t.over-all-2-states-it-works.13c73b', 'Over all 2^{0} = {1} states, it works in {2}:', '全 2^{0} = {1} 状態のうち、動くのは {2} 状態：', all.N, 2 ** all.N, all.list ? all.list.length : '…'));
          for (const [st, p] of all.list || []) steps.push(all.names.map((nm, j) => nm + (st >> j & 1 ? ' ✓' : ' ✗')).join(' ') + ': ' + all.names.map((nm, j) => rs(st >> j & 1 ? all.comps[j] : sub(ONE, all.comps[j]))).join(' × ') + ' = ' + rs(p));
          steps.push(TF('t.sum.a8f3e1', 'Sum = {0}', '合計 = {0}', ans));
        } else {
          ans = rs(f);
          const okc = all.r ? all.r.n === f.n && all.r.d === f.d : all.rf !== undefined ? Math.abs(all.rf - num(f)) < 1e-12 : null;
          note = okc === null ? TF('t.not-checked-over-all-states.27ab69', 'Not checked over all states (more than {0} devices)', 'すべての状態では確かめていません（装置が {0} 個より多い）', 20) : okc ? TF('t.checked-over-all-states-of.4dfcfd', 'Checked over all {0} states of the {1} devices', '{1} 個の装置の全 {0} 状態で確かめました', 2 ** all.N, all.N) : 'CHECK FAILED';
        }
        return { ans: T('t.availability.681b5b', 'Availability', '稼働率') + ' = ' + ans, sub: '(' + pc(shared.length ? (all.r ? num(all.r) : all.rf) : num(f), 6) + ')', note, steps, stepsTitle: shared.length ? T('t.over-all-the-states.987828', 'Over all the states', 'すべての状態で') : T('t.from-the-inside-out.fc1605', 'From the inside out', '内側から順に'),
          blocks: [relDraw(e)], answer: T('t.availability.681b5b', 'Availability', '稼働率') + ' ' + relSrc(e) + ' ' + eqv(ans) };
      } },
    { k: 'mtbf', label: 'MTBF, MTTR',
      fields: [['mtbf', T('t.mtbf-hours-several-devices.d220e9', 'MTBF (hours; several: devices in series)', 'MTBF（時間、複数なら直列の装置）'), '980', {}], ['mttr', T('t.mttr-hours.9d01d1', 'MTTR (hours)', 'MTTR（時間）'), '20', {}], ['t', T('t.time-for-the-reliability-r-t.441251', 'Time for the reliability R(t) (hours, optional)', '信頼度 R(t) の時間（時間、なくてもよい）'), '100', {}],
        ['log', T('t.or-a-record-hours-up-and.d5cae8', 'Or a record: hours up and hours down, a line each', 'または記録：動いた時間と止まった時間（1 行に 1 回）'), '', { multi: true, rows: 3 }]],
      ex: [[T('t.one-device.71b9db', 'One device', '装置 1 台'), { mtbf: '980', mttr: '20', t: '100', log: '' }], [T('t.two-in-series.84e3e6', 'Two in series', '2 台を直列'), { mtbf: '1000 4000', mttr: '10 20', t: '', log: '' }], [T('t.from-a-record.6b33ee', 'From a record', '記録から'), { mtbf: '', mttr: '', t: '', log: '400 6\n310 4\n520 8\n290 2' }]],
      hint: T('t.availability-mtbf-mtbf-mttr.73af9c', 'Availability = MTBF ÷ (MTBF + MTTR) (MTBF: mean time between failures, MTTR: mean time to repair). Failure rate λ = 1/MTBF; the reliability for a time t (no failure from 0 to t) R(t) = e^(−λt). In series the failure rates add: λ = Σ 1/MTBFᵢ, and the availabilities multiply. A year: 365 days = 8,760 hours.', '稼働率 = MTBF ÷ (MTBF + MTTR)（MTBF：平均故障間隔、MTTR：平均修理時間）。故障率 λ = 1/MTBF、時間 t の信頼度（0〜t に故障しない確率）R(t) = e^(−λt)。直列では故障率が足し算になり（λ = Σ 1/MTBFᵢ）、稼働率は掛け算になります。1 年は 365 日 = 8,760 時間。'),
      input: (v) => (String(v.log || '').trim() ? H.oneLine(v.log) : 'MTBF ' + v.mtbf + ', MTTR ' + v.mttr),
      compute: async (v, ctx) => {
        let bs, rs_;
        const steps = [];
        if (String(v.log || '').trim()) {
          const L = H.lines(v.log, 1000).map((l, i) => { const p = H.numList(l, T('t.record.1c5413', 'Record', '記録'), 2); if (p.length !== 2) throw SetErr('t.line-hours-up-and-hours-down.42d84a', 'Line {0}: hours up and hours down', '{0} 行目：動いた時間と止まった時間', i + 1); return p.map((x) => rDec(String(x))); });
          const up = L.reduce((s, x) => add(s, x[0]), ZERO), dn = L.reduce((s, x) => add(s, x[1]), ZERO), n = R(BigInt(L.length));
          bs = [div(up, n)]; rs_ = [div(dn, n)];
          steps.push(TF('t.mtbf-h-h.9e70ec', 'MTBF = {0} h ÷ {1} = {2} h', 'MTBF = {0} h ÷ {1} 回 = {2} h', rs(up), L.length, rs(bs[0])), TF('t.mttr-h-h.377e4c', 'MTTR = {0} h ÷ {1} = {2} h', 'MTTR = {0} h ÷ {1} 回 = {2} h', rs(dn), L.length, rs(rs_[0])));
        } else {
          const p = (t, nm) => String(t || '').trim().split(A.commaMode() ? /[;\s]+/ : /[,;\s]+/).filter(Boolean).map((x) => rIn(x, nm, { pos: true }));
          bs = p(v.mtbf, 'MTBF'); rs_ = p(v.mttr, 'MTTR');
          if (!bs.length || !rs_.length) return null;
          if (bs.length > 50) throw SetErr('t.up-to-devices.c7b022', 'Up to {0} devices', '装置は {0} 個までです', 50);
          if (rs_.length === 1 && bs.length > 1) rs_ = bs.map(() => rs_[0]);
          if (rs_.length !== bs.length) throw SetErr('t.as-many-mttrs-as-mtbfs-or.8acd12', 'As many MTTRs as MTBFs (or one for all)', 'MTTR は MTBF と同じ数（または 1 つ）にしてください');
        }
        const As = bs.map((b, i) => div(b, add(b, rs_[i])));
        As.forEach((a, i) => steps.push(TF('t.a-mtbf-mtbf-mttr.01b081', 'A{0} = MTBF ÷ (MTBF + MTTR) = {1} ÷ ({1} + {2}) = {3}', 'A{0} = MTBF ÷ (MTBF + MTTR) = {1} ÷ ({1} + {2}) = {3}', As.length > 1 ? String(i + 1) : '', rs(bs[i]), rs(rs_[i]), rs(a))));
        const Atot = As.reduce(mul, ONE), lam = bs.reduce((s, b) => add(s, div(ONE, b)), ZERO), mtbfS = div(ONE, lam);
        if (As.length > 1) steps.push(TF('t.in-series-a-per-hour-mtbf-1.c79fd4', 'In series: A = {0} = {1}; λ = {2} per hour, MTBF = 1/λ = {3} h', '直列：A = {0} = {1}、λ = {2}（1 時間あたり）、MTBF = 1/λ = {3} h', As.map((a) => rs(a)).join(' × '), rs(Atot), rs(lam), rs(mtbfS)));
        const down = mul(sub(ONE, Atot), R(8760n));
        steps.push(TF('t.down-a-year-1-8-760-h-h.2d1923', 'Down a year: (1 − {0}) × 8,760 h = {1} h', '1 年の停止時間：(1 − {0}) × 8,760 h = {1} h', rs(Atot), rs(down)));
        let rt = null;
        if (String(v.t || '').trim()) {
          const t = rIn(v.t, 't', { min: 0 });
          rt = await eng('exp(-(' + rDecStr(t) + ')*(' + lam.n + ')/(' + lam.d + '))');
          if (ctx.stale()) return null;
          if (rt) steps.push(TF('t.r-h-e-t-e.f507f2', 'R({0} h) = e^(−λt) = e^(−{0}/{1}) = {2}', 'R({0} h) = e^(−λt) = e^(−{0}/{1}) = {2}', rs(t), rs(mtbfS), show(rt.v, rt.approx)));
        }
        return { ans: T('t.availability.681b5b', 'Availability', '稼働率') + ' = ' + rs(Atot), sub: '(' + pc(num(Atot), 6) + ')',
          note: [TF('t.down-a-year.015a2a', 'Down {0} a year', '1 年に {0} 停止', tShow(num(down) * 3600)), As.length > 1 ? TF('t.mtbf-of-the-series-h.f03dc5', 'MTBF of the series: {0} h', '直列の MTBF：{0} h', rs(mtbfS)) : '', rt ? TF('t.reliability-r-t.670601', 'Reliability R(t) = {0}', '信頼度 R(t) = {0}', show(rt.v, rt.approx)) : ''].filter(Boolean).join(' · '),
          steps, answer: T('t.availability.681b5b', 'Availability', '稼働率') + ' ' + eqv(rs(Atot)) };
      } },
    { k: 'cpu', label: T('t.cpi-mips-clock.a68aa6', 'CPI, MIPS, clock', 'CPI・MIPS・クロック'),
      fields: [['f', T('t.clock-frequency-2-ghz.4b9168', 'Clock frequency (2 GHz)', 'クロック周波数（2 GHz）'), '2 GHz', {}], ['mix', T('t.mix-ratio-and-cycles-a-line.0d5ca3', 'Mix: ratio and cycles a line (40 % 4), or the CPI alone', '命令の割合とサイクル数（1 行に 40 % 4 など）、または CPI だけ'), '40 % 4\n30 % 6\n20 % 5\n10 % 6', { multi: true, rows: 4 }],
        ['n', T('t.instructions-in-the-program.91432a', 'Instructions in the program (optional)', 'プログラムの命令数（なくてもよい）'), '1e9', {}]],
      ex: [[T('t.mix-of-four.df7c2e', 'Mix of four', '4 種類の命令'), { f: '2 GHz', mix: '40 % 4\n30 % 6\n20 % 5\n10 % 6', n: '1e9' }], [T('t.cpi-given.671cc5', 'CPI given', 'CPI だけ'), { f: '500 MHz', mix: '2.5', n: '' }], [T('t.with-names.fbf433', 'With names', '名前つき'), { f: '1.2 GHz', mix: 'load 0.2 5\nstore 0.1 4\nALU 0.5 2\nbranch 0.2 3', n: '' }]],
      hint: T('t.cpi-cycles-per-instruction.f0b687', 'CPI (cycles per instruction) = Σ ratio × cycles. A clock cycle = 1 ÷ frequency; the time of an instruction = CPI × the clock cycle; MIPS (million instructions a second) = frequency ÷ (CPI × 10⁶); the time of a program = instructions × CPI ÷ frequency.', 'CPI（1 命令の平均サイクル数）= Σ 割合 × サイクル数。1 クロックの時間 = 1 ÷ 周波数、1 命令の平均時間 = CPI × 1 クロックの時間、MIPS（1 秒間に実行できる命令数（百万単位））= 周波数 ÷ (CPI × 10⁶)、プログラムの実行時間 = 命令数 × CPI ÷ 周波数。'),
      input: (v) => v.f + '; ' + H.oneLine(v.mix),
      compute: async (v, ctx) => {
        const ft = unitFix(v.f);
        if (!ft || !String(v.mix).trim()) return null;
        const fq = hasU(ft) ? await qty(ft, 'Hz') : { v: numIn(ft, 'f', { min: 0 }) };
        if (ctx.stale()) return null;
        const f = rDec(fq.v);
        if (!(f.n > 0n)) throw SetErr('t.the-frequency-must-be-more.c220f3', 'The frequency must be more than 0', '周波数は 0 より大きくしてください');
        const L = H.lines(v.mix, 50);
        let cpi, rows = [], steps = [];
        if (L.length === 1 && /^[\d.,]+$/.test(L[0].trim())) { cpi = rIn(L[0], 'CPI', { pos: true }); }
        else {
          const items = L.map((l, i) => {
            const toks = l.replace(/(\d)\s+%/g, '$1%').split(/\s+/).filter(Boolean), nums = [], name = [];
            for (const t of toks) (/^[\d.,]+%?$/.test(t) && nums.length < 2 ? nums : name).push(t);
            if (nums.length !== 2) throw SetErr('t.line-the-ratio-and-the.666444', 'Line {0}: the ratio and the cycles', '{0} 行目：割合とサイクル数を書いてください', i + 1);
            return { name: name.join(' '), pct: /%$/.test(nums[0]), r: rIn(nums[0], T('t.ratio.794f65', 'Ratio', '割合'), { min: 0 }), c: rIn(nums[1], T('t.cycles.97f064', 'Cycles', 'サイクル数'), { min: 0 }) };
          });
          let tot = items.reduce((s, x) => add(s, x.r), ZERO);
          // ratios as % without the sign, when they add up to 100
          if (!items.some((x) => x.pct) && Math.abs(num(tot) - 100) < 1e-9) { items.forEach((x) => { x.r = div(x.r, R(100n)); }); tot = R(1n); }
          if (Math.abs(num(tot) - 1) > 1e-9) throw SetErr('t.the-ratios-add-up-to-100.8ea81f', 'The ratios add up to {0} (100 % needed)', '割合の合計が {0} です（100 % にしてください）', pc(num(tot), 6));
          cpi = items.reduce((s, x) => add(s, mul(x.r, x.c)), ZERO);
          rows = items.map((x) => [x.name || '—', pc(num(x.r), 6), rs(x.c), rs(mul(x.r, x.c))]);
          steps.push(TF('t.cpi.cde41f', 'CPI = {0} = {1}', 'CPI = {0} = {1}', items.map((x) => rs(x.r) + '×' + rs(x.c)).join(' + '), rs(cpi)));
        }
        const cyc = div(ONE, f), tins = mul(cpi, cyc), mips = div(f, mul(cpi, R(1000000n)));
        const chk = await eng(fq.v + '/((' + cpi.n + '/' + cpi.d + ')*10^6)');
        if (ctx.stale()) return null;
        steps.push(TF('t.a-clock-cycle-1-hz.86ce77', 'A clock cycle = 1 ÷ {0} Hz = {1}', '1 クロック = 1 ÷ {0} Hz = {1}', par(big(num(f))), tShow(num(cyc))), TF('t.an-instruction-cpi-the-clock.dcdef5', 'An instruction = CPI × the clock cycle = {0} × {1} = {2}', '1 命令 = CPI × 1 クロック = {0} × {1} = {2}', rs(cpi), tShow(num(cyc)), tShow(num(tins))),
          TF('t.mips-10.b5155f', 'MIPS = {0} ÷ ({1} × 10⁶) = {2}', 'MIPS = {0} ÷ ({1} × 10⁶) = {2}', big(num(f)), rs(cpi), chk ? show(chk.v, chk.approx) : rs(mips)));
        let note = '';
        if (String(v.n || '').trim()) { const n = rIn(v.n, T('t.instructions.ed58f2', 'Instructions', '命令数'), { min: 0 }); const tp = mul(n, tins); note = TF('t.the-program.541f79', 'The program: {0} × {1} = {2}', 'プログラムの実行時間：{0} × {1} = {2}', big(num(n)), tShow(num(tins)), tShow(num(tp))); steps.push(note); }
        if (!hasU(ft)) note = [note, TF('t.the-frequency-was-taken-in.cfd50f', 'The frequency was taken in Hz (type the unit: 2 GHz)', '周波数は Hz として読みました（単位を付けてください：2 GHz）')].filter(Boolean).join(' · ');
        return { ans: 'MIPS = ' + (chk ? show(chk.v, chk.approx) : rs(mips)), sub: '(CPI = ' + rs(cpi) + ', ' + T('t.an-instruction.2f6b1d', 'an instruction', '1 命令') + ' ' + tShow(num(tins)) + ')', note, steps,
          blocks: rows.length ? [table([T('t.instruction.d2bbe0', 'Instruction', '命令'), T('t.ratio.794f65', 'Ratio', '割合'), T('t.cycles.97f064', 'Cycles', 'サイクル数'), T('t.ratio-cycles.8f62e4', 'Ratio × cycles', '割合 × サイクル数')], rows.concat([[T('t.total.b25928', 'Total', '合計'), '100 %', '', rs(cpi)]]))] : [],
          answer: 'CPI ' + eqv(rs(cpi)) + ', MIPS ' + eqv(chk ? show(chk.v, chk.approx) : rs(mips)) };
      } },
    { k: 'cache', label: T('t.cache-access-time.ec6902', 'Cache access time', 'キャッシュの実効アクセス時間'),
      fields: [['h', T('t.hit-rate-of-the-cache.e5ee25', 'Hit rate of the cache', 'キャッシュのヒット率'), '0.9', {}], ['tc', T('t.cache-access-time-ns.fba43e', 'Cache access time (ns)', 'キャッシュのアクセス時間（ns）'), '10', {}], ['tm', T('t.main-memory-access-time-ns.5d01c5', 'Main memory access time (ns)', '主記憶のアクセス時間（ns）'), '50', {}],
        ['h2', T('t.second-level-hit-rate.6ec213', 'Second level: hit rate (optional)', '2 次キャッシュ：ヒット率（なくてもよい）'), '', {}], ['t2', T('t.second-level-access-time-ns.b5cfa3', 'Second level: access time (ns)', '2 次キャッシュ：アクセス時間（ns）'), '', {}], ['tgt', T('t.target-time-to-find-the-hit.f2c029', 'Target time (to find the hit rate)', '目標の時間（ヒット率を求める）'), '', {}]],
      ex: [[T('t.one-level.5f1573', 'One level', '1 段'), { h: '0.9', tc: '10', tm: '50', h2: '', t2: '', tgt: '' }], [T('t.two-levels.448464', 'Two levels', '2 段'), { h: '0.95', tc: '2', tm: '80', h2: '0.8', t2: '10', tgt: '' }], [T('t.hit-rate-needed.f4e3b8', 'Hit rate needed', '必要なヒット率'), { h: '0.9', tc: '10', tm: '60', h2: '', t2: '', tgt: '15' }]],
      hint: T('t.effective-access-time-h.c0b010', 'Effective access time = h × (cache time) + (1 − h) × (main memory time), h the hit rate. With a second level: h₁·t₁ + (1 − h₁)·(h₂·t₂ + (1 − h₂)·t_memory), h₂ the hit rate of the second level among the misses of the first. The hit rate for a target time T: h = (t_memory − T) ÷ (t_memory − t_cache).', '実効アクセス時間 = h × キャッシュのアクセス時間 + (1 − h) × 主記憶のアクセス時間（h はヒット率）。2 次キャッシュがあるとき：h₁・t₁ + (1 − h₁)・(h₂・t₂ + (1 − h₂)・t主記憶)（h₂ は 1 次で外れたときの 2 次のヒット率）。目標の時間 T に要るヒット率：h = (t主記憶 − T) ÷ (t主記憶 − tキャッシュ)。'),
      input: (v) => 'h = ' + v.h + ', ' + v.tc + ' ns / ' + v.tm + ' ns' + (String(v.h2 || '').trim() ? ', L2 ' + v.h2 + ' ' + v.t2 + ' ns' : ''),
      compute: async (v) => {
        if (![v.h, v.tc, v.tm].every((x) => String(x).trim())) return null;
        const h = prIn(v.h, T('t.hit-rate.abcd46', 'Hit rate', 'ヒット率')), tc = rIn(v.tc, T('t.cache.50338b', 'Cache', 'キャッシュ'), { min: 0 }), tm = rIn(v.tm, T('t.main-memory.9283cc', 'Main memory', '主記憶'), { min: 0 });
        const two = String(v.h2 || '').trim() !== '';
        let te, steps = [], miss = tm;
        if (two) {
          const h2 = prIn(v.h2, T('t.second-level.e72915', 'Second level', '2 次')), t2 = rIn(v.t2, T('t.second-level.e72915', 'Second level', '2 次'), { min: 0 });
          miss = add(mul(h2, t2), mul(sub(ONE, h2), tm));
          te = add(mul(h, tc), mul(sub(ONE, h), miss));
          steps.push(TF('t.on-a-miss-of-the-first-level.5e0e68', 'On a miss of the first level: {0} × {1} + (1 − {0}) × {2} = {3} ns', '1 次で外れたとき：{0} × {1} + (1 − {0}) × {2} = {3} ns', rs(h2), rs(t2), rs(tm), rs(miss)),
            TF('t.1-ns.4f5794', '{0} × {1} + (1 − {0}) × {2} = {3} ns', '{0} × {1} + (1 − {0}) × {2} = {3} ns', rs(h), rs(tc), rs(miss), rs(te)));
        } else {
          te = add(mul(h, tc), mul(sub(ONE, h), tm));
          steps.push(TF('t.1-ns.0343d2', '{0} × {1} + (1 − {0}) × {2} = {3} + {4} = {5} ns', '{0} × {1} + (1 − {0}) × {2} = {3} + {4} = {5} ns', rs(h), rs(tc), rs(tm), rs(mul(h, tc)), rs(mul(sub(ONE, h), tm)), rs(te)));
        }
        let note = TF('t.times-faster-than-the-main.963e9e', '{0} times faster than the main memory alone', '主記憶だけのときの {0} 倍の速さ', S(num(tm) / num(te), 4));
        if (String(v.tgt || '').trim() && !two) {
          const T0 = rIn(v.tgt, T('t.target.61ad50', 'Target', '目標'), { min: 0 });
          if (num(tm) === num(tc)) throw SetErr('t.the-two-times-are-the-same.72c42f', 'The two times are the same', '2 つの時間が同じです');
          const hn = div(sub(tm, T0), sub(tm, tc));
          note = num(hn) > 1 || num(hn) < 0 ? TF('t.no-hit-rate-gives-ns-it-must.d678af', 'No hit rate gives {0} ns (it must be between the two times)', '{0} ns にするヒット率はありません（2 つの時間の間にしてください）', rs(T0)) : TF('t.hit-rate-for-ns.d56d20', 'Hit rate for {0} ns: ({1} − {0}) ÷ ({1} − {2}) = {3}', '{0} ns にするヒット率：({1} − {0}) ÷ ({1} − {2}) = {3}', rs(T0), rs(tm), rs(tc), rs(hn));
          steps.push(note);
        }
        const pts = []; for (let x = 0; x <= 1.0001; x += 0.05) pts.push([x, x * num(tc) + (1 - x) * num(miss)]);
        return { ans: T('t.effective-access-time.255800', 'Effective access time', '実効アクセス時間') + ' = ' + rs(te) + ' ns', note, steps,
          blocks: [chart([{ pts, c: 2 }, { pts: [[num(h), num(te)]], marks: true, noline: true, c: 6 }], { y0: 0, xl: T('t.hit-rate.568292', 'hit rate', 'ヒット率'), yl: 'ns', aria: T('t.access-time-against-the-hit.8e41af', 'Access time against the hit rate', 'ヒット率とアクセス時間') })],
          answer: T('t.effective-access-time.255800', 'Effective access time', '実効アクセス時間') + ' ' + eqv(rs(te)) + ' ns' };
      } },
    { k: 'disk', label: T('t.disk-access-time.c62972', 'Disk access time', 'ディスクのアクセス時間'),
      fields: [['rpm', T('t.rotations-a-minute.1b8f29', 'Rotations a minute', '回転数（回/分）'), '6000', { mode: 'numeric' }], ['seek', T('t.average-seek-time-ms.a34c3f', 'Average seek time (ms)', '平均シーク時間（ms）'), '10', {}],
        ['by', T('t.transfer-given-by.603e3a', 'Transfer given by', '転送の与え方'), 'track', { pick: [['track', T('t.bytes-a-track.3b03e9', 'Bytes a track', '1 トラックのバイト数')], ['rate', T('t.rate-mb-s.ff615f', 'Rate (MB/s)', '転送速度（MB/s）')]] }], ['tr', T('t.bytes-a-track-or-mb-s-1-mb.976f8f', 'Bytes a track, or MB/s (1 MB = 10⁶ B)', '1 トラックのバイト数、または MB/s（1 MB = 10⁶ B）'), '20000', {}],
        ['size', T('t.data-to-read-bytes.fcbc05', 'Data to read (bytes)', '読むデータ（バイト）'), '4000', {}]],
      ex: [[T('t.track.b1c5a7', 'Track', 'トラック'), { rpm: '6000', seek: '10', by: 'track', tr: '20000', size: '4000' }], [T('t.rate.3a9c73', 'Rate', '転送速度'), { rpm: '7500', seek: '8.5', by: 'rate', tr: '125', size: '1000000' }], [T('t.fast-disk.6444d4', 'Fast disk', '速いディスク'), { rpm: '15000', seek: '3.5', by: 'rate', tr: '200', size: '4096' }]],
      hint: T('t.average-access-time-average.30d0ee', 'Average access time = average seek time + average rotational latency + transfer time. A rotation takes 60 ÷ rpm seconds; the average latency is half a rotation. Transfer time = data ÷ (bytes a track) × the time of a rotation (or data ÷ the transfer rate).', '平均アクセス時間 = 平均シーク時間 + 平均回転待ち時間 + データ転送時間。1 回転の時間 = 60 ÷ 回転数（秒）、平均回転待ち時間はその半分。データ転送時間 = データ量 ÷ 1 トラックのバイト数 × 1 回転の時間（または データ量 ÷ 転送速度）。'),
      input: (v) => v.rpm + ' rpm, ' + v.seek + ' ms, ' + v.size + ' B',
      compute: async (v) => {
        if (![v.rpm, v.seek, v.tr, v.size].every((x) => String(x).trim())) return null;
        const rpm = rIn(v.rpm, T('t.rotations.57e9da', 'Rotations', '回転数'), { pos: true }), seek = rIn(v.seek, T('t.seek.1ad08a', 'Seek', 'シーク'), { min: 0 }), tr = rIn(v.tr, v.by === 'rate' ? 'MB/s' : T('t.track.b1c5a7', 'Track', 'トラック'), { pos: true }), sz = rIn(v.size, T('t.data.e5e429', 'Data', 'データ'), { min: 0 });
        const rot = div(R(60000n), rpm), lat = div(rot, R(2n));
        const xfer = v.by === 'rate' ? div(mul(sz, R(1000n)), mul(tr, R(1000000n))) : mul(div(sz, tr), rot);
        const tot = add(add(seek, lat), xfer);
        const steps = [TF('t.a-rotation-60-ms-the-average.9b40f4', 'A rotation: 60 ÷ {0} = {1} ms; the average latency is half: {2} ms', '1 回転：60 ÷ {0} = {1} ms、平均回転待ち時間はその半分：{2} ms', rs(rpm), rs(rot), rs(lat)),
          v.by === 'rate' ? TF('t.transfer-b-mb-s-ms.f94c1f', 'Transfer: {0} B ÷ {1} MB/s = {2} ms', '転送：{0} B ÷ {1} MB/s = {2} ms', rs(sz), rs(tr), rs(xfer)) : TF('t.transfer-ms-ms.93ef8f', 'Transfer: {0} ÷ {1} × {2} ms = {3} ms', '転送：{0} ÷ {1} × {2} ms = {3} ms', rs(sz), rs(tr), rs(rot), rs(xfer)),
          TF('t.ms.82dcd5', '{0} + {1} + {2} = {3} ms', '{0} + {1} + {2} = {3} ms', rs(seek), rs(lat), rs(xfer), rs(tot))];
        return { ans: T('t.average-access-time.9cca1d', 'Average access time', '平均アクセス時間') + ' = ' + rs(tot) + ' ms', sub: TF('t.seek-latency-transfer.d29124', '(seek {0} + latency {1} + transfer {2})', '（シーク {0} + 回転待ち {1} + 転送 {2}）', rs(seek), rs(lat), rs(xfer)), steps,
          answer: T('t.average-access-time.9cca1d', 'Average access time', '平均アクセス時間') + ' ' + eqv(rs(tot)) + ' ms' };
      } },
    { k: 'raid', label: 'RAID',
      fields: [['lv', T('t.level.7c7f5d', 'Level', 'レベル'), '5', { pick: [['0', 'RAID 0'], ['1', 'RAID 1'], ['5', 'RAID 5'], ['6', 'RAID 6'], ['10', 'RAID 10']] }], ['n', T('t.disks.2b90b6', 'Disks', 'ディスクの台数'), '4', { mode: 'numeric' }],
        ['size', T('t.size-of-a-disk-4-tb.35e42e', 'Size of a disk (4 TB)', '1 台の容量（4 TB）'), '4 TB', {}], ['r', T('t.availability-of-a-disk.caae75', 'Availability of a disk (optional)', '1 台の稼働率（なくてもよい）'), '0.99', {}]],
      ex: [['RAID 5 × 4', { lv: '5', n: '4', size: '4 TB', r: '0.99' }], ['RAID 6 × 6', { lv: '6', n: '6', size: '8 TB', r: '0.98' }], ['RAID 10 × 4', { lv: '10', n: '4', size: '2 TB', r: '0.99' }], ['RAID 1 × 2', { lv: '1', n: '2', size: '1 TB', r: '0.95' }], ['RAID 0 × 3', { lv: '0', n: '3', size: '500 GB', r: '0.99' }]],
      hint: T('t.raid-0-striping-all-the.b88aed', 'RAID 0: striping, all the capacity, no disk may fail. RAID 1: mirroring, one disk’s capacity. RAID 5: one disk’s worth of parity spread over all, one may fail. RAID 6: two parities, two may fail. RAID 10: mirrored pairs striped, half the capacity, one of each pair may fail. The availability counts the states in which the data survive.', 'RAID 0：ストライピング、容量はすべて、1 台も壊れてはいけない。RAID 1：ミラーリング、容量は 1 台分。RAID 5：1 台分のパリティを分散、1 台まで壊れてよい。RAID 6：パリティ 2 つ、2 台まで。RAID 10：ミラーの組をストライピング、容量は半分、各組の 1 台まで。稼働率は、データが残る状態の確率です。'),
      input: (v) => 'RAID ' + v.lv + ', ' + v.n + ' × ' + v.size,
      compute: async (v) => {
        if (!String(v.n).trim() || !String(v.size).trim()) return null;
        const n = Number(numIn(v.n, T('t.disks.2b90b6', 'Disks', '台数'), { int: true, min: 1, max: 64 })), lv = String(v.lv);
        const need = { 0: 2, 1: 2, 5: 3, 6: 4, 10: 4 }[lv];
        if (n < need) throw SetErr('t.raid-needs-at-least-disks.cdd68b', 'RAID {0} needs at least {1} disks', 'RAID {0} にはディスクが {1} 台以上要ります', lv, need);
        if (lv === '10' && n % 2) throw SetErr('t.raid-10-needs-an-even-number.3c50ab', 'RAID 10 needs an even number of disks', 'RAID 10 のディスクは偶数台です');
        const m = /^\s*([\d.,]+)\s*(.*)$/.exec(String(v.size));
        if (!m) throw SetErr('t.size-a-number-and-a-unit-4.c23ecf', 'Size: a number and a unit (4 TB)', '容量は数と単位です（4 TB）');
        const sz = rIn(m[1], T('t.size.b71523', 'Size', '容量'), { pos: true }), un = m[2].trim();
        const dataDisks = { 0: n, 1: 1, 5: n - 1, 6: n - 2, 10: n / 2 }[lv], fail = { 0: '0', 1: String(n - 1), 5: '1', 6: '2', 10: T('t.1-of-each-pair.d10163', '1 of each pair', '各組の 1 台') }[lv];
        const cap = mul(sz, R(BigInt(dataDisks)));
        const steps = [TF('t.usable.bd41c3', 'Usable: {0} × {1} {2} = {3} {2}', '使える容量：{0} × {1} {2} = {3} {2}', dataDisks, rs(sz), un, rs(cap)), TF('t.efficiency.ad5178', 'Efficiency {0} ÷ {1} = {2}', '容量効率 {0} ÷ {1} = {2}', dataDisks, n, pc(dataDisks / n, 4))];
        let avNote = '';
        if (String(v.r || '').trim()) {
          const r = prIn(v.r, T('t.availability.681b5b', 'Availability', '稼働率')), q = sub(ONE, r);
          const atLeast = (k, nn) => { let s = ZERO; for (let j = k; j <= nn; j++) s = add(s, mul(R(chooseC(nn, j)), mul(pw(r, j), pw(q, nn - j)))); return s; };
          const av = lv === '0' ? pw(r, n) : lv === '1' ? sub(ONE, pw(q, n)) : lv === '5' ? atLeast(n - 1, n) : lv === '6' ? atLeast(n - 2, n) : pw(sub(ONE, mul(q, q)), n / 2);
          const how = lv === '0' ? rs(r) + '^' + n : lv === '1' ? '1 − ' + rs(q) + '^' + n : lv === '10' ? '(1 − ' + rs(q) + '²)^' + n / 2 : TF('t.at-least-of-working.d2c9b8', 'at least {0} of {1} working', '{1} 台中 {0} 台以上', lv === '5' ? n - 1 : n - 2, n);
          steps.push(TF('t.availability-one-disk.c53bd3', 'Availability: {0} = {1} (one disk {2})', '稼働率：{0} = {1}（1 台 {2}）', how, rs(av), rs(r)));
          avNote = TF('t.availability-one-disk.12e5f6', 'Availability {0} (one disk {1})', '稼働率 {0}（1 台 {1}）', rs(av), rs(r));
        }
        // the blocks on the disks: 4 stripes
        const nd = Math.min(n, 12), W = nd * 46 + 8, Hh = 4 * 24 + 30;
        const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-raid', role: 'img', 'aria-label': 'RAID ' + lv });
        let blk = 0;
        for (let row = 0; row < 4; row++) {
          const cells = Array(n).fill(null);
          if (lv === '0') for (let d = 0; d < n; d++) cells[d] = ['D' + (++blk), 'd'];
          else if (lv === '1') { blk++; for (let d = 0; d < n; d++) cells[d] = ['D' + blk, d ? 'm' : 'd']; }
          else if (lv === '10') for (let pr = 0; pr < n / 2; pr++) { blk++; cells[2 * pr] = ['D' + blk, 'd']; cells[2 * pr + 1] = ['D' + blk, 'm']; }
          else {
            const pp = (n - 1 - row % n + n) % n, qq = (pp + 1) % n;
            cells[pp] = ['P', 'p']; if (lv === '6') cells[qq] = ['Q', 'p'];
            for (let k = 1; k <= n; k++) { const d = (pp + k) % n; if (!cells[d]) cells[d] = ['D' + (++blk), 'd']; }
          }
          for (let d = 0; d < nd; d++) { s.append(svg('rect', { x: 4 + d * 46, y: 22 + row * 24, width: 42, height: 20, rx: 3, class: 'it-raid-' + cells[d][1] }), svg('text', { x: 25 + d * 46, y: 36 + row * 24, 'text-anchor': 'middle', class: 'it-raid-t' }, cells[d][0])); }
        }
        for (let d = 0; d < nd; d++) s.append(svg('text', { x: 25 + d * 46, y: 14, 'text-anchor': 'middle', class: 'it-raid-h' }, '#' + (d + 1)));
        return { ans: T('t.usable.af46aa', 'Usable', '使える容量') + ' ' + rs(cap) + (un ? ' ' + un : ''), sub: TF('t.failures-allowed.b60300', '({0} × {1}: {2}; failures allowed: {3})', '（{0} × {1}：{2}、壊れてよい台数：{3}）', n, v.size, pc(dataDisks / n, 4), fail), note: [avNote, n > 12 ? TF('t.the-first-disks-drawn.fbedb6', 'The first {0} disks drawn', '最初の {0} 台を描いています', 12) : ''].filter(Boolean).join(' · '), steps,
          blocks: [el('div', { class: 'it-tw' }, s)], answer: 'RAID ' + lv + ' ' + n + ' × ' + v.size + ': ' + rs(cap) + ' ' + un };
      } },
    { k: 'xfer', label: T('t.transfer-time.4efc2f', 'Transfer time', '伝送時間'),
      fields: [['size', T('t.data-500-mb-2-gib.abd054', 'Data (500 MB, 2 GiB …)', 'データ量（500 MB、2 GiB など）'), '500 MB', {}], ['speed', T('t.line-speed-100-mbps.a5bf61', 'Line speed (100 Mbps)', '回線速度（100 Mbps）'), '100 Mbps', {}], ['eff', T('t.transmission-efficiency.711657', 'Transmission efficiency (%)', '伝送効率（%）'), '80 %', {}]],
      ex: [[T('t.file.2c3caf', 'File', 'ファイル'), { size: '500 MB', speed: '100 Mbps', eff: '80 %' }], [T('t.backup.dd9699', 'Backup', 'バックアップ'), { size: '2 TB', speed: '1 Gbps', eff: '70 %' }], [T('t.binary-units.ab90a1', 'Binary units', '2 進の単位'), { size: '4 GiB', speed: '1 Gbps', eff: '100 %' }]],
      hint: T('t.transfer-time-data-in-bits.360323', 'Transfer time = data in bits ÷ (line speed × efficiency). 1 byte = 8 bits; k, M, G = 1000, 1000², 1000³; KiB, MiB, GiB = 1024, 1024², 1024³. Without a unit: bytes and bits a second.', '伝送時間 = データ量（ビット）÷（回線速度 × 伝送効率）。1 バイト = 8 ビット、k・M・G = 1000・1000²・1000³、KiB・MiB・GiB = 1024・1024²・1024³。単位なしはバイトとビット/秒。'),
      input: (v) => v.size + ', ' + v.speed + ', ' + v.eff,
      compute: async (v, ctx) => {
        const st = unitFix(v.size), vt = unitFix(v.speed);
        if (!st || !vt) return null;
        const sz = hasU(st) ? await qty(st, 'B') : { v: numIn(st, T('t.data.e5e429', 'Data', 'データ量'), { min: 0 }) }, sp = hasU(vt) ? await qty(vt, 'bit/s') : { v: numIn(vt, T('t.line-speed.5dbe09', 'Line speed', '回線速度'), { min: 0 }) };
        const ef = effIn(v.eff);
        if (num(ef) > 1) throw SetErr('t.efficiency-at-most-100.dfc3c3', 'Efficiency: at most 100 %', '伝送効率は 100 % 以下です');
        if (!(Number(sp.v) > 0)) throw SetErr('t.the-line-speed-must-be-more.2f2664', 'The line speed must be more than 0', '回線速度は 0 より大きくしてください');
        const t = await eng('(' + sz.v + ')*8/((' + sp.v + ')*(' + ef.n + '/' + ef.d + '))');
        if (ctx.stale() || !t) return null;
        const bitsE = Number(sz.v) * 8, eff = Number(sp.v) * num(ef);
        return { ans: 't = ' + show(t.v, t.approx) + ' s', sub: Number(t.v) >= 60 ? '(' + tShow(Number(t.v)) + ')' : '',
          steps: [TF('t.b-bit.86454c', '{0} = {1} B = {2} bit', '{0} = {1} B = {2} bit', v.size, big(Number(sz.v)), big(bitsE)), TF('t.effective-speed-bit-s-bit-s.e6f18d', 'Effective speed = {0} bit/s × {1} = {2} bit/s', '実効速度 = {0} bit/s × {1} = {2} bit/s', big(Number(sp.v)), pc(num(ef), 4), big(eff)), TF('t.t-s.e25a44', 't = {0} ÷ {1} = {2} s', 't = {0} ÷ {1} = {2} s', big(bitsE), par(big(eff)), show(t.v, t.approx))],
          answer: v.size + ' @ ' + v.speed + ' × ' + pc(num(ef), 4) + ': ' + show(t.v, t.approx) + ' s' };
      } },
    { k: 'util', label: T('t.line-utilization.838b2a', 'Line utilization', '回線利用率'),
      fields: [['size', T('t.size-of-a-message-bytes-or.bc4dc5', 'Size of a message (bytes, or with a unit)', '1 件の電文の大きさ（バイト、または単位付き）'), '1000', {}], ['cnt', T('t.messages-per-time-100-s-3600.76cb88', 'Messages per time (100/s, 3600/h)', '件数（100/s、3600/h）'), '100/s', {}], ['speed', T('t.line-speed-1-mbps.f74b8d', 'Line speed (1 Mbps)', '回線速度（1 Mbps）'), '1 Mbps', {}]],
      ex: [[T('t.messages.f1702b', 'Messages', '電文'), { size: '1000', cnt: '100/s', speed: '1 Mbps' }], [T('t.an-hour.1e1c72', 'An hour', '1 時間あたり'), { size: '2 kB', cnt: '36000/h', speed: '256 kbps' }], [T('t.overloaded.4f0f96', 'Overloaded', '過負荷'), { size: '1500', cnt: '1000/s', speed: '10 Mbps' }]],
      hint: T('t.line-utilization-bits-sent-a.cf2c03', 'Line utilization = bits sent a second ÷ line speed = size × 8 × messages a second ÷ speed. Near 100 % the waits grow (M/M/1); the time to send one message is the service time Ts.', '回線利用率 = 1 秒あたりに送るビット数 ÷ 回線速度 = 大きさ × 8 × 1 秒あたりの件数 ÷ 回線速度。100 % に近いほど待ちが延びます（M/M/1）。1 件を送る時間がサービス時間 Ts です。'),
      input: (v) => v.size + ' × ' + v.cnt + ' / ' + v.speed,
      compute: async (v, ctx) => {
        const st = unitFix(v.size), ct = unitFix(v.cnt), vt = unitFix(v.speed);
        if (!st || !ct || !vt) return null;
        const sz = hasU(st) ? await qty(st, 'B') : { v: numIn(st, T('t.size.b71523', 'Size', '大きさ'), { min: 0 }) }, cn = hasU(ct) ? await qty(ct, 'Hz') : { v: numIn(ct, T('t.messages.f1702b', 'Messages', '件数'), { min: 0 }) }, sp = hasU(vt) ? await qty(vt, 'bit/s') : { v: numIn(vt, T('t.line-speed.5dbe09', 'Line speed', '回線速度'), { min: 0 }) };
        if (!(Number(sp.v) > 0)) throw SetErr('t.the-line-speed-must-be-more.2f2664', 'The line speed must be more than 0', '回線速度は 0 より大きくしてください');
        const u = await eng('(' + sz.v + ')*8*(' + cn.v + ')/(' + sp.v + ')'), ts = await eng('(' + sz.v + ')*8/(' + sp.v + ')');
        if (ctx.stale() || !u || !ts) return null;
        const x = Number(u.v), bps = Number(sz.v) * 8 * Number(cn.v);
        return { ans: T('t.line-utilization.838b2a', 'Line utilization', '回線利用率') + ' = ' + pc(x, 6), sub: '(' + show(u.v, u.approx) + ')',
          note: [x >= 1 ? T('t.over-100-the-line-cannot.5ea502', 'Over 100 %: the line cannot carry it (messages pile up)', '100 % 以上：回線が運べません（電文がたまり続けます）') : '', TF('t.one-message-takes-the.ca38ca', 'One message takes {0} (the service time Ts)', '1 件の送信時間 {0}（サービス時間 Ts）', tShow(Number(ts.v)))].filter(Boolean).join(' · '),
          steps: [TF('t.bits-a-second-b-8-s-bit-s.44f8f2', 'Bits a second = {0} B × 8 × {1}/s = {2} bit/s', '1 秒あたり = {0} B × 8 × {1} 件/s = {2} bit/s', big(Number(sz.v)), show(cn.v, cn.approx), big(bps)), TF('t.bit-s.92cf99', '{0} ÷ {1} bit/s = {2}', '{0} ÷ {1} bit/s = {2}', big(bps), big(Number(sp.v)), pc(x, 6))],
          blocks: x < 1 ? [linkBtn(T('t.waiting-time-with-m-m-1.558d8a', 'Waiting time with M/M/1', 'M/M/1 で待ち時間'), () => Q.open('sysperf', { state: { m: 'mm1', v: { lam: (hasU(ct) ? v.cnt : v.cnt + '/s'), ts: A.toDisplay(ts.v) + ' s' } } }, H.A()))] : [],
          answer: T('t.line-utilization.838b2a', 'Line utilization', '回線利用率') + ' ' + pc(x, 6) };
      } },
    { k: 'ipv4', label: T('t.ipv4-subnet.dc8dfe', 'IPv4 subnet', 'IPv4 サブネット'),
      fields: [['ip', T('t.address-with-prefix-or-mask.b4f12b', 'Address with /prefix or mask', 'アドレスと /プレフィックスかマスク'), '192.168.10.77/26', {}], ['test', T('t.is-this-address-in-it.d3ef86', 'Is this address in it? (optional)', 'このアドレスは含まれる？（なくてもよい）'), '192.168.10.130', {}]],
      ex: [['/26', { ip: '192.168.10.77/26', test: '192.168.10.130' }], [T('t.mask.8aadf1', 'Mask', 'マスク'), { ip: '172.16.45.200 255.255.240.0', test: '172.16.47.1' }], ['/30', { ip: '10.0.0.6/30', test: '' }], ['/31', { ip: '10.1.2.3/31', test: '' }]],
      hint: T('t.the-mask-has-as-many-1s-as.e64f9a', 'The mask has as many 1s as the prefix length. Network address = address AND mask; broadcast = network OR (NOT mask); hosts = 2^(32 − prefix) − 2 (the network and the broadcast address are not given to hosts; /31: 2 for a point-to-point link, /32: one address). An address is in the subnet when (address AND mask) is the network address.', 'マスクはプレフィックス長だけ 1 が並びます。ネットワークアドレス = アドレス AND マスク、ブロードキャストアドレス = ネットワーク OR（NOT マスク）、ホスト数 = 2^(32 − プレフィックス長) − 2（ネットワークとブロードキャストのアドレスはホストに使わない。/31 は 1 対 1 の回線で 2、/32 は 1 つ）。（アドレス AND マスク）がネットワークアドレスと同じなら、そのサブネットに含まれます。'),
      input: (v) => v.ip + (String(v.test || '').trim() ? ' ∋ ' + v.test : ''),
      compute: async (v) => {
        const x = ipIn(v.ip);
        if (!x) return null;
        const { ip, p } = x, I = ipInfo(ip, p);
        const rows = [[T('t.address.d70f93', 'Address', 'アドレス'), ip], [T('t.mask.8aadf1', 'Mask', 'マスク') + ' /' + p, I.mask], [T('t.network.53ebc5', 'Network', 'ネットワーク'), I.net], [T('t.broadcast.77ca3f', 'Broadcast', 'ブロードキャスト'), I.bc], [T('t.first-host.c9f3b9', 'First host', '最初のホスト'), I.first], [T('t.last-host.b15ba3', 'Last host', '最後のホスト'), I.last]];
        const notes = [];
        if (String(v.test || '').trim()) {
          const t = ipNum(v.test);
          if (t === null) throw SetErr('t.not-an-ipv4-address-as-192.1cb6c2', 'Not an IPv4 address: {0} (as 192.168.10.77/26)', 'IPv4 アドレスとして読めません：{0}（192.168.10.77/26 のように）', H.clipT(String(v.test), 24));
          const inIt = ((t & I.mask) >>> 0) === I.net;
          notes.push(TF('t.and.6a57cb', '{0} AND {1} = {2}: {3}', '{0} AND {1} = {2}：{3}', String(v.test).trim(), ipStr(I.mask), ipStr((t & I.mask) >>> 0), inIt ? T('t.in-the-subnet.96e692', 'in the subnet', 'このサブネットに含まれる') : T('t.not-in-the-subnet.3acd4d', 'not in the subnet', 'このサブネットに含まれない')));
          rows.push([T('t.tested.919003', 'Tested', '調べたアドレス'), t]);
        }
        const o1 = ip >>> 24, priv = o1 === 10 || (o1 === 172 && (ip >>> 16 & 255) >= 16 && (ip >>> 16 & 255) <= 31) || (o1 === 192 && (ip >>> 16 & 255) === 168);
        notes.push((o1 < 128 ? TF('t.class-the-old-classes-by-the.4912d3', 'Class {0} (the old classes, by the first bits)', 'クラス {0}（昔のクラス、先頭のビットで）', 'A') : o1 < 192 ? TF('t.class-the-old-classes-by-the.4912d3', 'Class {0} (the old classes, by the first bits)', 'クラス {0}（昔のクラス、先頭のビットで）', 'B') : o1 < 224 ? TF('t.class-the-old-classes-by-the.4912d3', 'Class {0} (the old classes, by the first bits)', 'クラス {0}（昔のクラス、先頭のビットで）', 'C') : o1 < 240 ? T('t.multicast-class-d.bc5583', 'Multicast (class D)', 'マルチキャスト（クラス D）') : T('t.reserved-class-e.d26273', 'Reserved (class E)', '予約（クラス E）')) + (priv ? ' · ' + T('t.a-private-address.434cb5', 'a private address', 'プライベートアドレス') : ''));
        const hostsT = p === 32 ? T('t.one-address.b10a50', 'one address', 'アドレス 1 つ') : p === 31 ? T('t.2-a-point-to-point-link.133e1d', '2 (a point-to-point link)', '2（1 対 1 の回線）') : '2^' + (32 - p) + ' − 2 = ' + S(I.hosts);
        return { ans: T('t.network.53ebc5', 'Network', 'ネットワーク') + ' ' + ipStr(I.net) + '/' + p, sub: TF('t.hosts.066cb4', '(hosts {0}–{1}: {2})', '（ホスト {0}〜{1}：{2} 台）', ipStr(I.first), ipStr(I.last), S(I.hosts)), note: notes.join(' · '),
          steps: [TF('t.ones.fbf822', '/{0}: {0} ones = {1}', '/{0}：1 が {0} 個 = {1}', p, ipStr(I.mask)), TF('t.network-address-and-mask.080177', 'Network = address AND mask = {0}', 'ネットワーク = アドレス AND マスク = {0}', ipStr(I.net)), TF('t.broadcast-network-or-not.984236', 'Broadcast = network OR (NOT mask) = {0}', 'ブロードキャスト = ネットワーク OR（NOT マスク）= {0}', ipStr(I.bc)), TF('t.hosts.d33cb0', 'Hosts: {0}', 'ホスト数：{0}', hostsT)],
          // (each: the name and the decimal above its 32 bits, to fit a narrow screen)
          blocks: [block(T('t.decimal-and-binary-network.1a588a', 'Decimal and binary (network part marked)', '10 進と 2 進（ネットワーク部に色）'), el('div', { class: 'it-tw it-iplist' }, ...rows.map(([l, n]) => el('div', { class: 'it-iprow' }, el('div', {}, el('span', { class: 'it-iplbl', text: l + ' ' }), el('span', { class: 'it-ipdec', text: ipStr(n) })), bits(n, p)))))],
          answer: ipStr(ip) + '/' + p + ': ' + T('t.network.c112e8', 'network', 'ネットワーク') + ' ' + ipStr(I.net) + ', ' + T('t.broadcast.b58ccb', 'broadcast', 'ブロードキャスト') + ' ' + ipStr(I.bc) + ', ' + S(I.hosts) + ' ' + T('t.hosts.abba35', 'hosts', 'ホスト'),
          table: { head: ['', T('t.decimal.e4c3a2', 'Decimal', '10 進'), T('t.binary.66639f', 'Binary', '2 進')], rows: rows.map(([l, n]) => [l, ipStr(n), bits(n, p).textContent]), title: ipStr(ip) + '/' + p } };
      } },
    { k: 'media', label: T('t.images-and-video.cf0628', 'Images and video', '画像・動画のデータ量'),
      fields: [['w', T('t.width-pixels.e73a0a', 'Width (pixels)', '横（画素）'), '1920', { mode: 'numeric' }], ['h', T('t.height-pixels.f81c3e', 'Height (pixels)', '縦（画素）'), '1080', { mode: 'numeric' }], ['bits', T('t.bits-a-pixel-24-full-colour.193623', 'Bits a pixel (24 = full colour)', '1 画素のビット数（24 = フルカラー）'), '24', { mode: 'numeric' }],
        ['colors', T('t.or-the-number-of-colours-256.3e9bfd', 'Or the number of colours (256)', 'または色数（256）'), '', { mode: 'numeric' }], ['fps', T('t.frames-a-second-empty-a.2f5449', 'Frames a second (empty: a still image)', '1 秒のフレーム数（空：静止画）'), '30', {}], ['sec', T('t.seconds.5fb1db', 'Seconds', '秒数'), '60', {}], ['ratio', T('t.compression-1-100-or-100.2f7be4', 'Compression (1/100 or 100)', '圧縮率（1/100 または 100）'), '1/100', {}]],
      ex: [[T('t.photo.d01d90', 'Photo', '写真'), { w: '4000', h: '3000', bits: '24', colors: '', fps: '', sec: '', ratio: '' }], [T('t.256-colours.447aaa', '256 colours', '256 色'), { w: '640', h: '480', bits: '', colors: '256', fps: '', sec: '', ratio: '' }], [T('t.video-1-minute.671fcf', 'Video, 1 minute', '動画 1 分'), { w: '1920', h: '1080', bits: '24', colors: '', fps: '30', sec: '60', ratio: '1/100' }], ['XGA', { w: '1024', h: '768', bits: '24', colors: '', fps: '', sec: '', ratio: '' }]],
      hint: T('t.an-image-width-height-bits-a.d1edad', 'An image: width × height × bits a pixel ÷ 8 bytes (n colours need ⌈log₂ n⌉ bits). Video: × frames a second × seconds, then divided by the compression. Sound: the PCM tool.', '画像：横 × 縦 × 1 画素のビット数 ÷ 8 バイト（n 色には ⌈log₂ n⌉ ビット）。動画：× 1 秒のフレーム数 × 秒数、さらに圧縮率で割ります。音：PCM の道具へ。'),
      input: (v) => v.w + '×' + v.h + ', ' + (String(v.colors || '').trim() ? v.colors + ' colours' : v.bits + ' bit') + (String(v.fps || '').trim() ? ', ' + v.fps + ' fps × ' + v.sec + ' s' : ''),
      compute: async (v) => {
        if (!String(v.w).trim() || !String(v.h).trim()) return null;
        const w = BigInt(Number(numIn(v.w, T('t.width.a58ddf', 'Width', '横'), { int: true, min: 1, max: 1e6 }))), hh = BigInt(Number(numIn(v.h, T('t.height.3f608b', 'Height', '縦'), { int: true, min: 1, max: 1e6 })));
        let b, steps = [];
        if (String(v.colors || '').trim()) {
          const c = Number(numIn(v.colors, T('t.colours.eb4e91', 'Colours', '色数'), { int: true, min: 2, max: 2 ** 48 }));
          let k = 0; while (2 ** k < c) k++;
          b = k; steps.push(TF('t.colours-2-so-bits-a-pixel.fcef49', '{0} colours: 2^{1} ≥ {0}, so {1} bits a pixel', '{0} 色：2^{1} ≥ {0} なので 1 画素 {1} ビット', S(c), k));
        } else { if (!String(v.bits).trim()) return null; b = Number(numIn(v.bits, T('t.bits.a36a25', 'Bits', 'ビット数'), { int: true, min: 1, max: 128 })); }
        const frameBits = w * hh * BigInt(b), frame = R(frameBits, 8n);
        steps.push(TF('t.bit-bit-b.bbb06e', '{0} × {1} × {2} bit = {3} bit = {4} B', '{0} × {1} × {2} bit = {3} bit = {4} B', S(Number(w)), S(Number(hh)), b, A.groupText(frameBits.toString()), rs(frame)));
        let total = frame, still = !String(v.fps || '').trim(), rate = null;
        if (!still) {
          const fps = rIn(v.fps, 'fps', { pos: true }), sec = rIn(v.sec, T('t.seconds.5fb1db', 'Seconds', '秒数'), { pos: true });
          total = mul(mul(frame, fps), sec);
          steps.push(TF('t.frames-a-second-s-b.850160', '× {0} frames a second × {1} s = {2} B', '× {0} フレーム/秒 × {1} 秒 = {2} B', rs(fps), rs(sec), rs(total)));
          rate = mul(R(frameBits), fps);
        }
        if (String(v.ratio || '').trim()) {
          const rt = String(v.ratio).trim(), m = /^1\s*\/\s*(.+)$/.exec(rt), k = rIn(m ? m[1] : rt, T('t.compression.46ead4', 'Compression', '圧縮率'), { pos: true });
          total = div(total, k); if (rate) rate = div(rate, k);
          steps.push(TF('t.compression-b.65646a', '÷ {0} (compression) = {1} B', '÷ {0}（圧縮）= {1} B', rs(k), rs(total)));
        }
        const tb = num(total);
        return { ans: rs(total) + ' B', sub: '(' + bShow(tb).replace(/^[^(]*\(|\)$/g, '') + ')', note: rate ? TF('t.bit-rate-mbit-s.66fe35', 'Bit rate {0} Mbit/s', 'ビットレート {0} Mbit/s', S(num(rate) / 1e6, 6)) : '', steps,
          blocks: [linkBtn(T('t.sound-pcm.17b123', 'Sound: PCM', '音：PCM'), () => Q.open('pcm', {}, H.A()))], answer: v.w + '×' + v.h + (still ? '' : ' ' + v.fps + ' fps ' + v.sec + ' s') + ': ' + rs(total) + ' B (' + S(tb / 1e6, 6) + ' MB)' };
      } }
  ];
  Q.add('sysperf', (arg) => H.modeTool('sysperf', T('t.queues-reliability.081f9b', 'Queues, reliability, performance and networks', '待ち行列・信頼性・性能・ネットワーク'), MODES(), arg));
})();
