'use strict';
/* QCalc 2.0.0 (group 3, item 18) — linear algebra and numerical analysis: Gauss–Jordan elimination step by step with exact fractions, the
 * determinant, the inverse, the transpose and the rank, eigenvalues and eigenvectors of 2×2 and 3×3 matrices with the characteristic polynomial,
 * cosine similarity, the bisection and Newton methods with their tables, linear and Lagrange interpolation, Euler's method, the trapezoidal and
 * Simpson rules — each against the exact value of the engine. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, clipT, eng, show, showN, countIn, realIn, engOpts } = H;
  // (a value that may be worked out, π/2 or √(2), where the box has those keys: D-278)
  const valIn = (t, what) => { try { return realIn(t, what); } catch (e) { if (!/[π√^/*×(a-z]/i.test(String(t))) throw e; const f = fxParse(t, []); return REAL.need(f({})); } };
  Q._.la = Q._.la || {};
  const S = (x, d) => showN(x, d || 10);

  // ------------------------------------------------------------ exact fractions { n, d } (BigInt, d > 0, lowest terms)
  const babs = (x) => (x < 0n ? -x : x);
  const bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a || 1n; };
  const F = (n, d) => { d = d === undefined ? 1n : d; if (d === 0n) throw SetErr('t.divided-by-0.c8ae1d', 'Divided by 0', '0 で割っています'); if (d < 0n) { n = -n; d = -d; } const g = bgcd(n, d); return { n: n / g, d: d / g }; };
  const fadd = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), fsub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d), fmul = (a, b) => F(a.n * b.n, a.d * b.d), fdiv = (a, b) => F(a.n * b.d, a.d * b.n);
  const fzero = (a) => a.n === 0n, fnum = (a) => Number(a.n) / Number(a.d);
  const ftext = (a) => (a.d === 1n ? a.n.toString() : a.n.toString() + '/' + a.d.toString()).replace('-', '−');
  const fshow = (a) => { const t = ftext(a); return t.length > 24 ? S(fnum(a)) : A.toDisplay(t); };
  function fparse(t) {
    const s = H.toEng(String(t).trim()).replace(/[−–]/g, '-');
    let m = /^(-?\d+)\/(\d+)$/.exec(s);
    if (m) return F(BigInt(m[1]), BigInt(m[2]));
    m = /^(-?)(\d*)(?:\.(\d+))?$/.exec(s);
    if (!m || !(m[2] + (m[3] || '')).length) throw SetErr('t.not-a-number.505a7b', 'Not a number: {0}', '数として読めません：{0}', clipT(String(t), 12));
    const dec = m[3] || '';
    if (dec.length + m[2].length > 30) throw SetErr('t.up-to-digits.c0367e', 'Up to {0} digits', '{0} 桁までです', 30);
    return F(BigInt((m[1] || '') + (m[2] || '0') + dec), 10n ** BigInt(dec.length));
  }
  // a matrix typed: rows on lines, numbers with spaces (or ; with the decimal comma); a "|" before the right-hand side
  function matParse(text, o) {
    o = o || {};
    // ([1 2; 3 4] and [[1, 2], [3, 4]], a matrix on one line: it was one row of four, with no word. With the decimal comma a ; between numbers with no space stays between numbers)
    const one = /^\s*\[([^\n]*)\]\s*$/.exec(text), sq = one && /\]\s*[,;]?\s*\[/.test(one[1]);
    if (one && sq) text = one[1].split(/\]\s*[,;]?\s*\[/).join('\n');
    else if (one && (!A.commaMode() || /\S\s+[^\s;]/.test(one[1].trim()))) text = one[1].split(';').join('\n');
    const rows = H.lines(text, 8).map((l) => l.replace(/[[\]]/g, ' ').trim());
    if (!rows.length) return null;
    let aug = -1;
    const M = rows.map((l, i) => {
      const parts = l.split('|');
      const toks = H.numParts(parts.join(' ').trim(), A.commaMode() ? /[;\s]+/ : /[,;\s]+/); // ((2.3.1, VL-3) 1,200 3,400 was four numbers of a row, with no word)
      if (parts.length === 2) { const k = parts[0].trim().split(A.commaMode() ? /[;\s]+/ : /[,;\s]+/).filter(Boolean).length; if (aug >= 0 && aug !== k) throw SetErr('t.the-must-be-at-the-same.2ab2e5', 'The “|” must be at the same place in every row', '「|」はどの行も同じ位置にしてください'); aug = k; }
      if (toks.length > 9) throw SetErr('t.up-to-columns.182408', 'Up to {0} columns', '列は {0} までです', 9);
      return toks.map(fparse);
    });
    const c = M[0].length;
    if (M.some((r) => r.length !== c)) throw SetErr('t.every-row-needs-the-same.823642', 'Every row needs the same number of entries', 'どの行も同じ個数にしてください');
    if (o.square && M.length !== c) throw SetErr('t.a-square-matrix-is-needed.ffa42e', 'A square matrix is needed ({0} × {1} now)', '正方行列にしてください（今は {0} × {1}）', M.length, c);
    return { M, aug };
  }
  const matText = (M) => M.map((r) => r.map(fshow).join('  ')).join('\n');
  const engMat = (M) => '[' + M.map((r) => '[' + r.map((x) => '(' + x.n + '/' + x.d + ')').join(',') + ']').join(',') + ']';
  // Gauss–Jordan on a copy; the steps: { op: text, M } ; the pivots
  function gaussJordan(M0, ncoef) {
    const M = M0.map((r) => r.slice()), m = M.length, n = ncoef === undefined ? M[0].length : ncoef, steps = [], piv = [];
    let r = 0;
    for (let c = 0; c < n && r < m; c++) {
      let p = -1;
      for (let i = r; i < m; i++) if (!fzero(M[i][c])) { p = i; break; }
      if (p < 0) continue;
      if (p !== r) { [M[p], M[r]] = [M[r], M[p]]; steps.push({ op: 'R' + (r + 1) + ' ↔ R' + (p + 1), M: M.map((x) => x.slice()) }); }
      const pv = M[r][c];
      if (!(pv.n === 1n && pv.d === 1n)) { M[r] = M[r].map((x) => fdiv(x, pv)); steps.push({ op: 'R' + (r + 1) + ' ← R' + (r + 1) + ' ÷ ' + ftext(pv), M: M.map((x) => x.slice()) }); }
      for (let i = 0; i < m; i++) if (i !== r && !fzero(M[i][c])) { const f = M[i][c]; M[i] = M[i].map((x, j) => fsub(x, fmul(f, M[r][j]))); steps.push({ op: 'R' + (i + 1) + ' ← R' + (i + 1) + ' − (' + ftext(f) + ')·R' + (r + 1), M: M.map((x) => x.slice()) }); }
      piv.push(c); r++;
    }
    return { M, steps, piv, rank: piv.length };
  }
  function det(M) {
    const n = M.length, a = M.map((r) => r.slice());
    let d = F(1n), sw = false;
    for (let c = 0; c < n; c++) {
      let p = -1; for (let i = c; i < n; i++) if (!fzero(a[i][c])) { p = i; break; }
      if (p < 0) return F(0n);
      if (p !== c) { [a[p], a[c]] = [a[c], a[p]]; sw = !sw; }
      d = fmul(d, a[c][c]);
      for (let i = c + 1; i < n; i++) { const f = fdiv(a[i][c], a[c][c]); a[i] = a[i].map((x, j) => fsub(x, fmul(f, a[c][j]))); }
    }
    return sw ? F(-d.n, d.d) : d;
  }
  // ((2.3.2, M7-7) the eigenvalues from the characteristic polynomial λⁿ + c₁λⁿ⁻¹ + … (n = 2, 3) with fractions: exact when they are fractions, else to more than
  // 60 digits. Until then with doubles: a triple root 2 was "2, 2.0000036 ± 0.0000062i", and a root over 10⁶ was not found
  // √a: exact when it is a fraction, else cut to 80 digits
  function froot(a) {
    const isq = (n) => { if (n < 2n) return n; let x = 1n << BigInt((n.toString(2).length + 1) >> 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } };
    const p = isq(a.n), q = isq(a.d);
    if (p * p === a.n && q * q === a.d) return F(p, q);
    const k = 10n ** BigInt(80 + a.d.toString().length);
    return F(isq(a.n * a.d * k * k), a.d * k);
  }
  const fcmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x > 0n ? 1 : x < 0n ? -1 : 0; };
  const f2 = (b, c) => { // λ² + bλ + c
    const D = fsub(fmul(b, b), fmul(F(4n), c)), h = F(-b.n, b.d * 2n), s = froot(F(babs(D.n), D.d * 4n));
    return D.n < 0n ? { real: [], cplx: [h, s] } : { real: [fadd(h, s), fsub(h, s)], cplx: null };
  };
  function eigenOf(c) {
    if (c.length === 3) return f2(c[1], c[2]);
    const [, p, q, r] = c, f = (x) => fadd(fmul(fadd(fmul(fadd(x, p), x), q), x), r), k = (n) => F(BigInt(n));
    const e = fsub(fmul(p, p), fmul(k(3), q)), g = fsub(fmul(k(9), r), fmul(p, q)); // p² − 3q, 9r − pq
    if (fzero(e) && fzero(g)) { const x = F(-p.n, p.d * 3n); return { real: [x, x, x], cplx: null }; }
    // the discriminant: 0 for a double root, which is then (9r − pq) / 2(p² − 3q)
    const h = fsub(fsub(fmul(k(9), fmul(p, q)), fmul(k(27), r)), fmul(k(2), fmul(p, fmul(p, p)))), D = fsub(fmul(k(4), fmul(e, fmul(e, e))), fmul(h, h));
    if (fzero(D)) { const x = fdiv(g, fmul(k(2), e)); return { real: [fsub(F(-p.n, p.d), fadd(x, x)), x, x], cplx: null }; }
    // one simple root by halving: the largest of three (right of the last turn of the curve), or the only one
    const ab = [p, q, r].map((x) => F(babs(x.n), x.d)), big = fadd(k(1), ab.reduce(fadd)), den = c.reduce((m, x) => m * x.d / bgcd(m, x.d), 1n);
    let lo = D.n > 0n ? fdiv(fsub(froot(e), p), k(3)) : F(-big.n, big.d), hi = big;
    const bits = 1n << BigInt(320 + den.toString(2).length), cut = (x) => F(x.n * bits / x.d, bits);
    for (let i = 0; i < 330 + 2 * big.n.toString(2).length + den.toString(2).length; i++) { const mid = cut(F(lo.n * hi.d + hi.n * lo.d, 2n * lo.d * hi.d)); if (f(mid).n > 0n) hi = mid; else lo = mid; }
    // (a root that is a fraction is a whole number over den: exact, and so what is left)
    let x = hi;
    const m = x.n * den * 2n + x.d, w = m / (2n * x.d) - (m < 0n && m % (2n * x.d) ? 1n : 0n);
    if (fzero(f(F(w, den)))) x = F(w, den);
    const b2 = fadd(p, x), rest = f2(b2, fadd(q, fmul(x, b2)));
    rest.real = rest.real.map((y) => { const t = y.n * den * 2n + y.d, u = F(t / (2n * y.d) - (t < 0n && t % (2n * y.d) ? 1n : 0n), den); return fzero(f(u)) ? u : y; });
    return { real: [x].concat(rest.real), cplx: rest.cplx };
  }
  // the vectors v with (M − λ)v = 0, one for each free unknown, the largest entry 1 (a number beside the largest under 10⁻⁴⁰ is 0: the cut of λ)
  function eigenVectors(M, lam) {
    const n = M.length, B = M.map((r, i) => r.map((x, j) => (i === j ? fsub(x, lam) : x))), mag = (x) => F(babs(x.n), x.d);
    const tiny = fmul(M.flat().map(mag).reduce((a, b) => (fcmp(a, b) > 0 ? a : b)), F(1n, 10n ** 40n)), piv = [];
    for (let col = 0, row = 0; col < n && row < n; col++) {
      let p = -1, best = tiny; for (let i = row; i < n; i++) if (fcmp(mag(B[i][col]), best) > 0) { best = mag(B[i][col]); p = i; }
      if (p < 0) continue;
      [B[p], B[row]] = [B[row], B[p]];
      const pv = B[row][col]; B[row] = B[row].map((x) => fdiv(x, pv));
      for (let i = 0; i < n; i++) if (i !== row) { const g = B[i][col]; B[i] = B[i].map((x, j) => fsub(x, fmul(g, B[row][j]))); }
      piv.push(col); row++;
    }
    return Array.from({ length: n }, (z, j) => j).filter((j) => piv.indexOf(j) < 0).map((free) => {
      const v = Array(n).fill(F(0n)); v[free] = F(1n);
      piv.forEach((col, k) => { v[col] = F(-B[k][free].n, B[k][free].d); });
      const big = v.map(mag).reduce((a, b) => (fcmp(a, b) > 0 ? a : b));
      return v.map((x) => fdiv(x, big));
    });
  }
  Object.assign(Q._.la, { F, fparse, ftext, matParse, gaussJordan, det, eigenOf, eigenVectors });

  // ------------------------------------------------------------ a function of x (and y) in JavaScript, for the tables (the engine checks): it.js
  const { fxParse, engFx: engF } = H, REAL = window.QalcCore.real; // (f(x) of fxParse: a number or REAL.NONE)
  Object.assign(Q._.la, { fxParse });
  // a small chart of y = f(x) with points
  function plot(f, a, b, pts, o) {
    o = o || {};
    const W = 320, Hh = 180, L = 36, B = 20, N = 120, xs = [], ys = [];
    for (let k = 0; k <= N; k++) { const x = a + (b - a) * k / N; const y = f(x); if (!REAL.isNone(y) && Number.isFinite(y)) { xs.push(x); ys.push(y); } }
    const all = ys.concat((pts || []).map((p) => p[1]));
    let y0 = Math.min(0, ...all), y1 = Math.max(0, ...all);
    if (!Number.isFinite(y0) || !Number.isFinite(y1)) return '';
    if (y1 - y0 < 1e-12) { y1 = y0 + 1; }
    const X = (x) => L + (x - a) / (b - a) * (W - L - 6), Y = (y) => Hh - B - (y - y0) / (y1 - y0) * (Hh - B - 8);
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': o.aria || 'y = f(x)' });
    s.append(svg('line', { x1: L, x2: W - 6, y1: Y(0), y2: Y(0), class: 'it-ch-ax' }), svg('line', { x1: L, x2: L, y1: 6, y2: Hh - B, class: 'it-ch-ax' }),
      svg('text', { x: L, y: Hh - 5, class: 'it-ch-t' }, S(a, 4).replace(/^≈ /, '')), svg('text', { x: W - 6, y: Hh - 5, 'text-anchor': 'end', class: 'it-ch-t' }, S(b, 4).replace(/^≈ /, '')));
    if (o.fill) for (const poly of o.fill) s.append(svg('path', { d: poly.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' ') + 'Z', class: 'it-ch-fill' })); // num-ok: draw
    s.append(svg('path', { d: xs.map((x, k) => (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(ys[k]).toFixed(1)).join(' '), class: 'it-ch-l c2' })); // num-ok: draw
    if (o.lines) for (const ln of o.lines) s.append(svg('path', { d: ln.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' '), class: 'it-ch-l c6' })); // num-ok: draw
    (pts || []).forEach((p, k) => s.append(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3, class: 'it-ch-d c6' })));
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'gauss', label: T('t.gauss-jordan.e9379d', 'Gauss–Jordan', '掃き出し法'),
      fields: [['m', T('t.augmented-matrix-a-b-one-row.e0c833', 'Augmented matrix [A | b] (one row per line)', '拡大係数行列 [A | b]（1 行に 1 つ）'), '2 1 -1 | 8\n-3 -1 2 | -11\n-2 1 2 | -3', { multi: true, rows: 4, keys: 'list' }]],
      ex: [[T('t.3-equations.2f99f8', '3 equations', '3 元'), { m: '2 1 -1 | 8\n-3 -1 2 | -11\n-2 1 2 | -3' }], [TC('numbers', 't.fractions.9f62f4', 'Fractions', '分数'), { m: '1 2 | 1\n3 4 | 2' }], [T('t.no-solution.629ede', 'No solution', '解なし'), { m: '1 1 | 2\n2 2 | 5' }], [T('t.infinitely-many.86d2c8', 'Infinitely many', '解が無数'), { m: '1 2 3 | 6\n2 4 6 | 12\n1 1 1 | 3' }]],
      hint: T('t.row-operations-swap-two-rows.7b9a1f', 'Row operations: swap two rows, divide a row by its pivot, subtract a multiple of the pivot row from the others, until the left side is the identity (reduced row echelon form). Exact fractions all the way. A row 0 … 0 | c (c ≠ 0): no solution; fewer pivots than unknowns: infinitely many.', '行の基本変形：2 行の入れ替え、行をピボットで割る、ほかの行からピボット行の倍数を引く、を左側が単位行列になるまで（簡約階段形）。最後まで分数で正確に計算します。0 … 0 | c（c ≠ 0）の行があれば解なし、ピボットが未知数より少なければ解は無数。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v, ctx) => {
        const P = matParse(v.m);
        if (!P) return null;
        const n = P.aug >= 0 ? P.aug : P.M[0].length - 1;
        if (n < 1) throw SetErr('t.at-least-one-unknown-and-the.939106', 'At least one unknown and the right-hand side', '未知数 1 つと右辺が必要です');
        const g = gaussJordan(P.M, n);
        const M = g.M, m = M.length, xs = ['x', 'y', 'z', 'w', 'v', 'u', 't', 's'];
        const incons = M.some((r) => r.slice(0, n).every(fzero) && !fzero(r[n]));
        const steps = g.steps.slice(0, 40).map((s) => el('div', {}, el('div', { class: 'it-op', text: s.op }), el('pre', { class: 'it-mono it-mat', text: s.M.map((r) => r.slice(0, n).map(fshow).join('  ') + '  |  ' + r.slice(n).map(fshow).join('  ')).join('\n') })));
        if (g.steps.length > 40) steps.push(TF('t.more-steps.a61790', '… {0} more steps', '…あと {0} 手', g.steps.length - 40));
        let ans, sub = '';
        if (incons) ans = T('t.no-solution.629ede', 'No solution', '解なし');
        else if (g.rank < n) { ans = T('t.infinitely-many-solutions.f35f82', 'Infinitely many solutions', '解は無数'); sub = TF('t.rank-unknowns-free.4e12bc', '(rank {0} < {1} unknowns; {2} free)', '（階数 {0} < 未知数 {1}、自由な変数 {2} 個）', g.rank, n, n - g.rank); }
        else ans = Array.from({ length: n }, (z, j) => xs[j] + ' = ' + fshow(M[g.piv.indexOf(j)][n])).join(', ');
        // the engine checks a unique solution: A·x − b = 0
        let check = '';
        if (!incons && g.rank === n && m === n) {
          const sol = Array.from({ length: n }, (z, j) => M[g.piv.indexOf(j)][n]);
          const r = await eng('det(' + engMat(P.M.map((row) => row.slice(0, n))) + ')');
          if (ctx.stale()) return null;
          const resid = P.M.every((row) => fzero(fsub(row.slice(0, n).reduce((s, a, j) => fadd(s, fmul(a, sol[j])), F(0n)), row[n])));
          check = (resid ? T('t.checked-a-x-b-exactly.39dbf0', 'Checked: A·x = b exactly', '確認：A・x = b（正確）') : '') + (r ? ' · det(A) = ' + show(r.v, r.approx) + ' (' + T('t.the-engine.df0cfe', 'the engine', 'エンジン') + ')' : '');
        }
        return { ans, sub, note: check, steps, stepsTitle: TF('t.row-operations.7ff01f', 'Row operations ({0})', '行の基本変形（{0} 手）', g.steps.length), blocks: [block(T('t.reduced-row-echelon-form.308ff5', 'Reduced row echelon form', '簡約階段形'), el('pre', { class: 'it-mono it-mat', text: matText(M) }))], answer: H.oneLine(v.m) + ' → ' + ans };
      } },
    { k: 'mat', label: T('t.determinant-inverse.4fceb8', 'Determinant, inverse', '行列式・逆行列'),
      fields: [['m', T('t.matrix-one-row-a-line.e70e76', 'Matrix (one row per line)', '行列（1 行に 1 つ）'), '2 1 3\n0 -1 4\n1 2 0', { multi: true, rows: 3, keys: 'list', units: '[] ;' }], ['op', T('t.find.df251b', 'Find', '求めるもの'), 'det', { pick: [['det', T('t.determinant.41aa45', 'Determinant', '行列式')], ['inv', T('t.inverse.bbe739', 'Inverse', '逆行列')], ['tr', T('t.transpose.fa2574', 'Transpose', '転置')], ['rank', T('t.rank.dd48a1', 'Rank', '階数')]] }]],
      ex: [['3 × 3', { m: '2 1 3\n0 -1 4\n1 2 0' }], ['2 × 2', { m: '4 7\n2 6' }], [T('t.singular.bcdc15', 'Singular', '特異'), { m: '1 2 3\n4 5 6\n7 8 9' }], ['4 × 4', { m: '1 0 2 -1\n3 0 0 5\n2 1 4 -3\n1 0 5 0' }]],
      hint: T('t.2-2-ad-bc-3-3-sarrus-rule.43ad96', '2 × 2: ad − bc. 3 × 3: Sarrus’ rule (three products down minus three up). Larger: elimination to a triangle, the product of the diagonal (a swap changes the sign). The inverse: Gauss–Jordan on [A | I]; none when det = 0. The engine checks det and the inverse.', '2 × 2：ad − bc。3 × 3：サラスの方法（右下がりの 3 つの積 − 右上がりの 3 つの積）。それより大きいとき：掃き出しで三角行列にして対角の積（行を入れ替えると符号が変わる）。逆行列：[A | I] を掃き出し法で変形します。det = 0 なら逆行列はありません。行列式と逆行列はエンジンで確かめます。'),
      input: (v) => v.op + ': ' + H.oneLine(v.m),
      compute: async (v, ctx) => {
        const P = matParse(v.m, { square: v.op === 'det' || v.op === 'inv' });
        if (!P) return null;
        const M = P.M, n = M.length;
        if (v.op === 'tr') { const Tm = M[0].map((z, j) => M.map((r) => r[j])); return { ans: el('pre', { class: 'it-mono it-mat', text: matText(Tm) }), answer: 'transpose: ' + Tm.map((r) => r.map(ftext).join(' ')).join('; '), copy: Tm.map((r) => r.map(ftext).join(' ')).join('\n') }; }
        if (v.op === 'rank') { const g = gaussJordan(M); return { val: H.valueFor(g.rank), ans: TF('t.rank.aaf304', 'Rank {0}', '階数 {0}', g.rank), sub: '(' + M.length + ' × ' + M[0].length + ')', blocks: [el('pre', { class: 'it-mono it-mat', text: matText(g.M) })], answer: 'rank ' + g.rank }; }
        const d = det(M);
        const ed = await eng('det(' + engMat(M) + ')');
        if (ctx.stale()) return null;
        const steps = [];
        if (n === 2) steps.push(TF('t.ad-bc.d765f3', 'ad − bc = {0}×{1} − {2}×{3} = {4}', 'ad − bc = {0}×{1} − {2}×{3} = {4}', fshow(M[0][0]), fshow(M[1][1]), fshow(M[0][1]), fshow(M[1][0]), fshow(d)));
        else if (n === 3) {
          const p = (i, j, k) => fmul(fmul(M[0][i], M[1][j]), M[2][k]);
          const plus = [p(0, 1, 2), p(1, 2, 0), p(2, 0, 1)], minus = [p(2, 1, 0), p(0, 2, 1), p(1, 0, 2)];
          steps.push(TF('t.sarrus.d2487a', 'Sarrus: ({0}) − ({1}) = {2}', 'サラスの方法：({0}) − ({1}) = {2}', plus.map(fshow).join(' + '), minus.map(fshow).join(' + '), fshow(d)));
        } else steps.push(T('t.by-elimination-to-a-triangle.f79ba3', 'By elimination to a triangle: the product of the diagonal', '掃き出しで三角行列にして、対角成分の積'));
        if (v.op === 'det') return { val: H.valueFor(d), ans: 'det = ' + fshow(d), note: ed ? TF('t.the-engine.194154', 'The engine: {0}', 'エンジン：{0}', show(ed.v, ed.approx)) : '', steps, answer: 'det = ' + ftext(d) };
        if (fzero(d)) return { ans: T('t.no-inverse-det-0.27d696', 'No inverse (det = 0)', '逆行列はありません（det = 0）'), steps, answer: 'no inverse' };
        const aug = M.map((r, i) => r.concat(Array.from({ length: n }, (z, j) => F(i === j ? 1n : 0n))));
        const g = gaussJordan(aug, n);
        const inv = g.M.map((r) => r.slice(n));
        // check A·A⁻¹ = I exactly
        const ok = M.every((r, i) => inv[0].every((z, j) => { const s = r.reduce((acc, a, k) => fadd(acc, fmul(a, inv[k][j])), F(0n)); return s.n === (i === j ? 1n : 0n) && s.d === 1n; }));
        return { ans: el('pre', { class: 'it-mono it-mat', text: matText(inv) }), sub: '', note: (ok ? T('t.checked-a-a-i-exactly.ac3a4f', 'Checked: A·A⁻¹ = I exactly', '確認：A・A⁻¹ = I（正確）') : '') + ' · det = ' + fshow(d), steps: steps.concat(g.steps.slice(0, 30).map((s) => s.op)), answer: 'inverse: ' + inv.map((r) => r.map(ftext).join(' ')).join('; '), copy: inv.map((r) => r.map(ftext).join(' ')).join('\n') };
      } },
    { k: 'eig', label: T('t.eigenvalues.79c996', 'Eigenvalues', '固有値'),
      fields: [['m', T('t.matrix-2-2-or-3-3.78918e', 'Matrix 2 × 2 or 3 × 3', '行列 2 × 2 または 3 × 3'), '4 1\n2 3', { multi: true, rows: 3, keys: 'list' }]],
      ex: [['2 × 2', { m: '4 1\n2 3' }], [T('t.symmetric-3-3.d837a3', 'Symmetric 3 × 3', '対称 3 × 3'), { m: '2 1 0\n1 2 1\n0 1 2' }], [T('t.complex.10b26b', 'Complex', '複素数'), { m: '0 -1\n1 0' }], [T('t.repeated.fe67c2', 'Repeated', '重解'), { m: '3 1\n0 3' }]],
      hint: T('t.the-eigenvalues-are-the.37b0f0', 'The eigenvalues λ are the roots of det(A − λI) = 0 (the characteristic polynomial). For each λ, the eigenvectors solve (A − λI)v = 0. 2 × 2: λ² − (a + d)λ + (ad − bc) = 0. The roots are found by the engine.', '固有値 λ は det(A − λI) = 0（固有多項式）の根。各 λ について (A − λI)v = 0 を解いた v が固有ベクトル。2 × 2：λ² − (a + d)λ + (ad − bc) = 0。根はエンジンで求めます。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v, ctx) => {
        const P = matParse(v.m, { square: true });
        if (!P) return null;
        const M = P.M, n = M.length;
        if (n < 2 || n > 3) throw SetErr('t.a-2-2-or-3-3-matrix.50e18d', 'A 2 × 2 or 3 × 3 matrix', '2 × 2 か 3 × 3 の行列です');
        // the characteristic polynomial λⁿ + c₁λⁿ⁻¹ + … (Faddeev–LeVerrier with fractions)
        const tr = (X) => X.reduce((s, r, i) => fadd(s, r[i]), F(0n));
        const mm = (X, Y) => X.map((r) => Y[0].map((z, j) => r.reduce((s, a, k) => fadd(s, fmul(a, Y[k][j])), F(0n))));
        let Mk = M.map((r) => r.slice()), c = [F(1n)];
        for (let k = 1; k <= n; k++) {
          const ck = F(-tr(Mk).n, tr(Mk).d * BigInt(k));
          c.push(ck);
          if (k < n) Mk = mm(M, Mk.map((r, i) => r.map((x, j) => (i === j ? fadd(x, ck) : x))));
        }
        const term = (co, p) => { if (fzero(co)) return ''; const sg = co.n < 0n ? ' − ' : ' + ', a = F(babs(co.n), co.d), coef = a.n === 1n && a.d === 1n && p ? '' : ftext(a); return sg + coef + (p ? 'λ' + (p > 1 ? (p === 2 ? '²' : '³') : '') : ''); };
        const poly = ('λ' + (n === 2 ? '²' : '³') + c.slice(1).map((co, k) => term(co, n - 1 - k)).join('')).replace(/^\s*\+\s*/, '');
        const eP = c.map((co, k) => '(' + co.n + '/' + co.d + ')*x^' + (n - k)).join('+');
        const r = await A.Bridge.send('calc', { expr: 'solve(' + eP + '=0;x)', opts: engOpts({ approx: 'auto', base: 10, grouping: false, notation: 'normal', precision: 20, units: 'none', complex: 'rect' }), timeout: 4000 });
        if (ctx.stale()) return null;
        const resTxt = r && r.ok && r.result ? r.result : '';
        // the roots here as well, for the eigenvectors (real ones); a fraction as it is (λ = 2, not ≈ 2; LF-2)
        const { real, cplx } = eigenOf(c), near = (x, d) => (fzero(x) ? '0' : S(H.FR.near(x, 17), d)), lamS = (x, d) => (x.d.toString().length < 24 ? fshow(x) : near(x, d));
        const rows = [];
        real.forEach((x, i) => { if (!real.slice(0, i).some((y) => !fcmp(x, y))) for (const vv of eigenVectors(M, x)) rows.push([lamS(x, 8), '(' + vv.map((y) => near(babs(y.n) * 10n ** 30n < y.d ? F(0n) : y, 6).replace(/^≈ /, '')).join(', ') + ')']); });
        const lamT = real.map((x) => lamS(x, 10));
        if (cplx) { const [re, im] = cplx.map((x) => near(x, 8)), ap = /≈/.test(re + im) ? '≈ ' : ''; for (const sg of [' + ', ' − ']) lamT.push(ap + (re + sg + im).replace(/≈ /g, '') + 'i'); }
        const engT = resTxt ? resTxt.replace(/^.*?(=|≈)\s*/, '').replace(/^\[|\]$/g, '').split(/\s{2,}/).join(', ') : '';
        return { ans: 'λ = ' + lamT.join(', '), sub: '', note: TF('t.characteristic-polynomial-0.15bf7c', 'Characteristic polynomial: {0} = 0', '固有多項式：{0} = 0', poly) + (engT ? ' · ' + TF('t.the-engine.194154', 'The engine: {0}', 'エンジン：{0}', engT) : ''),
          steps: [TF('t.det-a-i.46163e', 'det(A − λI) = {0}', 'det(A − λI) = {0}', poly), TF('t.trace-det.3e1298', 'trace = {0}, det = {1}', 'トレース = {0}、det = {1}', fshow(tr(M)), fshow(det(M)))],
          blocks: rows.length ? [table(['λ', T('t.eigenvector.fe951c', 'Eigenvector', '固有ベクトル')], rows)] : [el('div', { class: 'it-note', text: T('t.no-real-eigenvalue-no-real.8acb37', 'No real eigenvalue: no real eigenvector', '実数の固有値がないので、実数の固有ベクトルはありません') })], answer: 'eigenvalues ' + resTxt };
      } },
    { k: 'cos', label: T('t.cosine-similarity.57484e', 'Cosine similarity', 'コサイン類似度'),
      fields: [['a', 'a', '1 2 3', { keys: 'list' }], ['b', 'b', '2 4 5', { keys: 'list' }]],
      ex: [[TC('near', 't.close.bbfa77', 'Close', '近い'), { a: '1 2 3', b: '2 4 5' }], [T('t.orthogonal.3e7b31', 'Orthogonal', '直交'), { a: '1 0 2', b: '0 3 0' }], [T('t.word-counts.b49ad2', 'Word counts', '単語の数'), { a: '3 0 1 2', b: '1 1 0 2' }]],
      hint: T('t.cos-a-b-a-b-1-the-same.8b139d', 'cos θ = a·b ÷ (|a|·|b|): 1 the same direction, 0 at right angles, −1 opposite. Used to compare documents (word counts) and in recommendation.', 'cos θ = a・b ÷ (|a|・|b|)：1 なら同じ向き、0 なら直角、−1 なら逆向き。文書の比較（単語の数）や推薦に使われます。'),
      input: (v) => v.a + ' · ' + v.b,
      compute: async (v, ctx) => {
        const a = H.numList(v.a, 'a', 1000), b = H.numList(v.b, 'b', 1000);
        if (!a.length || !b.length) return null;
        if (a.length !== b.length) throw SetErr('t.a-and-b-need-the-same-number.409baa', 'a and b need the same number of entries ({0} and {1})', 'a と b の個数をそろえてください（{0} と {1}）', a.length, b.length);
        const dot = a.reduce((s, x, i) => s + x * b[i], 0), na = Math.hypot(...a), nb = Math.hypot(...b);
        if (!na || !nb) throw SetErr('t.a-zero-vector-has-no.813410', 'A zero vector has no direction', '零ベクトルには向きがありません');
        const ec = await eng('(' + a.map((x, i) => '(' + x + ')*(' + b[i] + ')').join('+') + ')/(sqrt(' + a.map((x) => '(' + x + ')^2').join('+') + ')*sqrt(' + b.map((x) => '(' + x + ')^2').join('+') + '))');
        if (ctx.stale()) return null;
        const c = dot / (na * nb); // (θ from the sides of the triangle of the two directions: from cos θ it loses its digits near 0° and 180°)
        return { val: H.valueFor(ec || c), ans: 'cos θ = ' + (ec ? show(ec.v, ec.approx) : S(c)), sub: TF('t.x.9c65fb', '(θ ≈ {0}°)', '（θ ≈ {0}°）', S(2 * Math.atan2(Math.hypot(...a.map((x, i) => x / na - b[i] / nb)), Math.hypot(...a.map((x, i) => x / na + b[i] / nb))) * 180 / Math.PI, 5).replace(/^≈ /, '')),
          steps: [TF('t.a-b.128642', 'a·b = {0}', 'a・b = {0}', S(dot)), TF('t.a-b.7a5fb8', '|a| = {0}, |b| = {1}', '|a| = {0}、|b| = {1}', S(na), S(nb)), TF('t.cos.124e3a', 'cos θ = {0} ÷ ({1} × {2}) = {3}', 'cos θ = {0} ÷ ({1} × {2}) = {3}', S(dot), S(na), S(nb), S(c))], answer: 'cos = ' + S(c) };
      } },
    { k: 'root', fx: true, label: T('t.bisection-newton.d911f8', 'Bisection, Newton', '二分法・ニュートン法'),
      fields: [['f', 'f(x)', 'x^3 - 2x - 5', { keys: 'fx' }], ['m', T('t.method.883069', 'Method', '方法'), 'newton', { pick: [['bis', T('t.bisection.e4e227', 'Bisection', '二分法')], ['newton', T('t.newton.006b8c', 'Newton', 'ニュートン法')]] }], ['a', T('t.a-start-for-newton.e67b65', 'a (start for Newton)', 'a（ニュートン法の初期値）'), '2', { keys: 'value' }], ['b', T('t.b-bisection.d1eff8', 'b (bisection)', 'b（二分法）'), '3', { keys: 'value' }], ['tol', T('t.stop-when-the-change-is.f4ee8b', 'Stop when the change is under', '変化がこれより小さくなったら停止'), '1e-10', { keys: 'sci' }]],
      ex: [['x³ − 2x − 5', { f: 'x^3 - 2x - 5', a: '2', b: '3' }], ['√2: x² − 2', { f: 'x^2 - 2', a: '1', b: '2' }], ['cos x − x', { f: 'cos(x) - x', a: '0', b: '1' }]],
      hint: T('t.bisection-f-a-and-f-b-of.134225', 'Bisection: f(a) and f(b) of opposite signs; halve the interval keeping the sign change (slow but sure; the error halves each step). Newton: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ) (fast near the root; f′ by a small difference). The engine gives the root to compare.', '二分法：f(a) と f(b) が異符号；符号が変わる側を残して区間を半分に（遅いが確実、誤差は 1 回で半分）。ニュートン法：xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)（根の近くでとても速い。f′ は小さな差で求める）。比べる根はエンジンで求めます。'),
      input: (v) => v.f + ' (' + v.m + ')',
      compute: async (v, ctx) => {
        const f = fxParse(v.f);
        if (!f) return null;
        const g = (x) => f({ x });
        const tol = realIn(v.tol, T('t.tolerance.6d91e0', 'Tolerance', '許容誤差'), { min: 1e-15, max: 1 });
        const a = valIn(v.a, 'a'), at6 = (x) => S(x, 6).replace(/^≈ /, '');
        const r = v.m === 'bis' ? REAL.bisect(g, a, valIn(v.b, 'b'), tol) : REAL.newton(g, a, tol);
        if (r.k === 'same') throw SetErr('t.f-a-and-f-b-need-opposite.186dbe', 'f(a) and f(b) need opposite signs (now {0} and {1})', 'f(a) と f(b) を異符号にしてください（今は {0} と {1}）', S(r.fa, 4), S(r.fb, 4));
        if (r.k === 'jump') throw SetErr('t.the-sign-changes-at-x-but-f.5ead70', 'The sign changes at x = {0}, but f(x) is not 0 there (it jumps or goes to infinity): no root was found', 'x = {0} で符号は変わりますが、そこで f(x) は 0 になりません（値が飛ぶか、無限大になります）。根は見つかりませんでした', at6(r.x));
        if (r.k === 'flat') throw SetErr('t.f-x-is-0-at-x-newton-stops.bd8ac8', 'f′(x) is 0 at x = {0}: Newton stops', 'x = {0} で f′(x) = 0 になり、ニュートン法が止まりました', at6(r.x));
        if (r.k === 'far') throw SetErr('t.newton-does-not-converge.32d2ba', 'Newton does not converge from this start', 'この初期値ではニュートン法が収束しません');
        const root = r.x, rows = r.steps.map((q, k) => [String(k + 1), S(q[0]), v.m === 'bis' ? S(q[1]) : S(q[1], 4), v.m === 'bis' ? S(q[2]) : S(q[2], 6), v.m === 'bis' ? S(q[3], 4) : S(q[3])]);
        // the engine's root near the one found (a numeric solve near it)
        const er = await A.Bridge.send('calc', { expr: 'newtonsolve(' + engF(v.f) + ', ' + root + ')', opts: engOpts({ approx: 'auto', base: 10, grouping: false, notation: 'normal', precision: 20, units: 'none' }), timeout: 4000 });
        if (ctx.stale()) return null;
        const ek = window.QalcCore.answer.kindOf(er), et = ek.kind === 'value' ? ek.last : '';
        const head = v.m === 'bis' ? ['n', 'a', 'b', 'm', 'f(m)'] : ['n', 'xₙ', 'f(xₙ)', 'f′(xₙ)', 'xₙ₊₁'];
        const span = Math.max(1, Math.abs(root) * 0.5);
        return { val: H.valueFor(root), ans: 'x ≈ ' + S(root, 12).replace(/^≈ /, ''), sub: TF('t.steps.a6aec1', '({0} steps)', '（{0} 回）', rows.length), note: et ? TF('t.the-engine.194154', 'The engine: {0}', 'エンジン：{0}', et) : '',
          blocks: [plot(g, root - span, root + span, [[root, 0]]), table(head, rows)], answer: v.f + ' = 0: x ≈ ' + S(root, 12) + ' (' + rows.length + ')', table: { head, rows, title: v.f } };
      } },
    { k: 'interp', label: T('t.interpolation.6a9858', 'Interpolation', '補間'),
      fields: [['p', T('t.points-x-y-one-a-line.c7ea6d', 'Points x y (one per line)', '点 x y（1 行に 1 つ）'), '1 1\n2 8\n4 64', { multi: true, rows: 3, keys: 'list' }], ['x', T('t.x-to-find.97cbda', 'x to find', '求める x'), '3', { keys: 'value' }]],
      ex: [[T('t.3-points.b23f7c', '3 points', '3 点'), { p: '1 1\n2 8\n4 64', x: '3' }], [T('t.2-points-linear.909f74', '2 points (linear)', '2 点（線形）'), { p: '10 20\n30 50', x: '18' }], [T('t.a-table-of-sin.eb47ff', 'A table of sin', 'sin の表'), { p: '0 0\n0.5 0.4794\n1 0.8415\n1.5 0.9975', x: '0.8' }]],
      hint: T('t.linear-interpolation-the.5df5ae', 'Linear interpolation: the straight line through two points. Lagrange: the polynomial of degree n − 1 through the n points, P(x) = Σ yᵢ·Πⱼ≠ᵢ (x − xⱼ)/(xᵢ − xⱼ). Exact fractions; many points of a smooth function can swing between them (Runge).', '線形補間：2 点を通る直線。ラグランジュ補間：n 点を通る n − 1 次の多項式、P(x) = Σ yᵢ・Πⱼ≠ᵢ (x − xⱼ)/(xᵢ − xⱼ)。分数で正確に計算します。点を増やすと点の間で大きく揺れることがあります（ルンゲ現象）。'),
      input: (v) => H.oneLine(v.p) + '; x = ' + v.x,
      compute: async (v) => {
        const pts = H.lines(v.p, 12).map((l, i) => { const t = H.numParts(l, A.commaMode() ? /[;\s]+/ : /[,;\s]+/); if (t.length !== 2) /* ((2.3.1, VL-3) 1,200 1 was the point (1, 200), and 4 1,200 (4, 1), with no word) */ throw SetErr('t.line-x-and-y.026c8d', 'Line {0}: x and y', '{0} 行目：x と y を書いてください', i + 1); return [fparse(t[0]), fparse(t[1])]; });
        if (pts.length < 2 || !String(v.x).trim()) return null;
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (fzero(fsub(pts[i][0], pts[j][0]))) throw SetErr('t.two-points-with-the-same-x.5d7dea', 'Two points with the same x', '同じ x の点が 2 つあります');
        const X = fparse(v.x);
        let val = F(0n);
        const terms = [];
        pts.forEach(([xi, yi], i) => { let L = F(1n); pts.forEach(([xj], j) => { if (j !== i) L = fmul(L, fdiv(fsub(X, xj), fsub(xi, xj))); }); val = fadd(val, fmul(yi, L)); terms.push(TF('t.l.d0dddd', '{0} × L{1}({2}) = {0} × {3}', '{0} × L{1}({2}) = {0} × {3}', fshow(yi), i, fshow(X), fshow(L))); });
        // the coefficients of P (fractions): Σ yᵢ Lᵢ(x) expanded
        const n = pts.length; let coef = Array(n).fill(F(0n));
        pts.forEach(([xi, yi], i) => { let poly = [F(1n)], den = F(1n); pts.forEach(([xj], j) => { if (j === i) return; const np = Array(poly.length + 1).fill(F(0n)); poly.forEach((c, k) => { np[k + 1] = fadd(np[k + 1], c); np[k] = fsub(np[k], fmul(c, xj)); }); poly = np; den = fmul(den, fsub(xi, xj)); }); poly.forEach((c, k) => { coef[k] = fadd(coef[k], fdiv(fmul(c, yi), den)); }); });
        const pTxt = coef.map((c, k) => ({ c, k })).reverse().filter((t) => !fzero(t.c)).map((t, i) => { const neg = t.c.n < 0n, a = F(babs(t.c.n), t.c.d), co = a.n === 1n && a.d === 1n && t.k ? '' : ftext(a); return (i ? (neg ? ' − ' : ' + ') : (neg ? '−' : '')) + co + (t.k ? 'x' + (t.k > 1 ? '^' + t.k : '') : ''); }).join('') || '0';
        const fP = (x) => coef.reduce((s, c, k) => s + fnum(c) * Math.pow(x, k), 0);
        const xs = pts.map((p) => fnum(p[0])), lo = Math.min(...xs, fnum(X)), hi = Math.max(...xs, fnum(X)), pad = (hi - lo) * 0.1 || 1;
        return { val: H.valueFor(val), ans: 'P(' + fshow(X) + ') = ' + fshow(val), sub: val.d !== 1n ? '(≈ ' + S(fnum(val)).replace(/^≈ /, '') + ')' : '', note: 'P(x) = ' + pTxt, steps: terms,
          blocks: [plot(fP, lo - pad, hi + pad, pts.map((p) => [fnum(p[0]), fnum(p[1])]).concat([[fnum(X), fnum(val)]]))], answer: 'P(' + ftext(X) + ') = ' + ftext(val) + '; P(x) = ' + pTxt };
      } },
    { k: 'euler', fx: true, label: T('t.euler-s-method.c0e444', 'Euler’s method', 'オイラー法'),
      fields: [['f', 'dy/dx = f(x, y)', 'x + y', { keys: 'fxy' }], ['x0', 'x₀', '0', { keys: 'value' }], ['y0', 'y₀', '1', { keys: 'value' }], ['h', T('t.step-h.1e5d85', 'Step h', '刻み h'), '0.1', { keys: 'value' }], ['xe', T('t.to-x.2ef081', 'To x', '終わりの x'), '1', { keys: 'value' }], ['ex', T('t.exact-y-x-to-compare.2ff5a1', 'Exact y(x) to compare (optional)', '比べる正確な解 y(x)（省略可）'), '2exp(x) - x - 1', { keys: 'fx' }]],
      ex: [["y' = x + y", { f: 'x + y', x0: '0', y0: '1', h: '0.1', xe: '1', ex: '2exp(x) - x - 1' }], ["y' = y (h = 0.25)", { f: 'y', x0: '0', y0: '1', h: '0.25', xe: '1', ex: 'exp(x)' }], [T('t.cooling.5569ac', 'Cooling', '冷却'), { f: '-0.2*(y - 20)', x0: '0', y0: '90', h: '1', xe: '10', ex: '20 + 70exp(-0.2x)' }]],
      hint: T('t.y-y-h-f-x-y-the-slope-at-the.8fd4df', 'yₙ₊₁ = yₙ + h·f(xₙ, yₙ): the slope at the start of each step. The error of one step is about h², at the end about h (halve h, halve the error). The improved method (Heun) is shown beside it.', 'yₙ₊₁ = yₙ ＋ h・f(xₙ, yₙ)：各刻みの最初の傾きで進みます。1 回の誤差は約 h²、最後では約 h（h を半分にすると誤差も約半分）。改良オイラー法（ホイン法）も並べます。'),
      input: (v) => "y' = " + v.f + ', y(' + v.x0 + ') = ' + v.y0 + ', h = ' + v.h,
      compute: async (v) => {
        const fxy = fxParse(v.f, ['x', 'y']);
        if (!fxy) return null;
        const f = (at) => REAL.need(fxy(at), at.x);
        const x0 = valIn(v.x0, 'x₀'), y0 = valIn(v.y0, 'y₀'), h = valIn(v.h, 'h'), xe = valIn(v.xe, T('t.to-x.2ef081', 'To x', '終わりの x'));
        if (!(h !== 0) || (xe - x0) / h < 0) throw SetErr('t.h-must-lead-from-x-to-the.0f4ae1', 'h must lead from x₀ to the end', 'h は x₀ から終わりへ向かう値にしてください');
        const N = Math.round((xe - x0) / h);
        // ((2.3.0, NG-745) not one step fits: it answered y(x₀), 0 steps, as if it had gone to the end)
        if (N === 0 && xe !== x0) throw SetErr('t.h-is-longer-than-the-way.fd884c', 'h is longer than the way from x₀ to the end', 'h が x₀ から終わりまでの長さを超えています');
        if (N > 2000) throw SetErr('t.up-to-steps.8a9479', 'Up to {0} steps', '{0} 回までです', 2000);
        const given = String(v.ex || '').trim() ? fxParse(v.ex) : null, exact = given && ((at) => REAL.need(given(at), at.x));
        let x = x0, y = y0, yh = y0;
        const rows = [[String(0), S(x, 6), S(y, 8), S(yh, 8), exact ? S(exact({ x }), 8) : '']];
        for (let k = 1; k <= N; k++) {
          const s = f({ x, y }); const yn = y + h * s;
          const s1 = f({ x, y: yh }), s2 = f({ x: x + h, y: yh + h * s1 }); const yhn = yh + h * (s1 + s2) / 2;
          x = x0 + k * h; y = yn; yh = yhn;
          if (k <= 40 || k === N) rows.push([String(k), S(x, 6), S(y, 8), S(yh, 8), exact ? S(exact({ x }), 8) : '']);
        }
        const ey = exact ? exact({ x }) : null;
        return { val: H.valueFor(y), ans: 'y(' + S(x, 6).replace(/^≈ /, '') + ') ≈ ' + S(y, 8).replace(/^≈ /, ''), sub: '(' + TF('t.steps.b491ad', '{0} steps', '{0} 回', N) + ')', note: exact ? TF('t.exact-error-of-euler-of-heun.c106dc', 'Exact {0}: error of Euler {1}, of Heun {2}', '正確な値 {0}：オイラー法の誤差 {1}、ホイン法の誤差 {2}', S(ey, 8), S(y - ey, 3), S(yh - ey, 3)) : '',
          blocks: [table(['n', 'x', T('t.euler.722e3c', 'Euler', 'オイラー'), T('t.heun.d328b2', 'Heun', 'ホイン'), T('t.exact.0cae74', 'Exact', '正確')], rows)], answer: "Euler y' = " + v.f + ': y(' + S(x, 6) + ') ≈ ' + S(y, 8) };
      } },
    { k: 'integ', fx: true, label: T('t.trapezoid-simpson.ee0524', 'Trapezoid, Simpson', '台形・シンプソン'),
      fields: [['f', 'f(x)', 'exp(-x^2)', { keys: 'fx' }], ['a', 'a', '0', { keys: 'value' }], ['b', 'b', '1', { keys: 'value' }], ['n', T('t.intervals-n.9be135', 'Intervals n', '区間の数 n'), '4', { mode: 'numeric', keys: 'count' }]],
      ex: [['e^(−x²), 0–1', { f: 'exp(-x^2)', a: '0', b: '1', n: '4' }], ['x³, 0–2', { f: 'x^3', a: '0', b: '2', n: '2' }], ['sin x, 0–π', { f: 'sin(x)', a: '0', b: 'pi', n: '6' }], ['1/x, 1–2', { f: '1/x', a: '1', b: '2', n: '10' }]],
      hint: T('t.trapezoid-h-f-2-f-f-f-2.59109e', 'Trapezoid: h·(f₀/2 + f₁ + … + fₙ₋₁ + fₙ/2), error about h². Simpson (n even): h/3·(f₀ + 4f₁ + 2f₂ + 4f₃ + … + fₙ), error about h⁴ — exact for polynomials up to x³. The exact value by the engine’s integral.', '台形公式：h・(f₀/2 + f₁ + … + fₙ₋₁ + fₙ/2)、誤差は約 h²。シンプソンの公式（n は偶数）：h/3・(f₀ + 4f₁ + 2f₂ + 4f₃ + … + fₙ)、誤差は約 h⁴（3 次までの多項式なら正確）。正確な値はエンジンの積分で求めます。'),
      input: (v) => '∫ ' + v.f + ' (' + v.a + ' … ' + v.b + ', n = ' + v.n + ')',
      compute: async (v, ctx) => {
        const fx = fxParse(v.f);
        if (!fx) return null;
        const f = (at) => REAL.need(fx(at), at.x);
        const pa = fxParse(v.a, []), pb = fxParse(v.b, []);
        const a = REAL.need(pa({})), b = REAL.need(pb({})), n = countIn(v.n, 'n', { min: 1, max: 100000 });
        if (a === b) throw SetErr('t.a-and-b-two-different.153d95', 'a and b: two different numbers', 'a と b は異なる 2 つの数です');
        const h = (b - a) / n, ys = Array.from({ length: n + 1 }, (z, k) => f({ x: a + k * h }));
        const trap = h * (ys[0] / 2 + ys.slice(1, -1).reduce((s, y) => s + y, 0) + ys[n] / 2);
        const simp = n % 2 ? null : h / 3 * ys.reduce((s, y, k) => s + y * (k === 0 || k === n ? 1 : k % 2 ? 4 : 2), 0);
        const ex = await eng('integrate(' + engF(v.f) + ', ' + engF(v.a, []) + ', ' + engF(v.b, []) + ')');
        if (ctx.stale()) return null;
        const off = (x) => (ex ? S(x - Number(ex.v), 3) : '—');
        const rows = [[T('t.trapezoid.474643', 'Trapezoid', '台形'), S(trap, 12), off(trap)], [T('t.simpson.e891f7', 'Simpson', 'シンプソン'), simp === null ? T('t.n-must-be-even.c54252', 'n must be even', 'n は偶数') : S(simp, 12), simp === null ? '—' : off(simp)], [T('t.exact-engine.927bae', 'Exact (engine)', '正確（エンジン）'), ex ? show(ex.v, ex.approx) : '—', '']];
        const fill = [];
        for (let k = 0; k < Math.min(n, 60); k++) fill.push([[a + k * h, 0], [a + k * h, ys[k]], [a + (k + 1) * h, ys[k + 1]], [a + (k + 1) * h, 0]]);
        return { val: H.valueFor(trap), ans: TF('t.trapezoid.62e439', 'Trapezoid {0}', '台形 {0}', S(trap, 10)), sub: simp !== null ? TF('t.simpson.5cd63c', '(Simpson {0})', '（シンプソン {0}）', S(simp, 10)) : '',
          blocks: [table([T('t.rule.78e179', 'Rule', '公式'), T('t.value.8dce17', 'Value', '値'), T('t.error.7f2f6a', 'Error', '誤差')], rows), plot((x) => fx({ x }), a, b, null, { fill })], answer: '∫ ' + v.f + ': trapezoid ' + S(trap, 10) + (simp !== null ? ', Simpson ' + S(simp, 10) : '') + (ex ? ', exact ' + show(ex.v, ex.approx) : ''), table: { head: [T('t.rule.78e179', 'Rule', '公式'), T('t.value.8dce17', 'Value', '値'), T('t.error.7f2f6a', 'Error', '誤差')], rows, title: '∫ ' + v.f } };
      } }
  ];
  Q.add('linalg', (arg) => H.modeTool('linalg', T('t.linear-algebra-and-numerical.c19695', 'Linear algebra and numerical analysis', '線形代数と数値解析'), MODES(), arg));
})();
