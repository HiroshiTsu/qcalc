'use strict';
/* QCalc 2.0.0 (group 3, item 20) — OR, projects and accounting: linear programming (2 variables drawn, more with the simplex table; checked
 * at every corner), two-person games, decisions under uncertainty, decision trees, EOQ and the order point, ABC analysis, three-point
 * estimates, EVM, function points, COCOMO, break-even, depreciation, NPV / IRR / payback and financial ratios. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, svg, block, table, SetErr, eng, show, showN, numIn } = H;
  Q._.mgmt = Q._.mgmt || {};
  const S = (x, d) => showN(x, d || 6);

  // ------------------------------------------------------------ exact fractions (BigInt)
  const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  const R = (n, d) => { d = d === undefined ? 1n : d; if (d === 0n) throw SetErr('Division by 0', '0 で割っています'); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
  const ONE = R(1n), ZERO = R(0n);
  const add = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
  const mul = (a, b) => R(a.n * b.n, a.d * b.d), div = (a, b) => R(a.n * b.d, a.d * b.n), neg = (a) => R(-a.n, a.d);
  const cmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x > 0n ? 1 : x < 0n ? -1 : 0; };
  const isZ = (a) => a.n === 0n;
  const num = (r) => Number(r.n) / Number(r.d);
  function rDec(s) {
    const m = /^(-?)(\d*)(?:\.(\d*))?(?:e([-+]?\d+))?$/i.exec(String(s).trim());
    if (!m || !(m[2] + (m[3] || ''))) throw SetErr('Not a number: {0}', '数として読めません：{0}', s);
    let n = BigInt((m[2] || '0') + (m[3] || '')), d = 10n ** BigInt((m[3] || '').length);
    const e = Number(m[4] || 0);
    if (Math.abs(e) > 300) throw SetErr('{0}: too large', '{0}：大きすぎます', s);
    if (e > 0) n *= 10n ** BigInt(e); else if (e < 0) d *= 10n ** BigInt(-e);
    return R(m[1] ? -n : n, d);
  }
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
  // shown: a decimal when it ends (in up to 10 places), a fraction a/b when short, else ≈
  const rs = (r) => { const s = rDecStr(r); if (s !== null) return show(s, false); if (r.d < 1000n && (r.n < 0n ? -r.n : r.n) < 100000n) return (r.n < 0n ? '−' : '') + (r.n < 0n ? -r.n : r.n) + '/' + r.d; return showN(num(r), 10); };
  // a share as per cent, exact when it ends
  const pcR = (r) => { const t = rDecStr(mul(r, R(100n))); return t !== null && t.replace(/^-?\d*\.?/, '').length <= 6 ? show(t, false) + ' %' : pc(num(r), 4); };
  // numbers in a list: "; " between them when the decimal sign is a comma
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const pn = (r) => (r.n < 0n ? '(' + rs(r) + ')' : rs(r));
  const rsD = (r) => { const s = rDecStr(r); return s !== null ? show(s, false) : showN(num(r), 10); };
  function rIn(t, what, o) {
    o = o || {};
    const s = String(t == null ? '' : t).trim();
    if (!s) { if (o.empty !== undefined) return o.empty; throw SetErr('{0}: a number is needed', '{0}：数を入れてください', what); }
    const fr = /^(-?\d+)\s*\/\s*(\d+)$/.exec(s);
    let r = fr ? R(BigInt(fr[1]), BigInt(fr[2])) : rDec(numIn(s.replace(/\s*%$/, ''), what));
    if (/%$/.test(s)) r = div(r, R(100n));
    if (o.min !== undefined && num(r) < o.min) throw SetErr('{0}: at least {1}', '{0}：{1} 以上にしてください', what, S(o.min));
    if (o.max !== undefined && num(r) > o.max) throw SetErr('{0}: at most {1}', '{0}：{1} 以下にしてください', what, S(o.max));
    if (o.pos && !(r.n > 0n)) throw SetErr('{0}: more than 0', '{0}：0 より大きくしてください', what);
    return r;
  }
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const pc = (x, d) => S(x * 100, d || 4) + ' %';
  const eqv = (t) => (/^≈/.test(t) ? t : '= ' + t);
  // a list of numbers on a line (spaces, or commas when the decimal sign is a point), each exact
  const rList = (t, what, max) => { const p = String(t || '').trim().split(A.commaMode() ? /[;\s]+/ : /[,;\s]+/).filter(Boolean); if (p.length > max) throw SetErr('{0}: up to {1} numbers', '{0}：数は {1} 個までです', what, max); return p.map((x) => rIn(x, what)); };

  // ------------------------------------------------------------ the normal distribution (three-point estimates, safety stock)
  function erfc(x) {
    const z = Math.abs(x);
    let r;
    if (z < 3) { let s = 0, t = z, n = 0; while (Math.abs(t) > 1e-17 * Math.max(1, Math.abs(s)) && n < 200) { s += t / (2 * n + 1); n++; t *= -z * z / n; } r = 1 - 2 / Math.sqrt(Math.PI) * s; }
    else { let f = 0; for (let k = 60; k >= 1; k--) f = k / 2 / (z + f); r = Math.exp(-z * z) / Math.sqrt(Math.PI) / (z + f); }
    return x >= 0 ? r : 2 - r;
  }
  const Phi = (x) => 0.5 * erfc(-x / Math.SQRT2);
  function invPhi(p) {
    if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
    let lo = -10, hi = 10;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  // ------------------------------------------------------------ a small chart
  function chart(series, o) {
    o = o || {};
    const W = 320, Hh = 180, L = 44, B = 22, all = series.flatMap((s) => s.pts);
    if (!all.length) return '';
    let x0 = o.x0 !== undefined ? o.x0 : Math.min(...all.map((p) => p[0])), x1 = o.x1 !== undefined ? o.x1 : Math.max(...all.map((p) => p[0]));
    let y0 = o.y0 !== undefined ? o.y0 : Math.min(...all.map((p) => p[1])), y1 = o.y1 !== undefined ? o.y1 : Math.max(...all.map((p) => p[1]));
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    const X = (x) => L + (x - x0) / (x1 - x0) * (W - L - 8), Y = (y) => Hh - B - (Math.min(y1, Math.max(y0, y)) - y0) / (y1 - y0) * (Hh - B - 10);
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': o.aria || T('Chart', 'グラフ') });
    const lab = (x) => S(x, 3).replace(/^≈ /, '');
    s.append(svg('line', { x1: L, y1: Hh - B, x2: W - 6, y2: Hh - B, class: 'it-ch-ax' }), svg('line', { x1: L, y1: 6, x2: L, y2: Hh - B, class: 'it-ch-ax' }),
      svg('text', { x: L - 3, y: Y(y1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, lab(y1)), svg('text', { x: L - 3, y: Y(y0), 'text-anchor': 'end', class: 'it-ch-t' }, lab(y0)),
      svg('text', { x: L, y: Hh - 6, class: 'it-ch-t' }, lab(x0)), svg('text', { x: W - 8, y: Hh - 6, 'text-anchor': 'end', class: 'it-ch-t' }, lab(x1)));
    if (y0 < 0 && y1 > 0) s.append(svg('line', { x1: L, x2: W - 6, y1: Y(0), y2: Y(0), class: 'it-ch-h' }));
    if (o.xl) s.append(svg('text', { x: (L + W) / 2, y: Hh - 6, 'text-anchor': 'middle', class: 'it-ch-t' }, o.xl));
    if (o.yl) s.append(svg('text', { x: L + 4, y: 14, class: 'it-ch-t' }, o.yl));
    for (const b of o.bars || []) s.append(svg('rect', { x: X(b[0]) - b[2] / 2, y: Y(b[1]), width: b[2], height: Math.max(0, Y(y0 < 0 ? 0 : y0) - Y(b[1])), class: 'it-mg-bar' + (b[3] ? ' ' + b[3] : '') }));
    series.forEach((sr, i) => {
      if (sr.pts.length > 1 && !sr.noline) s.append(svg('path', { d: sr.pts.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' '), class: 'it-ch-l c' + (sr.c !== undefined ? sr.c : i) }));
      if (sr.marks) sr.pts.forEach((p) => s.append(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 4, class: 'it-ch-d c' + (sr.c !== undefined ? sr.c : i) })));
      if (sr.label) { const p = sr.pts[sr.pts.length - 1]; s.append(svg('text', { x: Math.min(W - 10, X(p[0])), y: Y(p[1]) - 5, 'text-anchor': 'end', class: 'it-ch-t' }, sr.label)); }
    });
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ linear programming
  // a linear expression ("3x + 2y − 4", "x1 − 0.5 x2", "1/2 x") as coefficients of the names and a constant
  function linParse(src, names) {
    const s = String(src).replace(/[−–]/g, '-').replace(/[×·*]/g, ' ');
    const co = new Map();
    let c = ZERO, i = 0, any = false;
    const sp = () => { while (i < s.length && /\s/.test(s[i])) i++; };
    while (true) {
      sp();
      if (i >= s.length) break;
      let sign = 1n;
      while (s[i] === '+' || s[i] === '-') { if (s[i] === '-') sign = -sign; i++; sp(); }
      let k = null;
      const mn = /^\d+(?:[.,]\d+)?(?:\s*\/\s*\d+(?![.,\d]))?/.exec(s.slice(i));
      if (mn) { i += mn[0].length; const f = /^(\d+)\s*\/\s*(\d+)$/.exec(mn[0]); k = f ? R(BigInt(f[1]), BigInt(f[2])) : rDec(numIn(mn[0], T('Coefficient', '係数'))); sp(); }
      const mv = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i));
      if (mv) {
        i += mv[0].length;
        if (!names.includes(mv[0])) { if (names.length >= 6) throw SetErr('Up to {0} variables', '変数は {0} 個までです', 6); names.push(mv[0]); }
        co.set(mv[0], add(co.get(mv[0]) || ZERO, mul(R(sign), k || ONE)));
      } else if (k) c = add(c, mul(R(sign), k));
      else throw SetErr('Not understood at “{0}”', '「{0}」のところが読めません', s.slice(i, i + 8));
      any = true;
    }
    if (!any) throw SetErr('An expression is missing', '式がありません');
    return { co, c };
  }
  function lpParse(objT, consT) {
    const names = [];
    const om = /^\s*(max(?:imi[sz]e)?|min(?:imi[sz]e)?|最大化?|最小化?)\s*[:：]?\s*(?:[zZ]\s*=)?(.*)$/i.exec(String(objT || ''));
    if (!om) throw SetErr('The objective: “max 3x + 2y” or “min …”', '目的関数は「max 3x + 2y」か「min …」です');
    const sense = /^(max|最大)/i.test(om[1]) ? 'max' : 'min';
    const obj = linParse(om[2], names);
    const cons = [];
    for (const [li, line] of H.lines(consT, 12).entries()) {
      const m = /^(.*?)(<=|>=|≤|≥|=<|=>|<|>|=)(.*)$/.exec(line);
      if (!m) throw SetErr('Line {0}: a constraint with ≤, ≥ or =', '{0} 行目：≤ ≥ = を使った制約を書いてください', li + 1);
      const L = linParse(m[1], names), Rr = linParse(m[3], names);
      const op = /<|≤/.test(m[2]) ? '<=' : />|≥/.test(m[2]) ? '>=' : '=';
      cons.push({ L, Rr, op, src: line });
    }
    if (!names.length) throw SetErr('No variables', '変数がありません');
    const n = names.length;
    const vec = (co) => names.map((v) => co.get(v) || ZERO);
    const C = cons.map((x) => ({ a: vec(x.L.co).map((v, j) => sub(v, vec(x.Rr.co)[j])), op: x.op, b: sub(x.Rr.c, x.L.c), src: x.src }));
    return { names, n, sense, c: vec(obj.co), c0: obj.c, cons: C };
  }
  // the solution of n equations in n unknowns (exact), or null
  function solveN(M, b) {
    const n = b.length, a = M.map((r, i) => r.slice().concat([b[i]]));
    for (let col = 0; col < n; col++) {
      let p = -1; for (let r = col; r < n; r++) if (!isZ(a[r][col])) { p = r; break; }
      if (p < 0) return null;
      [a[col], a[p]] = [a[p], a[col]];
      const pv = a[col][col];
      for (let j = col; j <= n; j++) a[col][j] = div(a[col][j], pv);
      for (let r = 0; r < n; r++) if (r !== col && !isZ(a[r][col])) { const f = a[r][col]; for (let j = col; j <= n; j++) a[r][j] = sub(a[r][j], mul(f, a[col][j])); }
    }
    return a.map((r) => r[n]);
  }
  const dot = (a, x) => a.reduce((s, v, j) => add(s, mul(v, x[j])), ZERO);
  const okCon = (k, x) => { const v = cmp(dot(k.a, x), k.b); return k.op === '<=' ? v <= 0 : k.op === '>=' ? v >= 0 : v === 0; };
  // every corner: n of the constraints (with x ≥ 0) as equations, the solutions that keep all of them
  function corners(n, cons) {
    const all = cons.concat(Array.from({ length: n }, (z, j) => ({ a: Array.from({ length: n }, (y, k) => (k === j ? ONE : ZERO)), op: '>=', b: ZERO, nonneg: true })));
    const out = [], seen = new Set(), pick = [];
    let count = 0;
    const rec = (start) => {
      if (pick.length === n) {
        if (++count > 20000) throw SetErr('Too many constraints for this size', 'この大きさでは制約が多すぎます');
        const x = solveN(pick.map((i) => all[i].a), pick.map((i) => all[i].b));
        if (!x || !all.every((k) => okCon(k, x))) return;
        const key = x.map((v) => v.n + '/' + v.d).join(',');
        if (!seen.has(key)) { seen.add(key); out.push({ x, tight: pick.slice() }); }
        return;
      }
      for (let i = start; i < all.length; i++) { pick.push(i); rec(i + 1); pick.pop(); }
    };
    rec(0);
    return out;
  }
  function lpSolve(P) {
    const vs = corners(P.n, P.cons);
    if (!vs.length) return { infeasible: true, vs };
    const val = (x) => add(dot(P.c, x), P.c0);
    vs.forEach((v) => { v.z = val(v.x); });
    const better = (a, b) => (P.sense === 'max' ? cmp(a, b) > 0 : cmp(a, b) < 0);
    let best = vs[0]; for (const v of vs) if (better(v.z, best.z)) best = v;
    // unbounded: a direction d ≥ 0 keeping the constraints (a·d ≤ 0, ≥ 0 or = 0) with Σd = 1 that improves the objective
    const rc = P.cons.map((k) => ({ a: k.a, op: k.op, b: ZERO })).concat([{ a: P.c.map(() => ONE), op: '=', b: ONE }]);
    const dirs = corners(P.n, rc);
    const unb = dirs.some((d) => { const g = dot(P.c, d.x); return P.sense === 'max' ? g.n > 0n : g.n < 0n; });
    const ties = vs.filter((v) => cmp(v.z, best.z) === 0);
    return { vs, best, unbounded: unb, ties };
  }
  // the simplex table (max, ≤ with b ≥ 0): each table and the pivot
  function simplex(P) {
    const m = P.cons.length, n = P.n;
    const sgn = P.sense === 'max' ? ONE : neg(ONE);
    const rows = P.cons.map((k, i) => k.a.concat(Array.from({ length: m }, (z, j) => (i === j ? ONE : ZERO)), [k.b]));
    let zr = P.c.map((v) => neg(mul(v, sgn))).concat(Array(m).fill(ZERO), [ZERO]);
    const basis = Array.from({ length: m }, (z, i) => n + i);
    const tabs = [];
    const snap = (piv) => tabs.push({ basis: basis.slice(), rows: rows.map((r) => r.slice()), z: zr.slice(), piv });
    for (let it = 0; it < 30; it++) {
      let e = -1;
      for (let j = 0; j < n + m; j++) if (zr[j].n < 0n && (e < 0 || cmp(zr[j], zr[e]) < 0)) e = j;
      if (e < 0) { snap(null); break; }
      let l = -1, best = null;
      for (let i = 0; i < m; i++) if (rows[i][e].n > 0n) { const r = div(rows[i][n + m], rows[i][e]); if (l < 0 || cmp(r, best) < 0) { l = i; best = r; } }
      if (l < 0) { snap({ e, l: -1 }); return { tabs, unbounded: true }; }
      snap({ e, l });
      const pv = rows[l][e];
      rows[l] = rows[l].map((v) => div(v, pv));
      for (let i = 0; i < m; i++) if (i !== l && !isZ(rows[i][e])) { const f = rows[i][e]; rows[i] = rows[i].map((v, j) => sub(v, mul(f, rows[l][j]))); }
      if (!isZ(zr[e])) { const f = zr[e]; zr = zr.map((v, j) => sub(v, mul(f, rows[l][j]))); }
      basis[l] = e;
    }
    return { tabs, z: mul(zr[n + m], sgn) };
  }
  Object.assign(Q._.mgmt, { lpParse, lpSolve, simplex, corners });
  // the drawing of 2 variables: the lines, the feasible region, the corners and the best one
  function lpDraw(P, sol) {
    const W = 320, Hh = 260, L = 34, B = 24;
    const xs = sol.vs.map((v) => num(v.x[0])), ys = sol.vs.map((v) => num(v.x[1]));
    for (const k of P.cons) { const [a, b] = k.a.map(num), c = num(k.b); if (a > 0 && c / a > 0) xs.push(c / a); if (b > 0 && c / b > 0) ys.push(c / b); }
    let X1 = Math.max(1, ...xs) * 1.2, Y1 = Math.max(1, ...ys) * 1.2;
    if (sol.unbounded) { X1 *= 1.3; Y1 *= 1.3; }
    const X = (x) => L + x / X1 * (W - L - 10), Y = (y) => Hh - B - y / Y1 * (Hh - B - 10);
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart it-lp', role: 'img', 'aria-label': T('Feasible region', '実行可能領域') });
    // the region inside the drawn box
    const box = P.cons.concat([{ a: [ONE, ZERO], op: '<=', b: rDec(String(+X1.toPrecision(6))) }, { a: [ZERO, ONE], op: '<=', b: rDec(String(+Y1.toPrecision(6))) }]);
    const poly = corners(2, box).map((v) => [num(v.x[0]), num(v.x[1])]);
    if (poly.length >= 3) {
      const cx = poly.reduce((s1, p) => s1 + p[0], 0) / poly.length, cy = poly.reduce((s1, p) => s1 + p[1], 0) / poly.length;
      poly.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
      s.append(svg('path', { d: poly.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' ') + 'Z', class: 'it-lp-r' }));
    }
    s.append(svg('line', { x1: L, y1: Hh - B, x2: W - 6, y2: Hh - B, class: 'it-ch-ax' }), svg('line', { x1: L, y1: 6, x2: L, y2: Hh - B, class: 'it-ch-ax' }),
      svg('text', { x: W - 8, y: Hh - 8, 'text-anchor': 'end', class: 'it-ch-t' }, P.names[0]), svg('text', { x: L + 4, y: 14, class: 'it-ch-t' }, P.names[1]),
      svg('text', { x: L - 3, y: Hh - B + 12, 'text-anchor': 'end', class: 'it-ch-t' }, '0'));
    // a line a·x = b inside the box
    const seg = (a, b, c) => {
      const pts = [];
      if (Math.abs(b) > 1e-12) { for (const x of [0, X1]) { const y = (c - a * x) / b; if (y >= -1e-9 && y <= Y1 + 1e-9) pts.push([x, y]); } }
      if (Math.abs(a) > 1e-12) { for (const y of [0, Y1]) { const x = (c - b * y) / a; if (x >= -1e-9 && x <= X1 + 1e-9) pts.push([x, y]); } }
      return pts.length >= 2 ? [pts[0], pts.reduce((p, q) => ((q[0] - pts[0][0]) ** 2 + (q[1] - pts[0][1]) ** 2 > (p[0] - pts[0][0]) ** 2 + (p[1] - pts[0][1]) ** 2 ? q : p))] : null;
    };
    P.cons.forEach((k, i) => {
      const g = seg(num(k.a[0]), num(k.a[1]), num(k.b));
      if (!g) return;
      s.append(svg('line', { x1: X(g[0][0]), y1: Y(g[0][1]), x2: X(g[1][0]), y2: Y(g[1][1]), class: 'it-lp-c' }));
      const t = g[0][1] > g[1][1] ? g[0] : g[1];
      s.append(svg('text', { x: Math.min(W - 12, X(t[0]) + 4), y: Math.max(12, Y(t[1]) + 12), class: 'it-lp-n' }, '(' + (i + 1) + ')'));
    });
    if (sol.best && !sol.unbounded) {
      const z = num(sol.best.z) - num(P.c0), g = seg(num(P.c[0]), num(P.c[1]), z);
      if (g) s.append(svg('line', { x1: X(g[0][0]), y1: Y(g[0][1]), x2: X(g[1][0]), y2: Y(g[1][1]), class: 'it-lp-z' }));
    }
    for (const v of sol.vs) {
      const best = sol.best && !sol.unbounded && cmp(v.z, sol.best.z) === 0;
      s.append(svg('circle', { cx: X(num(v.x[0])), cy: Y(num(v.x[1])), r: best ? 5 : 3.5, class: 'it-lp-v' + (best ? ' best' : '') }));
      s.append(svg('text', { x: X(num(v.x[0])) + 5, y: Y(num(v.x[1])) - 5, class: 'it-lp-t' }, '(' + rs(v.x[0]) + LJ() + rs(v.x[1]) + ')'));
    }
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ games: the value of a zero-sum game by LP (the payoffs shifted to be > 0)
  function gameMixed(M) {
    const m = M.length, n = M[0].length;
    let mn = M[0][0]; for (const r of M) for (const v of r) if (cmp(v, mn) < 0) mn = v;
    const k = sub(ONE, mn), Ap = M.map((r) => r.map((v) => add(v, k)));
    // the row player: min Σx with Aᵀx ≥ 1, x ≥ 0; p = x/Σx, v = 1/Σx − k
    const solveSide = (Mt, cnt, op, sense) => {
      const cons = Mt.map((row) => ({ a: row, op, b: ONE }));
      const P = { n: cnt, sense, c: Array(cnt).fill(ONE), c0: ZERO, cons };
      return lpSolve(P);
    };
    const At = Array.from({ length: n }, (z, j) => Array.from({ length: m }, (y, i) => Ap[i][j]));
    const r1 = solveSide(At, m, '>=', 'min'), r2 = solveSide(Ap, n, '<=', 'max');
    if (!r1.best || !r2.best) return null;
    const s1 = r1.best.z, p = r1.best.x.map((x) => div(x, s1)), q = r2.best.x.map((y) => div(y, r2.best.z));
    return { p, q, v: sub(div(ONE, s1), k) };
  }
  Q._.mgmt.gameMixed = gameMixed;
  const matIn = (t, what) => { const rows = H.lines(t, 8).map((l) => rList(l, what, 8)); if (rows.some((r) => r.length !== rows[0].length)) throw SetErr('Every row needs the same number of entries', '各行の数の個数をそろえてください'); return rows; };

  // ------------------------------------------------------------ decision trees: lines "name [probability]: value", indented
  function treeParse(t) {
    const lines = String(t || '').split(/\r?\n/).filter((l) => l.trim());
    if (lines.length > 60) throw SetErr('Up to {0} lines', '{0} 行までです', 60);
    const root = { kids: [], depth: -1, v: ZERO, name: '' };
    const stack = [root];
    lines.forEach((l, li) => {
      const ind = l.replace(/\t/g, '  ').match(/^ */)[0].length;
      const m = /^\s*(.*?)(?:\s+(\d+(?:[.,]\d+)?\s*%?|\d+\s*\/\s*\d+))?\s*[:：]\s*(\S.*)?$/.exec(l);
      if (!m) throw SetErr('Line {0}: “name: value” (a chance branch: “name 0.6: value”)', '{0} 行目：「名前: 値」（確率の枝は「名前 0.6: 値」）', li + 1);
      const node = { name: m[1].trim(), p: m[2] ? rIn(m[2].replace(/\s/g, ''), T('Probability', '確率'), { min: 0, max: 1 }) : null, v: m[3] ? rIn(m[3].trim(), m[1].trim() || '?') : ZERO, kids: [], depth: ind };
      while (stack[stack.length - 1].depth >= ind) stack.pop();
      stack[stack.length - 1].kids.push(node);
      stack.push(node);
    });
    return root;
  }
  function treeEval(n, steps) {
    if (!n.kids.length) { n.ev = n.v; return n.ev; }
    n.kids.forEach((k) => treeEval(k, steps));
    const chance = n.kids.every((k) => k.p);
    if (!chance && n.kids.some((k) => k.p)) throw SetErr('Under “{0}”: give every branch a probability, or none', '「{0}」の下：すべての枝に確率を付けるか、どれにも付けないでください', n.name || T('the start', '最初'));
    if (chance) {
      const tot = n.kids.reduce((s, k) => add(s, k.p), ZERO);
      if (cmp(tot, ONE) !== 0) throw SetErr('Under “{0}” the probabilities add up to {1}', '「{0}」の下の確率の合計が {1} です', n.name, rs(tot));
      const e = n.kids.reduce((s, k) => add(s, mul(k.p, k.ev)), ZERO);
      n.kind = 'c'; n.ev = add(n.v, e);
      steps.push(TF('{0}: {1} = {2}', '{0}：{1} = {2}', n.name, (isZ(n.v) ? '' : rs(n.v) + ' + ') + n.kids.map((k) => rs(k.p) + '×' + rs(k.ev)).join(' + '), rs(n.ev)));
    } else {
      let b = n.kids[0]; for (const k of n.kids) if (cmp(k.ev, b.ev) > 0) b = k;
      n.kind = 'd'; n.best = b; n.ev = add(n.v, b.ev);
      steps.push(TF('{0}: the best of {1} → {2}', '{0}：{1} の最大 → {2}', n.name || T('Decision', '意思決定'), n.kids.map((k) => k.name + ' ' + rs(k.ev)).join(LJ()), b.name + ' ' + rs(n.ev)));
    }
    return n.ev;
  }
  function treeDraw(root) {
    const rowH = 30, leaves = [];
    let maxD = 0;
    const lay = (n, d) => { n.d = d; maxD = Math.max(maxD, d); if (!n.kids.length) { n.y = leaves.length * rowH + 20; leaves.push(n); } else { n.kids.forEach((k) => lay(k, d + 1)); n.y = (n.kids[0].y + n.kids[n.kids.length - 1].y) / 2; } };
    lay(root, 0);
    const colW = 120, W = (maxD + 1) * colW + 40, Hh = leaves.length * rowH + 30;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-dtree', role: 'img', 'aria-label': T('Decision tree', 'デシジョンツリー') });
    const X = (d) => 16 + d * colW;
    const draw = (n, onBest) => {
      for (const k of n.kids) {
        const hot = onBest && (n.kind !== 'd' || n.best === k);
        s.append(svg('path', { d: `M${X(n.d) + 8} ${n.y} L${X(n.d) + 30} ${k.y} L${X(k.d) - 8} ${k.y}`, class: 'it-dt-e' + (hot ? ' hot' : '') }));
        s.append(svg('text', { x: X(n.d) + 32, y: k.y - 5, class: 'it-dt-l' }, H.clipT(k.name, 14) + (k.p ? ' ' + rs(k.p) : '') + (isZ(k.v) ? '' : ' (' + rs(k.v) + ')')));
        draw(k, hot);
      }
      const x = X(n.d), y = n.y;
      if (n.kids.length && n.kind === 'd') s.append(svg('rect', { x: x - 7, y: y - 7, width: 14, height: 14, class: 'it-dt-d' }));
      else if (n.kids.length) s.append(svg('circle', { cx: x, cy: y, r: 7, class: 'it-dt-c' }));
      else s.append(svg('path', { d: `M${x - 7} ${y} L${x + 3} ${y - 6} L${x + 3} ${y + 6}Z`, class: 'it-dt-f' }));
      if (n.kids.length) s.append(svg('text', { x, y: y + 20, 'text-anchor': 'middle', class: 'it-dt-v' }, rs(n.ev)));
      else s.append(svg('text', { x: x + 8, y: y + 4, class: 'it-dt-v' }, rs(n.ev)));
    };
    draw(root, true);
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ the modes
  const FP_W = { EI: [3, 4, 6], EO: [4, 5, 7], EQ: [3, 4, 6], ILF: [7, 10, 15], EIF: [5, 7, 10] };
  const FP_NAMES = { '外部入力': 'EI', '外部出力': 'EO', '外部照会': 'EQ', '内部論理ファイル': 'ILF', '外部インタフェースファイル': 'EIF', '外部インターフェースファイル': 'EIF' };
  const COCOMO = { org: [2.4, 1.05, 0.38], semi: [3.0, 1.12, 0.35], emb: [3.6, 1.20, 0.32] };
  const MODES = () => [
    { k: 'lp', label: T('Linear programming', '線形計画法'),
      fields: [['obj', T('Objective (max 3x + 2y, or min …)', '目的関数（max 3x + 2y、または min …）'), 'max 3x + 2y', {}], ['cons', T('Constraints, one a line (x, y ≥ 0 taken)', '制約（1 行に 1 つ、x, y ≥ 0 は前提）'), 'x + y <= 4\nx + 3y <= 6\n2x + y <= 7', { multi: true, rows: 4, signs: [['≤', '≤'], ['≥', '≥'], ['=', '=']] }]],
      ex: [[T('Production', '生産計画'), { obj: 'max 3x + 2y', cons: 'x + y <= 4\nx + 3y <= 6\n2x + y <= 7' }], [T('Diet (min)', '最小費用'), { obj: 'min 40x + 60y', cons: '2x + y >= 8\nx + 3y >= 9\nx + y >= 5' }],
        [T('Three products', '3 製品'), { obj: 'max 5a + 4b + 3c', cons: '2a + 3b + c <= 5\n4a + b + 2c <= 11\n3a + 4b + 2c <= 8' }], [T('Unbounded', '有界でない'), { obj: 'max x + y', cons: 'x - y <= 2\n-x + y <= 3' }]],
      hint: T('The best value of a linear objective under linear constraints is at a corner of the feasible region. With 2 variables the region is drawn and every corner is listed; with more, the simplex table (max with ≤ and right sides ≥ 0) is shown step by step. Every answer is checked at all the corners.', '線形の制約のもとで線形の目的関数を最大・最小にする点は、実行可能領域の頂点にあります。変数が 2 つなら領域を図にしてすべての頂点を並べ、3 つ以上ならシンプレックス表（max、≤、右辺 ≥ 0）を 1 手ずつ示します。答えはすべての頂点で確かめます。'),
      input: (v) => v.obj + '; ' + H.oneLine(v.cons),
      compute: async (v) => {
        if (!String(v.obj).trim() || !String(v.cons).trim()) return null;
        const P = lpParse(v.obj, v.cons), sol = lpSolve(P);
        const nm = (x) => P.names.map((n, j) => n + ' = ' + rs(x[j])).join(LJ());
        const blocks = [], steps = [];
        if (sol.infeasible) return { ans: T('No feasible solution', '実行可能解がありません'), note: T('No point keeps every constraint', 'すべての制約を満たす点がありません'), blocks: P.n === 2 ? [] : [] };
        if (P.n === 2) blocks.push(lpDraw(P, sol));
        const rows = sol.vs.map((c) => ({ cells: ['(' + c.x.map(rs).join(LJ()) + ')', rs(c.z), c.tight.map((i) => (i < P.cons.length ? '(' + (i + 1) + ')' : P.names[i - P.cons.length] + ' = 0')).join(' ')], cls: !sol.unbounded && cmp(c.z, sol.best.z) === 0 ? 'it-ok' : '' }));
        blocks.push(table([T('Corner', '頂点'), 'z', T('On the lines', '境界')], rows));
        const simple = P.cons.every((k) => k.op === '<=' && k.b.n >= 0n);
        if (simple && P.n >= 2) {
          const sx = simplex(P), m = P.cons.length, n = P.n;
          const head = [T('Basis', '基底')].concat(P.names, Array.from({ length: m }, (z, i) => 's' + (i + 1)), [T('Right side', '右辺')]);
          const nmc = (j) => (j < n ? P.names[j] : 's' + (j - n + 1));
          sx.tabs.forEach((tb, ti) => {
            const trs = tb.rows.map((r, i) => ({ cells: [nmc(tb.basis[i])].concat(r.map(rs)), cls: tb.piv && tb.piv.l === i ? 'sel' : '' }));
            trs.push({ cells: ['z'].concat(tb.z.map(rs)), cls: 'it-zrow' });
            blocks.push(block(TF('Simplex table {0}', 'シンプレックス表 {0}', ti + 1) + (tb.piv && tb.piv.l >= 0 ? ' — ' + TF('in: {0}, out: {1}', '入る：{0}、出る：{1}', nmc(tb.piv.e), nmc(tb.basis[tb.piv.l])) : ''), table(head, trs, { cls: 'it-simplex' })));
            if (tb.piv && tb.piv.l >= 0) steps.push(TF('Table {0}: the most negative in the z row is {1} ({2}); the smallest ratio of the right side picks row {3}', '表 {0}：z 行でいちばん小さい負の数は {1}（{2}）、右辺の比がいちばん小さいのは {3} の行', ti + 1, rs(tb.z[tb.piv.e]), nmc(tb.piv.e), nmc(tb.basis[tb.piv.l])));
          });
          if (!sx.unbounded) steps.push(TF('No negative number in the z row: best z = {0}', 'z 行に負の数がない：最適値 z = {0}', rs(add(sx.z, P.c0))));
          else { const lt = sx.tabs[sx.tabs.length - 1]; steps.push(TF('The column of {0} has no positive number: z grows without limit', '{0} の列に正の数がない：z は限りなく大きくなる', nmc(lt.piv.e))); }
          if (!sx.unbounded && !sol.unbounded && cmp(add(sx.z, P.c0), sol.best.z) !== 0) steps.push('CHECK FAILED');
        } else if (P.n > 2) steps.push(T('The simplex table is shown for max with ≤ and right sides ≥ 0; here the corners were all checked', 'シンプレックス表は max・≤・右辺 ≥ 0 のときに示します。ここではすべての頂点を調べました'));
        if (sol.unbounded) return { ans: T('Unbounded', '有界でない'), sub: TF('(z grows without limit: {0})', '（z は限りなく{0}）', P.sense === 'max' ? T('large', '大きくなる') : T('small', '小さくなる')), steps, blocks, answer: T('Unbounded', '有界でない') };
        const tie = sol.ties.length > 1 ? TF('The same best value at {0} corners (and on the edge between)', '最適値が {0} つの頂点（とその間の辺）で同じ', sol.ties.length) : '';
        return { ans: (P.sense === 'max' ? 'max' : 'min') + ' z = ' + rs(sol.best.z), sub: '(' + nm(sol.best.x) + ')', note: [TF('Checked at all {0} corners', '{0} 個の頂点すべてで確かめました', sol.vs.length), tie].filter(Boolean).join(' · '), steps, blocks,
          answer: v.obj + ': z = ' + rs(sol.best.z) + ' at ' + nm(sol.best.x) };
      } },
    { k: 'game', label: T('Zero-sum games', 'ゲーム理論'),
      fields: [['m', T('Payoffs to the row player (rows: your moves)', '行のプレイヤーの利得（行：自分の手）'), '3 -1\n-2 4', { multi: true, rows: 3 }]],
      ex: [[T('Mixed 2 × 2', '混合戦略 2 × 2'), { m: '3 -1\n-2 4' }], [T('Saddle point', '鞍点'), { m: '4 2 5\n3 1 2\n6 3 4' }], [T('Rock-paper-scissors', 'じゃんけん'), { m: '0 -1 1\n1 0 -1\n-1 1 0' }], ['3 × 2', { m: '2 5\n6 1\n4 3' }]],
      hint: T('Each player plays safe: the row player takes the best of the row minima (maximin), the column player the smallest of the column maxima (minimax). When they are equal there is a saddle point (a pure strategy). Otherwise the best mixed strategies and the value of the game come from linear programming.', '各プレイヤーは安全策を取ります：行のプレイヤーは各行の最小値の最大（マクシミン）、列のプレイヤーは各列の最大値の最小（ミニマックス）。両者が等しければ鞍点（純粋戦略）。そうでなければ、最適な混合戦略とゲームの値を線形計画法で求めます。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v) => {
        const M = matIn(v.m, T('Payoffs', '利得'));
        if (!M.length || !M[0].length) return null;
        const mins = M.map((r) => r.reduce((a, b) => (cmp(b, a) < 0 ? b : a))), maxs = M[0].map((z, j) => M.reduce((a, r) => (cmp(r[j], a) > 0 ? r[j] : a), M[0][j]));
        let mm = mins[0]; mins.forEach((x) => { if (cmp(x, mm) > 0) mm = x; });
        let Mm = maxs[0]; maxs.forEach((x) => { if (cmp(x, Mm) < 0) Mm = x; });
        const rows = M.map((r, i) => ({ cells: [T('Move', '手') + ' ' + (i + 1)].concat(r.map(rs), [rs(mins[i])]), cls: cmp(mins[i], mm) === 0 ? 'it-ok' : '' }));
        rows.push({ cells: [T('Column max', '列の最大')].concat(maxs.map(rs), ['']), cls: 'it-zrow' });
        const head = [''].concat(M[0].map((z, j) => T('Col', '列') + ' ' + (j + 1)), [T('Row min', '行の最小')]);
        const steps = [TF('Row minima {0}: maximin = {1}', '行の最小値 {0}：マクシミン = {1}', mins.map(rs).join(LJ()), rs(mm)), TF('Column maxima {0}: minimax = {1}', '列の最大値 {0}：ミニマックス = {1}', maxs.map(rs).join(LJ()), rs(Mm))];
        if (cmp(mm, Mm) === 0) {
          const sp = []; M.forEach((r, i) => r.forEach((x, j) => { if (cmp(x, mins[i]) === 0 && cmp(x, maxs[j]) === 0) sp.push('(' + (i + 1) + ', ' + (j + 1) + ')'); }));
          steps.push(TF('maximin = minimax: a saddle point at {0}', 'マクシミン = ミニマックス：鞍点 {0}', sp.join(' ')));
          return { ans: TF('Value of the game = {0}', 'ゲームの値 = {0}', rs(mm)), sub: TF('(saddle point {0}: pure strategies)', '（鞍点 {0}：純粋戦略）', sp.join(' ')), steps, blocks: [table(head, rows)], answer: 'v = ' + rs(mm) + ' (saddle ' + sp.join(' ') + ')' };
        }
        const g = gameMixed(M);
        if (!g) return null;
        if (M.length === 2 && M[0].length === 2) {
          const [[a, b], [c, d]] = M, den = sub(add(a, d), add(b, c));
          steps.push(TF('2 × 2: p = (d − c) ÷ (a + d − b − c) = ({0} − {1}) ÷ {2} = {3}', '2 × 2：p = (d − c) ÷ (a + d − b − c) = ({0} − {1}) ÷ {2} = {3}', rs(d), pn(c), pn(den), rs(div(sub(d, c), den))),
            TF('v = (ad − bc) ÷ (a + d − b − c) = {0}', 'v = (ad − bc) ÷ (a + d − b − c) = {0}', rs(div(sub(mul(a, d), mul(b, c)), den))));
        }
        return { ans: TF('Value of the game = {0}', 'ゲームの値 = {0}', rs(g.v)), sub: TF('(rows {0}; columns {1})', '（行 {0}、列 {1}）', g.p.map(rs).join(' : '), g.q.map(rs).join(' : ')),
          note: T('No saddle point: mixed strategies (each move with these probabilities)', '鞍点なし：混合戦略（各手をこの確率で選ぶ）'), steps, blocks: [table(head, rows)], answer: 'v = ' + rs(g.v) + '; p = (' + g.p.map(rs).join(', ') + '), q = (' + g.q.map(rs).join(', ') + ')' };
      } },
    { k: 'decide', label: T('Decisions under uncertainty', '不確実性下の意思決定'),
      fields: [['m', T('Payoffs (rows: choices, columns: states)', '利得（行：案、列：状態）'), '50 30 -10\n35 25 15\n20 20 20', { multi: true, rows: 3 }], ['names', T('Names of the choices', '案の名前'), T('Big Small None', '大 小 なし'), {}],
        ['p', T('Probabilities of the states (optional)', '状態の確率（なくてもよい）'), '0.3 0.5 0.2', {}], ['a', T('Hurwicz α (optimism)', 'ハーヴィッツの α（楽観度）'), '0.6', {}]],
      ex: [[T('Store size', '店の大きさ'), { m: '50 30 -10\n35 25 15\n20 20 20', names: T('Big Small None', '大 小 なし'), p: '0.3 0.5 0.2', a: '0.6' }], [T('Without probabilities', '確率なし'), { m: '80 20 -40\n40 30 0\n10 10 10', names: 'A B C', p: '', a: '0.5' }]],
      hint: T('Maximax: the best of the best cases. Maximin: the best of the worst cases. Laplace: the states equally likely. Hurwicz: α × best + (1 − α) × worst. Minimax regret: the regret is what is lost against the best choice for each state; take the smallest of the largest regrets. With probabilities: the expected value.', 'マクシマックス：最良の場合の最大。マクシミン：最悪の場合の最大。ラプラス：状態を同じ確率とみなす。ハーヴィッツ：α × 最良 + (1 − α) × 最悪。ミニマックスリグレット：状態ごとの最良の案との差（機会損失）の最大値を最小にする。確率があれば期待値。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v) => {
        const M = matIn(v.m, T('Payoffs', '利得'));
        if (!M.length) return null;
        const n = M[0].length, names = String(v.names || '').trim().split(/\s+/).filter(Boolean), nm = (i) => names[i] || String.fromCharCode(65 + i);
        const al = opt(v.a) ? rIn(v.a, 'α', { min: 0, max: 1 }) : R(1n, 2n);
        const colMax = Array.from({ length: n }, (z, j) => M.reduce((a, r) => (cmp(r[j], a) > 0 ? r[j] : a), M[0][j]));
        const reg = M.map((r) => r.map((x, j) => sub(colMax[j], x)));
        const maxOf = (r) => r.reduce((a, b) => (cmp(b, a) > 0 ? b : a)), minOf = (r) => r.reduce((a, b) => (cmp(b, a) < 0 ? b : a));
        const crit = [[T('Maximax', 'マクシマックス'), M.map(maxOf), 1], [T('Maximin', 'マクシミン'), M.map(minOf), 1], [T('Laplace', 'ラプラス'), M.map((r) => div(r.reduce(add, ZERO), R(BigInt(n)))), 1],
          ['Hurwicz α = ' + rs(al), M.map((r) => add(mul(al, maxOf(r)), mul(sub(ONE, al), minOf(r)))), 1], [T('Minimax regret', 'ミニマックスリグレット'), reg.map(maxOf), -1]];
        if (opt(v.p)) {
          const p = rList(v.p, T('Probabilities', '確率'), 8);
          if (p.length !== n) throw SetErr('{0} probabilities are needed', '確率は {0} 個です', n);
          if (cmp(p.reduce(add, ZERO), ONE) !== 0) throw SetErr('The probabilities must add up to 1', '確率の合計を 1 にしてください');
          crit.push([T('Expected value', '期待値'), M.map((r) => r.reduce((s, x, j) => add(s, mul(x, p[j])), ZERO)), 1]);
        }
        const pickI = (vals, dir) => { let b = 0; vals.forEach((x, i) => { if (cmp(x, vals[b]) * dir > 0) b = i; }); return vals.map((x, i) => cmp(x, vals[b]) === 0 ? i : -1).filter((i) => i >= 0); };
        const res = crit.map(([lab, vals, dir]) => ({ lab, vals, best: pickI(vals, dir) }));
        const head = [T('Choice', '案')].concat(res.map((r) => r.lab));
        const rows = M.map((r, i) => res.length ? [nm(i)].concat(res.map((c) => ({ text: rs(c.vals[i]), class: c.best.includes(i) ? 'it-best' : '' }))) : []);
        const ev = res.find((r) => r.lab === T('Expected value', '期待値'));
        const main = ev || res[1];
        return { ans: main.lab + ': ' + main.best.map(nm).join(', '), sub: '(' + rs(main.vals[main.best[0]]) + ')', note: res.map((r) => r.lab + ' → ' + r.best.map(nm).join(', ')).join(' · '),
          steps: [TF('Regret table (best of each state minus the payoff): {0}', '機会損失の表（状態ごとの最大 − 利得）：{0}', reg.map((r, i) => nm(i) + ' ' + r.map(rs).join(' ')).join(' / '))],
          blocks: [table(head, rows)], answer: res.map((r) => r.lab + ' → ' + r.best.map(nm).join(', ')).join('; ') };
      } },
    { k: 'tree', label: T('Decision tree', 'デシジョンツリー'),
      fields: [['t', T('Branches: “name: value”, chance “name 0.6: value”; indent the branches below', '枝：「名前: 値」、確率の枝は「名前 0.6: 値」、下の枝は字下げ'), T('New plant: -500\n  Boom 0.6: 1200\n  Slump 0.4: 300\nExtend: -200\n  Boom 0.6: 700\n  Slump 0.4: 400\nNothing: 0', '新工場: -500\n  好況 0.6: 1200\n  不況 0.4: 300\n増設: -200\n  好況 0.6: 700\n  不況 0.4: 400\n何もしない: 0'), { multi: true, rows: 7 }]],
      ex: [[T('Plant', '工場'), { t: T('New plant: -500\n  Boom 0.6: 1200\n  Slump 0.4: 300\nExtend: -200\n  Boom 0.6: 700\n  Slump 0.4: 400\nNothing: 0', '新工場: -500\n  好況 0.6: 1200\n  不況 0.4: 300\n増設: -200\n  好況 0.6: 700\n  不況 0.4: 400\n何もしない: 0') }],
        [T('Two steps', '2 段階'), { t: T('Test: -50\n  Good 0.7:\n    Launch: -300\n      Hit 0.6: 900\n      Flop 0.4: 100\n    Stop: 0\n  Bad 0.3: 0\nLaunch now: -300\n  Hit 0.4: 900\n  Flop 0.6: 100', '試作: -50\n  良い 0.7:\n    発売: -300\n      ヒット 0.6: 900\n      不発 0.4: 100\n    中止: 0\n  悪い 0.3: 0\nすぐ発売: -300\n  ヒット 0.4: 900\n  不発 0.6: 100') }]],
      hint: T('Worked back from the ends: a chance node (circle) is the expected value Σ p × value, a decision node (square) takes its best branch. A value on a branch (a cost as −500) is added on the way.', '末端から戻って計算します：確率の節点（○）は期待値 Σ p × 値、意思決定の節点（□）は最もよい枝を選びます。枝の値（費用は −500 のように）は途中で足します。'),
      input: (v) => H.oneLine(v.t),
      compute: async (v) => {
        const root = treeParse(v.t);
        if (!root.kids.length) return null;
        root.name = T('Decision', '意思決定');
        const steps = [];
        treeEval(root, steps);
        const choice = root.kind === 'd' ? root.best.name : '';
        return { ans: (choice ? choice + ': ' : '') + rs(root.ev), sub: T('(expected value)', '（期待値）'), steps, stepsTitle: T('From the ends back', '末端から順に'), blocks: [treeDraw(root)], answer: (choice ? choice + ' ' : '') + rs(root.ev) };
      } },
    { k: 'eoq', label: T('Order quantity, order point', '経済的発注量・発注点'),
      fields: [['D', T('Demand a year', '年間の需要量'), '12000', {}], ['S', T('Cost of an order', '1 回の発注費'), '5000', {}], ['H', T('Holding cost a unit a year', '1 個あたりの年間保管費'), '120', {}],
        ['days', T('Days a year (working)', '年間の日数（稼働日）'), '240', {}], ['L', T('Lead time (days)', '調達期間（日）'), '5', {}], ['sd', T('Standard deviation of a day’s demand (optional)', '1 日の需要の標準偏差（なくてもよい）'), '8', {}], ['svc', T('Service level', 'サービス率'), '95 %', {}]],
      ex: [[T('Parts', '部品'), { D: '12000', S: '5000', H: '120', days: '240', L: '5', sd: '8', svc: '95 %' }], [T('No safety stock', '安全在庫なし'), { D: '3600', S: '2000', H: '40', days: '360', L: '10', sd: '', svc: '' }]],
      hint: T('EOQ = √(2DS ÷ H): the order size where the yearly ordering cost DS/Q equals the holding cost HQ/2, and their total is least. Order point = demand a day × lead time + safety stock; safety stock = k × σ × √(lead time), k from the service level (95 %: 1.645).', '経済的発注量 EOQ = √(2DS ÷ H)：年間の発注費 DS/Q と保管費 HQ/2 が等しく、合計がいちばん小さくなる発注量。発注点 = 1 日の需要 × 調達期間 + 安全在庫、安全在庫 = k × σ × √調達期間（k はサービス率から、95 % なら 1.645）。'),
      input: (v) => 'D ' + v.D + ', S ' + v.S + ', H ' + v.H,
      compute: async (v, ctx) => {
        if (![v.D, v.S, v.H].every(opt)) return null;
        const D = rIn(v.D, 'D', { pos: true }), Sc = rIn(v.S, 'S', { pos: true }), Hc = rIn(v.H, 'H', { pos: true });
        const q2 = div(mul(R(2n), mul(D, Sc)), Hc), qE = await eng('sqrt(' + q2.n + '/' + q2.d + ')');
        if (ctx.stale() || !qE) return null;
        const Qv = Number(qE.v), cost = num(D) * num(Sc) / Qv + num(Hc) * Qv / 2;
        const steps = [TF('EOQ = √(2 × {0} × {1} ÷ {2}) = √{3} = {4}', 'EOQ = √(2 × {0} × {1} ÷ {2}) = √{3} = {4}', rs(D), rs(Sc), rs(Hc), rs(q2), show(qE.v, qE.approx)), TF('Orders a year D ÷ Q = {0}; yearly cost DS/Q + HQ/2 = {1}', '年間の発注回数 D ÷ Q = {0}、年間費用 DS/Q + HQ/2 = {1}', S(num(D) / Qv), S(cost))];
        let note = '';
        if (opt(v.days) && opt(v.L)) {
          const days = rIn(v.days, T('Days', '日数'), { pos: true }), L = rIn(v.L, T('Lead time', '調達期間'), { min: 0 }), d = div(D, days);
          let ss = 0, ssT = '';
          if (opt(v.sd) && opt(v.svc)) { const sd = num(rIn(v.sd, 'σ', { min: 0 })), sv = num(rIn(v.svc, T('Service level', 'サービス率'), { min: 0.5, max: 0.999999 })), k = invPhi(sv); ss = k * sd * Math.sqrt(num(L)); ssT = TF('Safety stock = {0} × {1} × √{2} = {3} (k for {4})', '安全在庫 = {0} × {1} × √{2} = {3}（{4} の k）', S(k, 4), S(sd), rs(L), S(ss, 4), pc(sv)); steps.push(ssT); }
          const op = num(d) * num(L) + ss;
          steps.push(TF('Order point = {0} × {1} + {2} = {3}', '発注点 = {0} × {1} + {2} = {3}', rs(d), rs(L), S(ss, 4), S(op, 6)));
          note = TF('Order point {0} (a day {1})', '発注点 {0}（1 日 {1}）', S(op, 6), rs(d));
        }
        const pts = [], pa = [], pb = [];
        for (let k = 1; k <= 60; k++) { const q = Qv * 3 * k / 60; pts.push([q, num(D) * num(Sc) / q + num(Hc) * q / 2]); pa.push([q, num(D) * num(Sc) / q]); pb.push([q, num(Hc) * q / 2]); }
        return { ans: 'EOQ = ' + show(qE.v, qE.approx), sub: TF('(yearly cost {0})', '（年間費用 {0}）', S(cost)), note, steps,
          blocks: [chart([{ pts, c: 2, label: T('total', '合計') }, { pts: pa, c: 4, label: T('ordering', '発注費') }, { pts: pb, c: 6, label: T('holding', '保管費') }, { pts: [[Qv, cost]], marks: true, noline: true, c: 6 }], { y0: 0, y1: cost * 2.5, x0: 0, xl: 'Q', aria: T('Costs against the order size', '発注量と費用') })],
          answer: 'EOQ ' + eqv(show(qE.v, qE.approx)) + (note ? '; ' + note : '') };
      } },
    { k: 'abc', label: T('ABC analysis', 'ABC 分析'),
      fields: [['x', T('Items: name and value a line', '品目：名前と値（1 行に 1 つ）'), 'P01 4200\nP02 2600\nP03 1500\nP04 700\nP05 450\nP06 300\nP07 150\nP08 100', { multi: true, rows: 6 }], ['cut', T('Limits of A and B (%)', 'A と B の境（%）'), '70 90', {}]],
      ex: [[T('Eight items', '8 品目'), { x: 'P01 4200\nP02 2600\nP03 1500\nP04 700\nP05 450\nP06 300\nP07 150\nP08 100', cut: '70 90' }], [T('Limits 80/95', '境 80/95'), { x: 'Bolts 520\nNuts 80\nWashers 45\nScrews 300\nRivets 30\nPins 25', cut: '80 95' }]],
      hint: T('Sorted by value from the largest, with the cumulative share: A up to the first limit (the few that matter most), B up to the second, C the rest. The Pareto chart shows the bars and the cumulative line.', '値の大きい順に並べて累積比率を求め、最初の境までを A（重要な少数）、次の境までを B、残りを C とします。パレート図に棒と累積の線を描きます。'),
      input: (v) => H.oneLine(v.x).slice(0, 80),
      compute: async (v) => {
        const L = H.lines(v.x, 10000).map((l, i) => { const m = /^(.*?)[\s,;\t]+([-+]?[\d.,]+)\s*$/.exec(l); if (!m) throw SetErr('Line {0}: a name and a value', '{0} 行目：名前と値を書いてください', i + 1); return { name: m[1].trim(), v: rIn(m[2], m[1].trim(), { min: 0 }) }; });
        if (!L.length) return null;
        const cut = rList(v.cut || '70 90', T('Limits', '境'), 2).map((x) => num(x) / 100);
        if (cut.length !== 2 || !(cut[0] > 0 && cut[0] < cut[1] && cut[1] <= 1)) throw SetErr('Limits: two percentages, the first smaller (70 90)', '境は % を 2 つ、最初を小さく（70 90）');
        const s = L.slice().sort((a, b) => cmp(b.v, a.v)), tot = s.reduce((t, x) => add(t, x.v), ZERO);
        if (isZ(tot)) throw SetErr('The values add up to 0', '値の合計が 0 です');
        let cum = ZERO; const cnt = { A: [0, ZERO], B: [0, ZERO], C: [0, ZERO] };
        // (by the cumulative share of the item itself; the first item is A in any case)
        const rows = s.map((x, i) => { cum = add(cum, x.v); const sh = num(cum) / num(tot); const cl = i === 0 || sh <= cut[0] + 1e-12 ? 'A' : sh <= cut[1] + 1e-12 ? 'B' : 'C'; cnt[cl][0]++; cnt[cl][1] = add(cnt[cl][1], x.v); return [String(i + 1), x.name, rs(x.v), pcR(div(x.v, tot)), pcR(div(cum, tot)), cl]; });
        const bars = s.slice(0, 40).map((x, i) => [i + 0.5, num(x.v) / num(tot) * 100, Math.max(2, 260 / Math.min(40, s.length) - 2), rows[i][5] === 'A' ? 'a' : rows[i][5] === 'B' ? 'b' : 'c']);
        const line = [[0, 0]].concat(rows.slice(0, 40).map((r, i) => [i + 1, num(s.slice(0, i + 1).reduce((t, x) => add(t, x.v), ZERO)) / num(tot) * 100]));
        const sum = ['A', 'B', 'C'].map((c) => c + ': ' + cnt[c][0] + ' (' + pcR(div(cnt[c][1], tot)) + ')').join(' · ');
        return { ans: sum, sub: TF('(total {0})', '（合計 {0}）', rs(tot)), note: TF('A: the items whose cumulative share is up to {0}, B: up to {1}, C: the rest', 'A：累積構成比が {0} までの品目、B：{1} まで、C：残り', pc(cut[0], 3), pc(cut[1], 3)) + (s.length > 40 ? ' · ' + TF('The first {0} drawn', '最初の {0} 件を描いています', 40) : ''),
          blocks: [chart([{ pts: line, c: 6, marks: s.length <= 20 }], { x0: 0, x1: Math.min(40, s.length), y0: 0, y1: 100, yl: '%', bars, aria: T('Pareto chart', 'パレート図') }), table(['#', T('Item', '品目'), T('Value', '値'), T('Share', '構成比'), T('Cumulative', '累積'), T('Class', '区分')], rows.slice(0, 200))].concat(s.length > 200 ? [el('div', { class: 'it-note', text: TF('The first {0} of {1} rows shown (all in the table copy)', '{1} 行のうち最初の {0} 行を表示（表としてコピーにはすべて）', 200, s.length) })] : []),
          answer: 'ABC: ' + sum, table: { head: ['#', T('Item', '品目'), T('Value', '値'), T('Share', '構成比'), T('Cumulative', '累積'), T('Class', '区分')], rows, title: 'ABC' } };
      } },
    { k: 'three', label: T('Three-point estimate', '三点見積り'),
      fields: [['x', T('Tasks: name, optimistic, most likely, pessimistic', '作業：名前、楽観値、最頻値、悲観値'), 'Design 4 6 10\nBuild 8 12 22\nTest 3 5 9', { multi: true, rows: 4 }], ['due', T('Due (to find the probability, optional)', '期限（確率を求める、なくてもよい）'), '26', {}]],
      ex: [[T('Three tasks', '3 作業'), { x: 'Design 4 6 10\nBuild 8 12 22\nTest 3 5 9', due: '26' }], [T('One task', '1 作業'), { x: 'Migration 2 4 12', due: '6' }]],
      hint: T('The expected time (PERT) te = (O + 4M + P) ÷ 6 and the standard deviation σ = (P − O) ÷ 6. Along a path the times add and the variances add: σ = √Σσ². The probability to finish by the due time: normal distribution of (due − Σte) ÷ σ. For the critical path of a network: the PERT tool.', '期待値（PERT）te = (O + 4M + P) ÷ 6、標準偏差 σ = (P − O) ÷ 6。経路に沿って時間を足し、分散も足します：σ = √Σσ²。期限までに終わる確率は (期限 − Σte) ÷ σ の正規分布から。ネットワークのクリティカルパスは PERT の道具へ。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const L = H.lines(v.x, 200).map((l, i) => { const t = l.split(/\s+/); const nums = []; while (t.length && nums.length < 3 && /^[\d.,]+$/.test(t[t.length - 1])) nums.unshift(t.pop()); if (nums.length !== 3) throw SetErr('Line {0}: a name and three times (O M P)', '{0} 行目：名前と 3 つの時間（O M P）', i + 1); const [o, m, p] = nums.map((x) => rIn(x, T('Time', '時間'), { min: 0 })); if (cmp(o, m) > 0 || cmp(m, p) > 0) throw SetErr('Line {0}: O ≤ M ≤ P', '{0} 行目：O ≤ M ≤ P にしてください', i + 1); return { name: t.join(' ') || '#' + (i + 1), o, m, p }; });
        if (!L.length) return null;
        let te = ZERO, va = ZERO;
        const rows = L.map((x) => { const e = div(add(add(x.o, mul(R(4n), x.m)), x.p), R(6n)), sd = div(sub(x.p, x.o), R(6n)); te = add(te, e); va = add(va, mul(sd, sd)); return [x.name, rs(x.o), rs(x.m), rs(x.p), rs(e), rs(sd)]; });
        const sdT = Math.sqrt(num(va));
        const steps = L.map((x) => TF('{0}: ({1} + 4 × {2} + {3}) ÷ 6 = {4}', '{0}：({1} + 4 × {2} + {3}) ÷ 6 = {4}', x.name, rs(x.o), rs(x.m), rs(x.p), rs(div(add(add(x.o, mul(R(4n), x.m)), x.p), R(6n)))));
        steps.push(TF('Total {0}; σ = √({1}) = {2}', '合計 {0}、σ = √({1}) = {2}', rs(te), rs(va), S(sdT)));
        let note = '';
        if (opt(v.due)) { const due = num(rIn(v.due, T('Due', '期限'))); const z = sdT > 0 ? (due - num(te)) / sdT : (due >= num(te) ? Infinity : -Infinity); note = TF('By {0}: z = {1}, probability {2}', '{0} までに終わる確率：z = {1}、{2}', S(due), S(z, 4), pc(Phi(z), 4)); steps.push(note); }
        rows.push([T('Total', '合計'), '', '', '', rs(te), S(sdT)]);
        return { ans: 'te = ' + rs(te) + (rDecStr(te) === null ? ' ≈ ' + S(num(te), 6).replace(/^≈ /, '') : ''), sub: '(σ = ' + S(sdT) + ')', note, steps, blocks: [table([T('Task', '作業'), 'O', 'M', 'P', 'te', 'σ'], rows)], answer: 'te = ' + rs(te) + ', σ = ' + S(sdT) + (note ? '; ' + note : '') };
      } },
    { k: 'evm', label: 'EVM',
      fields: [['bac', T('Budget at completion BAC', '完成時総予算 BAC'), '1000', {}], ['pv', T('Planned value PV', '計画価値 PV'), '400', {}], ['ev', T('Earned value EV', '出来高 EV'), '350', {}], ['ac', T('Actual cost AC', '実コスト AC'), '420', {}]],
      ex: [[T('Late and over', '遅れ・超過'), { bac: '1000', pv: '400', ev: '350', ac: '420' }], [T('Ahead and under', '先行・節約'), { bac: '2000', pv: '800', ev: '900', ac: '750' }]],
      hint: T('SV = EV − PV (negative: behind schedule), CV = EV − AC (negative: over budget); SPI = EV ÷ PV, CPI = EV ÷ AC (below 1: worse). Forecast at completion EAC = BAC ÷ CPI (the same efficiency to the end); ETC = EAC − AC; VAC = BAC − EAC; TCPI = (BAC − EV) ÷ (BAC − AC) (the efficiency needed from now).', 'SV = EV − PV（負なら遅れ）、CV = EV − AC（負なら超過）、SPI = EV ÷ PV、CPI = EV ÷ AC（1 未満なら悪い）。完成時総コスト見積り EAC = BAC ÷ CPI（同じ効率が続く場合）、ETC = EAC − AC、VAC = BAC − EAC、TCPI = (BAC − EV) ÷ (BAC − AC)（これから要る効率）。'),
      input: (v) => 'BAC ' + v.bac + ', PV ' + v.pv + ', EV ' + v.ev + ', AC ' + v.ac,
      compute: async (v) => {
        if (![v.bac, v.pv, v.ev, v.ac].every(opt)) return null;
        const bac = rIn(v.bac, 'BAC', { pos: true }), pv = rIn(v.pv, 'PV', { pos: true }), ev = rIn(v.ev, 'EV', { min: 0 }), ac = rIn(v.ac, 'AC', { pos: true });
        const sv = sub(ev, pv), cv = sub(ev, ac), spi = div(ev, pv), cpi = div(ev, ac);
        if (isZ(ev)) throw SetErr('EV is 0: nothing done yet', 'EV が 0 です（まだ出来高がありません）');
        const eac = div(bac, cpi), etc = sub(eac, ac), vac = sub(bac, eac), tcpi = cmp(bac, ac) !== 0 ? div(sub(bac, ev), sub(bac, ac)) : null;
        const sch = sv.n < 0n ? T('behind schedule', 'スケジュール遅れ') : sv.n > 0n ? T('ahead of schedule', 'スケジュールより先行') : T('on schedule', 'スケジュールどおり'), bud = cv.n < 0n ? T('over budget', 'コスト超過') : cv.n > 0n ? T('under budget', 'コスト節約') : T('on budget', '予算どおり');
        const rows = [['SV = EV − PV', rs(sv)], ['CV = EV − AC', rs(cv)], ['SPI = EV ÷ PV', rsD(spi)], ['CPI = EV ÷ AC', rsD(cpi)], ['EAC = BAC ÷ CPI', rsD(eac)], ['ETC = EAC − AC', rsD(etc)], ['VAC = BAC − EAC', rsD(vac)], ['TCPI', tcpi ? rsD(tcpi) : '—'], ['EAC = AC + (BAC − EV)', rs(add(ac, sub(bac, ev)))]];
        return { ans: sch + ', ' + bud, sub: '(SPI = ' + rsD(spi) + ', CPI = ' + rsD(cpi) + ')', note: TF('Forecast at completion EAC = {0} (VAC = {1})', '完成時の見積り EAC = {0}（VAC = {1}）', rsD(eac), rsD(vac)),
          steps: [TF('SV = {0} − {1} = {2}; CV = {0} − {3} = {4}', 'SV = {0} − {1} = {2}、CV = {0} − {3} = {4}', rs(ev), rs(pv), rs(sv), rs(ac), rs(cv)), TF('SPI = {0} ÷ {1} = {2}; CPI = {0} ÷ {3} = {4}', 'SPI = {0} ÷ {1} = {2}、CPI = {0} ÷ {3} = {4}', rs(ev), rs(pv), rsD(spi), rs(ac), rsD(cpi)), TF('EAC = {0} ÷ {1} = {2}', 'EAC = {0} ÷ {1} = {2}', rs(bac), rsD(cpi), rsD(eac))],
          blocks: [chart([], { bars: [[0.5, num(pv), 40, 'b'], [1.5, num(ev), 40, 'a'], [2.5, num(ac), 40, 'c']], x0: 0, x1: 3, y0: 0, y1: Math.max(num(pv), num(ev), num(ac)) * 1.15, xl: 'PV · EV · AC', aria: 'PV, EV, AC' }), table([T('Measure', '指標'), T('Value', '値')], rows)],
          answer: 'SPI ' + rsD(spi) + ', CPI ' + rsD(cpi) + ', EAC ' + rsD(eac) };
      } },
    { k: 'fp', label: T('Function points', 'ファンクションポイント'),
      fields: [['x', T('Counts a line: type, low, average, high (EI EO EQ ILF EIF)', '1 行に種類と 低・中・高 の個数（EI EO EQ ILF EIF）'), 'EI 3 2 1\nEO 2 3 0\nEQ 4 1 0\nILF 2 1 0\nEIF 1 0 0', { multi: true, rows: 5 }],
        ['tdi', T('Total degree of influence (0–70, or the 14 values; optional)', '影響度の合計（0〜70、または 14 個の値、なくてもよい）'), '42', {}], ['prod', T('FP a person-month (optional)', '1 人月あたりの FP（なくてもよい）'), '10', {}]],
      ex: [[T('Small system', '小さなシステム'), { x: 'EI 3 2 1\nEO 2 3 0\nEQ 4 1 0\nILF 2 1 0\nEIF 1 0 0', tdi: '42', prod: '10' }], [T('Japanese names', '日本語の名前'), { x: '外部入力 5 0 0\n外部出力 3 0 0\n内部論理ファイル 2 0 0', tdi: '3 3 2 4 1 0 5 3 2 3 4 1 2 4', prod: '' }]],
      hint: T('Unadjusted FP = Σ count × weight (IFPUG: EI 3/4/6, EO 4/5/7, EQ 3/4/6, ILF 7/10/15, EIF 5/7/10 for low/average/high). The value adjustment factor VAF = 0.65 + 0.01 × the total degree of influence of the 14 characteristics (each 0–5); FP = UFP × VAF.', '未調整 FP = Σ 個数 × 重み（IFPUG：低・中・高で EI 3/4/6、EO 4/5/7、EQ 3/4/6、ILF 7/10/15、EIF 5/7/10）。調整係数 VAF = 0.65 + 0.01 × 14 の一般システム特性の影響度の合計（各 0〜5）、FP = UFP × VAF。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        let ufp = 0; const rows = [], terms = [];
        for (const [i, l] of H.lines(v.x, 20).entries()) {
          const t = l.split(/\s+/); let ty = t[0].toUpperCase(); if (FP_NAMES[t[0]]) ty = FP_NAMES[t[0]];
          if (!FP_W[ty]) throw SetErr('Line {0}: the type is EI, EO, EQ, ILF or EIF', '{0} 行目：種類は EI・EO・EQ・ILF・EIF です', i + 1);
          const c = t.slice(1).map((x) => Number(numIn(x, ty, { int: true, min: 0, max: 100000 })));
          if (!c.length || c.length > 3) throw SetErr('Line {0}: one to three counts (low, average, high)', '{0} 行目：個数は 1〜3 個（低・中・高）', i + 1);
          while (c.length < 3) c.push(0);
          const sub_ = c.reduce((s, x, j) => s + x * FP_W[ty][j], 0); ufp += sub_;
          rows.push([ty].concat(c.map((x, j) => x + ' × ' + FP_W[ty][j]), [String(sub_)]));
          terms.push(ty + ' ' + sub_);
        }
        if (!rows.length) return null;
        const steps = [TF('UFP = {0} = {1}', 'UFP = {0} = {1}', terms.join(' + '), ufp)];
        let fp = R(BigInt(ufp)), note = '';
        if (opt(v.tdi)) {
          const parts = rList(v.tdi, T('Degree of influence', '影響度'), 14);
          if (parts.length !== 1 && parts.length !== 14) throw SetErr('The total (0–70) or the 14 values', '合計（0〜70）か 14 個の値です');
          if (parts.length === 14 && parts.some((x) => num(x) < 0 || num(x) > 5 || x.d !== 1n)) throw SetErr('Each characteristic from 0 to 5', '各特性は 0〜5 です');
          const tdi = parts.reduce(add, ZERO);
          if (num(tdi) < 0 || num(tdi) > 70) throw SetErr('The total degree of influence is 0 to 70', '影響度の合計は 0〜70 です');
          const vaf = add(R(65n, 100n), div(tdi, R(100n)));
          fp = mul(fp, vaf);
          steps.push(TF('VAF = 0.65 + 0.01 × {0} = {1}; FP = {2} × {1} = {3}', 'VAF = 0.65 + 0.01 × {0} = {1}、FP = {2} × {1} = {3}', rs(tdi), rs(vaf), ufp, rs(fp)));
        }
        if (opt(v.prod)) { const pr = rIn(v.prod, T('Productivity', '生産性'), { pos: true }); note = TF('Effort {0} ÷ {1} = {2} person-months', '工数 {0} ÷ {1} = {2} 人月', rs(fp), rs(pr), rsD(div(fp, pr))); steps.push(note); }
        return { ans: 'FP = ' + rs(fp), sub: '(UFP = ' + ufp + ')', note, steps, blocks: [table([T('Type', '種類'), T('Low', '低'), T('Average', '中'), T('High', '高'), T('Subtotal', '小計')], rows)], answer: 'FP = ' + rs(fp) + ' (UFP ' + ufp + ')' };
      } },
    { k: 'cocomo', label: 'COCOMO',
      fields: [['kloc', T('Size (KLOC, thousands of lines)', '規模（KLOC、千行）'), '32', {}], ['mode', T('Kind of project', 'プロジェクトの種類'), 'org', { pick: [['org', T('Organic', '組織型')], ['semi', T('Semi-detached', '半組込み型')], ['emb', T('Embedded', '組込み型')]] }], ['eaf', T('Effort multiplier EAF (1 = basic)', '工数乗数 EAF（1 = 基本）'), '1', {}]],
      ex: [['32 KLOC', { kloc: '32', mode: 'org', eaf: '1' }], [T('Embedded', '組込み型'), { kloc: '50', mode: 'emb', eaf: '1.15' }]],
      hint: T('Basic COCOMO: effort E = a × KLOC^b person-months (× EAF), time T = 2.5 × E^d months, people = E ÷ T. Organic a = 2.4, b = 1.05, d = 0.38; semi-detached 3.0, 1.12, 0.35; embedded 3.6, 1.20, 0.32. A rough estimate from the size.', '基本 COCOMO：工数 E = a × KLOC^b 人月（× EAF）、期間 T = 2.5 × E^d か月、要員 = E ÷ T。組織型 a = 2.4、b = 1.05、d = 0.38、半組込み型 3.0・1.12・0.35、組込み型 3.6・1.20・0.32。規模からの大まかな見積りです。'),
      input: (v) => v.kloc + ' KLOC, ' + v.mode,
      compute: async (v, ctx) => {
        if (!opt(v.kloc)) return null;
        const k = num(rIn(v.kloc, 'KLOC', { pos: true, max: 1e5 })), eaf = opt(v.eaf) ? num(rIn(v.eaf, 'EAF', { pos: true })) : 1;
        const rows = [];
        let mine = null;
        for (const key of ['org', 'semi', 'emb']) {
          const [a, b, d] = COCOMO[key];
          const E = await eng(a + '*' + k + '^' + b + '*' + eaf), Tm = E ? await eng('2.5*(' + E.v + ')^' + d) : null;
          if (ctx.stale() || !E || !Tm) return null;
          const r = { key, a, b, d, E: Number(E.v), T: Number(Tm.v), Ev: E, Tv: Tm };
          if (key === v.mode) mine = r;
          rows.push({ cells: [{ org: T('Organic', '組織型'), semi: T('Semi-detached', '半組込み型'), emb: T('Embedded', '組込み型') }[key], S(r.E, 5), S(r.T, 4), S(r.E / r.T, 3)], cls: key === v.mode ? 'it-ok' : '' });
        }
        const r = mine;
        return { ans: TF('Effort {0} person-months', '工数 {0} 人月', S(r.E, 5)), sub: TF('(time {0} months, {1} people)', '（期間 {0} か月、{1} 人）', S(r.T, 4), S(r.E / r.T, 3)), note: TF('Productivity {0} lines a person-month', '生産性 {0} 行/人月', S(k * 1000 / r.E, 4)),
          steps: [TF('E = {0} × {1}^{2}{3} = {4}', 'E = {0} × {1}^{2}{3} = {4}', r.a, S(k), r.b, eaf !== 1 ? ' × ' + S(eaf) : '', show(r.Ev.v, true)), TF('T = 2.5 × {0}^{1} = {2}', 'T = 2.5 × {0}^{1} = {2}', S(r.E, 6), r.d, show(r.Tv.v, true))],
          blocks: [table([T('Kind', '種類'), T('Person-months', '人月'), T('Months', 'か月'), T('People', '人')], rows)], answer: 'COCOMO ' + S(k) + ' KLOC: E ≈ ' + S(r.E, 5) + ' PM, T ≈ ' + S(r.T, 4) + ' months' };
      } },
    { k: 'bep', label: T('Break-even point', '損益分岐点'),
      fields: [['by', T('Given as', '与え方'), 'total', { pick: [['total', T('Totals', '総額')], ['unit', T('A unit', '1 個あたり')]] }], ['s', T('Sales (or the price of a unit)', '売上高（または 1 個の価格）'), '5000', {}], ['v', T('Variable costs (or of a unit)', '変動費（または 1 個の変動費）'), '3000', {}],
        ['f', T('Fixed costs', '固定費'), '1500', {}], ['q', T('Units sold (for a unit)', '販売数（1 個あたりのとき）'), '', {}], ['tp', T('Target profit (optional)', '目標利益（なくてもよい）'), '800', {}]],
      ex: [[T('Totals', '総額'), { by: 'total', s: '5000', v: '3000', f: '1500', q: '', tp: '800' }], [T('A unit', '1 個あたり'), { by: 'unit', s: '1200', v: '700', f: '400000', q: '1000', tp: '' }], [T('Below break-even', '損益分岐点未満'), { by: 'total', s: '3000', v: '2100', f: '1200', q: '', tp: '' }]],
      hint: T('Contribution margin = sales − variable costs; its ratio = CM ÷ sales. Break-even sales = fixed costs ÷ CM ratio (= F ÷ (1 − V/S)); in units F ÷ (price − variable cost a unit). Margin of safety = (sales − break-even) ÷ sales. Sales for a target profit = (F + profit) ÷ CM ratio.', '限界利益 = 売上高 − 変動費、限界利益率 = 限界利益 ÷ 売上高。損益分岐点売上高 = 固定費 ÷ 限界利益率（= F ÷ (1 − V/S)）、数量では F ÷ (価格 − 1 個の変動費)。安全余裕率 = (売上高 − 損益分岐点) ÷ 売上高。目標利益の売上高 = (F + 利益) ÷ 限界利益率。'),
      input: (v) => (v.by === 'unit' ? 'p ' + v.s + ', v ' + v.v + ', F ' + v.f + ', q ' + v.q : 'S ' + v.s + ', V ' + v.v + ', F ' + v.f),
      compute: async (v) => {
        if (![v.s, v.v, v.f].every(opt)) return null;
        const unit = v.by === 'unit';
        const s0 = rIn(v.s, unit ? T('Price', '価格') : T('Sales', '売上高'), { pos: true }), v0 = rIn(v.v, T('Variable costs', '変動費'), { min: 0 }), F = rIn(v.f, T('Fixed costs', '固定費'), { min: 0 });
        if (cmp(v0, s0) >= 0) throw SetErr('Variable costs must be less than sales: no break-even', '変動費が売上高以上です（損益分岐点はありません）');
        const ratio = div(sub(s0, v0), s0), bepS = div(F, ratio);
        const steps = [TF('CM ratio = ({0} − {1}) ÷ {0} = {2}', '限界利益率 = ({0} − {1}) ÷ {0} = {2}', rs(s0), rs(v0), rsD(ratio)), TF('Break-even sales = {0} ÷ {1} = {2}', '損益分岐点売上高 = {0} ÷ {1} = {2}', rs(F), rsD(ratio), rsD(bepS))];
        const notes = [];
        let S0 = s0, V0 = v0, bepQ = null;
        if (unit) {
          bepQ = div(F, sub(s0, v0));
          steps.push(TF('Units = {0} ÷ ({1} − {2}) = {3}', '数量 = {0} ÷ ({1} − {2}) = {3}', rs(F), rs(s0), rs(v0), rsD(bepQ)));
          if (opt(v.q)) { const q = rIn(v.q, T('Units', '数量'), { min: 0 }); S0 = mul(s0, q); V0 = mul(v0, q); } else S0 = null;
        }
        if (S0) {
          const cm = sub(S0, V0), prof = sub(cm, F), mos = div(sub(S0, bepS), S0);
          steps.push(TF('Contribution margin = {0} − {1} = {2}; profit = {2} − {3} = {4}', '限界利益 = {0} − {1} = {2}、営業利益 = {2} − {3} = {4}', rs(S0), rs(V0), rs(cm), rs(F), rs(prof)), TF('Margin of safety = ({0} − {1}) ÷ {0} = {2}', '安全余裕率 = ({0} − {1}) ÷ {0} = {2}', rs(S0), rsD(bepS), pc(num(mos), 5)));
          notes.push(TF('Profit {0}, margin of safety {1}', '営業利益 {0}、安全余裕率 {1}', rs(prof), pc(num(mos), 5)));
        }
        if (opt(v.tp)) { const tp = rIn(v.tp, T('Target profit', '目標利益')); const need = div(add(F, tp), ratio); notes.push(TF('Sales for a profit of {0}: {1}', '利益 {0} に要る売上高：{1}', rs(tp), rsD(need))); steps.push(TF('({0} + {1}) ÷ {2} = {3}', '({0} + {1}) ÷ {2} = {3}', rs(F), rs(tp), rsD(ratio), rsD(need))); }
        const xmax = Math.max(num(bepS) * 1.8, S0 ? num(S0) * 1.2 : 0), vr = num(v0) / num(s0);
        const blocks = [chart([{ pts: [[0, 0], [xmax, xmax]], c: 2, label: T('sales', '売上高') }, { pts: [[0, num(F)], [xmax, num(F) + vr * xmax]], c: 6, label: T('total cost', '総費用') }, { pts: [[0, num(F)], [xmax, num(F)]], c: 5 }, { pts: [[num(bepS), num(bepS)]], marks: true, noline: true, c: 4 }], { x0: 0, y0: 0, xl: T('sales', '売上高'), aria: T('Break-even chart', '損益分岐図') })];
        return { ans: T('Break-even sales', '損益分岐点売上高') + ' = ' + rsD(bepS), sub: bepQ ? TF('({0} units)', '（{0} 個）', rsD(bepQ)) : '(' + T('CM ratio', '限界利益率') + ' ' + pc(num(ratio), 5) + ')', note: notes.join(' · '), steps, blocks,
          answer: T('Break-even sales', '損益分岐点売上高') + ' ' + eqv(rsD(bepS)) + (bepQ ? ' (' + rsD(bepQ) + ')' : '') };
      } },
    { k: 'dep', label: T('Depreciation', '減価償却'),
      fields: [['c', T('Cost', '取得価額'), '1000000', {}], ['n', T('Useful life (years)', '耐用年数（年）'), '5', { mode: 'numeric' }], ['sal', T('Salvage value', '残存価額'), '0', {}],
        ['m', T('Method', '方法'), 'sl', { pick: [['sl', T('Straight-line', '定額法')], ['db', T('Declining balance', '定率法')]] }], ['r', T('Rate (declining; empty: 2 ÷ life)', '償却率（定率法、空なら 2 ÷ 耐用年数）'), '', {}]],
      ex: [[T('Straight-line', '定額法'), { c: '1000000', n: '5', sal: '0', m: 'sl', r: '' }], [T('Declining 0.4', '定率法 0.4'), { c: '1000000', n: '5', sal: '0', m: 'db', r: '0.4' }], [T('With salvage', '残存価額あり'), { c: '600000', n: '4', sal: '60000', m: 'sl', r: '' }]],
      hint: T('Straight-line: (cost − salvage) ÷ life each year. Declining balance: the book value at the start of the year × the rate (here 2 ÷ life unless given), the last year down to the salvage value. The Japanese tax rules of the 200 % method (the guaranteed rate, the revised rate, 1 yen kept) are not followed here.', '定額法：毎年 (取得価額 − 残存価額) ÷ 耐用年数。定率法：期首の帳簿価額 × 償却率（指定がなければ 2 ÷ 耐用年数）、最後の年は残存価額まで。日本の税法の 200 % 定率法の決まり（保証率、改定償却率、1 円を残す）はここでは扱いません。'),
      input: (v) => v.c + ', ' + v.n + ' y, ' + v.m,
      compute: async (v) => {
        if (!opt(v.c) || !opt(v.n)) return null;
        const c = rIn(v.c, T('Cost', '取得価額'), { pos: true }), n = Number(numIn(v.n, T('Life', '耐用年数'), { int: true, min: 1, max: 100 })), sal = rIn(v.sal || '0', T('Salvage', '残存価額'), { min: 0 });
        if (cmp(sal, c) > 0) throw SetErr('The salvage value is more than the cost', '残存価額が取得価額より大きいです');
        const rows = []; let bv = c, cum = ZERO; const steps = [];
        const rate = v.m === 'db' ? (opt(v.r) ? rIn(v.r, T('Rate', '償却率'), { pos: true, max: 1 }) : R(2n, BigInt(n))) : null;
        for (let y = 1; y <= n; y++) {
          let dpr = v.m === 'sl' ? div(sub(c, sal), R(BigInt(n))) : mul(bv, rate);
          if (v.m === 'db' && (y === n || cmp(sub(bv, dpr), sal) < 0)) dpr = sub(bv, sal);
          const start = bv; bv = sub(bv, dpr); cum = add(cum, dpr);
          rows.push([String(y), rsD(start), rsD(dpr), rsD(cum), rsD(bv)]);
          if (y <= 2) steps.push(v.m === 'sl' ? TF('Year {0}: ({1} − {2}) ÷ {3} = {4}', '{0} 年目：({1} − {2}) ÷ {3} = {4}', y, rs(c), rs(sal), n, rsD(dpr)) : TF('Year {0}: {1} × {2} = {3}', '{0} 年目：{1} × {2} = {3}', y, rsD(start), rs(rate), rsD(dpr)));
          if (bv.n === sal.n && bv.d === sal.d && y < n && v.m === 'db') { for (let z = y + 1; z <= n; z++) rows.push([String(z), rsD(bv), '0', rsD(cum), rsD(bv)]); break; }
        }
        return { ans: TF('Year 1: {0}', '1 年目：{0}', rows[0][2]), sub: v.m === 'db' ? TF('(rate {0})', '（償却率 {0}）', rs(rate)) : TF('(each year, {0} years)', '（毎年、{0} 年）', n), steps,
          blocks: [table([T('Year', '年'), T('Book value at the start', '期首帳簿価額'), T('Depreciation', '償却額'), T('Total', '累計'), T('Book value at the end', '期末帳簿価額')], rows)],
          answer: (v.m === 'sl' ? T('Straight-line', '定額法') : T('Declining balance', '定率法')) + ': ' + rows.map((r) => r[2]).join(LJ()), table: { head: [T('Year', '年'), T('Start', '期首'), T('Depreciation', '償却額'), T('Total', '累計'), T('End', '期末')], rows, title: T('Depreciation', '減価償却') } };
      } },
    { k: 'npv', label: 'NPV, IRR',
      fields: [['cf', T('Cash flows from year 0 (the investment negative)', '0 年目からのキャッシュフロー（投資は負）'), '-1000 300 400 500 200', {}], ['r', T('Discount rate', '割引率'), '8 %', {}]],
      ex: [[T('Project', '投資案'), { cf: '-1000 300 400 500 200', r: '8 %' }], [T('Even flows', '毎年同じ'), { cf: '-5000 1500 1500 1500 1500', r: '5 %' }], [T('Two sign changes', '符号が 2 回変わる'), { cf: '-100 230 -132', r: '10 %' }]],
      hint: T('NPV = Σ CFₜ ÷ (1 + r)ᵗ: invest when it is positive. IRR: the rate that makes NPV = 0 (found by bisection, checked by the engine’s newtonsolve). Payback period: the time until the cumulative cash flow reaches 0 (within the year in proportion); the discounted one uses the present values.', 'NPV（正味現在価値）= Σ CFₜ ÷ (1 + r)ᵗ：正なら投資する価値があります。IRR（内部収益率）：NPV = 0 になる割引率（二分法で求め、エンジンの newtonsolve で確かめます）。回収期間：累積キャッシュフローが 0 になるまでの期間（年の途中は比例）、割引回収期間は現在価値で。'),
      input: (v) => v.cf + ' @ ' + v.r,
      compute: async (v, ctx) => {
        const cf = rList(v.cf, T('Cash flows', 'キャッシュフロー'), 60);
        if (cf.length < 2) return null;
        const r = opt(v.r) ? rIn(String(v.r).trim().replace(/%?$/, '%'), T('Rate', '割引率'), { min: -0.99 }) : ZERO;
        const f = add(ONE, r);
        let npv = ZERO, cum = ZERO, cumP = ZERO, pay = null, payD = null; const rows = [];
        cf.forEach((x, t) => {
          let dfac = ONE; for (let k = 0; k < t; k++) dfac = div(dfac, f);
          const pvx = mul(x, dfac), c0 = cum, cp0 = cumP;
          cum = add(cum, x); cumP = add(cumP, pvx); npv = add(npv, pvx);
          if (pay === null && t > 0 && c0.n < 0n && cum.n >= 0n) pay = t - 1 + num(neg(c0)) / num(x);
          if (payD === null && t > 0 && cp0.n < 0n && cumP.n >= 0n) payD = t - 1 + num(neg(cp0)) / num(pvx);
          rows.push([String(t), rs(x), rsD(dfac), rsD(pvx), rs(cum), rsD(cumP)]);
        });
        // IRR: sign changes of NPV(x) on a grid, each refined by bisection
        const F = (x) => cf.reduce((s, c, t) => s + num(c) / (1 + x) ** t, 0);
        const grid = [];
        for (let i = 0; i < 200; i++) grid.push(-0.95 + i * 0.005);
        for (let i = 0; i <= 600; i++) grid.push(0.05 + i * 0.02);
        const roots = [];
        for (let i = 1; i < grid.length; i++) {
          const a0 = grid[i - 1], b0 = grid[i], fa = F(a0), fb = F(b0);
          if (!Number.isFinite(fa) || !Number.isFinite(fb) || fa === 0 || fa * fb > 0) continue;
          let a = a0, b = b0;
          for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (F(a) * F(m) <= 0) b = m; else a = m; }
          roots.push((a + b) / 2);
        }
        let chk = null;
        if (roots.length === 1) chk = await eng('newtonsolve(' + cf.map((c, t) => '(' + rDecStr(c) + ')/(1+x)^' + t).join('+') + ';' + roots[0] + ')');
        const npvE = await eng(cf.map((c, t) => '(' + rDecStr(c) + ')/(1+' + rDecStr(r) + ')^' + t).join('+'));
        if (ctx.stale()) return null;
        const irrT = roots.length ? roots.map((x) => pc(x, 6)).join(LJ()) : T('none', 'なし');
        const notes = [TF('IRR {0}', 'IRR {0}', irrT) + (roots.length > 1 ? ' (' + T('more than one: the cash flows change sign more than once', '複数：キャッシュフローの符号が 2 回以上変わる') + ')' : '') + (chk ? ' · ' + TF('the engine: {0}', 'エンジン：{0}', pc(Number(chk.v), 8)) : ''),
          pay !== null ? TF('Payback {0} years (discounted {1})', '回収期間 {0} 年（割引 {1}）', S(pay, 4), payD !== null ? S(payD, 4) : T('never', 'なし')) : T('Not paid back', '回収できない')];
        const top = Math.max(0.3, (roots.length ? Math.max(...roots) : 0.1) * 2), pts = [];
        for (let k = 0; k <= 60; k++) { const x = top * k / 60; pts.push([x * 100, F(x)]); }
        return { ans: 'NPV = ' + (npvE ? show(npvE.v, npvE.approx) : rsD(npv)), sub: '(r = ' + pc(num(r), 5) + '; ' + (npv.n > 0n ? T('positive: worth it', '正：投資する価値あり') : npv.n < 0n ? T('negative', '負') : '0') + ')', note: notes.join(' · '),
          steps: [TF('NPV = {0} = {1}', 'NPV = {0} = {1}', cf.slice(0, 6).map((c, t) => (t ? (c.n < 0n ? ' − ' : ' + ') + rs(c.n < 0n ? neg(c) : c) + '/' + rs(f) + (t > 1 ? '^' + t : '') : rs(c))).join('') + (cf.length > 6 ? ' + …' : ''), rsD(npv))],
          blocks: [chart([{ pts, c: 2 }].concat(roots.filter((x) => x <= top).map((x) => ({ pts: [[x * 100, 0]], marks: true, noline: true, c: 6 }))), { xl: T('rate %', '割引率 %'), yl: 'NPV', aria: T('NPV against the rate', '割引率と NPV') }),
            table([T('Year', '年'), 'CF', T('Discount factor', '現価係数'), T('Present value', '現在価値'), T('Cumulative', '累積'), T('Cumulative PV', '累積現在価値')], rows)],
          answer: 'NPV ' + eqv(npvE ? show(npvE.v, npvE.approx) : rsD(npv)) + ' @ ' + pc(num(r), 5) + ', IRR ' + irrT };
      } },
    { k: 'fin', label: T('Financial ratios', '財務指標'),
      fields: [['sales', T('Sales', '売上高'), '50000', {}], ['op', T('Operating profit', '営業利益'), '4000', {}], ['net', T('Net income', '当期純利益'), '2400', {}], ['assets', T('Total assets', '総資産'), '40000', {}],
        ['eq', T('Equity', '自己資本'), '16000', {}], ['ca', T('Current assets', '流動資産'), '18000', {}], ['cl', T('Current liabilities', '流動負債'), '12000', {}], ['fa', T('Fixed assets', '固定資産'), '22000', {}]],
      ex: [[T('A company', 'ある会社'), { sales: '50000', op: '4000', net: '2400', assets: '40000', eq: '16000', ca: '18000', cl: '12000', fa: '22000' }], [T('Thin equity', '自己資本が薄い'), { sales: '30000', op: '900', net: '300', assets: '25000', eq: '3000', ca: '8000', cl: '10000', fa: '17000' }]],
      hint: T('Profitability: operating margin = operating profit ÷ sales, ROA = net income ÷ total assets, ROE = net income ÷ equity. Safety: equity ratio = equity ÷ total assets, current ratio = current assets ÷ current liabilities, fixed ratio = fixed assets ÷ equity. Efficiency: asset turnover = sales ÷ total assets. ROE = margin × turnover × assets ÷ equity.', '収益性：売上高営業利益率 = 営業利益 ÷ 売上高、ROA = 当期純利益 ÷ 総資産、ROE = 当期純利益 ÷ 自己資本。安全性：自己資本比率 = 自己資本 ÷ 総資産、流動比率 = 流動資産 ÷ 流動負債、固定比率 = 固定資産 ÷ 自己資本。効率性：総資産回転率 = 売上高 ÷ 総資産。ROE = 売上高純利益率 × 総資産回転率 × 総資産 ÷ 自己資本。'),
      input: (v) => 'S ' + v.sales + ', NI ' + v.net + ', TA ' + v.assets + ', E ' + v.eq,
      compute: async (v) => {
        const g = (k, nm, o) => (opt(v[k]) ? rIn(v[k], nm, o) : null);
        const sales = g('sales', T('Sales', '売上高'), { pos: true }), op = g('op', T('Operating profit', '営業利益')), net = g('net', T('Net income', '当期純利益')), ta = g('assets', T('Total assets', '総資産'), { pos: true }), eq = g('eq', T('Equity', '自己資本')), ca = g('ca', T('Current assets', '流動資産'), { min: 0 }), cl = g('cl', T('Current liabilities', '流動負債'), { pos: true }), fa = g('fa', T('Fixed assets', '固定資産'), { min: 0 });
        const rows = [], q = (a, b) => (a && b && !isZ(b) ? num(a) / num(b) : null);
        const add_ = (lab, f, x, isPc, good) => { if (x !== null) rows.push([lab, f, isPc ? pc(x, 5) : S(x, 5) + ' ' + T('times', '回'), good ? good(x) : '']); };
        add_(T('Operating margin', '売上高営業利益率'), T('operating profit ÷ sales', '営業利益 ÷ 売上高'), q(op, sales), true);
        add_(T('Net margin', '売上高純利益率'), T('net income ÷ sales', '当期純利益 ÷ 売上高'), q(net, sales), true);
        add_('ROA', T('net income ÷ total assets', '当期純利益 ÷ 総資産'), q(net, ta), true);
        add_('ROE', T('net income ÷ equity', '当期純利益 ÷ 自己資本'), q(net, eq), true);
        add_(T('Equity ratio', '自己資本比率'), T('equity ÷ total assets', '自己資本 ÷ 総資産'), q(eq, ta), true);
        add_(T('Current ratio', '流動比率'), T('current assets ÷ current liabilities', '流動資産 ÷ 流動負債'), q(ca, cl), true, (x) => (x >= 2 ? '◎' : x >= 1 ? '○' : '△'));
        add_(T('Fixed ratio', '固定比率'), T('fixed assets ÷ equity', '固定資産 ÷ 自己資本'), q(fa, eq), true, (x) => (x <= 1 ? '○' : '△'));
        add_(T('Asset turnover', '総資産回転率'), T('sales ÷ total assets', '売上高 ÷ 総資産'), q(sales, ta), false);
        if (!rows.length) return null;
        const roe = q(net, eq);
        const steps = roe !== null && q(net, sales) !== null ? [TF('ROE = {0} × {1} × {2} = {3}', 'ROE = {0} × {1} × {2} = {3}', pc(q(net, sales), 4), S(q(sales, ta), 4), S(q(ta, eq), 4), pc(roe, 5))] : [];
        return { ans: roe !== null ? 'ROE = ' + pc(roe, 5) : rows[0][0] + ' = ' + rows[0][2], sub: q(eq, ta) !== null ? '(' + T('equity ratio', '自己資本比率') + ' ' + pc(q(eq, ta), 5) + ')' : '', steps,
          note: T('Marks: current ratio ◎ 200 % or more, ○ 100 % or more; fixed ratio ○ 100 % or less (common rules of thumb)', '目安：流動比率 ◎ 200 % 以上・○ 100 % 以上、固定比率 ○ 100 % 以下（よく使われる目安）'),
          blocks: [table([T('Ratio', '指標'), T('Formula', '式'), T('Value', '値'), ''], rows)], answer: rows.map((r) => r[0] + ' ' + r[2]).join(LJ()), table: { head: [T('Ratio', '指標'), T('Formula', '式'), T('Value', '値')], rows: rows.map((r) => r.slice(0, 3)), title: T('Financial ratios', '財務指標') } };
      } }
  ];
  Q.add('mgmt', (arg) => H.modeTool('mgmt', T('OR, projects and accounting', 'OR・プロジェクト・会計'), MODES(), arg));
})();
