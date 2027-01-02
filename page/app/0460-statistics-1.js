  // ------------------------------------------------------- statistics (1.12.0, C4)
  // "Statistics" in Tools ("Data"): one column (count, sum, mean, median, mode, the standard deviations
  // of a sample and of a population, the quartiles) or two (the regression line first, the other
  // models under "More ▾", r, R² and a predicted value), and the points with the line in the 2D
  // graph. The numbers are worked out here in double precision and shown with 10 significant digits;
  // a tap on a result offers the engine's expression (mean([…]), median([…]) …), which the calculator
  // gives exactly. The quartiles are those of the school books (the medians of the lower and the
  // upper half, without the median when n is odd); the spreadsheets' QUARTILE.INC is under "More".
  const STAT_MAX = 2000;
  // ((2.1.0, feature/stats-input-guard) a table as qalc.stats keeps it: 1 or 2 columns, rows of texts
  const statTableOk = (t) => !!t && typeof t === 'object' && (t.cols === 1 || t.cols === 2) && Array.isArray(t.rows) && t.rows.length > 0
    && t.rows.every((r) => Array.isArray(r) && r.every((c) => typeof c === 'string'));
  const STAT_EX = () => [
    [tr('t.test-scores-1-column.49623c', 'Test scores (1 column)', 'テストの点（1 列）'), 1, [62, 75, 81, 58, 90, 73, 68, 85, 77, 70].map((v) => [String(v)])],
    [tr('t.height-and-weight-2-columns.c32437', 'Height and weight (2 columns)', '身長と体重（2 列）'), 2, [[155, 50], [160, 54], [165, 59], [170, 62], [175, 68], [180, 72]].map((r) => r.map(String))],
    [tr('t.temperature-and-sales-2.9afde0', 'Temperature and sales (2 columns)', '気温と売上（2 列）'), 2, [[18, 120], [21, 135], [24, 160], [27, 190], [30, 230], [33, 260]].map((r) => r.map(String))]
  ];
  // a number as shown: 10 significant digits (or digits), the number format, "× 10^−5" for very small or large ones
  function statNum(v, digits) {
    if (!isFinite(v)) return '';
    if (v === 0) return '0';
    let s = String(+v.toPrecision(digits || 10)), exp = '';
    const m = s.match(/^(-?[\d.]+)e([+-]\d+)$/);
    if (m) { s = m[1]; exp = ' × 10^' + String(Number(m[2])).replace('-', '−'); }
    const neg = s[0] === '-';
    if (neg) s = s.slice(1);
    let [i, f] = s.split('.');
    i = i.replace(GROUP3, NF.group);
    return (neg ? '−' : '') + i + (f ? NF.dec + f : '') + exp;
  }
  // ((2.1.0, fix/stats-tolerance, N2-02) a number as shown with all its digits: the fewest significant digits (10 to 17) that give it back,
  // for a value typed (the x of the prediction) or found from the data (the start of the histogram). With 10, x = 1,700,000,006.5 was
  // shown as 1,700,000,007)
  function statNumAll(v) {
    if (!isFinite(v)) return '';
    for (let d = 10; d < 17; d++) if (+v.toPrecision(d) === v) return statNum(v, d); // num-ok: approx (the shortest digits of a double)
    return statNum(v, 17);
  }
  // a value typed or pasted into the table (the number format, also 1.5e3); NaN if it is not a number
  // ((2.1.0, fix/stats-table-format, B-10 R6-01) nf: read in another number format than that of now (a table kept with its format)
  // ((2.2.0, refactor/field-policy) the number of statPlain, the one reading of a value of the statistics
  /** @param {unknown} t @param {import('../../core/src/numbers.ts').NumberFormat} [nf] @returns {number} */
  function statVal(t, nf) {
    const p = statPlain(t, nf);
    return p ? Number(p) : NaN;
  }
  // ((2.1.0, fix/stats-csv-points, B-10 R6-02: ChatGPT's sixth review of 12-14) a value of the table as the decimal it was typed as, in
  // the engine's form ("-1234.5", "1.5e3", every digit typed: no Number between): '' for an empty cell, null for one that is not a number
  // ((B-10 R6-01) nf: the number format it is read in, that of now when none is given)
  // ((2.2.0, refactor/field-policy, D-056) read by QalcCore.numbers.readAmount with the policy of the statistics' data (a number, 3万,
  // 1500円, 100株; not a %): every digit kept, a space only between groups of three ("2 3" is not 23); else a number with an exponent
  // (1.5e3, 2,5e-3 with a decimal comma) or with a point when the decimal sign is a comma, as the table took them before
  /** @param {unknown} t @param {import('../../core/src/numbers.ts').NumberFormat} [nf] @returns {string | null} */
  // ((2.2.1 stage 4a) moved to the core as it was: QalcCore.numbers.readCell, cells.golden.json)
  function statPlain(t, nf) {
    return QalcCore.numbers.readCell(t, nf || NF); // (not FP: read also at the start, by 0050, before FP is set)
  }

  // ((2.1.0, fix/stats-table-format, B-10 R6-01: ChatGPT's sixth review of 12-14) a text of the statistics (a cell, x to predict, a value
  // of a distribution) written again from the number format it was typed in into another, so that it is read as the same value: the
  // decimal sign and the groups swapped (1,234 → 1.234), or without the groups, or the decimal written plainly with the new sign; an
  // empty text, or one that is not a number, as it is. Until then the table was read again in the new format: 1,234 and 2,345 (sum
  // 3,579) became 1.234 and 2.345 (3.579) once a decimal comma was set
  // ((2.2.1 stage 4a, K5) the values compared as the decimals read (QalcCore.numbers.decEq), not as JavaScript numbers: a text written
  // again is taken only when it is the same decimal, every digit)
  function statTextTo(t, from, to) {
    const s = String(t == null ? '' : t);
    if (!from || !to || nfKey(from) === nfKey(to) || !s.trim()) return s;
    const a = statPlain(s, from);
    if (!a) return s;
    const same = (c) => { const p = statPlain(c, to); return !!p && QalcCore.numbers.decEq(p, a); };
    for (const c of [swapNumFmt(s, from, to), swapNumFmt(s, from, to, true)]) if (same(c)) return c;
    const w = a.replace('.', to.dec);
    return same(w) ? w : s;
  }
  // the texts of a kept state of the statistics (the table, the table of before, your table while an example is tried, x to predict, the
  // values of the distributions) written again from one format into another; o is changed
  function statsTextsTo(o, from, to) {
    const rows = (t) => { if (t && Array.isArray(t.rows)) t.rows = t.rows.map((r) => (Array.isArray(r) ? r.map((c) => statTextTo(c, from, to)) : r)); };
    rows(o); rows(o.prev); if (o.trying && o.trying.mine) { rows(o.trying.mine); o.trying.mine.px = statTextTo(o.trying.mine.px, from, to); }
    if (typeof o.px === 'string') o.px = statTextTo(o.px, from, to);
    const d = o.dist;
    if (d && typeof d === 'object') {
      for (const g of [d.P, d.at]) if (g && typeof g === 'object') for (const k of Object.keys(g)) { const x = g[k]; if (x && typeof x === 'object') for (const f of Object.keys(x)) if (typeof x[f] === 'string') x[f] = statTextTo(x[f], from, to); }
    }
    return o;
  }
  // (an old table, kept without its format: a cell read as two numbers in two formats (1,234: 1234 or 1.234), the first; else null)
  // ((2.2.1 stage 4a, K5) { cell, as, other: [[format, value]] } with the values as the decimals read (statPlain), compared with decEq)
  function statsAmbiguous(o) {
    const cells = [].concat(...[o, o.prev].filter((t) => t && Array.isArray(t.rows)).map((t) => [].concat(...t.rows.filter(Array.isArray))));
    for (const c of cells) {
      const a = statPlain(c, NF);
      if (!a) continue;
      const other = Object.values(NUMFMTS).filter((f) => f.dec + f.group !== NF.dec + NF.group).map((f) => /** @type {[typeof NF, string | null]} */ ([f, statPlain(c, f)])).filter((x) => !!x[1] && !QalcCore.numbers.decEq(x[1], a)); // (not nfKey: also at the start)
      if (other.length) return { cell: c, as: a, other };
    }
    return null;
  }
  // the CSV of the table: each cell written from its value as above, the decimal sign of the number format, no groups (both columns
  // alike: until then the first was written as typed and the others with the separator of the groups taken out, "1.5" with a decimal
  // comma written 15); a cell that is not a number as it is
  function statCsvRows(rows) {
    return rows.map((r) => r.map((c) => { const p = statPlain(c); return p === null ? c : p.replace('.', NF.dec); }));
  }
  // ((2.2.0, fix/codec-tools-rules, D-056 【１】 Codec) the statistics' CSV as a form of the page (STATS_CSV): the heading and the rows
  // written by statCsvRows and csvText, read by csvRead as "Read a CSV file" reads it, and each value kept as the decimal it is (statPlain,
  // every digit: the keys), a cell that is not a number as its text. (J6-03) saved only when the file reads back to the same values: it
  // was a check of each cell with JavaScript numbers (statVal), here the decimals compared as texts
  const statCsvKeys = (v) => [].concat(...[v.head].concat(v.rows).map((r, i) => r.map((c, j) => {
    const p = i ? statPlain(String(c).trim()) : null;
    return i + ':' + j + ':' + (p === null ? 'text ' + String(c).trim() : p);
  })));
  const STATS_CSV = CODECS.add({
    kind: 'stats-csv', version: 1,
    encode: (v) => csvText([v.head].concat(statCsvRows(v.rows)), v.sep),
    decode: (text) => { const rows = csvRead(text); return rows.length ? { ok: true, value: { head: rows[0], rows: rows.slice(1) } } : { ok: false, why: 'no rows' }; },
    keys: statCsvKeys
  });
  const statMedian = (a) => { const k = a.length; return k ? (k % 2 ? a[(k - 1) / 2] : (a[k / 2 - 1] + a[k / 2]) / 2) : NaN; };
  // ((2.1.0, fix/stats-numbers, B-10 R4-08) a sum with Neumaier's compensation: what a large term leaves out of a small one is kept also
  // when the large one comes later (Kahan's, used until then, lost it: 10¹⁶, 1, −10¹⁶ was 0, 10¹⁴, 0.01, −10¹⁴ was 0.02; now 1 and 0.01,
  // whatever the order)
  function statSum(xs) {
    let t = 0, c = 0;
    for (const x of xs) { const y = t + x; c += Math.abs(t) >= Math.abs(x) ? (t - y) + x : (x - y) + t; t = y; }
    return t + c;
  }
  // ((2.4.0, R08) the differences from the mean. The mean itself is rounded (of 2⁵² and 2⁵² + 1: 2⁵²), so what it was off by, the mean of the
  // differences, is taken away from them again: adding the same number to all the data does not change them. → { m, e, d }, the mean being m + e
  function statDevs(xs, mean) {
    const m = mean === undefined ? statSum(xs) / xs.length : mean, d0 = xs.map((x) => x - m), e = statSum(d0) / xs.length;
    return { m, e, d: d0.map((d) => d - e) };
  }
  // one column: n, sum, mean, median, modes, variances, quartiles (school books and QUARTILE.INC), min, max
  function statOne(xs) {
    const n = xs.length, s = xs.slice().sort((a, b) => a - b);
    const sum = statSum(xs);
    // ((2.1.0, fix/stats-review6, B-10 R6-09: ChatGPT's sixth review of 12-14) every value the same: the mean is that value and the
    // variances 0 (0.1 three times: the sum 0.30000000000000004 over 3 left a mean off by 2 × 10⁻¹⁷, and σ was 1.39 × 10⁻¹⁷). Values that
    // differ keep their difference (0.1, 0.1, 0.100001); one value alone keeps its sample variance undefined
    const same = xs.every((x) => x === xs[0]);
    const mean = same ? xs[0] : sum / n;
    const m2 = same ? 0 : statSum(statDevs(xs, mean).d.map((d) => d * d));
    const half = Math.floor(n / 2), lower = s.slice(0, half), upper = s.slice(n - half);
    const cnt = new Map();
    for (const x of s) cnt.set(x, (cnt.get(x) || 0) + 1);
    const top = Math.max(...cnt.values()), modes = top > 1 ? Array.from(cnt).filter((e) => e[1] === top).map((e) => e[0]) : [];
    const inc = (p) => { const h = (n - 1) * p, lo = Math.floor(h); return s[lo] + (h - lo) * (s[Math.min(lo + 1, n - 1)] - s[lo]); };
    return { n, sum, mean, median: statMedian(s), modes, top, vs: n > 1 ? m2 / (n - 1) : NaN, vp: m2 / n,
      q1: statMedian(lower), q3: statMedian(upper), lower, upper, min: s[0], max: s[n - 1], inc1: inc(0.25), inc3: inc(0.75) };
  }
  // least squares: y = a x + b on (u, v); r
  // ((2.1.0, fix/stats-numbers, B-10 R4-05) every u the same (looked at before the mean is taken away: the mean of 0.1, 0.1, 0.1 is not 0.1
  // as a number, and the line came out, y = 2 with r = 0): no line; every v the same: the horizontal line, r undefined (NaN)
  const allSame = (a) => a.every((x) => x === a[0]);
  // ((2.1.0, fix/stats-tolerance, I-08 N2-01) u0, c0: the first u and the value of the line there, for the line worked out as c0 + a (x − u0):
  // as a x + b, the large x (times, 1.7 × 10⁹) lost the last digits of the prediction. (2.4.0, R08) the slope, r and c0 from the differences of statDevs)
  function statLine(us, vs) {
    const n = us.length;
    if (!n || allSame(us)) return null;
    const U = statDevs(us), V = statDevs(vs), mu = U.m, mv = V.m, u0 = us[0];
    // ((2.1.0, fix/stats-review6, B-10 R6-10) the deviations divided by the largest of them before they are squared and multiplied: the
    // sums of squares went past the largest number (x = y = 10⁹⁰, 2 × 10⁹⁰, 3 × 10⁹⁰: r = 0) or below the smallest (10⁻⁹⁰ …: r = ∞),
    // while r and the slope do not depend on the scale. r is not rounded to ±1 afterwards
    let su = 0, sv = 0;
    for (let i = 0; i < n; i++) { su = Math.max(su, Math.abs(U.d[i])); sv = Math.max(sv, Math.abs(V.d[i])); }
    if (!(su > 0)) return null;
    let suu = 0, suv = 0, svv = 0;
    for (let i = 0; i < n; i++) { const du = U.d[i] / su, dv = sv > 0 ? V.d[i] / sv : 0; suu += du * du; suv += du * dv; svv += dv * dv; }
    if (!(suu > 0)) return null;
    if (allSame(vs)) return { a: 0, b: vs[0], r: NaN, mu, u0, c0: vs[0], flat: true };
    const a = (sv / su) * (suv / suu);
    return { a, b: mv - a * mu + (V.e - a * U.e), r: svv > 0 ? suv / Math.sqrt(suu * svv) : NaN, mu, u0, c0: mv + (V.e + a * U.d[0]) };
  }
  // R² of a model f on the original y: 1 − SSres / SStot (undefined when every y is the same, R4-05)
  // ((R6-10) the differences divided by the largest y − ȳ before they are squared, as in statLine: R² does not depend on the scale)
  // ((2.4.0, Q-10) left: what is left of y at x exactly, or R² itself (r² of a line, by the deviations): f(x) near 2⁵² is rounded, and y = 2⁵², 2⁵² + 1, 2⁵² + 1 had R² −0.5 (0.75). An exponential or a power has no such value: not said then)
  function statR2(xs, ys, f, /** @type {any} */ left = undefined) {
    if (allSame(ys)) return NaN;
    const D = statDevs(ys).d, most = (/** @type {number[]} */ l) => l.reduce((m, v) => Math.max(m, Math.abs(v)), 0), sc = most(D), top = most(ys);
    if (!(sc > 0)) return NaN; let ssr = 0, sst = 0;
    const rough = top * 1e-15 / sc, by = rough > 1e-10 ? left : undefined; // (how far f(x) can be from its value, beside the spread of the y)
    if (typeof by === 'number' || (rough > 1e-5 && !by)) return typeof by === 'number' ? by : NaN;
    for (let i = 0; i < xs.length; i++) { const e = (by ? by(xs[i], ys[i]) : ys[i] - f(xs[i])) / sc, d = D[i] / sc; ssr += e * e; sst += d * d; }
    return sst > 0 ? 1 - ssr / sst : NaN;
  }
  // the models of two columns: [key, name, equation shown, expression (in x), f, R²] or [key, name, why not]
  function statModels(xs, ys) {
    const D = QalcCore.numbers.decOf, XD = xs.map(D), YD = ys.map(D), poly = (d) => (XD.concat(YD).every(Boolean) ? QalcCore.fit.polyFit(XD, YD, d) : null), atText = (F) => (x) => { const X = D(x); return X ? F.at(X) : ''; };
    const out = [], N = (v, n) => statNum(v, n), E = (v, n) => (n ? String(v).replace('-', '−') : approxExpr(v)); // num-ok: approx (n: with all their digits) ((2.2.0, D-060【３】) the coefficients found in floating point
    // (a term that is 0 is left out: y = 2x², y = 3x; 1.16.0: a coefficient 1 too, y = x² rather than y = 1x²)
    const co = (f, v, t, n) => { const c = f(v, n); return t && c === '1' ? t.trim() : t && c === '−1' ? '−' + t.trim() : c + t; };
    const signedBy = (f) => (v, t, n) => (v === 0 ? '' : v < 0 ? ' − ' + co(f, -v, t, n) : ' + ' + co(f, v, t, n)), signed = signedBy(N), signedE = signedBy(E);
    const lead = (v, t, rest, restE, n, nE) => (v === 0 ? [(rest.replace(/^ \+ /, '').replace(/^ − /, '−') || '0'), (restE.replace(/^ \+ /, '').replace(/^ − /, '−') || '0')] : [co(N, v, t, n) + rest, co(E, v, t, nE) + restE]);
    // a coefficient that is only rounding (its term below 1e-10 of the spread of the y) is 0 in the equation shown and in the expression
    // (the history, the graph): y = 2x², not 2x² + 3.1 × 10^−15. ((2.1.0, fix/stats-numbers, B-10 R4-06) the spread of the y, not the
    // largest y: y = x + 10¹¹ on x = 1, 2, 3 had its slope taken away (y = 100,000,000,000, R² −6, 100000000000 at x = 4); and the values
    // worked out (the prediction, R²) use the coefficients as found, not these)
    const ymax = Math.max(...ys.map(Math.abs)) || 1, xmax = Math.max(...xs.map(Math.abs)) || 1, yr = (Math.max(...ys) - Math.min(...ys)) || ymax;
    const snap = (v, k) => (Math.abs(v) * Math.pow(xmax, k) < 1e-10 * yr ? 0 : v);
    const L0 = statLine(xs, ys), L = L0 && Object.assign({}, L0, { a: snap(L0.a, 1), b: snap(L0.b, 0) });
    // ((2.1.0, I-08 N2-01) worked out around the first x, as the polynomials below; the expression in x when its coefficients as written
    // (12 digits) give the same values at the data, else in (x − the first x): the large x lost the prediction, also in the history)
    if (L) {
      const c = [L0.c0, L0.a], f = L0.flat ? (x) => L0.a * x + L0.b : centered(c, L0.u0);
      const [sh, ex] = L0.flat ? [N(L0.b, 17), E(L0.b, 17)] : lead(L.a, 'x', signed(L.b, ''), signedE(L.b, '')), F = L0.flat ? null : poly(1), cx = [L.b, L.a];
      // (P, Q-4: y = 2⁵² + x had its constant written with 12 digits, 370,496 less than the prediction)
      const P = F && { f, c: cx, text: (k, n) => (cx[k] === 0 ? '0' : F.coef(k, D(0), n)) };
      out.push(['linear', tr('t.line.ea9676 (straight)', 'Line', '直線'), 'y = ' + (L0.flat ? sh : polyExpr(c, L0.u0, sh, (x) => digits10(L.a) * x + digits10(L.b), true, P)), L0.flat ? ex : polyExpr(c, L0.u0, ex, (x) => written(L.a) * x + written(L.b), false, P), f, statR2(xs, ys, f, L0.r * L0.r), L, F && atText(F)]);
    }
    // ((2.1.0, B-10 R4-07) a polynomial found in u = x − m (b: its coefficients in u) is worked out in u, as it was found: written again in x
    // first (c), its values were lost when the x were large (x near m = 1.7 × 10⁹: the prediction of y = (x − m)² was 0, R² −2). The
    // expression for the history and the graph is the one in x when it gives the same values at the data, else the one in (x − m)
    // ((2.1.0, I-08 N2-01) declared as functions, for the line above; fx is the expression in x with its coefficients as written: 12 digits
    // (exprNum), as the engine reads them. With the values not rounded, the curve of degree 2 near x = 1000 kept its expression in x, and its
    // value in the history was 2 × 10⁻⁷ off)
    function written(v) { return Number(approxExpr(v).replace('−', '-')); }
    function digits10(v) { return Number(v.toPrecision(10)); } // num-ok: approx (a coefficient as N shows it)
    function centered(b, m) { return (x) => { const u = x - m; return b.reduceRight((acc, v) => acc * u + v, 0); }; }
    // ((2.3.1, T-15) seen: the equation shown (10 digits), asked the same: near x = 1000002 the constant 500,000,300,005 was shown 500,000,300,000, and the
    // equation gave 0.2 at a point of 5.2; then it is shown in (x − m) too
    // ((fix/more-7-231) P: a polynomial worked out exactly (QalcCore.fit). Neither form gives its values with the digits as written when one x is far from the others (x = 1, 2, 3, 4, 1000):
    // then the one in x, each coefficient with the digits its term needs)
    function polyExpr(b, m, exX, fx, seen, P) {
      const f = P ? P.f : centered(b, m), tol = (seen ? 1e-6 : 1e-9) * yr, ok = (g) => xs.every((x) => Math.abs(g(x) - f(x)) <= tol);
      if (ok(fx)) return exX;
      const sum = (term, text) => {
        let t = '';
        for (let j = b.length - 1; j >= 0; j--) {
          const [neg, a] = text(j);
          if (a) t += (t ? (neg ? ' − ' : ' + ') : neg ? '−' : '') + (term(j) ? (a === '1' ? term(j) : a + (seen ? ' ' : ' × ') + term(j)) : a);
        }
        return t || '0';
      };
      const power = (sh) => (j) => (j === 0 ? '' : j === 1 ? sh : sh + (seen ? ['', '', '²', '³', '⁴'][j] : '^' + j));
      if (P && !ok(centered(b.map(seen ? digits10 : written), m))) {
        return sum(power('x'), (j) => {
          const n = Math.min(40, Math.max(seen ? 10 : 12, Math.ceil(Math.log10(Math.abs(P.c[j]) * Math.pow(xmax, j) / tol)) + 2)) || 12; // num-ok: count (the digits its own term needs)
          const t = P.text(j, n), s = t.replace('-', ''), z = /^0\.(0{5,})([1-9])(\d*)$/.exec(s); // (0.00000785… is 7.85… × 10^−6)
          return [t[0] === '-', s === '0' ? '' : !seen ? s : z ? toDisplay(z[2] + (z[3] ? '.' + z[3] : '')) + ' × 10^−' + (z[1].length + 1) : toDisplay(s)];
        });
      }
      return sum(power('(x − ' + (seen ? toDisplay(String(m)) : String(m)).replace('-', '−') + ')'), (j) => [b[j] < 0, b[j] === 0 ? '' : seen ? N(Math.abs(b[j])) : approxExpr(Math.abs(b[j]))]);
    }
    // polynomials of degree 2, and (1.16.0) 3 and 4 (choosing those above the results is QCalc Pro: PRO_GATES.stats_fit), worked out exactly (QalcCore.fit); written in x, or in x − mean
    const SUP = ['', 'x', 'x²', 'x³', 'x⁴'], POW = ['', 'x', 'x^2', 'x^3', 'x^4'], distinct = new Set(xs).size;
    for (const [key, d, name] of [['quad', 2, tr('t.quadratic.0691e7', 'Quadratic', '2 次式')], ['cubic', 3, tr('t.cubic.7a120f', 'Cubic', '3 次式')], ['quartic', 4, tr('t.quartic.71eb48', 'Quartic', '4 次式')]]) {
      const F = distinct > d ? poly(d) : null;
      const mid = xs.reduce((s, x) => s + x, 0) / xs.length, at = (m) => Array.from({ length: d + 1 }, (_, k) => Number(F.coef(k, D(m), 25))); // num-ok: approx (a coefficient, from its exact value)
      const c0 = F ? at(0) : [NaN], inU = F && isFinite(mid) ? at(mid) : [NaN];
      if (!c0.concat(inU).every(isFinite)) { out.push([key, name, distinct > d ? tr('t.cannot-be-worked-out-for.b425a0', 'cannot be worked out for these values', 'この値では求められません') : d === 2 ? tr('t.needs-three-different-x.d2b57b', 'needs three different x', '異なる x が 3 つ必要です') : trf('t.needs-different-x.9c15dc', 'needs {0} different x', '異なる x が {0} 個必要です', d + 1)]); continue; }
      const c = c0.map((v, k) => snap(v, k)), fx = (x) => c.reduceRight((acc, v) => acc * x + written(v), 0), f = (x) => { const X = D(x); return X ? Number(F.at(X)) : NaN; }; // num-ok: approx (the value for the screen, from the exact one)
      const P = { f, c, text: (k, n) => (c[k] === 0 ? '0' : F.coef(k, D(0), n)) };
      let rest = '', restE = '';
      for (let k = d - 1; k >= 0; k--) { rest += signed(c[k], SUP[k]); restE += signedE(c[k], POW[k]); }
      const [sh, ex] = lead(c[d], SUP[d], rest, restE);
      out.push([key, name, 'y = ' + polyExpr(inU, mid, sh, (x) => c.reduceRight((acc, v) => acc * x + digits10(v), 0), true, P), polyExpr(inU, mid, c[d] ? ex.replace(SUP[d], POW[d]) : ex, fx, false, P), f, statR2(xs, ys, f, (x, y) => Number(decText(decAdd(D(y), decNeg(D(F.at(D(x)))))))), null, atText(F)]); // num-ok: approx (what is left, from its exact value)
    }
    const ypos = ys.every((y) => y > 0), xpos = xs.every((x) => x > 0);
    // ((2.1.0, fix/stats-review6, B-10 R6-08) the exponential and the power found as lines on the logarithms are worked out around the
    // means of those lines (ln y = ȳ' + b (x − x̄)), and exp taken once at the end: with the years as x (2024, 2025, 2026 and y 1, 2, 4)
    // the factor in front, e^(ȳ' − b x̄), was 0 (e^−1403), its product with e^(0.69 x) (∞) NaN, and the prediction and R² NaN. The equation
    // shown, the expression of the history, the copy and the graph are y = a e^(bx) (y = a x^b) when that form, as written (12 digits),
    // gives the same values at the data; else around the x of the data nearest the centre: y = 2 e^(0.6931471806 (x − 2025)), y = A (x/m)^b
    const pw = (t) => (/ × /.test(t) ? '(' + t + ')' : t); // (x^(5.4 × 10^−15))
    const nearX = (c) => xs.reduce((p, x) => (Math.abs(x - c) < Math.abs(p - c) ? x : p), xs[0]);
    // the x it is centred on, in the equation shown: as typed, without the separators of thousands (x − 2025, not x − 2,025)
    const atX = (m) => (/e/.test(String(m)) ? N(m) : toDisplay(String(m)).replace('-', '−'));
    const sameAt = (g, f) => xs.every((x) => { const u = g(x), v = f(x); return isFinite(u) && Math.abs(u - v) <= 1e-9 * Math.max(Math.abs(v), yr); });
    // ((2.4.0, Q-4) y far larger than the differences between them (2⁵², 2⁵² + 1): their logarithms are the same number, so those of y / Y0 are taken, and
    // the coefficients are written with all their digits when 12 (10 in the equation shown) do not give the values within the spread of the y: wide
    const Y0 = ypos && yr < 1e-6 * ymax ? ys[0] : 1, ln = ypos ? ys.map((y) => (Y0 === 1 ? Math.log(y) : Math.log1p((y - Y0) / Y0))) : [];
    const wide = (g, f) => [[digits10, 1e-6], [written, 1e-9]].map(([r, t]) => (xs.every((x) => Math.abs(g(r, x) - f(x)) <= t * yr) || yr > 1e-6 * ymax ? 0 : 17));
    const Le = ypos ? statLine(xs, ln) : null;
    if (Le) {
      const b = Le.a, f = (x) => Y0 * Math.exp(Le.c0 + b * (x - Le.u0)), a = Y0 * Math.exp(Le.b), [n, nE] = wide((r, x) => r(a) * Math.exp(r(b) * x), f);
      if (a > 0 && isFinite(a) && sameAt((x) => written(a) * Math.exp(written(b) * x), f)) out.push(['exp', tr('t.exponential.345334 (curve)', 'Exponential', '指数'), 'y = ' + co(N, a, ' e^(' + co(N, b, 'x', n) + ')', n), co(E, a, ' e^(' + co(E, b, 'x', nE) + ')', nE), f, statR2(xs, ys, f)]);
      else {
        const m = nearX(Le.mu), A = Y0 * Math.exp(Le.c0 + b * (m - Le.u0)), sm = String(m).replace('-', '−');
        const eb = E(b, nE), be = (eb === '1' ? '' : eb === '−1' ? '−' : eb + ' × ') + '(x − ' + sm + ')';
        out.push(['exp', tr('t.exponential.345334 (curve)', 'Exponential', '指数'), 'y = ' + co(N, A, ' e^(' + co(N, b, ' (x − ' + atX(m) + ')', n) + ')', n), co(E, A, ' e^(' + be + ')', nE), f, statR2(xs, ys, f)]);
      }
    }
    else out.push(['exp', tr('t.exponential.345334 (curve)', 'Exponential', '指数'), ypos ? tr('t.needs-two-different-x.233c33', 'needs two different x', '異なる x が 2 つ必要です') : tr('t.every-y-must-be-above-0.51faeb', 'every y must be above 0', 'y がすべて 0 より大きいときだけ使えます')]);
    const Ll = xpos ? statLine(xs.map(Math.log), ys) : null;
    if (Ll) { const a = Ll.b, b = Ll.a, f = (x) => Ll.c0 + b * (Math.log(x) - Ll.u0), [n, nE] = wide((r, x) => r(a) + r(b) * Math.log(x), f); out.push(['log', tr('t.logarithmic.65fa51', 'Logarithmic', '対数'), 'y = ' + lead(a, '', signed(b, ' ln x', n), '', n)[0], lead(a, '', '', signedE(b, ' ln(x)', nE), 0, nE)[1], f, statR2(xs, ys, f, Ll.r * Ll.r)]); }
    else out.push(['log', tr('t.logarithmic.65fa51', 'Logarithmic', '対数'), xpos ? tr('t.needs-two-different-x.233c33', 'needs two different x', '異なる x が 2 つ必要です') : tr('t.every-x-must-be-above-0.f125f5', 'every x must be above 0', 'x がすべて 0 より大きいときだけ使えます')]);
    const Lp = xpos && ypos ? statLine(xs.map(Math.log), ln) : null;
    if (Lp) {
      const b = Lp.a, f = (x) => Y0 * Math.exp(Lp.c0 + b * (Math.log(x) - Lp.u0)), a = Y0 * Math.exp(Lp.b), [n, nE] = wide((r, x) => r(a) * Math.pow(x, r(b)), f);
      if (a > 0 && isFinite(a) && sameAt((x) => written(a) * Math.pow(x, written(b)), f)) out.push(['power', tr('t.power.7548ab', 'Power', '累乗'), 'y = ' + co(N, a, ' x^' + pw(N(b, n)), n), co(E, a, ' x^(' + E(b, nE) + ')', nE), f, statR2(xs, ys, f)]);
      else {
        const m = nearX(Math.exp(Lp.mu)), A = Y0 * Math.exp(Lp.c0 + b * (Math.log(m) - Lp.u0)), sm = String(m);
        out.push(['power', tr('t.power.7548ab', 'Power', '累乗'), 'y = ' + co(N, A, ' (x/' + atX(m) + ')^' + pw(N(b, n)), n), co(E, A, ' (x / ' + sm + ')^(' + E(b, nE) + ')', nE), f, statR2(xs, ys, f)]);
      }
    }
    else out.push(['power', tr('t.power.7548ab', 'Power', '累乗'), xpos && ypos ? tr('t.needs-two-different-x.233c33', 'needs two different x', '異なる x が 2 つ必要です') : tr('t.every-x-and-y-must-be-above.93ed1d', 'every x and y must be above 0', 'x と y がすべて 0 より大きいときだけ使えます')]);
    return out;
  }
  // ---- Data: calculation notes (1.12.0, D5)
  // A memo of calculations, one on each line, with the result on the right: "rent = 85000 JPY" gives a
  // name that the lines below can use (in this memo only), "ans" is the value of the line above, and a
  // line "total" (合計, Summe, …) adds the results of the lines above it, back to the last such line.
  // Units and currencies work as on the calculator (the engine). A line that starts with # or // is a
  // note. Only the line that changed and the lines below it are calculated again. Several memos (the
  // first free; more, and saving as text or CSV: QCalc Pro, key 'notes'); copy and share as text.
  // How the names work: a name is replaced, before a line is calculated, by its expression in
  // parentheses (with the names in it replaced in turn), so the exact value, units and currencies go
  // through and nothing is defined in the engine (the calculator's variables are not touched, and the
  // same name can mean another thing in another memo). A name is letters (any script), digits and _,
  // not starting with a digit; it stands for itself where it is not part of a longer word.
  const NOTE_MAX = 300, NOTE_TOTAL = /^\s*(合計|小計|total|subtotal|sum|summe|gesamt|zwischensumme|suma|totale?|somme|합계|소계|總計|合計|小計)\s*[:：=]?\s*$/i;
  const NOTE_EX = () => [
    [tr('t.rent-and-bills.857b88', 'Rent and bills', '家賃と光熱費'), [tr('t.rent.511bd3', 'rent', '家賃') + ' = 85000 JPY', tr('t.electricity.3894e2', 'electricity', '電気') + ' = 6200 JPY', tr('t.water.6d5a45', 'water', '水道') + ' = 3100 JPY', tr('t.total.5a537e', 'total', '合計'), tr('t.ans-12.72826f', 'ans × 12', 'ans × 12')]],
    [tr('t.travel-budget.cdb2aa', 'Travel budget', '旅の予算'), [tr('t.hotel.14e833', 'hotel', 'ホテル') + ' = 3 × 120 USD', tr('t.meals.69e592', 'meals', '食事') + ' = 3 × 45 USD', tr('t.total.5a537e', 'total', '合計'), tr('t.ans-to-jpy.8cfd3a', 'ans to JPY', 'ans to JPY')]],
    [tr('t.a-room.83e6f0', 'A room', '部屋の広さ'), [tr('t.width.70bec8', 'width', '横') + ' = 3.6 m', tr('t.depth.f82a8e', 'depth', '奥行き') + ' = 2.7 m', tr('t.width-depth.08b292', 'width × depth', '横 × 奥行き'), tr('t.ans-to-ft-2.e9f323', 'ans to ft^2', 'ans to ft^2')]]
  ];
  // the line with the names (and ans) replaced: { expr } or { error }
  // ((2.1.0, fix/notes-names, B-10 R3-04) the line is gone through once, and only what was typed is replaced: until then each name was
  // replaced in the line as the longer names had left it, so that the value put for one could be read again for another. 距離 = 5 m,
  // m = 2, then 距離 × 4 was (5 (2)) × 4 = 40 (the unit m of 5 m taken for the name m), not 20 m. At each place the longest name that
  // is a whole word there is taken)
  // ((2.2.1, NG-833, NG-625) price + tax with tax = 10% is 1320, as price + 10% typed, and as in 2.2.0: in brackets, 1200 + (10%), it is 1200.1. A line that is a percentage and
  // nothing else is kept as it is written (c.pct), not in the engine's form (10/100, no percentage any more); its name, #n, ans and the total put it in so (putValue of the core)
  const notePercent = QalcCore.lex.percentOnly;
  // ((2.3.0, NG-757) a line or a cell converted (3 km to m) is put among others as what it is, 3 km: "to" is read only at the end, and its total, ans + 1 m and #1 + 1 m were refused. Alone it stays as it is)
  const noteAmount = (v) => { const [first, one, to] = QalcCore.asks.converted(v); return first || to ? one : v; };
  const notePut = (v, before, after) => { const a = noteAmount(v); return a !== v && !before.trim() && !after.trim() ? v : QalcCore.lex.putValue(a, before, after); };
  const noteSum = (list) => list.map((v, i) => notePut(v, i ? '+' : '', list.length > 1 ? '+' : ''));
  // ((LT-1, feature/next-14) the cells of a column are values beside each other, as in a spreadsheet: 100, 5% and 20 are 120.05, and 40.01… on the average. Until then the 5% was
  // taken of the 100 above it (125, and 41.67 as the average), and not in a column with a formula. The lines of a note go on from each other: 1200, 10%, total is 1320 (NG-833))
  const cellPut = (v, i, n) => (notePercent(v) ? '(' + v + ')' : notePut(v, i ? '+' : '', n > 1 ? '+' : ''));
  const cellSum = (list) => list.map((v, i) => cellPut(v, i, list.length));
  function noteExpand(text, names, prev) {
    const s = String(text);
    const keys = Object.keys(names).concat(prev !== null && !('ans' in names) ? ['ans'] : []).sort((a, b) => b.length - a.length);
    // (π beside a name is the number, 2πr, unless a name has it: 2πr was not worked out with the r above it, NG-350)
    const pi = keys.some((k) => k.includes('π')), isCh = (c) => (c !== 'π' || pi) && QalcCore.names.isNoteChar(c);
    // ((2.2.1, NG-830) 2a with a = 3 is 2 × 3, as in the field: the digits before a name are a number, not a part of it (x2a is one word); until then 2a was 200 m², two ares, and
    // sin(2θ) not worked out. And × and ÷ are no letters: R1×R2 was one word)
    const free = (at) => { let k = at; while (k > 0 && /[0-9]/.test(s[k - 1])) k--; return !isCh(s[k - 1]); };
    let out = '', i = 0;
    const put = keys.map((k) => QalcCore.source.marked(String(k === 'ans' && !(k in names) ? prev : names[k]), k)); // ((2.3.2, ER) a value with an error, put in twice, is one)
    while (i < s.length) {
      let hit = null;
      if (free(i)) for (const k of keys) if (s.startsWith(k, i) && !isCh(s[i + k.length])) { hit = k; break; }
      if (hit === null || (/^e$/i.test(hit) && /\d$/.test(out) && /^[+\-−]?\d/.test(s.slice(i + 1)))) { out += s[i]; i++; continue; } // (2e+3 is a number)
      i += hit.length;
      out += '#' + (9000001 + keys.indexOf(hit));
    }
    // ((2.3.0, NG-836) read as the line with where: xy, ax + 1 and 2sinθ have their names in them, and sin 2θ is of 2θ; as the text is where that is read the same)
    out = QalcCore.write.namesPut(s, keys, out);
    return { expr: Bridge.putNames(out, put, notePut) };
  }
  // ---- (1.18.3, the owner's request of 12-01 14:27) names and amounts pasted into the notes: a payslip, a receipt or a statement copied
  // as text. Several lines pasted are read so (notePasteRead) when at least two of them are a name with an amount and no line is a
  // calculation (=, + × ÷ * ^ between numbers, a function's parenthesis):
  // 1. a line that ends in an amount (250,000 / ¥250,000 / 250,000円 / −1,475 / △1,475 or ▲1,475, which are minus) is "name = amount"
  //    (基本給 = 250000): the words before the amount make the name (other signs and spaces become _, a name used twice gets _2), the
  //    amount loses its marks and groups. Its decimal sign is the one of the number format (Settings), "." or ",".
  // 2. lines of names only followed by lines of amounts only (a table copied by columns) are paired in order, the amounts with the names
  //    just above them; so are a line of names in cells (tabs, or two spaces or more) and a line of as many amounts under it. The toast
  //    says so, and its Undo puts the lines as they were pasted.
  // 3. with the headings of a payslip (支給 and 控除, or one of them and 差引支給額; the words of the 10 languages in SLIP), the payments
  //    and the deductions each get a line with their sum (支給の合計 = 基本給 + …), then come 支給の合計 − 控除の合計 and the net amount of
  //    the slip; when the two differ, a line "# ⚠ …" under it says by how much. Totals in the slip (総支給額, 控除合計, … 計) stay as lines
  //    and are not added. Deductions all written as minus amounts (△12,000) are added to the payments instead of taken from them.
  // Other lines become notes (# …). Nothing is calculated here: the lines are worked out as typed lines are.
  const SLIP = {
    ja: { pay: '支給|支給項目|支給額|支給の部', ded: '控除|控除項目|控除額|控除の部', att: '勤怠|勤怠項目|勤務', net: '差引支給額|差引支給|差引額|手取り|手取り額|振込支給額|振込額|銀行振込額|現金支給額', given: /合計|総額|総支給|小計|計$/, tp: '支給の合計', td: '控除の合計' },
    en: { pay: 'earnings|payments|gross pay|pay', ded: 'deductions', att: 'attendance|hours', net: 'net pay|net amount|take-home pay|net', given: /total|gross/i, tp: 'payments_total', td: 'deductions_total' },
    de: { pay: 'bezüge|verdienst|brutto', ded: 'abzüge', att: 'arbeitszeit', net: 'auszahlungsbetrag|nettobetrag|nettolohn|netto|auszahlung', given: /summe|gesamt|brutto/i, tp: 'Bezüge_gesamt', td: 'Abzüge_gesamt' },
    es: { pay: 'devengos|percepciones|ingresos', ded: 'deducciones|retenciones', att: 'asistencia', net: 'líquido a percibir|líquido total|neto a pagar|líquido|neto', given: /total|suma/i, tp: 'total_devengos', td: 'total_deducciones' },
    fr: { pay: 'rémunération|gains|salaire brut|brut', ded: 'retenues|cotisations|déductions', att: 'temps de travail', net: 'net à payer|net payé|net', given: /total|brut/i, tp: 'total_gains', td: 'total_retenues' },
    ko: { pay: '지급|지급내역|지급항목|지급 항목', ded: '공제|공제내역|공제항목|공제 항목', att: '근태', net: '실수령액|차인지급액|실지급액|차감지급액', given: /합계|총액|계$/, tp: '지급_합계', td: '공제_합계' },
    'zh-TW': { pay: '應發|應發項目|應付|收入', ded: '應扣|應扣項目|扣除|扣款', att: '出勤', net: '實發|實發金額|實領|實發薪資|實付', given: /合計|總計|小計|計$/, tp: '應發合計', td: '應扣合計' },
    // ((1.22.0) the busta paga, the holerite and the slip gaji)
    it: { pay: 'competenze|retribuzione|elementi retributivi|lordo', ded: 'trattenute|ritenute', att: 'presenze', net: 'netto in busta|netto a pagare|netto del mese|netto', given: /totale|lordo/i, tp: 'totale_competenze', td: 'totale_trattenute' },
    'pt-BR': { pay: 'proventos|vencimentos', ded: 'descontos', att: 'frequência', net: 'líquido a receber|valor líquido|salário líquido|líquido', given: /total|bruto/i, tp: 'total_proventos', td: 'total_descontos' },
    id: { pay: 'pendapatan|penerimaan|penghasilan', ded: 'potongan', att: 'kehadiran', net: 'gaji bersih|take home pay|jumlah diterima|diterima|bersih', given: /total|jumlah/i, tp: 'total_pendapatan', td: 'total_potongan' }
  };
  // a heading or a name as compared with the words above: no brackets, marks or colons around it, small letters
  const slipKey = (s) => String(s).replace(/^[\s【\[(（<〈■□●○◆◇・*#:：]+|[\s】\])）>〉:：]+$/g, '').toLowerCase();
  // rows: the lines pasted. null (paste them as they are), or { lines, items, paired, slip, mismatch }
  function notePasteRead(rows) {
    const N = rows.map((r) => String(r).normalize('NFKC').trim());
    const body = N.filter(Boolean);
    if (body.length < 2) return null;
    if (body.some((r) => /=/.test(r) || /\d\s*[+×÷*^]\s*[\d(]/.test(r) || /[A-Za-z]\(/.test(r))) return null;
    const letter = { test: QalcCore.names.hasNoteLetter };
    const mathWord = (s) => /^[A-Za-z]+$/.test(s) && (Object.prototype.hasOwnProperty.call(FUNC_JA, s.toLowerCase()) || /^(sin|cos|tan|log|ln|exp|sqrt|abs|pi|e)$/i.test(s));
    // (the groups of digits: "," with a decimal point; "." or a space with a decimal comma: 250.000,50 or 2 500,50)
    const dec = NF.dec === ',' ? ',' : '.', groups = dec === ',' ? ['.', ' '] : [','];
    // "250,000" (or "250.000,50" with a decimal comma): { i: digits, f: digits after the decimal sign } or null
    const num = (core) => {
      let i = core, f = '';
      const k = core.lastIndexOf(dec);
      if (k >= 0) { i = core.slice(0, k); f = core.slice(k + 1); if (!/^\d{1,4}$/.test(f)) return null; }
      const g = groups.find((x) => i.indexOf(x) >= 0);
      if (g) { if (!new RegExp('^\\d{1,3}(' + (g === '.' ? '\\.' : g) + '\\d{3})+$').test(i)) return null; i = i.split(g).join(''); }
      else if (!/^\d+$/.test(i)) return null;
      return { i: i.replace(/^0+(?=\d)/, ''), f };
    };
    // (marks of money before the amount, NT$ too, or after it: 円, 원, 元, €, EUR …)
    const AMOUNT = new RegExp('([▲△−-]?)\\s*(NT\\$|[¥$€£₩]?)\\s*([−-]?)(' + (dec === ',' ? '\\d{1,3}(?: \\d{3})+(?:,\\d{1,4})?|' : '') + '\\d(?:[\\d.,]*\\d)?)\\s*(円|원|元|€|£|EUR|USD|JPY|KRW|TWD)?$');
    // the amount at the end of a line, and the words before it
    const tail = (r) => {
      const m = AMOUNT.exec(r);
      if (!m) return null;
      const n = num(m[4]);
      if (!n) return null;
      const head = r.slice(0, m.index), before = head.slice(-1);
      // (the amount begins a word: after a space, a colon or a tab, after a name in CJK or Hangul, or with a mark of its own)
      // ((the match may begin with the space before the amount))
      if (head && !/^\s/.test(r.slice(m.index)) && !/[\s:：…]/.test(before) && !(m[1] || m[2]) && !/[\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF)）]/.test(before)) return null;
      // ((2.1.0, fix/notes-d035, B-10 R3-10, D-035) a name of Latin letters with "-number" right after it is a subtraction, not an amount:
      // x-1 and y-2 pasted were x = −1 and y = −2. 値引 -50 (a space) and 値引-50 (not Latin letters) are amounts as before
      if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(head) && /^[−-]/.test(r.slice(m.index))) return null;
      return { head: head.replace(/[\s:：….]+$/, '').replace(/^(\d{1,2}[.)]\s+|[・•●○◆◇■□*-]\s*)/, '').trim(), neg: !!(m[1] || m[3]), i: n.i, f: n.f };
    };
    const kind = (r) => {
      if (!r) return { k: 'blank' };
      const t = tail(r);
      if (t && !t.head) return Object.assign({ k: 'amt' }, t);
      if (t && letter.test(t.head) && !mathWord(t.head)) return Object.assign({ k: 'pair', label: t.head }, t);
      if (!t && letter.test(r)) return { k: 'name', text: r };
      return { k: 'note', text: r };
    };
    let K = [];
    let paired = 0;
    // (a line of names in cells, then a line of as many amounts)
    for (let i = 0; i < N.length; i++) {
      const cells = N[i].split(/\t+| {2,}/).map((c) => c.trim()).filter(Boolean);
      const next = i + 1 < N.length ? N[i + 1].split(/\t+| {2,}/).map((c) => c.trim()).filter(Boolean) : [];
      if (cells.length >= 2 && next.length === cells.length && cells.every((c) => kind(c).k === 'name') && next.every((c) => kind(c).k === 'amt')) {
        cells.forEach((c, j) => K.push(Object.assign({}, kind(next[j]), { k: 'pair', label: c.replace(/[\s:：]+$/, '') })));
        paired += cells.length; i++;
        continue;
      }
      K.push(kind(N[i]));
    }
    // (names on their own lines, then amounts on theirs: the amounts with the names just above them)
    for (let i = 0; i < K.length; i++) {
      if (K[i].k !== 'name') continue;
      let j = i; while (j < K.length && K[j].k === 'name') j++;
      let a = j; while (a < K.length && K[a].k === 'amt') a++;
      const n = a - j;
      if (n >= 1 && j - i >= n) {
        for (let q = 0; q < n; q++) { const nm = K[j - n + q], am = K[j + q]; K[j - n + q] = Object.assign({}, am, { k: 'pair', label: nm.text }); am.k = 'used'; }
        paired += n;
      }
      i = a - 1;
    }
    K = K.filter((q) => q.k !== 'used' && q.k !== 'blank');
    const items = K.filter((q) => q.k === 'pair').length;
    if (items < 2) return null;
    // a payslip: the words of the language of its headings (the app's language first)
    let W = null;
    const heads = (w, s) => w[s].split('|').map((x) => x.toLowerCase());
    for (const l of [LANG].concat(Object.keys(SLIP))) {
      const w = SLIP[l];
      if (!w) continue;
      const has = (s) => K.some((q) => q.k === 'name' && heads(w, s).indexOf(slipKey(q.text)) >= 0);
      const net = K.some((q) => q.k === 'pair' && heads(w, 'net').indexOf(slipKey(q.label)) >= 0);
      if ((has('pay') && has('ded')) || ((has('pay') || has('ded')) && net)) { W = w; break; }
    }
    const used = new Set(W ? [W.tp, W.td] : []);
    const nameOf = (label) => {
      let n = QalcCore.names.noteName(label);
      if (!n) n = '_';
      if (/^[0-9]/.test(n)) n = '_' + n;
      if (/^ans$/i.test(n) || QalcCore.names.isWord(n)) n += '_';
      let k = n;
      for (let i = 2; used.has(k); i++) k = n + '_' + i;
      used.add(k);
      return k;
    };
    const val = (q) => (q.neg ? '−' : '') + decSign(q.i + (q.f ? '.' + q.f : ''));
    // (1) the entries with their sections
    let cur = null, netE = null;
    for (const q of K) {
      if (q.k === 'name' && W) {
        const key = slipKey(q.text);
        const s = ['pay', 'ded', 'att'].find((x) => heads(W, x).indexOf(key) >= 0);
        if (s) { q.k = 'head'; cur = s; }
      }
      if (q.k === 'pair' && W) {
        const key = slipKey(q.label);
        if (!netE && heads(W, 'net').indexOf(key) >= 0) { netE = q; q.net = true; cur = null; continue; }
        if (W.given.test(q.label) || ['pay', 'ded', 'att'].some((x) => heads(W, x).indexOf(key) >= 0)) q.given = true;
      }
      q.sect = cur;
    }
    // (2) the lines
    const L = [], sums = { pay: [], ded: [] }, ends = { pay: -1, ded: -1 };
    for (const q of K) {
      if (q.net) continue;
      if (q.k === 'pair') { q.name = nameOf(q.label); L.push(q.name + ' = ' + val(q)); }
      else if (q.k === 'amt') L.push(val(q));
      else L.push('# ' + q.text);
      if (q.sect === 'pay' || q.sect === 'ded') {
        ends[q.sect] = L.length - 1;
        if (q.k === 'pair' && !q.given) sums[q.sect].push(q);
      }
    }
    let mismatch = false;
    if (W) {
      const sumLine = (s, n) => (sums[s].length ? n + ' = ' + sums[s].map((q) => q.name).join(' + ') : null);
      const tpl = sumLine('pay', W.tp), tdl = sumLine('ded', W.td);
      // (the later section first, so that the place of the earlier one does not move)
      const order = [['pay', tpl], ['ded', tdl]].filter((x) => x[1]).sort((a, b) => ends[b[0]] - ends[a[0]]);
      let at = -1;
      for (const [s, line] of order) { L.splice(ends[s] + 1, 0, line); }
      // (where the sum lines are now: the computed net amount and the slip's come after the later one)
      if (order.length) at = Math.max(...order.map(([, line]) => L.indexOf(line)));
      const negDed = sums.ded.length && sums.ded.every((q) => q.neg || !/[1-9]/.test(q.i + q.f));
      const tail2 = [];
      if (tpl && tdl) tail2.push(W.tp + (negDed ? ' + ' : ' − ') + W.td);
      if (netE) {
        netE.name = nameOf(netE.label);
        tail2.push(netE.name + ' = ' + val(netE));
        if (tpl && tdl) {
          // (exactly, in the smallest unit of the amounts)
          const all = sums.pay.concat(sums.ded, [netE]), sc = Math.max(...all.map((q) => q.f.length));
          const big = (q) => BigInt(q.i + q.f.padEnd(sc, '0')) * (q.neg ? -1n : 1n);
          const P = sums.pay.reduce((a, q) => a + big(q), 0n), D = sums.ded.reduce((a, q) => a + big(q), 0n);
          const calc = negDed ? P + D : P - D, d = big(netE) - calc;
          if (d !== 0n) {
            mismatch = true;
            const text = (b) => { const neg = b < 0n, s = (neg ? -b : b).toString().padStart(sc + 1, '0'); return (neg ? '−' : '') + groupText(decSign(sc ? s.slice(0, -sc) + '.' + s.slice(-sc) : s)); };
            tail2.push('# ' + trf('t.does-not-match-is-apart.2bc420', '⚠ Does not match: {0} is {1}, {2} apart', '⚠ 合いません：{0} は {1}（差 {2}）', W.tp + (negDed ? ' + ' : ' − ') + W.td, text(calc), text(d < 0n ? -d : d)));
          }
        }
      }
      if (at < 0) at = L.length - 1;
      L.splice(at + 1, 0, ...tail2);
    }
    return { lines: L, items, paired, slip: !!W, mismatch };
  }
  // ---- (1.15.0) calculation notes read in: a file opened in the notes ("Open a file": Android's file picker, or the
  // browser's), or text or a .txt or .csv file shared to QCalc from another app (MainActivity, NotesImport.java: the
  // event "import"). What is read is only text, put into a memo as its lines, which are worked out as typed lines are
  // (the same rules and time limit); nothing is defined, run or sent. The bytes of a file are decoded here: UTF-8 (with
  // or without a BOM), UTF-16 with a BOM, otherwise Shift_JIS (a CSV made by Excel in Japanese). A .txt gives one line
  // for each line (a line copied or saved from the notes, "rent = 85000 JPY  →  = 85000 JPY", gives back its
  // calculation); a CSV saved by QCalc (Line, Calculation, Result, in any of its languages) gives its column
  // "Calculation", another CSV its first column. At most 1 MB, and a memo holds at most NOTE_MAX lines; a file that is
  // larger, longer or not text is not read, with a sheet that says why. Into the first memo it is free (an empty memo,
  // or at the end of a memo); as a second memo or more it is QCalc Pro, as more memos are.
  const IMPORT_MAX_BYTES = 1048576;
  // (CS-1) a history file is as large as QCalc writes one: three answers of 200,000 digits, written with their values, are over 1 MB, and the file that QCalc had written was refused
  const HIST_MAX_BYTES = 16 * 1048576;
  // ((2.1.0, fix/notes-csv-table, B-10 R3-01) and the words of Italian, Indonesian and Portuguese, as the notes write them (riga, baris, linha;
  // calcolo, perhitungan): a memo saved in those was read as a CSV of one's own, its first column the numbers of the lines)
  const CSV_LINE_NAMES = ['line', '行', 'zeile', 'línea', 'ligne', '행', 'riga', 'baris', 'linha'];
  const CSV_CALC_NAMES = ['calculation', '計算', 'rechnung', 'cálculo', 'calcul', '계산', 'calcolo', 'perhitungan'];
  function importDecode(bytes) {
    const has = (...b) => b.every((x, i) => bytes[i] === x);
    let text;
    try {
      if (has(0xEF, 0xBB, 0xBF)) text = new TextDecoder('utf-8').decode(bytes.subarray(3));
      else if (has(0xFF, 0xFE)) text = new TextDecoder('utf-16le').decode(bytes.subarray(2));
      else if (has(0xFE, 0xFF)) text = new TextDecoder('utf-16be').decode(bytes.subarray(2));
      else {
        try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch (e) { text = new TextDecoder('shift_jis').decode(bytes); }
      }
    } catch (e) { return { error: 'read' }; }
    // not text: a zero byte, or many characters that are not in the encoding
    const bad = (text.match(/�/g) || []).length;
    if (text.indexOf('\u0000') >= 0 || bad > 8 + text.length / 100) return { error: 'binary' };
    return { text };
  }
  // the rows of a CSV (quoted cells with "" inside them and line breaks; the separator , ; or tab, as most in its first line, or the one given: '' none)
  /** @param {string} text @param {string | null} [by] */
  function importCsvRows(text, by) {
    const first = text.slice(0, text.indexOf('\n') < 0 ? text.length : text.indexOf('\n')).replace(/"[^"]*"/g, '');
    const count = (c) => first.split(c).length - 1;
    const sep = typeof by === 'string' ? by : [',', ';', '\t'].reduce((a, c) => (count(c) > count(a) ? c : a), ',');
    const rows = [];
    let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c;
      } else if (c === '"' && cell === '') q = true;
      else if (c === sep) { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  // ((2.1.0, fix/notes-csv-table, B-10 R3-09) a table saved by QCalc (tableRows): "#" over its first column, its rows numbered 1, 2, 3 …
  // in it, its last two rows the total and the average (in any of the 10 languages), and every row as many cells as the first
  const NOTE_TOTALS = ['total', '合計', 'summe', 'totale', '합계'], NOTE_AVGS = ['average', '平均', 'mittelwert', 'media', 'moyenne', 'rata-rata', '평균', 'média'];
  function noteOwnTable(rows) {
    if (!rows || rows.length < 3 || String(rows[0][0]).trim() !== '#') return false;
    const w = rows[0].length, lab = (r) => String(r[0]).trim().toLowerCase();
    if (NOTE_TOTALS.indexOf(lab(rows[rows.length - 2])) < 0 || NOTE_AVGS.indexOf(lab(rows[rows.length - 1])) < 0) return false;
    for (let i = 1; i < rows.length - 2; i++) if (String(rows[i][0]).trim() !== String(i)) return false;
    return rows.every((r) => r.length === w);
  }
  // the lines of what was read: { lines, csv: 'qcalc' | 'first' | '' } or { error, n }
  function importParse(text, name, mime) {
    text = String(text).replace(/^﻿/, '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
    const csv = /\.(csv|tsv)$/i.test(name || '') || /csv|tab-separated/i.test(mime || '');
    let lines, kind = '', rows = null;
    if (csv) {
      rows = importCsvRows(text);
      const h = rows[0] || [];
      if (h.length >= 2 && CSV_LINE_NAMES.indexOf(String(h[0]).trim().toLowerCase()) >= 0 && CSV_CALC_NAMES.indexOf(String(h[1]).trim().toLowerCase()) >= 0) {
        kind = 'qcalc';
        lines = rows.slice(1).map((r) => String(r[1] === undefined ? '' : r[1]));
      } else {
        kind = 'first';
        lines = rows.map((r) => String(r[0] === undefined ? '' : r[0]));
        while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
      }
      lines = lines.map((l) => l.replace(/\n/g, ' ').replace(/\t/g, ' '));
    } else {
      lines = text.split('\n');
      if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
      // a line of the notes copied, shared or saved as text: "calculation  →  = result" gives back the calculation
      lines = lines.map((l) => l.replace(/\t/g, ' ').replace(/ {2}→ {2}[=≈] .*$/, '').replace(/\s+$/, ''));
    }
    if (!lines.length || lines.every((l) => !l.trim())) return { error: 'empty' };
    if (lines.some((l) => l.length > MAX_INPUT)) return { error: 'long' };
    // (1.16.0: the rows of a CSV, for "As a table"; the empty rows at the end left out)
    // ((2.1.0, fix/notes-csv-table, B-10 R3-03) not cut to 301 rows, and more than 300 lines are refused only for the lines: a table is
    // counted by its rows of data when it is read as one (a table saved by QCalc has 3 rows more: the names, the total, the average; one
    // of 298 to 300 rows was refused until then, and a longer one cut)
    if (rows) while (rows.length && rows[rows.length - 1].every((c) => !String(c).trim())) rows.pop();
    const table = kind === 'first' && rows && rows.length >= 2 && rows[0].length >= 2;
    if (lines.length > NOTE_MAX) { if (!table) return { error: 'lines', n: lines.length }; return { lines, csv: kind, rows, linesOver: lines.length }; }
    return { lines, csv: kind, rows };
  }
  function importFailText(e, n) {
    return e === 'histbig' ? tr('t.the-file-is-too-large-16-mb.534176', 'The file is too large (16 MB at most)', 'ファイルが大きすぎます（16 MB まで）')
      : e === 'big' || e === 'too-big' ? tr('t.this-file-is-too-large-to.92ead1', 'This file is too large to read (up to 1 MB)', 'ファイルが大きすぎるので読み込みませんでした（1 MB まで）')
      : e === 'lines' ? trf('t.a-memo-holds-up-to-lines.6e22f8', 'A memo holds up to {0} lines: this has {1}', '1 つのメモは {0} 行までです。読み込もうとしたものは {1} 行あります', NOTE_MAX, n)
      : e === 'long' ? tr('t.a-line-is-too-long-to-read.726b45', 'A line is too long to read', '長すぎる行があるので読み込みませんでした')
      : e === 'empty' ? tr('t.there-is-nothing-to-read-in.b6ec75', 'There are no rows in it to import', '読み込む行がありません')
      : e === 'binary' ? tr('t.this-is-not-a-text-file.583d87', 'This is not a text file: QCalc reads .txt and .csv files', 'テキストのファイルではありません。読み込めるのは .txt と .csv のファイルです')
      : e === 'histformat' ? tr('t.this-is-not-a-history-file.27e9c2', 'This is not a history file of QCalc: it has no columns Expression and Result', 'QCalc の履歴のファイルではありません（「式」と「結果」の列がありません）')
      : /^histtwice /.test(e) ? trf('t.the-number-is-on-two-lines.be2b94', 'The number #{0} is on two lines of this file. Each line of a history has a number of its own: nothing was read', '番号 #{0} が、このファイルの 2 つの行にあります。履歴の番号は 1 行に 1 つなので、読み込みませんでした', e.slice(10))
      : /^histline /.test(e) ? trf('t.line-of-this-file-was.a12c79', 'Line {0} of this file was changed and cannot be read: nothing was read', 'このファイルの {0} 行目は、内容が書き換えられているため読めません。何も読み込みませんでした', e.slice(9))
      : tr('t.could-not-read-the-file.2e3fef', 'Could not read the file', 'ファイルを読み込めませんでした');
  }
  // a sheet with only its message and OK (why a file was not read)
  // (long: (2.1.0) the whole text, not cut after 4 lines (.stitle-long))
  function messageSheet(text, long) {
    if (sheetResolve) closeSheet(null);
    return new Promise((resolve) => {
      const sh = $('#sheet');
      sh.textContent = '';
      sh.append(el('div', { class: 'stitle' + (long ? ' stitle-long' : ''), text, role: 'alert' }), el('button', { class: 'accent', text: tr('t.ok.9ce3bd', 'OK', 'OK'), onclick: () => closeSheet('ok') }));
      sheetResolve = resolve;
      $('#scrim').classList.add('show', 'over-panels');
      sh.classList.add('open');
      sh.inert = false;
    });
  }
  // (1.16.0) a file picked for the statistics ("Read a CSV file"): its text goes there, not to the calculation notes
  let statImport = null;
  // the event "import" (from the phone, or from the browser's file picker in the same form)
  async function importArrived(ev) {
    // ((1.17.1, the review of 11-29 18:44, M1) a picker closed without a file ends a history import too: until then the flag stayed,
    // and the next file opened in the calculation notes went into the history instead)
    if (!ev || ev.cancelled) { statImport = null; clearHistImport(); return; }
    const share = ev.from === 'share';
    const forStats = !share && statImport;
    statImport = null;
    // (shared from another app: the notes come to the top, as the widget opens its place)
    if (share) {
      if (!varPopEl.hidden) closeVarPop();
      if ($('#sheet').classList.contains('open')) closeSheet(null);
      closeHistSelect(); QC.wide.close();
      if ($('#drawer').classList.contains('open')) closeDrawer();
      for (let i = 0; i < 20 && panelStack.length; i++) closePanel();
    }
    const fail = (e, n) => { if (share) openNotesTool(); messageSheet(importFailText(e, n)); };
    // ((1.17.1, item 13) a history file: also when the page was loaded again while the file picker was open (the activity made again)
    const forHist = !share && !forStats && (histImport || clock.now() - Number(store.get('qalc.histimport', 0)) < 600000);
    clearHistImport();
    if (forHist) {
      if (ev.error) { fail(/^(?:too-)?big$/.test(ev.error) ? 'histbig' : ev.error); return; }
      let t = typeof ev.text === 'string' ? ev.text : null;
      if (t === null) {
        let bytes = ev.bytes;
        if (!bytes && typeof ev.b64 === 'string') { try { const s0 = atob(ev.b64); bytes = new Uint8Array(s0.length); for (let i = 0; i < s0.length; i++) bytes[i] = s0.charCodeAt(i); } catch (e) { fail('read'); return; } }
        if (!bytes) return;
        if (bytes.length > HIST_MAX_BYTES) { fail('histbig'); return; }
        const d = importDecode(bytes);
        if (d.error) { fail(d.error); return; }
        t = d.text;
      }
      if (t.length > HIST_MAX_BYTES) { fail('histbig'); return; }
      await readHistoryFile(t);
      return;
    }
    if (forStats) {
      let t = typeof ev.text === 'string' ? ev.text : null;
      if (ev.error) { fail(ev.error); return; }
      if (t === null) {
        let bytes = ev.bytes;
        if (!bytes && typeof ev.b64 === 'string') { try { const s0 = atob(ev.b64); bytes = new Uint8Array(s0.length); for (let i = 0; i < s0.length; i++) bytes[i] = s0.charCodeAt(i); } catch (e) { fail('read'); return; } }
        if (!bytes) return;
        if (bytes.length > IMPORT_MAX_BYTES) { fail('big'); return; }
        const d = importDecode(bytes);
        if (d.error) { fail(d.error); return; }
        t = d.text;
      }
      if (t.length > IMPORT_MAX_BYTES) { fail('big'); return; }
      forStats(t, ev.name ? String(ev.name).slice(0, 80) : '');
      return;
    }
    if (ev.error) { fail(ev.error); return; }
    let text;
    if (typeof ev.text === 'string') {
      if (ev.text.length > IMPORT_MAX_BYTES) { fail('big'); return; }
      text = ev.text;
    } else if (typeof ev.b64 === 'string' || ev.bytes instanceof Uint8Array) {
      let bytes = ev.bytes;
      if (!bytes) { try { const s = atob(ev.b64); bytes = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i); } catch (e) { fail('read'); return; } }
      if (bytes.length > IMPORT_MAX_BYTES) { fail('big'); return; }
      const d = importDecode(bytes);
      if (d.error) { fail(d.error); return; }
      text = d.text;
    } else return;
    const got = importParse(text, ev.name || '', ev.mime || '');
    if (got.error) { fail(got.error, got.n); return; }
    if (got.csv === 'first' && !await linesOfCsv(got, text)) return;
    // the name of the memo: the file's name without its extension, or the subject of what was shared
    const base = String(ev.name || '').replace(/\.[^./]{1,5}$/, '').trim().slice(0, 60);
    got.title = base || String(ev.subject || '').trim().slice(0, 60);
    got.name = ev.name ? String(ev.name).slice(0, 80) : '';
    const p = openNotesTool();
    if (p.importLines) await p.importLines(got);
  }
  // "Open a file" in the notes: Android's file picker (the phone reads the file: the event "import"), or the browser's
  let importPicker = null;
  function openImportFile() {
    if (window.QalcNative && QalcNative.openTextFile) { QalcNative.openTextFile(); return; }
    if (!importPicker) {
      importPicker = el('input', { type: 'file', accept: '.txt,.csv,.tsv,text/plain,text/csv', hidden: '', 'aria-hidden': 'true' });
      importPicker.addEventListener('change', async () => {
        const f = importPicker.files && importPicker.files[0];
        importPicker.value = '';
        if (!f) return;
        if (f.size > HIST_MAX_BYTES) { importArrived({ event: 'import', from: 'file', error: 'too-big', name: f.name }); return; }
        let bytes;
        try { bytes = new Uint8Array(await f.arrayBuffer()); } catch (e) { importArrived({ event: 'import', from: 'file', error: 'read' }); return; }
        importArrived({ event: 'import', from: 'file', name: f.name, mime: f.type, bytes });
      });
      document.body.append(importPicker);
    }
    importPicker.click();
  }
  // (1.16.0, feature/notes-table, the owner's request of 11-24) "#3" in a line is the result of line 3, a line above it;
  // the numbers of the lines are shown beside them. When a line is inserted, deleted or moved, the numbers written in
  // the lines follow (noteRenumber: map(n) gives the new number of line n, or 0 when it is gone: "#?", which says so).
  // A line that starts with "#" and a digit is a reference, not a note (a note: "#" and anything else, or "//").
  // ((2.1.0, fix/notes-csv-table, B-10 R3-11) a line that is a note (# …, // …) is left as it is: its "#123" is not a line of the memo (a line
  // put in at the top made "# receipt #123" "# receipt #124" until then)
  const NOTE_COMMENT = /^\s*(#(?![\d?])|\/\/)/;
  const noteRenumber = (lines, map) => lines.map((l) => (NOTE_COMMENT.test(String(l)) ? String(l) : replaceRefs(l, (all, k) => { if (k === '?') return all; const n = map(Number(k)); return n ? '#' + n : '#?'; })));
  // A memo as a table (QCalc Pro, 'notes_table'): columns with names, the cells typed (numbers with units or currencies,
  // or words, as the name of an item), and columns worked out by a formula of the others ("Qty × Price"); under them the
  // total and the average of each column of values. The table is kept with its memo ({ kind: 'table', table: { cols:
  // [{ n, f }], rows: [[…]] } }); its lines stay as they were.
  const NOTE_COLS = 12;
  const NOTE_TABLE_EX = () => ({ cols: [{ n: tr('t.item.ecdda5', 'Item', '品目'), f: '' }, { n: tr('t.qty.1e5ff9', 'Qty', '数量'), f: '' }, { n: tr('t.price.3e8248', 'Price', '単価'), f: '' }, { n: tr('t.amount.43dc85', 'Amount', '金額'), f: tr('t.qty-price.013a3a', 'Qty × Price', '数量 × 単価') }],
    rows: [[tr('t.apples.76c243', 'apples', 'りんご'), '3', decSign(MONEY().dec ? '1.2 ' : '120 ') + MONEY().cur, ''], [tr('t.bread.6ff291', 'bread', 'パン'), '2', decSign(MONEY().dec ? '2.5 ' : '250 ') + MONEY().cur, ''], [tr('t.milk.cf5dbf', 'milk', '牛乳'), '1', decSign(MONEY().dec ? '1.8 ' : '180 ') + MONEY().cur, '']] });
  // a cell without a digit is a word (the name of an item), not a value: left out of the totals. ((2.2.1, PW-a) decided in the core, the same for
  // what is kept: a comment, a date and a version (22.12.2026) are words too; until then a total took 22.12.2026 as 22.122026)
  const noteWord = (s) => QalcCore.persist.cellWord(String(s));
  // the names of the columns that a formula uses (as whole words)
  function noteUses(f, cols, j) {
    const isCh = QalcCore.names.isNoteChar;
    return cols.map((c, k) => k).filter((k) => {
      const n = cols[k].n;
      if (k === j || !n) return false;
      for (let i = f.indexOf(n); i >= 0; i = f.indexOf(n, i + 1)) if (!isCh(f[i - 1]) && !isCh(f[i + n.length])) return true;
      return false;
    });
  }
  // ((2.2.1, stage 3, K4) the values of the cells of the tables of the notes, kept for the definitions and the settings they were worked out
  // with: until then a table kept a cell with k worked out before k := 5, or sin(30) in radians after the angle was changed to degrees, while
  // the notes stayed open (one cache of the page: the tables are built again when the notes are)
  const NOTES_FRESH = Object.freeze({ defs: true, settings: Object.freeze(['angle', 'precision', 'approx', 'complex', 'units', 'fraction', 'numfmt']) });
  const notesCalc = Bridge.fresh.derivedCache('notesTable', NOTES_FRESH);
  function openNotesTool() {
    const p = panel('notes', tr('t.calculation-notes.3f9344', 'Calculation notes', '計算メモ'), (p) => {
      const saved = store.kept('qalc.notes', null) || {};
      // ((2.1.0, fix/notes-memo-limit) every memo saved (until then the first 50: a 51st was lost at the next save)
      const N = { memos: Array.isArray(saved.memos) && saved.memos.length ? saved.memos.slice() : [{ id: 1, title: tr('t.memo-1.ba745a', 'Memo 1', 'メモ 1'), lines: NOTE_EX()[0][1].map(decSign) }], cur: saved.cur || 1, gen: QalcCore.async.latest('notes'), cache: [], read: new Map(), focus: null }; // cache-ok: the results of the lines of the memo shown (N.forget, N.stamp below)
      // ((2.2.1, stage 3, K4) the results of the lines (N.cache) are kept for the lines above the one worked out, for one version of the
      // definitions and the settings (N.stamp, NOTES_FRESH): until then the lines above kept results of before a definition or a change of
      // the angle, and the notes opened again showed them (p.fresh below)
      N.forget = () => { N.cache = []; }; // cache-ok: (as N.cache)
      N.stamp = '';
      if (!N.memos.some((m) => m.id === N.cur)) N.cur = N.memos[0].id;
      const memo = () => N.memos.find((m) => m.id === N.cur) || N.memos[0];
      const isTable = () => memo().kind === 'table' && memo().table && Array.isArray(memo().table.cols);
      const save = () => store.persist('qalc.notes', { memos: N.memos, cur: N.cur });
      const chips = el('div', { class: 'rev-ex tool-chips' }, el('span', { class: 'area-lbl', text: tr('t.examples.2b8a0d', 'Examples: ', '例：') }),
        ...NOTE_EX().map(([label, lines]) => tapButton({ class: 'area-chip', text: label }, () => { memo().kind = ''; memo().lines = lines.map(decSign); N.forget(); save(); build(); run(0); }))); // (BG17: 3,6 m with a decimal comma)
      const pick = el('select', { 'aria-label': tr('t.memo.1fd79b', 'Memo', 'メモ') });
      const fillPick = () => { pick.textContent = ''; for (const m of N.memos) pick.append(el('option', { value: String(m.id), text: m.title })); pick.value = String(N.cur); };
      pick.addEventListener('change', () => { N.cur = Number(pick.value); N.forget(); save(); build(); run(0); });
      const addBtn = tapButton({ class: 'btn', text: tr('t.new-memo.617a34', '+ New memo', '＋ 新しいメモ') + (PRO_GATES.notes === 'pro' && !hasPro() && N.memos.length >= 1 ? '  ⭐ Pro' : ''), 'aria-label': tr('t.new-memo.18fa5b', 'New memo', '新しいメモ') }, () => {
        // ((2.1.0, fix/notes-memo-limit) 50 memos at most, as a memo read from a file or pasted (until then a 51st could be made here,
        // and it was lost when the notes were opened again: the first 50 were opened, then saved)
        if (N.memos.length >= 50) { messageSheet(tr('t.there-can-be-up-to-50-memos.98398f', 'There can be up to 50 memos', 'メモは 50 個までです')); return; }
        if (N.memos.length >= 1 && !proGate('notes')) return;
        const id = Math.max(...N.memos.map((m) => m.id)) + 1;
        N.memos.push({ id, title: trf('t.memo.711a21', 'Memo {0}', 'メモ {0}', N.memos.length + 1), lines: [''] }); N.cur = id; N.forget(); save(); fillPick(); build(); run(0);
        const f = list.querySelector('input'); if (f) f.focus();
      });
      // (1.16.0) lines or a table: a switch above the memo
      const tlock = () => (PRO_GATES.notes_table === 'pro' && !hasPro() ? '  ⭐ Pro' : '');
      const modeBtns = [['lines', tr('t.lines.c6fd38', 'Lines', '行')], ['table', tr('t.table.0424f6', 'Table', '表')]].map(([k, label]) => tapButton({ 'data-mode': k, text: label + (k === 'table' ? tlock() : ''), 'aria-pressed': 'false' }, () => setMode(k)));
      const modeSeg = el('div', { class: 'seg mini note-mode', role: 'group', 'aria-label': tr('t.lines-or-table.6e6a49', 'Lines or table', '行か表か') }, ...modeBtns);
      const setMode = (k) => {
        if (k === 'table' && !isTable()) {
          if (!proGate('notes_table')) return;
          const m = memo();
          if (!m.table || !Array.isArray(m.table.cols)) m.table = NOTE_TABLE_EX();
          m.kind = 'table';
        } else if (k === 'lines') memo().kind = '';
        save(); build(); run(0);
      };
      const list = el('div', { class: 'note-lines', role: 'list' });
      const tbox = el('div', { class: 'note-table' });
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      // the lines of the memo changed in place, the numbers in them following (map), and the results again from line `from`
      const relines = (L, map, from) => { memo().lines = map ? noteRenumber(L, map) : L; N.cache.length = Math.min(N.cache.length, from); save(); build(); run(from); };
      // ((2.2.1, fix/memo-undo-221, NT-1) "Undo" puts the lines back only into the memo they are from, as long as it is as it was left (as after a
      // paste); until then a line moved, then another memo chosen: Undo put the lines of the first over those of the second)
      const linesUndo = (back, from) => { const m = memo(); return { before: back, now: () => (memo() === m ? m.lines : null), put: (L) => relines(L, null, from), changed: tr('t.the-lines-were-changed.e09fdc', 'The lines were changed meanwhile: nothing was undone', 'その後に行が変わったため、元に戻しませんでした') }; };
      const insertLine = (at) => { const L = memo().lines.slice(); if (L.length >= NOTE_MAX) return; const L2 = noteRenumber(L, (k) => (k >= at + 1 ? k + 1 : k)); L2.splice(at, 0, ''); relines(L2, null, at); };
      const deleteLine = (d) => { const L = noteRenumber(memo().lines, (k) => (k === d + 1 ? 0 : k > d + 1 ? k - 1 : k)); L.splice(d, 1); relines(L, null, d); };
      const moveLine = (i, to) => {
        const before = memo().lines.slice(), from = Math.min(i, to);
        const L = noteRenumber(memo().lines, (k) => (k === i + 1 ? to + 1 : k === to + 1 ? i + 1 : k)); const t = L[i]; L[i] = L[to]; L[to] = t; relines(L, null, from);
        // (1.16.0, the owner's note of 11-24, L3) a line moved above a line it uses (its #4 now below it) cannot be worked out:
        // said, with Undo (only the two lines swapped change their order)
        for (const j of [from, Math.max(i, to)]) {
          const n = lineRefs(L[j]).find((k) => typeof k === 'number' && k >= j + 1);
          if (n) { toast.undo(trf('t.line-uses-so-it-cannot-be.98342e', 'Line {1} uses #{0}, so it cannot be worked out above #{0}', '{1} 行目は #{0} を使っているので、#{0} より上では計算できません', n, j + 1), 7000, linesUndo(before, from)); break; }
        }
      };
      // the number of a line: what can be done with the line (a reference to it in the line being edited, insert, move, delete)
      const lineSheet = async (i) => { // await-ok(1): what the user chose in the sheet
        const L = memo().lines, f = N.focus, acts = [];
        if (f !== null && f > i && f < L.length) acts.push(['ref', trf('t.write-in-line.b87763', 'Write #{0} in line {1}', '{1} 行目に #{0} を書く', i + 1, f + 1), 'accent']);
        acts.push(['above', tr('t.insert-a-line-above.776fb4', 'Insert a line above', '上に行を入れる')], ['below', tr('t.insert-a-line-below.74fc99', 'Insert a line below', '下に行を入れる')]);
        if (i > 0) acts.push(['up', tr('t.move-up.b4f57c', 'Move up', '上へ移す')]);
        if (i < L.length - 1) acts.push(['down', tr('t.move-down.260ff8', 'Move down', '下へ移す')]);
        if (L.length > 1) acts.push(['del', tr('t.delete-this-line.31b65c', 'Delete this line', 'この行を消す'), 'danger']);
        const k = await sheet(trf('t.line.fd08bf', 'Line {0}', '{0} 行目', i + 1) + (L[i] ? '：' + clip(String(L[i]), 40) : ''), acts);
        if (k === 'ref') {
          const inp = list.querySelectorAll('input')[f];
          if (!inp) return;
          const s = inp.value, at = typeof N.caret === 'number' && N.caret <= s.length ? N.caret : s.length, add = (at && !/\s$/.test(s.slice(0, at)) ? ' ' : '') + '#' + (i + 1);
          inp.value = s.slice(0, at) + add + s.slice(at); memo().lines[f] = inp.value; save(); run(f);
          inp.focus(); inp.setSelectionRange(at + add.length, at + add.length);
        } else if (k === 'above') insertLine(i);
        else if (k === 'below') insertLine(i + 1);
        else if (k === 'up') moveLine(i, i - 1);
        else if (k === 'down') moveLine(i, i + 1);
        else if (k === 'del') deleteLine(i);
      };
      const lineNotes = (res, c) => { for (const t of c.notes || []) res.append(el('span', { class: 'note-cas note-warn', text: '⚠ ' + t })); };
      // one line: its number, the field and its result
      const lineRow = (i) => {
        const inp = el('input', { 'data-bk': 'note', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-words': '', 'data-fk-next': 'enter', autocomplete: 'off', spellcheck: 'false', value: memo().lines[i] || '', placeholder: i === 0 ? tr('t.e-g-rent-85000-jpy.9d1b4b', 'e.g. rent = 85000 JPY', '例：家賃 = 85000 JPY') : '', 'aria-label': trf('t.line.fd08bf', 'Line {0}', '{0} 行目', i + 1), enterkeyhint: 'next' });
        const no = tapButton({ class: 'note-no', text: String(i + 1), 'aria-label': trf('t.line-insert-move-delete-or.b85f81', 'Line {0}: insert, move, delete, or use it as #{0}', '{0} 行目：行の挿入・移動・削除、#{0} として使う', i + 1) }, () => lineSheet(i));
        const res = tapButton({ class: 'note-res', 'aria-label': trf('t.result-of-line.24a231', 'Result of line {0}', '{0} 行目の結果', i + 1) }, () => { const c = N.cache[i]; if (c && c.ok && !(i >= Number(list.dataset.old))) resultSheet({ title: memo().lines[i], expr: c.expr, shown: c.shown, value: { ask: c.expr } }); }); // num-ok: index
        inp.addEventListener('input', () => { memo().lines[i] = inp.value; save(); runSoon(i); });
        const keep = () => { N.focus = i; N.caret = inp.selectionStart; };
        inp.addEventListener('focus', keep); inp.addEventListener('keyup', keep); inp.addEventListener('click', keep); inp.addEventListener('blur', keep);
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); if (memo().lines.length >= NOTE_MAX) return; const at = inp.selectionStart === 0 && inp.value ? i : i + 1; insertLine(at); const f = list.querySelectorAll('input')[at === i ? i + 1 : at]; if (f) f.focus(); }
          else if (e.key === 'Backspace' && !inp.value && memo().lines.length > 1) { e.preventDefault(); deleteLine(i); const f = list.querySelectorAll('input')[Math.max(0, i - 1)]; if (f) f.focus(); }
        });
        inp.addEventListener('paste', async (e) => { // await-ok(1): the lines the user pasted, after the sheet
          const t = (e.clipboardData || window.clipboardData).getData('text');
          if (!/\n/.test(t.trim())) return;
          e.preventDefault();
          let rows = t.replace(/\r/g, '').split('\n');
          // ((2.3.1, S-09) lines of numbers alone: through the door of the tables (1,5 where the page has a decimal point was a vector [1 5])
          if (rows.some((l) => l.trim()) && rows.every((l) => /^[\s\d.,+−-]*$/.test(l))) {
            const T = await tableIn.lines(rows, false, (l) => [l], ['']);
            if (!T || !inp.isConnected) return;
            rows = T.rows.map((r) => r[0]);
            if (T.said) toast(T.said, 3500);
          }
          const L0 = memo().lines;
          const before = inp.value.slice(0, inp.selectionStart), after = inp.value.slice(inp.selectionEnd);
          // the lines of the memo with these lines in place of this one (the text before and after the caret stays with them), or { over: the
          // lines it would have } when that is more than a memo keeps. ((2.1.0, fix/notes-paste, B-10 R3-02) until then the lines past 300 were
          // cut, the last of them with the text after the caret: "1234" in line 300 with the caret after 12, "5", "6" pasted, was "125" alone)
          const with_ = (add0, apart) => {
            const add = add0.slice();
            if (apart) { if (before.trim()) add.unshift(before); if (after.trim()) add.push(after); }
            else { add[0] = before + add[0]; add[add.length - 1] += after; }
            if (L0.length - 1 + add.length > NOTE_MAX) return { over: L0.length - 1 + add.length };
            // (the lines below move down: their numbers in the lines follow; the lines pasted keep theirs)
            const L = noteRenumber(L0, (k) => (k > i + 1 ? k + add.length - 1 : k));
            L.splice(i, 1, ...add);
            return L;
          };
          const plain = with_(rows, false);
          // (too many lines: nothing pasted, the memo as it was, and why)
          if (plain.over) { toast(trf('t.not-pasted-a-memo-keeps.59d9da', 'Not pasted: a memo keeps {0} lines at most (it would have {1})', '貼り付けませんでした：メモは {0} 行までです（{1} 行になります）', NOTE_MAX, plain.over), 6000); return; }
          // ((1.18.3) names and amounts (a payslip, a receipt): "name = amount" lines, with Undo: notePasteRead)
          const read = notePasteRead(rows);
          if (!read) { relines(plain, null, i); return; }
          const made = with_(read.lines, true);
          // ((2.1.0, B-10 R3-02) read so, they would be too many (the lines of the sums of a payslip): pasted as they are)
          if (made.over) { relines(plain, null, i); return; }
          relines(made, null, i);
          const said = [trf('t.read-as-names-and-amounts.a60ce9', 'Read as names and amounts ({0} lines)', '名前と金額の行として読みました（{0} 行）', read.items)];
          if (read.paired) said.push(trf('t.names-and-amounts-in-columns.6e38d7', 'Names and amounts in columns were paired in order ({0})', '名前の列と金額の列を、上から順に組にしました（{0} 組）', read.paired));
          if (read.slip) said.push(tr('t.as-a-payslip-lines-with-the.ed532a', 'As a payslip: lines with the sums of the payments and the deductions were added', '給与明細として、支給と控除の合計の行を足しました'));
          if (read.mismatch) said.push(tr('t.the-net-amount-does-not.d4d54c', 'The net amount does not match (the line with ⚠)', '差引支給額が合いません（⚠ の行）'));
          toast.undo(said.join(tr('t.x.94c67d', '. ', '。')), 10000, linesUndo(plain, i)); // (only while the lines are still as they were made)
        });
        // (the result already known, when the lines are laid out again)
        const c = N.cache[i];
        if (c && c.done && c.text === inp.value) { res.textContent = c.ok ? (c.total ? tr('t.total.00dda8', 'Total ', '合計 ') : '') + c.shown : c.err || ''; res.classList.toggle('bad', !c.ok && !!c.err); if (c.ok) lineNotes(res, c); }
        return QC.noteRow(el('div', { class: 'note-line', role: 'listitem' }, no, inp, res), inp); // (T-4: qc-noteline.js)
      };
      const build = () => {
        const tb = isTable();
        modeBtns.forEach((b) => { const on = b.dataset.mode === (tb ? 'table' : 'lines'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
        list.hidden = tb; tbox.hidden = !tb; chips.hidden = tb;
        list.textContent = ''; tbox.textContent = '';
        if (tb) buildTable(); else { memo().lines.forEach((l, i) => list.append(lineRow(i))); QC.noteLines(list); }
      };
      // ((2.3.1, D-227) a line is read once, with the names it is read with, until the definitions or the settings change (N.stamp); and the next line while the engine works on the one before it
      const readBody = (/** @type {string} */ body, /** @type {string[]} */ names) => {
        const k = body + '\n' + names.join(' ');
        let r = N.read.get(k);
        if (r) Bridge.known(r.t, r.w); else { const t = normalizeExpr.typed(body, false, names); N.read.set(k, r = { t, w: Bridge.known(t) || null }); if (N.read.size > 700) N.read.delete(N.read.keys().next().value); }
        return r.t;
      };
      const readNext = (/** @type {string} */ text, /** @type {string[]} */ names) => {
        if (!text.trim() || NOTE_COMMENT.test(text) || NOTE_TOTAL.test(text)) return;
        const m = QalcCore.names.noteLine(text), body = m && !/^(ans)$/i.test(m.name) ? m.body : text;
        readBody(body, names);
      };
      // (typed: the letter is seen first, then the results are worked out; those from the line on are old at once. 2.3.1, D-227)
      let soon = -1;
      const runSoon = (/** @type {number} */ i) => {
        list.dataset.old = String(Math.min(i, Number(list.dataset.old || i))); // num-ok: index
        if (soon < 0) setTimeout(() => { const from = soon; soon = -1; run(from); }, 0);
        soon = soon < 0 ? i : Math.min(soon, i);
      };
      // the results from line `from` on (the lines above keep theirs)
      const run = async (from) => {
        if (soon >= 0) from = Math.min(from, soon);
        const stamp = Bridge.fresh.freshKey(NOTES_FRESH);
        if (N.stamp !== stamp) { N.forget(); N.read.clear(); N.stamp = stamp; from = 0; }
        if (isTable()) { runTable(); return; }
        const seq = N.gen.next(), L = memo().lines, rows = list.querySelectorAll('.note-line');
        // (what the lines above give: their names, the value of the line above, the start of the sum)
        // ((2.1.0, fix/notes-d035, B-10 R3-12, D-035) and the lines in error a line may rely on: prevErr, the line above when it is in error
        // (for ans); errNames, the names whose line is in error; sumErr, the first line in error since the last total (for a total). Such a
        // line gives no answer but "Fix the error on line n above" (n: the line where the error began). Until then the error was passed
        // over: 5, #9 (an error), ans + 1 was 6; 100, #?, 合計 was 100; 価格 = 123, 価格 = #?, 価格 × 2 was 246. Blank lines and notes are
        // passed over as before)
        const names = {}, errNames = {};
        let prev = null, sumFrom = 0, prevErr = 0, sumErr = 0;
        for (let i = 0; i < from; i++) {
          const c = N.cache[i];
          // (a line not finished, or changed meanwhile, is calculated again from there)
          if (!c || !c.done || c.text !== String(L[i] || '')) { from = i; break; }
          if (c.name) names[c.name] = c.pct || c.expr;
          if (c.ok) { prev = c.pct || c.expr; prevErr = 0; } else if (c.err) prevErr = c.root || i + 1;
          if (c.aname) { if (c.ok) delete errNames[c.aname]; else if (c.err) errNames[c.aname] = c.root || i + 1; }
          if (c.total) { sumFrom = i + 1; sumErr = 0; } else if (c.err && !sumErr) sumErr = c.root || i + 1;
        }
        // (a line in error: what relies on it later says so; root: the line where the error began)
        const failed = (i, c, name, root) => {
          c.root = root;
          prevErr = root;
          if (name) { c.aname = name; errNames[name] = root; }
          if (!c.total && !sumErr) sumErr = root;
        };
        const DEP = /\u0000(\d+)\u0000/;
        const depErr = (n) => trf('t.fix-the-error-on-line-above.630aaa', 'Fix the error on line {0} above', '上の {0} 行目のエラーを直してください', n);
        // ((2.3.1, T-09) the results from there on are those of before until their turn comes: they do nothing (a line below one that was changed was
        // tapped, and its sheet had the number of before)
        list.dataset.old = String(from);
        for (let i = from; i < L.length; i++) {
          if (!N.gen.current(seq)) return;
          if (soon < 0) list.dataset.old = String(i);
          const text = String(L[i] || ''), res = rows[i] && rows[i].querySelector('.note-res'), c = { text }, was = N.cache[i];
          N.cache[i] = c;
          if (!text.trim() || NOTE_COMMENT.test(text)) { c.done = true; if (res) { res.textContent = ''; res.classList.remove('bad'); } continue; }
          let body = text, name = null, read = '';
          if (NOTE_TOTAL.test(text)) {
            const parts = [];
            for (let k = sumFrom; k < i; k++) if (N.cache[k] && N.cache[k].ok && !N.cache[k].total) parts.push(N.cache[k].pct || N.cache[k].expr);
            body = parts.length ? noteSum(parts).join(' + ') : '0'; c.total = true; sumFrom = i + 1;
            // ((R3-12) a line above it in error: no total)
            if (sumErr) {
              const root = sumErr;
              sumErr = 0;
              c.done = true; c.ok = false; c.err = depErr(root);
              failed(i, c, null, root);
              if (res) { res.textContent = c.err; res.classList.add('bad'); }
              continue;
            }
          } else {
            const m = QalcCore.names.noteLine(text);
            if (m && !/^(ans)$/i.test(m.name)) { name = m.name.replace(/（/g, '(').replace(/）/g, ')'); body = m.body; } // (the brackets as they are read in the lines below)
          }
          // ((R3-12) a name whose line is in error, or ans after a line in error: a mark in place of its value, found below)
          const namesNow = Object.assign({}, names);
          for (const [k, n] of Object.entries(errNames)) namesNow[k] = '\u0000' + n + '\u0000';
          let ex = c.total ? { expr: body } : noteExpand(read = readBody(body, Object.keys(namesNow)), namesNow, prevErr ? '\u0000' + prevErr + '\u0000' : prev);
          const dep = c.total ? null : DEP.exec(ex.expr);
          if (dep) {
            c.done = true; c.ok = false; c.err = depErr(Number(dep[1]));
            failed(i, c, name, Number(dep[1]));
            if (res) { res.textContent = c.err; res.classList.add('bad'); }
            continue;
          }
          // (#n: the result of line n, a line above this one)
          let refErr = name && QalcCore.names.isWord(name) ? localMessage('"' + name + '" is a built-in name and cannot be used') : ''; // (to = 5: 3 km to m below it was 3 km × 5 × m, NG-357)
          if (!c.total) {
            // (a line above that is a percentage: 1200 + #2, NG-625)
            ex = { expr: replaceRefs(ex.expr, (all, k, at, str) => { const q = N.cache[Number(k) - 1]; return q && q.ok && q.pct && Number(k) <= i ? notePut(q.pct, str.slice(0, at), str.slice(at + all.length)) : all; }) }; // num-ok: index
            c.pct = notePercent(ex.expr);
            const rx = expandLineRefs(ex.expr, (n) => {
              if (n === '?') return { error: tr('t.the-line-it-referred-to-was.ca0898', '#?: the line it referred to was deleted', '#?：参照していた行は消されました') };
              const q = N.cache[n - 1];
              if (!(n >= 1 && n <= i)) return { error: trf('t.is-not-a-line-above-this-one.4729a8', '#{0} is not a line above this one', '#{0} はこの行より上の行ではありません', n) };
              if (!q || !q.ok) return { error: trf('t.line-has-no-result.a41693', 'Line {0} has no result', '{0} 行目に結果がありません', n) };
              return noteAmount(q.expr);
            });
            const one = /^#(\d+)$/.exec(ex.expr.trim()), whole = one && !rx.error && N.cache[Number(one[1]) - 1]; // num-ok: index
            ex = { expr: whole ? whole.expr : rx.expr }; refErr = refErr || rx.error;
          }
          if (refErr) {
            c.done = true; c.ok = false; c.err = refErr;
            failed(i, c, name, i + 1);
            if (res) { res.textContent = refErr; res.classList.add('bad'); }
            continue;
          }
          // (NT-1) in the forms of the field: 10.74 typed is 10.74, not 10 + 37/50, and 3 + 11% has two forms, 333/100 = 3.33, not three
          const asking = withGiac(ex.expr, engineOpts.shown(), 4000, () => Bridge.send('calc', { expr: ex.expr, opts: engineOpts.line(ex.expr), timeout: 4000 })); // shown-only: as below
          if (i > from && i + 1 < L.length) readNext(String(L[i + 1] || ''), Object.keys(Object.assign(name ? { ...names, [name]: '' } : { ...names }, errNames)));
          const r = engineOpts.forms(await asking, ex.expr); // shown-only: only shown (a name in the notes stands for its expression). ((2.1.0, LOW-5) and Giac
          if (!N.gen.current(seq)) return;
          // ((2.2.1, fix/failed-not-kept-221, FK-a) no answer (the engine stopped or started again) is not kept: the line is asked again, with the
          // lines below it, the next time the notes are worked out; one that took too long is asked again once (as the cells of the table)
          const k = kindOf(r), und = whyNone(r, ex.expr);
          c.slow = k.kind === 'absent' && k.why === 'late';
          c.done = (k.kind !== 'absent' || c.slow) && !(c.slow && !(was && was.slow && was.text === text));
          // ((2.1.0) an answer the engine did not work out, as after = (undoneMessage): ∫₀^∞ sin x / x dx was "= Si(x) + C" in the notes)
          if (!und) {
            c.ok = true; c.expr = ex.expr; c.shown = groupText(resultText(r)); // (1.15.0: the groups of digits as on the calculator)
            const seen = c.total ? null : QalcCore.asks.notices(Bridge.typedOf(Object.keys(namesNow).length ? normalizeExpr.typed(body) : read)); c.notes = seen ? Bridge.plainNotes(seen) : []; // ((2.3.0, NG-756) 1,234.5 + 1 was [1 235.5] with no word)
            if (name) { c.name = name; c.aname = name; names[name] = c.pct || ex.expr; delete errNames[name]; }
            prev = c.pct || ex.expr; prevErr = 0;
            if (res) { res.textContent = (c.total ? tr('t.total.00dda8', 'Total ', '合計 ') : '') + c.shown; res.classList.remove('bad'); }
            if (res) lineNotes(res, c);
            if (res && r.cas) res.append(el('span', { class: 'note-cas', text: tr('t.calculated-with-giac.cf468f', 'Calculated with Giac', 'Giac で計算') })); // ((2.1.0, LOW-5, as D-021)
          } else {
            c.ok = false;
            const err = c.slow ? tr('t.took-too-long.e9ef5d', 'took too long', '時間がかかりすぎました') : und;
            c.err = err;
            failed(i, c, name, i + 1);
            if (res) { res.textContent = err; res.classList.add('bad'); }
          }
        }
        if (soon < 0) delete list.dataset.old;
        N.cache.length = L.length;
        msg.textContent = '';
      };
      // ---- the table (1.16.0): the columns, the cells, the formula columns and the totals worked out
      const TB = { gen: QalcCore.async.latest('notesTable'), calc: notesCalc, fx: [], foot: [] };
      // (a cell shows its value without "= "; an average with 8 significant digits at most: 1040 / 3 ≈ 346.66667)
      const calcOne = async (expr, prec, more) => {
        const key = (prec || '') + '|' + (more ? JSON.stringify(more) : '') + '|' + expr;
        if (TB.calc.has(key)) return TB.calc.get(key);
        const o = engineOpts.shown(prec ? { precision: Math.min(prec, Number(S.precision) || prec) } : {}, more || {}); // num-ok: count
        const r = await withGiac(expr, o, 4000, () => Bridge.send('calc', { expr, opts: o, timeout: 4000 })); // ((2.1.0, LOW-5) and Giac
        const k = kindOf(r), late = k.kind === 'absent' && k.why === 'late', und = whyNone(r, expr); // ((2.1.0) as a line of the notes
        const v = !und ? { ok: true, expr, shown: groupText(resultText(r)).replace(/^=\s*/, '') }
          : { ok: false, err: late ? tr('t.took-too-long.e9ef5d', 'took too long', '時間がかかりすぎました') : und };
        if (TB.calc.size > 3000) TB.calc.clear(); // await-ok: the cache's own size kept down; each run of the table checks TB.gen
        // ((2.2.1, fix/failed-not-kept-221, PG-3) no answer (the engine stopped or started again) is not kept: asked again when the table is worked
        // out again; one that took too long is asked again once, then kept (each asking takes 4 s). Until then the error stayed in the cell
        if (k.kind === 'absent' && !late) return v;
        if (late && !TB.calc.has('slow|' + key)) { TB.calc.set('slow|' + key, v); return v; }
        TB.calc.set(key, v);
        return v;
      };
      // ((2.2.1, CL-1) a name no other column has: qty, then qty_2 (as the names of the lines pasted). Until then two columns could be "qty", and
      // qty × price, price renamed qty, was qty × qty without a word)
      const freeName = (n, but) => { const has = (x) => memo().table.cols.some((c) => c !== but && c.n === x); if (QalcCore.names.isWord(n)) n += '_'; let k = 2, x = n; while (has(x)) x = n + '_' + k++; return x; };
      const colName = (j) => memo().table.cols[j].n || String.fromCharCode(65 + j);
      const colSheet = async (j) => {
        const t = memo().table, c = t.cols[j], acts = [['name', tr('t.rename.d3f4cb', 'Rename', '名前を変える')], ['f', c.f ? tr('t.change-the-formula.d1fcb1', 'Change the formula', '式を変える') : tr('t.work-it-out-by-a-formula.32a1d9', 'Work it out by a formula', '式で計算する列にする')]];
        // ((1.17.0, item 7) its values to the statistics and to a graph (the number of the row and the value))
        acts.push(['stats', tr('t.see-it-in-the-statistics.66c06a', 'See it in the statistics', '統計で見る')], ['graph', tr('t.draw-it-in-a-graph-the.871b90', 'Draw it in a graph (the number of each row and its value)', 'グラフに描く（行の番号と値）')]);
        if (c.f) acts.push(['typed', tr('t.type-its-values-instead.918816', 'Type its values instead', '式をやめて値を入れる')]);
        if (t.cols.length < NOTE_COLS) acts.push(['left', tr('t.insert-a-column-to-the-left.58a41f', 'Insert a column to the left', '左に列を入れる')], ['right', tr('t.insert-a-column-to-the-right.f998bd', 'Insert a column to the right', '右に列を入れる')]);
        if (j > 0) acts.push(['mleft', tr('t.move-left.525df5', 'Move left', '左へ移す')]);
        if (j < t.cols.length - 1) acts.push(['mright', tr('t.move-right.3a43e5', 'Move right', '右へ移す')]);
        if (t.cols.length > 1) acts.push(['del', tr('t.delete-this-column.1d113f', 'Delete this column', 'この列を消す'), 'danger']);
        const k = await sheet(trf('t.column.abdcfc', 'Column “{0}”', '列「{0}」', colName(j)) + (c.f ? ' = ' + c.f : ''), acts);
        if (!k) return;
        if (k === 'stats' || k === 'graph') {
          const cells = [];
          for (let i = 0; i < t.rows.length; i++) { const e = TB.ex && TB.ex[i] && TB.ex[i][j]; if (e != null) cells.push({ i, e }); }
          const got = await numbersOf(cells, (q) => valueNumber(q.e));
          if (got.msg) { toast(got.msg, 2600); return; }
          if (k === 'graph' && got.vals.length < 2) { toast(tr('t.two-values-or-more-are.11829b', 'Two values or more are needed to draw them', 'グラフを描くには、値が 2 つ以上必要です'), 2400); return; }
          await numbersTo(k, got, (q) => q.i + 1);
          return;
        }
        if (k === 'name') {
          const v = await promptSheet(tr('t.name-of-the-column.3c03a6', 'Name of the column', '列の名前'), c.n, tr('t.e-g-qty.754938', 'e.g. Qty', '例：数量'), tr('t.save.efc007', 'Save', '保存'));
          if (v === null || !v.trim()) return;
          // (the formulas that use the old name use the new one)
          const old = c.n, nn = freeName(v.trim().slice(0, 24), c);
          for (const o of t.cols) if (o.f && old) o.f = noteExpand(o.f, { [old]: nn }, null).expr.split('(' + nn + ')').join(nn);
          c.n = nn;
        } else if (k === 'f') {
          const v = await promptSheet(trf('t.formula-of.07103e', 'Formula of “{0}”', '「{0}」の式', colName(j)), c.f, tr('t.e-g-qty-price.8103f0', 'e.g. Qty × Price', '例：数量 × 単価'), tr('t.save.efc007', 'Save', '保存'), t.cols.map((x, k) => (k === j ? '' : colName(k))).join('\t') + '\t', 'ceq');
          if (v === null) return;
          // ("Amount = Qty × Price": the name before "=" names the column)
          const m = QalcCore.names.noteLine(v);
          if (m && !QalcCore.names.isWord(m.name) && t.cols.every((o, q) => q === j || o.n !== m.name)) { c.n = m.name; c.f = m.body.trim(); } else c.f = v.trim();
        } else if (k === 'typed') c.f = '';
        else if (k === 'left' || k === 'right') {
          const at = k === 'left' ? j : j + 1;
          let n = 1; while (t.cols.some((o) => o.n === trf('t.column.9d9f12', 'Column {0}', '列{0}', n))) n++;
          t.cols.splice(at, 0, { n: trf('t.column.9d9f12', 'Column {0}', '列{0}', n), f: '' });
          t.rows.forEach((r) => r.splice(at, 0, ''));
        } else if (k === 'mleft' || k === 'mright') {
          const to = k === 'mleft' ? j - 1 : j + 1;
          [t.cols[j], t.cols[to]] = [t.cols[to], t.cols[j]];
          t.rows.forEach((r) => { [r[j], r[to]] = [r[to], r[j]]; });
        } else if (k === 'del') {
          const sure = await sheet(trf('t.delete-the-column.12db8a', 'Delete the column “{0}”?', '列「{0}」を消しますか？', colName(j)), [['del', tr('t.delete.f6fdbe', 'Delete', '消す'), 'danger']]);
          if (sure !== 'del') return;
          t.cols.splice(j, 1); t.rows.forEach((r) => r.splice(j, 1));
        }
        save(); build(); runTable();
      };
      const rowSheet = async (i) => {
        const t = memo().table, acts = [];
        if (t.rows.length < NOTE_MAX) acts.push(['above', tr('t.insert-a-row-above.1a8a2d', 'Insert a row above', '上に行を入れる')], ['below', tr('t.insert-a-row-below.9aee28', 'Insert a row below', '下に行を入れる')]);
        if (i > 0) acts.push(['up', tr('t.move-up.b4f57c', 'Move up', '上へ移す')]);
        if (i < t.rows.length - 1) acts.push(['down', tr('t.move-down.260ff8', 'Move down', '下へ移す')]);
        if (t.rows.length > 1) acts.push(['del', tr('t.delete-this-row.09465f', 'Delete this row', 'この行を消す'), 'danger']);
        const k = await sheet(trf('t.row.bdd393', 'Row {0}', '{0} 行目', i + 1), acts);
        if (!k) return;
        const blank = () => t.cols.map(() => '');
        if (k === 'above') t.rows.splice(i, 0, blank());
        else if (k === 'below') t.rows.splice(i + 1, 0, blank());
        else if (k === 'up' || k === 'down') { const to = k === 'up' ? i - 1 : i + 1; [t.rows[i], t.rows[to]] = [t.rows[to], t.rows[i]]; }
        else if (k === 'del') t.rows.splice(i, 1);
        save(); build(); runTable();
      };
      // (1.16.0, the owner's note of 11-24, P2) cells copied from a spreadsheet, pasted into one cell, went all into it ("Item
      // Amountapples 1200…"): one value for each cell, from the cell pasted into to the right and down, as in the statistics; the
      // rows and the columns that are missing added (up to NOTE_COLS columns). Into the first cell with a first row of words (no
      // digit), the table becomes the one pasted, that row the names of its columns. A formula column keeps its formula.
      const pasteCells = async (i0, j0, text) => { // await-ok(1): the cells the user pasted, after the sheet
        const t = memo().table;
        let rows = String(text).replace(/\r\n?/g, '\n').replace(/\s+$/, '').split('\n').map((l) => l.split('\t').map((x) => x.replace(/\s+/g, ' ').trim()));
        // (the groups of digits of a spreadsheet left out: "1,200" would be read as two values, [1 200])
        const T = await tableIn.lines(rows.map((r) => r.join('\t')), true, (l) => l.split('\t'), ['\t', '']);
        if (!T || memo().table !== t) return;
        rows = T.rows.map((r) => r.map((x) => (noteWord(x) ? x : ungroupPasted(x))));
        const wide = Math.max(...rows.map((r) => r.length));
        let cut = false, kept = '';
        if (i0 === 0 && j0 === 0 && rows.length >= 2 && rows[0].some((x) => x) && rows[0].every((x) => !/[0-9０-９]/.test(x))) {
          const nc = Math.min(NOTE_COLS, wide), cols = [];
          for (let j = 0; j < nc; j++) { let nm = (rows[0][j] || '').slice(0, 24) || trf('t.column.9d9f12', 'Column {0}', '列{0}', j + 1); while (cols.some((c) => c.n === nm)) nm += '′'; cols.push({ n: nm, f: '' }); }
          cut = wide > NOTE_COLS || rows.length - 1 > NOTE_MAX;
          t.cols = cols;
          t.rows = rows.slice(1, NOTE_MAX + 1).map((r) => cols.map((c, j) => r[j] || ''));
        } else {
          while (t.cols.length < Math.min(NOTE_COLS, j0 + wide)) {
            let n = 1; while (t.cols.some((o) => o.n === trf('t.column.9d9f12', 'Column {0}', '列{0}', n))) n++;
            t.cols.push({ n: trf('t.column.9d9f12', 'Column {0}', '列{0}', n), f: '' }); t.rows.forEach((r) => r.push(''));
          }
          if (j0 + wide > NOTE_COLS) cut = true;
          if (i0 + rows.length > NOTE_MAX) cut = true;
          while (t.rows.length < Math.min(NOTE_MAX, i0 + rows.length)) t.rows.push(t.cols.map(() => ''));
          rows.forEach((r, di) => r.forEach((x, dj) => {
            const i = i0 + di, j = j0 + dj;
            if (i >= t.rows.length || j >= t.cols.length) return;
            if (t.cols[j].f) { if (x) kept = kept || t.cols[j].n; return; }
            t.rows[i][j] = x;
          }));
        }
        save(); build(); runTable();
        const first = tbox.querySelectorAll('tbody tr')[i0];
        const f = first && first.querySelectorAll('td')[j0] && first.querySelectorAll('td')[j0].querySelector('input');
        if (f) f.focus();
        if (kept) toast(trf('t.is-a-formula-column-the.0ce556', '“{0}” is a formula column: the values pasted into it were left out', '「{0}」は式の列なので、貼り付けた値は入れませんでした', kept), 4000);
        else if (cut) toast(trf('t.a-table-has-up-to-columns.4dd1e6', 'A table has up to {0} columns and {1} rows: the part that did not fit was left out', '表は {0} 列・{1} 行までです。入りきらない分は除きました', NOTE_COLS, NOTE_MAX), 4000);
      };
      const buildTable = () => {
        const t = memo().table, nc = t.cols.length;
        t.rows = t.rows.map((r) => { const a = Array.isArray(r) ? r.slice(0, nc) : []; while (a.length < nc) a.push(''); return a.map((v) => String(v === null || v === undefined ? '' : v)); });
        if (!t.rows.length) t.rows.push(t.cols.map(() => ''));
        TB.fx = t.rows.map(() => []); TB.foot = [];
        const head = el('tr', {}, el('th', { class: 'note-no-c', scope: 'col', 'aria-label': tr('t.row.9bf7a8', 'Row', '行'), text: '#' }),
          ...t.cols.map((c, j) => el('th', { scope: 'col' }, tapButton({ class: 'note-col', 'aria-label': trf('t.column-rename-formula-insert.e7c691', 'Column “{0}”: rename, formula, insert, move, delete', '列「{0}」：名前・式、列の挿入・移動・削除', colName(j)) + (c.f ? ' = ' + c.f : '') }, () => colSheet(j))
            .appendChild(el('span', { class: 'note-col-n', text: colName(j) })).parentNode
            .appendChild(c.f ? el('span', { class: 'note-col-f', text: '= ' + c.f }) : document.createTextNode('')).parentNode)));
        const body = t.rows.map((r, i) => el('tr', {}, el('th', { class: 'note-no-c', scope: 'row' }, tapButton({ class: 'note-no', text: String(i + 1), 'aria-label': trf('t.row-insert-move-delete.9cc2bc', 'Row {0}: insert, move, delete', '{0} 行目：行の挿入・移動・削除', i + 1) }, () => rowSheet(i))),
          ...t.cols.map((c, j) => {
            if (c.f) {
              const b = tapButton({ class: 'note-fx', 'aria-label': trf('t.row.56c521', '{0}, row {1}', '{0}、{1} 行目', colName(j), i + 1) }, () => { const v = b._v; if (!(v && v.ok)) { noteCellWhy(v, false); return; } if (v && v.ok) resultSheet({ title: colName(j) + ' ' + trf('t.row.7e5e8f', '(row {0})', '（{0} 行目）', i + 1), expr: v.expr, shown: v.shown, value: { ask: v.expr } }); });
              TB.fx[i][j] = b;
              return el('td', { class: 'note-fxc' }, b);
            }
            const said = QC.kinds.said(j, t.rows.map((x) => x[j])), inp = el('input', Object.assign(said ? { 'data-bk': 'note', 'data-fk-words': '' } : { 'data-bk': 'cell', 'data-bk-more': MONEY().cur + ' USD' }, { inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': 'enter', autocomplete: 'off', spellcheck: 'false', value: r[j], 'aria-label': trf('t.row.56c521', '{0}, row {1}', '{0}、{1} 行目', colName(j), i + 1), enterkeyhint: 'next' }));
            inp.addEventListener('input', () => { memo().table.rows[i][j] = inp.value; save(); runTableSoon(); });
            // (P2) a table copied from a spreadsheet: into the cells from this one, right and down
            inp.addEventListener('paste', (e) => {
              const text = e.clipboardData ? e.clipboardData.getData('text') : '';
              if (!/[\t\n]/.test(String(text).replace(/\r\n?/g, '\n').replace(/\s+$/, ''))) return;
              e.preventDefault();
              pasteCells(i, j, text);
            });
            inp.addEventListener('keydown', (e) => {
              if (e.key !== 'Enter') return;
              e.preventDefault();
              // (Enter: the cell below; at the last row, a new row)
              if (i === t.rows.length - 1 && t.rows.length < NOTE_MAX) { t.rows.push(t.cols.map(() => '')); save(); build(); runTable(); }
              const next = tbox.querySelectorAll('tbody tr')[i + 1];
              const f = next && next.querySelectorAll('td')[j] && next.querySelectorAll('td')[j].querySelector('input');
              if (f) f.focus();
            });
            return el('td', {}, inp);
          })));
        const footRow = (kind, label) => el('tr', { class: 'note-foot' }, el('th', { class: 'note-no-c', scope: 'row', text: label }),
          ...t.cols.map((c, j) => {
            const b = tapButton({ class: 'note-fx note-tot', 'aria-label': trf('t.x.4d3c41', '{0}: {1}', '{0}：{1}', label, colName(j)) }, () => { const v = b._v; if (!(v && v.ok)) { noteCellWhy(v, true); return; } if (v && v.ok) resultSheet({ title: label + ' ' + colName(j), expr: v.expr, shown: v.shown, value: { ask: v.expr } }); });
            (TB.foot[j] || (TB.foot[j] = {}))[kind] = b;
            return el('td', {}, b);
          }));
        const tbl = el('table', { class: 'note-tbl', 'aria-label': tr('t.table.0424f6', 'Table', '表') }, el('thead', {}, head), el('tbody', {}, ...body), el('tfoot', {}, footRow('tot', tr('t.total.b25928', 'Total', '合計')), footRow('avg', tr('t.average.15f86c', 'Average', '平均'))));
        const wrap = el('div', { class: 'note-tbl-wrap', role: 'region', tabindex: '0', 'aria-label': tr('t.table-swipe-sideways-for.0c961a', 'Table: swipe sideways for more columns', '表：横にずらすとほかの列') }, tbl);
        const addRow = tapButton({ class: 'btn', text: tr('t.row.8fc568', '+ Row', '＋ 行') }, () => { if (t.rows.length >= NOTE_MAX) return; t.rows.push(t.cols.map(() => '')); save(); build(); runTable(); const last = tbox.querySelector('tbody tr:last-child input'); if (last) last.focus(); });
        const addCol = tapButton({ class: 'btn', text: tr('t.column.5a7f40', '+ Column', '＋ 列') }, async () => {
          if (t.cols.length >= NOTE_COLS) { messageSheet(trf('t.a-table-has-up-to-columns.dd0885', 'A table has up to {0} columns', '表の列は {0} 列までです', NOTE_COLS)); return; }
          const v = await promptSheet(tr('t.name-of-the-column.3c03a6', 'Name of the column', '列の名前'), '', tr('t.e-g-qty.754938', 'e.g. Qty', '例：数量'), tr('t.add.61cc55', 'Add', '足す'));
          if (v === null) return;
          let n = 1; while (t.cols.some((o) => o.n === trf('t.column.9d9f12', 'Column {0}', '列{0}', n))) n++;
          const m = QalcCore.names.noteLine(v);
          t.cols.push(m ? { n: freeName(m.name, null), f: m.body.trim() } : { n: (v.trim() && freeName(v.trim().slice(0, 24), null)) || trf('t.column.9d9f12', 'Column {0}', '列{0}', n), f: '' }); t.rows.forEach((r) => r.push('')); // await-ok: the column the user named in the sheet
          save(); build(); runTable();
        });
        tbox.append(wrap, el('div', { class: 'tool-tbl-btns' }, addRow, addCol),
          el('div', { class: 'form-hint', text: tr('t.a-cell-can-have-a-unit-or-a.769711', 'A cell can have a unit or a currency (3 kg, 120 JPY). Tap the name of a column for its formula ("Qty × Price"), a row number or a column name to insert, move or delete; tap a result or a total for the three actions. Words (the name of an item) are left out of the totals.', 'セルには単位や通貨も書けます（3 kg、120 JPY）。列の名前をタップすると式（「数量 × 単価」）を入力でき、行の番号や列の名前から行・列の挿入・移動・削除ができます。結果や合計をタップすると、3 つの操作を選べます。文字（品目の名前など）は合計に含まれません。') }));
      };
      const runTableSoon = QC.fn.answersOf(() => Array.from(tbox.querySelectorAll('.note-fx')), () => runTable(), 150, TB.gen);
      // ((1.18.1, found by the search for buttons that do nothing) a cell of a formula or of the totals with no value did nothing when
      // tapped: it says why (its error again, or that there is nothing to work out)
      const noteCellWhy = (v, foot) => toast(v && v.err ? v.err : foot ? tr('t.this-column-has-no-numbers.0156ff', 'This column has no numbers to work out (empty cells and words are left out)', 'この列には計算できる数がありません（空のセルと文字は除きます）')
        : tr('t.no-value-in-this-row-yet.0f38de', 'No value in this row yet: fill in the columns the formula uses', 'この行にはまだ値がありません（式が使う列を埋めてください）'), 3500);
      const paint = (b, v, blank) => {
        if (!b) return;
        b._v = v || null;
        b.textContent = blank || !v ? '' : v.ok ? v.shown : v.err;
        b.classList.toggle('bad', !!v && !v.ok && !blank);
      };
      const runTable = async () => {
        if (!isTable()) return;
        const seq = TB.gen.next(), t = memo().table, nr = t.rows.length, nc = t.cols.length;
        // the cells as expressions: the cells typed (with their units), the formula cells worked out; null: empty or a word
        const ex = t.rows.map(() => new Array(nc).fill(null));
        for (let j = 0; j < nc; j++) {
          const c = t.cols[j];
          if (!c.f) {
            for (let i = 0; i < nr; i++) { const s = String(t.rows[i][j] || '').trim(); ex[i][j] = s && !noteWord(s) ? normalizeExpr(s[0] === '(' ? s : ungroupPasted(s)) : null; } // ((2.3.0, NG-753) 1,234.5 typed as pasted: it was two values, and + 2 gave [3 236.5])
            continue;
          }
          // (a formula uses the columns typed and the formula columns to its left, by their names, in each row)
          const uses = noteUses(c.f, t.cols, j);
          for (let i = 0; i < nr; i++) {
            const b = TB.fx[i] && TB.fx[i][j];
            const names = {};
            let blank = false, word = '';
            for (const k of uses) {
              if (t.cols[k].f && k > j) { blank = true; break; }
              const s = String(t.rows[i][k] || '').trim();
              if (!t.cols[k].f && !s) { blank = true; break; }
              if (!t.cols[k].f && noteWord(s)) { word = word || t.cols[k].n; continue; }
              if (ex[i][k] === null) { blank = true; break; }
              names[t.cols[k].n] = ex[i][k];
            }
            if (blank || !uses.length && !c.f.trim()) { paint(b, null, true); continue; }
            if (word) { paint(b, { ok: false, err: trf('t.is-not-a-value.685ba9', '“{0}” is not a value', '「{0}」は値ではありません', word) }); continue; }
            const v = await calcOne(noteExpand(normalizeExpr.typed(c.f, false, Object.keys(names)), names, null).expr);
            if (!TB.gen.current(seq)) return;
            ex[i][j] = v.ok ? v.expr : null;
            paint(b, v);
          }
        }
        TB.ex = ex; // ((1.17.0) for the statistics and the graph of a column)
        // the total and the average of each column of values (the words and the empty cells left out)
        for (let j = 0; j < nc; j++) {
          const f = TB.foot[j] || {}, parts = [];
          for (let i = 0; i < nr; i++) if (ex[i][j] !== null) parts.push(ex[i][j]);
          if (!parts.length) { paint(f.tot, null, true); paint(f.avg, null, true); continue; }
          let tot = await calcOne(cellSum(parts).join(' + '));
          if (!TB.gen.current(seq)) return;
          // (1.16.0, the owner's note of 11-24, P2) a cell with a digit that is not a value ("apples 2 pcs" as the name of an
          // item) made the total "… is not a variable, function or unit": such cells left out of the total and the average
          if (!tot.ok && !t.cols[j].f) {
            parts.length = 0;
            for (let i = 0; i < nr; i++) {
              if (ex[i][j] === null) continue;
              const v = await calcOne(ex[i][j]);
              if (!TB.gen.current(seq)) return;
              if (v.ok) parts.push(ex[i][j]);
            }
            if (!parts.length) { paint(f.tot, null, true); paint(f.avg, null, true); continue; }
            tot = await calcOne(cellSum(parts).join(' + '));
            if (!TB.gen.current(seq)) return;
          }
          // (1.16.0, the owner's note of 11-24, L4) values of different units in a column (3 kg and 2) stay a sum ("3 kg + 2"):
          // said in the total and the average, not shown as their values
          const top = tot.ok ? String(tot.shown).split(' ≈ ')[0].replace(/\([^()]*\)/g, '') : '';
          if (/\s[+−]\s/.test(top) && /[A-Za-z¥$€£₩₹]/.test(top.replace(/\d\s*i$/, '').replace(/\b0[xob][\dA-F.]+/gi, '0'))) { // ((2.2.1, NK-2) 0x4 + 0x215/0x2BC has no unit)
            const mixed = { ok: false, err: tr('t.values-of-different-units.2e7c7f', 'Values of different units are mixed', '単位の違う値が混じっています') };
            paint(f.tot, mixed); paint(f.avg, mixed); continue;
          }
          paint(f.tot, tot);
          // (L5) the average of money with 2 decimals, as the average cost of the stocks (¥183.33, €1.83)
          const isMoney = tot.ok && /[¥$€£₩₹]|(?:^|[\s\d])(?:JPY|USD|EUR|GBP|KRW|TWD|CNY|MXN|CHF|INR|CAD|AUD)\b/.test(top);
          const avg = await calcOne('(' + cellSum(parts).join(' + ') + ') / ' + parts.length, isMoney ? 0 : 8, isMoney ? { fraction: 'decimal', max_decimals: Math.max(2, MONEY().dec) } : null);
          if (!TB.gen.current(seq)) return;
          paint(f.avg, avg);
        }
        TB.ex = ex;
      };
      // the table as rows of text: the names of the columns, the rows (the values typed, the results of the formulas), the
      // total and the average; the first column, "#", the number of the row
      const tableRows = () => {
        const t = memo().table, out = [['#'].concat(t.cols.map((c, j) => colName(j)))];
        t.rows.forEach((r, i) => out.push([String(i + 1)].concat(t.cols.map((c, j) => (c.f ? (TB.fx[i] && TB.fx[i][j] && TB.fx[i][j]._v && TB.fx[i][j]._v.ok ? TB.fx[i][j]._v.shown : '') : r[j])))));
        for (const [k, label] of [['tot', tr('t.total.b25928', 'Total', '合計')], ['avg', tr('t.average.15f86c', 'Average', '平均')]]) out.push([label].concat(t.cols.map((c, j) => { const b = TB.foot[j] && TB.foot[j][k]; return b && b._v && b._v.ok ? b._v.shown : ''; })));
        return out;
      };
      // copy, share, and under "More": rename, save as text or CSV (Pro), delete
      const asText = () => (isTable() ? tableRows().map((r) => r.join('\t')).join('\n') : memo().lines.map((l, i) => { const c = N.cache[i]; return c && c.ok ? l + '  →  ' + c.shown : l; }).join('\n'));
      const copyBtn = tapButton({ class: 'btn', text: tr('t.copy.af74f7', 'Copy', 'コピー') }, () => { copyText(asText()); reviewMoment('tool'); });
      const shareBtn = tapButton({ class: 'btn', text: tr('t.share.09ca55', 'Share', '共有') }, () => {
        if (window.QalcNative && QalcNative.shareText) QalcNative.shareText(asText());
        else if (window.QalcDev && QalcDev.shareText) QalcDev.shareText(asText());
        else copyText(asText());
        reviewMoment('tool');
      });
      const exp = (kind) => {
        // (a table as CSV: 'notes_table', as the table itself; the lines: 'notes')
        if (!proGate(isTable() && kind === 'csv' ? 'notes_table' : 'notes')) return;
        const d = clock.date(), z = (q) => String(q).padStart(2, '0'), stamp = d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate());
        // ((2.2.0, refactor/codec-tools) the CSV written by csvText, as the tables of the tools
        const sep = commaMode ? ';' : ',';
        // ((2.2.0, fix/codec-tools-rules) a CSV only when it reads back to the same cells (TABLE_CSV), as the tables of the tools
        const text = kind === 'csv' ? tableCsvChecked(isTable() ? tableRows()
          : [[tr('t.line.ea9676', 'Line', '行'), tr('t.calculation.dc6751', 'Calculation', '計算'), tr('t.result.5faa59', 'Result', '結果')]].concat(memo().lines.map((l, i) => [i + 1, l, N.cache[i] && N.cache[i].ok ? N.cache[i].shown : ''])), sep) : asText() + '\n';
        if (text === null) return;
        const name = 'QCalc-notes-' + stamp + (kind === 'csv' ? '.csv' : '.txt');
        saveText('notes', name, kind === 'csv' ? 'text/csv' : 'text/plain', text);
      };
      const lock = () => (PRO_GATES.notes === 'pro' && !hasPro() ? '  ⭐ Pro' : '');
      const titleIn = el('input', { 'data-bk': 'words', inputmode: 'text', 'aria-label': tr('t.name-of-the-memo.f0af6e', 'Name of the memo', 'メモの名前') });
      titleIn.addEventListener('input', () => { memo().title = titleIn.value.trim() || tr('t.memo.1fd79b', 'Memo', 'メモ'); save(); fillPick(); });
      const delBtn = tapButton({ class: 'btn', text: tr('t.delete-this-memo.9cf520', 'Delete this memo', 'このメモを消す') }, async () => { // await-ok(1): the memo deleted after the user confirmed it
        const k = await sheet(tr('t.delete-this-memo.fe019c', 'Delete this memo?', 'このメモを消しますか？'), [['del', tr('t.delete.f6fdbe', 'Delete', '消す'), 'danger']]);
        if (k !== 'del') return;
        N.memos = N.memos.filter((m) => m.id !== N.cur);
        if (!N.memos.length) N.memos.push({ id: 1, title: tr('t.memo-1.ba745a', 'Memo 1', 'メモ 1'), lines: [''] });
        N.cur = N.memos[0].id; N.forget(); save(); fillPick(); titleIn.value = memo().title; build(); run(0);
      });
      // (1.15.0) what was read: as a new memo (an empty memo takes it; a second memo is QCalc Pro), at the end of this memo,
      // or one line into the input field; (1.16.0) a CSV file with two columns or more also as a table (its first row: the
      // names of the columns; QCalc Pro, as tables are); ((2.0.1) true when the lines went into a memo: not when the sheet was
      // closed, a Pro feature was asked for, the memo was full, or the line went into the input field)
      p.importLines = async (got) => { // await-ok(1): the lines the user chose to put in, after the sheet
        // (P1: values pasted into the input field go into the example memo of a first start, as into an empty memo)
        const example = got.pasted && N.memos.length === 1 && !isTable() && JSON.stringify(memo().lines) === JSON.stringify(NOTE_EX()[0][1].map(decSign));
        const L = memo().lines, empty = example || (!isTable() && L.every((l) => !String(l).trim())), n = got.lines.length;
        const lock = PRO_GATES.notes === 'pro' && !hasPro() && !empty;
        const head = got.name ? trf('t.read-lines.bfa3f9', 'Import “{0}”: {1} lines', '「{0}」を読み込みます（{1} 行）', got.name, n) : trf('t.text-received-lines.b8ad50', 'Text received: {0} lines', '受け取った文字（{0} 行）', n);
        const asTable = got.csv === 'first' && got.rows && got.rows.length >= 2 && got.rows[0].length >= 2;
        // ((2.1.0, B-10 R3-03) more lines than a memo holds: as a table only (its rows of data are counted then)
        if (got.linesOver && !asTable) { messageSheet(importFailText('lines', got.linesOver)); return; }
        const note = got.csv === 'first' ? '\n' + (asTable ? tr('t.a-csv-file-as-a-table-or-its.b847e2', 'A CSV file: as a table, or its first column as lines', 'CSV のファイル：表にするか、1 列目を行として読み込みます') : tr('t.a-csv-file-its-first-column.9d98e9', 'A CSV file: its first column is read', 'CSV の 1 列目を読み込みます')) : '';
        const peek = '\n' + clip(got.lines.filter((l) => l.trim()).slice(0, 3).join(' / '), 90);
        const acts = [];
        if (asTable) acts.push(['table', tr('t.as-a-table-the-first-row-the.b5ab9e', 'As a table (the first row: the names of the columns)', '表にする（1 行目を列の名前に）') + tlock(), 'accent']);
        if (!got.linesOver) acts.push(['new', tr('t.as-a-new-memo.dc131f', 'As a new memo', '新しいメモにする') + (lock ? '  ⭐ Pro' : ''), asTable ? '' : 'accent'], ['add', tr('t.at-the-end-of-this-memo.306e54', 'At the end of this memo', '今のメモの最後に足す')]);
        if (n === 1) acts.push(['field', tr('t.put-it-into-the-input-field.9c5a49', 'Put it into the input field', '入力欄に入れる')]);
        const k = got.direct || await sheet(head + note + peek, acts);
        if (!k) return;
        if (k === 'field') {
          while (panelStack.length) closePanel();
          exprEl.value = got.lines[0].trim(); exprEl.setSelectionRange(exprEl.value.length, exprEl.value.length);
          exprChanged(); focusExpr();
          return;
        }
        const into = (m) => { m.kind = ''; m.lines = got.lines.slice(); if (got.title) m.title = got.title; };
        if (k === 'table') {
          if (!proGate('notes_table')) return;
          let rows = got.rows.map((r) => r.map((v) => String(v).replace(/\s+/g, ' ').trim()));
          // (a table saved by QCalc: its first column is the number of the row, and its last rows the total and the average)
          // ((2.1.0, B-10 R3-09) known by all of it (noteOwnTable), not by "#" over the first column alone: a CSV of one's own with "#" over a
          // column of names (AA, BB, 12) lost the rows whose name was not a number, and the column; another CSV keeps every row and column)
          if (noteOwnTable(rows)) rows = rows.slice(0, -2).map((r) => r.slice(1));
          // ((2.1.0, B-10 R3-03) more rows of data than a memo holds: refused, with why (they were cut at 300)
          if (rows.length - 1 > NOTE_MAX) { messageSheet(importFailText('lines', rows.length - 1)); return; }
          const nc = Math.min(NOTE_COLS, Math.max(...rows.map((r) => r.length)));
          const cols = [];
          for (let j = 0; j < nc; j++) { let nm = (rows[0][j] || '').slice(0, 24) || trf('t.column.9d9f12', 'Column {0}', '列{0}', j + 1); while (cols.some((c) => c.n === nm)) nm += '′'; cols.push({ n: nm, f: '' }); }
          const body = rows.slice(1).map((r) => cols.map((c, j) => r[j] || ''));
          const tbl = { cols, rows: body.length ? body : [cols.map(() => '')] };
          const blankNow = !isTable() && L.every((l) => !String(l).trim());
          if (blankNow) { memo().kind = 'table'; memo().table = tbl; if (got.title) memo().title = got.title; }
          else {
            if (!proGate('notes')) return;
            if (N.memos.length >= 50) { messageSheet(tr('t.there-can-be-up-to-50-memos.98398f', 'There can be up to 50 memos', 'メモは 50 個までです')); return; }
            const id = Math.max(...N.memos.map((m) => m.id)) + 1;
            N.memos.push({ id, title: got.title || trf('t.memo.711a21', 'Memo {0}', 'メモ {0}', N.memos.length + 1), lines: [''], kind: 'table', table: tbl }); N.cur = id;
          }
          N.forget(); save(); fillPick(); titleIn.value = memo().title; build(); run(0);
          toast(trf('t.read-into-as-a-table-rows.0d428f', 'Read into “{0}” as a table: {1} rows, {2} columns', '「{0}」に表として読み込みました（{1} 行、{2} 列）', memo().title, tbl.rows.length, cols.length), 2500);
          return true;
        }
        if (k === 'new') {
          if (empty) into(memo());
          else {
            if (!proGate('notes')) return;
            if (N.memos.length >= 50) { messageSheet(tr('t.there-can-be-up-to-50-memos.98398f', 'There can be up to 50 memos', 'メモは 50 個までです')); return; }
            const id = Math.max(...N.memos.map((m) => m.id)) + 1;
            N.memos.push({ id, title: got.title || trf('t.memo.711a21', 'Memo {0}', 'メモ {0}', N.memos.length + 1), lines: got.lines.slice() }); N.cur = id;
          }
          N.forget(); save(); fillPick(); titleIn.value = memo().title; build(); run(0);
          toast(got.pasted ? trf('t.put-into-lines.001c54', 'Put into “{0}”: {1} lines', '「{0}」に {1} 行を入れました', memo().title, n) : trf('t.read-into-lines.6fc440', 'Imported into “{0}”: {1} lines', '「{0}」に {1} 行を読み込みました', memo().title, n), 2500);
          return true;
        }
        // at the end of this memo (its empty lines at the end go; a table memo shows its lines again)
        memo().kind = '';
        let end = L.length;
        while (end > 0 && !String(L[end - 1]).trim()) end--;
        if (end + n > NOTE_MAX) { messageSheet(trf('t.a-memo-holds-up-to-lines.22f938', 'A memo holds up to {0} lines: with these it would have {1}', '1 つのメモは {0} 行までです。足すと {1} 行になります', NOTE_MAX, end + n)); return; }
        // ((2.1.0, B-10 R3-01) the lines of a memo saved by QCalc refer to their own lines: #k becomes #(k + the lines kept above them); until
        // then #1 × 2 of the file, put after a line 100, was (100) × 2 = 200, not 14. Other text is put as it is (its #n are the memo's lines)
        const own = got.csv === 'qcalc' ? noteRenumber(got.lines, (k) => (k <= n ? k + end : 0)) : got.lines;
        if (empty) into(memo()); else L.splice(end, L.length - end, ...own);
        save(); fillPick(); titleIn.value = memo().title; build(); run(empty ? 0 : end);
        toast(trf('t.added-to-lines.4051b4', 'Added to “{0}”: {1} lines', '「{0}」に {1} 行を足しました', memo().title, n), 2500);
        return true;
      };
      // (1.16.0) the card of what is new: the memo as a table
      p.showTable = () => { if (!isTable()) setMode('table'); };
      // (1.16.0) from the list of variables: a memo shown at one of its lines
      p.showMemo = (id, line) => {
        if (!N.memos.some((m) => m.id === id)) return;
        if (N.cur !== id) { N.cur = id; N.forget(); save(); fillPick(); titleIn.value = memo().title; build(); run(0); }
        if (isTable()) { memo().kind = ''; save(); build(); run(0); }
        setTimeout(() => { const f = list.querySelectorAll('input')[line]; if (f) { f.scrollIntoView({ block: 'center' }); f.classList.add('note-flash'); setTimeout(() => f.classList.remove('note-flash'), 1800); } }, 150);
      };
      const openBtn = tapButton({ class: 'btn', text: tr('t.open-a-file.5d607b', 'Open a file', 'ファイルを開く') }, () => { statImport = null; clearHistImport(); openImportFile(); });
      const txtBtn = tapButton({ class: 'btn', text: tr('t.save-as-text.8e3909', 'Save as text', 'テキストで保存') + lock() }, () => exp('txt'));
      const csvBtn = tapButton({ class: 'btn', text: tr('t.save-as-csv.1d5307', 'Save as CSV', 'CSV で保存') + lock() }, () => exp('csv'));
      const more = el('details', { class: 'sec-more note-more' }, el('summary', { text: tr('t.more.41296f', 'More ▾', '詳しく ▾') }),
        el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.name.709a23', 'Name', '名前') }), titleIn), el('div', { class: 'tool-tbl-btns' }, openBtn, txtBtn, csvBtn), delBtn);
      more.addEventListener('toggle', () => { if (more.open) titleIn.value = memo().title; });
      const hint = el('div', { class: 'form-hint', text: tr('t.one-calculation-on-each-line.408eab', 'One calculation on each line. "name = …" gives a name for the lines below (in this memo), "ans" is the line above, "#3" is the result of line 3, and "total" adds the lines above. Tap a line number to insert, move or delete a line; tap a result for the three actions.', '1 行に 1 つの計算を書きます。「名前 = 式」と書くと、下の行でその名前を使えます（このメモの中だけ）。「ans」は上の行の値、「#3」は 3 行目の結果、「合計」は上の行の合計です。行の番号をタップすると行の挿入・移動・削除ができ、結果をタップすると 3 つの操作を選べます。') });
      p.body.append(chips, el('div', { class: 'geo-size note-pick' }, pick, addBtn), modeSeg, list, tbox, msg, el('div', { class: 'tool-tbl-btns' }, copyBtn, shareBtn), more, hint);
      // ((2.3.1, D-227) the lines are there first, and are worked out once they are seen: the first of them, read before the panel came, kept it back)
      let shown = false;
      fillPick(); build(); list.dataset.old = '0'; requestAnimationFrame(() => setTimeout(() => { shown = true; if (!N.stamp && p.node.isConnected) run(0); }, 0));
      // (opened again: worked out again when the definitions or the settings changed meanwhile)
      p.fresh = () => { if (shown && N.stamp !== Bridge.fresh.freshKey(NOTES_FRESH)) run(0); };
      // ((2.2.1, the owner 12-21 18:30) another number format: the lines and the tables written in it (their comments as typed)
      store.onFormat('qalc.notes', () => ({ memos: N.memos, cur: N.cur }), (v) => { if (!v || !Array.isArray(v.memos)) return; N.memos = v.memos; save(); N.forget(); fillPick(); build(); run(0); });
    });
    if (p.fresh) p.fresh();
    return p;
  }
