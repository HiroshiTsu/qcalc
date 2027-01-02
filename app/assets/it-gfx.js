'use strict';
/* QCalc 2.0.0 (group 3, item 26) — graphics and games: 2D and 3D transforms in homogeneous coordinates (each matrix, the product in the
 * order of application, the points moved, drawn before and after), vectors (dot and cross products, lengths, the angle, projections,
 * areas), the distance from a point to a line or a segment (2D, with an equation too, and 3D), lerp with easing and inverse lerp (numbers,
 * points, colours), Bézier curves (de Casteljau, the tangent, the length, the bounding box; the control points dragged with a finger) and
 * an introduction to quaternions (axis and angle, q v q*, the matrix, two rotations in a row). Exact values from the engine (√3/2) where
 * there are some; checked by the engine. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, svg, table, SetErr, showN, realIn, engOpts } = H;
  // (a word whose translation elsewhere means another thing: "Step (trace)" first, else "Step")
  const TC = H.TC; // ((2.2.0, D-060【１】) by the ID
  Q._.gfx = Q._.gfx || {};
  const cl = (x) => (Math.abs(x) < 1e-11 ? 0 : Number(x.toPrecision(12)));
  const SA = (x, d) => showN(cl(x), d || 6);
  const SN = (x, d) => SA(x, d).replace(/^≈ /, '');
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const DW = 320, txtW = (t, fs) => H.txtW(t, fs);
  const lkRow = (k, cells, cls) => ({ cells, attrs: { 'data-lk': k, tabindex: '0' }, cls: cls || '' });
  const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9) * Math.max(1, Math.abs(a), Math.abs(b));
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  // a vector shown: (1, 2, 3), ≈ once in front when a part is rounded
  const vS = (a, d) => { const r = a.map((x) => SA(x, d)); return (r.some((s) => s.startsWith('≈')) ? '≈ ' : '') + '(' + r.map((s) => s.replace(/^≈ /, '')).join(LJ()) + ')'; };
  const vN = (a) => '(' + a.map((x) => SN(x)).join(LJ()) + ')';
  const eNum = (x) => (Number.isInteger(x) ? String(x) : String(x)).replace('e', 'E');
  const eVec = (a) => '[' + a.map(eNum).join(', ') + ']';
  const add = (a, b) => a.map((x, i) => x + b[i]), sub = (a, b) => a.map((x, i) => x - b[i]), mul = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0), norm = (a) => Math.sqrt(dot(a, a));
  // ((2.2.1, GX-2) 0 when x is only what the rounding of its parts (of the size s) leaves: (0.1, 0.2) and (0.3, 0.6) were said to turn left)
  const zeroOf = (x, s) => (Math.abs(x) <= 1e-13 * s ? 0 : x);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const pn = (x) => (x < 0 ? '(' + SN(x) + ')' : SN(x));

  // ------------------------------------------------------------ the engine: a decimal, and the exact form when it has one (√3/2)
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const exOk = (s) => /^[\d\s√()+\-−×/.,π]+$/.test(s) && s.length <= 28;
  const tidyEx = (s) => s.replace(/√\((\d+)\)/g, '√$1').replace(/(\d) × √/g, '$1√').replace(/ \/ /g, '/').replace(/^\(([^()]+)\)\/(\d+)$/, '$1/$2')
    .replace(/^\((\d+)\/(\d+)\) × √(\d+)$/, '$1√$3/$2').replace(/^(\d+)\/√(\d+)$/, (m, n, k) => { const g = gcd(Number(n), Number(k)), a = Number(n) / g, b = Number(k) / g; return (a === 1 ? '' : a) + '√' + k + (b === 1 ? '' : '/' + b); }).replace(/(^|[^\d])1\/√2(?!\d)/g, '$1√2/2').replace(/(^|[^\d])1\/√3(?!\d)/g, '$1√3/3')
    .replace(/(\d)\.(\d)/g, '$1' + (A.commaMode() ? ',' : '.') + '$2').replace(/-/g, '−');
  async function engX(expr) {
    let r = null;
    try { r = await A.Bridge.send('calc', { expr, opts: engOpts({ approx: 'auto', fraction: 'decimal', base: 10, grouping: false, notation: 'auto', precision: 30, units: 'none', angle: 'rad', complex: 'rect', max_decimals: -1 }), timeout: 4000 }); } catch (e) { return null; }
    const k = window.QalcCore.answer.kindOf(r);
    if (k.kind !== 'value') return null; // (a check of the tool's own numbers: left out)
    const parts = k.text.split(' ≈ ');
    const v = parts.pop().replace(/^[≈=]\s*/, '').replace(/−/g, '-').trim();
    if (!/^-?\d+(?:\.\d+)?(?:E[-+]?\d+)?$/i.test(v)) return null;
    let ex = parts.length ? tidyEx(parts[0].trim()) : '';
    if (ex && !exOk(ex)) ex = '';
    return { v: Number(v), ex };
  }
  // a value: the exact form and ≈ (√3/2 ≈ 0.866025) when the engine gave one, else the decimal
  const exS = (x, e) => (e && e.ex && near(e.v, x, 1e-8) ? e.ex + ' ≈ ' + SN(x) : SA(x));
  const exVS = (a, es) => (es && es.some((e) => e && e.ex) ? '(' + a.map((x, i) => (es[i] && es[i].ex && near(es[i].v, x, 1e-8) ? es[i].ex : SN(x))).join(LJ()) + ')' + (a.some((x, i) => !(es[i] && es[i].ex) && SA(x).startsWith('≈')) ? ' ≈' : '') + ' ≈ ' + vN(a) : vS(a));
  // √q written as a whole number when it is one (√25 = 5), else √q (q whole) or the decimal
  const rt = (q) => { const r = Math.sqrt(q); return Number.isInteger(cl(r)) ? SN(r) : Number.isInteger(cl(q)) ? '√' + SN(q) : SA(r); };
  const exOnly = (x, e) => (e && e.ex && near(e.v, x, 1e-8) ? e.ex : SA(x));
  const checked = (ok) => (ok ? T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました') : '');

  // ------------------------------------------------------------ what is typed
  function vecIn(t, what, dims) {
    const a = H.numList(t, what, 6);
    if (!a.length) throw SetErr('t.a-number-is-needed.460f44', '{0}: a number is needed', '{0}：数を入れてください', what);
    if (!dims.includes(a.length)) throw SetErr('t.numbers.509c44', '{0}: {1} numbers', '{0}：数を {1} 個', what, dims.join(' / '));
    return a;
  }
  function ptsIn(t, what, dim, max) {
    const L = String(t || '').split('\n').map((s) => s.trim()).filter(Boolean);
    if (!L.length) throw SetErr('t.a-number-is-needed.460f44', '{0}: a number is needed', '{0}：数を入れてください', what);
    if (L.length > max) throw SetErr('t.up-to-lines.4159d4', '{0}: up to {1} lines', '{0}：{1} 行までです', what, max);
    return L.map((l, i) => { const a = H.numList(l.replace(/[()]/g, ' '), what, 4); if (a.length !== dim) throw SetErr('t.line-numbers-are-needed.bf3423', '{0}, line {1}: {2} numbers are needed', '{0} の {1} 行目：数が {2} 個必要です', what, i + 1, dim); return a; });
  }
  // exact cos and sin of an angle in degrees at multiples of 30° and 45° (as text), else null
  function trigEx(deg) {
    const C = { 0: '1', 30: '√3/2', 45: '√2/2', 60: '1/2', 90: '0' };
    const cosE = (a) => { let b = ((a % 360) + 360) % 360, s = 1; if (b > 180) b = 360 - b; if (b > 90) { b = 180 - b; s = -1; } const c = C[Math.round(b * 1e6) / 1e6]; return c === undefined ? null : c === '0' ? '0' : (s < 0 ? '−' : '') + c; };
    const c = cosE(deg), s = cosE(90 - deg);
    return c !== null && s !== null ? { c, s } : null;
  }
  const negE = (e) => (e === '0' ? '0' : e.startsWith('−') ? e.slice(1) : '−' + e);

  // ------------------------------------------------------------ drawing: a plane with the same scale on both axes
  const niceStep = (span) => { const p = 10 ** Math.floor(Math.log10(span)), m = span / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  function plane(pts, o) {
    o = o || {};
    const xs = pts.map((p) => p[0]).concat([0]), ys = pts.map((p) => p[1]).concat([0]);
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const span = Math.max(x1 - x0, y1 - y0, 1e-6), pad = span * (o.pad || 0.1);
    x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
    const M = 14, Hmax = o.hmax || 290, k = Math.min((DW - 2 * M) / (x1 - x0), (Hmax - 2 * M) / (y1 - y0));
    const Hh = Math.ceil((y1 - y0) * k + 2 * M), ox = (DW - (x1 - x0) * k) / 2;
    const X = (x) => ox + (x - x0) * k, Y = (y) => Hh - M - (y - y0) * k;
    const s = svg('svg', { viewBox: `0 0 ${DW} ${Hh}`, width: DW, height: Hh, class: 'it-mgd it-gx', role: 'img', 'aria-label': o.aria || '' });
    if (o.grid !== false) {
      const st = niceStep(span / 5);
      for (let g = Math.ceil(x0 / st) * st; g <= x1 + 1e-9; g += st) if (Math.abs(g) > st / 2) s.append(svg('line', { x1: X(g), x2: X(g), y1: Y(y0), y2: Y(y1), class: 'it-gx-grid' }));
      for (let g = Math.ceil(y0 / st) * st; g <= y1 + 1e-9; g += st) if (Math.abs(g) > st / 2) s.append(svg('line', { x1: X(x0), x2: X(x1), y1: Y(g), y2: Y(g), class: 'it-gx-grid' }));
      s.append(svg('line', { x1: X(x0), x2: X(x1), y1: Y(0), y2: Y(0), class: 'it-ch-ax' }), svg('line', { x1: X(0), x2: X(0), y1: Y(y0), y2: Y(y1), class: 'it-ch-ax' }),
        svg('text', { x: X(x1) - 2, y: Y(0) - 4, 'text-anchor': 'end', class: 'it-ch-t' }, 'x'), svg('text', { x: X(0) + 4, y: Y(y1) + 10, class: 'it-ch-t' }, 'y'));
      if (X(st) < X(x1) - 16) s.append(svg('text', { x: X(st), y: Math.min(Y(0) + 12, Hh - 3), 'text-anchor': 'middle', class: 'it-ch-t' }, SN(st)));
    }
    // a label kept inside the picture, and off the labels put before it in the same drawing (P1′ to P4′ of points near one another lay on one another): a line higher, lower, or to the side
    let put = [], fresh = false;
    const lab = (x, y, t, cls, anchor) => {
      const w = txtW(t, 11), an = anchor || 'start', x0l = an === 'start' ? x : an === 'end' ? x - w : x - w / 2;
      const at = (dx, dy) => [Math.max(2, Math.min(DW - 2 - w, x0l + dx)), Math.max(11, Math.min(Hh - 3, y + dy))], hit = ([a, b]) => put.some((q) => a < q[0] + q[2] && q[0] < a + w && Math.abs(b - q[1]) < 11);
      if (!fresh) { fresh = true; put = []; Promise.resolve().then(() => { fresh = false; }); }
      const spots = [[0, 0]]; for (const r of [12, 24, 36]) spots.push([0, -r], [0, r], [-w - 10, 0], [-w - 10, -r], [-w - 10, r], [w + 6, 0]);
      const [xl, yl] = spots.map(([dx, dy]) => at(dx, dy)).find((q) => !hit(q)) || at(0, 0);
      put.push([xl, yl, w]);
      return svg('text', { x: f1(xl), y: f1(yl), class: cls || 'it-gx-t' }, t);
    };
    return { s, X, Y, k, Hh, lab, x0, x1, y0, y1, inv: (px, py) => [x0 + (px - ox) / k, y0 + (Hh - M - py) / k] };
  }
  function arrow(x1, y1, x2, y2, cls) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, h = Math.min(9, L * 0.45), w = h * 0.45;
    return [svg('line', { x1: f1(x1), y1: f1(y1), x2: f1(x2 - ux * h * 0.7), y2: f1(y2 - uy * h * 0.7), class: 'it-gx-l ' + cls }),
      svg('path', { d: `M${f1(x2)} ${f1(y2)} L${f1(x2 - ux * h - uy * w)} ${f1(y2 - uy * h + ux * w)} L${f1(x2 - ux * h + uy * w)} ${f1(y2 - uy * h - ux * w)} Z`, class: 'it-gx-ah ' + cls })];
  }
  const grp = (lk, ...kids) => svg('g', lk ? { 'data-lk': lk, tabindex: '0' } : {}, ...kids.flat());
  // 3D in the oblique (cabinet) projection of the textbooks: y to the right, z up, x towards the viewer drawn at 45° to the lower left
  // at half its length (a true isometric view would hide vectors near (1, 1, 1), as in the examples)
  const KX = 0.5 * Math.SQRT1_2;
  const iso = (p) => [p[1] - KX * p[0], p[2] - KX * p[0]];
  function axes3(P, len) {
    const g = svg('g', {});
    for (const [v, n] of [[[len, 0, 0], 'x'], [[0, len, 0], 'y'], [[0, 0, len], 'z']]) {
      const a = iso(v);
      g.append(svg('line', { x1: f1(P.X(0)), y1: f1(P.Y(0)), x2: f1(P.X(a[0])), y2: f1(P.Y(a[1])), class: 'it-ch-ax' }), P.lab(P.X(a[0]) + (n === 'x' ? -10 : 3), P.Y(a[1]) + (n === 'z' ? -2 : 4), n, 'it-ch-t'));
    }
    return g;
  }
  const matPre = (M, cells) => {
    const C = M.map((r, i) => r.map((x, j) => (cells ? cells[i][j] : SN(x, 5))));
    const w = C[0].map((_, j) => Math.max(...C.map((r) => Array.from(r[j]).length)));
    return el('pre', { class: 'it-mono it-mat', text: C.map((r) => '│ ' + r.map((c, j) => ' '.repeat(w[j] - Array.from(c).length) + c).join('  ') + ' │').join('\n') });
  };
  const stepM = (title, M, cells) => el('div', {}, el('div', { class: 'it-op', text: title }), matPre(M, cells));
  const mmul = (A1, B1) => A1.map((r) => B1[0].map((_, j) => r.reduce((t, x, k) => t + x * B1[k][j], 0)));
  const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));

  // ------------------------------------------------------------ transforms in homogeneous coordinates
  const OPW = { t: 'T', translate: 'T', move: 'T', '移動': 'T', '平行移動': 'T', r: 'R', rotate: 'R', '回転': 'R', s: 'S', scale: 'S', '拡大': 'S', '拡大縮小': 'S', '縮小': 'S',
    h: 'H', shear: 'H', 'せん断': 'H', f: 'F', reflect: 'F', flip: 'F', mirror: 'F', '反転': 'F', '対称': 'F', '鏡映': 'F' };
  // one operation: { k: T R S H F, a: numbers, ax (3D rotation axis x y z or a vector), pl (the mirror), c (a centre), line: text }
  function opLine(l, i, dim) {
    const toks = l.trim().replace(/[()]/g, ' ').split(A.commaMode() ? /[\s;]+/ : /[\s,;]+/).filter(Boolean);
    const w0 = toks.shift() || l.trim(), w = w0.toLowerCase(); // ((2.2.1, NG-608) "(" or "," alone: not understood, as any other word)
    let k = OPW[w], ax = null;
    if (dim === 3 && /^r[xyz]$/.test(w)) { k = 'R'; ax = w[1]; }
    if (!k) throw SetErr('t.line-not-understood-t-r-s-h.73a5a0', 'Line {0}: not understood: {1} (T, R, S, H, F)', '{0} 行目：読めません：{1}（T、R、S、H、F）', i + 1, H.clipT(w0, 12));
    const rest = toks.filter((x) => !/^(about|around|at|by|中心|を中心に|deg|°)$/i.test(x)).map((x) => x.replace(/°$/, ''));
    const nums = (n0, n1) => { if (rest.length < n0 || rest.length > n1) throw SetErr('t.line-numbers-after.126e64', 'Line {0}: {1} numbers after {2}', '{0} 行目：{2} のあとに数を {1} 個', i + 1, n0 === n1 ? n0 : n0 + '–' + n1, w0); return rest.map((x) => realIn(x, TF('t.line.fd08bf', 'Line {0}', '{0} 行目', i + 1))); };
    if (k === 'F') {
      const p = rest.filter((x) => !/^(axis|plane|軸|平面)$/i.test(x)).join('').toLowerCase().replace('−', '-').replace('＝', '='); // ((2.2.1, GX-1) all of it: F y = x was F y, the y axis)
      const ok2 = ['x', 'y', 'o', 'origin', 'y=x', 'y=-x'], ok3 = ['xy', 'yz', 'zx', 'xz', 'o', 'origin'];
      if (!(dim === 2 ? ok2 : ok3).includes(p)) throw SetErr('t.line-f-and.eb3ab9', 'Line {0}: F and {1}', '{0} 行目：F と {1}', i + 1, (dim === 2 ? ok2 : ok3).filter((x) => x !== 'origin').join(' / '));
      return { k, pl: p === 'origin' ? 'o' : p === 'xz' ? 'zx' : p, line: l.trim() };
    }
    if (k === 'T') return { k, a: nums(dim, dim), line: l.trim() };
    if (k === 'H') { if (dim === 3) throw SetErr('t.line-not-understood-t-r-s-h.73a5a0', 'Line {0}: not understood: {1} (T, R, S, H, F)', '{0} 行目：読めません：{1}（T、R、S、H、F）', i + 1, w0); return { k, a: nums(2, 2), line: l.trim() }; }
    if (k === 'S') { const a = nums(1, dim === 2 ? 4 : 3); if (dim === 2) return { k, a: a.length === 1 ? [a[0], a[0]] : a.slice(0, 2), c: a.length === 4 ? a.slice(2) : a.length === 3 ? null : null, bad: a.length === 3, line: l.trim() }; if (a.length === 2) throw SetErr('t.line-numbers-after.126e64', 'Line {0}: {1} numbers after {2}', '{0} 行目：{2} のあとに数を {1} 個', i + 1, '1 / 3', w0); return { k, a: a.length === 1 ? [a[0], a[0], a[0]] : a, line: l.trim() }; }
    // R: 2D "R 30" or "R 30 1 1" (about the point (1, 1)); 3D "Rx 30" or "R 30 1 1 0" (about the axis (1, 1, 0) through the origin)
    if (dim === 2) { const a = nums(1, 3); if (a.length === 2) throw SetErr('t.line-numbers-after.126e64', 'Line {0}: {1} numbers after {2}', '{0} 行目：{2} のあとに数を {1} 個', i + 1, '1 / 3', w0); return { k, a: [a[0]], c: a.length === 3 ? a.slice(1) : null, line: l.trim() }; }
    if (ax) return { k, a: nums(1, 1), ax, line: l.trim() };
    const a = nums(4, 4);
    if (!(norm(a.slice(1)) > 0)) throw SetErr('t.line-the-axis-must-not-be-0.b904c3', 'Line {0}: the axis must not be (0, 0, 0)', '{0} 行目：軸が (0, 0, 0) です', i + 1);
    return { k, a: [a[0]], ax: a.slice(1), line: l.trim() };
  }
  // the matrix of an operation: M (numbers), E (for the engine), D (shown: exact where known), name
  function opMat(o, dim) {
    const n = dim + 1, M = eye(n), E = eye(n).map((r) => r.map(String)), D = eye(n).map((r) => r.map(String));
    const setv = (i, j, x, e, d) => { M[i][j] = x; E[i][j] = e; D[i][j] = d !== undefined ? d : SN(x, 5); };
    const nm = (x) => eNum(x);
    let name = '';
    const rot2 = (i, j, th) => { const c = Math.cos(th * Math.PI / 180), s = Math.sin(th * Math.PI / 180), ex = trigEx(th);
      setv(i, i, c, 'cos(' + nm(th) + '°)', ex ? ex.c : undefined); setv(i, j, -s, '-sin(' + nm(th) + '°)', ex ? negE(ex.s) : undefined);
      setv(j, i, s, 'sin(' + nm(th) + '°)', ex ? ex.s : undefined); setv(j, j, c, 'cos(' + nm(th) + '°)', ex ? ex.c : undefined); };
    if (o.k === 'T') { o.a.forEach((x, i) => setv(i, dim, x, nm(x))); name = TF('t.translate-by.3693d5', 'Translate by {0}', '平行移動 {0}', vN(o.a)); }
    else if (o.k === 'S') { o.a.forEach((x, i) => setv(i, i, x, nm(x))); name = TF('t.scale-by.e38a80', 'Scale by {0}', '拡大・縮小 {0}', o.a.every((x) => x === o.a[0]) ? SN(o.a[0]) : vN(o.a)); }
    else if (o.k === 'H') { setv(0, 1, o.a[0], nm(o.a[0])); setv(1, 0, o.a[1], nm(o.a[1])); name = TF('t.shear-by.ed46f8', 'Shear by {0}', 'せん断 {0}', vN(o.a)); }
    else if (o.k === 'F') {
      if (dim === 2) {
        if (o.pl === 'x') { setv(1, 1, -1, '-1'); } else if (o.pl === 'y') { setv(0, 0, -1, '-1'); } else if (o.pl === 'o') { setv(0, 0, -1, '-1'); setv(1, 1, -1, '-1'); }
        else { const sg = o.pl === 'y=x' ? 1 : -1; setv(0, 0, 0, '0'); setv(1, 1, 0, '0'); setv(0, 1, sg, String(sg)); setv(1, 0, sg, String(sg)); }
      } else {
        const idx = { xy: [2], yz: [0], zx: [1], o: [0, 1, 2] }[o.pl];
        idx.forEach((i) => setv(i, i, -1, '-1'));
      }
      name = o.pl === 'o' ? T('t.reflect-through-the-origin.97d192', 'Reflect through the origin', '原点について対称') : TF('t.reflect-in.508309', 'Reflect in {0}', '{0} について対称', dim === 2 ? (o.pl === 'x' ? T('t.the-x-axis.7ad8df', 'the x axis', 'x 軸') : o.pl === 'y' ? T('t.the-y-axis.f4dde2', 'the y axis', 'y 軸') : o.pl.replace('-', '−')) : TF('t.the-plane.7297fa', 'the {0} plane', '{0} 平面', o.pl));
    } else if (o.k === 'R') {
      const th = o.a[0];
      if (dim === 2) { rot2(0, 1, th); name = TF('t.rotate-by.8de968', 'Rotate by {0}°', '{0}° 回転', SN(th)); }
      else if (typeof o.ax === 'string') { const ij = { x: [1, 2], y: [2, 0], z: [0, 1] }[o.ax]; rot2(ij[0], ij[1], th); name = TF('t.rotate-by-about-the-axis.783aab', 'Rotate by {0}° about the {1} axis', '{1} 軸のまわりに {0}° 回転', SN(th), o.ax); }
      else {
        // Rodrigues: R = cos θ I + sin θ [u]× + (1 − cos θ) u uᵀ
        const L = norm(o.ax), u = o.ax.map((x) => x / L), c = Math.cos(th * Math.PI / 180), s = Math.sin(th * Math.PI / 180);
        const eu = o.ax.map((x) => '(' + nm(x) + ')/sqrt(' + o.ax.map((y) => '(' + nm(y) + ')^2').join('+') + ')'), ec = 'cos(' + nm(th) + '°)', es = 'sin(' + nm(th) + '°)';
        const K = [[0, -u[2], u[1]], [u[2], 0, -u[0]], [-u[1], u[0], 0]], EK = [['0', '-' + eu[2], eu[1]], [eu[2], '0', '-' + eu[0]], ['-' + eu[1], eu[0], '0']];
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) setv(i, j, (i === j ? c : 0) + s * K[i][j] + (1 - c) * u[i] * u[j], (i === j ? ec + '+' : '') + es + '*(' + EK[i][j] + ')+(1-' + ec + ')*' + eu[i] + '*' + eu[j]);
        name = TF('t.rotate-by-about-the-axis.2d9c69', 'Rotate by {0}° about the axis {1}', '軸 {1} のまわりに {0}° 回転', SN(th), vN(o.ax));
      }
    }
    // about a centre c (2D): T(c) · M · T(−c)
    if (o.c) {
      const Tc = eye(3), Tm = eye(3); Tc[0][2] = o.c[0]; Tc[1][2] = o.c[1]; Tm[0][2] = -o.c[0]; Tm[1][2] = -o.c[1];
      const R = mmul(mmul(Tc, M), Tm);
      const eM = '[' + E.map((r) => '[' + r.join(', ') + ']').join(', ') + ']', eT = (a, b) => '[[1, 0, ' + nm(a) + '], [0, 1, ' + nm(b) + '], [0, 0, 1]]';
      const Ec = eT(o.c[0], o.c[1]) + '*' + eM + '*' + eT(-o.c[0], -o.c[1]);
      return { M: R, E: null, Etext: Ec, D: R.map((r) => r.map((x) => SN(x, 5))), name: name + ' ' + TF('t.about.a5d14e', 'about {0}', '（中心 {0}）', vN(o.c)), about: TF('t.t-m-t.9944ce', '= T{0} · M · T{1}', '= T{0}・M・T{1}', vN(o.c), vN(o.c.map((x) => -x))), c: o.c };
    }
    return { M, E, Etext: '[' + E.map((r) => '[' + r.join(', ') + ']').join(', ') + ']', D, name };
  }
  async function xform(v, ctx, dim) {
    if (!opt(v.ops) || !opt(v.p)) return null;
    const L = String(v.ops).split('\n').map((s) => s.trim()).filter(Boolean);
    if (L.length > 12) throw SetErr('t.up-to-lines.4159d4', '{0}: up to {1} lines', '{0}：{1} 行までです', T('t.operations.a1fdaa', 'Operations', '操作'), 12);
    const ops = L.map((l, i) => opLine(l, i, dim));
    for (const [i, o] of ops.entries()) if (o.bad) throw SetErr('t.line-numbers-after.126e64', 'Line {0}: {1} numbers after {2}', '{0} 行目：{2} のあとに数を {1} 個', i + 1, '1 / 2 / 4', 'S');
    const P = ptsIn(v.p, T('t.points.4b2a6a', 'Points', '点'), dim, 50);
    const mats = ops.map((o) => opMat(o, dim));
    let Mc = eye(dim + 1);
    for (const m of mats) Mc = mmul(m.M, Mc);
    const P1 = P.map((p) => { const h = mmul(Mc, p.concat([1]).map((x) => [x])).map((r) => r[0]); return h.slice(0, dim); });
    // the engine: the product written M_k · … · M_1, each entry and the points (exact where it can)
    const eProd = mats.slice().reverse().map((m) => m.Etext).join('*');
    const ent = [];
    for (let i = 0; i < dim; i++) for (let j = 0; j <= dim; j++) ent.push([i, j]);
    const eEnt = await Promise.all(ent.map(([i, j]) => engX('element(' + eProd + '; ' + (i + 1) + '; ' + (j + 1) + ')')));
    if (ctx.stale()) return null;
    const nPe = Math.min(P.length, dim === 2 ? 8 : 5);
    const eP = await Promise.all(P.slice(0, nPe).flatMap((p) => p.map((_, i) => engX('element(' + eProd + '*[' + p.concat([1]).map((x) => '[' + eNum(x) + ']').join(', ') + ']; ' + (i + 1) + '; 1)'))));
    if (ctx.stale()) return null;
    const okE = eEnt.every((e, n) => e && near(e.v, Mc[ent[n][0]][ent[n][1]], 1e-8)) && eP.every((e, n) => e && near(e.v, P1[Math.floor(n / dim)][n % dim], 1e-8));
    const Dc = Mc.map((r, i) => r.map((x, j) => { const n = ent.findIndex((e) => e[0] === i && e[1] === j); const e = n >= 0 ? eEnt[n] : null; return e && e.ex && near(e.v, x, 1e-8) ? e.ex : SN(x, 5); }));
    const circ = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫'];
    const steps = mats.map((m, i) => stepM(circ[i] + ' ' + m.name + (m.about ? ' ' + m.about : ''), m.M, m.D));
    steps.push(stepM(mats.length > 1 ? TF('t.m-the-first-on-the-right.cda4e8', 'M = {0} (the first on the right)', 'M = {0}（右から先に掛かる）', mats.map((_, i) => 'M' + (mats.length - i)).join(' · ')) : 'M = M1', Mc, Dc));
    const pT = (p, i) => 'P' + (i + 1);
    // x′ = a·x + b·y + c written out, then with the numbers of P1
    const lin = (r, vals) => { let t = ''; r.slice(0, dim).forEach((a, j) => { const c0 = cl(a) * (vals && !vals[j] ? Math.sign(a) : 1); if (!c0) return; const w = (Math.abs(c0) === 1 ? '' : SN(Math.abs(c0), 5) + (vals ? '·' : '')) + (vals ? pn(vals[j]) : 'xyz'[j]); t += t ? (c0 < 0 ? ' − ' : ' + ') + w : (c0 < 0 ? '−' : '') + w; }); const c = cl(r[dim]); if (c) t += t ? (c < 0 ? ' − ' : ' + ') + SN(Math.abs(c), 5) : SN(c, 5); return t || '0'; };
    steps.push(Mc.slice(0, dim).map((r, i) => 'xyz'[i] + '′ = ' + lin(r)).join(LJ()));
    steps.push(TF('t.m.8964cc', '{0}′ = M · {1} = {2} = {3}', '{0}′ = M・{1} = {2} = {3}', pT(P[0], 0), vN(P[0].concat([1])), '(' + Mc.slice(0, dim).map((r) => lin(r, P[0])).join(LJ()) + ')', exVS(P1[0], eP.slice(0, dim))));
    const det = dim === 2 ? Mc[0][0] * Mc[1][1] - Mc[0][1] * Mc[1][0] : dot(Mc[0].slice(0, 3), cross(Mc[1].slice(0, 3), Mc[2].slice(0, 3)));
    const head = [T('t.point.f79a28', 'Point', '点')].concat(dim === 2 ? ['x', 'y', 'x′', 'y′'] : ['x', 'y', 'z', 'x′', 'y′', 'z′']);
    const rows = P.map((p, i) => lkRow('p' + i, [pT(p, i)].concat(p.map((x) => SN(x)), P1[i].map((x, j) => (i < nPe ? exS(x, eP[i * dim + j]) : SA(x))))));
    // the drawing: before (dashed) and after
    const fig = [];
    if (dim === 2) {
      const cen = mats.filter((m) => m.c).map((m) => m.c);
      const D = plane(P.concat(P1, cen), { aria: T('t.before-and-after.840d87', 'Before and after', '変換の前とあと') });
      const poly = (Q2, cls) => (Q2.length >= 3 ? svg('polygon', { points: Q2.map((p) => f1(D.X(p[0])) + ',' + f1(D.Y(p[1]))).join(' '), class: cls }) : svg('polyline', { points: Q2.map((p) => f1(D.X(p[0])) + ',' + f1(D.Y(p[1]))).join(' '), class: cls }));
      D.s.append(poly(P, 'it-gx-sh0'), poly(P1, 'it-gx-sh1'));
      for (const c of cen) D.s.append(svg('path', { d: `M${f1(D.X(c[0]) - 5)} ${f1(D.Y(c[1]))} h10 M${f1(D.X(c[0]))} ${f1(D.Y(c[1]) - 5)} v10`, class: 'it-gx-l it-gx-g' }));
      P.forEach((p, i) => {
        const a = [D.X(p[0]), D.Y(p[1])], b = [D.X(P1[i][0]), D.Y(P1[i][1])];
        D.s.append(grp('p' + i, svg('line', { x1: f1(a[0]), y1: f1(a[1]), x2: f1(b[0]), y2: f1(b[1]), class: 'it-gx-tr' }), svg('circle', { cx: f1(a[0]), cy: f1(a[1]), r: 3, class: 'it-gx-d0' }), svg('circle', { cx: f1(b[0]), cy: f1(b[1]), r: 3.4, class: 'it-gx-d1' }),
          P.length <= 8 ? D.lab(b[0] + 5, b[1] - 5, pT(p, i) + '′') : null, P.length <= 8 ? D.lab(a[0] + 5, a[1] + 12, pT(p, i), 'it-ch-t') : null));
      });
      fig.push(el('div', { class: 'it-tw' }, D.s));
    } else {
      const Pi = P.map(iso), P1i = P1.map(iso), len = Math.max(1, ...P.concat(P1).map((p) => Math.max(...p.map(Math.abs)))) * 1.1;
      const D = plane(Pi.concat(P1i, [iso([len, 0, 0]), iso([0, len, 0]), iso([0, 0, len])]), { grid: false, aria: T('t.before-and-after.840d87', 'Before and after', '変換の前とあと') });
      D.s.append(axes3(D, len));
      const poly = (Q2, cls) => svg(Q2.length >= 3 ? 'polygon' : 'polyline', { points: Q2.map((p) => f1(D.X(p[0])) + ',' + f1(D.Y(p[1]))).join(' '), class: cls });
      D.s.append(poly(Pi, 'it-gx-sh0'), poly(P1i, 'it-gx-sh1'));
      Pi.forEach((a0, i) => {
        const a = [D.X(a0[0]), D.Y(a0[1])], b = [D.X(P1i[i][0]), D.Y(P1i[i][1])];
        D.s.append(grp('p' + i, svg('line', { x1: f1(a[0]), y1: f1(a[1]), x2: f1(b[0]), y2: f1(b[1]), class: 'it-gx-tr' }), svg('circle', { cx: f1(a[0]), cy: f1(a[1]), r: 3, class: 'it-gx-d0' }), svg('circle', { cx: f1(b[0]), cy: f1(b[1]), r: 3.4, class: 'it-gx-d1' }),
          P.length <= 8 ? D.lab(b[0] + 5, b[1] - 5, 'P' + (i + 1) + '′') : null));
      });
      fig.push(el('div', { class: 'it-tw' }, D.s));
    }
    const notes = [checked(okE), TF('t.det.1ef357', 'det = {0}: {1} × {2}', 'det = {0}：{1}が {2} 倍', SN(det), dim === 2 ? T('t.areas.ac286c', 'areas', '面積') : T('t.volumes.e44dfa', 'volumes', '体積'), SN(Math.abs(det))) + (det < 0 ? ' · ' + T('t.mirrored-the-order-of-the.4ad0d4', 'mirrored (the order of the corners is reversed)', '鏡に映した向き（頂点の回る向きが逆）') : '')].filter(Boolean);
    const ans = el('span', { 'data-lk': 'p0', tabindex: '0', text: (P.length > 1 ? TF('t.points.15cbb1', '{0} points: ', '{0} 点：', P.length) : '') + pT(P[0], 0) + '′ = ' + exVS(P1[0], eP.slice(0, dim)) });
    return { ans, sub: P.length > 1 ? '(' + P1.slice(1, 4).map((p, i) => pT(p, i + 1) + '′ ' + vS(p)).join(LJ()) + (P.length > 4 ? ' …' : '') + ')' : '', steps, note: notes.join(' · '),
      blocks: fig.concat([table(head, rows)]), answer: H.oneLine(v.ops) + ': ' + pT(P[0], 0) + '′ = ' + vS(P1[0]), table: { head, rows: rows.map((r) => r.cells), title: dim === 2 ? T('t.2d-transform.9f9762', '2D transform', '2D の変換') : T('t.3d-transform.f988e5', '3D transform', '3D の変換') } };
  }

  // ------------------------------------------------------------ vectors
  async function vectors(v, ctx) {
    if (!opt(v.a) || !opt(v.b)) return null;
    const a = vecIn(v.a, 'a', [2, 3]), b = vecIn(v.b, 'b', [2, 3]);
    if (a.length !== b.length) throw SetErr('t.a-and-b-need-the-same-number.e9986a', 'a and b need the same number of parts', 'a と b の成分の数をそろえてください');
    const n = a.length, na = norm(a), nb = norm(b), d = zeroOf(dot(a, b), na * nb);
    const ea = eVec(a), eb = eVec(b);
    const [eD, eNa, eNb, eC, eTh, eCr] = await Promise.all([engX('dot(' + ea + '; ' + eb + ')'), engX('norm(' + ea + ')'), engX('norm(' + eb + ')'),
      na && nb ? engX('dot(' + ea + '; ' + eb + ')/(norm(' + ea + ')*norm(' + eb + '))') : null, na && nb ? engX('acos(dot(' + ea + '; ' + eb + ')/(norm(' + ea + ')*norm(' + eb + ')))*180/pi') : null,
      n === 3 ? engX('norm(cross(' + ea + '; ' + eb + '))') : null]);
    if (ctx.stale()) return null;
    const cosT = na && nb ? Math.max(-1, Math.min(1, d / (na * nb))) : null, th = cosT === null ? null : Math.acos(cosT) * 180 / Math.PI;
    const cr = n === 3 ? cross(a, b) : null, cz = n === 2 ? zeroOf(a[0] * b[1] - a[1] * b[0], na * nb) : null, area = n === 3 ? zeroOf(norm(cr), na * nb) : Math.abs(cz);
    const steps = [], rows = [];
    steps.push(TF('t.a-b.8b58dc', 'a · b = {0} = {1}', 'a・b = {0} = {1}', a.map((x, i) => pn(x) + '×' + pn(b[i])).join(' + '), exS(d, eD)));
    steps.push(TF('t.a-b.197c46', '|a| = √({0}) = {1}; |b| = √({2}) = {3}', '|a| = √({0}) = {1}、|b| = √({2}) = {3}', a.map((x) => pn(x) + '²').join(' + '), exS(na, eNa), b.map((x) => pn(x) + '²').join(' + '), exS(nb, eNb)));
    if (cosT !== null) steps.push(TF('t.cos-a-b-a-b.7647d7', 'cos θ = a·b ÷ (|a| |b|) = {0} ÷ ({1} × {2}) = {3} → θ = {4}', 'cos θ = a・b ÷ (|a| |b|) = {0} ÷ ({1} × {2}) = {3} → θ = {4}', SN(d), exOnly(na, eNa), exOnly(nb, eNb), exS(cosT, eC), SA(th, 6) + '° (' + SA(th * Math.PI / 180, 6).replace(/^≈ /, '') + ' rad)'));
    if (n === 3) steps.push(TF('t.a-b-a-b.5fa8b5', 'a × b = ({0}) = {1}; |a × b| = {2}', 'a × b = ({0}) = {1}、|a × b| = {2}', [[1, 2], [2, 0], [0, 1]].map(([i, j]) => pn(a[i]) + '×' + pn(b[j]) + ' − ' + pn(a[j]) + '×' + pn(b[i])).join(LJ()), vS(cr), exS(area, eCr)));
    else steps.push(TF('t.a-b.cd5fdc', 'a × b = {0} = {1}', 'a × b = {0} = {1}', pn(a[0]) + '×' + pn(b[1]) + ' − ' + pn(a[1]) + '×' + pn(b[0]), SN(cz)) + ' → ' + (cz > 0 ? T('t.b-is-to-the-left-of-a.6b755a', 'b is to the left of a (counterclockwise)', 'b は a の左（反時計回り）') : cz < 0 ? T('t.b-is-to-the-right-of-a.dea564', 'b is to the right of a (clockwise)', 'b は a の右（時計回り）') : T('t.parallel.1a9252', 'parallel', '平行')));
    const proj = nb ? mul(b, d / (nb * nb)) : null;
    if (proj) steps.push(TF('t.the-projection-of-a-on-b-a-b.0c0956', 'The projection of a on b: (a·b ÷ |b|²) b = {0} × b = {1}', 'a の b への正射影：(a・b ÷ |b|²) b = {0} × b = {1}', SA(d / (nb * nb)), vS(proj)));
    rows.push(lkRow('sum', ['a + b', vS(add(a, b))]), lkRow('diff', ['a − b', vS(sub(a, b))]), lkRow('dot', ['a · b', exS(d, eD)]), lkRow('na', ['|a|', exS(na, eNa)]), lkRow('nb', ['|b|', exS(nb, eNb)]));
    if (cosT !== null) rows.push(lkRow('ang', [T('t.angle.3b37c6', 'Angle θ', '角度 θ'), SA(th, 6) + '°']), lkRow('ang', ['cos θ', exS(cosT, eC)]));
    if (n === 3) rows.push(lkRow('cr', ['a × b', vS(cr)]));
    else rows.push(lkRow('cr', [T('t.a-b-2d-z-part.edd713', 'a × b (2D, z part)', 'a × b（2D、z 成分）'), SN(cz)]));
    rows.push(lkRow('cr', [T('t.parallelogram-area-a-b.e1e644', 'Parallelogram area |a × b|', '平行四辺形の面積 |a × b|'), exS(area, eCr)]), lkRow('cr', [T('t.triangle-area.f25bde', 'Triangle area', '三角形の面積'), SA(area / 2)]));
    if (proj) rows.push(lkRow('proj', [T('t.projection-of-a-on-b.de6929', 'Projection of a on b', 'a の b への正射影'), vS(proj)]), lkRow('proj', [T('t.its-length-a-b-b.9815be', 'Its length (a·b ÷ |b|)', 'その長さ（a・b ÷ |b|）'), SA(d / nb)]));
    rows.push(lkRow('dist', [T('t.distance-between-the-points.03c2ef', 'Distance between the points a and b', '点 a と点 b の距離'), SA(norm(sub(b, a)))]));
    if (na) rows.push(lkRow('unit', [T('t.unit-vector-of-a.cf9163', 'Unit vector of a', 'a の単位ベクトル'), vS(mul(a, 1 / na))]));
    const okE = eD && near(eD.v, d) && eNa && near(eNa.v, na) && eNb && near(eNb.v, nb) && (cosT === null || (eTh && near(eTh.v, th, 1e-7))) && (n === 2 || (eCr && near(eCr.v, area)));
    // the drawing
    let D;
    if (n === 2) {
      D = plane([a, b, add(a, b), [0, 0]].concat(proj ? [proj] : []), { aria: T('t.the-vectors.2597b0', 'The vectors', 'ベクトル') });
      const O = [D.X(0), D.Y(0)], pa = [D.X(a[0]), D.Y(a[1])], pb = [D.X(b[0]), D.Y(b[1])], ps = [D.X(a[0] + b[0]), D.Y(a[1] + b[1])];
      D.s.append(grp('sum', svg('polyline', { points: [pa, ps, pb].map((p) => f1(p[0]) + ',' + f1(p[1])).join(' '), class: 'it-gx-l it-gx-faint' }), svg('circle', { cx: f1(ps[0]), cy: f1(ps[1]), r: 2.5, class: 'it-gx-d0' }), D.lab(ps[0] + 4, ps[1] - 4, 'a + b', 'it-ch-t')));
      if (proj && na) { const pp = [D.X(proj[0]), D.Y(proj[1])]; D.s.append(grp('proj', svg('line', { x1: f1(pa[0]), y1: f1(pa[1]), x2: f1(pp[0]), y2: f1(pp[1]), class: 'it-gx-l it-gx-g it-mgd-plan' }), svg('line', { x1: f1(O[0]), y1: f1(O[1]), x2: f1(pp[0]), y2: f1(pp[1]), class: 'it-gx-l it-gx-g it-gx-thick' }))); }
      if (cosT !== null) {
        const r = Math.min(26, 0.35 * Math.min(Math.hypot(pa[0] - O[0], pa[1] - O[1]), Math.hypot(pb[0] - O[0], pb[1] - O[1])));
        const aa = Math.atan2(a[1], a[0]), ab = Math.atan2(b[1], b[0]); let dlt = ab - aa; while (dlt > Math.PI) dlt -= 2 * Math.PI; while (dlt < -Math.PI) dlt += 2 * Math.PI;
        const pts = Array.from({ length: 25 }, (_, i) => { const t = aa + dlt * i / 24; return f1(O[0] + r * Math.cos(t)) + ',' + f1(O[1] - r * Math.sin(t)); });
        const tm = aa + dlt / 2;
        D.s.append(grp('ang', svg('polyline', { points: pts.join(' '), class: 'it-gx-l it-gx-c' }), D.lab(O[0] + (r + 6) * Math.cos(tm), O[1] - (r + 6) * Math.sin(tm) + 4, 'θ ' + SN(th, 4) + '°', 'it-gx-t', Math.cos(tm) < 0 ? 'end' : 'start')));
      }
      D.s.append(grp('na', arrow(O[0], O[1], pa[0], pa[1], 'it-gx-a'), D.lab(pa[0] + 4, pa[1] - 4, 'a')), grp('nb', arrow(O[0], O[1], pb[0], pb[1], 'it-gx-b'), D.lab(pb[0] + 4, pb[1] - 4, 'b')));
    } else {
      const crs = area ? mul(cr, Math.max(na, nb) / area) : [0, 0, 0];
      const len = Math.max(na, nb, 1) * 1.1;
      D = plane([a, b, crs, [len, 0, 0], [0, len, 0], [0, 0, len], [0, 0, 0]].map(iso), { grid: false, aria: T('t.the-vectors.2597b0', 'The vectors', 'ベクトル') });
      D.s.append(axes3(D, len));
      const P2 = (p) => { const q = iso(p); return [D.X(q[0]), D.Y(q[1])]; }, O = P2([0, 0, 0]), pa = P2(a), pb = P2(b), pc = P2(crs);
      if (cosT !== null && area > 1e-12) {
        const ua = mul(a, 1 / na), w = cross(cross(a, b), a), uw = mul(w, 1 / norm(w)), r = 0.3 * Math.min(na, nb), t0 = th * Math.PI / 180;
        const pts = Array.from({ length: 25 }, (_, i) => { const t = t0 * i / 24; const p = P2(add(mul(ua, r * Math.cos(t)), mul(uw, r * Math.sin(t)))); return f1(p[0]) + ',' + f1(p[1]); });
        const pm = P2(add(mul(ua, r * 1.5 * Math.cos(t0 / 2)), mul(uw, r * 1.5 * Math.sin(t0 / 2))));
        D.s.append(grp('ang', svg('polyline', { points: pts.join(' '), class: 'it-gx-l it-gx-c' }), D.lab(pm[0] + 3, pm[1], 'θ ' + SN(th, 4) + '°')));
      }
      D.s.append(grp('na', arrow(O[0], O[1], pa[0], pa[1], 'it-gx-a'), D.lab(pa[0] + 4, pa[1] - 4, 'a')), grp('nb', arrow(O[0], O[1], pb[0], pb[1], 'it-gx-b'), D.lab(pb[0] + 4, pb[1] - 4, 'b')));
      if (area > 1e-12) D.s.append(grp('cr', arrow(O[0], O[1], pc[0], pc[1], 'it-gx-c'), D.lab(pc[0] + 4, pc[1] - 4, 'a × b')));
    }
    for (const g of Array.from(D.s.querySelectorAll('[data-lk="ang"]'))) D.s.append(g); // (the angle over the arrows: its words lay under them)
    const rel = d === 0 ? T('t.perpendicular-a-b-0.4b51e3', 'perpendicular: a · b = 0', '垂直：a・b = 0') : area === 0 ? T('t.parallel-a-b-0.29dc1e', 'parallel: a × b = 0', '平行：a × b = 0') : '';
    const ansT = 'a · b = ' + SN(d) + (cosT !== null ? LJ() + 'θ ' + (SA(th, 6).startsWith('≈') ? '≈ ' : '= ') + SN(th, 6) + '°' : '');
    return { val: H.valueFor(d), ans: el('span', { 'data-lk': 'dot', tabindex: '0', text: ansT }), sub: rel ? '(' + rel + ')' : '', steps, note: checked(okE),
      blocks: [el('div', { class: 'it-tw' }, D.s), table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows)], answer: 'a ' + vN(a) + ', b ' + vN(b) + ': ' + ansT,
      table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows: rows.map((r) => r.cells), title: T('t.vectors.c4d8fa', 'Vectors', 'ベクトル') } };
  }

  // ------------------------------------------------------------ a point and a line
  // ax + by + c = 0 from "3x + 4y − 12 = 0", "y = 2x + 1", "x = 3"
  function linEq(s) {
    if (/\d\s+\d/.test(String(s))) throw SetErr('t.the-line-an-equation-like-3x.f4a14c', 'The line: an equation like 3x + 4y − 12 = 0 or y = 2x + 1', '直線：3x + 4y − 12 = 0 や y = 2x + 1 のような式'); // (2 3x is not 23x)
    const t = H.toEng(String(s)).replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/[＝]/g, '=').toLowerCase();
    const sides = t.split('=');
    if (sides.length !== 2 || !sides[0] || !sides[1]) throw SetErr('t.the-line-an-equation-like-3x.f4a14c', 'The line: an equation like 3x + 4y − 12 = 0 or y = 2x + 1', '直線：3x + 4y − 12 = 0 や y = 2x + 1 のような式');
    const co = { x: 0, y: 0, c: 0 };
    sides.forEach((sd, k) => {
      const sg = k ? -1 : 1, terms = sd.replace(/^(?=[^+-])/, '+').match(/[+-][^+-]+/g);
      if (!terms || terms.join('') !== sd.replace(/^(?=[^+-])/, '+')) throw SetErr('t.the-line-an-equation-like-3x.f4a14c', 'The line: an equation like 3x + 4y − 12 = 0 or y = 2x + 1', '直線：3x + 4y − 12 = 0 や y = 2x + 1 のような式');
      for (const tm of terms) {
        const m = /^([+-])(\d*\.?\d*(?:e[-+]?\d+)?)\*?([xy]?)$/.exec(tm);
        if (!m || (!m[2] && !m[3])) throw SetErr('t.the-line-an-equation-like-3x.f4a14c', 'The line: an equation like 3x + 4y − 12 = 0 or y = 2x + 1', '直線：3x + 4y − 12 = 0 や y = 2x + 1 のような式');
        const val = (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : Number(m[2]));
        co[m[3] || 'c'] += sg * val;
      }
    });
    if (!co.x && !co.y) throw SetErr('t.the-line-an-equation-like-3x.f4a14c', 'The line: an equation like 3x + 4y − 12 = 0 or y = 2x + 1', '直線：3x + 4y − 12 = 0 や y = 2x + 1 のような式');
    return [co.x, co.y, co.c];
  }
  const eqText = (a, b, c) => { const tm = (k, s, first) => (k === 0 ? '' : (k < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ') + (Math.abs(k) === 1 && s ? '' : SN(Math.abs(k))) + s); let r = tm(a, 'x', true); r += tm(b, 'y', !r); r += tm(c, '', !r); return (r || '0') + ' = 0'; };
  async function pointLine(v, ctx) {
    if (!opt(v.p)) return null;
    const useEq = opt(v.eq);
    if (!useEq && (!opt(v.a) || !opt(v.b))) return null;
    const P = vecIn(v.p, 'P', useEq ? [2] : [2, 3]);
    let Aa, Bb, a, b, c;
    if (useEq) {
      [a, b, c] = linEq(v.eq);
      const n2 = a * a + b * b, F = [-a * c / n2, -b * c / n2];
      Aa = F; Bb = add(F, [-b, a]);
    } else {
      Aa = vecIn(v.a, 'A', [P.length]); Bb = vecIn(v.b, 'B', [P.length]);
      if (!(norm(sub(Bb, Aa)) > 0)) throw SetErr('t.a-and-b-must-be-different.08588a', 'A and B must be different points', 'A と B は別の点にしてください');
      if (P.length === 2) { a = Bb[1] - Aa[1]; b = Aa[0] - Bb[0]; c = -(a * Aa[0] + b * Aa[1]); }
    }
    const n = P.length, dv = sub(Bb, Aa), AP = sub(P, Aa), t = dot(AP, dv) / dot(dv, dv), Hf = add(Aa, mul(dv, t)), dist = norm(sub(P, Hf));
    const ts = Math.max(0, Math.min(1, t)), Cs = add(Aa, mul(dv, ts)), dSeg = norm(sub(P, Cs));
    const steps = [];
    let eDist = null;
    if (n === 2) {
      const num0 = a * P[0] + b * P[1] + c;
      if (!useEq) steps.push(TF('t.the-line-through-a-and-b.02ae48', 'The line through A and B: {0}', 'A と B を通る直線：{0}', eqText(a, b, c)) + ' (a = y_B − y_A, b = x_A − x_B, c = −(a·x_A + b·y_A))');
      steps.push(TF('t.d-a-x-b-y-c-a-b.516f55', 'd = |a·x₀ + b·y₀ + c| ÷ √(a² + b²) = |{0}| ÷ √({1}) = {2} ÷ {3}', 'd = |a·x₀ + b·y₀ + c| ÷ √(a² + b²) = |{0}| ÷ √({1}) = {2} ÷ {3}', pn(a) + '×' + pn(P[0]) + ' + ' + pn(b) + '×' + pn(P[1]) + ' + ' + pn(c), SN(a * a + b * b), SN(Math.abs(num0)), rt(a * a + b * b)));
      eDist = await engX('abs((' + eNum(a) + ')*(' + eNum(P[0]) + ')+(' + eNum(b) + ')*(' + eNum(P[1]) + ')+(' + eNum(c) + '))/norm([' + eNum(a) + ', ' + eNum(b) + '])');
    } else {
      const cr = cross(AP, dv);
      steps.push(TF('t.d-ap-ab-ab.a03197', 'd = |AP × AB| ÷ |AB| = |{0}| ÷ {1} = {2} ÷ {3}', 'd = |AP × AB| ÷ |AB| = |{0}| ÷ {1} = {2} ÷ {3}', vN(cr), rt(dot(dv, dv)), rt(dot(cr, cr)), rt(dot(dv, dv))));
      eDist = await engX('norm(cross(' + eVec(AP) + '; ' + eVec(dv) + '))/norm(' + eVec(dv) + ')');
    }
    if (ctx.stale()) return null;
    if (useEq) steps.push(TF('t.h-p-a-x-b-y-c-a-b-a-b.12e02b', 'H = P − ((a·x₀ + b·y₀ + c) ÷ (a² + b²))·(a, b) = {0} − ({1} ÷ {2})·{3} = {4}', 'H = P − ((a・x₀ + b・y₀ + c) ÷ (a² + b²))・(a, b) = {0} − ({1} ÷ {2})・{3} = {4}', vN(P), SN(a * P[0] + b * P[1] + c), SN(a * a + b * b), vN([a, b]), vS(Hf)));
    else steps.push(TF('t.t-ap-ab-ab-the-foot-h-a-t-ab.bf9668', 't = AP · AB ÷ |AB|² = {0} ÷ {1} = {2}; the foot H = A + t·AB = {3}', 't = AP・AB ÷ |AB|² = {0} ÷ {1} = {2}、垂線の足 H = A + t・AB = {3}', SN(dot(AP, dv)), SN(dot(dv, dv)), SA(t), vS(Hf)));
    if (!useEq) steps.push(t >= 0 && t <= 1 ? TF('t.0-t-1-h-is-on-the-segment-ab.8e11d9', '0 ≤ t ≤ 1: H is on the segment AB; to the segment also {0}', '0 ≤ t ≤ 1：H は線分 AB の上、線分までも {0}', SA(dSeg)) : TF('t.t-is-outside-0-1-the-nearest.e27620', 't is outside 0…1: the nearest point of the segment is {0} {1}, at {2}', 't が 0〜1 の外：線分でいちばん近いのは {0} {1}、距離 {2}', t < 0 ? 'A' : 'B', vS(Cs), SA(dSeg)));
    let side = '';
    if (n === 2 && useEq) { const z = zeroOf(a * P[0] + b * P[1] + c, Math.abs(a * P[0]) + Math.abs(b * P[1]) + Math.abs(c)); side = z === 0 ? T('t.p-is-on-the-line.5571a4', 'P is on the line', 'P は直線の上') : z > 0 ? T('t.p-is-on-the-side-where-ax-by.f395ef', 'P is on the side where ax + by + c > 0', 'P は ax + by + c > 0 の側') : T('t.p-is-on-the-side-where-ax-by.7278f4', 'P is on the side where ax + by + c < 0', 'P は ax + by + c < 0 の側'); }
    else if (n === 2) { const z = zeroOf(dv[0] * AP[1] - dv[1] * AP[0], norm(dv) * (norm(P) + norm(Aa))); side = z === 0 ? T('t.p-is-on-the-line.5571a4', 'P is on the line', 'P は直線の上') : z > 0 ? T('t.p-is-to-the-left-of-a-b.07d876', 'P is to the left of A → B', 'P は A → B の左') : T('t.p-is-to-the-right-of-a-b.f15d4a', 'P is to the right of A → B', 'P は A → B の右'); }
    const okE = eDist && near(eDist.v, dist, 1e-8);
    const rows = [lkRow('d', [T('t.distance-to-the-line.1d0d07', 'Distance to the line', '直線までの距離'), exS(dist, eDist)]), lkRow('h', [T('t.foot-of-the-perpendicular-h.acfb31', 'Foot of the perpendicular H', '垂線の足 H'), vS(Hf)])].concat(useEq ? [] : [lkRow('h', ['t', SA(t)])]);
    if (!useEq) rows.push(lkRow('seg', [T('t.distance-to-the-segment-ab.1664a7', 'Distance to the segment AB', '線分 AB までの距離'), SA(dSeg)]), lkRow('seg', [T('t.nearest-point-of-the-segment.2410f1', 'Nearest point of the segment', '線分でいちばん近い点'), vS(Cs)]));
    if (n === 2) rows.push(lkRow('eq', [T('t.the-line.aadca0', 'The line', '直線'), eqText(a, b, c)]), lkRow('eq', [T('t.which-side.c03600', 'Which side', 'どちら側'), side]));
    // the drawing
    let D;
    if (n === 2) {
      D = plane([P, Aa, Bb, Hf, Cs], { aria: T('t.the-point-and-the-line.5967e5', 'The point and the line', '点と直線') });
      const ext = (D.x1 - D.x0 + D.y1 - D.y0) * 2, u = mul(dv, 1 / norm(dv)), L0 = add(Aa, mul(u, -ext)), L1 = add(Aa, mul(u, ext));
      const S = (p) => [D.X(p[0]), D.Y(p[1])], pP = S(P), pH = S(Hf), pA = S(Aa), pB = S(Bb), pC = S(Cs);
      const clip = svg('clipPath', { id: 'gxc' + Math.random().toString(36).slice(2, 8) }, svg('rect', { x: 0, y: 0, width: DW, height: D.Hh }));
      D.s.append(clip, grp('eq', svg('line', { x1: f1(S(L0)[0]), y1: f1(S(L0)[1]), x2: f1(S(L1)[0]), y2: f1(S(L1)[1]), class: 'it-gx-l it-gx-faint2', 'clip-path': 'url(#' + clip.id + ')' })));
      if (!useEq) D.s.append(grp('seg', svg('line', { x1: f1(pA[0]), y1: f1(pA[1]), x2: f1(pB[0]), y2: f1(pB[1]), class: 'it-gx-l it-gx-a it-gx-thick' }), svg('circle', { cx: f1(pA[0]), cy: f1(pA[1]), r: 3, class: 'it-gx-d1' }), svg('circle', { cx: f1(pB[0]), cy: f1(pB[1]), r: 3, class: 'it-gx-d1' }), D.lab(pA[0] - 4, pA[1] + 13, 'A', 'it-gx-t', 'end'), D.lab(pB[0] + 4, pB[1] + 13, 'B'),
        t < 0 || t > 1 ? svg('line', { x1: f1(pP[0]), y1: f1(pP[1]), x2: f1(pC[0]), y2: f1(pC[1]), class: 'it-gx-l it-gx-c it-mgd-plan' }) : null));
      // the right angle at H
      const pu = [u[0], -u[1]], pv0 = sub(pP, pH), pvl = Math.hypot(pv0[0], pv0[1]) || 1, pv = mul(pv0, 1 / pvl), q = 7;
      D.s.append(grp('d', svg('line', { x1: f1(pP[0]), y1: f1(pP[1]), x2: f1(pH[0]), y2: f1(pH[1]), class: 'it-gx-l it-gx-b' }), dist > 1e-12 ? svg('polyline', { points: [add(pH, mul(pu, q)), add(add(pH, mul(pu, q)), mul(pv, q)), add(pH, mul(pv, q))].map((p) => f1(p[0]) + ',' + f1(p[1])).join(' '), class: 'it-gx-l it-gx-thin' }) : null,
        D.lab((pP[0] + pH[0]) / 2 + 5, (pP[1] + pH[1]) / 2, 'd = ' + SN(dist, 4))));
      D.s.append(grp('h', svg('circle', { cx: f1(pH[0]), cy: f1(pH[1]), r: 3.4, class: 'it-gx-d0' }), D.lab(pH[0] + 5, pH[1] + 13, 'H', 'it-ch-t')), svg('circle', { cx: f1(pP[0]), cy: f1(pP[1]), r: 4, class: 'it-gx-dp' }), D.lab(pP[0] + 6, pP[1] - 6, 'P'));
    } else {
      const len = Math.max(1, ...[P, Aa, Bb].map((p) => Math.max(...p.map(Math.abs)))) * 1.1;
      D = plane([P, Aa, Bb, Hf, [len, 0, 0], [0, len, 0], [0, 0, len], [0, 0, 0]].map(iso), { grid: false, aria: T('t.the-point-and-the-line.5967e5', 'The point and the line', '点と直線') });
      D.s.append(axes3(D, len));
      const S = (p) => { const q = iso(p); return [D.X(q[0]), D.Y(q[1])]; }, pP = S(P), pH = S(Hf), pA = S(Aa), pB = S(Bb);
      D.s.append(grp('seg', svg('line', { x1: f1(pA[0]), y1: f1(pA[1]), x2: f1(pB[0]), y2: f1(pB[1]), class: 'it-gx-l it-gx-a it-gx-thick' }), D.lab(pA[0] - 4, pA[1] + 13, 'A', 'it-gx-t', 'end'), D.lab(pB[0] + 4, pB[1] + 13, 'B')),
        grp('d', svg('line', { x1: f1(pP[0]), y1: f1(pP[1]), x2: f1(pH[0]), y2: f1(pH[1]), class: 'it-gx-l it-gx-b' })), grp('h', svg('circle', { cx: f1(pH[0]), cy: f1(pH[1]), r: 3.4, class: 'it-gx-d0' }), D.lab(pH[0] + 5, pH[1] + 13, 'H', 'it-ch-t')),
        svg('circle', { cx: f1(pP[0]), cy: f1(pP[1]), r: 4, class: 'it-gx-dp' }), D.lab(pP[0] + 6, pP[1] - 6, 'P'));
    }
    const ansT = 'd = ' + exS(dist, eDist);
    return { val: H.valueFor(eDist || dist), ans: el('span', { 'data-lk': 'd', tabindex: '0', text: ansT }), sub: '(H ' + vS(Hf) + (side ? LJ() + side : '') + ')', steps, note: checked(okE),
      blocks: [el('div', { class: 'it-tw' }, D.s), table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows)], answer: 'P ' + vN(P) + ' — ' + (useEq ? eqText(a, b, c) : 'A ' + vN(Aa) + ' B ' + vN(Bb)) + ': ' + ansT,
      table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows: rows.map((r) => r.cells), title: T('t.point-and-line.5f499c', 'Point and line', '点と直線') } };
  }

  // ------------------------------------------------------------ lerp
  const colIn = (s) => { const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(s).trim()); if (!m) return null; let h = m[1]; if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
  const hex = (c) => '#' + c.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('').toUpperCase();
  const EASE = { lin: (t) => t, smooth: (t) => t * t * (3 - 2 * t), in: (t) => t * t, out: (t) => t * (2 - t) };
  const EASET = { lin: 't', smooth: '3t² − 2t³', in: 't²', out: '1 − (1 − t)²' };
  async function lerp(v) {
    if (!opt(v.a) || !opt(v.b)) return null;
    const ca = colIn(v.a), cb = colIn(v.b);
    let kind, a, b;
    if (ca || cb) { if (!ca || !cb) throw SetErr('t.a-and-b-two-numbers-two.c25152', 'a and b: two numbers, two points or two colors (#FF8800)', 'a と b：数どうし、点どうし、色どうし（#FF8800）'); kind = 'col'; a = ca; b = cb; }
    else { a = vecIn(v.a, 'a', [1, 2, 3]); b = vecIn(v.b, 'b', [a.length]); kind = a.length === 1 ? 'num' : 'pt'; }
    const ts = opt(v.t) ? H.numList(v.t, 't', 21) : [0.5];
    const ef = EASE[v.ease] || EASE.lin;
    // ((2.0.0, put off before: the request of 12-07 15:00) colours mixed in linear light too: the R G B of sRGB made linear (the gamma taken
    // off), mixed, and made sRGB again — the middle of red and green is then a brighter yellow, as light adds up)
    const linear = kind === 'col' && v.sp === 'light';
    const toLin = (c) => { const x = c / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
    const toS = (y) => 255 * (y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055);
    const val = (t) => { const e = ef(t); return linear ? a.map((x, i) => toS(toLin(x) + (toLin(b[i]) - toLin(x)) * e)) : a.map((x, i) => x + (b[i] - x) * e); };
    const show = (p) => (kind === 'col' ? hex(p) : kind === 'num' ? SA(p[0]) : vS(p));
    const steps = [];
    const t0 = ts[Math.min(1, ts.length - 1)];
    if (v.ease && v.ease !== 'lin') steps.push(TF('t.eased-s-t.1124f0', 'Eased: s = {0} = {1} (t = {2})', 'イージング：s = {0} = {1}（t = {2}）', EASET[v.ease], SA(ef(t0)), SN(t0)));
    const sv = v.ease && v.ease !== 'lin' ? 's' : 't', e0 = ef(t0);
    if (kind === 'num') steps.push(TF('t.lerp-a-b-a-b-a.25c7ea', 'lerp(a, b, {0}) = a + (b − a) × {0} = {1} + ({2} − {1}) × {3} = {4}', 'lerp(a, b, {0}) = a + (b − a) × {0} = {1} + ({2} − {1}) × {3} = {4}', sv, SN(a[0]), SN(b[0]), SN(e0), SA(val(t0)[0])));
    else steps.push(TF('t.each-part-a-b-a-with.777c69', 'Each part: a + (b − a) × {0}, with {0} = {1}: {2}', '成分ごとに a + (b − a) × {0}、{0} = {1}：{2}', sv, SN(e0), a.map((x, i) => SN(x) + ' + (' + SN(b[i]) + ' − ' + SN(x) + ') × ' + SN(e0) + ' = ' + SN(x + (b[i] - x) * e0)).join(LJ())) + (kind === 'col' ? ' → ' + hex(val(t0)) : ''));
    if (ts.some((t) => t < 0 || t > 1)) steps.push(T('t.t-outside-0-1-goes-beyond-a.253b1c', 't outside 0…1 goes beyond a and b (extrapolation)', 't が 0〜1 の外だと a と b の外に出ます（外挿）'));
    if (linear) steps.push(TF('t.in-linear-light-each-of-r-g.787869', 'In linear light: each of R G B ÷ 255 → c ≤ 0.04045 ? c ÷ 12.92 : ((c + 0.055) ÷ 1.055)^2.4, mixed, then back to sRGB; at {0} = {1}: {2} (in sRGB numbers: {3})', '線形の光で：R G B を 255 で割って c ≤ 0.04045 なら c ÷ 12.92、それ以外は ((c + 0.055) ÷ 1.055)^2.4 にしてから混ぜ、sRGB に戻します。{0} = {1}：{2}（sRGB の数のままなら {3}）', sv, SN(e0), hex(val(t0)), hex(a.map((x, i) => x + (b[i] - x) * e0))));
    let inv = null;
    if (opt(v.v)) {
      if (kind !== 'num') throw SetErr('t.inverse-lerp-for-numbers.cbc4f1', 'Inverse lerp: for numbers', '逆 lerp：数のときだけです');
      const x = realIn(v.v, T('t.value.8dce17', 'Value', '値'));
      if (a[0] === b[0]) throw SetErr('t.a-and-b-must-be-different.d48def', 'a and b must be different', 'a と b を別の値にしてください');
      inv = (x - a[0]) / (b[0] - a[0]);
      steps.push(TF('t.inverse-lerp-t-v-a-b-a.fcae85', 'Inverse lerp: t = (v − a) ÷ (b − a) = ({0} − {1}) ÷ ({2} − {1}) = {3}', '逆 lerp：t = (v − a) ÷ (b − a) = ({0} − {1}) ÷ ({2} − {1}) = {3}', SN(x), SN(a[0]), SN(b[0]), SA(inv)));
    }
    const head = ['t'].concat(v.ease && v.ease !== 'lin' ? ['s'] : [], [T('t.value.8dce17', 'Value', '値')]);
    const rows = ts.map((t, i) => lkRow('t' + i, [SN(t)].concat(v.ease && v.ease !== 'lin' ? [SA(ef(t))] : [], [kind === 'col' ? el('span', { class: 'it-gx-sw' }, el('i', { style: 'background:' + hex(val(t)) }), hex(val(t))) : show(val(t))])));
    const tRows = ts.map((t) => [SN(t)].concat(v.ease && v.ease !== 'lin' ? [SA(ef(t))] : [], [show(val(t))]));
    // the drawing
    const blocks = [];
    if (kind === 'col') {
      const s = svg('svg', { viewBox: `0 0 ${DW} 70`, width: DW, height: 70, class: 'it-mgd it-gx', role: 'img', 'aria-label': T('t.the-colours.032ac9', 'The colors', '色') });
      const gid = 'gxg' + Math.random().toString(36).slice(2, 8), stops = Array.from({ length: 11 }, (_, i) => svg('stop', { offset: (i * 10) + '%', 'stop-color': hex(val(i / 10)) }));
      s.append(svg('defs', {}, svg('linearGradient', { id: gid }, ...stops)), svg('rect', { x: 10, y: 8, width: DW - 20, height: 24, rx: 4, fill: 'url(#' + gid + ')', class: 'it-gx-strip' }));
      ts.forEach((t, i) => { const x = 10 + (DW - 20) * Math.max(0, Math.min(1, t)); s.append(grp('t' + i, svg('line', { x1: f1(x), x2: f1(x), y1: 34, y2: 42, class: 'it-ch-ax' }), svg('rect', { x: f1(x - 7), y: 44, width: 14, height: 14, rx: 3, fill: hex(val(t)), class: 'it-gx-strip' }))); });
      blocks.push(el('div', { class: 'it-tw' }, s));
    } else if (kind === 'num') {
      const lo = Math.min(a[0], b[0], ...ts.map((t) => val(t)[0])), hi = Math.max(a[0], b[0], ...ts.map((t) => val(t)[0])), sp2 = hi - lo || 1;
      const s = svg('svg', { viewBox: `0 0 ${DW} 56`, width: DW, height: 56, class: 'it-mgd it-gx', role: 'img', 'aria-label': T('t.the-values.856ff1', 'The values', '値') });
      const X = (x) => 20 + (x - lo) / sp2 * (DW - 40);
      s.append(svg('line', { x1: 14, x2: DW - 14, y1: 28, y2: 28, class: 'it-ch-ax' }), svg('line', { x1: f1(X(a[0])), x2: f1(X(b[0])), y1: 28, y2: 28, class: 'it-gx-l it-gx-a it-gx-thick' }));
      const lbA = 'a ' + SN(a[0]), lbB = 'b ' + SN(b[0]);
      s.append(svg('text', { x: f1(Math.max(2, Math.min(DW - 2 - txtW(lbA, 11), X(a[0]) - txtW(lbA, 11) / 2))), y: 50, class: 'it-gx-t' }, lbA), svg('text', { x: f1(Math.max(2, Math.min(DW - 2 - txtW(lbB, 11), X(b[0]) - txtW(lbB, 11) / 2))), y: 14, class: 'it-gx-t' }, lbB));
      ts.forEach((t, i) => s.append(grp('t' + i, svg('circle', { cx: f1(X(val(t)[0])), cy: 28, r: 4, class: 'it-gx-d1' }))));
      if (inv !== null) s.append(svg('circle', { cx: f1(X(realIn(v.v, 'v'))), cy: 28, r: 5.5, class: 'it-gx-dv' }));
      blocks.push(el('div', { class: 'it-tw' }, s));
    } else {
      const pts = [a, b].concat(ts.map(val));
      const dim2 = a.length === 2;
      const D = plane(dim2 ? pts : pts.map(iso), { grid: dim2, aria: T('t.the-points.5d3af7', 'The points', '点') });
      const S = (p) => (dim2 ? [D.X(p[0]), D.Y(p[1])] : ((q) => [D.X(q[0]), D.Y(q[1])])(iso(p)));
      const pa = S(a), pb = S(b);
      D.s.append(svg('line', { x1: f1(pa[0]), y1: f1(pa[1]), x2: f1(pb[0]), y2: f1(pb[1]), class: 'it-gx-l it-gx-a' }), D.lab(pa[0] - 4, pa[1] + 13, 'a', 'it-gx-t', 'end'), D.lab(pb[0] + 4, pb[1] - 4, 'b'));
      ts.forEach((t, i) => { const p = S(val(t)); D.s.append(grp('t' + i, svg('circle', { cx: f1(p[0]), cy: f1(p[1]), r: 4, class: 'it-gx-d1' }))); });
      blocks.push(el('div', { class: 'it-tw' }, D.s));
    }
    if (v.ease && v.ease !== 'lin') {
      // the easing curve s(t)
      const s = svg('svg', { viewBox: `0 0 ${DW} 150`, width: DW, height: 150, class: 'it-mgd it-gx', role: 'img', 'aria-label': T('t.easing-curve.48be7a', 'Easing curve', 'イージングの曲線') });
      const X = (t) => 40 + t * (DW - 60), Y = (y) => 130 - y * 110;
      s.append(svg('line', { x1: 40, x2: DW - 20, y1: 130, y2: 130, class: 'it-ch-ax' }), svg('line', { x1: 40, x2: 40, y1: 16, y2: 130, class: 'it-ch-ax' }), svg('line', { x1: X(0), y1: Y(0), x2: X(1), y2: Y(1), class: 'it-gx-l it-gx-faint' }),
        svg('path', { d: Array.from({ length: 41 }, (_, i) => (i ? 'L' : 'M') + f1(X(i / 40)) + ' ' + f1(Y(ef(i / 40)))).join(' '), class: 'it-gx-l it-gx-b' }),
        svg('text', { x: 34, y: Y(1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, '1'), svg('text', { x: 34, y: 134, 'text-anchor': 'end', class: 'it-ch-t' }, '0'), svg('text', { x: X(1), y: 144, 'text-anchor': 'end', class: 'it-ch-t' }, 't = 1'),
        svg('text', { x: 46, y: 26, class: 'it-ch-t' }, 's = ' + EASET[v.ease]));
      ts.forEach((t, i) => { if (t >= 0 && t <= 1) s.append(grp('t' + i, svg('circle', { cx: f1(X(t)), cy: f1(Y(ef(t))), r: 3.4, class: 'it-gx-d1' }))); });
      blocks.push(el('div', { class: 'it-tw' }, s));
    }
    blocks.push(table(head, rows));
    const ansT = inv !== null ? TF('t.t-for-v.bed1a1', 't = {0} for v = {1}', 'v = {1} のとき t = {0}', SA(inv), SN(realIn(v.v, 'v'))) : ts.length === 1 ? 'lerp = ' + show(val(ts[0])) : ts.map((t) => show(val(t))).slice(0, 6).join(kind === 'num' ? LJ() : ' · ') + (ts.length > 6 ? ' …' : '');
    return { ans: inv !== null ? ansT : el('span', { 'data-lk': 't0', tabindex: '0', text: ansT }), sub: '', steps, blocks, answer: 'lerp ' + v.a + ' → ' + v.b + ': ' + ansT,
      table: { head, rows: tRows, title: 'lerp' } };
  }

  // ------------------------------------------------------------ Bézier curves
  const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const casteljau = (P, t) => { const L = [P]; while (L[L.length - 1].length > 1) { const p = L[L.length - 1]; L.push(p.slice(1).map((q, i) => add(mul(p[i], 1 - t), mul(q, t)))); } return L; };
  // the power form: x(t) = Σ c_j t^j
  const powerForm = (P, d) => { const n = P.length - 1, c = Array(n + 1).fill(0); for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) c[i + j] += binom(n, i) * P[i][d] * binom(n - i, j) * (j % 2 ? -1 : 1); return c; };
  const polyS = (c, vr) => { let s = ''; for (let j = c.length - 1; j >= 0; j--) { const k = cl(c[j]); if (!k) continue; const abs = Math.abs(k), term = (abs === 1 && j ? '' : SN(abs)) + (j ? vr + (j > 1 ? '⁰¹²³⁴⁵⁶⁷⁸⁹'[j] : '') : ''); s += (s ? (k < 0 ? ' − ' : ' + ') : k < 0 ? '−' : '') + term; } return s || '0'; };
  const polyE = (c, vr) => c.map((k, j) => [cl(k), j]).filter(([k]) => k).map(([k, j]) => '(' + eNum(k) + ')' + (j ? '*' + vr + (j > 1 ? '^' + j : '') : '')).join('+') || '0';
  const deriv = (c) => c.slice(1).map((k, j) => k * (j + 1));
  const pval = (c, t) => c.reduceRight((s, k) => s * t + k, 0);
  function roots01(c) {
    const r = [], N = 400;
    let x0 = 0, f0 = pval(c, 0);
    for (let i = 1; i <= N; i++) {
      const x1 = i / N, f1v = pval(c, x1);
      if (f0 === 0 && i > 1) r.push(x0);
      else if (f0 * f1v < 0) { let lo = x0, hi = x1, flo = f0; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2, fm = pval(c, m); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } } r.push((lo + hi) / 2); }
      x0 = x1; f0 = f1v;
    }
    return r.filter((x) => x > 1e-9 && x < 1 - 1e-9);
  }
  // the length ∫₀¹ |B′(t)| dt: Gauss–Legendre with 10 points on 32 pieces
  const GL = [[0.1488743389816312, 0.2955242247147529], [0.4333953941292472, 0.2692667193099963], [0.6794095682990244, 0.219086362515982], [0.8650633666889845, 0.1494513491505806], [0.9739065285171717, 0.0666713443086881]];
  // ((2.2.1, GX-3) the pieces also end where x′ or y′ is 0, where a curve may turn back on itself: (0, 0) (3, 0) (1, 0) was 2.600 02 long, not 2.6.
  // digits: those that a finer division leaves the same, 8 at most)
  const arcLen = (...cs) => {
    const dv = cs.map(deriv), sp = (t) => Math.hypot(...dv.map((q) => pval(q, t))), over = (m) => {
      const cuts = Array.from({ length: m + 1 }, (_, k) => k / m).concat(...dv.map(roots01)).sort((a, b) => a - b);
      let L = 0;
      for (let k = 1; k < cuts.length; k++) { const h = (cuts[k] - cuts[k - 1]) / 2, mid = cuts[k - 1] + h; for (const [x, w] of GL) L += w * h * (sp(mid - h * x) + sp(mid + h * x)); }
      return L;
    };
    const L = over(64), err = Math.abs(L - over(32)) / (L || 1);
    return { L, digits: err > 0 ? Math.max(3, Math.min(8, Math.floor(-Math.log10(err)))) : 8 };
  };
  let bezRefocus = -1;
  const bezNames = (n) => { const a = ['', TC('Bézier', 't.linear.af502f', 'Linear', '1 次'), TC('Bézier', 't.quadratic.0691e7', 'Quadratic', '2 次'), TC('Bézier', 't.cubic.7a120f', 'Cubic', '3 次'), TC('Bézier', 't.quartic.71eb48', 'Quartic', '4 次'), T('t.quintic.feb447', 'Quintic', '5 次')]; return Object.assign(a, { [n]: a[n] || TF('t.degree.56460b', 'Degree {0}', '{0} 次', n) }); };
  // ((2.0.0) a Bézier curve in 3D: the same values from x, y and z (the length ∫₀¹ |B′(t)| dt with three parts, checked by the engine), drawn
  // in the oblique view of the 3D transforms; its points are changed in the box (they cannot be dragged in a drawing of 3D)
  async function bezier3(v, ctx, P, t) {
    const n = P.length - 1, L = casteljau(P, t), Bt = L[n][0], Dt = mul(sub(L[n - 1][1], L[n - 1][0]), n);
    const c = [0, 1, 2].map((d) => powerForm(P, d)), dv = c.map(deriv);
    const { L: len, digits: lenD } = arcLen(...c);
    const bb = [0, 1, 2].map((d) => { const vs = [0, 1].concat(roots01(dv[d])).map((u) => pval(c[d], u)); return [Math.min(...vs), Math.max(...vs)]; });
    const eLen = await engX('integrate(sqrt(' + dv.map((q) => '(' + (polyE(q, 'x') || '0') + ')^2').join('+') + '); 0; 1)');
    if (ctx.stale()) return null;
    const okE = eLen && near(eLen.v, len, 1e-7);
    const names = bezNames(n);
    const steps = [TF('t.b-zier-b-t-c-i-1-t-i-t-p-at.2739c8', '{0} Bézier: B(t) = Σ C({1}, i) (1 − t)^({1} − i) tⁱ Pᵢ; at t = {2} the weights are {3}', '{0} ベジェ：B(t) = Σ C({1}, i) (1 − t)^({1} − i) tⁱ Pᵢ、t = {2} の重みは {3}', names[n], n, SN(t), P.map((_, i) => SN(binom(n, i) * (1 - t) ** (n - i) * t ** i, 6)).join(LJ()))];
    for (let k = 1; k <= n; k++) steps.push(TF('t.de-casteljau-1-t-p-t-p.826289', 'de Casteljau {0}: (1 − t)·Pᵢ + t·Pᵢ₊₁ → {1}', 'ド・カステリョ {0} 段目：(1 − t)・Pᵢ + t・Pᵢ₊₁ → {1}', k, L[k].map((p) => vS(p)).join(' · ')));
    steps.push(TF('t.b-t-speed-b.671730', 'B′(t) = {0} × ({1} − {2}) = {3}; speed |B′| = {4}', 'B′(t) = {0} × ({1} − {2}) = {3}、速さ |B′| = {4}', n, vN(L[n - 1][1]), vN(L[n - 1][0]), vS(Dt), SA(norm(Dt))));
    steps.push('x(t) = ' + polyS(c[0], 't') + LJ() + 'y(t) = ' + polyS(c[1], 't') + LJ() + 'z(t) = ' + polyS(c[2], 't'));
    steps.push(TF('t.length-x-t-y-t-z-t-dt.01e4db', 'Length = ∫₀¹ √(x′(t)² + y′(t)² + z′(t)²) dt = {0}', '長さ = ∫₀¹ √(x′(t)² + y′(t)² + z′(t)²) dt = {0}', SA(len, lenD)));
    const rows = [lkRow('bt', ['B(' + SN(t) + ')', vS(Bt)]), lkRow('tan', ["B′(" + SN(t) + ')', vS(Dt)]), lkRow('len', [T('t.length-of-the-curve.bce23c', 'Length of the curve', '曲線の長さ'), SA(len, lenD)]),
      lkRow('bb', [T('t.bounding-box-3d.5e91d9', 'Bounding box (3D)', '外接する直方体'), vN(bb.map((r) => r[0])) + ' – ' + vN(bb.map((r) => r[1]))])];
    const crow = P.map((p, i) => lkRow('c' + i, ['P' + i, SN(p[0]), SN(p[1]), SN(p[2])]));
    const samp = Array.from({ length: 81 }, (_, i) => c.map((q) => pval(q, i / 80)));
    const big = Math.max(1, ...P.flat().map(Math.abs)) * 1.1;
    const D = plane(P.concat(samp, [[0, 0, 0], [big, 0, 0], [0, big, 0], [0, 0, big]]).map(iso), { grid: false, aria: T('t.the-b-zier-curve.d7a8b1', 'The Bézier curve', 'ベジェ曲線'), hmax: 280 });
    D.s.append(axes3(D, big));
    const S = (p) => { const q = iso(p); return [D.X(q[0]), D.Y(q[1])]; };
    const b = S(Bt), dl = norm(Dt), tip = dl > 1e-12 ? S(add(Bt, mul(Dt, big * 0.25 / dl))) : b;
    D.s.append(grp('c', svg('polyline', { points: P.map((p) => S(p).map(f1).join(',')).join(' '), class: 'it-gx-l it-gx-faint it-mgd-plan' })),
      grp('len', svg('polyline', { points: samp.map((p) => S(p).map(f1).join(',')).join(' '), class: 'it-gx-l it-gx-a it-gx-thick' })),
      grp('tan', dl > 1e-12 ? arrow(b[0], b[1], tip[0], tip[1], 'it-gx-b') : []), grp('bt', svg('circle', { cx: f1(b[0]), cy: f1(b[1]), r: 5, class: 'it-gx-dp it-gx-bt' }), D.lab(b[0] + 7, b[1] - 8, 'B(' + SN(t, 3) + ')')),
      ...P.map((p, i) => { const q = S(p); return grp('c' + i, svg('circle', { cx: f1(q[0]), cy: f1(q[1]), r: 4, class: 'it-gx-hd' }), D.lab(q[0] + 7, q[1] + 13, 'P' + i, 'it-ch-t')); }));
    const ansT = 'B(' + SN(t) + ') = ' + vS(Bt);
    return { ans: el('span', { 'data-lk': 'bt', tabindex: '0', text: ansT }), sub: TF('t.length.22921f', '(length {0})', '（長さ {0}）', SA(len, Math.min(6, lenD))), steps, note: checked(okE),
      blocks: [el('div', { class: 'it-tw' }, D.s), table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows), table([T('t.control-point.cc1f1e', 'Control point', '制御点'), 'x', 'y', 'z'], crow)], answer: H.oneLine(v.p) + ', t = ' + SN(t) + ': ' + ansT,
      table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows: rows.map((r) => r.cells), title: T('t.b-zier-curve.aa252a', 'Bézier curve', 'ベジェ曲線') } };
  }
  async function bezier(v, ctx) {
    if (!opt(v.p)) return null;
    // ((2.0.0, put off before: the request of 12-07 15:00) 2 to 10 points, in 2D (dragged with a finger) or 3D (x y z, drawn in the oblique view))
    const first = String(v.p).split('\n').map((x) => x.trim()).find(Boolean) || '';
    const dim = H.numList(first.replace(/[()]/g, ' '), T('t.control-points.a83e53', 'Control points', '制御点'), 4).length === 3 ? 3 : 2;
    const P = ptsIn(v.p, T('t.control-points.a83e53', 'Control points', '制御点'), dim, 10);
    if (P.length < 2) throw SetErr('t.from-2-to-10-points.7e851e', '{0}: from 2 to 10 points', '{0}：2〜10 点です', T('t.control-points.a83e53', 'Control points', '制御点'));
    const t = opt(v.t) ? realIn(v.t, 't', { min: 0, max: 1 }) : 0.5;
    if (dim === 3) return bezier3(v, ctx, P, t);
    const n = P.length - 1, L = casteljau(P, t), Bt = L[n][0], Dt = mul(sub(L[n - 1][1], L[n - 1][0]), n);
    const cx = powerForm(P, 0), cy = powerForm(P, 1), { L: len, digits: lenD } = arcLen(cx, cy);
    const tx = [0, 1].concat(roots01(deriv(cx))), ty = [0, 1].concat(roots01(deriv(cy)));
    const xs = tx.map((u) => pval(cx, u)), ys = ty.map((u) => pval(cy, u));
    const bb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    const eLen = await engX('integrate(sqrt((' + polyE(deriv(cx), 'x') + ')^2+(' + polyE(deriv(cy), 'x') + ')^2); 0; 1)');
    if (ctx.stale()) return null;
    const okE = eLen && near(eLen.v, len, 1e-7);
    const steps = [];
    const names = bezNames(n);
    steps.push(TF('t.b-zier-b-t-c-i-1-t-i-t-p-at.2739c8', '{0} Bézier: B(t) = Σ C({1}, i) (1 − t)^({1} − i) tⁱ Pᵢ; at t = {2} the weights are {3}', '{0} ベジェ：B(t) = Σ C({1}, i) (1 − t)^({1} − i) tⁱ Pᵢ、t = {2} の重みは {3}', names[n], n, SN(t), P.map((_, i) => SN(binom(n, i) * (1 - t) ** (n - i) * t ** i, 6)).join(LJ())));
    for (let k = 1; k <= n; k++) steps.push(TF('t.de-casteljau-1-t-p-t-p.826289', 'de Casteljau {0}: (1 − t)·Pᵢ + t·Pᵢ₊₁ → {1}', 'ド・カステリョ {0} 段目：(1 − t)・Pᵢ + t・Pᵢ₊₁ → {1}', k, L[k].map((p) => vS(p)).join(' · ')));
    steps.push(TF('t.b-t-speed-b.671730', 'B′(t) = {0} × ({1} − {2}) = {3}; speed |B′| = {4}', 'B′(t) = {0} × ({1} − {2}) = {3}、速さ |B′| = {4}', n, vN(L[n - 1][1]), vN(L[n - 1][0]), vS(Dt), SA(norm(Dt))));
    steps.push('x(t) = ' + polyS(cx, 't') + LJ() + 'y(t) = ' + polyS(cy, 't'));
    steps.push(TF('t.length-x-t-y-t-dt.2d91fc', 'Length = ∫₀¹ √(x′(t)² + y′(t)²) dt = {0}', '長さ = ∫₀¹ √(x′(t)² + y′(t)²) dt = {0}', SA(len, lenD)));
    const rows = [lkRow('bt', ['B(' + SN(t) + ')', vS(Bt)]), lkRow('tan', ["B′(" + SN(t) + ')', vS(Dt)]), lkRow('tan', [T('t.direction-of-the-tangent.7099b3', 'Direction of the tangent', '接線の向き'), SA(Math.atan2(Dt[1], Dt[0]) * 180 / Math.PI, 5) + '°']),
      lkRow('len', [T('t.length-of-the-curve.bce23c', 'Length of the curve', '曲線の長さ'), SA(len, lenD)]), lkRow('bb', [T('t.bounding-box.732530', 'Bounding box', '外接する長方形'), vN([bb[0], bb[1]]) + ' – ' + vN([bb[2], bb[3]])])];
    const crow = P.map((p, i) => lkRow('c' + i, ['P' + i, SN(p[0]), SN(p[1])]));
    // the drawing, the control points dragged with a finger (the t point too)
    const samp = (Q2) => { const cxx = powerForm(Q2, 0), cyy = powerForm(Q2, 1); return Array.from({ length: 81 }, (_, i) => [pval(cxx, i / 80), pval(cyy, i / 80)]); };
    const D = plane(P.concat(samp(P), [[bb[0], bb[1]], [bb[2], bb[3]]]), { aria: T('t.the-b-zier-curve.d7a8b1', 'The Bézier curve', 'ベジェ曲線'), hmax: 280 });
    const S = (p) => [D.X(p[0]), D.Y(p[1])];
    const bbox = svg('rect', { class: 'it-gx-bb' }), poly = svg('polyline', { class: 'it-gx-l it-gx-faint it-mgd-plan' }), curve = svg('path', { class: 'it-gx-l it-gx-a it-gx-thick' });
    const lev = Array.from({ length: Math.max(0, n - 1) }, (_, k) => svg('polyline', { class: 'it-gx-l it-gx-lev' + (k % 3) }));
    const levD = Array.from({ length: Math.max(0, n - 1) }, (_, k) => Array.from({ length: n - k }, () => svg('circle', { r: 2.4, class: 'it-gx-lvd' + (k % 3) })));
    const tanL = svg('g', {}), btC = svg('circle', { r: 5, class: 'it-gx-dp it-gx-bt' }), btT = svg('text', { class: 'it-gx-t' });
    const hds = P.map((_, i) => svg('circle', { r: 7, class: 'it-gx-hd', 'data-h': String(i) })), hls = P.map(() => svg('text', { class: 'it-ch-t' }));
    const hint = svg('text', { x: DW - 4, y: 12, 'text-anchor': 'end', class: 'it-ch-t' }, T('t.drag-the-points.fa1602', 'Drag the points', '点を指で動かせます'));
    D.s.append(grp('bb', bbox), grp('poly', poly), ...lev, ...levD.flat(), grp('len', curve), grp('tan', tanL), grp('bt', btC, btT), ...P.map((_, i) => grp('c' + i, hds[i], hls[i])), hint);
    let cur = P.map((p) => p.slice()), curT = t;
    const paint = () => {
      const Lc = casteljau(cur, curT), sm = samp(cur);
      poly.setAttribute('points', cur.map((p) => S(p).map(f1).join(',')).join(' '));
      curve.setAttribute('d', sm.map((p, i) => (i ? 'L' : 'M') + S(p).map(f1).join(' ')).join(' '));
      const cxx = powerForm(cur, 0), cyy = powerForm(cur, 1), xs2 = [0, 1].concat(roots01(deriv(cxx))).map((u) => pval(cxx, u)), ys2 = [0, 1].concat(roots01(deriv(cyy))).map((u) => pval(cyy, u));
      const b0 = S([Math.min(...xs2), Math.max(...ys2)]), b1 = S([Math.max(...xs2), Math.min(...ys2)]);
      bbox.setAttribute('x', f1(b0[0])); bbox.setAttribute('y', f1(b0[1])); bbox.setAttribute('width', f1(Math.max(0, b1[0] - b0[0]))); bbox.setAttribute('height', f1(Math.max(0, b1[1] - b0[1])));
      for (let k = 1; k < n; k++) { lev[k - 1].setAttribute('points', Lc[k].map((p) => S(p).map(f1).join(',')).join(' ')); Lc[k].forEach((p, i) => { const c = levD[k - 1][i]; if (c) { const q = S(p); c.setAttribute('cx', f1(q[0])); c.setAttribute('cy', f1(q[1])); } }); }
      const b = S(Lc[n][0]), dd = mul(sub(Lc[n - 1][1], Lc[n - 1][0]), n), dl = Math.hypot(dd[0], dd[1]);
      btC.setAttribute('cx', f1(b[0])); btC.setAttribute('cy', f1(b[1]));
      const lbl = 'B(' + SN(curT, 3) + ')', lw = txtW(lbl, 11);
      btT.setAttribute('x', f1(Math.max(2, Math.min(DW - 2 - lw, b[0] + 7)))); btT.setAttribute('y', f1(Math.max(11, b[1] - 8))); btT.textContent = lbl;
      tanL.replaceChildren();
      if (dl > 1e-12) { const u = [dd[0] / dl, -dd[1] / dl], e = add(b, mul(u, 34)); tanL.append(...arrow(b[0], b[1], e[0], e[1], 'it-gx-b')); }
      cur.forEach((p, i) => { const q = S(p); hds[i].setAttribute('cx', f1(q[0])); hds[i].setAttribute('cy', f1(q[1])); const tl = 'P' + i, w = txtW(tl, 10); hls[i].setAttribute('x', f1(Math.max(2, Math.min(DW - 2 - w, q[0] + 9)))); hls[i].setAttribute('y', f1(Math.max(11, Math.min(D.Hh - 3, q[1] + 14)))); hls[i].textContent = tl; });
    };
    paint();
    const st = niceStep(Math.max(D.x1 - D.x0, D.y1 - D.y0) / 5) / 10;
    const rnd = (x) => Number((Math.round(x / st) * st).toPrecision(10));
    const text = () => cur.map((p) => p.map((x) => (A.toDisplay ? A.toDisplay(String(x)) : String(x))).join(' ')).join('\n');
    let drag = -2, moved = false;
    const fromEv = (e) => { const r = D.s.getBoundingClientRect(); const q = D.inv((e.clientX - r.left) / r.width * DW, (e.clientY - r.top) / r.height * D.Hh); return [rnd(Math.max(D.x0, Math.min(D.x1, q[0]))), rnd(Math.max(D.y0, Math.min(D.y1, q[1])))]; };
    const nearestT = (p) => { const sm = samp(cur); let bi = 0, bd = Infinity; sm.forEach((q, i) => { const d2 = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d2 < bd) { bd = d2; bi = i; } }); return bi / 80; };
    D.s.addEventListener('pointerdown', (e) => {
      const h = e.target.closest('[data-h]');
      if (h) drag = Number(h.dataset.h); else if (e.target.closest('.it-gx-bt')) drag = -1; else return; // num-ok: index
      moved = false; try { D.s.setPointerCapture(e.pointerId); } catch (e2) { } e.preventDefault();
    });
    D.s.addEventListener('pointermove', (e) => { if (drag < -1) return; const q = fromEv(e); moved = true; if (drag >= 0) cur[drag] = q; else curT = nearestT(q); paint(); });
    const up = () => { if (drag < -1) return; const was = drag; drag = -2; if (!moved) return; if (was >= 0) { bezRefocus = was; ctx.set('p', text()); } else ctx.set('t', A.toDisplay ? A.toDisplay(String(Math.round(curT * 100) / 100)) : String(Math.round(curT * 100) / 100)); };
    D.s.addEventListener('pointerup', up); D.s.addEventListener('pointercancel', up);
    D.s.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); moved = false; } }, true);
    // the keyboard: a point chosen with Tab, moved with the arrows
    hds.forEach((hd, i) => {
      hd.setAttribute('tabindex', '0'); hd.setAttribute('role', 'slider'); hd.setAttribute('aria-label', 'P' + i); hd.setAttribute('aria-valuetext', vN(P[i]));
      hd.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); cur[i] = [rnd(cur[i][0] + d[0] * st * 2), rnd(cur[i][1] + d[1] * st * 2)]; paint(); });
      hd.addEventListener('keyup', (e) => { if (/^Arrow/.test(e.key)) { bezRefocus = i; ctx.set('p', text()); } });
    });
    if (bezRefocus >= 0) { const i = bezRefocus; bezRefocus = -1; setTimeout(() => { if (hds[i] && hds[i].isConnected && document.activeElement === document.body) hds[i].focus(); }, 0); }
    const ansT = 'B(' + SN(t) + ') = ' + vS(Bt);
    return { ans: el('span', { 'data-lk': 'bt', tabindex: '0', text: ansT }), sub: TF('t.length.22921f', '(length {0})', '（長さ {0}）', SA(len, Math.min(6, lenD))), steps, note: checked(okE),
      blocks: [el('div', { class: 'it-tw' }, D.s), table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows), table([T('t.control-point.cc1f1e', 'Control point', '制御点'), 'x', 'y'], crow)], answer: H.oneLine(v.p) + ', t = ' + SN(t) + ': ' + ansT,
      table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows: rows.map((r) => r.cells), title: T('t.b-zier-curve.aa252a', 'Bézier curve', 'ベジェ曲線') } };
  }

  // ------------------------------------------------------------ quaternions
  const qmul = (p, q) => [p[0] * q[0] - p[1] * q[1] - p[2] * q[2] - p[3] * q[3], p[0] * q[1] + p[1] * q[0] + p[2] * q[3] - p[3] * q[2], p[0] * q[2] - p[1] * q[3] + p[2] * q[0] + p[3] * q[1], p[0] * q[3] + p[1] * q[2] - p[2] * q[1] + p[3] * q[0]];
  const qconj = (q) => [q[0], -q[1], -q[2], -q[3]];
  const qS = (q, es) => (es && es.some((e) => e && e.ex) ? exVS(q, es) : vS(q));
  const qrot = (q, v) => qmul(qmul(q, [0].concat(v)), qconj(q)).slice(1);
  const axAng = (q) => { const w = Math.max(-1, Math.min(1, q[0])), th = 2 * Math.acos(w), s = Math.sqrt(Math.max(0, 1 - w * w)); return { th: th * 180 / Math.PI, ax: s < 1e-12 ? [0, 0, 1] : q.slice(1).map((x) => x / s) }; };
  async function quat(v, ctx) {
    if (!opt(v.ax) || !opt(v.th) || !opt(v.v)) return null;
    const ax = vecIn(v.ax, T('t.axis.160bbf', 'Axis', '軸'), [3]), th = realIn(v.th, 'θ'), vv = vecIn(v.v, 'v', [3]);
    if (!(norm(ax) > 0)) throw SetErr('t.not-0-0-0.b3b85c', '{0}: not (0, 0, 0)', '{0}：(0, 0, 0) 以外にしてください', T('t.axis.160bbf', 'Axis', '軸'));
    const two = opt(v.ax2) || opt(v.th2);
    const ax2 = two ? vecIn(v.ax2, T('t.axis-2.40fded', 'Axis 2', '軸 2'), [3]) : null, th2 = two ? realIn(v.th2, 'θ₂') : 0;
    if (two && !(norm(ax2) > 0)) throw SetErr('t.not-0-0-0.b3b85c', '{0}: not (0, 0, 0)', '{0}：(0, 0, 0) 以外にしてください', T('t.axis-2.40fded', 'Axis 2', '軸 2'));
    const u = mul(ax, 1 / norm(ax)), h = th * Math.PI / 360, q = [Math.cos(h)].concat(mul(u, Math.sin(h)));
    const p1 = qmul(q, [0].concat(vv)), v1 = qmul(p1, qconj(q)).slice(1);
    const w = q[0], x = q[1], y = q[2], z = q[3];
    const R = [[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)], [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)], [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]];
    // the engine: q and v′ by Rodrigues (exact where it can): v cos θ + (u × v) sin θ + u (u·v)(1 − cos θ)
    const nA = 'sqrt(' + ax.map((a) => '(' + eNum(a) + ')^2').join('+') + ')', eu = ax.map((a) => '(' + eNum(a) + ')/' + nA), eth = eNum(th);
    const euv = '(' + eu.map((e, i) => e + '*(' + eNum(vv[i]) + ')').join('+') + ')';
    const eux = [eu[1] + '*(' + eNum(vv[2]) + ')-' + eu[2] + '*(' + eNum(vv[1]) + ')', eu[2] + '*(' + eNum(vv[0]) + ')-' + eu[0] + '*(' + eNum(vv[2]) + ')', eu[0] + '*(' + eNum(vv[1]) + ')-' + eu[1] + '*(' + eNum(vv[0]) + ')'];
    const eQ = await Promise.all([engX('cos(' + eth + '°/2)')].concat(eu.map((e) => engX(e + '*sin(' + eth + '°/2)'))));
    const eV = await Promise.all([0, 1, 2].map((i) => engX('(' + eNum(vv[i]) + ')*cos(' + eth + '°)+(' + eux[i] + ')*sin(' + eth + '°)+' + eu[i] + '*' + euv + '*(1-cos(' + eth + '°))')));
    if (ctx.stale()) return null;
    const okE = eQ.every((e, i) => e && near(e.v, q[i], 1e-8)) && eV.every((e, i) => e && near(e.v, v1[i], 1e-8));
    const Rv = R.map((r) => dot(r, vv));
    const steps = [TF('t.u-axis-axis.1892a1', 'u = axis ÷ |axis| = {0}', 'u = 軸 ÷ |軸| = {0}', vS(u)), TF('t.q-cos-2-sin-2-u-cos-sin-u.90da0c', 'q = (cos(θ/2), sin(θ/2)·u) = (cos {0}°, sin {0}° · u) = {1}', 'q = (cos(θ/2), sin(θ/2)・u) = (cos {0}°, sin {0}°・u) = {1}', SN(th / 2), qS(q, eQ)),
      TF('t.q-w-x-y-z-q.454e9e', 'q* = (w, −x, −y, −z) = {0}; |q| = {1}', 'q* = (w, −x, −y, −z) = {0}、|q| = {1}', vS(qconj(q)), SA(norm(q))),
      TF('t.q-0-v.17526a', 'q · (0, v) = {0}', 'q・(0, v) = {0}', vS(p1)), TF('t.q-0-v-q-0-v-v.31c18f', '(q · (0, v)) · q* = (0, v′) → v′ = {0}', '(q・(0, v))・q* = (0, v′) → v′ = {0}', exVS(v1, eV)),
      el('div', {}, el('div', { class: 'it-op', text: TF('t.the-same-as-a-matrix-r-q-v.943c54', 'The same as a matrix: R(q) · v = {0}', '行列でも同じ：R(q)・v = {0}', vS(Rv)).replace('= ≈', '≈') }), matPre(R))];
    const rows = [lkRow('ax', [T('t.unit-axis-u.b5d73b', 'Unit axis u', '単位の軸 u'), vS(u)]), lkRow('q', ['q (w, x, y, z)', qS(q, eQ)]), lkRow('q', ['q*', vS(qconj(q))]), lkRow('v', ['v', vN(vv)]), lkRow('v1', ['v′ = q v q*', exVS(v1, eV)])];
    let v2 = null, q12 = null, aa = null, q2 = null;
    if (two) {
      const u2 = mul(ax2, 1 / norm(ax2)), h2 = th2 * Math.PI / 360;
      q2 = [Math.cos(h2)].concat(mul(u2, Math.sin(h2)));
      q12 = qmul(q2, q); v2 = qrot(q12, vv); aa = axAng(q12);
      steps.push(TF('t.then-q-q-q-q-first-on-the.30aa00', 'Then q₂ = {0}: q₂ · q = {1} (q first, on the right)', '続けて q₂ = {0}：q₂・q = {1}（q が先、右側）', vS(q2), vS(q12)), TF('t.one-rotation-2-acos-w-axis-v.0238bd', 'One rotation: θ = 2 acos(w) = {0}°, axis {1}; v″ = {2}', '1 回の回転にすると θ = 2 acos(w) = {0}°、軸 {1}、v″ = {2}', SN(aa.th, 6), vS(aa.ax), vS(v2)));
      rows.push(lkRow('v2', ['q₂', vS(q2)]), lkRow('v2', ['q₂ · q', vS(q12)]), lkRow('v2', [T('t.as-one-rotation.890c0f', 'As one rotation', '1 回の回転として'), SA(aa.th, 6) + '° · ' + vS(aa.ax)]), lkRow('v2', ['v″', vS(v2)]));
    }
    // the drawing
    const len = Math.max(norm(vv), 1) * 1.15;
    const arcP = Array.from({ length: 31 }, (_, i) => { const hh = th * Math.PI / 360 * i / 30; return qrot([Math.cos(hh)].concat(mul(u, Math.sin(hh))), vv); });
    const D = plane([vv, v1, mul(u, len), mul(u, -len * 0.4), [len, 0, 0], [0, len, 0], [0, 0, len], [0, 0, 0]].concat(arcP, v2 ? [v2] : []).map(iso), { grid: false, aria: T('t.the-rotation.e403c0', 'The rotation', '回転') });
    D.s.append(axes3(D, len));
    const S = (p) => { const qq = iso(p); return [D.X(qq[0]), D.Y(qq[1])]; }, O = S([0, 0, 0]);
    const ua = S(mul(u, len)), ub = S(mul(u, -len * 0.4)), pv = S(vv), pv1 = S(v1);
    D.s.append(grp('ax', svg('line', { x1: f1(ub[0]), y1: f1(ub[1]), x2: f1(ua[0]), y2: f1(ua[1]), class: 'it-gx-l it-gx-g it-mgd-plan' }), D.lab(ua[0] - 6, ua[1] + 4, 'u', 'it-gx-t', 'end')),
      grp('q', svg('polyline', { points: arcP.map((p) => S(p).map(f1).join(',')).join(' '), class: 'it-gx-l it-gx-c' }), D.lab(S(arcP[15])[0] + 5, S(arcP[15])[1] - 5, 'θ ' + SN(th) + '°')),
      grp('v', arrow(O[0], O[1], pv[0], pv[1], 'it-gx-a'), D.lab(pv[0] + 4, pv[1] + 12, 'v')), grp('v1', arrow(O[0], O[1], pv1[0], pv1[1], 'it-gx-b'), D.lab(pv1[0] + 4, pv1[1] - 4, 'v′')));
    if (v2) { const p2 = S(v2); D.s.append(grp('v2', arrow(O[0], O[1], p2[0], p2[1], 'it-gx-c'), D.lab(p2[0] + 4, p2[1] - 4, 'v″'))); }
    // ((2.0.0, put off before: the request of 12-07 15:00) slerp from q to q₂ (both from the start): q(t) = (sin((1 − t)Ω) q + sin(tΩ) q₂) ÷ sin Ω,
    // cos Ω = q·q₂ (q₂ taken as −q₂ when q·q₂ < 0: the shorter way); a row for each t, and the path of v drawn
    const blocksS = [];
    if (opt(v.st)) {
      if (!two) throw SetErr('t.slerp-give-the-second-axis.7c1fc7', 'Slerp: give the second axis and angle (q₂) too', 'slerp：2 つ目の軸と角度（q₂）も入れてください');
      const ts = H.numList(v.st, 't', 21);
      if (ts.some((x) => x < 0 || x > 1)) throw SetErr('t.from-0-to-1.a55a01', '{0}: from 0 to 1', '{0}：0〜1 です', 't');
      let d0 = dot(q, q2);
      const qb = d0 < 0 ? q2.map((x) => -x) : q2;
      d0 = Math.min(1, Math.abs(d0));
      const Om = Math.acos(d0), sO = Math.sin(Om);
      const qt = (u) => { if (sO < 1e-9) { const m = q.map((x, i) => x + (qb[i] - x) * u), l = norm(m); return m.map((x) => x / l); } const a = Math.sin((1 - u) * Om) / sO, b2 = Math.sin(u * Om) / sO; return q.map((x, i) => a * x + b2 * qb[i]); };
      steps.push(TF('t.slerp-cos-q-q-q-t-sin-1-t-q.f1f899', 'Slerp: cos Ω = q · q₂ = {0}{1} → Ω = {2}°; q(t) = (sin((1 − t)Ω) q + sin(tΩ) q₂) ÷ sin Ω, |q(t)| = 1 for every t; the angle turns evenly: {3}° × t', 'slerp：cos Ω = q・q₂ = {0}{1} → Ω = {2}°。q(t) = (sin((1 − t)Ω) q + sin(tΩ) q₂) ÷ sin Ω で、どの t でも |q(t)| = 1。回る角度は t に比例：{3}° × t',
        SA(d0, 8), dot(q, q2) < 0 ? T('t.q-taken-as-q-the-shorter-way.b0e3f7', ' (q₂ taken as −q₂: the shorter way)', '（q₂ は −q₂ に：近い方を回る）') : '', SA(Om * 180 / Math.PI, 6), SA(2 * Om * 180 / Math.PI, 6)));
      const srows = ts.map((u, i) => { const qq = qt(u), aa2 = axAng(qq); return lkRow('s' + i, [SN(u), vS(qq), SA(aa2.th, 6) + '° · ' + vS(aa2.ax), vS(qrot(qq, vv))]); });
      rows.push(lkRow('s', [T('t.slerp-q-q.99a689', 'Slerp q → q₂', 'slerp q → q₂'), TF('t.x.175b09', 'Ω = {0}°', 'Ω = {0}°', SA(Om * 180 / Math.PI, 6))]));
      blocksS.push(table(['t', 'q(t)', T('t.as-one-rotation.890c0f', 'As one rotation', '1 回の回転として'), 'v(t)'], srows));
      blocksS.slerpPath = Array.from({ length: 31 }, (_, i) => qrot(qt(i / 30), vv));
    }
    const ansT = 'v′ = ' + exVS(v1, eV);
    if (blocksS.slerpPath) { const pth = blocksS.slerpPath; D.s.append(grp('s', svg('polyline', { points: pth.map((p) => S(p).map(f1).join(',')).join(' '), class: 'it-gx-l it-gx-b it-gx-dash' }), D.lab(S(pth[15])[0] + 5, S(pth[15])[1] + 12, 'slerp'))); }
    return { ans: el('span', { 'data-lk': 'v1', tabindex: '0', text: ansT }), sub: '(' + (v2 ? 'v″ = ' + vS(v2) : 'q = ' + vS(q)).replace('= ≈', '≈') + ')', steps, note: [checked(okE), T('t.q-and-q-give-the-same.3fe0d7', 'q and −q give the same rotation', 'q と −q は同じ回転')].filter(Boolean).join(' · '),
      blocks: [el('div', { class: 'it-tw' }, D.s), table([T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows)].concat(blocksS), answer: TF('t.about.fac71f', '{0}° about {1}', '{1} のまわりに {0}°', SN(th), vN(ax)) + ', v ' + vN(vv) + ': ' + ansT,
      table: { head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows: rows.map((r) => r.cells), title: T('t.quaternion.0afc04', 'Quaternion', 'クォータニオン') } };
  }

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'xf2', label: T('t.2d-transform.9f9762', '2D transform', '2D の変換'),
      fields: [['ops', T('t.operations-in-the-order.0cd29f', 'Operations in the order applied, one per line (T, R, S, H, F)', '掛ける順に操作（1 行に 1 つ：T、R、S、H、F）'), 'T 2 1\nR 90', { multi: true, rows: 3, keys: 'move' }], ['p', T('t.points-x-y-one-a-line.af2809', 'Points x y, one per line', '点 x y（1 行に 1 つ）'), '0 0\n2 0\n2 1\n0 1', { multi: true, rows: 4, keys: 'list' }]],
      ex: [[T('t.translate-then-rotate.0ba38f', 'Translate, then rotate', '移動してから回転'), { ops: 'T 2 1\nR 90', p: '0 0\n2 0\n2 1\n0 1' }], [T('t.rotate-30-about-1-1.11fa75', 'Rotate 30° about (1, 1)', '(1, 1) を中心に 30°'), { ops: 'R 30 1 1', p: '3 1' }], [T('t.scale-and-mirror.b82bbe', 'Scale and mirror', '拡大と対称'), { ops: 'S 2 0.5\nF y=x', p: '1 0\n3 0\n3 2' }], [T('t.shear.cc1e36', 'Shear', 'せん断'), { ops: 'H 0.5 0', p: '0 0\n1 0\n1 1\n0 1' }]],
      hint: T('t.each-operation-is-a-3-3.eea69c', 'Each operation is a 3 × 3 matrix acting on (x, y, 1): T tx ty (translate), R θ [cx cy] (rotate by θ degrees counterclockwise, about the origin or the point), S sx [sy] [cx cy] (scale), H shx shy (shear: x + shx·y, y + shy·x), F x / y / o / y=x / y=−x (reflect in the x axis, the y axis, the origin, a diagonal). The operations act in the order written, so the product is M = Mk · … · M2 · M1 (the first on the right); the order matters (rotate then translate is not translate then rotate). det of the 2 × 2 part = how areas scale (negative: mirrored). Up to 12 operations and 50 points.',
        '操作はどれも (x, y, 1) に掛ける 3 × 3 の行列です：T tx ty（平行移動）、R θ [cx cy]（反時計回りに θ 度回転。原点か、その点が中心）、S sx [sy] [cx cy]（拡大・縮小）、H shx shy（せん断：x + shx・y、y + shy・x）、F x / y / o / y=x / y=−x（x 軸、y 軸、原点、対角線について対称）。書いた順に掛かるので、積は M = Mk・…・M2・M1（先の操作が右）。順番で答えが変わります（回転してから移動 ≠ 移動してから回転）。2 × 2 の部分の det = 面積の倍率（負なら裏返し）。操作は 12 行、点は 50 点まで。'),
      input: (v) => H.oneLine(v.ops) + ' · ' + H.oneLine(v.p),
      compute: (v, ctx) => xform(v, ctx, 2) },
    { k: 'xf3', label: T('t.3d-transform.f988e5', '3D transform', '3D の変換'),
      fields: [['ops', T('t.operations-in-the-order.48eb70', 'Operations in the order applied, one per line (T, Rx Ry Rz, R, S, F)', '掛ける順に操作（1 行に 1 つ：T、Rx Ry Rz、R、S、F）'), 'Rz 90\nT 0 0 1', { multi: true, rows: 3, keys: 'move' }], ['p', T('t.points-x-y-z-one-a-line.8850f5', 'Points x y z, one per line', '点 x y z（1 行に 1 つ）'), '1 0 0\n0 1 0\n0 0 1', { multi: true, rows: 3, keys: 'list' }]],
      ex: [[T('t.rotate-about-z-lift.49237e', 'Rotate about z, then lift', 'z 軸で回して持ち上げ'), { ops: 'Rz 90\nT 0 0 1', p: '1 0 0\n0 1 0\n0 0 1' }], [T('t.rx-90-of-0-1-0.cc90c8', 'Rx 90 of (0, 1, 0)', '(0, 1, 0) を Rx 90'), { ops: 'Rx 90', p: '0 1 0' }], [T('t.about-the-axis-1-1-1.7d7a86', 'About the axis (1, 1, 1)', '軸 (1, 1, 1) のまわり'), { ops: 'R 120 1 1 1', p: '1 0 0\n0 1 0\n0 0 1' }], [T('t.scale-mirror.d4a5be', 'Scale, mirror', '拡大と対称'), { ops: 'S 2\nF xy', p: '1 2 3' }]],
      hint: T('t.each-operation-is-a-4-4.e3d7f4', 'Each operation is a 4 × 4 matrix acting on (x, y, z, 1): T tx ty tz, Rx θ / Ry θ / Rz θ (rotate by θ degrees about an axis, counterclockwise looking from the + side toward the origin: the right-hand rule), R θ ax ay az (about the axis (ax, ay, az) through the origin, by the formula of Rodrigues), S s or S sx sy sz, F xy / yz / zx / o (reflect in a plane or the origin). M = Mk · … · M1 (the first on the right). The drawing is the oblique projection of the textbooks: y to the right, z up, x to the lower left at half length. Up to 12 operations and 50 points.',
        '操作はどれも (x, y, z, 1) に掛ける 4 × 4 の行列です：T tx ty tz、Rx θ / Ry θ / Rz θ（軸のまわりに θ 度。+ 側から原点を見て反時計回り＝右手の法則）、R θ ax ay az（原点を通る軸 (ax, ay, az) のまわり。ロドリゲスの式）、S s または S sx sy sz、F xy / yz / zx / o（平面か原点について対称）。M = Mk・…・M1（先の操作が右）。図は教科書の斜投影（y が右、z が上、x は左下に半分の長さ）。操作は 12 行、点は 50 点まで。'),
      input: (v) => H.oneLine(v.ops) + ' · ' + H.oneLine(v.p),
      compute: (v, ctx) => xform(v, ctx, 3) },
    { k: 'vec', label: T('t.vectors.c4d8fa', 'Vectors', 'ベクトル'),
      fields: [['a', 'a', '1 2 3', { keys: 'list' }], ['b', 'b', '4 5 6', { keys: 'list' }]],
      ex: [[T('t.3d.64fe85', '3D', '3D'), { a: '1 2 3', b: '4 5 6' }], [T('t.perpendicular.83ba3a', 'Perpendicular', '垂直'), { a: '2 1', b: '-1 2' }], [T('t.game-turn-left-or-right.0dd165', 'Game: turn left or right?', 'ゲーム：左右どちらへ'), { a: '3 1', b: '1 2' }], [TC('lines', 't.parallel.afc129', 'Parallel', '平行'), { a: '1 2 3', b: '2 4 6' }]],
      hint: T('t.a-b-a-b-a-b-cos-0-when.b4978b', 'a · b = Σ aᵢbᵢ = |a| |b| cos θ: 0 when perpendicular, its sign tells whether b points forward (+) or back (−) from a. a × b (3D) is perpendicular to both, its length |a| |b| sin θ = the area of the parallelogram; in 2D, the z part ax·by − ay·bx tells left (+, counterclockwise) or right (−), as games use to turn toward a target. The projection of a on b is (a·b ÷ |b|²) b. 2 or 3 parts, written 1 2 3.',
        'a・b = Σ aᵢbᵢ = |a| |b| cos θ：垂直なら 0、符号で b が a の前向き（+）か後ろ向き（−）か分かります。a × b（3D）は両方に垂直で、長さ |a| |b| sin θ = 平行四辺形の面積。2D では z 成分 ax・by − ay・bx の符号で左（+、反時計回り）か右（−）か分かります（ゲームで目標に向きを変えるとき）。a の b への正射影は (a・b ÷ |b|²) b。成分は 2 つか 3 つ、1 2 3 のように。'),
      input: (v) => 'a ' + v.a + ', b ' + v.b,
      compute: vectors },
    { k: 'pl', label: T('t.point-and-line.5f499c', 'Point and line', '点と直線'),
      fields: [['p', 'P', '4 5', { keys: 'list' }], ['a', 'A', '0 1', { keys: 'list' }], ['b', 'B', '6 4', { keys: 'list' }], ['eq', T('t.or-the-line-as-an-equation.52bc2a', 'Or the line as an equation (2D)', 'または直線の式（2D）'), '', { ph: '3x + 4y − 12 = 0', keys: 'eq' }]],
      ex: [[T('t.through-a-and-b.50fb6b', 'Through A and B', 'A と B を通る直線'), { p: '4 5', a: '0 1', b: '6 4', eq: '' }], [T('t.3x-4y-12-0.c51512', '3x + 4y − 12 = 0', '3x + 4y − 12 = 0'), { p: '1 2', a: '', b: '', eq: '3x + 4y - 12 = 0' }], [T('t.segment-an-end-is-nearest.b5e6d3', 'Segment: an end is nearest', '線分：端がいちばん近い'), { p: '8 1', a: '0 0', b: '4 2', eq: '' }], [T('t.3d.64fe85', '3D', '3D'), { p: '1 2 3', a: '0 0 0', b: '1 1 0', eq: '' }]],
      hint: T('t.2d-the-line-ax-by-c-0-from-a.5fb88d', '2D: the line ax + by + c = 0 (from A and B: a = y_B − y_A, b = x_A − x_B); the distance from P (x₀, y₀) is |a·x₀ + b·y₀ + c| ÷ √(a² + b²). With t = AP·AB ÷ |AB|², the foot of the perpendicular is H = A + t·AB; for the segment AB, t is held between 0 and 1 (what games use for collisions). 3D: d = |AP × AB| ÷ |AB|. The sign of AB × AP tells the side.',
        '2D：直線 ax + by + c = 0（A と B から a = y_B − y_A、b = x_A − x_B）。点 P (x₀, y₀) との距離は |a・x₀ + b・y₀ + c| ÷ √(a² + b²)。t = AP・AB ÷ |AB|² とすると垂線の足は H = A + t・AB。線分 AB なら t を 0〜1 に収めます（ゲームの当たり判定）。3D：d = |AP × AB| ÷ |AB|。AB × AP の符号でどちら側か分かります。'),
      input: (v) => 'P ' + v.p + (opt(v.eq) ? ', ' + v.eq : ', A ' + v.a + ', B ' + v.b),
      compute: pointLine },
    { k: 'lerp', label: 'lerp',
      fields: [['a', 'a', '10', { keys: 'vector' }], ['b', 'b', '20', { keys: 'vector' }], ['t', T('t.t-one-or-more.35798a', 't (one or more)', 't（1 つか複数）'), '0 0.25 0.5 0.75 1', { keys: 'list' }], ['ease', T('t.easing.0c8709', 'Easing', 'イージング'), 'lin', { pick: [['lin', T('t.linear.cb1fa7', 'linear', '直線')], ['smooth', 'smoothstep'], ['in', T('t.ease-in.ef674a', 'ease in', 'イーズイン')], ['out', T('t.ease-out.f4fb98', 'ease out', 'イーズアウト')]] }],
        ['v', T('t.inverse-lerp-a-value.0c101a', 'Inverse lerp: a value (optional)', '逆 lerp：値（省略可）'), '', { keys: 'dec' }], ['sp', T('t.colours-mixed-in.92454c', 'Colors mixed in', '色の混ぜ方'), 'srgb', { pick: [['srgb', T('t.srgb-numbers.d40935', 'sRGB numbers', 'sRGB の数のまま')], ['light', T('t.linear-light.3986b7', 'linear light', '線形の光')]] }]],
      ex: [[T('t.numbers.7e5382', 'Numbers', '数'), { a: '10', b: '20', t: '0 0.25 0.5 0.75 1', ease: 'lin', v: '' }], [T('t.points.4b2a6a', 'Points', '点'), { a: '0 0', b: '8 4', t: '0 0.25 0.5 0.75 1', ease: 'lin', v: '' }], [T('t.colours.eb4e91', 'Colors', '色'), { a: '#FF0000', b: '#0000FF', t: '0 0.25 0.5 0.75 1', ease: 'lin', v: '', sp: 'srgb' }], [T('t.colours-in-linear-light.d35892', 'Colors in linear light', '色（線形の光）'), { a: '#FF0000', b: '#00FF00', t: '0 0.25 0.5 0.75 1', ease: 'lin', v: '', sp: 'light' }], [T('t.smoothstep.7a0b0c', 'Smoothstep', 'smoothstep'), { a: '0', b: '100', t: '0 0.25 0.5 0.75 1', ease: 'smooth', v: '' }], [T('t.where-is-17.e494fc', 'Where is 17?', '17 はどこ？'), { a: '10', b: '20', t: '0.5', ease: 'lin', v: '17' }]],
      hint: T('t.lerp-a-b-t-a-b-a-t-1-t-a-t-b.3766a6', 'lerp(a, b, t) = a + (b − a)·t = (1 − t)·a + t·b: t = 0 gives a, t = 1 gives b, t = 0.5 the middle; numbers, points (each part) and colors (#RRGGBB, each of R G B) go the same way. Easing changes t first: smoothstep s = 3t² − 2t³ starts and stops gently, ease in s = t², ease out s = 1 − (1 − t)². The inverse lerp t = (v − a) ÷ (b − a) finds where v is. Colors are mixed in sRGB numbers as written (mixing in linear light looks brighter in the middle). Up to 21 values of t.',
        'lerp(a, b, t) = a + (b − a)・t = (1 − t)・a + t・b：t = 0 で a、t = 1 で b、t = 0.5 で真ん中。数、点（成分ごと）、色（#RRGGBB の R G B ごと）も同じです。イージングは先に t を変えます：smoothstep s = 3t² − 2t³ はなめらかに動き出して止まる、イーズイン s = t²、イーズアウト s = 1 − (1 − t)²。逆 lerp t = (v − a) ÷ (b − a) で v の位置が分かります。色は書いた sRGB の数のまま混ぜます（線形の明るさで混ぜると真ん中が明るく見えます）。t は 21 個まで。') + ' ' + T('t.colours-can-also-be-mixed-in.bf5aaf', 'Colors can also be mixed in linear light (the gamma of sRGB taken off first): closer to how light adds up.', '色は線形の光（先に sRGB のガンマを外す）でも混ぜられます。光の足し算に近い混ざり方です。'),
      input: (v) => v.a + ' → ' + v.b + ', t ' + v.t,
      compute: lerp },
    { k: 'bez', label: T('t.b-zier.9ddc91', 'Bézier', 'ベジェ'),
      fields: [['p', T('t.control-points-x-y-or-x-y-z.2effb5', 'Control points x y (or x y z), one per line (2 to 10)', '制御点 x y（または x y z）、1 行に 1 つ、2〜10 点'), '0 0\n1 3\n4 3\n5 0', { multi: true, rows: 4, keys: 'list' }], ['t', 't', '0.5', { keys: 'dec' }]],
      ex: [[TC('Bézier', 't.cubic.7a120f', 'Cubic', '3 次'), { p: '0 0\n1 3\n4 3\n5 0', t: '0.5' }], [TC('Bézier', 't.quadratic.0691e7', 'Quadratic', '2 次'), { p: '0 0\n2 4\n4 0', t: '0.25' }], [T('t.an-s-curve.ff1085', 'An S curve', 'S 字'), { p: '0 0\n4 0\n0 4\n4 4', t: '0.5' }], [T('t.line-lerp.603a9b', 'Line (lerp)', '直線（lerp）'), { p: '0 0\n6 2', t: '0.3' }], [T('t.3d-x-y-z.326695', '3D (x y z)', '3D（x y z）'), { p: '0 0 0\n2 0 3\n4 4 3\n4 6 0', t: '0.5' }]],
      hint: T('t.b-t-c-n-i-1-t-n-i-t-p-for-t.355fc2', 'B(t) = Σ C(n, i) (1 − t)^(n − i) tⁱ Pᵢ for t from 0 to 1: it starts at P0, ends at Pn and leaves along P0 → P1. de Casteljau finds B(t) by lerp again and again: each level mixes neighbors by t until one point is left; the last two points give the tangent B′(t) = n (Q1 − Q0). The length is ∫₀¹ |B′(t)| dt (no formula for a cubic: worked out by Gauss–Legendre and the engine). The curve stays inside the polygon of the control points. Drag the points (and B(t)) with a finger; the arrow keys move a chosen point.',
        'B(t) = Σ C(n, i) (1 − t)^(n − i) tⁱ Pᵢ（t は 0〜1）：P0 から出て Pn で終わり、出るときは P0 → P1 の向き。ド・カステリョの方法は lerp をくり返して B(t) を求めます：隣どうしを t で混ぜて 1 点になるまで。最後の 2 点から接線 B′(t) = n (Q1 − Q0)。長さは ∫₀¹ |B′(t)| dt（3 次では式で書けないので、ガウス・ルジャンドルとエンジンで計算）。曲線は制御点の多角形の中に収まります。点（と B(t)）は指で動かせます。矢印キーでも選んだ点が動きます。') + ' ' + T('t.in-3d-x-y-z-on-each-line.627c60', 'In 3D, x y z on each line: drawn in the oblique view, changed in the box.', '3D なら各行に x y z：斜めの図で描き、値は欄で変えます。'),
      input: (v) => H.oneLine(v.p) + ', t ' + v.t,
      compute: bezier },
    { k: 'quat', label: T('t.quaternion.0afc04', 'Quaternion', 'クォータニオン'),
      fields: [['ax', T('t.axis.160bbf', 'Axis', '軸'), '0 0 1', { keys: 'list' }], ['th', T('t.angle-degrees.014f99', 'Angle θ (degrees)', '角度 θ（度）'), '90', { keys: 'dec' }], ['v', T('t.vector-v-to-rotate.f54710', 'Vector v to rotate', '回す v'), '1 0 0', { keys: 'list' }], ['ax2', T('t.then-a-second-axis-optional.8f582b', 'Then a second axis (optional)', '続けて 2 つ目の軸（省略可）'), '', { keys: 'list' }], ['th2', T('t.its-angle.9b7e5a', 'Its angle', 'その角度'), '', { keys: 'dec' }], ['st', T('t.slerp-from-q-to-q-t-optional.cbfc9e', 'Slerp from q to q₂: t (optional, one or more)', 'q から q₂ への slerp：t（省略可、1 つか複数）'), '', { keys: 'list' }]],
      ex: [[T('t.slerp-from-q-to-q.d0cb77', 'Slerp from q to q₂', 'q から q₂ へ slerp'), { ax: '0 0 1', th: '0', v: '0 1 0', ax2: '1 0 0', th2: '90', st: '0 0.25 0.5 0.75 1' }], [T('t.90-about-z.a6a35c', '90° about z', 'z 軸で 90°'), { ax: '0 0 1', th: '90', v: '1 0 0', ax2: '', th2: '' }], [T('t.120-about-1-1-1.2381a5', '120° about (1, 1, 1)', '(1, 1, 1) で 120°'), { ax: '1 1 1', th: '120', v: '1 0 0', ax2: '', th2: '' }], [T('t.two-rotations.0e2c47', 'Two rotations', '2 回の回転'), { ax: '0 0 1', th: '90', v: '1 0 0', ax2: '1 0 0', th2: '90' }], [T('t.60-about-y.951502', '60° about y', 'y 軸で 60°'), { ax: '0 1 0', th: '60', v: '0 0 2', ax2: '', th2: '' }]],
      hint: T('t.a-unit-quaternion-q-cos-2.177b3e', 'A unit quaternion q = (cos(θ/2), sin(θ/2)·u) is a rotation by θ about the unit axis u (the right-hand rule). A vector v turns by v′ = q (0, v) q*, with q* = (w, −x, −y, −z) and the product (w₁w₂ − v₁·v₂, w₁v₂ + w₂v₁ + v₁ × v₂). Two rotations, q first then q₂, are q₂ q (the order matters). q and −q are the same rotation. Unlike three angles (Euler angles) a quaternion has no gimbal lock, and slerp between two of them turns at an even speed — why games and 3D software use them.',
        '単位クォータニオン q = (cos(θ/2), sin(θ/2)・u) は、単位の軸 u のまわりに θ の回転です（右手の法則）。ベクトル v は v′ = q (0, v) q* で回ります。q* = (w, −x, −y, −z)、積は (w₁w₂ − v₁・v₂, w₁v₂ + w₂v₁ + v₁ × v₂)。q のあと q₂ の 2 回の回転は q₂ q（順番で変わります）。q と −q は同じ回転。3 つの角度（オイラー角）と違ってジンバルロックがなく、2 つの間の slerp は一定の速さで回るので、ゲームや 3D のソフトで使われます。') + ' ' + T('t.slerp-with-q-given-the.8dbcb6', 'Slerp: with q₂ given, the rotations between q and q₂ for each t (the even turn games use between two orientations).', 'slerp：q₂ を入れると、q と q₂ の間の回転を t ごとに出します（ゲームで 2 つの向きの間を一定の速さで回すのに使います）。'),
      input: (v) => v.th + '° · ' + v.ax + ' · v ' + v.v,
      compute: quat }
  ];
  Q._.gfx.sets = { zeroOf, opLine, opMat, trigEx, casteljau, powerForm, arcLen, qmul, linEq, colIn };
  Q.add('gfx', (arg) => H.modeTool('gfx', T('t.graphics-and-games.c227ca', 'Graphics and games', 'グラフィックス・ゲーム'), MODES(), arg));
})();
