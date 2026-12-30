  // ------------------------- only where the functions have real values (1.9.3)
  // A range (2D) or a region (3D) can reach where a function has no real value: √(4 − x²) beyond
  // ±2, ln(x) below 0. Until 1.9.2 the engine then integrated complex numbers there: abs() made
  // them a wrong size (the area of the sample "Circle" from −2.6 to 2.6 was 12.83, not 4π), and
  // the length could not be found. Whether a value is real is told by the functions themselves,
  // not by the integrand (abs(f − g) and √(1 + f′²) can be real where f is not). The engine samples
  // them (its sampler finds the edge of the real values to about the precision of a double); a run
  // of values that are not real cuts the range, a pole (1/x at 0) does not: the imaginary part in
  // the middle of the run tells them apart. Each edge is narrowed down to about 13 digits and taken
  // exactly when a simple number lies there (2, 0, 3/2, π/2, √5).

  // the simplest number in [lo, hi] (0, an integer, p/q, a multiple of π or of a square root): { v, text }, or null
  function simpleIn(lo, hi) {
    if (!(lo <= hi) || hi - lo > 1e-9 * Math.max(1, Math.abs(lo), Math.abs(hi))) return null;
    const mid = (lo + hi) / 2, inside = (v) => v >= lo && v <= hi;
    const sign = (v) => (v < 0 ? '−' : '');
    if (inside(0)) return { v: 0, text: '0' };
    for (let q = 1; q <= 12; q++) {
      const p = Math.round(mid * q);
      if (p && Math.abs(p) <= 1e6 && inside(p / q)) return { v: p / q, text: sign(p) + Math.abs(p) + (q === 1 ? '' : '/' + q) };
    }
    for (let q = 1; q <= 12; q++) {
      const p = Math.round(mid * q / Math.PI);
      if (p && Math.abs(p) <= 1000 && inside(p * Math.PI / q)) return { v: p * Math.PI / q, text: sign(p) + (Math.abs(p) === 1 ? '' : Math.abs(p)) + 'π' + (q === 1 ? '' : '/' + q) };
    }
    for (let n = 2; n <= 99; n++) {
      if (Number.isInteger(Math.sqrt(n))) continue;
      for (let q = 1; q <= 4; q++) {
        const p = Math.round(mid * q / Math.sqrt(n));
        if (p && Math.abs(p) <= 20 && inside(p * Math.sqrt(n) / q)) return { v: p * Math.sqrt(n) / q, text: sign(p) + (Math.abs(p) === 1 ? '' : Math.abs(p)) + '√(' + n + ')' + (q === 1 ? '' : '/' + q) };
      }
    }
    return null;
  }
  // the values of the functions es (in x) sampled by the engine on a..b: for each, [[x, real?]], or null
  async function realSamples(es, a, b, steps) {
    const r = await Bridge.send('plot', { exprs: es, min: String(a), max: String(b), steps: steps || 400, var: 'x', opts: sampleOpts({ complex: 'rect' }), timeout: 8000 });
    if (!r.ok || !Array.isArray(r.series) || r.series.length !== es.length) return null;
    return r.series.map((s) => s.x.map((x, i) => [x, s.y[i] !== null && s.y[i] !== undefined]));
  }
  // true when e (in x) has a value with an imaginary part at x = t; false at a pole (1/x at 0, ln(x) at 0); ((2.2.1, GR-1) undefined: no answer
  async function nonRealAt(e, t) {
    const r = await Bridge.send('calc', { expr: `im(${subXY(e, '(' + t + ')', 'y')})`, opts: iOpts({ approx: 'approx', precision: 12, complex: 'rect' }), timeout: 1500 });
    const v = numberOr(numberOf(kindOf(r)), 0, () => undefined);
    return v === undefined ? undefined : Math.abs(v) > 1e-9;
  }
  // where e stops having real values, between xn (not real) and xr (real): { v, text } (the text
  // is exact when a simple number lies there, else the number on the real side)
  /** @param {string} e @param {number} xn @param {number} xr @returns {Promise<{ v: any, text: string, near?: boolean }>} */
  async function realEdge(e, xn, xr) {
    for (let round = 0; round < 10; round++) {
      if (Math.abs(xr - xn) <= 1e-13 * Math.max(1, Math.abs(xr))) break;
      const s = await realSamples([e], engineNum(Math.min(xn, xr)), engineNum(Math.max(xn, xr)), 40);
      if (!s) break;
      const pts = s[0];
      let k = -1;
      if (xn < xr) { for (let i = 0; i < pts.length; i++) if (!pts[i][1]) k = i; } // the last point that is not real
      else { for (let i = pts.length - 1; i >= 0; i--) if (!pts[i][1]) k = i; } // the first one
      const j = xn < xr ? k + 1 : k - 1;
      // ((2.3.0, NG-265) not real at xr as written: 0.3333333333333333 is a little less than 1/3, where √(3x − 1) begins. The edge is there, a hair on:
      // until then the search ended far from it, "1/3" was not seen, and the area and the solids could not be calculated)
      if (k >= 0 && pts.every((q) => !q[1])) { const d = 4e-16 * Math.max(Math.abs(xr), 1e-300) * (xr > xn ? 1 : -1); xn = xr; xr += d; break; }
      if (k < 0 || j < 0 || j >= pts.length || !pts[j][1]) break;
      if (pts[k][0] === xn && pts[j][0] === xr) break; // no closer
      xn = pts[k][0]; xr = pts[j][0];
    }
    return simpleIn(Math.min(xn, xr), Math.max(xn, xr)) || { v: xr, text: engineNum(xr), near: true };
  }
  // the parts of lo..hi (texts a, b) where e is real, from its samples pts: [{ lo, hi, a, b }].
  // exact: the edges are narrowed down and made exact (else they are those of the samples, and a
  // run of one point counts as a pole without asking the engine)
  async function realIntervals(e, pts, lo, hi, a, b, exact) {
    const runs = [];
    for (let i = 0; i < pts.length; i++) {
      if (pts[i][1]) continue;
      let j = i;
      while (j + 1 < pts.length && !pts[j + 1][1]) j++;
      runs.push([i, j]);
      i = j;
    }
    if (!runs.length) return Object.assign([{ lo, hi, a, b }], { unsure: false });
    const cuts = [];
    let unsure = false;
    for (const [i, j] of runs.slice(0, 16)) {
      // ((GR-1) the engine gave no answer about this run: told by the samples, and the parts are not kept (out.unsure). Until then the run
      // counted as a pole: the area of √(4 − x²) from −2.6 to 2.6 was that of complex numbers, and stayed so for these functions and range)
      const no = exact ? await nonRealAt(e, engineNum(pts[(i + j) >> 1][0])) : undefined;
      if (exact && no === undefined) unsure = true;
      if (no === undefined ? j > i || i === 0 || j === pts.length - 1 : no) cuts.push([i, j]);
    }
    for (const r of runs.slice(16)) cuts.push(r);
    const edge = async (n, k) => (exact ? realEdge(e, pts[n][0], pts[k][0]) : { v: pts[k][0], text: engineNum(pts[k][0]) });
    const out = [];
    let start = { v: lo, text: a };
    for (const [i, j] of cuts) {
      if (i > 0 && start) { const end = await edge(i, i - 1); out.push({ lo: start.v, hi: end.v, a: start.text, b: end.text }); }
      start = j + 1 < pts.length ? await edge(j, j + 1) : null;
    }
    if (start) out.push({ lo: start.v, hi, a: start.text, b });
    return Object.assign(out.filter((p) => p.hi > p.lo), { unsure });
  }
  // 25 samples of e between two numbers: { x: [], y: [] }, or null
  async function fineSamples(e, lo, hi) {
    const r = await Bridge.send('plot', { exprs: [e], min: engineNum(lo), max: engineNum(hi), steps: 24, var: 'x', opts: sampleOpts(), timeout: 5000 });
    return r.ok && r.series && r.series[0] ? { x: r.series[0].x, y: r.series[0].y } : null;
  }
  // ((2.3.0, NG-255) samples closer and closer to an end of lo … hi (side 1: lo, −1: hi), down to 10⁻¹² of the range: a steep curve, as ln(x) at 0, can
  // cross between the end and the first of the 400 samples: ln(x) from 0 to 2 around y = −3 had the volume 20.75, not 20.81)
  async function endSamples(es, lo, hi, side) {
    const w = engineNum(hi - lo), at = side > 0 ? `(${engineNum(lo)} + ${w} × 10^(−x))` : `(${engineNum(hi)} − ${w} × 10^(−x))`;
    const r = await Bridge.send('plot', { exprs: es.map((e) => subXY(e, at, 'y')), min: '2.3', max: '12', steps: 97, var: 'x', opts: sampleOpts(), timeout: 5000 });
    if (!r.ok || !Array.isArray(r.series) || r.series.length !== es.length) return null;
    return r.series.map((s) => ({ x: s.x.map((q) => (side > 0 ? lo + (hi - lo) * Math.pow(10, -q) : hi - (hi - lo) * Math.pow(10, -q))), y: s.y })); // num-ok: approx (between which samples it crosses)
  }
  // ((2.3.0, NG-247) Where the expression e (in x) breaks between two samples p and q: { v, text, kind }, kind 'pole' (it grows without end, 1/x at 0) or
  // 'jump' (its values on the two sides stay apart, floor(x) at 1), 'hole' (no value there, ln|x| at 0); null: neither. Looked at closer and closer: at a pole the largest value grows
  // each time the window shrinks, at a jump the step stays. A change of sign alone does not tell a zero from a pole: until then the solid of 1/x
  // from −1 to 2 was cut a little beside 0 and had the volume 5,600,000, and "Zeros and extrema" had a minimum of 1/x at −0.00007
  async function breakIn(e, p, q) {
    const D = [];
    let lo = p, hi = q, size = 0, none = false;
    for (let round = 0; round < 18 && hi - lo > 4e-15 * Math.max(1e-2, Math.abs(lo), Math.abs(hi)); round++) {
      const s = await fineSamples(e, lo, hi);
      if (!s) return undefined;
      const { x, y } = s, n = x.length, ok = (i) => y[i] !== null && isFinite(y[i]);
      if (n < 5) break;
      // the largest step between two neighbours, or a point with no value: the window is closed around it
      let d = 0, most = 0, hole = -1;
      for (let i = 1; i < n; i++) {
        if (!ok(i) && i + 1 < n) hole = i;
        if (ok(i) && ok(i - 1) && Math.abs(y[i] - y[i - 1]) > most) { most = Math.abs(y[i] - y[i - 1]); d = i; }
        if (round === 0 && ok(i)) size = Math.max(size, Math.abs(y[i]));
      }
      D.push(most);
      none = hole > 0 && ok(hole - 1) && ok(hole + 1); // (no value at one point, and values on its two sides)
      if (hole < 0 && !(most > 1e-9 * size)) return null;
      const k = D.length;
      if (k === 5 && hole < 0 && most < D[1] * 0.2) return null; // (it gets smooth)
      const a = Math.max(0, (hole > 0 ? hole : d) - 2), b = Math.min(n - 1, (hole > 0 ? hole : d) + 1);
      if (!(x[b] - x[a] < (hi - lo) * 0.9)) break;
      lo = x[a]; hi = x[b];
    }
    const k = D.length;
    if (k < 5 || !(D[1] > 0)) return null;
    const m = Math.min(k - 1, 9), grow = Math.pow(D[m] / D[1], 1 / (m - 1)), kind = grow > 1.25 ? 'pole' : grow > 0.8 ? 'jump' : none ? 'hole' : '';
    if (!kind) return null;
    const w = Math.max(hi - lo, 1e-13 * Math.max(1, Math.abs(lo)));
    return Object.assign({ kind }, simpleIn(lo - w, hi + w) || { v: (lo + hi) / 2, text: engineNum((lo + hi) / 2) });
  }
  // the breaks of e inside a … b, from its samples { x, y } (numbers): [{ v, text, kind }] in order; null: no answer
  async function breaksOf(e, x, y) {
    const n = x.length, ok = (i) => y[i] !== null && isFinite(y[i]), a = y.filter((v) => v !== null && isFinite(v)).map(Math.abs).sort((p, q) => p - q), mid = a[a.length >> 1] || 0;
    const steps = []; for (let i = 1; i < n; i++) if (ok(i) && ok(i - 1)) steps.push(Math.abs(y[i] - y[i - 1]));
    steps.sort((p, q) => p - q);
    const usual = steps[Math.floor(steps.length * 0.8)] || 0, spots = [], out = [];
    for (let i = 1; i < n; i++) {
      const gap = !ok(i) || !ok(i - 1), v = ok(i) ? Math.abs(y[i]) : 0, peak = ok(i) && v > 3 * mid && v >= Math.abs(ok(i - 1) ? y[i - 1] : 0) && (i + 1 >= n || !ok(i + 1) || v >= Math.abs(y[i + 1]));
      if (gap ? ok(i) !== ok(i - 1) || (i > 1 && ok(i - 2)) : peak || Math.abs(y[i] - y[i - 1]) > Math.max(8 * usual, 1e-9 * mid)) spots.push([x[Math.max(0, i - 2)], x[Math.min(n - 1, i + 1)]]);
    }
    for (const [p, q] of spots) {
      const last = out[out.length - 1];
      if (out.length > 60) return null; // (too many: no value rather than a wrong one)
      if (last && last.v >= p && last.v <= q) continue;
      const b = await breakIn(e, p, q);
      if (b === undefined) return null;
      if (b && !out.some((o) => Math.abs(o.v - b.v) <= 1e-9 * Math.max(1, Math.abs(b.v)))) out.push(b);
    }
    return out.sort((p, q) => p.v - q.v);
  }
  // the values of e at the numbers xs (NaN: none)
  const valuesAt = (e, xs) => Promise.all(xs.map(async (q) => numberOr(await askNumber(subXY(e, '(' + engineNum(q) + ')', 'y')), NaN, () => NaN)));
  // true unless the slopes of e on the two sides of x are seen to stay apart from m (its value there: y); no answer: as before
  async function smoothAt(e, x, y, m) {
    const size = Math.max(1e-3, Math.abs(x)), off = [];
    for (const h of [1e-3, 1e-5].map((q) => q * size)) {
      const v = await valuesAt(e, [x - h, x + h]);
      if (!v.every(isFinite)) return true;
      off.push(Math.max(Math.abs((y - v[0]) / h - m), Math.abs((v[1] - y) / h - m)));
    }
    return !(off[1] > 1e-3 * Math.max(1, Math.abs(m)) && off[1] > off[0] * 0.3);
  }
  // the place between lo and hi where e is largest (max) or smallest, without its derivative; null when e breaks there (or is not seen again)
  async function cornerIn(e, lo, hi, max) {
    if (await breakIn(e, lo, hi)) return null;
    for (let round = 0; round < 14 && hi - lo > 1e-12 * Math.max(1e-3, Math.abs(lo), Math.abs(hi)); round++) {
      const s = await fineSamples(e, lo, hi);
      if (!s || s.x.length < 3) return null;
      let k = -1;
      s.y.forEach((y, i) => { if (y !== null && isFinite(y) && (k < 0 || (max ? y > s.y[k] : y < s.y[k]))) k = i; });
      if (k < 0) return null;
      const a = Math.max(0, k - 1), b = Math.min(s.x.length - 1, k + 1);
      if (!(s.x[b] - s.x[a] < hi - lo)) return s.x[k];
      lo = s.x[a]; hi = s.x[b];
      if (round > 5 && s.y[a] === s.y[b] && s.y[a] === s.y[k]) break; // (flat to the last digit)
    }
    const nice = simpleIn(lo - 1e-12, hi + 1e-12);
    return nice ? nice.v : (lo + hi) / 2;
  }
  // where e has its extremum between lo and hi (max: the largest value): the root x of its derivative df when df is 0 there, else looked at closer;
  // null when there is none
  async function topIn(e, df, x, lo, hi, max) {
    if (x >= lo && x <= hi) {
      const s = await valuesAt(df, [x, lo, hi]);
      if (s && s.length === 3 && Math.abs(s[0]) <= 1e-6 * Math.max(Math.abs(s[1]), Math.abs(s[2]), 1e-300)) return x;
    }
    return cornerIn(e, lo, hi, max);
  }
  // ((2.3.1, NG-182) has every function in e a value at x = t? 1/ln(x) is 0 there for the engine, 1/(−∞), and has no value at 0: no zero, and the line does not reach it
  async function partsAt(e, t) {
    const asked = QalcCore.asks.asked(e), calls = asked ? asked.calls.filter((c) => c.trees.length === 1) : [];
    const ys = await Promise.all(calls.map(async (c) => numberOr(await askNumber(`(${c.text}) where x = ${t}`), NaN, () => NaN)));
    return ys.every((y) => isFinite(y));
  }
  // ((2.3.0, NG-250) the zeros of f with no change of sign, added to zeros: where the line touches the axis (x² − 2x + 1 at 1; ext, ys: its extrema and
  // their values), and where its real values begin (√(x − 1) at 1)
  // ((2.4.0, R09) only where f is 0 there, not only small beside the largest value drawn (10000x² + 0.000001 had the zero 0): at a simple number (1/2, π, √2)
  // its value is 0 to the last digits beside that a step away; at another x, itself rounded, it goes to 0 beside those very near
  async function zerosTouched(f, ext, ys, zeros, live) {
    const step = (f.x[f.x.length - 1] - f.x[0]) / (f.x.length - 1);
    const isZero = async (x, text) => {
      const h = text ? step : 1e-3 * step, [y, a, b] = await Promise.all([text || engineNum(x), engineNum(x - h), engineNum(x + h)].map(async (t) => numberOr(await askNumber(`(${f.expr}) where x = ${t}`), NaN, () => NaN)));
      const by = Math.max(...[a, b].filter(isFinite).map(Math.abs));
      if (!(Math.abs(y) <= (text ? 1e-14 : 1e-4) * by) || !text || !y) return Math.abs(y) <= (text ? 1e-14 : 1e-4) * by;
      // (A13: 10¹²x² + 0.000001 is 10⁹ a step away. What is only rounding goes away with more digits)
      return Math.abs(numberOr(QalcCore.answer.numberOf(await askEngine(`(${f.expr}) where x = ${text}`, engineOpts.value({ approx: 'approx', precision: 40, grouping: false, fraction: 'decimal' }), 1500)), 0, () => 0)) < 1e-6 * Math.abs(y);
    };
    const size = f.y.reduce((m, y) => (y !== null && isFinite(y) ? Math.max(m, Math.min(Math.abs(y), 1e6)) : m), 0), more = [], on = (i) => f.y[i] !== null && isFinite(f.y[i]);
    for (let k = 0; k < ext.length; k++) {
      if (!(Math.abs(ys[k]) <= 1e-11 * size)) continue;
      const x = ext[k].x, s = simpleIn(x - 1e-10, x + 1e-10), zero = await isZero(x, s && s.text);
      if (!live()) return;
      if (zero) more.push({ x, text: s ? s.text : String(+x.toPrecision(5)) }); // num-ok: draw (the label of a mark)
    }
    for (let k = 1; k < f.x.length && more.length <= 12; k++) {
      if (on(k) === on(k - 1)) continue;
      const i = on(k) ? k : k - 1;
      if (!(Math.abs(f.y[i]) <= 0.05 * size)) continue;
      const edge = await realEdge(f.expr, f.x[on(k) ? k - 1 : k], f.x[i]), y = numberOr(await askNumber(`(${f.expr}) where x = ${edge.text}`), NaN, () => NaN);
      if (!live()) return;
      if (Math.abs(y) <= 1e-11 * size && (edge.near || Math.abs(y) <= 1e-14 * Math.abs(f.y[i])) && await partsAt(f.expr, edge.text)) more.push({ x: edge.v, text: edge.text });
      if (!live()) return;
    }
    for (const z of more) if (!zeros.some((q) => Math.abs(q.x - z.x) <= Math.min(1e-6 * Math.max(1, Math.abs(z.x)), step))) zeros.push(z);
  }
  // (for the zeros, extrema and tangents of 0200)
  P.lineShape = { smoothAt, topIn, zerosTouched, breakIn, breaksOf, endSamples, arcByValues, integral: integralInPieces, roughly, curveOwn, curveRange };
  // the parts that two lists of parts have in common
  function intersectParts(A, B) {
    const out = [];
    for (const p of A) for (const q of B) {
      const lo = Math.max(p.lo, q.lo), hi = Math.min(p.hi, q.hi);
      if (hi > lo) out.push({ lo, hi, a: p.lo >= q.lo ? p.a : q.a, b: p.hi <= q.hi ? p.b : q.b });
    }
    return out.sort((x, y) => x.lo - y.lo);
  }
  // the parts of the range a..b (lo < hi as numbers) where all the functions es are real:
  // { parts, clipped } (no parts: no real value at all), or null when it cannot be told
  // (kept for the same functions and range: the area, the length and the range to start with ask alike)
  const realPartsCache = Bridge.fresh.derivedCache('realParts', { defs: true });
  async function realParts(es, a, b, lo, hi) {
    const key = JSON.stringify([es, a, b, iOpts()]);
    if (realPartsCache.has(key)) return realPartsCache.get(key);
    const s = await realSamples(es, a, b, 400);
    if (!s) return null;
    let parts = [{ lo, hi, a, b }], unsure = false;
    for (let i = 0; i < es.length; i++) { const q = await realIntervals(es[i], s[i], lo, hi, a, b, true); if (q.unsure) unsure = true; parts = intersectParts(parts, q); }
    const res = { parts, clipped: !(parts.length === 1 && parts[0].lo === lo && parts[0].hi === hi) };
    if (unsure) return res;
    realPartsCache.set(key, res);
    if (realPartsCache.size > 50) realPartsCache.delete(realPartsCache.keys().next().value);
    return res;
  }
  const numberPartVec = (t) => String(t).split(' ≈ ').pop().split(' = ').pop().trim();
  // a and b as numbers (as they are: NaN for what is not a number), or []
  async function limitNums(a, b) {
    const lim = await Bridge.send('calc', { expr: `[${a}, ${b}]`, opts: engineOpts.value({ approx: 'approx', precision: 15, grouping: false }), timeout: 1500 });
    return lim.ok && lim.result ? (parseMatrix(numberPartVec(lim.result)) || { rows: [[]] }).rows[0].map((x) => Number(x.replace(/−/g, '-'))) : [];
  }
  // the range a..b as numbers, smaller first, with the texts in the same order: { lo, hi, a, b }, or null
  async function rangeNums(a, b) {
    const nums = await limitNums(a, b);
    if (nums.length !== 2 || !nums.every(isFinite) || nums[0] === nums[1]) return null;
    return nums[0] < nums[1] ? { lo: nums[0], hi: nums[1], a, b } : { lo: nums[1], hi: nums[0], a: b, b: a };
  }
  // "x from −2 to 2", "x from 0 to 2.5 and from 3 to 4" for a note
  const partsText = (parts) => parts.slice(0, 3).map((p) => p.a + tr('t.to.3a59c4', ' to ', ' 〜 ') + p.b).join(tr('t.and.4f4133', ' and ', '、')) + (parts.length > 3 ? '…' : '');
  const realNote = (two, parts) => (two ? trf('t.only-where-both-functions.edfe73', 'Only where both functions have real values: x from {0}', '2 つの関数に実数の値がある x = {0} の部分だけで計算しました', partsText(parts))
    : trf('t.only-where-the-function-has.5fb435', 'Only where the function has real values: x from {0}', '関数に実数の値がある x = {0} の部分だけで計算しました', partsText(parts)));
  const noRealText = () => tr('t.there-are-no-real-values.335fcc', 'There are no real values between a and b', 'a と b の間に実数の値がありません');
  const infiniteText = () => tr('t.the-length-is-infinite-in.6c2a51', 'The length is infinite in this range (the curve goes to infinity)', 'この範囲では長さが無限大です（曲線が無限に伸びています）');

  // an expression worked out, with the points the engine names as "x != …" in its warnings (where
  // it divides by zero: the ends of a circle, the corner of the heart at 0): { text, points }, or null
  // (worked out exactly: with the setting "auto" the derivative of the heart's lower half came with
  // 10-digit decimals, 1 − 0.7071067812 × √(|x|), which is not real a little before x = 2)
  // (null: no such text; ((2.2.1, PG-4) undefined: the engine gave no answer in time or at all, which revArc does not keep)
  async function symInfo(expr) {
    let r = await Bridge.send('calc', { expr, opts: iOpts({ approx: 'exact' }), timeout: 4000 });
    let k = kindOf(r);
    if (k.kind === 'absent' || k.kind === 'novalue') { r = await Bridge.send('calc', { expr, opts: iOpts(), timeout: 4000 }); k = kindOf(r); }
    if (k.kind === 'absent') return undefined;
    if ((k.kind !== 'value' && k.kind !== 'form') || String(k.first).includes('=') || /δ\(/.test(k.text)) return null; // ((2.3.0, NG-262) "√(5) / 2 = 0.5 × √(5)" is one value in two forms, not an equation: the line x/2 had no length)
    return { text: k.first, points: k.notAt.slice() };
  }
  // ((2.3.0, NG-269) the range of a line that has real values in a part of it only, as r = √(cos 2θ): the ends of that part (real: true), not those of the
  // first and the last sample in it, of which 3 digits were right
  async function curveRange(C, range) {
    if (C.xs[0] !== null && C.xs[C.xs.length - 1] !== null) return range;
    const es = (C.kind === 'polar' ? [C.r] : [C.x, C.y]).map((e) => `(${QalcCore.vars.asX(e, 't')})`), [a, b] = range.map((t) => normalizeExpr.typed(String(t)));
    const rp = await iOpts.inRad(() => realParts(es, a, b, C.ts[0], C.ts[C.ts.length - 1]));
    return rp && rp.parts.length === 1 ? Object.assign([rp.parts[0].a, rp.parts[0].b], { real: true }) : range;
  }
  // The length of a parametric or polar line, or the area inside it, by numbers: { v } or { inf: true }; null: found (the engine's value, NaN: none) agrees
  // with the drawn line, or there is nothing better. es: r, or x and y, in x; a, b: the range; cover: polarCover (the area of a polar line)
  async function curveOwn(C, what, cover, found, es, a, b, expr) {
    if (!C.ts) return null;
    const T = C.ts, n = T.length, polar = C.kind === 'polar', len = what === 'len', on = (i) => C.xs[i] !== null;
    let seen = 0;
    if (!len && polar) seen = cover ? cover.area : NaN;
    else for (let i = 1; i < n; i++) if (on(i) && on(i - 1)) seen += len ? Math.hypot(C.xs[i] - C.xs[i - 1], C.ys[i] - C.ys[i - 1]) : (C.xs[i - 1] * C.ys[i] - C.xs[i] * C.ys[i - 1]) / 2;
    seen = Math.abs(seen);
    // (with a gap or a jump the ends of the parts are those of the samples, right to 3 or 4 digits: always by numbers)
    const near = (v) => Math.abs(v - seen) <= 0.01 * seen;
    if (!isFinite(seen) || C.xs.every((x) => x !== null) && (near(found) || near(numberOr(await askNumber(expr), NaN, () => NaN)))) return null;
    // (in radians, as the line is drawn; in brackets: kept apart from the parts of y = f(x), whose angles are those of the settings)
    return iOpts.inRad(async () => {
      const rp = await realParts(es.map((e) => `(${e})`), a, b, T[0], T[n - 1]), pieces = [], step = (T[n - 1] - T[0]) / (n - 1);
      for (const p of rp ? rp.parts : [{ lo: T[0], hi: T[n - 1], a, b }]) {
        const cuts = [];
        for (const e of es) {
          const r = await Bridge.send('plot', { exprs: [e], min: p.a, max: p.b, steps: 400, var: 'x', opts: sampleOpts(), timeout: 8000 });
          const breaks = r.ok && r.series && r.series[0] && await breaksOf(e, r.series[0].x, r.series[0].y);
          if (!breaks) return null;
          for (const q of breaks) {
            if (!(q.v > p.lo && q.v < p.hi)) continue;
            // (r²/2 has no end where r grows like 1/√θ or faster)
            const g = q.kind === 'pole' && !len ? await valuesAt(e, [q.v + 1e-4, q.v + 1e-6]) : null;
            if (q.kind === 'pole' && (len || !polar || Math.log10(Math.abs(g[1] / g[0])) > 0.97)) return { inf: true }; // num-ok: approx
            cuts.push(q);
          }
        }
        if (len) cuts.push(...await cuspsOf(C, es, p));
        cuts.sort((x, y) => x.v - y.v);
        const at = [{ v: p.lo, text: p.a }].concat(cuts.filter((q, i) => !i || q.v - cuts[i - 1].v > 1e-9), [{ v: p.hi, text: p.b }]);
        for (let i = 0; i + 1 < at.length; i++) {
          // (of each piece what the area is of: the parts of the cover, their ends moved to those of the piece when they are that close)
          for (const [u, v] of !len && polar ? cover.parts : [[at[i].v, at[i + 1].v]]) {
            const s = u < at[i].v + 3 * step ? at[i] : { v: u, text: engineNum(u) }, t = v > at[i + 1].v - 3 * step ? at[i + 1] : { v, text: engineNum(v) };
            if (t.v > s.v) pieces.push([s.text, t.text]);
          }
        }
      }
      let sum = 0, digits = 10;
      for (const [u, v] of pieces) {
        const d = `(((${u}) × 9 + (${v}) × 8) / 17 − x) × 10^(−12)`, slope = (e) => `((${subXY(e, `(x + ${d})`, 'y')}) − (${e})) / (${d})`;
        const F = len ? (polar ? `√((${es[0]})^2 + (${slope(es[0])})^2)` : `√((${slope(es[0])})^2 + (${slope(es[1])})^2)`)
          : polar ? `(${es[0]})^2 / 2` : `((${es[0]}) × ${slope(es[1])} − (${es[1]}) × ${slope(es[0])}) / 2`;
        const r = await integralInPieces(F, u, v);
        if (r && r.inf) return { inf: true };
        if (!r || r.digits < 3) return isFinite(found) ? { v: NaN } : null;
        sum += r.v; digits = Math.min(digits, r.digits);
      }
      return pieces.length ? { v: +Math.abs(sum).toPrecision(digits) } : null; // num-ok: approx
    });
  }
  // where the point of the line C stands still between the ends of p, the tips of a deltoid or an astroid: the speed bends there like |t|, and the integral over it had one digit more than were right (16.0001 for 16)
  async function cuspsOf(C, es, p) {
    const T = C.ts, n = T.length, v = [], out = [];
    for (let i = 1; i < n; i++) v.push(C.xs[i] === null || C.xs[i - 1] === null ? NaN : Math.hypot(C.xs[i] - C.xs[i - 1], C.ys[i] - C.ys[i - 1]) / Math.abs(T[i] - T[i - 1]));
    const top = Math.max(...v.filter(isFinite)), speed = C.kind === 'polar' ? `√((${es[0]})^2 + (diff(${es[0]}, x))^2)` : `√((diff(${es[0]}, x))^2 + (diff(${es[1]}, x))^2)`;
    for (let i = 1; i + 1 < v.length && out.length < 24; i++) {
      if (!(v[i] <= v[i - 1] && v[i] < v[i + 1] && v[i] < top / 20)) continue;
      // (looked at closer twice, 400 steps each time)
      let lo = Math.min(T[i - 1], T[i + 2]), hi = Math.max(T[i - 1], T[i + 2]), at = NaN, low = NaN;
      for (let k = 0; k < 2; k++) {
        const r = await Bridge.send('plot', { exprs: [speed], min: engineNum(lo), max: engineNum(hi), steps: 400, var: 'x', opts: sampleOpts(), timeout: 8000 }), q = r.ok && r.series && r.series[0];
        if (!q || q.x.length < 9) { at = NaN; break; }
        let m = -1; q.y.forEach((y, j) => { if (y !== null && (m < 0 || y < q.y[m])) m = j; });
        if (m < 1 || m > q.x.length - 2) { at = NaN; break; }
        at = q.x[m]; low = q.y[m]; lo = q.x[m - 1]; hi = q.x[m + 1];
      }
      if (at > p.lo && at < p.hi && low < top * 1e-5) out.push({ v: at, text: engineNum(at), kind: 'cusp' });
    }
    return out;
  }
  // √(1 + f′²) between a and b without the derivative, from two values of f close together, the second one towards a point inside. ((2.3.0, NG-263) the
  // engine has no derivative of floor, min and max, and one with δ for sgn: these lines had no length and their solids no surface area)
  function arcByValues(f, a, b) {
    const d = `(((${a}) × 9 + (${b}) × 8) / 17 − x) × 10^(−12)`;
    return `√(1 + (((${subXY(f, `(x + ${d})`, 'y')}) − (${f})) / (${d}))^2)`;
  }
  // whether v can be ∫ F from a to b, by the samples of F: for an exact value of the engine's with no numeric one beside it (∫ sgn(x − 1) from 0 to 3 is 3 for it)
  async function roughly(F, a, b, v) {
    const s = await Bridge.send('plot', { exprs: [F], min: String(a), max: String(b), steps: 400, var: 'x', opts: sampleOpts(), timeout: 8000 }), q = s.ok && s.series && s.series[0];
    if (!q || q.x.length < 9) return false;
    let sum = 0, all = 0;
    for (let i = 1; i < q.x.length; i++) if (q.y[i] !== null && q.y[i - 1] !== null) { const w = (q.x[i] - q.x[i - 1]) / 2; sum += w * (q.y[i] + q.y[i - 1]); all += w * Math.abs(q.y[i] + q.y[i - 1]); }
    return Math.abs(sum - v) <= 0.05 * all;
  }
  // ∫ F from a to b as tsIntegral, cut where F jumps when few digits are right in one piece (|sin 3θ| bends, and its derivative jumps there)
  async function integralInPieces(F, a, b) {
    const r = await tsIntegral(F, a, b);
    if (r && (r.inf || r.digits >= 6)) return r;
    const s = await Bridge.send('plot', { exprs: [F], min: String(a), max: String(b), steps: 400, var: 'x', opts: sampleOpts(), timeout: 8000 }), q = s.ok && s.series && s.series[0];
    const breaks = q && q.x.length && await breaksOf(F, q.x, q.y), w = breaks && breaks.length ? q.x[q.x.length - 1] - q.x[0] : 0;
    const at = w ? [a].concat(breaks.filter((c) => c.v > q.x[0] + w * 1e-9 && c.v < q.x[0] + w * (1 - 1e-9)).map((c) => c.text), [b]) : [];
    if (at.length > 24) return r;
    if (at.length < 3) { const h = await tsIntegral(F, a, b, 'halves'); return h && h.digits > (r ? r.digits : 0) ? h : r; }
    let v = 0, digits = 10;
    for (let i = 0; i + 1 < at.length; i++) { const p = await tsIntegral(F, at[i], at[i + 1]); if (!p || p.inf) return p; v += p.v; digits = Math.min(digits, p.digits); }
    return { v, digits };
  }
  // the length of the curve of f from a to b: ∫ √(1 + f′²) dx. 1.9.3: cut at the points inside the
  // range where √(1 + f′²) is infinite (the rule needs a smooth integrand inside: the heart has a
  // corner at x = 0); { inf: true } when the length is infinite
  async function curveLength(f, a, b, lo, hi) {
    const s = await symInfo(`√(1 + (diff(${f}, x))^2)`);
    if (s === undefined) return null;
    const L = s && await arcText(s.text, f), cuts = [];
    if (isFinite(lo) && isFinite(hi)) {
      // ((2.3.0, NG-257) a curve with a pole inside has no end: until then the length of tan(x) from 0 to 2 was "≈ 4,300")
      const r = await Bridge.send('plot', { exprs: [f], min: String(a), max: String(b), steps: 400, var: 'x', opts: sampleOpts(), timeout: 8000 });
      const breaks = r.ok && r.series && r.series[0] && await breaksOf(f, r.series[0].x, r.series[0].y);
      if (breaks && breaks.some((q) => q.kind === 'pole' && q.v > lo && q.v < hi)) return { inf: true };
      if (breaks) for (const q of breaks) if (q.v > lo + (hi - lo) * 1e-12 && q.v < hi - (hi - lo) * 1e-12) cuts.push({ v: q.v, text: q.text });
      for (const p of new Set(s ? s.points : [])) {
        const v = numberOr(await askNumber(p), NaN, () => null);
        if (v === null) return null; // ((NG-301) whether the curve goes to infinity there is not known: no length, not one over the gap)
        if (!(v > lo + (hi - lo) * 1e-12 && v < hi - (hi - lo) * 1e-12) || cuts.some((c) => Math.abs(c.v - v) < 1e-12 * Math.max(1, Math.abs(v)))) continue;
        cuts.push({ v, text: /^[−-]?\d+(\.\d+)?$/.test(p) ? (niceNumber(v) || p) : p });
      }
      cuts.sort((x, y) => x.v - y.v);
    }
    const bounds = [a].concat(cuts.map((c) => c.text), [b]), pieces = [];
    for (let i = 0; i + 1 < bounds.length; i++) {
      const num = await integralInPieces(L || arcByValues(f, bounds[i], bounds[i + 1]), bounds[i], bounds[i + 1]);
      if (num && num.inf) return { inf: true };
      const ex = L ? await exactIntegral(`integrate(${L}, ${bounds[i]}, ${bounds[i + 1]})`, cuts.length ? 3000 : 6000) : null;
      const val = bestValue(num || !ex || await roughly(L, bounds[i], bounds[i + 1], ex.v) ? ex : null, num ? num.v : NaN, num ? num.digits : 10);
      if (!val) return null;
      pieces.push(val);
    }
    return sumValues(pieces);
  }
  // 2D: the length of the curve, or the perimeter of the region between two functions (both curves
  // and the vertical sides at a and b, which are 0 when the curves meet there, as for a circle).
  // 1.9.3: only where the functions have real values (on each such part of the range)
  async function computeLength() {
    if (P.fresh()) return; // ((2.2.1, WW-5) a graph made with other settings is drawn again first, and this is worked out again at its end
    const U = P.areaUI, f = P.series[Number(U.f1.value)];
    if (!f) return;
    P.fits.made(1);
    const a = normalizeExpr.typed(U.a.value), b = normalizeExpr.typed(U.b.value);
    if (!a || !b) { U.len.textContent = tr('t.enter-the-range-of-x-a-and-b.cc12e6', 'Enter the range of x (a and b)', 'x の範囲（a と b）を入れてください'); return; }
    const g = areaG(), key = areaKey();
    // (1.12.0: the length follows the range by itself, so an older run that ends later must not
    // write over the newer one; until 1.11.0 it was calculated only with the button)
    const gen = U.lenGen.next(), live = () => U.lenGen.current(gen) && areaKey() === key;
    U.len.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    U.lenKey = ''; P.lenExpr = ''; showAreaMode();
    const fail = (text) => { if (!live()) return; U.len.textContent = text || tr('t.could-not-calculate-the.5d33d6', 'Could not calculate the length', '長さを計算できませんでした'); U.lenKey = key; };
    // the integral for the input field: the curve, or both curves and the vertical sides
    const arc = (e) => `integrate(√(1 + (diff(${e}, x))^2), ${a}, ${b})`;
    const lenExpr = g ? `${arc(f.expr)} + ${arc(g.expr)} + ${subXY(`abs((${f.expr}) − (${g.expr}))`, '(' + a + ')', 'y')} + ${subXY(`abs((${f.expr}) − (${g.expr}))`, '(' + b + ')', 'y')}` : arc(f.expr);
    const rn = await rangeNums(a, b);
    let parts = [{ a, b, lo: NaN, hi: NaN }], clipped = false;
    if (rn) {
      parts = [rn];
      const rp = await realParts(g ? [f.expr, g.expr] : [f.expr], rn.a, rn.b, rn.lo, rn.hi);
      if (rp && !rp.parts.length) return fail(noRealText());
      if (rp) { parts = rp.parts; clipped = rp.clipped; }
    }
    const lfs = [], lgs = [], sides = [];
    for (const p of parts) {
      const lf = await curveLength(f.expr, p.a, p.b, p.lo, p.hi);
      if (!lf || lf.inf) return fail(lf && infiniteText());
      lfs.push(lf);
      if (!g) continue;
      const lg = await curveLength(g.expr, p.a, p.b, p.lo, p.hi);
      if (!lg || lg.inf) return fail(lg && infiniteText());
      lgs.push(lg);
      for (const x of [p.a, p.b]) {
        const e = subXY(`abs((${f.expr}) − (${g.expr}))`, '(' + x + ')', 'y');
        const n = numberOr(await askNumber(e), NaN, () => NaN);
        if (!isFinite(n)) {
          const t = await Bridge.send('calc', { expr: e, opts: iOpts({ approx: 'approx', precision: 12 }), timeout: 1500 });
          const k = kindOf(t);
          return fail(k.kind === 'absent' ? Bridge.noAnswer(k.why) : k.kind === 'value' && k.text.includes('∞') ? infiniteText() : '');
        }
        const side = bestValue(await exactIntegral(e, 3000), n);
        if (side && Math.abs(side.v) > 1e-12) sides.push(side);
      }
    }
    const lf = await sumValues(lfs);
    if (!live()) return;
    const onGraph = (name, val) => { U.lenShown = true; U.lenKey = key; P.lenExpr = lenExpr; showAreaMode(); if (P.area) { P.area.lenText = shortValue(name, val.text); draw(); } };
    const note = () => { if (clipped) U.len.append(el('div', { class: 'form-hint', text: realNote(!!g, parts) })); };
    if (!g) { U.lenText = shownValue(lf); U.lenName = tr('t.length-of-the-curve.bce23c', 'Length of the curve', '曲線の長さ'); U.len.textContent = ''; showResult(U.len, tr('t.length-of-the-curve.4ca670', 'Length of the curve ', '曲線の長さ ') + valueShown(shownValue(lf), 'graph', 'len')); note(); onGraph(tr('t.length.3bade3', 'Length', '長さ'), lf); return; }
    const lg = await sumValues(lgs);
    const total = await sumValues(lfs.concat(lgs, sides));
    if (!live()) return;
    U.len.textContent = '';
    U.lenText = shownValue(total); U.lenName = tr('t.perimeter.329d3a', 'Perimeter', '周の長さ');
    showResult(U.len, tr('t.perimeter.8bae5a', 'Perimeter ', '周の長さ ') + valueShown(shownValue(total), 'graph', 'len'));
    onGraph(tr('t.perimeter.329d3a', 'Perimeter', '周の長さ'), total);
    // (the parts with the digits of the graph and the decimal sign of the number format, as the total)
    U.len.append(el('div', { class: 'form-hint', text: tr('t.curves.7d4170', 'Curves: ', '曲線：') + valueShown(shownValue(lf), 'graph', 'len').replace(/^= /, '') + ' + ' + valueShown(shownValue(lg), 'graph', 'len').replace(/^= /, '') +
      (sides.length ? tr('t.with-the-vertical-sides-at-a.dd9b1e', ', with the vertical sides at a and b', '、a と b の縦の辺を含む') : '') }));
    note();
  }

