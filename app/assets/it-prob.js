'use strict';
/* QCalc 2.0.0 (group 3, item 17) — more probability and statistics: conditional probability and Bayes (the table and the tree), expected values,
 * Markov chains, hypothesis tests (z with the errors and the power, t, χ²) with p-values by the engine, correlation and R², moving averages and
 * exponential smoothing, x̄-R control charts, OC curves and Monte Carlo. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, eng, show, showN, countIn, realIn } = H;
  Q._.prob = Q._.prob || {};
  const S = (x, d) => showN(x, d || 6), REAL = window.QalcCore.real;
  const S0 = (x, d) => S(x, d).replace(/^≈ /, '');
  const pr = (t, nm) => { const s = String(t).trim(); const pc = /%$/.test(s); const fr = /^(\d+)\s*\/\s*(\d+)$/.exec(s); const x = fr ? Number(fr[1]) / Number(fr[2]) : realIn(s.replace(/%$/, ''), nm) / (pc ? 100 : 1); if (!(x >= 0 && x <= 1)) throw SetErr('t.a-probability-from-0-to-1-or.8883ac', '{0}: a probability from 0 to 1 (or %)', '{0}：確率は 0〜1（または %）です', nm); return x; };
  // ((2.0.0, the review of 12-07 14:38, 5) a significance level of 0 or 1 gives infinite critical values: more than 0 and less than 1)
  const alpha = (t) => { const a = pr(t, 'α'); if (!(a > 0 && a < 1)) throw SetErr('t.more-than-0-and-less-than-1.83c967', 'α: more than 0 and less than 1', 'α：0 より大きく 1 より小さい値にしてください'); return a; };

  // ------------------------------------------------------------ numbers: the normal distribution (for pictures and the power), its inverse
  function erfc(x) {
    const z = Math.abs(x);
    let r;
    if (z < 3) { let s = 0, t = z, n = 0; while (Math.abs(t) > 1e-17 * Math.max(1, Math.abs(s)) && n < 200) { s += t / (2 * n + 1); n++; t *= -z * z / n; } r = 1 - 2 / Math.sqrt(Math.PI) * s; }
    else { let f = 0; for (let k = 60; k >= 1; k--) f = k / 2 / (z + f); r = Math.exp(-z * z) / Math.sqrt(Math.PI) / (z + f); }
    return x >= 0 ? r : 2 - r;
  }
  const Phi = (x) => 0.5 * erfc(-x / Math.SQRT2);
  // the inverse (Acklam), then two Newton steps on Phi
  function invPhi(p) {
    if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
    const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.383577518672690e2, -3.066479806614716e1, 2.506628277459239],
      b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1],
      c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
      d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
    let x;
    if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p > 1 - 0.02425) { const q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else { const q = p - 0.5, r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    for (let i = 0; i < 2; i++) { const e = Phi(x) - p; x -= e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2); }
    return x;
  }
  Object.assign(Q._.prob, { erfc, Phi, invPhi });
  // the p-values by the engine: two-sided for z and t, upper for χ²
  const pZ = (z) => eng('erfc(' + Math.abs(z) + '/sqrt(2))');
  const pT = (t, df) => eng('betainc(' + df + '/(' + df + '+(' + t + ')^2);' + (df / 2) + ';1/2)');
  // (igamma is the upper incomplete gamma Γ(a, x), not divided by Γ(a))
  const pChi = (x, df) => eng('igamma(' + (df / 2) + ';' + (x / 2) + ')/gamma(' + (df / 2) + ')');
  const mean = (a) => H.moments(a).mean, sd = (a) => Math.sqrt(H.moments(a).sxx / (a.length - 1)); // ((2.3.2, M7-8) exact sums)

  // ------------------------------------------------------------ a small chart: lines of points (x, y) with marks
  function chart(series, o) {
    o = o || {};
    const W = 320, Hh = 170, L = 38, B = 22, all = series.flatMap((s) => s.pts);
    if (!all.length) return '';
    let x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0])), y0 = o.y0 !== undefined ? o.y0 : Math.min(...all.map((p) => p[1])), y1 = o.y1 !== undefined ? o.y1 : Math.max(...all.map((p) => p[1]));
    for (const h of o.hlines || []) { y0 = Math.min(y0, h.y); y1 = Math.max(y1, h.y); }
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) { y1 = y0 + 1; }
    const pad = (y1 - y0) * 0.06; y0 -= o.y0 !== undefined ? 0 : pad; y1 += o.y1 !== undefined ? 0 : pad;
    const X = (x) => L + (x - x0) / (x1 - x0) * (W - L - 8), Y = (y) => Hh - B - (y - y0) / (y1 - y0) * (Hh - B - 8);
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': o.aria || T('t.chart.66c773', 'Chart', 'グラフ') });
    s.append(svg('line', { x1: L, y1: Hh - B, x2: W - 6, y2: Hh - B, class: 'it-ch-ax' }), svg('line', { x1: L, y1: 6, x2: L, y2: Hh - B, class: 'it-ch-ax' }),
      svg('text', { x: L - 3, y: Y(y1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, S(y1, 3).replace(/^≈ /, '')), svg('text', { x: L - 3, y: Y(y0), 'text-anchor': 'end', class: 'it-ch-t' }, S(y0, 3).replace(/^≈ /, '')),
      svg('text', { x: L, y: Hh - 6, class: 'it-ch-t' }, S(x0, 3).replace(/^≈ /, '')), svg('text', { x: W - 8, y: Hh - 6, 'text-anchor': 'end', class: 'it-ch-t' }, S(x1, 3).replace(/^≈ /, '')));
    for (const h of o.hlines || []) s.append(svg('line', { x1: L, x2: W - 6, y1: Y(h.y), y2: Y(h.y), class: 'it-ch-h ' + (h.cls || '') }), svg('text', { x: W - 8, y: Y(h.y) - 3, 'text-anchor': 'end', class: 'it-ch-t' }, h.label || ''));
    series.forEach((sr, i) => {
      if (sr.pts.length > 1 && !sr.dots && !sr.noline) s.append(svg('path', { d: sr.pts.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' '), class: 'it-ch-l c' + (sr.c !== undefined ? sr.c : i) })); // num-ok: draw
      if (sr.marks || sr.dots) sr.pts.forEach((p, k) => s.append(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: sr.dots ? 1.6 : 3, class: 'it-ch-d c' + (sr.c !== undefined ? sr.c : i) + (sr.bad && sr.bad[k] ? ' bad' : '') })));
    });
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ Markov chains
  function matIn(t) {
    const rows = H.lines(t, 12).map((l) => H.numList(l, T('t.matrix.58947e', 'Matrix', '行列'), 12));
    if (!rows.length) return null;
    const n = rows.length;
    rows.forEach((r, i) => { if (r.length !== n) throw SetErr('t.the-matrix-must-be-square.7739da', 'The matrix must be square ({0} rows: {0} numbers per row)', '行列は正方形にしてください（{0} 行なら 1 行に {0} 個）', n); const s = r.reduce((a, x) => a + x, 0); if (r.some((x) => x < 0) || Math.abs(s - 1) > 1e-9) throw SetErr('t.row-must-add-up-to-1-now.a5495a', 'Row {0} must add up to 1 (now {1})', '{0} 行目の合計を 1 にしてください（今は {1}）', i + 1, S(s)); });
    return rows;
  }
  const vecMul = (v, P) => P[0].map((x, j) => v.reduce((s, vi, i) => s + vi * P[i][j], 0));
  // the stationary distribution: π(P − I) = 0, Σπ = 1 (Gauss with pivoting)
  function stationary(P) {
    const n = P.length, M = [];
    for (let j = 0; j < n; j++) { const row = []; for (let i = 0; i < n; i++) row.push(P[i][j] - (i === j ? 1 : 0)); row.push(0); M.push(row); }
    M[n - 1] = Array(n).fill(1).concat([1]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-12) return null;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  }
  Object.assign(Q._.prob, { vecMul, stationary });

  // ------------------------------------------------------------ control charts and OC curves
  const XR = { 2: [1.880, 0, 3.267], 3: [1.023, 0, 2.574], 4: [0.729, 0, 2.282], 5: [0.577, 0, 2.114], 6: [0.483, 0, 2.004], 7: [0.419, 0.076, 1.924], 8: [0.373, 0.136, 1.864], 9: [0.337, 0.184, 1.816], 10: [0.308, 0.223, 1.777] };
  // P(X ≤ c) for X ~ B(n, p), in logarithms: ((2.0.0, the review of 12-07 16:02, 20) the first term (1 − p)ⁿ is below 1e-308 for n = 10000 and
  // p = 10 %, and the sum from it was 0 where the true value is about 0.5); the terms added as exp(log term − the largest log term)
  function binomCdf(c, n, p) {
    if (p >= 1) return c >= n ? 1 : 0;
    if (p <= 0 || c >= n) return 1;
    if (c < 0) return 0;
    const lr = Math.log(p) - Math.log1p(-p), logs = [];
    let lt = n * Math.log1p(-p), mx = -Infinity;
    for (let k = 0; k <= c; k++) { logs.push(lt); if (lt > mx) mx = lt; lt += Math.log((n - k) / (k + 1)) + lr; }
    let s = 0;
    for (const v of logs) s += Math.exp(v - mx);
    return Math.min(1, Math.exp(mx + Math.log(s)));
  }
  Object.assign(Q._.prob, { binomCdf, XR });

  // ------------------------------------------------------------ random numbers with a seed (mulberry32)
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // ------------------------------------------------------------ the tree of Bayes drawn
  function bayesTree(pa, pba, pbn, na, nb) {
    // (D-275: the last boxes as wide as their words, and the whole tree in sight on a screen of 320 px: their ends were cut off)
    const fb = (x) => S(x, 4).replace(/^≈ /, ''), last = Math.max(...[pa * pba, (1 - pa) * pbn].map((x) => H.txtW(nb + ' ' + fb(x), 12)), ...[pa * (1 - pba), (1 - pa) * (1 - pbn)].map((x) => H.txtW('¬' + nb + ' ' + fb(x), 12))) + 12, X3 = Math.max(282, 234 + last / 2), W = Math.ceil(Math.max(330, X3 + last / 2 + 2));
    const Hh = 190, s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, style: W <= 400 ? 'max-width:100%;height:auto' : '', class: 'it-chart it-btree2', role: 'img', 'aria-label': T('t.probability-tree.728ab7', 'Probability tree', '確率の木') });
    const node = (x, y, t, cls) => { const w = H.txtW(t, 12) + 12; s.append(svg('rect', { x: x - w / 2, y: y - 11, width: w, height: 22, rx: 6, class: 'it-bt2-n ' + (cls || '') }), svg('text', { x, y: y + 4, 'text-anchor': 'middle', class: 'it-ch-t2' }, t)); };
    const edge = (x1, y1, x2, y2, t) => { s.append(svg('line', { x1, y1, x2, y2, class: 'it-ch-ax' }), svg('text', { x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 4, 'text-anchor': 'middle', class: 'it-ch-t' }, t)); };
    const f = fb;
    edge(30, 95, 110, 45, f(pa)); edge(30, 95, 110, 145, f(1 - pa));
    edge(140, 45, 230, 20, f(pba)); edge(140, 45, 230, 70, f(1 - pba)); edge(140, 145, 230, 120, f(pbn)); edge(140, 145, 230, 170, f(1 - pbn));
    node(22, 95, '●'); node(118, 45, na); node(118, 145, '¬' + na);
    node(X3, 20, nb + ' ' + f(pa * pba), 'hit'); node(X3, 70, '¬' + nb + ' ' + f(pa * (1 - pba))); node(X3, 120, nb + ' ' + f((1 - pa) * pbn), 'hit2'); node(X3, 170, '¬' + nb + ' ' + f((1 - pa) * (1 - pbn)));
    return el('div', { class: 'it-tw it-scroll' }, s);
  }

  // ------------------------------------------------------------ the modes
  const MODES = () => [
    { k: 'bayes', label: T('t.bayes.2c67b1', 'Bayes', 'ベイズ'),
      fields: [['pa', T('t.p-a-before-prior.1c433a', 'P(A): before (prior)', 'P(A)：事前確率'), '0.01', { ph: '0.01, 1%', keys: 'percent' }], ['pba', T('t.p-b-a.f119b9', 'P(B | A)', 'P(B | A)'), '0.9', { keys: 'percent' }], ['pbn', T('t.p-b-not-a.67ae0f', 'P(B | not A)', 'P(B | A でない)'), '0.05', { keys: 'percent' }],
        ['na', T('t.a-is.7ea87b', 'A is', 'A は'), T('t.ill.e233f0', 'ill', '病気'), { keys: 'words' }], ['nb', T('t.b-is.fb4a22', 'B is', 'B は'), T('t.positive.c4c6c5', 'positive', '陽性'), { keys: 'words' }]],
      ex: [[T('t.a-test-1-ill.41f2d1', 'A test (1% ill)', '検査（1% が病気）'), { pa: '0.01', pba: '0.9', pbn: '0.05', na: T('t.ill.e233f0', 'ill', '病気'), nb: T('t.positive.c4c6c5', 'positive', '陽性') }], [T('t.spam-filter.523d16', 'Spam filter', '迷惑メール'), { pa: '0.4', pba: '0.7', pbn: '0.02', na: T('t.spam.ded982', 'spam', '迷惑'), nb: T('t.free.7cfd4d', '“free”', '「無料」') }],
        [T('t.faulty-machine.404258', 'Faulty machine', '不良の機械'), { pa: '0.3', pba: '0.04', pbn: '0.01', na: T('t.machine-2.56f188', 'machine 2', '機械 2'), nb: T('t.faulty.a10064', 'faulty', '不良') }]],
      hint: T('t.p-a-b-p-b-a-p-a-p-b-with-p-b.32a2bb', 'P(A | B) = P(B | A)·P(A) ÷ P(B), with P(B) = P(B | A)·P(A) + P(B | not A)·P(not A). The table counts 10,000 cases: an unlikely A stays fairly unlikely after a positive result when false positives are common.', 'P(A | B) = P(B | A)・P(A) ÷ P(B)、P(B) = P(B | A)・P(A) ＋ P(B | A でない)・P(A でない)。表は 10,000 件で数えます：A がまれなら、誤って B になる人が多いので、B でも A の確率はそれほど高くなりません。'),
      input: (v) => 'P(A)=' + v.pa + ', P(B|A)=' + v.pba + ', P(B|¬A)=' + v.pbn,
      compute: async (v, ctx) => {
        if (![v.pa, v.pba, v.pbn].every((x) => String(x).trim())) return null;
        const pa = pr(v.pa, 'P(A)'), pba = pr(v.pba, 'P(B|A)'), pbn = pr(v.pbn, 'P(B|¬A)');
        const na = String(v.na || 'A').trim().slice(0, 16) || 'A', nb = String(v.nb || 'B').trim().slice(0, 16) || 'B';
        const pb = pba * pa + pbn * (1 - pa);
        if (pb === 0) throw SetErr('t.p-b-is-0-b-never-happens.a5cc82', 'P(B) is 0: B never happens', 'P(B) が 0 です：B は起こりません');
        const [post, postN] = await Promise.all([eng('(' + pba + '*' + pa + ')/(' + pba + '*' + pa + '+' + pbn + '*(1-' + pa + '))'), eng('((1-' + pba + ')*' + pa + ')/((1-' + pba + ')*' + pa + '+(1-' + pbn + ')*(1-' + pa + '))')]);
        if (ctx.stale()) return null;
        const N = 10000, c = (x) => A.groupText(String(Math.round(x * N)));
        const rows = [[na, c(pa * pba), c(pa * (1 - pba)), c(pa)], ['¬' + na, c((1 - pa) * pbn), c((1 - pa) * (1 - pbn)), c(1 - pa)], [T('t.total.b25928', 'Total', '合計'), c(pb), c(1 - pb), A.groupText(String(N))]];
        return { val: H.valueFor(post || pba * pa / pb), ans: 'P(' + na + ' | ' + nb + ') = ' + (post ? show(post.v, post.approx) : S(pba * pa / pb)), sub: post ? '(' + S(Number(post.v) * 100, 4).replace(/^≈ /, '') + A.PCT + ')' : '',
          steps: [TF('t.p-b.6406b2', 'P(B) = {0} × {1} + {2} × {3} = {4}', 'P(B) = {0} × {1} ＋ {2} × {3} = {4}', S(pba), S(pa), S(pbn), S(1 - pa), S(pb)), TF('t.p-a-b.327b4e', 'P(A | B) = {0} × {1} ÷ {2} = {3}', 'P(A | B) = {0} × {1} ÷ {2} = {3}', S(pba), S(pa), S(pb), post ? show(post.v, post.approx) : '')],
          blocks: [block(TF('t.in-cases.434477', 'In {0} cases', '{0} 件で数えると', A.groupText(String(N))), table(['', nb, '¬' + nb, T('t.total.b25928', 'Total', '合計')], rows)), bayesTree(pa, pba, pbn, na, nb),
            el('div', { class: 'it-note', text: TF('t.p.d42570', 'P({0} | ¬{1}) = {2}', 'P({0} | ¬{1}) = {2}', na, nb, postN ? show(postN.v, postN.approx) : '—') })],
          answer: 'P(' + na + '|' + nb + ') = ' + (post ? show(post.v, post.approx) : ''), table: { head: ['', nb, '¬' + nb, T('t.total.b25928', 'Total', '合計')], rows, title: 'Bayes' } };
      } },
    { k: 'exp', label: T('t.expected-value.7afd56', 'Expected value', '期待値'),
      fields: [['x', T('t.values-and-probabilities-one.0be080', 'Values and probabilities (one per line)', '値と確率（1 行に 1 つ）'), '0 0.5\n100 0.3\n1000 0.15\n10000 0.05', { multi: true, rows: 4, keys: 'list' }]],
      ex: [[T('t.a-lottery.222c1a', 'A lottery', 'くじ'), { x: '0 0.5\n100 0.3\n1000 0.15\n10000 0.05' }], [T('t.a-die.3c98d0', 'A die', 'さいころ'), { x: '1 1/6\n2 1/6\n3 1/6\n4 1/6\n5 1/6\n6 1/6' }], [T('t.counts.35ecb6', 'Counts', '回数'), { x: '0 12\n1 25\n2 8\n3 5' }]],
      hint: T('t.e-x-x-p-v-x-x-e-p-e-x-e-x-v.5023c2', 'E[X] = Σ x·p; V[X] = Σ (x − E)²·p = E[X²] − E[X]²; σ = √V. Counts instead of probabilities are divided by their total.', 'E[X] = Σ x・p、V[X] = Σ (x − E)²・p = E[X²] − E[X]²、σ = √V。確率の代わりに回数を書くと、合計で割ります。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v, ctx) => {
        const L = H.lines(v.x, 200).map((l, i) => { const p = l.split(/[\s;]+/).filter(Boolean); if (p.length < 2) throw SetErr('t.line-a-value-and-its.ac63e1', 'Line {0}: a value and its probability', '{0} 行目：値と確率を書いてください', i + 1); const fr = /^(\d+)\/(\d+)$/.exec(p[1]), q = fr ? Number(fr[1]) / Number(fr[2]) : realIn(p[1], T('t.probability.d9fdae', 'Probability', '確率'), { min: 0 }); return [realIn(p[0], T('t.value.8dce17', 'Value', '値')), q, fr ? '(' + fr[1] + '/' + fr[2] + ')' : String(q)]; });
        if (!L.length) return null;
        const tot = L.reduce((s, x) => s + x[1], 0);
        if (!(tot > 0)) throw SetErr('t.the-probabilities-add-up-to.237d32', 'The probabilities add up to 0', '確率の合計が 0 です');
        const P = L.map(([x, p]) => [x, p / tot]);
        const mo = H.moments(L.map((l) => l[0]), null, L.map((l) => l[1])), E = mo.mean, V = mo.sxx / tot;
        const ee = await eng('(' + L.map(([x, _p, q]) => '(' + x + ')*' + q).join('+') + ')/(' + L.map((l) => l[2]).join('+') + ')'); // (1/6 and the total as they are typed: a die is 3.5, not ≈ 3.5; LF-2)
        if (ctx.stale()) return null;
        const note = Math.abs(tot - 1) > 1e-9 ? TF('t.the-total-is-used-as-1-each.3b2b7a', 'The total {0} is used as 1 (each divided by it)', '合計 {0} を 1 として、それぞれを割りました', S(tot)) : '';
        return { val: H.valueFor(ee || E), ans: 'E[X] = ' + (ee ? show(ee.v, ee.approx) : S(E)), sub: '(V = ' + S(V) + ', σ = ' + S(Math.sqrt(V)) + ')', note,
          steps: [TF('t.e-x.e78a14', 'E[X] = {0}', 'E[X] = {0}', P.slice(0, 8).map(([x, p]) => S(x) + '×' + S(p, 4)).join(' + ') + (P.length > 8 ? ' + …' : '')), TF('t.v-x-x-e-p.f5b0c9', 'V[X] = Σ (x − E)²·p = {0}', 'V[X] = Σ (x − E)²・p = {0}', S(V)), TF('t.v.24b0f4', 'σ = √V = {0}', 'σ = √V = {0}', S(Math.sqrt(V)))],
          blocks: [table(['x', 'p', 'x·p'], P.map(([x, p]) => [S(x), S(p), S(x * p)]))], answer: 'E = ' + S(E) + ', V = ' + S(V) };
      } },
    { k: 'markov', label: T('t.markov-chain.316be9', 'Markov chain', 'マルコフ連鎖'),
      fields: [['P', T('t.transition-matrix-rows-add.aa8c0c', 'Transition matrix (rows add up to 1)', '推移行列（各行の合計 1）'), '0.7 0.2 0.1\n0.3 0.5 0.2\n0.2 0.3 0.5', { multi: true, rows: 3, keys: 'list' }], ['v', T('t.start-probabilities.214471', 'Start (probabilities)', '最初（確率）'), '1 0 0', { keys: 'list' }], ['n', TC('count', 't.steps.cdde4f', 'Steps', 'ステップ数'), '5', { mode: 'numeric', keys: 'count' }], ['names', T('t.names-of-the-states.6631f3', 'Names of the states', '状態の名前'), T('t.sunny-cloudy-rainy.2e2b4e', 'Sunny Cloudy Rainy', '晴 曇 雨'), { keys: 'words' }]],
      ex: [[T('t.weather.284af3', 'Weather', '天気'), { P: '0.7 0.2 0.1\n0.3 0.5 0.2\n0.2 0.3 0.5', v: '1 0 0', n: '5', names: T('t.sunny-cloudy-rainy.2e2b4e', 'Sunny Cloudy Rainy', '晴 曇 雨') }], [T('t.brands.ecd053', 'Brands', 'ブランドの乗り換え'), { P: '0.8 0.2\n0.3 0.7', v: '0.5 0.5', n: '10', names: 'A B' }]],
      hint: T('t.the-distribution-after-one.0a2bc8', 'The distribution after one step: (row vector) × P. After n steps: v·Pⁿ. The stationary distribution π (πP = π, Σπ = 1) is where it settles, whatever the start (for a regular chain).', '1 ステップ後の分布は（行ベクトル）× P、n ステップ後は v・Pⁿ。定常分布 π（πP = π、Σπ = 1）は、最初によらず落ち着く先です（正則な連鎖のとき）。'),
      input: (v) => H.oneLine(v.P) + '; v = ' + v.v + '; n = ' + v.n,
      compute: async (v) => {
        const P = matIn(v.P);
        if (!P) return null;
        const n = P.length, names = String(v.names || '').trim().split(/\s+/).filter(Boolean);
        const nm = (i) => names[i] || 'S' + (i + 1);
        let x = H.numList(v.v, T('t.start.952f37', 'Start', '最初'), 12);
        if (x.length !== n) throw SetErr('t.the-start-needs-numbers.ef2677', 'The start needs {0} numbers', '最初の分布は {0} 個です', n);
        if (Math.abs(x.reduce((s, y) => s + y, 0) - 1) > 1e-9) throw SetErr('t.the-start-must-add-up-to-1.6d09f9', 'The start must add up to 1', '最初の分布の合計を 1 にしてください');
        const steps = countIn(v.n, TC('count', 't.steps.cdde4f', 'Steps', 'ステップ数'), { min: 0, max: 1000 });
        const rows = [['0'].concat(x.map((y) => S(y, 5)))];
        for (let k = 1; k <= steps; k++) { x = vecMul(x, P); if (k <= 30 || k === steps) rows.push([String(k)].concat(x.map((y) => S(y, 5)))); }
        const pi = stationary(P);
        return { ans: x.map((y, i) => nm(i) + ' ' + S(y, 5)).join(', '), sub: TF('t.after-steps.08c18a', '(after {0} steps)', '（{0} ステップ後）', steps), note: pi ? TF('t.stationary.73f909', 'Stationary: {0}', '定常分布：{0}', pi.map((y, i) => nm(i) + ' ' + S(y, 5)).join(', ')) : '',
          blocks: [table([TC('trace', 't.step.dc416e', 'Step', 'ステップ')].concat(Array.from({ length: n }, (z, i) => nm(i))), rows)], answer: 'Markov n = ' + steps + ': ' + x.map((y, i) => nm(i) + '=' + S(y, 5)).join(' ') };
      } },
    { k: 'z', label: T('t.z-test-and-power.74ee8b', 'z-test and power', 'z 検定と検出力'),
      fields: [['m', T('t.sample-mean-x.d26b37', 'Sample mean x̄', '標本平均 x̄'), '52.1', { keys: 'dec' }], ['mu', T('t.mean-of-the-hypothesis.703e89', 'Mean of the hypothesis μ₀', '仮説の平均 μ₀'), '50', { keys: 'dec' }], ['s', T('t.known.91faab', 'σ (known)', 'σ（既知）'), '6', { keys: 'dec' }], ['n', 'n', '36', { mode: 'numeric', keys: 'count' }],
        ['a', T('t.significance-level.d52029', 'Significance level α', '有意水準 α'), '0.05', { keys: 'percent' }], ['mu1', T('t.a-true-mean-for-the-power.98e932', 'A true mean μ₁ for the power (optional)', '検出力の真の平均 μ₁（省略可）'), '53', { keys: 'dec' }]],
      ex: [[T('t.fill-weight.6867ab', 'Fill weight', '充てん量'), { m: '52.1', mu: '50', s: '6', n: '36', a: '0.05', mu1: '53' }], [T('t.not-significant.a6ec3e', 'Not significant', '有意でない'), { m: '50.8', mu: '50', s: '6', n: '36', a: '0.05', mu1: '' }]],
      hint: T('t.z-x-n-two-sided-p-value-p-z.555105', 'z = (x̄ − μ₀) ÷ (σ/√n); two-sided p-value = P(|Z| ≥ |z|) by the engine. p < α: reject H₀. Type I error: rejecting a true H₀ (probability α); type II error β: keeping a false H₀; the power 1 − β grows with n and with |μ₁ − μ₀|.', 'z = (x̄ − μ₀) ÷ (σ/√n)、両側 p 値 = P(|Z| ≥ |z|)（エンジン）。p < α なら H₀ を棄却。第 1 種の誤り：正しい H₀ を棄却（確率 α）、第 2 種の誤り β：誤った H₀ を採択。検出力 1 − β は n と |μ₁ − μ₀| が大きいほど大きい。'),
      input: (v) => 'x̄=' + v.m + ', μ0=' + v.mu + ', σ=' + v.s + ', n=' + v.n,
      compute: async (v, ctx) => {
        if (![v.m, v.mu, v.s, v.n].every((x) => String(x).trim())) return null;
        const m = realIn(v.m, 'x̄'), mu = realIn(v.mu, 'μ₀'), s = realIn(v.s, 'σ', { min: 1e-12 }), n = countIn(v.n, 'n', { min: 1 }), a = alpha(v.a);
        const se = s / Math.sqrt(n), z = (m - mu) / se, p = await pZ(z), zc = invPhi(1 - a / 2);
        if (ctx.stale() || !p) return null;
        const rej = Number(p.v) < a;
        const blocks = [];
        let powT = '';
        if (String(v.mu1 || '').trim()) {
          const mu1 = realIn(v.mu1, 'μ₁'), d = (mu1 - mu) / se, pw = Phi(-zc + d) + Phi(-zc - d);
          powT = TF('t.power-at-1.03a449', 'Power at μ₁ = {0}: 1 − β = {1} (β = {2})', 'μ₁ = {0} のときの検出力：1 − β = {1}（β = {2}）', S(mu1), S(pw, 4), S(1 - pw, 4));
        }
        // the normal curve with the critical regions
        const pts = []; for (let x = -4; x <= 4.0001; x += 0.1) pts.push([x, Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI)]);
        const zz = Math.max(-4, Math.min(4, z));
        blocks.push(chart([{ pts }, { pts: [[-zc, 0], [-zc, Math.exp(-zc * zc / 2) / Math.sqrt(2 * Math.PI)]], c: 5 }, { pts: [[zc, 0], [zc, Math.exp(-zc * zc / 2) / Math.sqrt(2 * Math.PI)]], c: 5 }, { pts: [[zz, Math.exp(-zz * zz / 2) / Math.sqrt(2 * Math.PI)]], marks: true, noline: true, c: 6 }], { y0: 0, aria: T('t.normal-distribution.b31e54', 'Normal distribution', '正規分布') }));
        return { ans: rej ? T('t.reject-h.b0f802', 'Reject H₀', 'H₀ を棄却') : T('t.h-is-not-rejected.54c136', 'H₀ is not rejected', 'H₀ は棄却されない'), sub: 'z = ' + S(z, 5) + ', p = ' + show(p.v, true),
          note: [TF('t.critical-values-two-sided.2c1b3f', 'Critical values ±{0} (α = {1}, two-sided)', '棄却域の境界 ±{0}（α = {1}、両側）', S0(zc, 6), S(a)), powT].filter(Boolean).join(' · '),
          steps: [TF('t.standard-error-n.44f479', 'Standard error σ/√n = {0}/√{1} = {2}', '標準誤差 σ/√n = {0}/√{1} = {2}', S(s), n, S(se)), TF('t.z.de7576', 'z = ({0} − {1}) ÷ {2} = {3}', 'z = ({0} − {1}) ÷ {2} = {3}', S(m), S(mu), S(se), S(z, 5)), TF('t.p-p-z.ca62fe', 'p = P(|Z| ≥ {0}) = {1} {2} α = {3}', 'p = P(|Z| ≥ {0}) = {1} {2} α = {3}', S(Math.abs(z), 5), show(p.v, true), rej ? '<' : '≥', S(a))],
          blocks, answer: 'z = ' + S(z, 5) + ', p = ' + show(p.v, true) + ': ' + (rej ? 'reject' : 'not rejected') };
      } },
    { k: 't', label: T('t.t-test.aa3c17', 't-test', 't 検定'),
      fields: [['x', T('t.data-or-the-second-group.023c73', 'Data (or the second group below)', 'データ'), '12.1 11.8 12.4 12.6 11.9 12.3 12.7 12.2', { multi: true, rows: 2, keys: 'list' }], ['y', T('t.second-group-two-samples.c0def5', 'Second group (two samples, Welch)', '2 つ目のグループ（2 標本、ウェルチ）'), '', { multi: true, rows: 2, keys: 'list' }],
        ['mu', T('t.one-sample.1d94df', 'μ₀ (one sample)', 'μ₀（1 標本）'), '12', { keys: 'dec' }], ['a', T('t.significance-level.d52029', 'Significance level α', '有意水準 α'), '0.05', { keys: 'percent' }]],
      ex: [[T('t.one-sample.c37b4b', 'One sample', '1 標本'), { x: '12.1 11.8 12.4 12.6 11.9 12.3 12.7 12.2', y: '', mu: '12' }], [T('t.two-groups.94eed0', 'Two groups', '2 グループ'), { x: '68 72 75 70 74 69 73', y: '64 66 70 65 68 63', mu: '' }]],
      hint: T('t.one-sample-t-x-s-n-n-1.55806d', 'One sample: t = (x̄ − μ₀) ÷ (s/√n), n − 1 degrees of freedom. Two samples (Welch, variances not assumed equal): t = (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂). The two-sided p-value by the engine (the incomplete beta function).', '1 標本：t = (x̄ − μ₀) ÷ (s/√n)、自由度 n − 1。2 標本（ウェルチ、分散が等しいと仮定しない）：t = (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂)。両側 p 値はエンジン（不完全ベータ関数）で計算します。'),
      input: (v) => H.oneLine(v.x) + (String(v.y).trim() ? ' | ' + H.oneLine(v.y) : ' (μ0 = ' + v.mu + ')'),
      compute: async (v, ctx) => {
        const x = H.numList(v.x, T('t.data.e5e429', 'Data', 'データ'), 10000), y = H.numList(v.y, T('t.second-group.1aa101', 'Second group', '2 つ目のグループ'), 10000), a = alpha(v.a);
        if (x.length < 2) return null;
        let t, df, steps;
        if (!sd(x) && !(y.length > 1 && sd(y))) throw SetErr('t.all-the-numbers-are-equal-no.d1fd3e', 'All the numbers are equal: no spread to test', 'すべて同じ値なのでばらつきがなく、検定できません'); // ((M7-8) before the steps are written)
        if (y.length) {
          if (y.length < 2) throw SetErr('t.each-group-needs-at-least-2.16e7b2', 'Each group needs at least 2 numbers', '各グループに数が 2 個以上必要です');
          const m1 = mean(x), m2 = mean(y), v1 = sd(x) ** 2 / x.length, v2 = sd(y) ** 2 / y.length;
          t = H.moments.gap(x, y) / Math.sqrt(v1 + v2); df = (v1 + v2) ** 2 / (v1 * v1 / (x.length - 1) + v2 * v2 / (y.length - 1));
          steps = [TF('t.x-s-n-x-s-n.41ddfd', 'x̄₁ = {0}, s₁ = {1}, n₁ = {2}; x̄₂ = {3}, s₂ = {4}, n₂ = {5}', 'x̄₁ = {0}、s₁ = {1}、n₁ = {2}；x̄₂ = {3}、s₂ = {4}、n₂ = {5}', S(m1), S(sd(x)), x.length, S(m2), S(sd(y)), y.length), TF('t.t-degrees-of-freedom-welch.2c965f', 't = {0}, degrees of freedom (Welch) {1}', 't = {0}、自由度（ウェルチ）{1}', S(t, 5), S(df, 5))];
        } else {
          if (!String(v.mu).trim()) return null;
          const mu = realIn(v.mu, 'μ₀'), m = mean(x), s = sd(x);
          t = H.moments.gap(x, [mu]) / (s / Math.sqrt(x.length)); df = x.length - 1;
          steps = [TF('t.x-s-n-1-n.bd80e9', 'x̄ = {0}, s = {1} (n − 1), n = {2}', 'x̄ = {0}、s = {1}（n − 1 で割る）、n = {2}', S(m), S(s), x.length), TF('t.t-degrees-of-freedom.4dd55b', 't = ({0} − {1}) ÷ ({2}/√{3}) = {4}, degrees of freedom {5}', 't = ({0} − {1}) ÷ ({2}/√{3}) = {4}、自由度 {5}', S(m), S(mu), S(s), x.length, S(t, 5), df)];
        }
        const p = await pT(t, df);
        if (ctx.stale() || !p) return null;
        const rej = Number(p.v) < a;
        steps.push(TF('t.p.747e7c', 'p = {0} {1} α = {2}', 'p = {0} {1} α = {2}', show(p.v, true), rej ? '<' : '≥', S(a)));
        return { ans: rej ? T('t.reject-h.b0f802', 'Reject H₀', 'H₀ を棄却') : T('t.h-is-not-rejected.54c136', 'H₀ is not rejected', 'H₀ は棄却されない'), sub: 't = ' + S(t, 5) + ', p = ' + show(p.v, true), steps, answer: 't = ' + S(t, 5) + ', df ' + S(df, 5) + ', p = ' + show(p.v, true) };
      } },
    { k: 'chi', label: T('t.test.fd088d', 'χ² test', 'χ² 検定'),
      fields: [['o', T('t.observed-one-row-a-line.4dcb58', 'Observed (one row per line)', '観測度数（1 行に 1 つ）'), '48 35 17', { multi: true, rows: 3, keys: 'list' }], ['e', T('t.expected-ratio-fit-empty.69ea98', 'Expected ratio (fit; empty: equal)', '期待の比（適合度。空なら均等）'), '50 30 20', { keys: 'list' }],
        ['a', T('t.significance-level.d52029', 'Significance level α', '有意水準 α'), '0.05', { keys: 'percent' }]],
      ex: [[T('t.goodness-of-fit.40b4c9', 'Goodness of fit', '適合度'), { o: '48 35 17', e: '50 30 20' }], [T('t.a-die-equal.e19d6a', 'A die (equal)', 'さいころ（均等）'), { o: '8 12 9 11 6 14', e: '' }], [T('t.independence-2-2.73860b', 'Independence 2×2', '独立性 2×2'), { o: '30 20\n15 35', e: '' }], [T('t.independence-2-3.624300', 'Independence 2×3', '独立性 2×3'), { o: '20 15 25\n30 25 10', e: '' }]],
      hint: T('t.one-row-goodness-of-fit-o-e.7a5ca2', 'One row: goodness of fit, χ² = Σ (O − E)²/E with E from the ratio (k − 1 degrees of freedom). Several rows: a table of independence, E = row total × column total ÷ total, (r − 1)(c − 1) degrees of freedom. The upper p-value by the engine. An expected count under 5 makes the test rough.', '1 行：適合度の検定。χ² = Σ (O − E)²/E、E は比から（自由度 k − 1）。複数行：独立性の検定。E = 行の合計 × 列の合計 ÷ 総数、自由度 (r − 1)(c − 1)。上側 p 値はエンジンで計算します。期待度数が 5 未満だと近似が粗くなります。'),
      input: (v) => H.oneLine(v.o),
      compute: async (v, ctx) => {
        const rows = H.lines(v.o, 20).map((l) => H.numList(l, T('t.observed.2e159b', 'Observed', '観測度数'), 20));
        if (!rows.length || !rows[0].length) return null;
        const a = alpha(v.a);
        rows.forEach((r) => { if (r.some((x) => x < 0)) throw SetErr('t.counts-cannot-be-negative.2326ae', 'Counts cannot be negative', '度数は負になりません'); });
        let chi = 0, df, E, kind;
        if (rows.length === 1) {
          const O = rows[0], N = O.reduce((s, x) => s + x, 0);
          let w = H.numList(v.e, T('t.expected.6ac87f', 'Expected', '期待'), 20);
          if (w.some((x) => x < 0)) throw SetErr('t.at-least.814e2a', '{0}: at least {1}', '{0}：{1} 以上にしてください', T('t.expected.6ac87f', 'Expected', '期待'), 0); // ((M7-9) a ratio under 0 gave p = 341)
          if (!w.length) w = O.map(() => 1);
          if (w.length !== O.length) throw SetErr('t.the-ratio-needs-numbers.77fa98', 'The ratio needs {0} numbers', '比は {0} 個です', O.length);
          const ws = w.reduce((s, x) => s + x, 0);
          E = [w.map((x) => N * x / ws)]; df = O.length - 1; kind = 'fit';
          O.forEach((o, i) => { chi += (o - E[0][i]) ** 2 / E[0][i]; });
        } else {
          const c = rows[0].length;
          if (rows.some((r) => r.length !== c)) throw SetErr('t.all-rows-need-the-same.57e7c7', 'All rows need the same number of counts', 'すべての行を同じ個数にしてください');
          const R = rows.map((r) => r.reduce((s, x) => s + x, 0)), Cc = rows[0].map((z, j) => rows.reduce((s, r) => s + r[j], 0)), N = R.reduce((s, x) => s + x, 0);
          E = rows.map((r, i) => r.map((z, j) => R[i] * Cc[j] / N)); df = (rows.length - 1) * (c - 1); kind = 'ind';
          rows.forEach((r, i) => r.forEach((o, j) => { chi += (o - E[i][j]) ** 2 / E[i][j]; }));
        }
        if (df < 1) throw SetErr('t.at-least-2-classes-are.3b4dfe', 'At least 2 classes are needed', '区分が 2 つ以上必要です');
        REAL.need(chi); // (a row or a column of 0: no expected count, said)
        const p = await pChi(chi, df);
        if (ctx.stale() || !p) return null;
        const rej = Number(p.v) < a, small = E.flat().some((x) => x < 5);
        return { ans: rej ? T('t.reject-h.b0f802', 'Reject H₀', 'H₀ を棄却') : T('t.h-is-not-rejected.54c136', 'H₀ is not rejected', 'H₀ は棄却されない'), sub: 'χ² = ' + S(chi, 5) + ', ' + TF('t.degrees-of-freedom.e9f101', '{0} degrees of freedom', '自由度 {0}', df) + ', p = ' + show(p.v, true),
          note: (kind === 'fit' ? T('t.goodness-of-fit.40b4c9', 'Goodness of fit', '適合度の検定') : T('t.test-of-independence.8e071b', 'Test of independence', '独立性の検定')) + (small ? ' · ' + T('t.an-expected-count-is-under-5.2829a2', 'An expected count is under 5: the result is rough', '期待度数に 5 未満があり、結果は粗い近似です') : ''),
          blocks: [table(null, rows.map((r, i) => r.map((o, j) => S(o) + ' (' + S(E[i][j], 4).replace(/^≈ /, '') + ')'))), el('div', { class: 'it-note', text: T('t.observed-expected.a6ec79', 'Observed (expected)', '観測度数（期待度数）') })],
          answer: 'χ² = ' + S(chi, 5) + ', df ' + df + ', p = ' + show(p.v, true) };
      } },
    { k: 'corr', label: T('t.correlation-and-r.655696', 'Correlation and R²', '相関と決定係数'),
      fields: [['x', 'x', '1 2 3 4 5 6 7 8', { keys: 'list' }], ['y', 'y', '2.1 3.9 6.2 7.8 10.1 12.2 13.8 16.1', { keys: 'list' }]],
      ex: [[T('t.nearly-a-line.3abab4', 'Nearly a line', 'ほぼ直線'), { x: '1 2 3 4 5 6 7 8', y: '2.1 3.9 6.2 7.8 10.1 12.2 13.8 16.1' }], [T('t.weak.8bfada', 'Weak', '弱い相関'), { x: '1 2 3 4 5 6 7 8', y: '5 3 6 4 7 5 8 4' }], [T('t.negative.c70827', 'Negative', '負の相関'), { x: '10 20 30 40 50', y: '9 7 6 3 1' }]],
      hint: T('t.r-sxy-sxx-syy-from-1-to-1-r.21d4f2', 'r = Sxy ÷ √(Sxx·Syy) from −1 to 1; R² = r² is the share of the variation of y explained by the line y = a + bx. A correlation does not show a cause. The tool Statistics has more (curves, the graph).', 'r = Sxy ÷ √(Sxx・Syy) は −1〜1、R² = r² は直線 y = a + bx で説明できる y のばらつきの割合。相関は因果を示しません。道具「統計」にはさらに曲線やグラフがあります。'),
      input: (v) => 'x: ' + v.x + ' | y: ' + v.y,
      compute: async (v, ctx) => {
        const x = H.numList(v.x, 'x', 10000), y = H.numList(v.y, 'y', 10000);
        if (x.length < 3 || y.length < 3) return null;
        if (x.length !== y.length) throw SetErr('t.x-and-y-need-the-same-number.f14245', 'x and y need the same number of values ({0} and {1})', 'x と y の個数をそろえてください（{0} と {1}）', x.length, y.length);
        const n = x.length, { mean: mx, meanY: my, sxx, syy, sxy, rest } = H.moments(x, y);
        if (!sxx || !syy) throw SetErr('t.all-the-x-or-y-are-equal-no.7d42d2', 'All the x (or y) are equal: no correlation', 'x（または y）がすべて同じなので相関はありません');
        const r = rest ? Math.sign(sxy) * Math.sqrt(1 - rest) : Math.sign(sxy), b = sxy / sxx, a0 = my - b * mx, t = r * Math.sqrt((n - 2) / rest);
        const p = rest ? await pT(t, n - 2) : { v: '0', approx: false };
        if (ctx.stale()) return null;
        return { val: H.valueFor(r), ans: 'r = ' + S(r, 6), sub: 'R² = ' + S(r * r, 6), note: TF('t.y-x-test-of-r-0-t-p.715fa2', 'y = {0} + {1}·x; test of r = 0: t = {2}, p = {3}', 'y = {0} + {1}・x；r = 0 の検定：t = {2}、p = {3}', S(a0), S(b), Number.isFinite(t) ? S(t, 5) : '∞', p ? show(p.v, true) : '—'),
          steps: [TF('t.sxx-syy-sxy.2fac77', 'Sxx = {0}, Syy = {1}, Sxy = {2}', 'Sxx = {0}、Syy = {1}、Sxy = {2}', S(sxx), S(syy), S(sxy)), TF('t.r.d55347', 'r = {0} ÷ √({1} × {2}) = {3}', 'r = {0} ÷ √({1} × {2}) = {3}', S(sxy), S(sxx), S(syy), S(r, 6))],
          blocks: [chart([{ pts: x.map((xi, i) => [xi, y[i]]), marks: true, noline: true, c: 2 }, { pts: [[Math.min(...x), a0 + b * Math.min(...x)], [Math.max(...x), a0 + b * Math.max(...x)]], c: 0 }], { aria: T('t.scatter-plot.6e7c57', 'Scatter plot', '散布図') })],
          answer: 'r = ' + S(r, 6) + ', R² = ' + S(r * r, 6) };
      } },
    { k: 'smooth', label: T('t.moving-average-and-smoothing.630c04', 'Moving average and smoothing', '移動平均と指数平滑'),
      fields: [['x', T('t.series.40c20d', 'Series', '時系列'), '120 132 128 141 150 146 158 165 160 172', { keys: 'list' }], ['k', T('t.moving-average-of-k.063462', 'Moving average of k', 'k 期の移動平均'), '3', { mode: 'numeric', keys: 'count' }], ['a', T('t.smoothing.d8f92c', 'Smoothing α', '平滑化定数 α'), '0.3', { keys: 'dec' }]],
      ex: [[T('t.sales.d0edfb', 'Sales', '売上'), { x: '120 132 128 141 150 146 158 165 160 172', k: '3', a: '0.3' }], [T('t.noisy.709790', 'Noisy', 'ばらつき大'), { x: '50 62 45 70 48 66 52 75 49 68', k: '4', a: '0.2' }]],
      hint: T('t.moving-average-the-mean-of.d53d25', 'Moving average: the mean of the last k values (it follows late). Exponential smoothing: Fₜ₊₁ = α·xₜ + (1 − α)·Fₜ, starting from the first value; a large α follows quickly, a small α smooths more.', '移動平均：直近 k 個の平均（遅れて追う）。指数平滑法：Fₜ₊₁ = α・xₜ ＋ (1 − α)・Fₜ（最初の値から始める）。α が大きいとすぐ追い、小さいとなめらかになります。'),
      input: (v) => v.x + ' (k = ' + v.k + ', α = ' + v.a + ')',
      compute: async (v) => {
        const x = H.numList(v.x, T('t.series.40c20d', 'Series', '時系列'), 2000);
        if (x.length < 2) return null;
        const k = countIn(v.k, 'k', { min: 1, max: x.length }), a = realIn(v.a, 'α', { min: 0, max: 1 });
        const ma = x.map((z, i) => (i + 1 >= k ? mean(x.slice(i + 1 - k, i + 1)) : null));
        const F = [x[0]]; for (let i = 1; i <= x.length; i++) F.push(a * x[i - 1] + (1 - a) * F[i - 1]);
        const rows = x.map((xi, i) => [String(i + 1), S(xi), ma[i] === null ? '—' : S(ma[i], 5), S(F[i], 5)]);
        rows.push([String(x.length + 1), '', '', S(F[x.length], 5)]);
        return { val: H.valueFor(F[x.length]), ans: TF('t.next-forecast.25fa01', 'Next forecast {0}', '次の予測 {0}', S(F[x.length], 5)), sub: TF('t.smoothing-last-moving.8fcc44', '(smoothing; last moving average {0})', '（指数平滑。最後の移動平均 {0}）', S(ma[ma.length - 1], 5)),
          blocks: [chart([{ pts: x.map((xi, i) => [i + 1, xi]), marks: true, c: 0 }, { pts: ma.map((m, i) => [i + 1, m]).filter((p) => p[1] !== null), c: 4 }, { pts: F.map((f, i) => [i + 1, f]), c: 6 }], { aria: T('t.series.40c20d', 'Series', '時系列') }),
            el('div', { class: 'it-note', text: T('t.blue-data-purple-moving.37f003', 'Blue: data; purple: moving average; orange: smoothing (one step ahead)', '青：データ、紫：移動平均、橙：指数平滑（1 期先）') }), table(['t', 'x', 'MA', 'F'], rows)],
          answer: 'forecast ' + S(F[x.length], 5), table: { head: ['t', 'x', 'MA(' + k + ')', 'F(α=' + a + ')'], rows, title: T('t.moving-average-and-smoothing.630c04', 'Moving average and smoothing', '移動平均と指数平滑') } };
      } },
    { k: 'xr', label: T('t.x-r-control-chart.cf3325', 'x̄-R control chart', 'x̄-R 管理図'),
      fields: [['x', T('t.subgroups-one-a-line.be439e', 'Subgroups (one per line)', '群（1 行に 1 つ）'), '10.2 10.4 9.9 10.1 10.0\n10.1 9.8 10.3 10.2 10.0\n9.9 10.0 10.1 10.4 10.2\n10.3 10.5 10.2 10.6 10.4\n10.0 9.9 10.1 10.0 9.8\n10.2 10.1 9.9 10.0 10.3\n11.0 10.9 11.2 10.8 11.1\n10.1 10.0 10.2 9.9 10.1', { multi: true, rows: 5, keys: 'list' }]],
      ex: [[T('t.8-subgroups-of-5.6af937', '8 subgroups of 5', '5 個ずつ 8 群'), { x: '10.2 10.4 9.9 10.1 10.0\n10.1 9.8 10.3 10.2 10.0\n9.9 10.0 10.1 10.4 10.2\n10.3 10.5 10.2 10.6 10.4\n10.0 9.9 10.1 10.0 9.8\n10.2 10.1 9.9 10.0 10.3\n11.0 10.9 11.2 10.8 11.1\n10.1 10.0 10.2 9.9 10.1' }]],
      hint: T('t.each-subgroup-the-mean-x-and.43293e', 'Each subgroup: the mean x̄ and the range R. Center lines: the mean of the x̄ and of the R. Limits: x̄ ± A₂·R̄; R: D₄·R̄ and D₃·R̄ (the constants depend on the size of a subgroup, 2 to 10). A point outside the limits (red) needs a cause to be found.', '各群の平均 x̄ と範囲 R。中心線は x̄ の平均と R の平均。管理限界：x̄ ± A₂・R̄、R は D₄・R̄ と D₃・R̄（係数は群の大きさ 2〜10 で決まる）。限界の外の点（赤）は原因を調べます。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const G = H.lines(v.x, 100).map((l) => H.numList(l, T('t.subgroup.fe07e9', 'Subgroup', '群'), 10));
        if (G.length < 2) return null;
        const n = G[0].length;
        if (n < 2 || n > 10 || G.some((g) => g.length !== n)) throw SetErr('t.every-subgroup-the-same-size.62f0f5', 'Every subgroup: the same size, 2 to 10', 'どの群も同じ大きさ（2〜10）にしてください');
        const xb = G.map(mean), R = G.map((g) => Math.max(...g) - Math.min(...g)), xbb = mean(xb), Rb = mean(R), [A2, D3, D4] = XR[n];
        const ucl = xbb + A2 * Rb, lcl = xbb - A2 * Rb, ru = D4 * Rb, rl = D3 * Rb;
        const outX = xb.map((x) => x > ucl || x < lcl), outR = R.map((r) => r > ru || r < rl);
        const rows = G.map((g, i) => ({ cells: [String(i + 1), S(xb[i], 5), S(R[i], 5), outX[i] || outR[i] ? '✗' : ''], cls: outX[i] || outR[i] ? 'it-bad-r' : '' }));
        const nOut = outX.filter(Boolean).length + outR.filter(Boolean).length;
        return { ans: nOut ? TF('t.points-out-of-control.2eeea3', '{0} points out of control', '管理外れ {0} 点', nOut) : T('t.in-control.5fc6b0', 'In control', '管理状態'), sub: TF('t.x-r.ac5298', '(x̄: {0} ± {1}; R̄ = {2})', '（x̄：{0} ± {1}、R̄ = {2}）', S(xbb, 5), S(A2 * Rb, 4), S(Rb, 4)),
          steps: [TF('t.n-a-d-d.58d50a', 'n = {0}: A₂ = {1}, D₃ = {2}, D₄ = {3}', 'n = {0}：A₂ = {1}、D₃ = {2}、D₄ = {3}', n, S(A2), S(D3), S(D4)), TF('t.x-chart-cl-ucl-lcl.a32968', 'x̄ chart: CL {0}, UCL {1}, LCL {2}', 'x̄ 管理図：CL {0}、UCL {1}、LCL {2}', S(xbb, 5), S(ucl, 5), S(lcl, 5)), TF('t.r-chart-cl-ucl-lcl.8ffab7', 'R chart: CL {0}, UCL {1}, LCL {2}', 'R 管理図：CL {0}、UCL {1}、LCL {2}', S(Rb, 5), S(ru, 5), S(rl, 5))],
          blocks: [chart([{ pts: xb.map((x, i) => [i + 1, x]), marks: true, bad: outX, c: 2 }], { hlines: [{ y: ucl, label: 'UCL', cls: 'lim' }, { y: xbb, label: 'CL' }, { y: lcl, label: 'LCL', cls: 'lim' }], aria: T('t.x-chart.c7d9c4', 'x̄ chart', 'x̄ 管理図') }),
            chart([{ pts: R.map((r, i) => [i + 1, r]), marks: true, bad: outR, c: 4 }], { y0: 0, hlines: [{ y: ru, label: 'UCL', cls: 'lim' }, { y: Rb, label: 'CL' }], aria: T('t.r-chart.d0ad3c', 'R chart', 'R 管理図') }), table(['#', 'x̄', 'R', ''], rows)],
          answer: 'x̄-R: CL ' + S(xbb, 5) + ', UCL ' + S(ucl, 5) + ', LCL ' + S(lcl, 5) + '; ' + nOut + ' out' };
      } },
    { k: 'oc', label: T('t.oc-curve.fe6755', 'OC curve', 'OC 曲線'),
      fields: [['n', T('t.sample-size-n.308a39', 'Sample size n', '抜取数 n'), '50', { mode: 'numeric', keys: 'count' }], ['c', T('t.acceptance-number-c.409285', 'Acceptance number c', '合格判定個数 c'), '2', { mode: 'numeric', keys: 'count' }], ['p', T('t.defect-rates.a16e5a', 'Defect rates (%)', '不良率（%）'), '1 2 4 6 8 10', { keys: 'list' }]],
      ex: [['n = 50, c = 2', { n: '50', c: '2', p: '1 2 4 6 8 10' }], ['n = 100, c = 2', { n: '100', c: '2', p: '1 2 4 6 8 10' }], ['n = 20, c = 0', { n: '20', c: '0', p: '1 2 5 10 15 20' }]],
      hint: T('t.a-lot-is-accepted-when-the.33255b', 'A lot is accepted when the sample of n has at most c defects: Pa = Σₖ₌₀..c C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ (binomial). The OC curve shows how a good lot is accepted and a bad one rejected; a larger n makes it steeper.', 'n 個の抜き取りで不良が c 個以下なら合格：Pa = Σₖ₌₀..c C(n, k)・pᵏ・(1 − p)ⁿ⁻ᵏ（二項分布）。OC 曲線は良いロットが合格し、悪いロットが不合格になる様子を表し、n が大きいほど急になります。'),
      input: (v) => 'n = ' + v.n + ', c = ' + v.c,
      compute: async (v, ctx) => {
        const n = countIn(v.n, 'n', { min: 1, max: 10000 }), c = countIn(v.c, 'c', { min: 0, max: n });
        const ps = H.numList(v.p, T('t.defect-rates.964165', 'Defect rates', '不良率'), 30).map((x) => { if (x < 0 || x > 100) throw SetErr('t.a-defect-rate-from-0-to-100.31d6a9', 'A defect rate from 0 to 100%', '不良率は 0〜100% です'); return x / 100; });
        if (!ps.length) return null;
        const pts = []; for (let k = 0; k <= 60; k++) { const p = k / 60 * Math.max(...ps) * 1.2; pts.push([p * 100, binomCdf(c, n, Math.min(1, p))]); }
        const first = await eng('sum(binomial(' + n + ';x)*(' + ps[0] + ')^x*(1-' + ps[0] + ')^(' + n + '-x);0;' + c + ';x)');
        if (ctx.stale()) return null;
        const rows = ps.map((p) => [S(p * 100, 4) + A.PCT, S(binomCdf(c, n, p), 5)]);
        return { val: H.valueFor(first || binomCdf(c, n, ps[0])), ans: TF('t.pa-at.2f3aab', 'Pa at {0}%: {1}', '{0}% での Pa：{1}', S(ps[0] * 100, 4), first ? show(first.v, true) : S(binomCdf(c, n, ps[0]), 6)), sub: '(n = ' + n + ', c = ' + c + ')',
          blocks: [chart([{ pts, c: 2 }], { y0: 0, y1: 1, aria: T('t.oc-curve.fe6755', 'OC curve', 'OC 曲線') }), table([T('t.defect-rate.96d8e3', 'Defect rate', '不良率'), T('t.probability-of-acceptance-pa.4ded4e', 'Probability of acceptance Pa', '合格の確率 Pa')], rows)], answer: 'OC n = ' + n + ', c = ' + c + ': ' + rows.map((r) => r[0] + ' → ' + r[1]).join('; '),
          table: { head: [T('t.defect-rate.96d8e3', 'Defect rate', '不良率'), 'Pa'], rows, title: 'OC n = ' + n + ', c = ' + c } };
      } },
    { k: 'mc', label: T('t.monte-carlo.3085f5', 'Monte Carlo', 'モンテカルロ法'),
      fields: [['what', T('t.estimate.235223', 'Estimate', '推定するもの'), 'pi', { pick: [['pi', 'π'], ['dice', T('t.two-dice-p-sum-7.29021e', 'Two dice: P(sum = 7)', 'さいころ 2 個：和が 7')], ['bday', T('t.shared-birthday-in-23.890a61', 'Shared birthday in 23', '23 人で誕生日が重なる')]] }], ['n', T('t.trials.3dcdca', 'Trials', '試行回数'), '10000', { mode: 'numeric', keys: 'count' }], ['seed', T('t.seed.32fe9f', 'Seed', 'シード'), '1', { mode: 'numeric', keys: 'count' }]],
      ex: [['π, 10 000', { what: 'pi', n: '10000' }], ['π, 1 000 000', { what: 'pi', n: '1000000' }], [T('t.dice.7927f1', 'Dice', 'さいころ'), { what: 'dice', n: '60000' }], [T('t.birthdays.9cfef1', 'Birthdays', '誕生日'), { what: 'bday', n: '20000' }]],
      hint: T('t.random-trials-estimate-a.460782', 'Random trials estimate a probability; the error shrinks like 1/√n (100 times the trials: 10 times smaller). π: points in a square, the share inside the quarter circle × 4. The same seed gives the same numbers again.', 'ランダムな試行で確率を推定します。誤差は 1/√n で小さくなります（試行 100 倍で誤差 1/10）。π：正方形の点のうち 1/4 円の中の割合 × 4。同じシードなら同じ乱数になります。'),
      input: (v) => v.what + ', n = ' + v.n,
      compute: async (v) => {
        const n = countIn(v.n, T('t.trials.3dcdca', 'Trials', '試行回数'), { min: 1, max: 5000000 }), r = rng(countIn(v.seed, T('t.seed.32fe9f', 'Seed', 'シード'), { min: 0, max: 4294967295 }));
        let hit = 0; const conv = []; const step = Math.max(1, Math.floor(n / 60));
        const exact = v.what === 'pi' ? Math.PI : v.what === 'dice' ? 1 / 6 : 1 - Array.from({ length: 23 }, (z, i) => (365 - i) / 365).reduce((s, x) => s * x, 1);
        const t0 = Date.now();
        for (let i = 1; i <= n; i++) {
          if (v.what === 'pi') { const x = r(), y = r(); if (x * x + y * y <= 1) hit++; }
          else if (v.what === 'dice') { if (Math.floor(r() * 6) + Math.floor(r() * 6) + 2 === 7) hit++; }
          else { const seen = new Set(); let dup = false; for (let k = 0; k < 23; k++) { const d = Math.floor(r() * 365); if (seen.has(d)) { dup = true; break; } seen.add(d); } if (dup) hit++; }
          if (i % step === 0) conv.push([i, (v.what === 'pi' ? 4 : 1) * hit / i]);
          if (i % 65536 === 0 && Date.now() - t0 > 4000) throw SetErr('t.too-slow-fewer-trials.511b88', 'Too slow: fewer trials', '時間がかかりすぎます：試行回数を減らしてください');
        }
        const est = (v.what === 'pi' ? 4 : 1) * hit / n;
        const se = (v.what === 'pi' ? 4 : 1) * Math.sqrt((hit / n) * (1 - hit / n) / n);
        return { val: H.valueFor({ v: est, approx: true, near: true }), ans: S(est, 6), sub: TF('t.exact-error.a622d3', '(exact {0}; error {1})', '（正確な値 {0}、誤差 {1}）', S(exact, 8), S(est - exact, 3)), note: TF('t.standard-error-about-1-n.03b380', 'Standard error ≈ {0} (about 1/√n)', '標準誤差 ≈ {0}（約 1/√n）', S(se, 3)),
          blocks: [chart([{ pts: conv, c: 2 }], { hlines: [{ y: exact, label: T('t.exact.b55e22', 'exact', '正確') }], aria: T('t.convergence.4e8018', 'Convergence', '収束') })], answer: v.what + ' ≈ ' + S(est, 6) + ' (n = ' + n + ')' };
      } }
  ];
  Q.add('prob', (arg) => H.modeTool('prob', T('t.probability-and-statistics.e9e969', 'Probability and statistics (more)', '確率・統計（追加）'), MODES(), arg));
})();
