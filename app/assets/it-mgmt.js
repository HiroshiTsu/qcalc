'use strict';
/* QCalc 2.0.0 (group 3, item 20) — OR, projects and accounting: linear programming (2 variables drawn, more with the simplex table; checked
 * at every corner), two-person games, decisions under uncertainty, decision trees, EOQ and the order point, ABC analysis, three-point
 * estimates, EVM, function points, COCOMO, break-even, depreciation, NPV / IRR / payback and financial ratios. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, eng, show, showN, numIn, countIn } = H;
  Q._.mgmt = Q._.mgmt || {};
  const S = (x, d) => showN(x, d || 6);

  // ------------------------------------------------------------ exact fractions (BigInt)
  const { R, ONE, ZERO, add, sub, mul, div, neg, cmp, isZ, num, rDec, rDecStr, rIn } = H.FR;
  // shown: a decimal when it ends (in up to 10 places), a fraction a/b when short, else ≈
  const rs = (r) => { const s = rDecStr(r); if (s !== null) return show(s, false); if (r.d < 1000n && (r.n < 0n ? -r.n : r.n) < 100000n) return (r.n < 0n ? '−' : '') + (r.n < 0n ? -r.n : r.n) + '/' + r.d; return showN(num(r), 10); };
  // a share as per cent, exact when it ends
  const pcR = (r) => { const t = rDecStr(mul(r, R(100n))); return t !== null && t.replace(/^-?\d*\.?/, '').length <= 6 ? show(t, false) + A.PCT : pc(num(r), 4); };
  // numbers in a list: "; " between them when the decimal sign is a comma
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const pn = (r) => (r.n < 0n ? '(' + rs(r) + ')' : rs(r));
  const rsD = (r) => { const s = rDecStr(r); return s !== null ? show(s, false) : showN(num(r), 10); };
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const pc = (x, d) => S(x * 100, d || 4) + A.PCT;
  const eqv = (t) => (/^≈/.test(t) ? t : '= ' + t);
  // a list of numbers on a line (spaces, or commas when the decimal sign is a point), each exact
  const rList = (t, what, max, one) => { const p = (one ? H.oneOrMore : H.numParts)(String(t || '').trim(), A.commaMode() ? /[;\s]+/ : /[,;\s]+/); if (p.length > max) throw SetErr('t.up-to-numbers.706e72', '{0}: up to {1} numbers', '{0}：数は {1} 個までです', what, max); return p.map((x) => rIn(x, what)); };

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
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': o.aria || T('t.chart.66c773', 'Chart', 'グラフ') });
    const lab = (x) => S(x, 3).replace(/^≈ /, '');
    s.append(svg('line', { x1: L, y1: Hh - B, x2: W - 6, y2: Hh - B, class: 'it-ch-ax' }), svg('line', { x1: L, y1: 6, x2: L, y2: Hh - B, class: 'it-ch-ax' }),
      svg('text', { x: L - 3, y: Y(y1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, lab(y1)), svg('text', { x: L - 3, y: Y(y0), 'text-anchor': 'end', class: 'it-ch-t' }, lab(y0)),
      svg('text', { x: L, y: Hh - 6, class: 'it-ch-t' }, lab(x0)), svg('text', { x: W - 8, y: Hh - 6, 'text-anchor': 'end', class: 'it-ch-t' }, lab(x1)));
    if (y0 < 0 && y1 > 0) s.append(svg('line', { x1: L, x2: W - 6, y1: Y(0), y2: Y(0), class: 'it-ch-h' }));
    if (o.xl) s.append(svg('text', { x: (L + W) / 2, y: Hh - 6, 'text-anchor': 'middle', class: 'it-ch-t' }, o.xl));
    if (o.yl) s.append(svg('text', { x: L + 4, y: 14, class: 'it-ch-t' }, o.yl));
    for (const b of o.bars || []) s.append(svg('rect', { x: X(b[0]) - b[2] / 2, y: Y(b[1]), width: b[2], height: Math.max(0, Y(y0 < 0 ? 0 : y0) - Y(b[1])), class: 'it-mg-bar' + (b[3] ? ' ' + b[3] : '') }));
    series.forEach((sr, i) => {
      if (sr.pts.length > 1 && !sr.noline) s.append(svg('path', { d: sr.pts.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' '), class: 'it-ch-l c' + (sr.c !== undefined ? sr.c : i) })); // num-ok: draw
      if (sr.marks) sr.pts.forEach((p) => s.append(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 4, class: 'it-ch-d c' + (sr.c !== undefined ? sr.c : i) })));
      if (sr.label) { const p = sr.pts[sr.pts.length - 1]; s.append(svg('text', { x: Math.min(W - 10, X(p[0])), y: Y(p[1]) - 5, 'text-anchor': 'end', class: 'it-ch-t' }, sr.label)); }
    });
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ linear programming
  // a linear expression ("3x + 2y − 4", "x1 − 0.5 x2", "1/2 x") as coefficients of the names and a constant
  function linParse(src, names) {
    const s = String(src).replace(/[−–]/g, '-').replace(/[×·]/g, '*');
    const co = new Map();
    let c = ZERO, i = 0, any = false;
    const sp = () => { while (i < s.length && /\s/.test(s[i])) i++; };
    while (true) {
      sp();
      if (i >= s.length) break;
      let sign = 1n;
      while (s[i] === '+' || s[i] === '-') { if (s[i] === '-') sign = -sign; i++; sp(); }
      const number = () => {
        const mn = /^(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:\s*\/\s*\d+(?![.,\d]))?/.exec(s.slice(i));
        if (!mn) return null;
        i += mn[0].length;
        const f = /^(\d+)\s*\/\s*(\d+)$/.exec(mn[0]);
        return f ? R(BigInt(f[1]), BigInt(f[2])) : rDec(numIn(mn[0], T('t.coefficient.720b8d', 'Coefficient', '係数')));
      };
      const bad = () => SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」の部分を読み取れません', s.slice(i, i + 8));
      let k = number();
      sp();
      const star = !!k && s[i] === '*';
      if (star) { i++; sp(); }
      const mv = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i));
      if (mv) {
        i += mv[0].length;
        if (!names.includes(mv[0])) { if (names.length >= 6) throw SetErr('t.up-to-variables.75c869', 'Up to {0} variables', '変数は {0} 個までです', 6); names.push(mv[0]); }
        // ((2.2.1, LP-1) x*2 is 2x: the * was a space, and the 2 a number added to x)
        sp();
        if (s[i] === '*') { i++; sp(); const k2 = number(); if (!k2) throw bad(); k = mul(k || ONE, k2); }
        co.set(mv[0], add(co.get(mv[0]) || ZERO, mul(R(sign), k || ONE)));
      } else if (k && !star) c = add(c, mul(R(sign), k));
      else throw bad();
      any = true;
      // (a sign before the next term: 1 000 was 1 + 0, 3x 2y was 3x + 2y)
      sp();
      if (i < s.length && s[i] !== '+' && s[i] !== '-') throw bad();
    }
    if (!any) throw SetErr('t.an-expression-is-missing.81c2ec', 'An expression is missing', '式がありません');
    return { co, c };
  }
  function lpParse(objT, consT) {
    const names = [];
    const om = /^\s*(max(?:imi[sz]e)?|min(?:imi[sz]e)?|最大化?|最小化?)\s*[:：]?\s*(?:[zZ]\s*=)?(.*)$/i.exec(String(objT || ''));
    if (!om) throw SetErr('t.the-objective-max-3x-2y-or.421604', 'The objective: “max 3x + 2y” or “min …”', '目的関数は「max 3x + 2y」か「min …」です');
    const sense = /^(max|最大)/i.test(om[1]) ? 'max' : 'min';
    const obj = linParse(om[2], names);
    const cons = [];
    for (const [li, line] of H.lines(consT, 12).entries()) {
      const m = /^(.*?)(<=|>=|[≤≥≦≧⩽⩾]|=<|=>|<|>|=)(.*)$/.exec(line);
      if (!m) throw SetErr('t.line-a-constraint-with-or.1ef644', 'Line {0}: a constraint with ≤, ≥ or =', '{0} 行目：≤ ≥ = を使った制約を書いてください', li + 1);
      const L = linParse(m[1], names), Rr = linParse(m[3], names);
      const op = /[<≤≦⩽]/.test(m[2]) ? '<=' : /[>≥≧⩾]/.test(m[2]) ? '>=' : '=';
      cons.push({ L, Rr, op, src: line });
    }
    if (!names.length) throw SetErr('t.no-variables.80bece', 'No variables', '変数がありません');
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
        if (++count > 20000) throw SetErr('t.too-many-constraints-for.0c3d9c', 'Too many constraints for this size', 'この大きさでは制約が多すぎます');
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
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart it-lp', role: 'img', 'aria-label': T('t.feasible-region.403bab', 'Feasible region', '実行可能領域') });
    // the region inside the drawn box
    const box = P.cons.concat([{ a: [ONE, ZERO], op: '<=', b: rDec(String(+X1.toPrecision(6))) }, { a: [ZERO, ONE], op: '<=', b: rDec(String(+Y1.toPrecision(6))) }]);
    const poly = corners(2, box).map((v) => [num(v.x[0]), num(v.x[1])]);
    if (poly.length >= 3) {
      const cx = poly.reduce((s1, p) => s1 + p[0], 0) / poly.length, cy = poly.reduce((s1, p) => s1 + p[1], 0) / poly.length;
      poly.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
      s.append(svg('path', { d: poly.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' ') + 'Z', class: 'it-lp-r' })); // num-ok: draw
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
  const matIn = (t, what) => { const rows = H.lines(t, 8).map((l) => rList(l, what, 8)); if (rows.some((r) => r.length !== rows[0].length)) throw SetErr('t.every-row-needs-the-same.823642', 'Every row needs the same number of entries', '各行の数の個数をそろえてください'); return rows; };
  // ------------------------------------------------------------ ((2.0.0, the review of 12-07 16:02, 24) a zero-sum game: the moves dominated, taken away one by one
  function gameDominated(M) {
    let rowsI = M.map((r, i) => i), colsI = M[0].map((z, j) => j);
    const steps = [];
    const weakly = (a, b, ge) => { let strict = false; for (let k = 0; k < a.length; k++) { const c = cmp(a[k], b[k]); if (ge ? c < 0 : c > 0) return false; if (c !== 0) strict = true; } return strict; };
    for (let round = 0; round < 20; round++) {
      let done = false;
      // the row player wants more: row i is dominated by row k when row k is never less and somewhere more
      for (const i of rowsI) { const k = rowsI.find((x) => x !== i && weakly(colsI.map((j) => M[x][j]), colsI.map((j) => M[i][j]), true)); if (k !== undefined) { steps.push(TF('t.row-is-dominated-by-row-in.168b58', 'Row {0} is dominated by row {1} ({2} ≥ {3} in every column left): taken away', '行 {0} は行 {1} に支配される（残った列のどれでも {2} ≥ {3}）：消す', i + 1, k + 1, colsI.map((j) => rs(M[k][j])).join(' '), colsI.map((j) => rs(M[i][j])).join(' '))); rowsI = rowsI.filter((x) => x !== i); done = true; break; } }
      if (done) continue;
      // the column player wants less: column j is dominated by column l when column l is never more and somewhere less
      for (const j of colsI) { const l = colsI.find((x) => x !== j && weakly(rowsI.map((i) => M[i][x]), rowsI.map((i) => M[i][j]), false)); if (l !== undefined) { steps.push(TF('t.column-is-dominated-by.9e1188', 'Column {0} is dominated by column {1} ({2} ≤ {3} in every row left; the column player pays less): taken away', '列 {0} は列 {1} に支配される（残った行のどれでも {2} ≤ {3}。列のプレイヤーの支払いが少ない）：消す', j + 1, l + 1, rowsI.map((i) => rs(M[i][l])).join(' '), rowsI.map((i) => rs(M[i][j])).join(' '))); colsI = colsI.filter((x) => x !== j); done = true; break; } }
      if (!done) break;
    }
    return { steps, rowsI, colsI };
  }
  // ((2.0.0, 24) a game of two players that is not zero-sum: each cell "a, b" (the row player's payoff, the column player's); the best replies
  // marked, the Nash equilibria in pure strategies, dominant strategies, Pareto optimal cells, and for 2 × 2 the mixed equilibrium
  function bimatIn(t) {
    const lines = H.lines(t, 6);
    const rows = lines.map((l, li) => {
      const cells = l.replace(/[()（）]/g, ' ').trim().split(/\s+(?![,;，；])/).map((c) => c.replace(/\s+/g, '')).filter(Boolean);
      if (cells.length > 6) throw SetErr('t.up-to-columns.182408', 'Up to {0} columns', '列は {0} までです', 6);
      return cells.map((c) => {
        const parts = c.includes(';') || c.includes('；') ? c.split(/[;；]/) : c.split(/[,，]/);
        if (parts.length !== 2) throw SetErr('t.line-each-cell-is-two.ba14a6', 'Line {0}: each cell is two payoffs “3,3” (row player, column player)', '{0} 行目：各マスは 2 人の利得「3,3」（行のプレイヤー, 列のプレイヤー）です', li + 1);
        return parts.map((x) => rIn(x, T('t.payoff.67a1ed', 'Payoff', '利得')));
      });
    });
    if (rows.some((r) => r.length !== rows[0].length)) throw SetErr('t.every-row-needs-the-same.823642', 'Every row needs the same number of entries', '各行の数の個数をそろえてください');
    return rows;
  }
  function game2(v) {
    const C = bimatIn(v.m), m = C.length, n = C[0].length;
    const A0 = C.map((r) => r.map((c) => c[0])), B0 = C.map((r) => r.map((c) => c[1]));
    const rn = String(v.rn || '').trim().split(/\s+/).filter(Boolean), cn = String(v.cn || '').trim().split(/\s+/).filter(Boolean);
    const rN = (i) => rn[i] || T('t.row.9bf7a8', 'Row', '行') + ' ' + (i + 1), cN = (j) => cn[j] || T('t.col.3e44ce', 'Col', '列') + ' ' + (j + 1);
    const maxOf = (a) => a.reduce((x, y) => (cmp(y, x) > 0 ? y : x));
    const brR = A0[0].map((z, j) => maxOf(A0.map((r) => r[j]))), brC = B0.map((r) => maxOf(r));
    const isBR = (i, j) => cmp(A0[i][j], brR[j]) === 0, isBC = (i, j) => cmp(B0[i][j], brC[i]) === 0;
    const ne = [];
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (isBR(i, j) && isBC(i, j)) ne.push([i, j]);
    // dominant: strictly better than every other move whatever the other plays (else weakly: never worse)
    const dom = (k, cnt, val, others) => { let strict = true, weak = true; for (let x = 0; x < cnt; x++) { if (x === k) continue; for (const o of others) { const c = cmp(val(k, o), val(x, o)); if (c <= 0) strict = false; if (c < 0) weak = false; } } return strict ? 'strict' : weak ? 'weak' : ''; };
    const domR = A0.map((r, i) => dom(i, m, (a, o) => A0[a][o], A0[0].map((z, j) => j))), domC = B0[0].map((z, j) => dom(j, n, (a, o) => B0[o][a], A0.map((r, i) => i)));
    const pareto = [];
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { let beaten = false; for (let k = 0; k < m && !beaten; k++) for (let l = 0; l < n; l++) { const a = cmp(A0[k][l], A0[i][j]), b = cmp(B0[k][l], B0[i][j]); if (a >= 0 && b >= 0 && (a > 0 || b > 0)) { beaten = true; break; } } if (!beaten) pareto.push([i, j]); }
    const cellT = (i, j) => '(' + rN(i) + ', ' + cN(j) + ')';
    const steps = [];
    A0[0].forEach((z, j) => steps.push(TF('t.if-the-column-player-plays.bde3c7', 'If the column player plays {0}, the row player’s best: {1} ({2})', '列のプレイヤーが {0} なら、行のプレイヤーの最適反応：{1}（{2}）', cN(j), A0.map((r, i) => (isBR(i, j) ? rN(i) : null)).filter(Boolean).join(LJ()), rs(brR[j]))));
    B0.forEach((r, i) => steps.push(TF('t.if-the-row-player-plays-the.968559', 'If the row player plays {0}, the column player’s best: {1} ({2})', '行のプレイヤーが {0} なら、列のプレイヤーの最適反応：{1}（{2}）', rN(i), r.map((x, j) => (isBC(i, j) ? cN(j) : null)).filter(Boolean).join(LJ()), rs(brC[i]))));
    steps.push(ne.length ? TF('t.both-best-replies-at-once.bfc988', 'Both best replies at once (both marked): {0}', '両方が最適反応になるマス（両方に印）：{0}', ne.map(([i, j]) => cellT(i, j)).join(' ')) : T('t.no-cell-where-both-reply.ff8073', 'No cell where both reply best: no Nash equilibrium in pure strategies', '両方が最適反応になるマスはありません：純粋戦略のナッシュ均衡はなし'));
    const dR = domR.map((d, i) => (d ? rN(i) + (d === 'strict' ? '' : T('t.weakly.61a37b', ' (weakly)', '（弱）')) : null)).filter(Boolean), dC = domC.map((d, j) => (d ? cN(j) + (d === 'strict' ? '' : T('t.weakly.61a37b', ' (weakly)', '（弱）')) : null)).filter(Boolean);
    steps.push(TF('t.dominant-strategy-row-player.787608', 'Dominant strategy: row player {0}; column player {1}', '支配戦略：行のプレイヤー {0}、列のプレイヤー {1}', dR.join(LJ()) || T('t.none.71f8e7', 'none', 'なし'), dC.join(LJ()) || T('t.none.71f8e7', 'none', 'なし')));
    steps.push(TF('t.pareto-optimal-no-cell.b9980c', 'Pareto optimal (no cell better for one and not worse for the other): {0}', 'パレート最適（一方がよくなり他方が悪くならないマスがない）：{0}', pareto.map(([i, j]) => cellT(i, j)).join(' ')));
    const notPar = ne.filter(([i, j]) => !pareto.some(([k, l]) => k === i && l === j));
    if (notPar.length) steps.push(TF('t.the-equilibrium-is-not.c4af12', 'The equilibrium {0} is not Pareto optimal: another cell is better for someone and worse for no one', '均衡 {0} はパレート最適ではありません：だれも損をせずに、だれかが得をするマスがあります', notPar.map(([i, j]) => cellT(i, j)).join(' ')));
    // 2 × 2: the mixed equilibrium (each makes the other indifferent)
    let mixed = null;
    if (m === 2 && n === 2) {
      const dp = sub(add(B0[0][0], B0[1][1]), add(B0[1][0], B0[0][1])), dq = sub(add(A0[0][0], A0[1][1]), add(A0[0][1], A0[1][0]));
      if (!isZ(dp) && !isZ(dq)) {
        const p = div(sub(B0[1][1], B0[1][0]), dp), q = div(sub(A0[1][1], A0[0][1]), dq);
        if (cmp(p, ZERO) > 0 && cmp(p, ONE) < 0 && cmp(q, ZERO) > 0 && cmp(q, ONE) < 0) {
          const eA = add(mul(q, A0[0][0]), mul(sub(ONE, q), A0[0][1])), eB = add(mul(p, B0[0][0]), mul(sub(ONE, p), B0[1][0]));
          mixed = { p, q, eA, eB };
          steps.push(TF('t.mixed-2-2-the-row-player.8b0ca1', 'Mixed (2 × 2): the row player plays {0} with p so that the column player gains the same with either move: p = {1}; the column player plays {2} with q = {3}; expected payoffs {4} and {5}', '混合戦略（2 × 2）：行のプレイヤーは列のプレイヤーがどちらの手でも同じ利得になるように {0} を確率 p で：p = {1}。列のプレイヤーは {2} を確率 q = {3}。期待利得は {4} と {5}', rN(0), rs(p), cN(0), rs(q), rs(eA), rs(eB)));
        }
      }
    }
    const cellNode = (i, j) => el('span', { class: 'it-g2' }, el('span', { class: isBR(i, j) ? 'it-g2-br' : '', text: rs(A0[i][j]) }), ', ', el('span', { class: isBC(i, j) ? 'it-g2-br' : '', text: rs(B0[i][j]) }),
      pareto.some(([k, l]) => k === i && l === j) ? el('sup', { class: 'it-g2-p', text: ' P' }) : '');
    const head = [''].concat(B0[0].map((z, j) => cN(j)));
    const tbl = table(head, C.map((r, i) => [rN(i)].concat(r.map((c, j) => cellNode(i, j)))));
    tbl.querySelectorAll('tbody tr').forEach((tr, i) => Array.from(tr.cells).slice(1).forEach((td, j) => { if (ne.some(([k, l]) => k === i && l === j)) td.classList.add('it-best'); }));
    const ans = ne.length ? TF('t.nash-equilibrium.5bbfbe', 'Nash equilibrium: {0}', 'ナッシュ均衡：{0}', ne.map(([i, j]) => cellT(i, j) + ' = ' + rs(A0[i][j]) + ', ' + rs(B0[i][j])).join(' ')) : T('t.no-nash-equilibrium-in-pure.128013', 'No Nash equilibrium in pure strategies', '純粋戦略のナッシュ均衡はありません');
    const sub2 = mixed ? TF('t.mixed-p-q.2b3f4e', '(mixed: p = {0}, q = {1})', '（混合戦略：p = {0}、q = {1}）', rs(mixed.p), rs(mixed.q)) : '';
    return { ans, sub: sub2, note: T('t.underlined-a-best-reply.4a107c', 'Underlined: a best reply. Colored: a Nash equilibrium. P: Pareto optimal.', '下線：最適反応。色つき：ナッシュ均衡。P：パレート最適。'), steps,
      blocks: [tbl], answer: ans + (sub2 ? ' ' + sub2 : ''), table: { head, rows: C.map((r, i) => [rN(i)].concat(r.map((c) => rs(c[0]) + ', ' + rs(c[1])))), title: T('t.two-player-game.044074', 'Two-player game', '2 人ゲーム') } };
  }

  // ------------------------------------------------------------ decision trees: lines "name [probability]: value", indented
  function treeParse(t) {
    const lines = String(t || '').split(/\r?\n/).filter((l) => l.trim());
    if (lines.length > 60) throw SetErr('t.up-to-lines.d752a5', 'Up to {0} lines', '{0} 行までです', 60);
    const root = { kids: [], depth: -1, v: ZERO, name: '' };
    const stack = [root];
    lines.forEach((l, li) => {
      const ind = l.replace(/\t/g, '  ').match(/^ */)[0].length;
      const m = /^\s*(.*?)(?:\s+(\d+(?:[.,]\d+)?\s*%?|\d+\s*\/\s*\d+))?\s*[:：]\s*(\S.*)?$/.exec(l);
      if (!m) throw SetErr('t.line-name-value-a-chance.2d365f', 'Line {0}: “name: value” (a chance branch: “name 0.6: value”)', '{0} 行目：「名前: 値」（確率の枝は「名前 0.6: 値」）', li + 1);
      const node = { name: m[1].trim(), whole: m[2] && /^\d+$/.test(m[2]) ? m[2] : '', p: m[2] && !/^(?:[2-9]|[1-9]\d+)$/.test(m[2]) ? rIn(m[2].replace(/\s/g, ''), T('t.probability.d9fdae', 'Probability', '確率'), { min: 0, max: 1 }) : null, v: m[3] ? rIn(m[3].trim(), m[1].trim() || '?') : ZERO, kids: [], depth: ind };
      while (stack[stack.length - 1].depth >= ind) stack.pop();
      stack[stack.length - 1].kids.push(node);
      stack.push(node);
    });
    // ((2.2.1, TD-1) "Plan 1: 500", "Plan 2: 300": the number is of the name, not a probability, unless another branch beside it has one with a
    // decimal, a % or a fraction (or it is the only branch))
    (function names(n) {
      const chance = n.kids.some((k) => k.p && !k.whole);
      for (const k of n.kids) { if (k.whole && !(chance && k.p) && !(n.kids.length === 1 && k.p)) { k.name = (k.name + ' ' + k.whole).trim(); k.p = null; } names(k); }
    })(root);
    return root;
  }
  function treeEval(n, steps) {
    if (!n.kids.length) { n.ev = n.v; return n.ev; }
    n.kids.forEach((k) => treeEval(k, steps));
    const chance = n.kids.every((k) => k.p);
    if (!chance && n.kids.some((k) => k.p)) throw SetErr('t.under-give-every-branch-a.0dddc4', 'Under “{0}”: give every branch a probability, or none', '「{0}」の下：すべての枝に確率を付けるか、どれにも付けないでください', n.name || T('t.the-start.63ff26', 'the start', '最初'));
    if (chance) {
      const tot = n.kids.reduce((s, k) => add(s, k.p), ZERO);
      if (cmp(tot, ONE) !== 0) throw SetErr('t.under-the-probabilities-add.46d07c', 'Under “{0}” the probabilities add up to {1}', '「{0}」の下の確率の合計が {1} です', n.name, rs(tot));
      const e = n.kids.reduce((s, k) => add(s, mul(k.p, k.ev)), ZERO);
      n.kind = 'c'; n.ev = add(n.v, e);
      steps.push(TF('t.x.d53ffd', '{0}: {1} = {2}', '{0}：{1} = {2}', n.name, (isZ(n.v) ? '' : rs(n.v) + ' + ') + n.kids.map((k) => rs(k.p) + '×' + rs(k.ev)).join(' + '), rs(n.ev)));
    } else {
      let b = n.kids[0]; for (const k of n.kids) if (cmp(k.ev, b.ev) > 0) b = k;
      n.kind = 'd'; n.best = b; n.ev = add(n.v, b.ev);
      steps.push(TF('t.the-best-of.4f2d41', '{0}: the best of {1} → {2}', '{0}：{1} の最大 → {2}', n.name || T('t.decision.7f59a1', 'Decision', '意思決定'), n.kids.map((k) => k.name + ' ' + rs(k.ev)).join(LJ()), b.name + ' ' + rs(n.ev)));
    }
    return n.ev;
  }
  function treeDraw(root) {
    // ((2.6.0, SCREENS 05) each layer as wide as its words: with 120 px for all, "build a new factory (−50,000)" ran through the circle and the value of
    // the root was cut at the edge. A branch: its name on the line, its share and its value under the line)
    // ((REVIEW-2) the name in full, in as many lines as it needs)
    const leaves = [], W1 = (t) => H.txtW(t, 11), wide = [], vals = [], name = (k) => H.wrapT(k.name, 130, W1), nums = (k) => [k.p ? rs(k.p) : '', isZ(k.v) ? '' : '(' + rs(k.v) + ')'].filter(Boolean).join(' ');
    let maxD = 0, most = 1;
    (function walk(n) { for (const k of n.kids) { most = Math.max(most, name(k).length); walk(k); } })(root);
    const rowH = 27 + 13 * most;
    const lay = (n, d) => {
      n.d = d; maxD = Math.max(maxD, d); vals[d] = Math.max(vals[d] || 0, n.kids.length ? W1(rs(n.ev)) * 1.1 : 0);
      if (!n.kids.length) { n.y = leaves.length * rowH + 7 + 13 * most; leaves.push(n); } else { n.kids.forEach((k) => { wide[d] = Math.max(wide[d] || 0, ...name(k).map(W1), W1(nums(k))); lay(k, d + 1); }); n.y = (n.kids[0].y + n.kids[n.kids.length - 1].y) / 2; }
    };
    lay(root, 0);
    const xs = [Math.max(16, vals[0])];
    for (let d = 1; d <= maxD; d++) xs[d] = xs[d - 1] + 26 + wide[d - 1] + Math.max(12, vals[d]);
    const W = Math.ceil(Math.max(...leaves.map((n) => xs[n.d] + 14 + W1(rs(n.ev)) * 1.1))), Hh = leaves.length * rowH + 20;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-dtree', role: 'img', 'aria-label': T('t.decision-tree.14e5c3', 'Decision tree', 'デシジョンツリー') });
    const X = (d) => xs[d];
    const draw = (n, onBest) => {
      for (const k of n.kids) {
        const hot = onBest && (n.kind !== 'd' || n.best === k);
        s.append(svg('path', { d: `M${X(n.d) + 8} ${n.y} L${X(n.d) + 22} ${k.y} L${X(k.d) - 8} ${k.y}`, class: 'it-dt-e' + (hot ? ' hot' : '') }));
        name(k).forEach((t, i, l) => s.append(svg('text', { x: X(n.d) + 24, y: k.y - 5 - 13 * (l.length - 1 - i), class: 'it-dt-l' }, t)));
        if (nums(k)) s.append(svg('text', { x: X(n.d) + 24, y: k.y + 13, class: 'it-dt-l' }, nums(k)));
        draw(k, hot);
      }
      const x = X(n.d), y = n.y;
      if (n.kids.length && n.kind === 'd') s.append(svg('rect', { x: x - 7, y: y - 7, width: 14, height: 14, class: 'it-dt-d' }));
      else if (n.kids.length) s.append(svg('circle', { cx: x, cy: y, r: 7, class: 'it-dt-c' }));
      else s.append(svg('path', { d: `M${x - 7} ${y} L${x + 3} ${y - 6} L${x + 3} ${y + 6}Z`, class: 'it-dt-f' }));
      if (n.kids.length) s.append(svg('text', { x: x + 6, y: y + 19, 'text-anchor': 'end', class: 'it-dt-v' }, rs(n.ev)));
      else s.append(svg('text', { x: x + 8, y: y + 4, class: 'it-dt-v' }, rs(n.ev)));
    };
    draw(root, true);
    return el('div', { class: 'it-tw' }, s);
  }

  // the items of the ABC analysis. ((2.2.1, UI-1) "P01 4 000" is not the item "P01 4" with the value 0)
  const abcItems = (x) => H.lines(x, 10000).map((l, i) => { const m = /^(.*?)[\s,;\t]+([-+]?[\d.,]+)\s*$/.exec(l); if (!m) throw SetErr('t.line-a-name-and-a-value.f245b3', 'Line {0}: a name and a value', '{0} 行目：名前と値を書いてください', i + 1); H.numParts((/\s([-+]?\d{1,3})$/.exec(' ' + m[1]) || ['', ''])[1] + ' ' + m[2], /\s+/); return { name: m[1].trim(), v: rIn(m[2], m[1].trim(), { min: 0 }) }; });
  // ------------------------------------------------------------ the internal rate of return: the sign changes of NPV(x) on a grid, each refined by
  // bisection. ((2.2.1, NV-1) the grid went to 1205 % and began at −95 %: −1, 100 had "none", not 9900 %)
  const npvAt = (cf) => (x) => cf.reduce((s, c, t) => s + num(c) / (1 + x) ** t, 0);
  function irrOf(cf) {
    const F = npvAt(cf), grid = [], roots = [];
    for (let i = 60; i > 0; i--) grid.push(-1 + 0.05 * 0.8 ** i);
    for (let i = 0; i < 200; i++) grid.push(-0.95 + i * 0.005);
    for (let i = 0; i <= 600; i++) grid.push(0.05 + i * 0.02);
    for (let x = 12.5; x < 1e9; x *= 1.05) grid.push(x);
    for (let i = 1; i < grid.length; i++) {
      const a0 = grid[i - 1], b0 = grid[i], fa = F(a0), fb = F(b0);
      if (!Number.isFinite(fa) || !Number.isFinite(fb) || fa === 0 || fa * fb > 0) continue;
      let a = a0, b = b0;
      for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (F(a) * F(m) <= 0) b = m; else a = m; }
      roots.push((a + b) / 2);
    }
    return roots;
  }
  Object.assign(Q._.mgmt, { irrOf, treeParse, treeEval, abcItems, rDec });

  // ------------------------------------------------------------ the diagrams of the review of 12-06 18:11: three-point estimate, EVM,
  // depreciation, function points. The parts of the answer, the table and the diagram with the same data-lk light together (it.js form).
  const DW = 320, txtW = (t, fs) => H.txtW(t, fs);
  // a number on an axis: grouped as in the tables, at most 6 significant digits
  const axN = (x) => { const r = Number(Number(x).toPrecision(6)); return show(String(Math.abs(r) < 1e-9 ? 0 : r), false); };
  // lines of a text no wider than w (at the font size fs): at spaces, else between letters
  function wrapT(t, fs, w) {
    const out = [];
    let cur = '';
    for (const word of String(t).split(/(\s+)/)) {
      if (txtW(cur + word, fs) <= w) { cur += word; continue; }
      if (cur.trim()) out.push(cur.trim());
      cur = '';
      for (const ch of Array.from(word.trim())) { if (txtW(cur + ch, fs) > w && cur) { out.push(cur); cur = ''; } cur += ch; }
    }
    if (cur.trim()) out.push(cur.trim());
    return out.length ? out : [''];
  }
  // a text kept inside the box: x moved so that the text (with its anchor) stays between 4 and DW − 4
  const keepX = (x, t, fs, anchor) => { const w = txtW(t, fs); const l = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x; const d = l < 4 ? 4 - l : l + w > DW - 4 ? DW - 4 - (l + w) : 0; return x + d; };
  const lkG = (k, title, cls) => { const g = svg('g', { 'data-lk': k, tabindex: '0', class: cls || '' }); if (title) g.append(svg('title', {}, title)); return g; };
  const lkRow = (k, cells, cls) => ({ cells, attrs: { 'data-lk': k, tabindex: '0' }, cls: cls || '' });
  // a legend: [class of the swatch, text] in rows that fit the width; returns the height used
  function legend(s, y, items, fs) {
    fs = fs || 10;
    let x = 8, h = 0;
    for (const [cls, t, k, kind] of items) {
      const w = 18 + txtW(t, fs) + 10;
      if (x + w > DW - 4 && x > 8) { x = 8; y += fs + 6; h += fs + 6; }
      const g = k ? lkG(k) : svg('g', {});
      g.append(kind === 'line' ? svg('line', { x1: x, x2: x + 13, y1: y - 3.5, y2: y - 3.5, class: cls }) : svg('rect', { x, y: y - 9, width: 12, height: 10, rx: 2, class: cls }), svg('text', { x: x + 17, y, class: 'it-ch-t' }, t));
      s.append(g);
      x += w;
    }
    return h + fs + 6;
  }
  const Tm = (s) => svg('title', {}, s);

  // three-point estimate: the normal curve of the whole with te, ±1σ, ±2σ and the part up to the due time filled (the due line moved by a
  // finger or the arrow keys, the probability follows; let go: the due time in its field and everything worked out again); each task as
  // a bar from O to P with M and te
  let threeRefocus = false;
  function threeDraw(L, te, sdT, due, ctx) {
    const out = el('div', { class: 'it-mgd-box' });
    const ten = num(te);
    if (sdT > 0) {
      const Hh = 178, PL = 10, PR = DW - 10, top = 34, base = Hh - 40;
      let x0 = ten - 3.5 * sdT, x1 = ten + 3.5 * sdT;
      if (due !== null && isFinite(due)) { x0 = Math.min(x0, Math.max(due - 0.3 * sdT, ten - 6 * sdT)); x1 = Math.max(x1, Math.min(due + 0.3 * sdT, ten + 6 * sdT)); }
      if (x0 < 0 && ten - 3.5 * sdT >= 0) x0 = 0;
      const X = (x) => PL + (x - x0) / (x1 - x0) * (PR - PL), XI = (px) => x0 + (px - PL) / (PR - PL) * (x1 - x0);
      const pk = 1 / (sdT * Math.sqrt(2 * Math.PI)), pdf = (x) => Math.exp(-0.5 * ((x - ten) / sdT) ** 2) / (sdT * Math.sqrt(2 * Math.PI));
      const Y = (p) => base - p / pk * (base - top - 6);
      const st = Math.pow(10, Math.floor(Math.log10(sdT / 5))), dec = Math.max(0, -Math.floor(Math.log10(st)));
      const rnd = (x) => Number((Math.round(x / st) * st).toFixed(dec));
      const s = svg('svg', { viewBox: `0 0 ${DW} ${Hh}`, width: DW, height: Hh, class: 'it-chart it-mgd it-mgd-norm', role: 'group', 'aria-label': T('t.normal-distribution-of-the.7ed1cf', 'Normal distribution of the whole time', '全体の時間の正規分布') });
      const curve = (a, b) => { const pts = []; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; pts.push(X(x).toFixed(1) + ' ' + Y(pdf(x)).toFixed(1)); } return pts; }; // num-ok: draw
      const fill = svg('path', { class: 'it-mgd-fill', d: '' });
      s.append(fill, svg('path', { class: 'it-mgd-curve', d: 'M' + curve(x0, x1).join(' L') }), svg('line', { x1: PL, x2: PR, y1: base, y2: base, class: 'it-ch-ax' }));
      // te and the σ lines, their names under the axis (te with its value)
      for (const k of [-2, -1, 1, 2]) {
        const x = ten + k * sdT; if (x < x0 || x > x1) continue;
        const g = lkG('sd', (k > 0 ? '+' : '−') + Math.abs(k) + 'σ = ' + S(x, 5));
        g.append(svg('line', { x1: X(x), x2: X(x), y1: Y(pdf(x)), y2: base, class: 'it-mgd-sd' }), svg('text', { x: X(x), y: base + 12, 'text-anchor': 'middle', class: 'it-ch-t' }, (k > 0 ? '+' : '−') + Math.abs(k) + 'σ'));
        s.append(g);
      }
      const teL = 'te ' + eqv(rDecStr(te) !== null ? rsD(te) : '≈ ' + axN(ten));
      const gte = lkG('te', 'te = ' + rs(te));
      gte.append(svg('line', { x1: X(ten), x2: X(ten), y1: Y(pk), y2: base, class: 'it-mgd-te' }), svg('text', { x: keepX(X(ten), teL, 10, 'middle'), y: base + 25, 'text-anchor': 'middle', class: 'it-ch-t2 it-mgd-tet' }, teL));
      s.append(gte);
      // ±2σ values at the ends of the axis row
      const l2 = axN(ten - 2 * sdT), r2 = axN(ten + 2 * sdT);
      if (ten - 2 * sdT >= x0) s.append(svg('text', { x: keepX(X(ten - 2 * sdT), l2, 10, 'middle'), y: base + 25, 'text-anchor': 'middle', class: 'it-ch-t' }, l2));
      if (ten + 2 * sdT <= x1) s.append(svg('text', { x: keepX(X(ten + 2 * sdT), r2, 10, 'middle'), y: base + 25, 'text-anchor': 'middle', class: 'it-ch-t' }, r2));
      // the due line with its handle and the probability
      const dl = svg('line', { y1: 24, y2: base, class: 'it-mgd-due' }), hd = svg('circle', { cy: 24, r: 8, class: 'it-mgd-hd' });
      const pt = svg('text', { y: 14, class: 'it-ch-t2' }), hint = svg('text', { x: DW / 2, y: 14, 'text-anchor': 'middle', class: 'it-ch-t' }, T('t.drag-to-set-the-due-time.017574', 'Drag to set the deadline', '指で動かして期限を決める'));
      const hg = svg('g', { class: 'it-mgd-hg', tabindex: '0', role: 'slider', 'aria-label': T('t.due.145caf', 'Deadline', '期限'), 'aria-valuemin': String(rnd(x0)), 'aria-valuemax': String(rnd(x1)) }, dl, hd);
      s.append(pt, hint, hg);
      let cur = due;
      const paint = (d) => {
        cur = d;
        const on = d !== null && isFinite(d);
        hg.style.display = on ? '' : 'none'; pt.style.display = on ? '' : 'none'; hint.style.display = on ? 'none' : '';
        if (!on) { fill.setAttribute('d', ''); return; }
        const xd = X(Math.max(x0, Math.min(x1, d)));
        dl.setAttribute('x1', xd); dl.setAttribute('x2', xd); hd.setAttribute('cx', xd);
        const b = Math.max(x0, Math.min(x1, d));
        fill.setAttribute('d', b > x0 ? 'M' + X(x0).toFixed(1) + ' ' + base + ' L' + curve(x0, b).join(' L') + ' L' + X(b).toFixed(1) + ' ' + base + ' Z' : ''); // num-ok: draw
        const t = 'P(T ≤ ' + axN(d) + ') ' + eqv(pc(Phi((d - ten) / sdT), 4));
        const anchor = xd > DW / 2 ? 'end' : 'start', x = anchor === 'end' ? xd - 12 : xd + 12;
        pt.setAttribute('text-anchor', anchor); pt.setAttribute('x', keepX(x, t, 12, anchor)); pt.textContent = t;
        hg.setAttribute('aria-valuenow', String(d)); hg.setAttribute('aria-valuetext', t);
      };
      paint(due);
      const commit = () => { if (cur !== null && isFinite(cur) && cur !== due && ctx && ctx.set) ctx.set('due', A.toDisplay ? A.toDisplay(String(cur)) : String(cur)); };
      const fromEv = (e) => { const r = s.getBoundingClientRect(); return rnd(Math.max(x0, Math.min(x1, XI((e.clientX - r.left) / r.width * DW)))); };
      let drag = false;
      s.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-lk]')) return; drag = true; try { s.setPointerCapture(e.pointerId); } catch (e2) { } paint(fromEv(e)); e.preventDefault(); });
      s.addEventListener('pointermove', (e) => { if (drag) paint(fromEv(e)); });
      const up = () => { if (!drag) return; drag = false; commit(); };
      s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
      hg.addEventListener('keydown', (e) => {
        const d0 = cur !== null && isFinite(cur) ? cur : ten;
        const k = { ArrowLeft: -st, ArrowDown: -st, ArrowRight: st, ArrowUp: st, PageDown: -sdT, PageUp: sdT }[e.key];
        if (k !== undefined) paint(rnd(Math.max(x0, Math.min(x1, d0 + k)))); else if (e.key === 'Home') paint(rnd(x0)); else if (e.key === 'End') paint(rnd(x1)); else return;
        e.preventDefault();
      });
      hg.addEventListener('keyup', (e) => { if (/^(Arrow|Page|Home|End)/.test(e.key)) { threeRefocus = true; commit(); } });
      if (threeRefocus) { threeRefocus = false; setTimeout(() => { if (hg.isConnected) hg.focus(); }, 0); }
      out.append(el('div', { class: 'it-tw' }, s));
    }
    // each task: O to P as a bar, M as a tick, te as a dot; its values under it
    const shown = L.slice(0, 30);
    let lo = Math.min(...shown.map((x) => num(x.o))), hi = Math.max(...shown.map((x) => num(x.p)));
    if (hi === lo) hi = lo + 1;
    const PL = 12, PR = DW - 12, X = (x) => PL + (x - lo) / (hi - lo) * (PR - PL);
    const rowsY = []; let y = 6;
    const lay = shown.map((x) => {
      const nm = wrapT(x.name, 11, DW - 16), vals = wrapT('O ' + rs(x.o) + ' · M ' + rs(x.m) + ' · P ' + rs(x.p) + ' · te ' + eqv(rDecStr(x.te) !== null ? rsD(x.te) : '≈ ' + axN(num(x.te))), 10, DW - 16);
      const r = { y, nm, vals }; y += nm.length * 14 + 18 + vals.length * 13 + 8; rowsY.push(r); return r;
    });
    const Hh = y + 40;
    const s = svg('svg', { viewBox: `0 0 ${DW} ${Hh}`, width: DW, height: Hh, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.the-tasks-optimistic-most.399af5', 'The tasks: optimistic, most likely and pessimistic times', '作業ごとの楽観値・最頻値・悲観値') });
    shown.forEach((x, i) => {
      const r = lay[i], g = lkG('t' + i, x.name + ': O ' + rs(x.o) + ', M ' + rs(x.m) + ', P ' + rs(x.p) + ', te ' + rs(x.te));
      let yy = r.y + 11;
      for (const t of r.nm) { g.append(svg('text', { x: 8, y: yy, class: 'it-ch-t2' }, t)); yy += 14; }
      const by = yy - 4;
      g.append(svg('rect', { x: X(num(x.o)), y: by, width: Math.max(2, X(num(x.p)) - X(num(x.o))), height: 9, rx: 3, class: 'it-mgd-op' }),
        svg('line', { x1: X(num(x.m)), x2: X(num(x.m)), y1: by - 3, y2: by + 12, class: 'it-mgd-m' }),
        svg('circle', { cx: X(num(x.te)), cy: by + 4.5, r: 4, class: 'it-mgd-ted' }));
      yy = by + 23;
      for (const t of r.vals) { g.append(svg('text', { x: 8, y: yy, class: 'it-ch-t' }, t)); yy += 13; }
      s.append(g);
    });
    s.append(svg('line', { x1: PL, x2: PR, y1: Hh - 34, y2: Hh - 34, class: 'it-ch-ax' }), svg('text', { x: PL, y: Hh - 22, class: 'it-ch-t' }, axN(lo)), svg('text', { x: PR, y: Hh - 22, 'text-anchor': 'end', class: 'it-ch-t' }, axN(hi)));
    let ly = Hh - 6, lx = 8;
    for (const [shape, t] of [['bar', T('t.optimistic-to-pessimistic.60fcb1', 'optimistic to pessimistic', '楽観値〜悲観値')], ['tick', T('t.most-likely.675b6c', 'most likely', '最頻値')], ['dot', 'te']]) {
      const w = 18 + txtW(t, 10) + 10;
      if (lx + w > DW - 4 && lx > 8) { lx = 8; ly += 16; }
      s.append(shape === 'bar' ? svg('rect', { x: lx, y: ly - 8, width: 13, height: 8, rx: 2, class: 'it-mgd-op' }) : shape === 'tick' ? svg('line', { x1: lx + 6, x2: lx + 6, y1: ly - 11, y2: ly + 1, class: 'it-mgd-m' }) : svg('circle', { cx: lx + 6, cy: ly - 4, r: 4, class: 'it-mgd-ted' }), svg('text', { x: lx + 17, y: ly, class: 'it-ch-t' }, t));
      lx += w;
    }
    s.setAttribute('viewBox', `0 0 ${DW} ${ly + 6}`); s.setAttribute('height', ly + 6);
    out.append(el('div', { class: 'it-tw' }, s));
    if (L.length > shown.length) out.append(el('div', { class: 'it-note', text: TF('t.the-first-drawn.855178', 'The first {0} drawn', '最初の {0} 件を描いています', shown.length) }));
    return out;
  }

  // EVM: time and money; PV, EV and AC up to today (PV on to the planned end, dashed), BAC, the forecast EAC; SV and CV as arrows at today,
  // green when ahead or under, red when behind or over
  function evmDraw(o) {
    const { bac, pvL, evL, acL, eac, spi, sv, cv } = o;
    const k = evL.length, list = pvL.length > 1 || k > 1;
    // the time of today and of the planned end: periods when lists are given, else today = 1 and the plan as if PV grew evenly
    let tp; const today = list ? k : 1;
    if (list) { const i = pvL.findIndex((x) => cmp(x, bac) >= 0); tp = i >= 0 ? i + 1 : pvL.length; } else tp = num(bac) / num(pvL[0]);
    const tf = spi > 0 ? Math.max(today, tp / spi) : tp;
    const xmax = Math.max(tp, tf, today) * 1.04, ymax = Math.max(num(bac), num(eac), ...pvL.map(num), ...evL.map(num), ...acL.map(num)) * 1.12;
    const yl = [axN(0), axN(num(bac))], PLx = Math.max(...yl.map((t) => txtW(t, 10))) + 8, PR = DW - 34, top = 14, base = 168;
    const X = (t) => PLx + t / xmax * (PR - PLx), Y = (v) => base - v / ymax * (base - top);
    const s = svg('svg', { viewBox: `0 0 ${DW} 260`, width: DW, height: 260, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.earned-value-chart.e0fa92', 'Earned value chart', 'EVM のグラフ') });
    s.append(svg('line', { x1: PLx, y1: base, x2: PR, y2: base, class: 'it-ch-ax' }), svg('line', { x1: PLx, y1: top - 4, x2: PLx, y2: base, class: 'it-ch-ax' }),
      svg('text', { x: PLx - 3, y: base, 'text-anchor': 'end', class: 'it-ch-t' }, yl[0]), svg('text', { x: PLx - 3, y: Y(num(bac)) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, yl[1]));
    // BAC to the planned end, EAC from today to the forecast end
    const gb = lkG('bac', 'BAC = ' + rs(bac));
    gb.append(svg('line', { x1: PLx, x2: X(tp), y1: Y(num(bac)), y2: Y(num(bac)), class: 'it-mgd-bac' }), svg('text', { x: X(tp) + 3, y: Y(num(bac)) + (num(eac) >= num(bac) ? 12 : -3), class: 'it-ch-t' }, 'BAC'));
    s.append(gb);
    const ge = lkG('eac', 'EAC = ' + rsD(eac));
    const acNow = num(acL[k - 1]);
    ge.append(svg('path', { d: `M${X(today)} ${Y(acNow)} L${X(tf)} ${Y(num(eac))}`, class: 'it-mgd-eac' }), svg('line', { x1: X(tf), x2: X(tf), y1: Y(num(eac)) - 4, y2: base, class: 'it-mgd-eacv' }),
      svg('text', { x: X(tf) + 3, y: Y(num(eac)) + (num(eac) >= num(bac) ? -3 : 12), class: 'it-ch-t2' }, 'EAC'));
    s.append(ge);
    // the lines, from 0 at time 0
    const pts = (L, upto) => [[0, 0]].concat(L.slice(0, upto).map((v, i) => [list ? i + 1 : 1, num(v)]));
    const path = (P) => P.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' '); // num-ok: draw
    const pvP = pts(pvL, pvL.length), pvNow = pvP.slice(0, k + 1), pvLater = pvP.slice(k);
    if (!list) pvLater.push([tp, num(bac)]);
    s.append(svg('path', { d: path(pvNow), class: 'it-ch-l c2' }), pvLater.length > 1 ? svg('path', { d: path(pvLater), class: 'it-ch-l c2 it-mgd-plan' }) : '',
      svg('path', { d: path(pts(evL, k)), class: 'it-ch-l c4' }), svg('path', { d: path(pts(acL, k)), class: 'it-ch-l c6' }));
    for (const [P, c] of [[pvNow, 2], [pts(evL, k), 4], [pts(acL, k), 6]]) for (const p of P.slice(1)) s.append(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 2.6, class: 'it-ch-d c' + c }));
    // today, the planned end and the forecast end on the time axis
    s.append(svg('line', { x1: X(today), x2: X(today), y1: top - 4, y2: base, class: 'it-mgd-today' }));
    const tl = T('t.today.2dd2be', 'today', '今日'), pl = T('t.plan.bed971', 'plan', '計画'), fl = T('t.forecast.018c49', 'forecast', '見通し');
    const tx = (x, t, y, cls) => svg('text', { x: keepX(x, t, 10, 'middle'), y, 'text-anchor': 'middle', class: cls || 'it-ch-t' }, t);
    s.append(tx(X(today), tl, base + 12, 'it-ch-t2'));
    if (Math.abs(X(tp) - X(today)) > txtW(tl, 10) / 2 + txtW(pl, 10) / 2 + 4) s.append(tx(X(tp), pl, base + 12));
    if (Math.abs(X(tf) - X(tp)) > txtW(fl, 10) / 2 + txtW(pl, 10) / 2 + 4 && Math.abs(X(tf) - X(today)) > txtW(tl, 10) / 2 + txtW(fl, 10) / 2 + 4) s.append(tx(X(tf), fl, base + 12, 'it-mgd-fct'));
    else s.append(tx(X(tf), fl, base + 24, 'it-mgd-fct'));
    // SV from PV to EV, CV from AC to EV, at today
    const arrow = (key, x, from, to, good, lab, side) => {
      const g = lkG(key, lab), y1 = Y(from), y2 = Y(to), dir = y2 < y1 ? -1 : 1;
      if (Math.abs(y2 - y1) > 6) g.append(svg('line', { x1: x, x2: x, y1, y2: y2 - dir * 5, class: 'it-mgd-arr ' + (good ? 'good' : 'bad') }), svg('path', { d: `M${x - 4} ${y2 - dir * 6} L${x} ${y2} L${x + 4} ${y2 - dir * 6}Z`, class: 'it-mgd-arh ' + (good ? 'good' : 'bad') }));
      else g.append(svg('circle', { cx: x, cy: y2, r: 3, class: 'it-mgd-arh ' + (good ? 'good' : 'bad') }));
      const anchor = side < 0 ? 'end' : 'start', lx = x + side * 5;
      if (Math.abs(y2 - y1) >= 14) g.append(svg('text', { x: keepX(lx, lab, 11, anchor), y: (y1 + y2) / 2 + 4, 'text-anchor': anchor, class: 'it-mgd-arl ' + (good ? 'good' : 'bad') }, lab));
      s.append(g);
    };
    const xT = X(today);
    arrow('sv', xT - 6, num(pvL[k - 1]), num(evL[k - 1]), sv.n >= 0n, 'SV ' + rs(sv), -1);
    arrow('cv', xT + 6, acNow, num(evL[k - 1]), cv.n >= 0n, 'CV ' + rs(cv), 1);
    // the legend
    let ly = base + 40;
    ly += legend(s, ly, [['it-ch-l c2', 'PV', null, 'line'], ['it-ch-l c4', 'EV', null, 'line'], ['it-ch-l c6', 'AC', null, 'line'], ['it-mgd-sw good', T('t.ahead-under-budget.7a609c', 'ahead, under budget', '先行・節約')], ['it-mgd-sw bad', T('t.behind-over-budget.77f09f', 'behind, over budget', '遅れ・超過')]]);
    if (!list) for (const t of wrapT(T('t.time-today-1-the-plan-as-if.fdd543', 'Time: today = 1; the plan as if PV grew evenly to BAC', '時間：今日 = 1、計画は PV が BAC まで一定に増えるとした場合'), 10, DW - 16)) { s.append(svg('text', { x: 8, y: ly, class: 'it-ch-t' }, t)); ly += 13; }
    s.setAttribute('viewBox', `0 0 ${DW} ${ly}`); s.setAttribute('height', ly);
    // today enlarged: the levels of PV, EV and AC with SV and CV as long arrows
    const vP = num(pvL[k - 1]), vE = num(evL[k - 1]), vA = acNow, mn = Math.min(vP, vE, vA), mx = Math.max(vP, vE, vA), sp = mx - mn || Math.max(1, mx * 0.1);
    const zlo = mn - sp * 0.3, zhi = mx + sp * 0.3, zt = 26, zb = 136, ZY = (v) => zb - (v - zlo) / (zhi - zlo) * (zb - zt);
    const z = svg('svg', { viewBox: `0 0 ${DW} 150`, width: DW, height: 150, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.today-enlarged.bbeda1', 'Today, enlarged', '今日の所を拡大') });
    z.append(svg('text', { x: 8, y: 13, class: 'it-ch-t2' }, T('t.today-enlarged.bbeda1', 'Today, enlarged', '今日の所を拡大')));
    // the names of the levels at the left, moved apart when they are close
    const lv = [['PV', vP, 'c2'], ['EV', vE, 'c4'], ['AC', vA, 'c6']].map((x) => ({ n: x[0], v: x[1], c: x[2], y: ZY(x[1]) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < lv.length; i++) if (lv[i].y - lv[i - 1].y < 13) lv[i].ly = (lv[i - 1].ly || lv[i - 1].y) + 13;
    const nameW = Math.max(...lv.map((x) => txtW(x.n + ' ' + axN(x.v), 11))) + 14;
    for (const x of lv) z.append(svg('line', { x1: nameW, x2: DW - 8, y1: x.y, y2: x.y, class: 'it-ch-l ' + x.c + ' it-mgd-lvl' }), svg('text', { x: 8, y: (x.ly || x.y) + 4, class: 'it-mgd-lvt ' + x.c }, x.n + ' ' + axN(x.v)));
    const big = (key, x, from, to, good, lab) => {
      const g = lkG(key, lab), y1 = ZY(from), y2 = ZY(to), dir = y2 < y1 ? -1 : 1, cl = good ? 'good' : 'bad';
      if (Math.abs(y2 - y1) > 8) g.append(svg('line', { x1: x, x2: x, y1, y2: y2 - dir * 7, class: 'it-mgd-arr big ' + cl }), svg('path', { d: `M${x - 6} ${y2 - dir * 9} L${x} ${y2} L${x + 6} ${y2 - dir * 9}Z`, class: 'it-mgd-arh ' + cl }));
      else g.append(svg('circle', { cx: x, cy: y2, r: 4, class: 'it-mgd-arh ' + cl }));
      g.append(svg('text', { x: keepX(x + 9, lab, 11, 'start'), y: (y1 + y2) / 2 + 4, class: 'it-mgd-arl ' + cl }, lab));
      z.append(g);
    };
    const span = DW - 8 - nameW;
    big('sv', nameW + span * 0.18, vP, vE, sv.n >= 0n, 'SV ' + rs(sv));
    big('cv', nameW + span * 0.62, vA, vE, cv.n >= 0n, 'CV ' + rs(cv));
    return el('div', { class: 'it-mgd-box' }, el('div', { class: 'it-tw' }, s), el('div', { class: 'it-tw' }, z));
  }

  // depreciation: the book value at the end of each year by the two methods (and the salvage value), the depreciation of each year as bars
  function depDraw(c, n, sal, A1, A2, sel) {
    const PR = DW - 8, top = 12, base = 168, cn = num(c);
    const yl = [axN(0), axN(cn)], PL = Math.max(...yl.map((t) => txtW(t, 10))) + 8;
    const X = (t) => PL + 8 + t / n * (PR - PL - 16), Y = (v) => base - v / cn * (base - top);
    const s = svg('svg', { viewBox: `0 0 ${DW} 240`, width: DW, height: 240, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.book-value-and-depreciation.c36cd8', 'Book value and depreciation', '帳簿価額と償却額') });
    s.append(svg('line', { x1: PL, y1: base, x2: PR, y2: base, class: 'it-ch-ax' }), svg('line', { x1: PL, y1: top - 4, x2: PL, y2: base, class: 'it-ch-ax' }),
      svg('text', { x: PL - 3, y: base, 'text-anchor': 'end', class: 'it-ch-t' }, yl[0]), svg('text', { x: PL - 3, y: top + 4, 'text-anchor': 'end', class: 'it-ch-t' }, yl[1]));
    if (num(sal) > 0) s.append(svg('line', { x1: PL, x2: PR, y1: Y(num(sal)), y2: Y(num(sal)), class: 'it-ch-l c5' }));
    const bw = Math.max(1.5, Math.min(14, (PR - PL - 16) / n * 0.38));
    const every = Math.ceil(n / 10);
    for (let y = 1; y <= n; y++) {
      const a = A1[y - 1], b = A2[y - 1], xm = (X(y - 1) + X(y)) / 2;
      const g = lkG('y' + y, TF('t.year.26ce11', 'Year {0}', '{0} 年目', y) + ': ' + T('t.straight-line.92fc94', 'Straight-line', '定額法') + ' ' + rsD(a.d) + ', ' + T('t.declining-balance.b51567', 'Declining balance', '定率法') + ' ' + rsD(b.d));
      g.append(svg('rect', { x: xm - bw - 0.5, y: Y(num(a.d)), width: bw, height: Math.max(0, base - Y(num(a.d))), class: 'it-mgd-b1' + (sel === 'sl' ? ' sel' : '') }),
        svg('rect', { x: xm + 0.5, y: Y(num(b.d)), width: bw, height: Math.max(0, base - Y(num(b.d))), class: 'it-mgd-b2' + (sel === 'db' ? ' sel' : '') }));
      const e = (sel === 'sl' ? a : b).e;
      g.append(svg('circle', { cx: X(y), cy: Y(num(e)), r: 3.4, class: 'it-mgd-pt ' + (sel === 'sl' ? 'm1' : 'm2') }));
      if (y % every === 0 || y === n) g.append(svg('text', { x: xm, y: base + 12, 'text-anchor': 'middle', class: 'it-ch-t' }, String(y)));
      s.append(g);
    }
    const line = (Ar, cls) => svg('path', { d: 'M' + X(0).toFixed(1) + ' ' + Y(cn).toFixed(1) + ' ' + Ar.map((r, i) => 'L' + X(i + 1).toFixed(1) + ' ' + Y(num(r.e)).toFixed(1)).join(' '), class: cls }); // num-ok: draw
    s.append(line(A1, 'it-mgd-l1' + (sel === 'sl' ? ' sel' : '')), line(A2, 'it-mgd-l2' + (sel === 'db' ? ' sel' : '')));
    const yr = T('t.year.4ff0b1', 'year', '年');
    s.append(svg('text', { x: PR, y: base + 24, 'text-anchor': 'end', class: 'it-ch-t' }, yr));
    let ly = base + 40;
    const items = [['it-mgd-b1', T('t.straight-line.92fc94', 'Straight-line', '定額法'), null], ['it-mgd-b2', T('t.declining-balance.b51567', 'Declining balance', '定率法'), null]];
    if (num(sal) > 0) items.push(['it-ch-l c5', T('t.salvage-value.1fcf38', 'Salvage value', '残存価額'), null, 'line']);
    ly += legend(s, ly, items);
    for (const t of wrapT(T('t.bars-depreciation-each-year.4b07f9', 'Bars: depreciation each year · lines: book value at the end of the year', '棒：各年の償却額・線：期末の帳簿価額'), 10, DW - 16)) { s.append(svg('text', { x: 8, y: ly, class: 'it-ch-t' }, t)); ly += 13; }
    s.setAttribute('viewBox', `0 0 ${DW} ${ly}`); s.setAttribute('height', ly);
    return el('div', { class: 'it-tw' }, s);
  }

  // function points: the unadjusted count stacked by type, then the adjusted one (each type × VAF) with the change
  const FP_ORDER = ['EI', 'EO', 'EQ', 'ILF', 'EIF'];
  function fpDraw(sub, ufp, vaf, fp) {
    const types = FP_ORDER.filter((t) => sub[t]);
    const fpn = num(fp), mx = Math.max(ufp, fpn) || 1, PL = 8, PR = DW - 8, X = (v) => PL + v / mx * (PR - PL);
    const s = svg('svg', { viewBox: `0 0 ${DW} 200`, width: DW, height: 200, class: 'it-chart it-mgd', role: 'img', 'aria-label': T('t.function-points-by-type.23481b', 'Function points by type', '種類ごとのファンクションポイント') });
    let y = 14;
    const bar = (lab, k, scale, tag) => {
      const g = tag ? lkG(tag, lab) : svg('g', {});
      g.append(svg('text', { x: PL, y, class: 'it-ch-t2' }, lab));
      y += 6;
      let x = 0;
      for (const t of types) {
        const v = sub[t] * scale, w = X(x + v) - X(x), gg = lkG('fp' + t, t + ' ' + axN(v));
        gg.append(svg('rect', { x: X(x), y, width: Math.max(0, w - 1), height: 22, class: 'it-mgd-fp ' + t }));
        const lt = axN(v);
        if (txtW(lt, 10) + 6 < w) gg.append(svg('text', { x: X(x) + w / 2, y: y + 15, 'text-anchor': 'middle', class: 'it-mgd-fpt' }, lt));
        s.append(gg); x += v;
      }
      if (tag) g.append(svg('rect', { x: X(0) - 1, y: y - 1, width: X(x) - X(0) + 1, height: 24, class: 'it-mgd-fpo' }));
      s.append(g);
      y += 22 + 20;
      return x;
    };
    bar(TF('t.unadjusted-ufp.02aea7', 'Unadjusted UFP = {0}', '未調整 UFP = {0}', ufp), 'u', 1, vaf ? null : 'fpA');
    if (vaf) {
      const yA = y;
      bar(TF('t.adjusted-fp.d36165', 'Adjusted FP = {0} × {1} = {2}', '調整後 FP = {0} × {1} = {2}', ufp, rs(vaf), rs(fp)), 'a', num(vaf), 'fpA');
      // the change: a dashed line at the end of UFP over both bars, and the difference
      // the change: a dashed line at the end of UFP over both bars, and under the adjusted bar a bracket from there to its end
      const d = fpn - ufp, xu = X(ufp), xa = X(fpn), yb = yA + 39;
      s.append(svg('line', { x1: xu, x2: xu, y1: 20, y2: yb + 4, class: 'it-mgd-fpd' }));
      if (Math.abs(xa - xu) > 1) s.append(svg('path', { d: `M${xu} ${yb - 3} L${xu} ${yb + 3} M${xu} ${yb} L${xa} ${yb} M${xa} ${yb - 3} L${xa} ${yb + 3}`, class: 'it-mgd-fpc ' + (d >= 0 ? 'up' : 'down') }));
      const dl = (d >= 0 ? '+' : '−') + axN(Math.abs(d)) + ' (VAF ' + rs(vaf) + ')';
      const dx = Math.min(xu, xa) - 4;
      s.append(svg('text', { x: keepX(dx, dl, 10, 'end'), y: yb + 4, 'text-anchor': 'end', class: 'it-ch-t' }, dl));
      y += 6;
    }
    y += 6;
    y += legend(s, y, types.map((t) => ['it-mgd-fp ' + t, t + ' ' + sub[t], 'fp' + t]));
    s.setAttribute('viewBox', `0 0 ${DW} ${y}`); s.setAttribute('height', y);
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ the modes
  const FP_W = { EI: [3, 4, 6], EO: [4, 5, 7], EQ: [3, 4, 6], ILF: [7, 10, 15], EIF: [5, 7, 10] };
  const FP_NAMES = { '外部入力': 'EI', '外部出力': 'EO', '外部照会': 'EQ', '内部論理ファイル': 'ILF', '外部インタフェースファイル': 'EIF', '外部インターフェースファイル': 'EIF' };
  const COCOMO = { org: [2.4, 1.05, 0.38], semi: [3.0, 1.12, 0.35], emb: [3.6, 1.20, 0.32] };
  const MODES = () => [
    { k: 'lp', label: T('t.linear-programming.9926c8', 'Linear programming', '線形計画法'),
      fields: [['obj', T('t.objective-max-3x-2y-or-min.f6ce9b', 'Objective (max 3x + 2y, or min …)', '目的関数（max 3x + 2y、または min …）'), 'max 3x + 2y', { keys: 'lp' }], ['cons', T('t.constraints-one-a-line-x-y-0.d3d88f', 'Constraints, one per line (x, y ≥ 0 taken)', '制約（1 行に 1 つ、x, y ≥ 0 は前提）'), 'x + y <= 4\nx + 3y <= 6\n2x + y <= 7', { multi: true, rows: 4, signs: [['≤', '≤'], ['≥', '≥'], ['=', '=']], keys: 'lp' }]],
      ex: [[T('t.production.df70fc', 'Production', '生産計画'), { obj: 'max 3x + 2y', cons: 'x + y <= 4\nx + 3y <= 6\n2x + y <= 7' }], [T('t.diet-min.80d49d', 'Diet (min)', '最小費用'), { obj: 'min 40x + 60y', cons: '2x + y >= 8\nx + 3y >= 9\nx + y >= 5' }],
        [T('t.three-products.ee776d', 'Three products', '3 製品'), { obj: 'max 5a + 4b + 3c', cons: '2a + 3b + c <= 5\n4a + b + 2c <= 11\n3a + 4b + 2c <= 8' }], [T('t.unbounded.6f890c', 'Unbounded', '有界でない'), { obj: 'max x + y', cons: 'x - y <= 2\n-x + y <= 3' }]],
      hint: T('t.the-best-value-of-a-linear.d8130b', 'The best value of a linear objective under linear constraints is at a corner of the feasible region. With 2 variables the region is drawn and every corner is listed; with more, the simplex table (max with ≤ and right sides ≥ 0) is shown step by step. Every answer is checked at all the corners.', '線形の制約のもとで線形の目的関数を最大・最小にする点は、実行可能領域の頂点にあります。変数が 2 つなら領域を図にしてすべての頂点を並べ、3 つ以上ならシンプレックス表（max、≤、右辺 ≥ 0）を 1 手ずつ示します。答えはすべての頂点で確かめます。'),
      input: (v) => v.obj + '; ' + H.oneLine(v.cons),
      compute: async (v) => {
        if (!String(v.obj).trim() || !String(v.cons).trim()) return null;
        const P = lpParse(v.obj, v.cons), sol = lpSolve(P);
        const nm = (x) => P.names.map((n, j) => n + '\u00a0=\u00a0' + rs(x[j])).join(LJ()); // (x = 3 is not parted at the end of a line)
        // ((2.6.0, SCREENS 13) the value of the objective has no letter: it was z, and with three products z is one of them: max z = 111,300 (…, z = 60))
        const blocks = [], steps = [];
        if (sol.infeasible) return { ans: T('t.no-feasible-solution.8447e8', 'No feasible solution', '実行可能解がありません'), note: T('t.no-point-keeps-every.f2b31a', 'No point keeps every constraint', 'すべての制約を満たす点がありません'), blocks: P.n === 2 ? [] : [] };
        if (P.n === 2) blocks.push(lpDraw(P, sol));
        const rows = sol.vs.map((c) => ({ cells: ['(' + c.x.map(rs).join(LJ()) + ')', rs(c.z), c.tight.map((i) => (i < P.cons.length ? '(' + (i + 1) + ')' : P.names[i - P.cons.length] + '\u00a0=\u00a00')).join(' ')], cls: !sol.unbounded && cmp(c.z, sol.best.z) === 0 ? 'it-ok' : '' }));
        blocks.push(table([T('t.corner.fb4cc5', 'Corner', '頂点'), T('t.value.8dce17', 'Value', '値'), T('t.on-the-lines.588759', 'On the lines', '境界')], rows));
        const simple = P.cons.every((k) => k.op === '<=' && k.b.n >= 0n);
        if (simple && P.n >= 2) {
          const sx = simplex(P), m = P.cons.length, n = P.n;
          const head = [T('t.basis.83d956', 'Basis', '基底')].concat(P.names, Array.from({ length: m }, (z, i) => 's' + (i + 1)), [T('t.right-side.65a232', 'Right side', '右辺')]);
          const nmc = (j) => (j < n ? P.names[j] : 's' + (j - n + 1));
          sx.tabs.forEach((tb, ti) => {
            const trs = tb.rows.map((r, i) => ({ cells: [nmc(tb.basis[i])].concat(r.map(rs)), cls: tb.piv && tb.piv.l === i ? 'sel' : '' }));
            trs.push({ cells: [T('t.objective.50c892', 'Objective', '目的')].concat(tb.z.map(rs)), cls: 'it-zrow' });
            blocks.push(block(TF('t.simplex-table.286d67', 'Simplex tableau {0}', 'シンプレックス表 {0}', ti + 1) + (tb.piv && tb.piv.l >= 0 ? ' — ' + TF('t.in-out.f8e018', 'in: {0}, out: {1}', '入る：{0}、出る：{1}', nmc(tb.piv.e), nmc(tb.basis[tb.piv.l])) : ''), table(head, trs, { cls: 'it-simplex' })));
            if (tb.piv && tb.piv.l >= 0) steps.push(TF('t.table-the-most-negative-in.b55a65', 'Table {0}: the most negative in the objective row is {1} ({2}); the smallest ratio of the right side picks row {3}', '表 {0}：目的の行でいちばん小さい負の数は {1}（{2}）、右辺の比がいちばん小さいのは {3} の行', ti + 1, rs(tb.z[tb.piv.e]), nmc(tb.piv.e), nmc(tb.basis[tb.piv.l])));
          });
          if (!sx.unbounded) steps.push(TF('t.no-negative-number-in-the.13db39', 'No negative number in the objective row: the best value is {0}', '目的の行に負の数がない：最適値は {0}', rs(add(sx.z, P.c0))));
          else { const lt = sx.tabs[sx.tabs.length - 1]; steps.push(TF('t.the-column-of-has-no.947b36', 'The column of {0} has no positive number: the objective grows without limit', '{0} の列に正の数がない：目的関数は限りなく大きくなる', nmc(lt.piv.e))); }
          if (!sx.unbounded && !sol.unbounded && cmp(add(sx.z, P.c0), sol.best.z) !== 0) steps.push('CHECK FAILED');
        } else if (P.n > 2) steps.push(T('t.the-simplex-table-is-shown.754e1c', 'The simplex table is shown for max with ≤ and right sides ≥ 0; here the corners were all checked', 'シンプレックス表は max・≤・右辺 ≥ 0 のときに示します。ここではすべての頂点を調べました'));
        if (sol.unbounded) return { ans: T('t.unbounded.6f890c', 'Unbounded', '有界でない'), sub: P.sense === 'max' ? T('t.the-objective-grows-without.6ee42f', '(the objective grows without limit)', '（目的関数は限りなく大きくなる）') : T('t.the-objective-falls-without.bb2914', '(the objective falls without limit)', '（目的関数は限りなく小さくなる）'), steps, blocks, answer: T('t.unbounded.6f890c', 'Unbounded', '有界でない') };
        const tie = sol.ties.length > 1 ? TF('t.the-same-best-value-at.8fa602', 'The same best value at {0} corners (and on the edge between)', '最適値が {0} つの頂点（とその間の辺）で同じ', sol.ties.length) : '';
        const bestT = P.sense === 'max' ? TF('t.maximum.0c990c', 'Maximum {0}', '最大値 {0}', rs(sol.best.z)) : TF('t.minimum.3b7b3a', 'Minimum {0}', '最小値 {0}', rs(sol.best.z));
        return { val: H.valueFor(sol.best.z), ans: bestT, sub: '(' + nm(sol.best.x) + ')', note: [TF('t.checked-at-all-corners.087556', 'Checked at all {0} corners', '{0} 個の頂点すべてで確かめました', sol.vs.length), tie].filter(Boolean).join(' · '), steps, blocks,
          answer: v.obj + ': ' + bestT + ' (' + nm(sol.best.x) + ')' };
      } },
    { k: 'game', label: T('t.zero-sum-games.508b12', 'Zero-sum games', 'ゲーム理論'),
      fields: [['m', T('t.payoffs-to-the-row-player.f14940', 'Payoffs to the row player (rows: your moves)', '行のプレイヤーの利得（行：自分の手）'), '3 -1\n-2 4', { multi: true, rows: 3, keys: 'list' }]],
      ex: [[T('t.mixed-2-2.df7c31', 'Mixed 2 × 2', '混合戦略 2 × 2'), { m: '3 -1\n-2 4' }], [T('t.saddle-point.f2028e', 'Saddle point', '鞍点'), { m: '4 2 5\n3 1 2\n6 3 4' }], [T('t.rock-paper-scissors.2c3515', 'Rock-paper-scissors', 'じゃんけん'), { m: '0 -1 1\n1 0 -1\n-1 1 0' }], ['3 × 2', { m: '2 5\n6 1\n4 3' }]],
      hint: T('t.each-player-plays-safe-the.41fea7', 'Each player plays safe: the row player takes the best of the row minima (maximin), the column player the smallest of the column maxima (minimax). When they are equal there is a saddle point (a pure strategy). Otherwise the best mixed strategies and the value of the game come from linear programming.', '各プレイヤーは安全策を取ります：行のプレイヤーは各行の最小値の最大（マクシミン）、列のプレイヤーは各列の最大値の最小（ミニマックス）。両者が等しければ鞍点（純粋戦略）。そうでなければ、最適な混合戦略とゲームの値を線形計画法で求めます。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v) => {
        const M = matIn(v.m, T('t.payoffs.52030b', 'Payoffs', '利得'));
        if (!M.length || !M[0].length) return null;
        const mins = M.map((r) => r.reduce((a, b) => (cmp(b, a) < 0 ? b : a))), maxs = M[0].map((z, j) => M.reduce((a, r) => (cmp(r[j], a) > 0 ? r[j] : a), M[0][j]));
        let mm = mins[0]; mins.forEach((x) => { if (cmp(x, mm) > 0) mm = x; });
        let Mm = maxs[0]; maxs.forEach((x) => { if (cmp(x, Mm) < 0) Mm = x; });
        const rows = M.map((r, i) => ({ cells: [T('t.move.76cdb9', 'Move', '手') + ' ' + (i + 1)].concat(r.map(rs), [rs(mins[i])]), cls: cmp(mins[i], mm) === 0 ? 'it-ok' : '' }));
        rows.push({ cells: [T('t.column-max.f6a4cb', 'Column max', '列の最大')].concat(maxs.map(rs), ['']), cls: 'it-zrow' });
        const head = [''].concat(M[0].map((z, j) => T('t.col.3e44ce', 'Col', '列') + ' ' + (j + 1)), [T('t.row-min.5e3784', 'Row min', '行の最小')]);
        // ((2.0.0, 24) first the moves that are dominated, taken away one by one, as the exams do it
        const dmn = gameDominated(M);
        const domSteps = dmn.steps.length ? dmn.steps.concat([TF('t.left-rows-columns.2c07b9', 'Left: rows {0}, columns {1}', '残り：行 {0}、列 {1}', dmn.rowsI.map((i) => i + 1).join(LJ()), dmn.colsI.map((j) => j + 1).join(LJ()))]) : [];
        const steps = domSteps.concat([TF('t.row-minima-maximin.ca8be0', 'Row minima {0}: maximin = {1}', '行の最小値 {0}：マクシミン = {1}', mins.map(rs).join(LJ()), rs(mm)), TF('t.column-maxima-minimax.b361ab', 'Column maxima {0}: minimax = {1}', '列の最大値 {0}：ミニマックス = {1}', maxs.map(rs).join(LJ()), rs(Mm))]);
        if (cmp(mm, Mm) === 0) {
          const sp = []; M.forEach((r, i) => r.forEach((x, j) => { if (cmp(x, mins[i]) === 0 && cmp(x, maxs[j]) === 0) sp.push('(' + (i + 1) + ', ' + (j + 1) + ')'); }));
          steps.push(TF('t.maximin-minimax-a-saddle.9a753e', 'maximin = minimax: a saddle point at {0}', 'マクシミン = ミニマックス：鞍点 {0}', sp.join(' ')));
          return { val: H.valueFor(mm), ans: TF('t.value-of-the-game.fd0585', 'Value of the game = {0}', 'ゲームの値 = {0}', rs(mm)), sub: TF('t.saddle-point-pure-strategies.06b4aa', '(saddle point {0}: pure strategies)', '（鞍点 {0}：純粋戦略）', sp.join(' ')), steps, blocks: [table(head, rows)], answer: 'v = ' + rs(mm) + ' (saddle ' + sp.join(' ') + ')' };
        }
        const g = gameMixed(M);
        if (!g) return null;
        if (M.length === 2 && M[0].length === 2) {
          const [[a, b], [c, d]] = M, den = sub(add(a, d), add(b, c));
          steps.push(TF('t.2-2-p-d-c-a-d-b-c.c0b73a', '2 × 2: p = (d − c) ÷ (a + d − b − c) = ({0} − {1}) ÷ {2} = {3}', '2 × 2：p = (d − c) ÷ (a + d − b − c) = ({0} − {1}) ÷ {2} = {3}', rs(d), pn(c), pn(den), rs(div(sub(d, c), den))),
            TF('t.v-ad-bc-a-d-b-c.818d4e', 'v = (ad − bc) ÷ (a + d − b − c) = {0}', 'v = (ad − bc) ÷ (a + d − b − c) = {0}', rs(div(sub(mul(a, d), mul(b, c)), den))));
        }
        return { val: H.valueFor(g.v), ans: TF('t.value-of-the-game.fd0585', 'Value of the game = {0}', 'ゲームの値 = {0}', rs(g.v)), sub: TF('t.rows-columns.bc4f6d', '(rows {0}; columns {1})', '（行 {0}、列 {1}）', g.p.map(rs).join(' : '), g.q.map(rs).join(' : ')),
          note: T('t.no-saddle-point-mixed.6c1917', 'No saddle point: mixed strategies (each move with these probabilities)', '鞍点なし：混合戦略（各手をこの確率で選ぶ）'), steps, blocks: [table(head, rows)], answer: 'v = ' + rs(g.v) + '; p = (' + g.p.map(rs).join(', ') + '), q = (' + g.q.map(rs).join(', ') + ')' };
      } },
    { k: 'game2', label: T('t.two-player-games-non-zero.139c48', 'Two-player games (non-zero-sum)', '2 人ゲーム（非ゼロ和）'),
      fields: [['m', T('t.payoffs-row-column-in-each.9ff6ce', 'Payoffs “row, column” in each cell (rows: player 1’s moves)', '各マスに「行, 列」の利得（行：プレイヤー 1 の手）'), '-1,-1 -3,0\n0,-3 -2,-2', { multi: true, rows: 3, keys: 'list' }],
        ['rn', T('t.names-of-the-rows-optional.26e722', 'Names of the rows (optional)', '行の手の名前（省略可）'), T('t.silent-confess.e77207', 'Silent Confess', '黙秘 自白'), { keys: 'words' }], ['cn', T('t.names-of-the-columns.70c4ce', 'Names of the columns (optional)', '列の手の名前（省略可）'), T('t.silent-confess.e77207', 'Silent Confess', '黙秘 自白'), { keys: 'words' }]],
      ex: [[T('t.prisoner-s-dilemma.e9e24d', 'Prisoner’s dilemma', '囚人のジレンマ'), { m: '-1,-1 -3,0\n0,-3 -2,-2', rn: T('t.silent-confess.e77207', 'Silent Confess', '黙秘 自白'), cn: T('t.silent-confess.e77207', 'Silent Confess', '黙秘 自白') }],
        [T('t.two-equilibria-and-a-mix.4f24bb', 'Two equilibria and a mix', '均衡 2 つと混合'), { m: '3,2 0,0\n0,0 2,3', rn: 'A B', cn: 'A B' }], [T('t.no-pure-equilibrium.474787', 'No pure equilibrium', '純粋戦略の均衡なし'), { m: '1,-1 -1,1\n-1,1 1,-1', rn: T('t.heads-tails.eda906', 'Heads Tails', '表 裏'), cn: T('t.heads-tails.eda906', 'Heads Tails', '表 裏') }],
        ['3 × 3', { m: '4,3 2,1 3,2\n1,2 3,4 2,1\n2,1 1,2 4,4', rn: 'U M D', cn: 'L C R' }]],
      hint: T('t.each-cell-the-row-player-s.742ec9', 'Each cell: the row player’s payoff, then the column player’s (3,3 or 3;3). A best reply is the best payoff of a player for each move of the other (underlined); a cell where both reply best is a Nash equilibrium (no one gains by changing alone). A dominant strategy is best whatever the other does. Pareto optimal: no other cell is better for one without being worse for the other. In the prisoner’s dilemma the equilibrium (both confess) is not Pareto optimal. For 2 × 2 the mixed equilibrium makes the other player indifferent.',
        '各マスは行のプレイヤーの利得、列のプレイヤーの利得の順（3,3 または 3;3）。最適反応は、相手の各手に対して自分の利得が最大になる手（下線）。両方が最適反応になるマスがナッシュ均衡（1 人だけ手を変えても得をしない）。支配戦略は、相手が何をしても最もよい手。パレート最適は、一方をよくすると他方が悪くなるマス。囚人のジレンマでは、均衡（2 人とも自白）はパレート最適ではありません。2 × 2 の混合戦略は、相手がどちらの手でも同じ利得になる確率です。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v) => (String(v.m || '').trim() ? game2(v) : null) },
    { k: 'decide', label: T('t.decisions-under-uncertainty.1491bd', 'Decisions under uncertainty', '不確実性下の意思決定'),
      fields: [['m', T('t.payoffs-rows-choices-columns.7b3b4c', 'Payoffs (rows: choices, columns: states)', '利得（行：案、列：状態）'), '50 30 -10\n35 25 15\n20 20 20', { multi: true, rows: 3, keys: 'list' }], ['names', T('t.names-of-the-choices.ed2623', 'Names of the choices', '案の名前'), T('t.big-small-none.0fb8f2', 'Big Small None', '大 小 なし'), { keys: 'words' }],
        ['p', T('t.probabilities-of-the-states.c4e05f', 'Probabilities of the states (optional)', '状態の確率（省略可）'), '0.3 0.5 0.2', { keys: 'list', units: '%' }], ['a', T('t.hurwicz-optimism.388568', 'Hurwicz α (optimism)', 'ハーヴィッツの α（楽観度）'), '0.6', { keys: 'dec' }]],
      ex: [[T('t.store-size.b4e65b', 'Store size', '店の大きさ'), { m: '50 30 -10\n35 25 15\n20 20 20', names: T('t.big-small-none.0fb8f2', 'Big Small None', '大 小 なし'), p: '0.3 0.5 0.2', a: '0.6' }], [T('t.without-probabilities.a1afec', 'Without probabilities', '確率なし'), { m: '80 20 -40\n40 30 0\n10 10 10', names: 'A B C', p: '', a: '0.5' }]],
      hint: T('t.maximax-the-best-of-the-best.689537', 'Maximax: the best of the best cases. Maximin: the best of the worst cases. Laplace: the states equally likely. Hurwicz: α × best + (1 − α) × worst. Minimax regret: the regret is what is lost against the best choice for each state; take the smallest of the largest regrets. With probabilities: the expected value.', 'マクシマックス：最良の場合の最大。マクシミン：最悪の場合の最大。ラプラス：状態を同じ確率とみなす。ハーヴィッツ：α × 最良 + (1 − α) × 最悪。ミニマックスリグレット：状態ごとの最良の案との差（機会損失）の最大値を最小にする。確率が分かっていれば期待値。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v) => {
        const M = matIn(v.m, T('t.payoffs.52030b', 'Payoffs', '利得'));
        if (!M.length) return null;
        const n = M[0].length, names = String(v.names || '').trim().split(/\s+/).filter(Boolean), nm = (i) => names[i] || String.fromCharCode(65 + i);
        const al = opt(v.a) ? rIn(v.a, 'α', { min: 0, max: 1 }) : R(1n, 2n);
        const colMax = Array.from({ length: n }, (z, j) => M.reduce((a, r) => (cmp(r[j], a) > 0 ? r[j] : a), M[0][j]));
        const reg = M.map((r) => r.map((x, j) => sub(colMax[j], x)));
        const maxOf = (r) => r.reduce((a, b) => (cmp(b, a) > 0 ? b : a)), minOf = (r) => r.reduce((a, b) => (cmp(b, a) < 0 ? b : a));
        const crit = [[T('t.maximax.ebb66a', 'Maximax', 'マクシマックス'), M.map(maxOf), 1], [T('t.maximin.be2486', 'Maximin', 'マクシミン'), M.map(minOf), 1], [T('t.laplace.f7c1b0', 'Laplace', 'ラプラス'), M.map((r) => div(r.reduce(add, ZERO), R(BigInt(n)))), 1],
          ['Hurwicz α = ' + rs(al), M.map((r) => add(mul(al, maxOf(r)), mul(sub(ONE, al), minOf(r)))), 1], [T('t.minimax-regret.3a42c4', 'Minimax regret', 'ミニマックスリグレット'), reg.map(maxOf), -1]];
        if (opt(v.p)) {
          const p = rList(v.p, T('t.probabilities.9dabdb', 'Probabilities', '確率'), 8);
          if (p.length !== n) throw SetErr('t.probabilities-are-needed.93a445', '{0} probabilities are needed', '確率は {0} 個です', n);
          if (cmp(p.reduce(add, ZERO), ONE) !== 0) throw SetErr('t.the-probabilities-must-add.1f5b0d', 'The probabilities must add up to 1', '確率の合計を 1 にしてください');
          crit.push([T('t.expected-value.7afd56', 'Expected value', '期待値'), M.map((r) => r.reduce((s, x, j) => add(s, mul(x, p[j])), ZERO)), 1]);
        }
        const pickI = (vals, dir) => { let b = 0; vals.forEach((x, i) => { if (cmp(x, vals[b]) * dir > 0) b = i; }); return vals.map((x, i) => cmp(x, vals[b]) === 0 ? i : -1).filter((i) => i >= 0); };
        const res = crit.map(([lab, vals, dir]) => ({ lab, vals, best: pickI(vals, dir) }));
        const head = [T('t.choice.0682be', 'Choice', '案')].concat(res.map((r) => r.lab));
        const rows = M.map((r, i) => res.length ? [nm(i)].concat(res.map((c) => ({ text: rs(c.vals[i]), class: c.best.includes(i) ? 'it-best' : '' }))) : []);
        const ev = res.find((r) => r.lab === T('t.expected-value.7afd56', 'Expected value', '期待値'));
        const main = ev || res[1];
        return { ans: main.lab + ': ' + main.best.map(nm).join(', '), sub: '(' + rs(main.vals[main.best[0]]) + ')', note: res.map((r) => r.lab + ' → ' + r.best.map(nm).join(', ')).join(' · '),
          steps: [TF('t.regret-table-best-of-each.2f0859', 'Regret table (best of each state minus the payoff): {0}', '機会損失の表（状態ごとの最大 − 利得）：{0}', reg.map((r, i) => nm(i) + ' ' + r.map(rs).join(' ')).join(' / '))],
          blocks: [table(head, rows)], answer: res.map((r) => r.lab + ' → ' + r.best.map(nm).join(', ')).join('; ') };
      } },
    { k: 'tree', label: T('t.decision-tree.14e5c3', 'Decision tree', 'デシジョンツリー'),
      fields: [['t', T('t.branches-name-value-chance.f9e77d', 'Branches: “name: value”, chance “name 0.6: value”; indent the branches below', '枝：「名前: 値」、確率の枝は「名前 0.6: 値」、下の枝は字下げ'), T('t.new-plant-500-boom-0-6-1200.fb84c0', 'New plant: -500\n  Boom 0.6: 1200\n  Slump 0.4: 300\nExtend: -200\n  Boom 0.6: 700\n  Slump 0.4: 400\nNothing: 0', '新工場: -500\n  好況 0.6: 1200\n  不況 0.4: 300\n増設: -200\n  好況 0.6: 700\n  不況 0.4: 400\n何もしない: 0'), { multi: true, rows: 7, keys: 'named' }]],
      ex: [[T('t.plant.612687', 'Plant', '工場'), { t: T('t.new-plant-500-boom-0-6-1200.fb84c0', 'New plant: -500\n  Boom 0.6: 1200\n  Slump 0.4: 300\nExtend: -200\n  Boom 0.6: 700\n  Slump 0.4: 400\nNothing: 0', '新工場: -500\n  好況 0.6: 1200\n  不況 0.4: 300\n増設: -200\n  好況 0.6: 700\n  不況 0.4: 400\n何もしない: 0') }],
        [T('t.two-steps.ec42e6', 'Two steps', '2 段階'), { t: T('t.test-50-good-0-7-launch-300.eb9016', 'Test: -50\n  Good 0.7:\n    Launch: -300\n      Hit 0.6: 900\n      Flop 0.4: 100\n    Stop: 0\n  Bad 0.3: 0\nLaunch now: -300\n  Hit 0.4: 900\n  Flop 0.6: 100', '試作: -50\n  良い 0.7:\n    発売: -300\n      ヒット 0.6: 900\n      不発 0.4: 100\n    中止: 0\n  悪い 0.3: 0\nすぐ発売: -300\n  ヒット 0.4: 900\n  不発 0.6: 100') }]],
      hint: T('t.worked-back-from-the-ends-a.c82f9d', 'Worked back from the ends: a chance node (circle) is the expected value Σ p × value, a decision node (square) takes its best branch. A value on a branch (a cost as −500) is added on the way.', '末端から戻って計算します：確率の節点（○）は期待値 Σ p × 値、意思決定の節点（□）は最もよい枝を選びます。枝の値（費用は −500 のように）は途中で足します。'),
      input: (v) => H.oneLine(v.t),
      compute: async (v) => {
        const root = treeParse(v.t);
        if (!root.kids.length) return null;
        root.name = T('t.decision.7f59a1', 'Decision', '意思決定');
        const steps = [];
        treeEval(root, steps);
        const choice = root.kind === 'd' ? root.best.name : '';
        return { val: H.valueFor(root.ev), ans: (choice ? choice + ': ' : '') + rs(root.ev), sub: T('t.expected-value.117bb7', '(expected value)', '（期待値）'), steps, stepsTitle: T('t.from-the-ends-back.b9f245', 'From the ends back', '末端から順に'), blocks: [treeDraw(root)], answer: (choice ? choice + ' ' : '') + rs(root.ev) };
      } },
    { k: 'eoq', label: T('t.order-quantity-order-point.40ec51', 'Order quantity, order point', '経済的発注量・発注点'),
      fields: [['D', T('t.demand-a-year.e8a98a', 'Annual demand', '年間の需要量'), '12000', { keys: 'dec' }], ['S', T('t.cost-of-an-order.1dd0fb', 'Cost per order', '1 回の発注費'), '5000', { keys: 'dec' }], ['H', T('t.holding-cost-a-unit-a-year.73f53d', 'Annual holding cost per unit', '1 個あたりの年間保管費'), '120', { keys: 'dec' }],
        ['days', T('t.days-a-year-working.b222af', 'Working days per year', '年間の日数（稼働日）'), '240', { keys: 'dec' }], ['L', T('t.lead-time-days.135046', 'Lead time (days)', '調達期間（日）'), '5', { keys: 'dec' }], ['sd', T('t.standard-deviation-of-a-day.9a9b1d', 'Standard deviation of a day’s demand (optional)', '1 日の需要の標準偏差（省略可）'), '8', { keys: 'dec' }], ['svc', T('t.service-level.c25b07', 'Service level', 'サービス率'), '95%', { keys: 'percent' }]],
      ex: [[T('t.parts.e37428', 'Parts', '部品'), { D: '12000', S: '5000', H: '120', days: '240', L: '5', sd: '8', svc: '95%' }], [T('t.no-safety-stock.dec687', 'No safety stock', '安全在庫なし'), { D: '3600', S: '2000', H: '40', days: '360', L: '10', sd: '', svc: '' }]],
      hint: T('t.eoq-2ds-h-the-order-size.0cac3c', 'EOQ = √(2DS ÷ H): the order size where the annual ordering cost DS/Q equals the holding cost HQ/2, and their total is least. Order point = demand per day × lead time + safety stock; safety stock = k × σ × √(lead time), k from the service level (95%: 1.645).', '経済的発注量 EOQ = √(2DS ÷ H)：年間の発注費 DS/Q と保管費 HQ/2 が等しく、合計がいちばん小さくなる発注量。発注点 = 1 日の需要 × 調達期間 + 安全在庫、安全在庫 = k × σ × √調達期間（k はサービス率から、95% なら 1.645）。'),
      input: (v) => 'D ' + v.D + ', S ' + v.S + ', H ' + v.H,
      compute: async (v, ctx) => {
        if (![v.D, v.S, v.H].every(opt)) return null;
        const D = rIn(v.D, 'D', { pos: true }), Sc = rIn(v.S, 'S', { pos: true }), Hc = rIn(v.H, 'H', { pos: true });
        const q2 = div(mul(R(2n), mul(D, Sc)), Hc), qE = await eng('sqrt(' + q2.n + '/' + q2.d + ')');
        if (ctx.stale() || !qE) return null;
        const Qv = Number(qE.v), cost = num(D) * num(Sc) / Qv + num(Hc) * Qv / 2;
        const steps = [TF('t.eoq-2.473e6b', 'EOQ = √(2 × {0} × {1} ÷ {2}) = √{3} = {4}', 'EOQ = √(2 × {0} × {1} ÷ {2}) = √{3} = {4}', rs(D), rs(Sc), rs(Hc), rs(q2), show(qE.v, qE.approx)), TF('t.orders-a-year-d-q-yearly.acc6fa', 'Orders a year D ÷ Q = {0}; annual cost DS/Q + HQ/2 = {1}', '年間の発注回数 D ÷ Q = {0}、年間費用 DS/Q + HQ/2 = {1}', S(num(D) / Qv), S(cost))];
        let note = '';
        if (opt(v.days) && opt(v.L)) {
          const days = rIn(v.days, T('t.days.f6bb0f', 'Days', '日数'), { pos: true }), L = rIn(v.L, T('t.lead-time.5ba069', 'Lead time', '調達期間'), { min: 0 }), d = div(D, days);
          let ss = 0, ssT = '';
          if (opt(v.sd) && opt(v.svc)) { const sd = num(rIn(v.sd, 'σ', { min: 0 })), sv = num(rIn(v.svc, T('t.service-level.c25b07', 'Service level', 'サービス率'), { min: 0.5, max: 0.999999 })), k = invPhi(sv); ss = k * sd * Math.sqrt(num(L)); ssT = TF('t.safety-stock-k-for.83f22c', 'Safety stock = {0} × {1} × √{2} = {3} (k for {4})', '安全在庫 = {0} × {1} × √{2} = {3}（{4} の k）', S(k, 4), S(sd), rs(L), S(ss, 4), pc(sv)); steps.push(ssT); }
          const op = num(d) * num(L) + ss;
          steps.push(TF('t.order-point.1abedf', 'Order point = {0} × {1} + {2} = {3}', '発注点 = {0} × {1} + {2} = {3}', rs(d), rs(L), S(ss, 4), S(op, 6)));
          note = TF('t.order-point-a-day.8bbc8d', 'Order point {0} ({1} a day)', '発注点 {0}（1 日 {1}）', S(op, 6), rs(d));
        }
        const pts = [], pa = [], pb = [];
        for (let k = 1; k <= 60; k++) { const q = Qv * 3 * k / 60; pts.push([q, num(D) * num(Sc) / q + num(Hc) * q / 2]); pa.push([q, num(D) * num(Sc) / q]); pb.push([q, num(Hc) * q / 2]); }
        return { val: H.valueFor(qE), ans: 'EOQ = ' + show(qE.v, qE.approx), sub: TF('t.yearly-cost.db5d97', '(annual cost {0})', '（年間費用 {0}）', S(cost)), note, steps,
          blocks: [chart([{ pts, c: 2, label: T('t.total.5a537e', 'total', '合計') }, { pts: pa, c: 4, label: T('t.ordering.428ac4', 'ordering', '発注費') }, { pts: pb, c: 6, label: T('t.holding.329bb6', 'holding', '保管費') }, { pts: [[Qv, cost]], marks: true, noline: true, c: 6 }], { y0: 0, y1: cost * 2.5, x0: 0, xl: 'Q', aria: T('t.costs-against-the-order-size.1367bb', 'Costs against the order size', '発注量と費用') })],
          answer: 'EOQ ' + eqv(show(qE.v, qE.approx)) + (note ? '; ' + note : '') };
      } },
    { k: 'abc', label: T('t.abc-analysis.b8c1ef', 'ABC analysis', 'ABC 分析'),
      fields: [['x', T('t.items-name-and-value-a-line.e2d778', 'Items: a name and a value per line', '品目：名前と値（1 行に 1 つ）'), 'P01 4200\nP02 2600\nP03 1500\nP04 700\nP05 450\nP06 300\nP07 150\nP08 100', { multi: true, rows: 6, keys: 'named' }], ['cut', T('t.limits-of-a-and-b.48dab7', 'Limits of A and B (%)', 'A と B の境（%）'), '70 90', { keys: 'list' }]],
      ex: [[T('t.eight-items.89b838', 'Eight items', '8 品目'), { x: 'P01 4200\nP02 2600\nP03 1500\nP04 700\nP05 450\nP06 300\nP07 150\nP08 100', cut: '70 90' }], [T('t.limits-80-95.33fd64', 'Limits 80/95', '境 80/95'), { x: 'Bolts 520\nNuts 80\nWashers 45\nScrews 300\nRivets 30\nPins 25', cut: '80 95' }]],
      hint: T('t.sorted-by-value-from-the.ceb57f', 'Sorted by value from the largest, with the cumulative share: A up to the first limit (the few that matter most), B up to the second, C the rest. The Pareto chart shows the bars and the cumulative line.', '値の大きい順に並べて累積比率を求め、最初の境までを A（重要な少数）、次の境までを B、残りを C とします。パレート図に棒と累積の線を描きます。'),
      input: (v) => H.oneLine(v.x).slice(0, 80),
      compute: async (v) => {
        const L = abcItems(v.x);
        if (!L.length) return null;
        const cut = rList(v.cut || '70 90', TC('border', 't.limits.61a0ae', 'Limits', '境'), 2).map((x) => num(x) / 100);
        if (cut.length !== 2 || !(cut[0] > 0 && cut[0] < cut[1] && cut[1] <= 1)) throw SetErr('t.limits-two-percentages-the.b40306', 'Limits: two percentages, the first smaller (70 90)', '境は % を 2 つ、最初を小さく（70 90）');
        const s = L.slice().sort((a, b) => cmp(b.v, a.v)), tot = s.reduce((t, x) => add(t, x.v), ZERO);
        if (isZ(tot)) throw SetErr('t.the-values-add-up-to-0.a1e54e', 'The values add up to 0', '値の合計が 0 です');
        let cum = ZERO; const cnt = { A: [0, ZERO], B: [0, ZERO], C: [0, ZERO] };
        // (by the cumulative share of the item itself; the first item is A in any case)
        const rows = s.map((x, i) => { cum = add(cum, x.v); const sh = num(cum) / num(tot); const cl = i === 0 || sh <= cut[0] + 1e-12 ? 'A' : sh <= cut[1] + 1e-12 ? 'B' : 'C'; cnt[cl][0]++; cnt[cl][1] = add(cnt[cl][1], x.v); return [String(i + 1), x.name, rs(x.v), pcR(div(x.v, tot)), pcR(div(cum, tot)), cl]; });
        const bars = s.slice(0, 40).map((x, i) => [i + 0.5, num(x.v) / num(tot) * 100, Math.max(2, 260 / Math.min(40, s.length) - 2), rows[i][5] === 'A' ? 'a' : rows[i][5] === 'B' ? 'b' : 'c']);
        const line = [[0, 0]].concat(rows.slice(0, 40).map((r, i) => [i + 1, num(s.slice(0, i + 1).reduce((t, x) => add(t, x.v), ZERO)) / num(tot) * 100]));
        const sum = ['A', 'B', 'C'].map((c) => c + ': ' + cnt[c][0] + ' (' + pcR(div(cnt[c][1], tot)) + ')').join(' · ');
        return { ans: sum, sub: TF('t.total.debd8d', '(total {0})', '（合計 {0}）', rs(tot)), note: TF('t.a-the-items-whose-cumulative.1361ef', 'A: the items whose cumulative share is up to {0}, B: up to {1}, C: the rest', 'A：累積構成比が {0} までの品目、B：{1} まで、C：残り', pc(cut[0], 3), pc(cut[1], 3)) + (s.length > 40 ? ' · ' + TF('t.the-first-drawn.855178', 'The first {0} drawn', '最初の {0} 件を描いています', 40) : ''),
          blocks: [chart([{ pts: line, c: 6, marks: s.length <= 20 }], { x0: 0, x1: Math.min(40, s.length), y0: 0, y1: 100, yl: '%', bars, aria: T('t.pareto-chart.4cc0f3', 'Pareto chart', 'パレート図') }), table(['#', T('t.item.ecdda5', 'Item', '品目'), T('t.value.8dce17', 'Value', '値'), TC('part', 't.share.09ca55', 'Share', '構成比'), T('t.cumulative.ae6ade', 'Cumulative', '累積'), T('t.class.41ff35', 'Class', '区分')], rows.slice(0, 200))].concat(s.length > 200 ? [el('div', { class: 'it-note', text: TF('t.the-first-of-rows-shown-all.9087d1', 'The first {0} of {1} rows shown (all in the table copy)', '{1} 行のうち最初の {0} 行を表示（表としてコピーにはすべて）', 200, s.length) })] : []),
          answer: 'ABC: ' + sum, table: { head: ['#', T('t.item.ecdda5', 'Item', '品目'), T('t.value.8dce17', 'Value', '値'), TC('part', 't.share.09ca55', 'Share', '構成比'), T('t.cumulative.ae6ade', 'Cumulative', '累積'), T('t.class.41ff35', 'Class', '区分')], rows, title: 'ABC' } };
      } },
    { k: 'three', label: T('t.three-point-estimate.b36e91', 'Three-point estimate', '三点見積り'),
      fields: [['x', T('t.tasks-name-optimistic-most.bef5f3', 'Tasks: name, optimistic, most likely, pessimistic', '作業：名前、楽観値、最頻値、悲観値'), 'Design 4 6 10\nBuild 8 12 22\nTest 3 5 9', { multi: true, rows: 4, keys: 'named' }], ['due', T('t.due-to-find-the-probability.7ed4eb', 'Deadline (to find the probability, optional)', '期限（確率を求める、省略可）'), '26', { keys: 'dec' }]],
      ex: [[T('t.three-tasks.7fbfe5', 'Three tasks', '3 作業'), { x: 'Design 4 6 10\nBuild 8 12 22\nTest 3 5 9', due: '26' }], [T('t.one-task.5a055f', 'One task', '1 作業'), { x: 'Migration 2 4 12', due: '6' }]],
      hint: T('t.the-expected-time-pert-te-o.ffdd77', 'The expected time (PERT) te = (O + 4M + P) ÷ 6 and the standard deviation σ = (P − O) ÷ 6. Along a path the times add and the variances add: σ = √Σσ². The probability to finish by the due time: normal distribution of (due − Σte) ÷ σ. For the critical path of a network: the PERT tool.', '期待値（PERT）te = (O + 4M + P) ÷ 6、標準偏差 σ = (P − O) ÷ 6。経路に沿って時間を足し、分散も足します：σ = √Σσ²。期限までに終わる確率は (期限 − Σte) ÷ σ の正規分布から。ネットワークのクリティカルパスは PERT の道具で求められます。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v, ctx) => {
        const L = H.lines(v.x, 200).map((l, i) => { const t = l.split(/\s+/); const nums = []; while (t.length && nums.length < 3 && /^[\d.,]+$/.test(t[t.length - 1])) nums.unshift(t.pop()); if (nums.length !== 3) throw SetErr('t.line-a-name-and-three-times.9fcee3', 'Line {0}: a name and three times (O M P)', '{0} 行目：名前と 3 つの時間（O M P）', i + 1); const [o, m, p] = nums.map((x) => rIn(x, T('t.time.6c82e6', 'Time', '時間'), { min: 0 })); if (cmp(o, m) > 0 || cmp(m, p) > 0) throw SetErr('t.line-o-m-p.ea8791', 'Line {0}: O ≤ M ≤ P', '{0} 行目：O ≤ M ≤ P にしてください', i + 1); return { name: t.join(' ') || '#' + (i + 1), o, m, p }; });
        if (!L.length) return null;
        let te = ZERO, va = ZERO;
        const rows = L.map((x) => { const e = div(add(add(x.o, mul(R(4n), x.m)), x.p), R(6n)), sd = div(sub(x.p, x.o), R(6n)); x.te = e; te = add(te, e); va = add(va, mul(sd, sd)); return [x.name, rs(x.o), rs(x.m), rs(x.p), rs(e), rs(sd)]; });
        const sdT = Math.sqrt(num(va));
        const steps = L.map((x) => TF('t.4-6.0bcc19', '{0}: ({1} + 4 × {2} + {3}) ÷ 6 = {4}', '{0}：({1} + 4 × {2} + {3}) ÷ 6 = {4}', x.name, rs(x.o), rs(x.m), rs(x.p), rs(div(add(add(x.o, mul(R(4n), x.m)), x.p), R(6n)))));
        steps.push(TF('t.total.27338a', 'Total {0}; σ = √({1}) = {2}', '合計 {0}、σ = √({1}) = {2}', rs(te), rs(va), S(sdT)));
        let note = '', dueN = null;
        if (opt(v.due)) { const due = num(rIn(v.due, T('t.due.145caf', 'Deadline', '期限'))); dueN = due; const z = sdT > 0 ? (due - num(te)) / sdT : (due >= num(te) ? Infinity : -Infinity); note = TF('t.by-z-probability.524f40', 'By {0}: z = {1}, probability {2}', '{0} までに終わる確率：z = {1}、{2}', S(due), Number.isFinite(z) ? S(z, 4) : z > 0 ? '+∞' : '−∞', pc(Phi(z), 4)); steps.push(note); }
        rows.push([T('t.total.b25928', 'Total', '合計'), '', '', '', rs(te), S(sdT)]);
        const teT = 'te = ' + rs(te) + (rDecStr(te) === null ? ' ≈ ' + S(num(te), 6).replace(/^≈ /, '') : '');
        const lrows = rows.map((r, i) => lkRow(i < L.length ? 't' + i : 'te', r));
        return { val: H.valueFor(te), ans: el('span', { 'data-lk': 'te', tabindex: '0', text: teT }), sub: '(σ = ' + S(sdT) + ')', note, steps, blocks: [threeDraw(L, te, sdT, dueN, ctx), table([T('t.task.7bb0dd', 'Task', '作業'), 'O', 'M', 'P', 'te', 'σ'], lrows)],
          answer: 'te = ' + rs(te) + ', σ = ' + S(sdT) + (note ? '; ' + note : ''), table: { head: [T('t.task.7bb0dd', 'Task', '作業'), 'O', 'M', 'P', 'te', 'σ'], rows, title: T('t.three-point-estimate.b36e91', 'Three-point estimate', '三点見積り') } };
      } },
    { k: 'evm', label: 'EVM',
      fields: [['bac', T('t.budget-at-completion-bac.4e16c3', 'Budget at completion BAC', '完成時総予算 BAC'), '1000', { keys: 'dec' }], ['pv', T('t.planned-value-pv.5fdac4', 'Planned value PV', '計画価値 PV'), '400', { keys: 'list' }], ['ev', T('t.earned-value-ev.9ebeb0', 'Earned value EV', '出来高 EV'), '350', { keys: 'list' }], ['ac', T('t.actual-cost-ac.9d8ea1', 'Actual cost AC', '実コスト AC'), '420', { keys: 'list' }]],
      ex: [[T('t.late-and-over.658af0', 'Behind, over budget', '遅れ・超過'), { bac: '1000', pv: '400', ev: '350', ac: '420' }], [T('t.ahead-and-under.6d4c47', 'Ahead, under budget', '先行・節約'), { bac: '2000', pv: '800', ev: '900', ac: '750' }],
        [T('t.monthly-reports.4c50fc', 'Monthly reports', '月ごとの報告'), { bac: '1200', pv: '100 250 450 700 950 1200', ev: '90 220 380', ac: '110 260 450' }]],
      hint: T('t.sv-ev-pv-negative-behind.ae88dd', 'SV = EV − PV (negative: behind schedule), CV = EV − AC (negative: over budget); SPI = EV ÷ PV, CPI = EV ÷ AC (below 1: worse). Forecast at completion EAC = BAC ÷ CPI (the same efficiency to the end); ETC = EAC − AC; VAC = BAC − EAC; TCPI = (BAC − EV) ÷ (BAC − AC) (the efficiency needed from now). PV, EV and AC can also be lists, a cumulative value for each period: PV to the planned end, EV and AC up to today.', 'SV = EV − PV（負なら遅れ）、CV = EV − AC（負なら超過）、SPI = EV ÷ PV、CPI = EV ÷ AC（1 未満なら悪い）。完成時総コスト見積り EAC = BAC ÷ CPI（同じ効率が続く場合）、ETC = EAC − AC、VAC = BAC − EAC、TCPI = (BAC − EV) ÷ (BAC − AC)（これから必要な効率）。PV・EV・AC は、期間ごとの累計の値を並べてもかまいません：PV は計画の終わりまで、EV と AC は今日まで。'),
      input: (v) => 'BAC ' + v.bac + ', PV ' + H.oneLine(v.pv) + ', EV ' + H.oneLine(v.ev) + ', AC ' + H.oneLine(v.ac),
      compute: async (v) => {
        if (![v.bac, v.pv, v.ev, v.ac].every(opt)) return null;
        const bac = rIn(v.bac, 'BAC', { pos: true }), pvL = rList(v.pv, 'PV', 120, true), evL = rList(v.ev, 'EV', 120, true), acL = rList(v.ac, 'AC', 120, true);
        if (evL.length !== acL.length) throw SetErr('t.ev-and-ac-need-as-many.4d7932', 'EV and AC need as many values (one for each period up to today)', 'EV と AC の値の数をそろえてください（今日までの期間ごとに 1 つ）');
        if (pvL.length < evL.length) throw SetErr('t.pv-needs-at-least-as-many.9c6245', 'PV needs at least as many values as EV (up to today, then the plan)', 'PV の値は EV と同じ数以上にしてください（今日まで、その先は計画）');
        if (pvL.concat(evL, acL).some((x) => x.n < 0n)) throw SetErr('t.at-least.814e2a', '{0}: at least {1}', '{0}：{1} 以上にしてください', 'PV, EV, AC', '0');
        const k = evL.length, pv = pvL[k - 1], ev = evL[k - 1], ac = acL[k - 1];
        if (isZ(pv)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', 'PV');
        if (isZ(ac)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', 'AC');
        const sv = sub(ev, pv), cv = sub(ev, ac), spi = div(ev, pv), cpi = div(ev, ac);
        if (isZ(ev)) throw SetErr('t.ev-is-0-nothing-done-yet.3c9c1a', 'EV is 0: nothing done yet', 'EV が 0 です（まだ出来高がありません）');
        const eac = div(bac, cpi), etc = sub(eac, ac), vac = sub(bac, eac), tcpi = cmp(bac, ac) !== 0 ? div(sub(bac, ev), sub(bac, ac)) : null;
        const sch = sv.n < 0n ? T('t.behind-schedule.a69cbe', 'behind schedule', 'スケジュール遅れ') : sv.n > 0n ? T('t.ahead-of-schedule.8bb785', 'ahead of schedule', 'スケジュールより先行') : T('t.on-schedule.57c69e', 'on schedule', 'スケジュールどおり'), bud = cv.n < 0n ? T('t.over-budget.ac154d', 'over budget', 'コスト超過') : cv.n > 0n ? T('t.under-budget.b5cf71', 'under budget', 'コスト節約') : T('t.on-budget.6e106a', 'on budget', '予算どおり');
        const rows = [['SV = EV − PV', rs(sv)], ['CV = EV − AC', rs(cv)], ['SPI = EV ÷ PV', rsD(spi)], ['CPI = EV ÷ AC', rsD(cpi)], ['EAC = BAC ÷ CPI', rsD(eac)], ['ETC = EAC − AC', rsD(etc)], ['VAC = BAC − EAC', rsD(vac)], ['TCPI', tcpi ? rsD(tcpi) : '—'], ['EAC = AC + (BAC − EV)', rs(add(ac, sub(bac, ev)))]];
        const lks = ['sv', 'cv', 'sv', 'cv', 'eac', 'eac', 'eac', '', 'eac2'];
        const lrows = rows.map((r, i) => (lks[i] ? lkRow(lks[i], r) : r));
        const ansN = el('span', {}, el('span', { 'data-lk': 'sv', tabindex: '0', text: sch }), ', ', el('span', { 'data-lk': 'cv', tabindex: '0', text: bud }));
        return { ans: ansN, sub: '(SPI = ' + rsD(spi) + ', CPI = ' + rsD(cpi) + ')', note: TF('t.forecast-at-completion-eac.01e8ae', 'Forecast at completion EAC = {0} (VAC = {1})', '完成時の見積り EAC = {0}（VAC = {1}）', rsD(eac), rsD(vac)),
          steps: [TF('t.sv-cv.06002c', 'SV = {0} − {1} = {2}; CV = {0} − {3} = {4}', 'SV = {0} − {1} = {2}、CV = {0} − {3} = {4}', rs(ev), rs(pv), rs(sv), rs(ac), rs(cv)), TF('t.spi-cpi.c829aa', 'SPI = {0} ÷ {1} = {2}; CPI = {0} ÷ {3} = {4}', 'SPI = {0} ÷ {1} = {2}、CPI = {0} ÷ {3} = {4}', rs(ev), rs(pv), rsD(spi), rs(ac), rsD(cpi)), TF('t.eac.548266', 'EAC = {0} ÷ {1} = {2}', 'EAC = {0} ÷ {1} = {2}', rs(bac), rsD(cpi), rsD(eac))],
          blocks: [evmDraw({ bac, pvL, evL, acL, eac, spi: num(spi), sv, cv }), table([T('t.measure.d4fd0a', 'Measure', '指標'), T('t.value.8dce17', 'Value', '値')], lrows)],
          answer: 'SPI ' + rsD(spi) + ', CPI ' + rsD(cpi) + ', EAC ' + rsD(eac), table: { head: [T('t.measure.d4fd0a', 'Measure', '指標'), T('t.value.8dce17', 'Value', '値')], rows, title: 'EVM' } };
      } },
    { k: 'fp', label: T('t.function-points.d4679a', 'Function points', 'ファンクションポイント'),
      fields: [['x', T('t.counts-a-line-type-low.f25736', 'Counts per line: type, low, average, high (EI EO EQ ILF EIF)', '1 行に種類と 低・中・高 の個数（EI EO EQ ILF EIF）'), 'EI 3 2 1\nEO 2 3 0\nEQ 4 1 0\nILF 2 1 0\nEIF 1 0 0', { multi: true, rows: 5, keys: 'fpoints' }],
        ['tdi', T('t.total-degree-of-influence-0.683e10', 'Total degree of influence (0–70, or the 14 values; optional)', '影響度の合計（0〜70、または 14 個の値、省略可）'), '42', { keys: 'list' }], ['prod', T('t.fp-a-person-month-optional.9e8c4f', 'FP per person-month (optional)', '1 人月あたりの FP（省略可）'), '10', { keys: 'dec' }]],
      ex: [[T('t.small-system.0021c1', 'Small system', '小さなシステム'), { x: 'EI 3 2 1\nEO 2 3 0\nEQ 4 1 0\nILF 2 1 0\nEIF 1 0 0', tdi: '42', prod: '10' }], [T('t.japanese-names.24ab32', 'Japanese names', '日本語の名前'), { x: '外部入力 5 0 0\n外部出力 3 0 0\n内部論理ファイル 2 0 0', tdi: '3 3 2 4 1 0 5 3 2 3 4 1 2 4', prod: '' }]],
      hint: T('t.unadjusted-fp-count-weight.f17a6d', 'Unadjusted FP = Σ count × weight (IFPUG: EI 3/4/6, EO 4/5/7, EQ 3/4/6, ILF 7/10/15, EIF 5/7/10 for low/average/high). The value adjustment factor VAF = 0.65 + 0.01 × the total degree of influence of the 14 characteristics (each 0–5); FP = UFP × VAF.', '未調整 FP = Σ 個数 × 重み（IFPUG：低・中・高で EI 3/4/6、EO 4/5/7、EQ 3/4/6、ILF 7/10/15、EIF 5/7/10）。調整係数 VAF = 0.65 + 0.01 × 14 の一般システム特性の影響度の合計（各 0〜5）、FP = UFP × VAF。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        let ufp = 0; const rows = [], terms = [], subT = {}, lks = [];
        for (const [i, l] of H.lines(v.x, 20).entries()) {
          const t = l.split(/\s+/); let ty = t[0].toUpperCase(); if (FP_NAMES[t[0]]) ty = FP_NAMES[t[0]];
          if (!FP_W[ty]) throw SetErr('t.line-the-type-is-ei-eo-eq.091591', 'Line {0}: the type is EI, EO, EQ, ILF or EIF', '{0} 行目：種類は EI・EO・EQ・ILF・EIF です', i + 1);
          const c = t.slice(1).map((x) => countIn(x, ty, { min: 0, max: 100000 }));
          if (!c.length || c.length > 3) throw SetErr('t.line-one-to-three-counts-low.8dfa08', 'Line {0}: one to three counts (low, average, high)', '{0} 行目：個数は 1〜3 個（低・中・高）', i + 1);
          while (c.length < 3) c.push(0);
          const sub_ = c.reduce((s, x, j) => s + x * FP_W[ty][j], 0); ufp += sub_; subT[ty] = (subT[ty] || 0) + sub_; lks.push('fp' + ty);
          rows.push([ty].concat(c.map((x, j) => x + ' × ' + FP_W[ty][j]), [String(sub_)]));
          terms.push(ty + ' ' + sub_);
        }
        if (!rows.length) return null;
        const steps = [TF('t.ufp.b9598f', 'UFP = {0} = {1}', 'UFP = {0} = {1}', terms.join(' + '), ufp)];
        let fp = R(BigInt(ufp)), note = '', vafR = null;
        if (opt(v.tdi)) {
          const parts = rList(v.tdi, T('t.degree-of-influence.af4de8', 'Degree of influence', '影響度'), 14);
          if (parts.length !== 1 && parts.length !== 14) throw SetErr('t.the-total-0-70-or-the-14.b06991', 'The total (0–70) or the 14 values', '合計（0〜70）か 14 個の値です');
          if (parts.length === 14 && parts.some((x) => num(x) < 0 || num(x) > 5 || x.d !== 1n)) throw SetErr('t.each-characteristic-from-0.d9bba8', 'Each characteristic from 0 to 5', '各特性は 0〜5 です');
          const tdi = parts.reduce(add, ZERO);
          if (num(tdi) < 0 || num(tdi) > 70) throw SetErr('t.the-total-degree-of.34478c', 'The total degree of influence is 0 to 70', '影響度の合計は 0〜70 です');
          const vaf = add(R(65n, 100n), div(tdi, R(100n)));
          fp = mul(fp, vaf); vafR = vaf;
          steps.push(TF('t.vaf-0-65-0-01-fp.4198d2', 'VAF = 0.65 + 0.01 × {0} = {1}; FP = {2} × {1} = {3}', 'VAF = 0.65 + 0.01 × {0} = {1}、FP = {2} × {1} = {3}', rs(tdi), rs(vaf), ufp, rs(fp)));
        }
        if (opt(v.prod)) { const pr = rIn(v.prod, T('t.productivity.e14046', 'Productivity', '生産性'), { pos: true }); note = TF('t.effort-person-months.b542ea', 'Effort {0} ÷ {1} = {2} person-months', '工数 {0} ÷ {1} = {2} 人月', rs(fp), rs(pr), rsD(div(fp, pr))); steps.push(note); }
        const head = [T('t.type.3deb74', 'Type', '種類'), T('t.low.a12494', 'Low', '低'), TC('grade', 't.average.15f86c', 'Average', '中'), T('t.high.b1a595', 'High', '高'), T('t.subtotal.97f735', 'Subtotal', '小計')];
        return { val: H.valueFor(fp), ans: el('span', { 'data-lk': 'fpA', tabindex: '0', text: 'FP = ' + rs(fp) }), sub: '(UFP = ' + ufp + ')', note, steps, blocks: [fpDraw(subT, ufp, vafR, fp), table(head, rows.map((r, i) => lkRow(lks[i], r)))],
          answer: 'FP = ' + rs(fp) + ' (UFP ' + ufp + ')', table: { head, rows, title: T('t.function-points.d4679a', 'Function points', 'ファンクションポイント') } };
      } },
    { k: 'cocomo', label: 'COCOMO',
      fields: [['kloc', T('t.size-kloc-thousands-of-lines.f93cac', 'Size (KLOC, thousands of lines)', '規模（KLOC、千行）'), '32', { keys: 'dec' }], ['mode', T('t.kind-of-project.f22a3d', 'Kind of project', 'プロジェクトの種類'), 'org', { pick: [['org', T('t.organic.82f86e', 'Organic', '組織型')], ['semi', T('t.semi-detached.5722ea', 'Semi-detached', '半組込み型')], ['emb', T('t.embedded.0fd17b', 'Embedded', '組込み型')]] }], ['eaf', T('t.effort-multiplier-eaf-1.eebbbc', 'Effort multiplier EAF (1 = basic)', '工数乗数 EAF（1 = 基本）'), '1', { keys: 'dec' }]],
      ex: [['32 KLOC', { kloc: '32', mode: 'org', eaf: '1' }], [T('t.embedded.0fd17b', 'Embedded', '組込み型'), { kloc: '50', mode: 'emb', eaf: '1.15' }]],
      hint: T('t.basic-cocomo-effort-e-a-kloc.05ef8b', 'Basic COCOMO: effort E = a × KLOC^b person-months (× EAF), time T = 2.5 × E^d months, people = E ÷ T. Organic a = 2.4, b = 1.05, d = 0.38; semi-detached 3.0, 1.12, 0.35; embedded 3.6, 1.20, 0.32. A rough estimate from the size.', '基本 COCOMO：工数 E = a × KLOC^b 人月（× EAF）、期間 T = 2.5 × E^d か月、要員 = E ÷ T。組織型 a = 2.4、b = 1.05、d = 0.38、半組込み型 3.0・1.12・0.35、組込み型 3.6・1.20・0.32。規模からの大まかな見積りです。'),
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
          rows.push({ cells: [{ org: T('t.organic.82f86e', 'Organic', '組織型'), semi: T('t.semi-detached.5722ea', 'Semi-detached', '半組込み型'), emb: T('t.embedded.0fd17b', 'Embedded', '組込み型') }[key], S(r.E, 5), S(r.T, 4), S(r.E / r.T, 3)], cls: key === v.mode ? 'it-ok' : '' });
        }
        const r = mine;
        return { val: H.valueFor(r.E), ans: TF('t.effort-person-months.b004a3', 'Effort {0} person-months', '工数 {0} 人月', S(r.E, 5)), sub: TF('t.time-months-people.5d4ba2', '(time {0} months, {1} people)', '（期間 {0} か月、{1} 人）', S(r.T, 4), S(r.E / r.T, 3)), note: TF('t.productivity-lines-a-person.f7697e', 'Productivity {0} lines per person-month', '生産性 {0} 行/人月', S(k * 1000 / r.E, 4)),
          steps: [TF('t.e.9d50ed', 'E = {0} × {1}^{2}{3} = {4}', 'E = {0} × {1}^{2}{3} = {4}', r.a, S(k), r.b, eaf !== 1 ? ' × ' + S(eaf) : '', show(r.Ev.v, true)), TF('t.t-2-5.1ab420', 'T = 2.5 × {0}^{1} = {2}', 'T = 2.5 × {0}^{1} = {2}', S(r.E, 6), r.d, show(r.Tv.v, true))],
          blocks: [table([T('t.kind.e00ac2', 'Kind', '種類'), T('t.person-months.448ea6', 'Person-months', '人月'), T('t.months.200dcd', 'Months', 'か月'), T('t.people.b37554', 'People', '人')], rows)], answer: 'COCOMO ' + S(k) + ' KLOC: E ≈ ' + S(r.E, 5) + ' PM, T ≈ ' + S(r.T, 4) + ' months' };
      } },
    { k: 'bep', label: T('t.break-even-point.2c8738', 'Break-even point', '損益分岐点'),
      fields: [['by', T('t.given-as.a9e1ce', 'Given as', '与え方'), 'total', { pick: [['total', T('t.totals.65222d', 'Totals', '総額')], ['unit', T('t.a-unit.9cfd74', 'Per unit', '1 個あたり')]] }], ['s', T('t.sales-or-the-price-of-a-unit.306a2b', 'Sales (or the price per unit)', '売上高（または 1 個の価格）'), '5000', { keys: 'dec' }], ['v', T('t.variable-costs-or-of-a-unit.3657fa', 'Variable costs (or per unit)', '変動費（または 1 個の変動費）'), '3000', { keys: 'dec' }],
        ['f', T('t.fixed-costs.39e43a', 'Fixed costs', '固定費'), '1500', { keys: 'dec' }], ['q', T('t.units-sold-for-a-unit.fcd22d', 'Units sold (when given per unit)', '販売数（1 個あたりのとき）'), '', { keys: 'dec' }], ['tp', T('t.target-profit-optional.9d170e', 'Target profit (optional)', '目標利益（省略可）'), '800', { keys: 'dec' }]],
      ex: [[T('t.totals.65222d', 'Totals', '総額'), { by: 'total', s: '5000', v: '3000', f: '1500', q: '', tp: '800' }], [T('t.a-unit.9cfd74', 'Per unit', '1 個あたり'), { by: 'unit', s: '1200', v: '700', f: '400000', q: '1000', tp: '' }], [T('t.below-break-even.017668', 'Below break-even', '損益分岐点未満'), { by: 'total', s: '3000', v: '2100', f: '1200', q: '', tp: '' }]],
      hint: T('t.contribution-margin-sales.637ab7', 'Contribution margin = sales − variable costs; its ratio = CM ÷ sales. Break-even sales = fixed costs ÷ CM ratio (= F ÷ (1 − V/S)); in units F ÷ (price − variable cost per unit). Margin of safety = (sales − break-even) ÷ sales. Sales for a target profit = (F + profit) ÷ CM ratio.', '限界利益 = 売上高 − 変動費、限界利益率 = 限界利益 ÷ 売上高。損益分岐点売上高 = 固定費 ÷ 限界利益率（= F ÷ (1 − V/S)）、数量では F ÷ (価格 − 1 個の変動費)。安全余裕率 = (売上高 − 損益分岐点) ÷ 売上高。目標利益の売上高 = (F + 利益) ÷ 限界利益率。'),
      input: (v) => (v.by === 'unit' ? 'p ' + v.s + ', v ' + v.v + ', F ' + v.f + ', q ' + v.q : 'S ' + v.s + ', V ' + v.v + ', F ' + v.f),
      compute: async (v) => {
        if (![v.s, v.v, v.f].every(opt)) return null;
        const unit = v.by === 'unit';
        const s0 = rIn(v.s, unit ? T('t.price.3e8248', 'Price', '価格') : T('t.sales.d0edfb', 'Sales', '売上高'), { pos: true }), v0 = rIn(v.v, T('t.variable-costs.b98def', 'Variable costs', '変動費'), { min: 0 }), F = rIn(v.f, T('t.fixed-costs.39e43a', 'Fixed costs', '固定費'), { min: 0 });
        if (cmp(v0, s0) >= 0) throw SetErr('t.variable-costs-must-be-less.70d707', 'Variable costs must be less than sales: no break-even', '変動費が売上高以上です（損益分岐点はありません）');
        const ratio = div(sub(s0, v0), s0), bepS = div(F, ratio);
        const steps = [TF('t.cm-ratio.92d891', 'CM ratio = ({0} − {1}) ÷ {0} = {2}', '限界利益率 = ({0} − {1}) ÷ {0} = {2}', rs(s0), rs(v0), rsD(ratio)), TF('t.break-even-sales.e87b5b', 'Break-even sales = {0} ÷ {1} = {2}', '損益分岐点売上高 = {0} ÷ {1} = {2}', rs(F), rsD(ratio), rsD(bepS))];
        const notes = [];
        let S0 = s0, V0 = v0, bepQ = null;
        if (unit) {
          bepQ = div(F, sub(s0, v0));
          steps.push(TF('t.units.91d5e3', 'Units = {0} ÷ ({1} − {2}) = {3}', '数量 = {0} ÷ ({1} − {2}) = {3}', rs(F), rs(s0), rs(v0), rsD(bepQ)));
          if (opt(v.q)) { const q = rIn(v.q, TC('quantity', 't.units.127482', 'Units', '数量'), { min: 0 }); S0 = mul(s0, q); V0 = mul(v0, q); } else S0 = null;
        }
        if (S0) {
          const cm = sub(S0, V0), prof = sub(cm, F), mos = isZ(S0) ? null : div(sub(S0, bepS), S0);
          steps.push(TF('t.contribution-margin-profit.44bf26', 'Contribution margin = {0} − {1} = {2}; profit = {2} − {3} = {4}', '限界利益 = {0} − {1} = {2}、営業利益 = {2} − {3} = {4}', rs(S0), rs(V0), rs(cm), rs(F), rs(prof)), TF('t.margin-of-safety.30ce43', 'Margin of safety = ({0} − {1}) ÷ {0} = {2}', '安全余裕率 = ({0} − {1}) ÷ {0} = {2}', rs(S0), rsD(bepS), mos ? pc(num(mos), 5) : '—'));
          notes.push(TF('t.profit-margin-of-safety.0f066f', 'Profit {0}, margin of safety {1}', '営業利益 {0}、安全余裕率 {1}', rs(prof), mos ? pc(num(mos), 5) : '—'));
        }
        if (opt(v.tp)) { const tp = rIn(v.tp, T('t.target-profit.4cee8f', 'Target profit', '目標利益')); const need = div(add(F, tp), ratio); notes.push(TF('t.sales-for-a-profit-of.ffed51', 'Sales for a profit of {0}: {1}', '利益 {0} に必要な売上高：{1}', rs(tp), rsD(need))); steps.push(TF('t.x.666243', '({0} + {1}) ÷ {2} = {3}', '({0} + {1}) ÷ {2} = {3}', rs(F), rs(tp), rsD(ratio), rsD(need))); }
        const xmax = Math.max(num(bepS) * 1.8, S0 ? num(S0) * 1.2 : 0), vr = num(v0) / num(s0);
        const blocks = [chart([{ pts: [[0, 0], [xmax, xmax]], c: 2, label: T('t.sales.59248c', 'sales', '売上高') }, { pts: [[0, num(F)], [xmax, num(F) + vr * xmax]], c: 6, label: T('t.total-cost.b62e84', 'total cost', '総費用') }, { pts: [[0, num(F)], [xmax, num(F)]], c: 5 }, { pts: [[num(bepS), num(bepS)]], marks: true, noline: true, c: 4 }], { x0: 0, y0: 0, xl: T('t.sales.59248c', 'sales', '売上高'), aria: T('t.break-even-chart.16e12a', 'Break-even chart', '損益分岐図') })];
        return { val: H.valueFor(bepS), ans: T('t.break-even-sales.efbcc4', 'Break-even sales', '損益分岐点売上高') + ' = ' + rsD(bepS), sub: bepQ ? TF('t.units.86663b', '({0} units)', '（{0} 個）', rsD(bepQ)) : '(' + T('t.cm-ratio.5c82ea', 'CM ratio', '限界利益率') + ' ' + pc(num(ratio), 5) + ')', note: notes.join(' · '), steps, blocks,
          answer: T('t.break-even-sales.efbcc4', 'Break-even sales', '損益分岐点売上高') + ' ' + eqv(rsD(bepS)) + (bepQ ? ' (' + rsD(bepQ) + ')' : '') };
      } },
    { k: 'dep', label: T('t.depreciation.599edd', 'Depreciation', '減価償却'),
      fields: [['c', T('t.cost.64ae43', 'Cost', '取得価額'), '1000000', { keys: 'dec' }], ['n', T('t.useful-life-years.b18fca', 'Useful life (years)', '耐用年数（年）'), '5', { mode: 'numeric', keys: 'count' }], ['sal', T('t.salvage-value.1fcf38', 'Salvage value', '残存価額'), '0', { keys: 'dec' }],
        ['m', T('t.method.883069', 'Method', '方法'), 'sl', { pick: [['sl', T('t.straight-line.92fc94', 'Straight-line', '定額法')], ['db', T('t.declining-balance.b51567', 'Declining balance', '定率法')]] }], ['r', T('t.rate-declining-empty-2-life.d2632d', 'Rate (declining; empty: 2 ÷ life)', '償却率（定率法、空なら 2 ÷ 耐用年数）'), '', { keys: 'percent' }]],
      ex: [[T('t.straight-line.92fc94', 'Straight-line', '定額法'), { c: '1000000', n: '5', sal: '0', m: 'sl', r: '' }], [T('t.declining-0-4.1a8e56', 'Declining 0.4', '定率法 0.4'), { c: '1000000', n: '5', sal: '0', m: 'db', r: '0.4' }], [T('t.with-salvage.2beb2d', 'With salvage', '残存価額あり'), { c: '600000', n: '4', sal: '60000', m: 'sl', r: '' }]],
      hint: T('t.straight-line-cost-salvage.53c29c', 'Straight-line: (cost − salvage) ÷ life each year. Declining balance: the book value at the start of the year × the rate (here 2 ÷ life unless given), the last year down to the salvage value. The Japanese tax rules of the 200% method (the guaranteed rate, the revised rate, 1 yen kept) are not followed here.', '定額法：毎年 (取得価額 − 残存価額) ÷ 耐用年数。定率法：期首の帳簿価額 × 償却率（指定がなければ 2 ÷ 耐用年数）、最後の年は残存価額まで。日本の税法の 200% 定率法の決まり（保証率、改定償却率、1 円を残す）はここでは扱いません。'),
      input: (v) => v.c + ', ' + v.n + ' y, ' + v.m,
      compute: async (v) => {
        if (!opt(v.c) || !opt(v.n)) return null;
        const c = rIn(v.c, T('t.cost.64ae43', 'Cost', '取得価額'), { pos: true }), n = countIn(v.n, T('t.life.d438aa', 'Life', '耐用年数'), { min: 1, max: 100 }), sal = rIn(v.sal || '0', T('t.salvage.fcf576', 'Salvage', '残存価額'), { min: 0 });
        if (cmp(sal, c) > 0) throw SetErr('t.the-salvage-value-is-more.66f3d8', 'The salvage value is more than the cost', '残存価額が取得価額を超えています');
        const rate = opt(v.r) ? rIn(v.r, TC('percent', 't.rate.3a9c73', 'Rate', '償却率'), { pos: true, max: 1 }) : R(2n, BigInt(n));
        // the schedule of a method: for each year the book value at the start, the depreciation, the total so far, the book value at the end
        const sched = (m) => {
          const out = []; let bv = c, cum = ZERO;
          for (let y = 1; y <= n; y++) {
            let dpr = m === 'sl' ? div(sub(c, sal), R(BigInt(n))) : mul(bv, rate);
            if (m === 'db' && (y === n || cmp(sub(bv, dpr), sal) < 0)) dpr = sub(bv, sal);
            const st = bv; bv = sub(bv, dpr); cum = add(cum, dpr);
            out.push({ s: st, d: dpr, c: cum, e: bv });
          }
          return out;
        };
        const S1 = sched('sl'), S2 = sched('db'), mine = v.m === 'db' ? S2 : S1, other = v.m === 'db' ? S1 : S2;
        const rows = mine.map((r, i) => [String(i + 1), rsD(r.s), rsD(r.d), rsD(r.c), rsD(r.e)]);
        const steps = mine.slice(0, 2).map((r, i) => (v.m === 'sl' ? TF('t.year.8d9f74', 'Year {0}: ({1} − {2}) ÷ {3} = {4}', '{0} 年目：({1} − {2}) ÷ {3} = {4}', i + 1, rs(c), rs(sal), n, rsD(r.d)) : TF('t.year.b269e9', 'Year {0}: {1} × {2} = {3}', '{0} 年目：{1} × {2} = {3}', i + 1, rsD(r.s), rs(rate), rsD(r.d))));
        const oth = v.m === 'db' ? T('t.straight-line.92fc94', 'Straight-line', '定額法') : T('t.declining-balance.b51567', 'Declining balance', '定率法') + ' (' + rs(rate) + ')';
        const note = TF('t.for-comparison-in-the-chart.596d61', 'For comparison in the chart: {0}, year 1: {1}', '図の比較：{0}、1 年目 {1}', oth, rsD(other[0].d));
        const head = [T('t.year.879e32', 'Year', '年'), T('t.book-value-at-the-start.b959ee', 'Book value at the start', '期首帳簿価額'), T('t.depreciation.599edd', 'Depreciation', '償却額'), T('t.total.b25928', 'Total', '累計'), T('t.book-value-at-the-end.b9e26d', 'Book value at the end', '期末帳簿価額')];
        return { val: H.valueFor(mine[0].d), ans: el('span', { 'data-lk': 'y1', tabindex: '0', text: TF('t.year-1.97c14c', 'Year 1: {0}', '1 年目：{0}', rows[0][2]) }), sub: v.m === 'db' ? TF('t.rate.04f1a9', '(rate {0})', '（償却率 {0}）', rs(rate)) : TF('t.each-year-years.f015d4', '(each year, {0} years)', '（毎年、{0} 年）', n), steps, note,
          blocks: [depDraw(c, n, sal, S1, S2, v.m === 'db' ? 'db' : 'sl'), table(head, rows.map((r, i) => lkRow('y' + (i + 1), r)))],
          answer: (v.m === 'sl' ? T('t.straight-line.92fc94', 'Straight-line', '定額法') : T('t.declining-balance.b51567', 'Declining balance', '定率法')) + ': ' + rows.map((r) => r[2]).join(LJ()), table: { head: [T('t.year.879e32', 'Year', '年'), TC('year', 't.start.952f37', 'Start', '期首'), T('t.depreciation.599edd', 'Depreciation', '償却額'), T('t.total.b25928', 'Total', '累計'), T('t.end.a2bb9d', 'End', '期末')], rows, title: T('t.depreciation.599edd', 'Depreciation', '減価償却') } };
      } },
    { k: 'npv', label: 'NPV, IRR',
      fields: [['cf', T('t.cash-flows-from-year-0-the.1d6152', 'Cash flows from year 0 (the investment negative)', '0 年目からのキャッシュフロー（投資は負）'), '-1000 300 400 500 200', { keys: 'list' }], ['r', T('t.discount-rate.8880e2', 'Discount rate', '割引率'), '8%', { keys: 'percent' }]],
      ex: [[T('t.project.f6f4da', 'Project', '投資案'), { cf: '-1000 300 400 500 200', r: '8%' }], [T('t.even-flows.cefe5a', 'Even flows', '毎年同じ'), { cf: '-5000 1500 1500 1500 1500', r: '5%' }], [T('t.two-sign-changes.0d422e', 'Two sign changes', '符号が 2 回変わる'), { cf: '-100 230 -132', r: '10%' }]],
      hint: T('t.npv-cf-1-r-invest-when-it-is.85b558', 'NPV = Σ CFₜ ÷ (1 + r)ᵗ: invest when it is positive. IRR: the rate that makes NPV = 0 (found by bisection, checked by the engine’s newtonsolve). Payback period: the time until the cumulative cash flow reaches 0 (within the year in proportion); the discounted one uses the present values.', 'NPV（正味現在価値）= Σ CFₜ ÷ (1 + r)ᵗ：正なら投資する価値があります。IRR（内部収益率）：NPV = 0 になる割引率（二分法で求め、エンジンの newtonsolve で確かめます）。回収期間：累積キャッシュフローが 0 になるまでの期間（年の途中は比例）、割引回収期間は現在価値で計算します。'),
      input: (v) => v.cf + ' @ ' + v.r,
      compute: async (v, ctx) => {
        const cf = rList(v.cf, T('t.cash-flows.b4845c', 'Cash flows', 'キャッシュフロー'), 60);
        if (cf.length < 2) return null;
        const r = opt(v.r) ? rIn(String(v.r).trim().replace(/%?$/, '%'), TC('percent', 't.rate.3a9c73', 'Rate', '割引率'), { min: -0.99 }) : ZERO;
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
        const F = npvAt(cf), roots = irrOf(cf);
        let chk = null;
        if (roots.length === 1) chk = await eng('newtonsolve(' + cf.map((c, t) => '(' + rDecStr(c) + ')/(1+x)^' + t).join('+') + ';' + roots[0] + ')');
        const npvE = await eng(cf.map((c, t) => '(' + rDecStr(c) + ')/(1+' + rDecStr(r) + ')^' + t).join('+'));
        if (ctx.stale()) return null;
        const irrT = roots.length ? roots.map((x) => pc(x, 6)).join(LJ()) : T('t.none.71f8e7', 'none', 'なし');
        const notes = [TF('t.irr.2215f9', 'IRR {0}', 'IRR {0}', irrT) + (roots.length > 1 ? ' (' + T('t.more-than-one-the-cash-flows.95c3d6', 'more than one: the cash flows change sign more than once', '複数：キャッシュフローの符号が 2 回以上変わる') + ')' : '') + (chk ? ' · ' + TF('t.the-engine.7ad927', 'the engine: {0}', 'エンジン：{0}', pc(Number(chk.v), 8)) : ''),
          pay !== null ? TF('t.payback-years-discounted.a46913', 'Payback {0} years (discounted {1})', '回収期間 {0} 年（割引 {1}）', S(pay, 4), payD !== null ? S(payD, 4) : T('t.never.85777c', 'never', 'なし')) : T('t.not-paid-back.234413', 'Not paid back', '回収できない')];
        const top = Math.max(0.3, (roots.length ? Math.max(...roots) : 0.1) * 2), pts = [];
        for (let k = 0; k <= 60; k++) { const x = top * k / 60; pts.push([x * 100, F(x)]); }
        return { val: H.valueFor(npvE || npv), ans: 'NPV = ' + (npvE ? show(npvE.v, npvE.approx) : rsD(npv)), sub: '(r = ' + pc(num(r), 5) + '; ' + (npv.n > 0n ? T('t.positive-worth-it.6f6c90', 'positive: worth it', '正：投資する価値あり') : npv.n < 0n ? T('t.negative.cb4729', 'negative', '負') : '0') + ')', note: notes.join(' · '),
          steps: [TF('t.npv.e58934', 'NPV = {0} = {1}', 'NPV = {0} = {1}', cf.slice(0, 6).map((c, t) => (t ? (c.n < 0n ? ' − ' : ' + ') + rs(c.n < 0n ? neg(c) : c) + '/' + rs(f) + (t > 1 ? '^' + t : '') : rs(c))).join('') + (cf.length > 6 ? ' + …' : ''), rsD(npv))],
          blocks: [chart([{ pts, c: 2 }].concat(roots.filter((x) => x <= top).map((x) => ({ pts: [[x * 100, 0]], marks: true, noline: true, c: 6 }))), { xl: T('t.rate.a4a291', 'rate %', '割引率 %'), yl: 'NPV', aria: T('t.npv-against-the-rate.124613', 'NPV against the rate', '割引率と NPV') }),
            table([T('t.year.879e32', 'Year', '年'), 'CF', T('t.discount-factor.406e31', 'Discount factor', '現価係数'), T('t.present-value.499337', 'Present value', '現在価値'), T('t.cumulative.ae6ade', 'Cumulative', '累積'), T('t.cumulative-pv.8acd2d', 'Cumulative PV', '累積現在価値')], rows)],
          answer: 'NPV ' + eqv(npvE ? show(npvE.v, npvE.approx) : rsD(npv)) + ' @ ' + pc(num(r), 5) + ', IRR ' + irrT };
      } },
    { k: 'fin', label: T('t.financial-ratios.ef9907', 'Financial ratios', '財務指標'),
      fields: [['sales', T('t.sales.d0edfb', 'Sales', '売上高'), '50000', { keys: 'dec' }], ['op', T('t.operating-profit.30fef8', 'Operating profit', '営業利益'), '4000', { keys: 'dec' }], ['net', T('t.net-income.84c5b8', 'Net income', '当期純利益'), '2400', { keys: 'dec' }], ['assets', T('t.total-assets.b82abd', 'Total assets', '総資産'), '40000', { keys: 'dec' }],
        ['eq', T('t.equity.0786ff', 'Equity', '自己資本'), '16000', { keys: 'dec' }], ['ca', T('t.current-assets.ad531e', 'Current assets', '流動資産'), '18000', { keys: 'dec' }], ['cl', T('t.current-liabilities.db753a', 'Current liabilities', '流動負債'), '12000', { keys: 'dec' }], ['fa', T('t.fixed-assets.289a56', 'Fixed assets', '固定資産'), '22000', { keys: 'dec' }]],
      ex: [[T('t.a-company.5c3a8e', 'A company', 'ある会社'), { sales: '50000', op: '4000', net: '2400', assets: '40000', eq: '16000', ca: '18000', cl: '12000', fa: '22000' }], [T('t.thin-equity.830401', 'Thin equity', '自己資本が薄い'), { sales: '30000', op: '900', net: '300', assets: '25000', eq: '3000', ca: '8000', cl: '10000', fa: '17000' }]],
      hint: T('t.profitability-operating.d2c436', 'Profitability: operating margin = operating profit ÷ sales, ROA = net income ÷ total assets, ROE = net income ÷ equity. Safety: equity ratio = equity ÷ total assets, current ratio = current assets ÷ current liabilities, fixed ratio = fixed assets ÷ equity. Efficiency: asset turnover = sales ÷ total assets. ROE = margin × turnover × assets ÷ equity.', '収益性：売上高営業利益率 = 営業利益 ÷ 売上高、ROA = 当期純利益 ÷ 総資産、ROE = 当期純利益 ÷ 自己資本。安全性：自己資本比率 = 自己資本 ÷ 総資産、流動比率 = 流動資産 ÷ 流動負債、固定比率 = 固定資産 ÷ 自己資本。効率性：総資産回転率 = 売上高 ÷ 総資産。ROE = 売上高純利益率 × 総資産回転率 × 総資産 ÷ 自己資本。'),
      input: (v) => 'S ' + v.sales + ', NI ' + v.net + ', TA ' + v.assets + ', E ' + v.eq,
      compute: async (v) => {
        const g = (k, nm, o) => (opt(v[k]) ? rIn(v[k], nm, o) : null);
        const sales = g('sales', T('t.sales.d0edfb', 'Sales', '売上高'), { pos: true }), op = g('op', T('t.operating-profit.30fef8', 'Operating profit', '営業利益')), net = g('net', T('t.net-income.84c5b8', 'Net income', '当期純利益')), ta = g('assets', T('t.total-assets.b82abd', 'Total assets', '総資産'), { pos: true }), eq = g('eq', T('t.equity.0786ff', 'Equity', '自己資本')), ca = g('ca', T('t.current-assets.ad531e', 'Current assets', '流動資産'), { min: 0 }), cl = g('cl', T('t.current-liabilities.db753a', 'Current liabilities', '流動負債'), { pos: true }), fa = g('fa', T('t.fixed-assets.289a56', 'Fixed assets', '固定資産'), { min: 0 });
        const rows = [], q = (a, b) => (a && b && !isZ(b) ? num(a) / num(b) : null);
        const add_ = (lab, f, x, isPc, good) => { if (x !== null) rows.push([lab, f, isPc ? pc(x, 5) : S(x, 5) + ' ' + T('t.times.7196b5', 'times', '回'), good ? good(x) : '']); };
        add_(T('t.operating-margin.9384d1', 'Operating margin', '売上高営業利益率'), T('t.operating-profit-sales.0887f8', 'operating profit ÷ sales', '営業利益 ÷ 売上高'), q(op, sales), true);
        add_(T('t.net-margin.18b866', 'Net margin', '売上高純利益率'), T('t.net-income-sales.439538', 'net income ÷ sales', '当期純利益 ÷ 売上高'), q(net, sales), true);
        add_('ROA', T('t.net-income-total-assets.89a444', 'net income ÷ total assets', '当期純利益 ÷ 総資産'), q(net, ta), true);
        add_('ROE', T('t.net-income-equity.d93dc7', 'net income ÷ equity', '当期純利益 ÷ 自己資本'), q(net, eq), true);
        add_(T('t.equity-ratio.ec6520', 'Equity ratio', '自己資本比率'), T('t.equity-total-assets.a4b2b1', 'equity ÷ total assets', '自己資本 ÷ 総資産'), q(eq, ta), true);
        add_(T('t.current-ratio.37f781', 'Current ratio', '流動比率'), T('t.current-assets-current.b1772b', 'current assets ÷ current liabilities', '流動資産 ÷ 流動負債'), q(ca, cl), true, (x) => (x >= 2 ? '◎' : x >= 1 ? '○' : '△'));
        add_(T('t.fixed-ratio.cd5483', 'Fixed ratio', '固定比率'), T('t.fixed-assets-equity.56acaa', 'fixed assets ÷ equity', '固定資産 ÷ 自己資本'), q(fa, eq), true, (x) => (x <= 1 ? '○' : '△'));
        add_(T('t.asset-turnover.71f6ca', 'Asset turnover', '総資産回転率'), T('t.sales-total-assets.00545c', 'sales ÷ total assets', '売上高 ÷ 総資産'), q(sales, ta), false);
        if (!rows.length) return null;
        const roe = q(net, eq);
        const steps = roe !== null && q(net, sales) !== null ? [TF('t.roe.27f32f', 'ROE = {0} × {1} × {2} = {3}', 'ROE = {0} × {1} × {2} = {3}', pc(q(net, sales), 4), S(q(sales, ta), 4), S(q(ta, eq), 4), pc(roe, 5))] : [];
        return { val: H.valueFor(roe !== null ? roe : null), ans: roe !== null ? 'ROE = ' + pc(roe, 5) : rows[0][0] + ' = ' + rows[0][2], sub: q(eq, ta) !== null ? '(' + T('t.equity-ratio.30f240', 'equity ratio', '自己資本比率') + ' ' + pc(q(eq, ta), 5) + ')' : '', steps,
          note: T('t.marks-current-ratio-200-or.9f6c1c', 'Marks: current ratio ◎ 200% or more, ○ 100% or more; fixed ratio ○ 100% or less (common rules of thumb)', '目安：流動比率 ◎ 200% 以上・○ 100% 以上、固定比率 ○ 100% 以下（よく使われる目安）'),
          blocks: [table([T('t.ratio.794f65', 'Ratio', '指標'), TC('calculation', 't.formula.720f58', 'Formula', '式'), T('t.value.8dce17', 'Value', '値'), ''], rows)], answer: rows.map((r) => r[0] + ' ' + r[2]).join(LJ()), table: { head: [T('t.ratio.794f65', 'Ratio', '指標'), TC('calculation', 't.formula.720f58', 'Formula', '式'), T('t.value.8dce17', 'Value', '値')], rows: rows.map((r) => r.slice(0, 3)), title: T('t.financial-ratios.ef9907', 'Financial ratios', '財務指標') } };
      } }
  ];
  Q.add('mgmt', (arg) => H.modeTool('mgmt', T('t.or-projects-and-accounting.c96d19', 'OR, projects and accounting', 'OR・プロジェクト・会計'), MODES(), arg));
})();
