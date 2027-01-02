  // ------------------------------------------ solids of revolution (2D graph, 1.11.0)
  // The region of the area tools (between f and g, or between f and the x axis, x from a to b)
  // turned once around an axis: the x axis, the y axis, y = k or x = k. The volume and the area of
  // the surface of the solid: exact when the engine can integrate each piece, else numeric with the
  // digits that can be trusted.
  // A horizontal axis y = k: each slice x of the region is the interval of y between f and g; turned,
  // it is the ring of the distances from the axis r ≤ ρ ≤ R (washers): V = π∫(R² − r²) dx. A slice
  // that crosses the axis gives the disk of the larger distance (r = 0): the two sides turned are one
  // solid, and the part where they overlap counts once.
  // A vertical axis x = k: the slices are the distances ρ from the axis. The region on each side of
  // the axis gives an interval of y at ρ (the side on the left is mirrored, x → 2k − x); the solid is
  // the union of the two turned (shells): V = 2π∫ρ m(ρ) dρ, m the length of the union of the
  // intervals.
  // The range is cut where the curves that make R and r (or the ends of the intervals) change: each
  // piece is then smooth, and the engine can often integrate it exactly.
  const REV_AXES = [['x', tr('t.x-axis.9ea187', 'x axis', 'x 軸')], ['y', tr('t.y-axis.47d535', 'y axis', 'y 軸')], ['h', 'y = k'], ['v', 'x = k']];
  // "(k)" in a sum, and "x − k" (only "x" when k is 0)
  const revParen = (t) => (/^[\d.]+$|^[\p{L}π]+(\^\d+)?$/u.test(t) ? t : '(' + t + ')');
  const revMinus = (e, k) => (k === '0' ? e : `${revParen(e)} − ${revParen(k)}`);
  // x^2 as x² in a text that is read (not one that is calculated)
  const revPretty = (t) => String(t).replace(/\^2(?![\d.])/g, '²').replace(/\^3(?![\d.])/g, '³');
  // √(1 + f′²) of a curve, and the points where it is infinite (kept: each curve is asked once)
  const revArcCache = Bridge.fresh.derivedCache('revArc', QalcCore.fresh.SAMPLES);
  // ((2.2.1, WW-5; stage 3, K4) kept for the definitions and the settings of the samples (QalcCore.fresh.SAMPLES): diff(sin(x)) in degrees is
  // π/180 cos(x), and the roots of sin(x) are others
  async function revArc(e) {
    const key = e;
    if (revArcCache.has(key)) return revArcCache.get(key);
    const s = await symInfo(`√(1 + (diff(${e}, x))^2)`);
    // ((2.2.1, PG-4) an answer that did not come is not kept: asked again the next time (until then the surface had no value until a restart)
    if (s === undefined) return null;
    const res = s ? { L: await arcText(s.text, e), points: s.points } : { L: '', points: [] };
    revArcCache.set(key, res);
    if (revArcCache.size > 60) revArcCache.delete(revArcCache.keys().next().value);
    return res;
  }
  // the values of the expressions es (in x) at one point t: [numbers], or null
  const revAt = (es, t) => sumVector('[' + es.map((e) => subXY(e, '(' + t + ')', 'y')).join(', ') + ']', 20);
  // the values of the curves es somewhere inside the piece q, to tell which is above which all along it: { t, m }, or null. ((2.3.0, NG-254) not at the
  // middle alone, where two curves may touch: x² from −1 to 1 around y = −3 had the volume 0, and around x = −3 the volume −4π)
  async function revInside(q, es, apart, valuesOf) {
    let best = null;
    for (const w of [0.5, 0.2893, 0.7621, 0.0317, 0.9683, 0.0013, 0.9987]) {
      const t = q.lo + (q.hi - q.lo) * w, m = await (valuesOf || revAt)(es, engineNum(t));
      if (!m) continue; // (ln|x| has no value in the middle of −1 … 1)
      const near = apart(m).filter((v) => Math.abs(v) <= 1e-9 * Math.max(1, ...m.filter(isFinite).map(Math.abs))).length; // num-ok: index
      if (!best || near < best.near) best = { t, m, near };
      if (!near) break;
    }
    return best;
  }
  // the exact roots of e = 0 that the engine finds (kept), as [{ v, text }]
  const revSolveCache = Bridge.fresh.derivedCache('revSolve', QalcCore.fresh.SAMPLES);
  async function revSolve(e) {
    const key = e;
    if (revSolveCache.has(key)) return revSolveCache.get(key);
    const rs = await Bridge.send('calc', { expr: `solve((${e}) = 0)`, opts: engineOpts.value({ precision: 15, grouping: false }), timeout: 1500 });
    const k = kindOf(rs);
    if (k.kind === 'absent') return []; // ((PG-4) no answer: not kept, the crossings found by secantsolve() this time)
    const res = k.kind === 'value' || k.kind === 'form' ? splitRoots(k.text) : [];
    revSolveCache.set(key, res);
    if (revSolveCache.size > 60) revSolveCache.delete(revSolveCache.keys().next().value);
    return res;
  }
  // the points inside lo..hi where the expressions es (in x) change sign: exact when the engine can
  // solve the equation, else by secantsolve(); [{ v, text }] in order. Values within tol of 0 have no
  // sign (an expression that is 0 all along, as f − g for the two sides of a symmetric region, does
  // not cut the range).
  async function revCuts(es, lo, hi, a, b, seq) {
    const S0 = await revSamplesOf(es, a, b);
    if (!S0) return null;
    const cuts = [], ends = [await P.lineShape.endSamples(es, lo, hi, 1), await P.lineShape.endSamples(es, lo, hi, -1)].filter(Boolean);
    for (let n = 0; n < es.length; n++) {
      const { x, y } = S0[n];
      const scale = Math.max(1e-300, ...y.filter((v) => v !== null && isFinite(v)).map(Math.abs));
      const tol = 1e-9 * Math.max(1, scale);
      // ((2.3.0, NG-247) where the expression breaks (a pole, a jump): a cut there, and no zero looked for across it
      const breaks = await P.lineShape.breaksOf(es[n], x, y);
      if (!breaks) return null;
      if (seq && seq()) return null;
      cuts.push(...breaks);
      let last = -1;
      const br = [];
      for (let i = 0; i < x.length; i++) {
        const v = y[i];
        if (v === null || !isFinite(v)) { last = -1; continue; }
        if (Math.abs(v) <= tol) continue;
        if (last >= 0 && (y[last] < 0) !== (v < 0) && !breaks.some((q) => q.v >= x[last] && q.v <= x[i])) br.push([x[last], x[i]]);
        last = i;
      }
      for (const s of ends) {
        const e = s[n];
        for (let i = 1; i < e.x.length; i++) {
          const [v, w] = [e.y[i - 1], e.y[i]];
          if (!v || !w || !isFinite(v) || !isFinite(w) || (v < 0) === (w < 0)) continue;
          const pq = [Math.min(e.x[i - 1], e.x[i]), Math.max(e.x[i - 1], e.x[i])];
          if (!br.some(([p, q]) => p <= pq[1] && q >= pq[0]) && !breaks.some((q) => q.v >= pq[0] && q.v <= pq[1])) br.push(pq);
        }
      }
      if (!br.length) continue;
      if (br.length > 60) return null; // ((2.3.0, NG-253) no value rather than one with cuts left out: until then the ones after the 24th were)
      const exact = br.length <= 12 ? await revSolve(es[n]) : [];
      for (const [p, q] of br) {
        if (seq && seq()) return null;
        const ex = exact.find((r) => r.v >= p - 1e-12 * Math.max(1, Math.abs(p)) && r.v <= q + 1e-12 * Math.max(1, Math.abs(q)));
        if (ex) { cuts.push({ v: ex.v, text: ex.text }); continue; }
        const r = await Bridge.send('calc', { expr: `secantsolve(${es[n]}, ${engineNum(p)}, ${engineNum(q)})`, opts: engineOpts.value({ precision: 16, approx: 'approx', grouping: false }), timeout: 1500 });
        let v = r.ok && r.result ? Number(numberPart(r.result)) : NaN;
        if (!(v >= p && v <= q)) v = (p + q) / 2;
        cuts.push({ v, text: niceNumber(v) || engineNum(+v.toPrecision(15)) });
      }
    }
    const span = hi - lo;
    return cuts.filter((c) => c.v > lo + span * 1e-10 && c.v < hi - span * 1e-10).sort((p, q) => p.v - q.v)
      .filter((c, i, arr) => i === 0 || c.v - arr[i - 1].v > span * 1e-10);
  }
  // the engine's samples of the expressions es on a..b: for each, { x: [], y: [] } (y null where not real)
  async function revSamplesOf(es, a, b) {
    if (!es.length) return [];
    const r = await Bridge.send('plot', { exprs: es, min: String(a), max: String(b), steps: 400, var: 'x', opts: sampleOpts(), timeout: 8000 });
    if (!r.ok || !Array.isArray(r.series) || r.series.length !== es.length) return null;
    return r.series.map((s) => ({ x: s.x, y: s.y }));
  }
  // the pieces of a range: [{ lo, hi, a, b }] between the cuts
  function revPieces(p, cuts) {
    const bounds = [{ v: p.lo, text: p.a, kind: p.pa ? 'pole' : '' }].concat(cuts, [{ v: p.hi, text: p.b, kind: p.pb ? 'pole' : '' }]), out = [];
    for (let i = 0; i + 1 < bounds.length; i++) out.push({ lo: bounds[i].v, hi: bounds[i + 1].v, a: bounds[i].text, b: bounds[i + 1].text, pa: bounds[i].kind === 'pole', pb: bounds[i + 1].kind === 'pole' });
    return out;
  }
  // ((2.3.0, NG-256) whether ∫ F has no end at an end of the piece p where a curve has a pole: with 15 digits of its place the rule sees a large number, not
  // an infinite one: the area under tan(3x + 0.5) from −1 to 0 was "≈ 22")
  async function poleEndless(F, p) {
    const w = p.hi - p.lo, at = [].concat(p.pa ? [[p.lo, 1]] : [], p.pb ? [[p.hi, -1]] : []);
    for (const [v, s] of at) {
      const m = await revAt([F], engineNum(v + s * w * 1e-4)), n = await revAt([F], engineNum(v + s * w * 1e-6));
      if (m && n && Math.abs(n[0]) > 0 && Math.abs(m[0]) > 0 && Math.log10(Math.abs(n[0] / m[0])) / 2 > 0.97) return true; // num-ok: approx (it grows like 1/x or faster)
    }
    return false;
  }
  // ∫ F from a to b (texts; lo, hi as numbers): exact when the engine can, else numeric; cut at the
  // points where the integrand is infinite (points, from the curve). { text, exact, v, digits } or
  // { inf: true }, or null
  async function revIntegral(F, p, points) {
    if ((p.pa || p.pb) && await poleEndless(F, p)) return { inf: true };
    const cuts = [];
    for (const t of new Set(points || [])) {
      const v = numberOr(await askNumber(t), NaN, () => null);
      if (v === null) return null; // ((NG-301) as curveLength)
      if (!(v > p.lo + (p.hi - p.lo) * 1e-12 && v < p.hi - (p.hi - p.lo) * 1e-12) || cuts.some((c) => Math.abs(c.v - v) < 1e-12 * Math.max(1, Math.abs(v)))) continue;
      cuts.push({ v, text: /^[−-]?\d+(\.\d+)?$/.test(t) ? (niceNumber(v) || t) : t });
    }
    cuts.sort((x, y) => x.v - y.v);
    const bounds = [p.a].concat(cuts.map((c) => c.text), [p.b]), vals = [];
    for (let i = 0; i + 1 < bounds.length; i++) {
      const num = await P.lineShape.integral(F, bounds[i], bounds[i + 1]);
      if (num && num.inf) return { inf: true };
      const ex = await exactIntegral(`integrate(${F}, ${bounds[i]}, ${bounds[i + 1]})`, cuts.length ? 3000 : 6000);
      const val = bestValue(num || !ex || await P.lineShape.roughly(F, bounds[i], bounds[i + 1], ex.v) ? ex : null, num ? num.v : NaN, num ? num.digits : 10);
      if (!val) return null;
      vals.push(val);
    }
    return sumValues(vals);
  }
  // the area between d (f − g) and 0 over the parts [{ lo, hi, a, b }], cut where d changes its sign or breaks: a sum as those of the solids, { inf }, or
  // null. onlyBroken: null when d breaks nowhere
  async function areaByPieces(d, parts, live, onlyBroken) {
    let any = !onlyBroken;
    for (const p of any ? [] : parts) {
      const s = await revSamplesOf([d], p.a, p.b), breaks = s && await P.lineShape.breaksOf(d, s[0].x, s[0].y);
      any = any || !!breaks && breaks.some((q) => q.v > p.lo && q.v < p.hi);
    }
    if (!any || !live()) return null;
    const vals = [];
    for (const p of parts) {
      const cuts = await revCuts([d], p.lo, p.hi, p.a, p.b, () => !live());
      if (!cuts || !live()) return null;
      for (const q of revPieces(p, cuts)) {
        const v = await revIntegral(d, q, []);
        if (!v || !live()) return null;
        if (v.inf) return { inf: true };
        vals.push(v.v < 0 ? { v: -v.v, text: '≈ ' + fmtV(-v.v), exact: '', digits: v.digits || 10 } : v);
      }
    }
    return vals.length ? sumValues(vals) : null;
  }
  // false when the area v is seen not to be the sum of the numeric integrals of |d| over the spans, cut at the crossings of crossIn
  async function areaAgrees(v, d, spans, crossIn, expr) {
    let sum = 0, off = 1e-6;
    for (const p of spans) {
      const at = [p.a].concat(crossIn(p.lo, p.hi), [p.b]);
      for (let i = 0; i + 1 < at.length; i++) {
        const n = i < 9 ? await P.lineShape.integral(d, at[i], at[i + 1]) : null;
        if (!n || n.inf || n.digits < 4) return isFinite(v); else sum += Math.abs(n.v);
        off = Math.max(off, Math.pow(10, 1 - n.digits));
      }
    }
    const near = (x) => Math.abs(sum - x) <= off * Math.abs(sum) + 1e-12; return near(v) || near(((await sumVector(`[${expr}]`, 15)) || [NaN])[0]); // (as decimals: "1 + 1/4" and hexadecimal digits are no numbers here)
  }
  P.areaParts = { byPieces: areaByPieces, agrees: areaAgrees };
  // a value of an expression without x (an end face): { text, exact, v } or null
  async function revConst(e) {
    const num = numberOr(await askNumber(e), NaN, () => NaN);
    if (!isFinite(num)) return null;
    return bestValue(await exactIntegral(e, 3000), num, 10);
  }

  // The solid: { pieces: [{ lo, hi, a, b, vol, surf: [{ e (the curve), w (its distance from the
  // axis) }] }], ends: [expressions of the flat faces or walls], method, three: { exprs, range }, note }
  // or { error }. f, g: expressions (g '0' for the x axis); parts: the parts of the range where they
  // are real; ax: { kind 'h' | 'v', k (text), kv (number) }
  async function revSolid(f, g, parts, ax, seq) {
    return ax.kind === 'h' ? revWashers(f, g, parts, ax, seq) : revShells(f, g, parts, ax, seq);
  }
  // a horizontal axis y = k
  async function revWashers(f, g, parts, ax, seq) {
    const u = revMinus(f, ax.k), v = revMinus(g, ax.k);
    const pieces = [], ends = [];
    let hole = false, cases = new Set(), Rmax = 0;
    for (const p of parts) {
      const cuts = await revCuts([u, v, `(${f}) − (${g})`, `(${u}) + (${v})`], p.lo, p.hi, p.a, p.b, seq);
      if (!cuts) return { error: tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした') };
      const ps = revPieces(p, cuts), first = pieces.length;
      for (const q of ps) {
        if (seq()) return null;
        const inside = await revInside(q, [u, v], ([m1, m2]) => [m1, m2, Math.abs(m1) - Math.abs(m2)]);
        if (!inside) return { error: tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした') };
        const [um, vm] = inside.m, au = Math.abs(um), av = Math.abs(vm);
        const outer = au >= av - 1e-12 * Math.max(1, au) ? 'f' : 'g';
        const R = outer === 'f' ? u : v, Rs = (outer === 'f' ? um : vm) < 0 ? -1 : 1;
        const piece = Object.assign({}, q, { surf: [{ e: outer === 'f' ? f : g, w: Rs < 0 ? `−(${R})` : `(${R})` }] });
        if (um * vm > 0 && Math.abs(au - av) > 1e-12 * Math.max(1, au)) {
          // a washer: the other curve makes the hole
          const r = outer === 'f' ? v : u;
          piece.vol = `π × ((${R})^2 − (${r})^2)`;
          piece.R = R; piece.r = r;
          piece.surf.push({ e: outer === 'f' ? g : f, w: Rs < 0 ? `−(${r})` : `(${r})` });
          hole = true;
        } else if (um * vm > 0) {
          // f and g at the same distance all along this piece (the region is a curve): nothing to turn
          piece.vol = '0'; piece.R = R; piece.r = R; piece.surf = [];
        } else { piece.vol = `π × (${R})^2`; piece.R = R; piece.r = ''; }
        cases.add(piece.R + '|' + piece.r);
        pieces.push(piece);
      }
      // the flat faces at the two ends of the part: rings π (R² − r²)
      for (const [q, t] of [[pieces[first], p.a], [pieces[pieces.length - 1], p.b]]) {
        const e = q.r ? `π × ((${q.R})^2 − (${q.r})^2)` : `π × (${q.R})^2`;
        ends.push(subXY(e, '(' + t + ')', 'y'));
      }
      const sm = await revSamplesOf([u, v], p.a, p.b);
      if (sm) for (const s of sm) for (const y of s.y) if (y !== null && isFinite(y)) Rmax = Math.max(Rmax, Math.abs(y));
    }
    // the 3D view: the solid with the axis along x: z = ±√(R² − y²), and the hole ±√(r² − y²)
    let R3, r3;
    if (cases.size === 1) { R3 = pieces[0].R; r3 = pieces[0].r; }
    else { R3 = `max(abs(${u}), abs(${v}))`; r3 = hole ? `max(0, sgn((${u}) × (${v})) × min(abs(${u}), abs(${v})))` : ''; }
    const exprs = [`√((${R3})^2 − y^2)`, `−√((${R3})^2 − y^2)`].concat(hole && r3 ? [`√((${r3})^2 − y^2)`, `−√((${r3})^2 − y^2)`] : []);
    const lo = parts[0].lo, hi = parts[parts.length - 1].hi, w = r6((Rmax || 1) * 1.08);
    // (its edges from its shape: specRims, 1.12.0 BG09; all its surfaces one solid)
    const three = { exprs, range: [parts[0].a, parts[parts.length - 1].b, '−' + w, w], axis: 'h', rims: { kind: 'h', groups: [exprs.map((e, n) => n)] } };
    const one = cases.size === 1 && pieces.length === 1;
    const method = hole ? tr('t.washers-thin-rings-stacked.0ffa73', 'Washers (thin rings stacked along the axis): V = π∫(R² − r²) dx (R, r: the distances of the outer and the inner curve from the axis)', 'ワッシャー法（穴のあいた薄い円板を軸に沿って重ねる）：V = π∫(R² − r²) dx（R・r：外側・内側の曲線と軸の距離）')
      : tr('t.disks-thin-disks-stacked.0b3878', 'Disks (thin disks stacked along the axis): V = π∫R² dx (R: the distance of the curve from the axis)', '円板の方法（薄い円板を軸に沿って重ねる）：V = π∫R² dx（R：曲線と軸の距離）');
    const simple = async (e) => revPretty(ax.k === '0' ? e : (textOr(await askText(e), '', () => '')) || e);
    const detail = one ? 'R = ' + await simple(pieces[0].R) + (pieces[0].r ? ', r = ' + await simple(pieces[0].r) : '')
      : trf('t.r-and-r-change-at-calculated.ccf972', 'R and r change at {0}: calculated in {1} pieces', 'R と r は x = {0} で替わるので、{1} 個に分けて計算', pieceCuts(pieces, parts), pieces.length);
    return { pieces, ends, method, detail, three, span: [lo, hi], stl: { kind: 'h', u, v, parts } };
  }
  // the inner ends of the pieces, for a note: "0, 1/2"
  const cutSep = () => (toDisplay('0.5').includes(',') ? '; ' : tr('t.x.d3bc9a', ', ', '、')), pieceCuts = (pieces, parts) => pieces.slice(1).map((p) => p.a).filter((t) => !parts.some((q) => q.a === t)).slice(0, 4).map((t) => toDisplay(t)).join(cutSep()); // (D-275: 2.4794 stood in a German text)
  // a vertical axis x = k: the side on the right as it is, the side on the left mirrored
  async function revShells(f, g, parts, ax, seq) {
    const k = ax.k, kv = ax.kv;
    const mirror = k === '0' ? '−x' : `2 × ${revParen(k)} − x`;
    const sides = [];
    const right = parts.filter((p) => p.hi > kv).map((p) => (p.lo >= kv ? p : { lo: kv, hi: p.hi, a: k, b: p.b }));
    const left = [];
    for (const p of parts.filter((q) => q.lo < kv)) {
      const hi = Math.min(p.hi, kv), ht = p.hi > kv ? k : p.b;
      // (not rounded, where it is not a simple number: 0.666666666666667 is a little more than 2/3, and a root has no real value there)
      const other = async (t, v) => niceNumber(v) || ((e, s) => (s && !/\.\d{9}/.test(s) ? s : `(${e})`))(`2 × ${revParen(k)} − ${revParen(t)}`, textOr(await askText(`2 × ${revParen(k)} − ${revParen(t)}`), '', () => ''));
      left.push({ lo: 2 * kv - hi, hi: 2 * kv - p.lo, a: await other(ht, 2 * kv - hi), b: await other(p.a, 2 * kv - p.lo) });
    }
    left.sort((p, q) => p.lo - q.lo);
    if (right.length) sides.push({ name: 'R', f, g, parts: right });
    if (left.length) sides.push({ name: 'L', f: subXY(f, mirror, 'y'), g: subXY(g, mirror, 'y'), parts: left });
    if (!sides.length) return { error: noRealText() };
    // a region that is the same on both sides of the axis: one side alone gives the solid
    if (sides.length === 2 && await revSymmetric(sides)) sides.pop();
    const all = [].concat(...sides.map((s) => s.parts)).sort((p, q) => p.lo - q.lo);
    const X = { lo: all[0].lo, hi: Math.max(...all.map((p) => p.hi)) };
    X.a = all[0].a; X.b = all.find((p) => p.hi === X.hi).b;
    const curves = [].concat(...sides.map((s) => [s.f, s.g]));
    // the cuts: the ends of the sides, and where two of the four curves meet
    const diffs = [];
    for (let i = 0; i < curves.length; i++) for (let j = i + 1; j < curves.length; j++) diffs.push(`(${curves[i]}) − (${curves[j]})`);
    const cuts = await revCuts(diffs, X.lo, X.hi, X.a, X.b, seq);
    if (!cuts) return { error: tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした') };
    const events = [];
    for (const s of sides) for (const p of s.parts) for (const [v, text] of [[p.lo, p.a], [p.hi, p.b]]) if (v > X.lo && v < X.hi) events.push({ v, text });
    const allCuts = cuts.filter((c) => !events.some((e) => Math.abs(e.v - c.v) <= (X.hi - X.lo) * 1e-10)).concat(events).sort((p, q) => p.v - q.v).filter((c, i, arr) => i === 0 || c.v - arr[i - 1].v > (X.hi - X.lo) * 1e-10);
    const rho = k === '0' ? 'x' : `x − ${revParen(k)}`;
    const span = X.hi - X.lo, eps = span * 1e-9;
    const present = (s, t) => s.parts.some((p) => t > p.lo - eps && t < p.hi + eps);
    // the union of the intervals of the sides at t (numbers vals of the curves): [{ lo, hi }] with the curves
    const union = (t, vals, which) => {
      const iv = [];
      sides.forEach((s, n) => {
        if (!which(s)) return;
        const fv = vals[2 * n], gv = vals[2 * n + 1];
        iv.push(fv <= gv ? { lo: [s.f, fv], hi: [s.g, gv] } : { lo: [s.g, gv], hi: [s.f, fv] });
      });
      iv.sort((p, q) => p.lo[1] - q.lo[1]);
      const out = [];
      for (const q of iv) {
        const last = out[out.length - 1];
        if (last && q.lo[1] <= last.hi[1] + 1e-12 * Math.max(1, Math.abs(last.hi[1]))) { if (q.hi[1] > last.hi[1] + 1e-12 * Math.max(1, Math.abs(q.hi[1]))) last.hi = q.hi; }
        else out.push({ lo: q.lo, hi: q.hi });
      }
      return out;
    };
    const lenExpr = (u) => u.map((q) => q.hi[0] + (q.lo[0] === '0' ? '' : ' − ' + revParen(q.lo[0]))).join(' + ');
    // the values of the curves at t, of the sides that are there only (NaN: of the others). ((2.3.0, NG-266) the mirrored side has no real value beyond its
    // range: √(x + 1) from 0 to 4 around x = 1/2 is mirrored to √(2 − x), and the solid could not be calculated)
    const sideVals = async (which, t) => {
      const on = curves.map((e, i) => i).filter((i) => which(sides[i >> 1])), v = await revAt(on.map((i) => curves[i]), t);
      return v && curves.map((e, i) => (on.includes(i) ? v[on.indexOf(i)] : NaN));
    };
    const pieces = [];
    for (const q of revPieces(X, allCuts)) {
      if (seq()) return null;
      const mid = (q.lo + q.hi) / 2;
      if (!sides.some((s) => present(s, mid))) continue;
      // (one number for each two curves of the sides that are there: how far apart they are)
      const here = [].concat(...sides.map((s, n) => (present(s, mid) ? [2 * n, 2 * n + 1] : [])));
      const inside = await revInside(q, curves, (m) => [].concat(...here.map((i, n) => here.slice(n + 1).map((j) => m[i] - m[j]))), (es, t) => sideVals((s) => present(s, mid), t));
      if (!inside) return { error: tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした') };
      const u = union(inside.t, inside.m, (s) => present(s, mid));
      pieces.push(Object.assign({}, q, { vol: `2π × (${rho}) × (${lenExpr(u)})`, h: lenExpr(u), surf: [].concat(...u.map((iv) => [{ e: iv.lo[0], w: rho }, { e: iv.hi[0], w: rho }])) }));
    }
    if (!pieces.length) return { error: noRealText() };
    // the walls: where a side begins or ends away from the axis, the union of the intervals jumps;
    // what is in one of the unions just before and just after but not in both, turned, is a
    // cylinder 2π ρ × its height (both sides can begin or end at the same distance)
    const ends = [], seen = [];
    for (const s of sides) for (const p of s.parts) for (const [t, text] of [[p.lo, p.a], [p.hi, p.b]]) {
      if (Math.abs(t - kv) <= eps || seen.some((x) => Math.abs(x - t) <= eps)) continue;
      seen.push(t);
      const vals = await sideVals((s) => present(s, t), text);
      if (!vals) continue;
      const B = sides.filter((o) => present(o, t - eps * 10)), A = sides.filter((o) => present(o, t + eps * 10));
      const both = sides.filter((o) => B.includes(o) || A.includes(o)), common = B.filter((o) => A.includes(o));
      const all = union(t, vals, (o) => both.includes(o));
      let inter = '0';
      if (common.length) { const u = union(t, vals, (o) => common.includes(o)); if (u.length) inter = lenExpr(u); }
      else if (B.length && A.length) {
        // one side ends where the other begins: what they have in common
        const iv = (o) => { const n = sides.indexOf(o), fv = vals[2 * n], gv = vals[2 * n + 1]; return fv <= gv ? [[o.f, fv], [o.g, gv]] : [[o.g, gv], [o.f, fv]]; };
        const [l1, h1] = iv(B[0]), [l2, h2] = iv(A[0]);
        const lo = l1[1] >= l2[1] ? l1 : l2, hi = h1[1] <= h2[1] ? h1 : h2;
        if (hi[1] > lo[1]) inter = `(${hi[0]}) − (${lo[0]})`;
      }
      if (!all.length) continue;
      ends.push(subXY(`2π × (${rho}) × (${lenExpr(all)}${inter === '0' ? '' : ` − (${inter})`})`, '(' + text + ')', 'y'));
    }
    // the 3D view: the axis is the z axis, ρ = √(x² + y²); the top and the bottom of each side
    // between its distances from the axis (√(min(0, …)) is not real outside them).
    // 1.12.0 (BG09): a region on both sides of the axis is drawn as the union of the two solids, as its
    // volume is: one top (the higher of the two tops where both sides are there) and one bottom (the
    // lower bottom), instead of the two solids drawn over each other, whose equal surfaces (the same
    // bottom on both sides) showed through each other in spots. (When the two sides leave a gap between
    // them at some distance, or their distances from the axis do not meet, each side is drawn alone, as
    // before: no two surfaces are then at the same place.) The edges, the circles at the ends of the
    // distances, come with their heights (specRims), and the surfaces are one solid, in one color.
    const r3 = '√(x^2 + y^2)', exprs = [], N15 = (v) => engineNum(+v.toPrecision(15));
    const sideF = sides.map((s) => {
      const at = s.name === 'R' ? (k === '0' ? r3 : `${revParen(k)} + ${r3}`) : (k === '0' ? '−' + r3 : `${revParen(k)} − ${r3}`);
      const F = subXY(f, at, 'y'), G = subXY(g, at, 'y');
      return { s, T: `max(${F}, ${G})`, B: `min(${F}, ${G})`, a: s.parts[0].lo - kv, b: s.parts[s.parts.length - 1].hi - kv };
    });
    const cutOf = (a, b) => `√(min(0, (${r3} − ${N15(a)}) × (${N15(b)} − ${r3})))`;
    const oneGap = pieces.every((p) => p.surf.length === 2);  // (one interval at every distance)
    const ivs = [];
    if (sideF.length === 2 && oneGap && Math.max(sideF[0].a, sideF[1].a) <= Math.min(sideF[0].b, sideF[1].b)) {
      const [A, B2] = sideF, lo = Math.min(A.a, B2.a), hi = Math.max(A.b, B2.b), cA = Math.max(A.a, B2.a), cB = Math.min(A.b, B2.b);
      const first = A.a <= B2.a ? A : B2, last = A.b >= B2.b ? A : B2;
      const merge = (key, fn) => `if(${r3} < ${N15(cA)}, ${first[key]}, if(${r3} < ${N15(cB)}, ${fn}(${A[key]}, ${B2[key]}), ${last[key]}))`;
      exprs.push(`${merge('T', 'max')} + ${cutOf(lo, hi)}`, `${merge('B', 'min')} + ${cutOf(lo, hi)}`);
      ivs.push([lo, hi], [lo, hi]);
    } else {
      for (const q of sideF) { exprs.push(`${q.T} + ${cutOf(q.a, q.b)}`, `${q.B} + ${cutOf(q.a, q.b)}`); ivs.push([q.a, q.b], [q.a, q.b]); }
    }
    // the heights at the edges: the top and the bottom of the sides there
    const rimSurf = [];
    for (let n = 0; n < exprs.length; n++) rimSurf.push({ iv: [ivs[n]], z: {} });
    for (const rho of [...new Set([].concat(...ivs))]) {
      if (!(rho > 1e-12)) continue;
      const vals = await sideVals((s) => present(s, kv + rho), engineNum(kv + rho));
      if (!vals) continue;
      for (let n = 0; n < exprs.length; n++) {
        const [a, b] = ivs[n];
        if (rho !== a && rho !== b) continue;
        const top = n % 2 === 0, here = sideF.filter((q, m) => (ivs.length === 2 || m === (n >> 1)) && rho >= q.a - 1e-9 * (Math.abs(q.a) + 1) && rho <= q.b + 1e-9 * (Math.abs(q.b) + 1));
        const zs = [];
        for (const q of here) { const m = sides.indexOf(q.s), fv = vals[2 * m], gv = vals[2 * m + 1]; if (isFinite(fv) && isFinite(gv)) zs.push(top ? Math.max(fv, gv) : Math.min(fv, gv)); }
        if (zs.length) rimSurf[n].z[String(rho)] = top ? Math.max(...zs) : Math.min(...zs);
      }
    }
    const w = r6((X.hi - kv) * 1.06);
    const three = { exprs, range: ['−' + w, w, '−' + w, w], axis: 'v', rims: { kind: 'v', groups: [exprs.map((e, n) => n)], surf: rimSurf } };
    const method = tr('t.shells-thin-cylinders-around.5a3303', 'Shells (thin cylinders around the axis): V = 2π∫ρ h dρ (ρ: the distance from the axis, h: the height of the region there)', '殻の方法（薄い円筒を軸のまわりに重ねる）：V = 2π∫ρ h dρ（ρ：軸からの距離、h：その距離での領域の高さ）');
    const one = pieces.length === 1;
    const detail = (one ? 'ρ = ' + revPretty(k === '0' ? rho : (textOr(await askText(rho), '', () => '')) || rho) + ', h = ' + revPretty(pieces[0].h) : trf('t.h-changes-at-calculated-in.dcf0ce', 'h changes at {0}: calculated in {1} pieces', 'h は {0} で替わるので、{1} 個に分けて計算', pieces.slice(1).map((p) => toDisplay(p.a)).slice(0, 4).join(cutSep()), pieces.length))
      + (sides.length === 2 ? tr('t.the-region-is-on-both-sides.7f4b91', ' (the region is on both sides of the axis: the two sides turned make one solid, the overlap counted once)', '（領域が軸の両側にあるので、両側を回した立体の和として、重なりは 1 回だけ数えています）') : '');
    return { pieces, ends, method, detail, three, span: [X.lo, X.hi], stl: { kind: 'v', sides: sideF.map((q) => ({ f: q.s.f, g: q.s.g, a: q.a, b: q.b })), kv } };
  }
  // true when the two sides (the right one and the mirrored left one) are the same region
  async function revSymmetric(sides) {
    const [R, L] = sides;
    if (R.parts.length !== L.parts.length || R.parts.some((p, i) => Math.abs(p.lo - L.parts[i].lo) > 1e-9 * Math.max(1, Math.abs(p.lo)) || Math.abs(p.hi - L.parts[i].hi) > 1e-9 * Math.max(1, Math.abs(p.hi)))) return false;
    const ts = [0.13, 0.31, 0.5, 0.67, 0.89].map((t) => R.parts[0].lo + (R.parts[R.parts.length - 1].hi - R.parts[0].lo) * t);
    for (const t of ts) {
      const v = await revAt([R.f, R.g, L.f, L.g], engineNum(t));
      if (!v) return false;
      const lo1 = Math.min(v[0], v[1]), hi1 = Math.max(v[0], v[1]), lo2 = Math.min(v[2], v[3]), hi2 = Math.max(v[2], v[3]);
      const tol = 1e-10 * Math.max(1, Math.abs(hi1), Math.abs(lo1));
      if (Math.abs(lo1 - lo2) > tol || Math.abs(hi1 - hi2) > tol) return false;
    }
    return true;
  }

  // The shapes of the cross sections (1.12.0, B1): key, name, A(s) for the width s, a picture (□ △ ◠ …),
  // a short label under it; c × s² for all but one's own (the sign of s, where the functions cross, does not matter)
  const SEC_SHAPES = [
    ['sq', tr('t.square.82810c', 'Square', '正方形'), 's^2', '<rect x="9" y="5" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"/>', tr('t.square.82810c', 'Square', '正方形')],
    ['eq', tr('t.equilateral-triangle.482d6a', 'Equilateral triangle', '正三角形'), '√(3)/4 × s^2', '<path d="M6 23 L30 23 L18 3 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>', tr('t.triangle.73d3ae', 'Triangle', '正三角形')],
    ['semi', tr('t.half-disc-the-width-as-its.0ada34', 'Half disc (the width as its diameter)', '半円（底面の幅が直径）'), 'π/8 × s^2', '<path d="M5 22 A13 13 0 0 1 31 22 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>', tr('t.half-disc.e40274', 'Half disc', '半円')],
    ['rect', tr('t.rectangle-of-height-k-s.95659b', 'Rectangle of height k·s', '長方形（高さ k·s）'), 'k × s^2', '<rect x="5" y="11" width="26" height="12" fill="none" stroke="currentColor" stroke-width="2.4"/>', tr('t.rectangle.c15869', 'Rectangle', '長方形')],
    ['rl', tr('t.right-isosceles-triangle-a.d6ea53', 'Right isosceles triangle, a leg on the region', '直角二等辺三角形（脚が底面）'), 's^2/2', '<path d="M7 23 L29 23 L7 3 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>', tr('t.right-leg.4856c5', 'Right, leg', '直角・脚')],
    ['rh', tr('t.right-isosceles-triangle-the.536a79', 'Right isosceles triangle, the hypotenuse on the region', '直角二等辺三角形（斜辺が底面）'), 's^2/4', '<path d="M5 23 L31 23 L18 10 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>', tr('t.right-hyp.2ba51d', 'Right, hyp.', '直角・斜辺')],
    ['own', tr('t.your-own-a-s.5c6262', 'Your own A(s)', '自分の式 A(s)'), '', '<text x="18" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">A(s)</text>', tr('t.your-own.d5d844', 'Your own', '自分の式')]
  ];
  // the volume of the solid whose cross sections across x stand on the region of the area tools:
  // V = ∫ A(s(x)) dx, s = f − g (exact when the engine can integrate it); a > b is the same range
  async function computeSections(auto) {
    if (P.fresh()) return; // ((2.2.1, WW-5) a graph made with other settings is drawn again first, and this is worked out again at its end
    const U = P.areaUI, R = U.rev;
    const seq = R.gen.next(), stale = () => !R.gen.current(seq); R.failText = ''; revLit(R); // ((1.18.3) lit again while it is worked out)
    R.view.hidden = true; R.three = null; R.kErr.textContent = ''; R.outs.textContent = ''; R.method.textContent = ''; R.moreOuts.textContent = ''; R.more.hidden = true;
    R.stlBtn.hidden = true; R.stlSpec = null;
    P.revVolText = ''; P.revAxis = null; draw();
    const fail = (text) => { if (!stale()) { R.go3d = 0; R.msg.textContent = text || tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '立体を計算できませんでした'); R.outs.textContent = ''; revFailed(R, text); } };
    const f = P.series[Number(U.f1.value)];
    if (!f) return fail(tr('t.draw-a-function-first.e8c33b', 'Draw a function first', '先に関数を描いてください'));
    const a = normalizeExpr.typed(U.a.value), b = normalizeExpr.typed(U.b.value);
    if (!a || !b) return fail(tr('t.enter-the-range-of-x-a-and-b.cc12e6', 'Enter the range of x (a and b)', 'x の範囲（a と b）を入れてください'));
    const g = areaG(), ge = g ? g.expr : '0';
    const d = SEC_SHAPES.find((x) => x[0] === R.shape) || SEC_SHAPES[0];
    const s = `((${f.expr}) − (${ge}))`;
    let F;
    if (d[0] === 'own') {
      const own = normalizeExpr.typed(R.ownIn.value);
      // ((2.2.1, GR-16) s wherever it stands alone: 2s and 3s² as 2 s; until then "2s" was refused)
      // ((2.2.1, NG-838) sin s² and ln s² are of s², not of s: put in as a value of x is)
      F = QalcCore.write.substituted(own || '', { s: `abs${s}` });
      if (!own || F === own) return fail(tr('t.enter-a-s-in-s-for-example-s.cb5d4a', 'Enter A(s) in s, for example s^2/2', 'A(s) を s の式で入れてください（例：s^2/2）'));
    } else if (d[0] === 'rect') {
      const kk = normalizeExpr.typed(R.skIn.value), kv = kk ? numberOr(await askNumber(kk), NaN, Bridge.noAnswer) : NaN;
      if (stale()) return;
      if (typeof kv === 'string') return fail(kv); // (NG-303)
      if (!isFinite(kv) || kv <= 0) { R.skIn.setAttribute('aria-invalid', 'true'); return fail(tr('t.enter-a-positive-number-for.a4402d', 'Enter a positive number for k (for example 1/2)', 'k に正の数を入れてください（例：1/2）')); }
      R.skIn.removeAttribute('aria-invalid');
      F = `(${kk}) × ${s}^2`;
    } else F = d[2].replace('s^2', s + '^2');
    R.msg.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    const t0 = clock.now(), limit = Math.max(30, timeLimit() * 2) * 1000, late = () => clock.now() - t0 > limit;
    const rn = await rangeNums(a, b);
    if (stale()) return;
    if (!rn) return fail(tr('t.a-and-b-must-be-two.2210ba', 'a and b must be two different numbers', 'a と b は異なる数にしてください'));
    // (rangeNums puts the smaller end first: a > b is the same solid)
    const rp = await realParts(g ? [f.expr, g.expr] : [f.expr], rn.a, rn.b, rn.lo, rn.hi);
    if (stale()) return;
    if (rp && !rp.parts.length) return fail(noRealText());
    const parts = rp ? rp.parts : [rn];
    const vrow = revRow(R, tr('t.volume.3b18e8', 'Volume', '体積'), 'V = ∫ A(s(x)) dx');
    R.rows = [{ row: vrow, name: tr('t.volume.3b18e8', 'Volume', '体積'), small: 'V = ∫ A(s(x)) dx' }]; // (BG21: for the 3D view)
    const vals = [], vexpr = [];
    // ((2.3.0, NG-256) cut where the curves cross or break: 1/x has no volume over 0, and |s| bends where they cross)
    const cutAt = [];
    for (const p of parts) {
      const c = await revCuts([s], p.lo, p.hi, p.a, p.b, stale);
      if (stale()) return;
      if (!c) return fail();
      cutAt.push(...revPieces(p, c));
    }
    for (const p of cutAt) {
      const v = await revIntegral(F, p, []);
      if (stale()) return;
      if (late()) return fail(tr('t.it-took-too-long-the-time.c9f6ae', 'It took too long (the time limit can be changed in the settings)', '時間がかかりすぎました（制限時間は設定で変えられます）'));
      if (!v) { vrow.val.textContent = tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'); R.msg.textContent = ''; return; }
      if (v.inf) { vrow.val.textContent = tr('t.infinite.1937d7', 'infinite', '無限大'); R.msg.textContent = ''; return; }
      vals.push(v); vexpr.push(`integrate(${F}, ${p.a}, ${p.b})`);
    }
    const V = await sumValues(vals);
    if (stale()) return;
    revShow(vrow, V, vexpr.join(' + '));
    R.msg.textContent = '';
    R.method.textContent = 'V = ∫ A(s(x)) dx,  A(s) = ' + (d[0] === 'own' ? normalizeExpr.typed(R.ownIn.value) : d[0] === 'rect' ? toDisplay(normalizeExpr.typed(R.skIn.value)) + ' × s²' : d[2].replace('s^2', 's²').replace(' × ', '·')) +
      ',  s = ' + revPretty(toDisplay(clip(f.expr, 24))) + (g ? ' − ' + (/^[^+\-−]+$/.test(g.expr.slice(1)) ? revPretty(toDisplay(clip(g.expr, 24))) : '(' + revPretty(toDisplay(clip(g.expr, 24))) + ')') : '') + '\n' + tr('t.the-volume-is-the-sum-of-the.3bbafa', '(the volume is the sum of the thin slices of area A and thickness dx)', '（面積 A、厚さ dx の薄い板を重ねた体積）');
    P.revVolText = shortValue('V', vrow.result); draw();
    // the STL file (D3): the sections lofted; not for a shape of one's own A(s), which has no form
    if (d[0] !== 'own' && V && isFinite(V.v)) {
      const kk = d[0] === 'rect' ? numberOr(await askNumber(normalizeExpr.typed(R.skIn.value)), NaN, () => NaN) : 1;
      if (stale()) return;
      R.stlSpec = { kind: 'sec', f: f.expr, g: g ? g.expr : null, parts, shape: d[0], k: kk, volume: Math.abs(V.v) }; stlShow(R.stlBtn);
    }
    // the 3D view (Pro): the top of the cross sections over the region, z = 0 outside not drawn
    const hiE = g ? `max(${f.expr}, ${ge})` : `max(${f.expr}, 0)`, loE = g ? `min(${f.expr}, ${ge})` : `min(${f.expr}, 0)`;
    const cut = `√(min(0, (y − ${loE}) × (${hiE} − y)))`, w = `(${hiE} − ${loE})`;
    const top = { sq: `${w} + ${cut}`, eq: `√(3) × min(y − ${loE}, ${hiE} − y) + ${cut}`, semi: `√((${w} / 2)^2 − (y − (${hiE} + ${loE}) / 2)^2)`,
      rect: `(${normalizeExpr.typed(R.skIn.value) || '1'}) × ${w} + ${cut}`, rl: `(${hiE} − y) + ${cut}`, rh: `min(y − ${loE}, ${hiE} − y) + ${cut}` }[d[0]];
    if (top) {
      let y0 = Infinity, y1 = -Infinity;
      for (const ser of [f, g].filter(Boolean)) ser.x.forEach((x, i) => { const y = ser.y[i]; if (x >= rn.lo && x <= rn.hi && y !== null && isFinite(y)) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); } });
      if (!g) { y0 = Math.min(y0, 0); y1 = Math.max(y1, 0); }
      if (isFinite(y0) && isFinite(y1) && y1 > y0) {
        const m = (y1 - y0) * 0.06;
        R.three = { exprs: [top, `0 + ${cut}`], range: [engineNum(rn.lo), engineNum(rn.hi), engineNum(r6(y0 - m)), engineNum(r6(y1 + m))] };
        R.view.hidden = false; revReady(R);
      }
    }
  }
  // the part of the area tools for solids of revolution: the axis, the results (tap one to put its
  // integral into the input field or to copy it), the formula used, the 3D view and examples.
  // The axis and k are remembered (qalc.rev)
  function buildRevolution() {
    const saved = store.kept('qalc.rev', null) || {};
    const R = { axis: REV_AXES.some((x) => x[0] === saved.axis) ? saved.axis : 'x', gen: QalcCore.async.latest('revolution'), three: null,
      // 1.12.0 (B1): the kind of solid ('rev' turned around an axis, 'sec' cross sections standing on
      // the region) and the shape of the cross sections, with k of the rectangle and A(s) of one's own
      kind: saved.kind === 'sec' ? 'sec' : 'rev', slices: saved.slices !== false, nSlices: Math.max(1, Math.min(40, Number(saved.n) || 8)), shape: SEC_SHAPES.some((x) => x[0] === saved.shape) ? saved.shape : 'sq',
      sk: typeof saved.sk === 'string' ? saved.sk : '1/2', own: typeof saved.own === 'string' ? saved.own : 's^2/2' };
    const k = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', placeholder: 'k', value: typeof saved.k === 'string' ? saved.k : '−1', 'aria-label': tr('t.k-of-the-axis.f61030', 'k of the axis', '軸の k') });
    const kErr = el('div', { class: 'form-hint warn', role: 'alert' });
    const kRow = el('span', { class: 'rev-k' }, el('span', { class: 'rev-k-lbl', text: 'k =' }), k);
    const btns = REV_AXES.map(([key, label]) => tapButton({ text: label, 'aria-label': tr('t.axis.23e13c', 'Axis: ', '軸：') + label }, () => { if (key !== R.axis) { revUndoable(); setAxis(key); } }));
    const save = () => store.persist('qalc.rev', { axis: R.axis, k: k.value, open: !box.hidden, kind: R.kind, shape: R.shape, sk: skIn.value, own: ownIn.value, slices: !!R.slices, n: R.nSlices });
    const setAxis = (key, quiet) => {
      R.axis = key;
      btns.forEach((b, i) => { const on = REV_AXES[i][0] === key; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      kRow.hidden = key !== 'h' && key !== 'v';
      kRow.firstChild.textContent = key === 'v' ? 'x = k,  k =' : 'y = k,  k =';
      save();
      if (!quiet) computeRevolution();
    };
    k.addEventListener('focus', () => { R.kBefore = revState(); });
    k.addEventListener('change', () => { if (R.kBefore) revUndoable(R.kBefore); save(); computeRevolution(); });
    const msg = el('div', { class: 'area-out', 'aria-live': 'polite' });
    const outs = el('div', { class: 'geo-out rev-out' });
    const method = el('div', { class: 'form-hint rev-method' });
    const moreOuts = el('div', { class: 'geo-out rev-more-out' });
    // B2: the lines of the method in the graph (n slices), and the theorem of Pappus and Guldinus
    const pappus = el('div', { class: 'rev-pappus', 'aria-live': 'polite' });
    const nIn = el('input', { type: 'range', min: '1', max: '40', step: '1', value: String(Math.max(1, Math.min(40, Number(saved.n) || 8))), 'aria-label': tr('t.number-of-lines.77b96f', 'Number of lines', '線の数') });
    const nVal = el('span', { class: 'rev-n-v', text: nIn.value });
    const slicesBtn = tapButton({ class: 'btn rev-slices', 'aria-pressed': 'false', text: tr('t.show-the-method-with-lines.ec7004', 'Show the method with lines', '方法を線で見せる') }, () => { if (!R.slices && !proGate('rev_lines')) return; R.slices = !R.slices; showSlices(); save(); draw(); });
    const nRow = el('label', { class: 'plot-range rev-n' }, el('span', { text: tr('t.lines-n.ca0818', 'Lines n =', '線の数 n =') }), nIn, nVal);
    nIn.addEventListener('input', () => { R.nSlices = Number(nIn.value); nVal.textContent = nIn.value; save(); draw(); });
    const showSlices = () => { slicesBtn.classList.toggle('on', !!R.slices); slicesBtn.setAttribute('aria-pressed', String(!!R.slices)); nRow.hidden = !R.slices; };
    const more = el('details', { class: 'rev-more' }, el('summary', { text: tr('t.more-surface-areas.828d04', 'More: surface areas ▾', '詳しく：表面積 ▾') }), moreOuts);
    // 1.12.0 (D3): the solid saved as an STL file (Pro)
    const stlBtn = tapButton({ class: 'btn stl-btn', text: tr('t.save-as-stl.a6099c', 'Save as STL', 'STL で保存'), hidden: true }, () => { if (R.stlSpec) openStlSheet(R.stlSpec, R.kind === 'sec' ? 'sections' : 'revolution', null); });
    // 1.12.0 (B0): the region turns from 0° to 360° into the solid first (not with "reduce motion"); (BG20)
    // the volume is shown large above the 3D graph, with "← Back to 2D"
    // (BG21: "Volume and surface" in the 3D view shows the values found here, the rows of this solid as they fill)
    const show3d = () => {
      if (!R.three) return;
      if (R.three.model) { curveSolid3d(R); return; } // ((1.18.1) the solid of a line, turned from its outline)
      const rows = R.rows || [];
      openPlot3dWith(R.three.exprs, { range: R.three.range, equal: !R.three.notEqual, res: 61, grow: R.three.axis, rims: R.three.rims, back: { vol: P.revVolText || '' },
        solid: { src: R, title: R.kind === 'sec' ? tr('t.values-of-the-solid-with.0118ab', 'Values of the solid with cross sections', '断面の立体の値') : tr('t.values-of-the-solid-of.5b6f91', 'Values of the solid of revolution', '回転体の値'),
          hint: tr('t.the-values-found-in-make-a.18aec8', 'The values found in "Make a solid" of the 2D graph. Other formulas drawn here are measured as an ordinary 3D graph.', '2D グラフの「立体にする」で出した値です。ここで別の式を描くと、ふつうの 3D グラフとして測れます。'),
          values: () => rows.map((q) => ({ name: q.name, small: q.small, result: q.row.result, expr: q.row.expr, text: q.row.result ? '' : q.row.val.textContent })) } });
    };
    const view = tapButton({ class: 'btn', text: tr('t.view-in-3d.53967f', 'View in 3D', '3D で見る'), hidden: true }, show3d);
    // (BG20, without Pro: after "⟳ 3D", above the results)
    const proRow = tapButton({ class: 'rev-pro-row', hidden: true, 'aria-label': tr('t.turn-it-in-3d-qcalc-pro.f215b1', 'Turn it in 3D (QCalc Pro)', '3D で回して見る（QCalc Pro）') }, () => proPrompt(tr('t.turning-the-solid-in-3d-is-a.af3c16', 'Turning the solid in 3D is a QCalc Pro feature', '3D で回して見るのは QCalc Pro の機能です'), '3d'));
    proRow.append(el('span', { class: 'rev-pro-i', 'aria-hidden': 'true', text: '🧊' }), el('span', { class: 'rev-pro-t', text: tr('t.turn-it-in-3d-qcalc-pro.f215b1', 'Turn it in 3D (QCalc Pro)', '3D で回して見る（QCalc Pro）') }), el('span', { class: 'rev-pro-go', 'aria-hidden': 'true', text: '›' }));
    // one tap: a graph, its range and the axis
    const EX = [
      [tr('t.y-x-x-axis.a4a507', 'y = √x, x axis', 'y = √x・x 軸'), ['√(x)'], [-0.5, 4.5], '0', '4', false, 'x'],
      [tr('t.y-x-and-y-x-y-axis.d473e7', 'y = x and y = x², y axis', 'y = x と y = x²・y 軸'), ['x', 'x^2'], [-0.5, 1.5], '0', '1', true, 'y'],
      [tr('t.sphere.0446c3', 'Sphere', '球'), ['√(4 − x^2)'], [-2.6, 2.6], '−2', '2', false, 'x', true],
      [tr('t.torus.bb0513', 'Torus', 'トーラス'), ['3 + √(1 − x^2)', '3 − √(1 − x^2)'], [-3, 3], '−1', '1', true, 'x', true]
    ];
    const exRow = el('div', { class: 'rev-ex' }, el('span', { class: 'area-lbl', text: tr('t.examples.2b8a0d', 'Examples: ', '例：') }),
      ...EX.map(([label, exprs, range, a, b, between, axis, equal]) => tapButton({ class: 'area-chip', text: label }, () => {
        setAxis(axis, true);
        openPlotWith(exprs, { range, equal: !!equal, area: { a, b, between, rev: true } });
      })));
    // 1.12.0: "Make a solid ▾" holds the kinds of solids made from the shaded region (the solid of
    // revolution now; the solid with known cross sections follows)
    const kRev = tapButton({ text: tr('t.revolution-turned-around-an.f0efb6', 'Revolution (turned around an axis)', '回転体（軸のまわりに回す）') }, () => setKind('rev'));
    const kSec = tapButton({ text: tr('t.cross-sections-shapes.66b2a4', 'Cross sections (shapes standing on the region)', '断面の立体（底面に形を立てる）') }, () => { if (R.kind !== 'sec' && proGate('cross_sections')) setKind('sec'); });
    const kinds = el('div', { class: 'seg mini solid-kinds', role: 'group', 'aria-label': tr('t.kind-of-solid.bee96d', 'Kind of solid', '立体の種類') }, kRev, kSec);
    const axisRow = el('div', { class: 'plot-range' }, el('span', { text: tr('t.axis.160bbf', 'Axis', '軸') }), el('span', { class: 'seg mini rev-axes' }, ...btns), kRow);
    // the shapes of the cross sections: the three common ones as picture buttons, the others under "More ▾"
    const shapeBtn = (key) => {
      const d = SEC_SHAPES.find((x) => x[0] === key);
      const b = tapButton({ class: 'sec-shape', 'aria-label': d[1], title: d[1] }, () => { if (R.shape !== key) { revUndoable(); setShape(key); } });
      b.innerHTML = `<svg viewBox="0 0 36 28" aria-hidden="true">${d[3]}</svg>`;
      b.append(el('span', { text: d[4] }));
      return b;
    };
    const shapeBtns = {};
    for (const [key] of SEC_SHAPES) shapeBtns[key] = shapeBtn(key);
    const skIn = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', value: R.sk, 'aria-label': tr('t.k-of-the-rectangle-height-k.8ad2f0', 'k of the rectangle (height k·s)', '長方形の k（高さ k·s）') });
    const ownIn = el('input', { 'data-bk': 'cfx', inputmode: 'text', autocapitalize: 'off', 'data-fk': 's', spellcheck: 'false', value: R.own, placeholder: 's^2/2', 'aria-label': tr('t.area-a-s-of-one-cross.cace52', 'Area A(s) of one cross section, in s', '断面 1 枚の面積 A(s)（s の式）') });
    for (const inp of [skIn, ownIn]) inp.addEventListener('change', () => { save(); computeRevolution(); });
    // ((2.2.1, stage 3, K4) another number format: k and the cross sections written in it (as they are kept)
    store.onFormat('qalc.rev', () => ({ k: k.value, sk: skIn.value, own: ownIn.value }), (v) => { k.value = v.k; skIn.value = v.sk; ownIn.value = v.own; });
    const secMore = el('details', { class: 'sec-more' }, el('summary', { text: tr('t.more-shapes.918dc5', 'More shapes ▾', '詳しく：ほかの形 ▾') }),
      el('div', { class: 'sec-shapes' }, shapeBtns.rect, shapeBtns.rl, shapeBtns.rh, shapeBtns.own),
      el('label', { class: 'plot-range' }, el('span', { text: tr('t.rectangle-k.2fadfe', 'Rectangle: k =', '長方形：k =') }), skIn),
      el('label', { class: 'plot-range' }, el('span', { text: 'A(s) =' }), ownIn));
    const secRow = el('div', { class: 'sec-row' },
      el('div', { class: 'sec-shapes', role: 'group', 'aria-label': tr('t.shape-of-the-cross-sections.ebd29e', 'Shape of the cross sections', '断面の形') }, shapeBtns.sq, shapeBtns.eq, shapeBtns.semi), secMore,
      el('div', { class: 'form-hint', text: tr('t.each-cross-section-stands-on.bbd79c', 'Each cross section stands on the region across x (s: its width, the upper function − the lower one).', '断面は x 軸に垂直に、底面（色の付いた部分）の上に立ちます（s：底面の幅 ＝ 上の関数 − 下の関数）。') }));
    const setShape = (key, quiet) => {
      R.shape = key;
      for (const [kk, b] of Object.entries(shapeBtns)) { b.classList.toggle('on', kk === key); b.setAttribute('aria-pressed', String(kk === key)); }
      if (['rect', 'rl', 'rh', 'own'].indexOf(key) >= 0) secMore.open = true;
      save();
      if (!quiet) { computeRevolution(); draw(); }
    };
    const setKind = (kind, quiet) => {
      R.kind = kind;
      kRev.classList.toggle('on', kind === 'rev'); kSec.classList.toggle('on', kind === 'sec');
      kRev.setAttribute('aria-pressed', String(kind === 'rev')); kSec.setAttribute('aria-pressed', String(kind === 'sec'));
      axisRow.hidden = kind !== 'rev'; secRow.hidden = kind !== 'sec'; exRow.hidden = kind !== 'rev'; slicesRow.hidden = kind !== 'rev' || !(P.series && P.series.length); pappus.hidden = kind !== 'rev';
      save();
      if (!quiet) { computeRevolution(); }
    };
    const slicesRow = el('div', { class: 'rev-slices-row' }, slicesBtn, nRow);
    // (1.12.0, D7: the digits of the results; feature/screen-digits: set with ⋯ of the graph, the shared digits)
    digRuns.add(() => { if (!box.hidden) { if (R.kind === 'sec') computeSections(); else computeRevolution(); } });
    const fxHint = el('div', { class: 'form-hint', text: tr('t.the-shaded-region-between.530077', 'The shaded region (between the two functions chosen above, x from a to b) is turned once around the axis. Where the region is on both sides of the axis, the solid is the one both sides make together: the part where they overlap counts once.', '色の付いた部分（上で選んだ 2 つの関数の間、x = a 〜 b）を軸のまわりに 1 回転させた立体です。領域が軸の両側にあるときは、両側を回した立体を合わせたもの（重なる部分は 1 回だけ）です。') });
    // ((1.18.1) a parametric or polar line: which one (when there are several), and what is turned)
    const curveSel = el('select', { 'aria-label': tr('t.line-to-turn.c75cef', 'Curve to turn', '回す線') });
    curveSel.addEventListener('change', () => { R.curveIdx = Number(curveSel.value) || 0; computeRevolution(); });
    const curveRow = el('div', { class: 'plot-range rev-curve-row', hidden: true }, el('span', { text: tr('t.line.ea9676 (curve)', 'Line', '線') }), curveSel);
    const curveHint = el('div', { class: 'form-hint rev-curve-hint', hidden: true, text: tr('t.the-region-of-the-line-is.b76661', 'The region of the curve is turned once around the axis: for an open curve, the region between it and the axis; for a closed curve, the region inside it (if it is on both sides of the axis, the half on one side: the side that holds the other when folded). Tap an axis to turn around it.', '線の領域を軸のまわりに 1 回転させた立体です。開いた線は軸との間、閉じた線は内側（軸の両側にあるときは片側の半分：折り返すともう片側が入る側）。軸をタップすると、回す軸が変わります。') });
    const box = el('div', { class: 'rev-box' }, kinds, curveRow, axisRow, secRow,
      kErr, proRow, msg, outs, method, pappus, slicesRow, more, view, stlBtn, exRow,
      fxHint, curveHint);
    box.hidden = true;
    const toggle = tapButton({ class: 'btn area-toggle rev-toggle', text: tr('t.make-a-solid.56e8f5', 'Make a solid ▾', '立体にする ▾'), 'aria-expanded': 'false' }, () => {
      // ((1.18.1, found by the search for buttons that do nothing) nothing that can be turned (no line, or only implicit ones): it says
      // why and stays closed, as ⟳ 3D; until then the box opened below the other boxes, out of sight, with the two buttons lit). Opened
      // by the tool "Solid of revolution (graph)" (R.open), it opens: the graph may still be on its way
      if (box.hidden && !R.opening && !canTurn()) { toast(noFnReason(true), 4000); return; }
      if (box.hidden && !proGate('revolution')) return;
      box.hidden = !box.hidden; toggle.classList.toggle('on', !box.hidden); toggle.setAttribute('aria-expanded', String(!box.hidden)); save();
      if (box.hidden) { R.gen.next(); R.go3d = 0; proRow.hidden = true; }
      revToggled(!box.hidden);
      if (!box.hidden) revHint();
    });
    Object.assign(R, { box, toggle, kinds, k, kErr, kRow, msg, outs, moreOuts, more, method, pappus, view, proRow, show3d, stlBtn, setAxis, setKind, setShape, skIn, ownIn, open: () => { if (box.hidden) { R.opening = true; try { toggle.click(); } finally { R.opening = false; } } },
      curveSel, curveRow, curveHint, fxHint, slicesRow, curveIdx: 0 });
    // (NG-618) open or not first: the three below save, and the box still closed was saved over one left open (closed from the second start on)
    box.hidden = !saved.open;
    showSlices();
    setAxis(R.axis, true);
    setShape(R.shape, true);
    setKind(R.kind, true);
    if (saved.open) { toggle.classList.add('on'); toggle.setAttribute('aria-expanded', 'true'); }
    return R;
  }
  // The theorem of Pappus and Guldinus (1.12.0, B2): when the region is on one side of the axis, its
  // area A and the distance d of its centroid from the axis give V = 2π d A, which is shown with the
  // integral's value beside it; on both sides it cannot be used, and the line says why.
  async function revPappus(R, f, g, parts, ax, V, stale) {
    const fe = f.expr, ge = g ? g.expr : '0', k = ax.k;
    // the side of the axis: from the drawn values of the region's curves
    let below = false, above = false;
    for (const s of [f, g].filter(Boolean)) s.x.forEach((x, i) => {
      const y = s.y[i];
      if (y === null || !isFinite(y) || !parts.some((p) => x >= p.lo && x <= p.hi)) return;
      const t = ax.kind === 'h' ? y - ax.kv : x - ax.kv, eps = 1e-9 * Math.max(1, Math.abs(ax.kv));
      if (t < -eps) below = true; else if (t > eps) above = true;
    });
    if (!g && ax.kind === 'h') { if (ax.kv > 0) below = true; else if (ax.kv < 0) above = true; } // (the x axis is a side of the region)
    if (ax.kind === 'v') parts.forEach((p) => { if (p.lo < ax.kv - 1e-12) below = true; if (p.hi > ax.kv + 1e-12) above = true; });
    const head = tr('t.pappus-guldinus-theorem.8240f8', 'Pappus–Guldinus theorem: ', 'パップス・ギュルダンの定理：');
    if (below && above) { R.pappus.textContent = head + tr('t.cannot-be-used-because-the.343739', 'cannot be used, because the region is on both sides of the axis (the two sides overlap when turned)', '使えません。領域が軸の両側にあるためです（回すと両側が重なります）'); return; }
    // A = ∫|f − g| dx; d A = ∫ |(f − k)² − (g − k)²| / 2 dx (axis along x) or ∫ |x − k| |f − g| dx (axis up)
    const area = `abs((${fe}) − (${ge}))`;
    const mom = ax.kind === 'h' ? `abs(((${fe}) − ${revParen(k)})^2 − ((${ge}) − ${revParen(k)})^2) / 2` : `abs(x − ${revParen(k)}) × abs((${fe}) − (${ge}))`;
    const As = [], Ms = [];
    for (const p of parts) {
      const a1 = await revIntegral(area, p, []), m1 = await revIntegral(mom, p, []);
      if (stale()) return;
      if (!a1 || !m1 || a1.inf || m1.inf) return;
      As.push(a1); Ms.push(m1);
    }
    const A = await sumValues(As), M = await sumValues(Ms);
    if (stale() || !(A.v > 0)) return;
    const d = M.v / A.v, Vp = 2 * Math.PI * d * A.v, same = Math.abs(Vp - V) <= 1e-7 * Math.max(1, Math.abs(V));
    R.pappus.textContent = head + 'A = ' + valueShown(clip(A.text, 30), 'solid', 'area', true) + ',  d = ' + valueShown(fmtV(+d.toPrecision(9)), 'solid', 'len', true) + ',  V = 2π d A ≈ ' + valueShown(fmtV(+Vp.toPrecision(10)), 'solid', 'vol', true) +
      (same ? tr('t.the-same-as-the-integral.4448e2', '  ✓ the same as the integral', '  ✓ 積分の値と一致') : '');
  }
  // a row of the results: its name, the formula in small letters, the value; tapping it offers to put
  // the integral into the input field or to copy the result
  function revRow(R, name, small) {
    const val = el('span', { class: 'geo-val', text: '…' });
    const row = { val, expr: '', result: '' };
    row.node = tapButton({ class: 'geo-row' }, async () => {
      if (!row.expr) return;
      resultSheet({ title: name, expr: row.expr, shown: valueShown(row.result, 'solid', row.kind || 'vol'), value: { ask: row.expr, near: true } });
    });
    row.node.append(el('span', { class: 'geo-name' }, name, small ? el('small', { text: small }) : ''), val);
    R.outs.append(row.node);
    return row;
  }
  // (1.12.0, D7: the number after ≈ with the digits set: a volume, or a surface area for the rows of the surfaces;
  // feature/screen-digits: the place "solid" of the shared digits, recommended as the graph's area: 8 significant digits)
  const revShow = (row, val, expr) => {
    row.result = val.text.indexOf('≈ ') === 0 ? val.text : '= ' + val.text;
    row.val.textContent = ''; showResult(row.val, valueShown(row.result, 'solid', row.kind || 'vol')); row.expr = expr;
  };
  // ---- (1.18.1, the owner's report of 11-30 20:58) solids of parametric and polar lines. Until 1.18.0 "Make a solid" and
  // "⟳ 3D" took the functions y = f(x) only: with r = 1 + cos(θ) the button lit and the axis showed, and nothing was
  // calculated or said. Now, with no function drawn, the solid is made from a parametric or polar line: an open line turns
  // the region between it and the axis (as y = f(x): its parts on both sides both count); a closed line on one side of
  // the axis, the region inside it; a closed line on both sides, by the rule of y = f(x) (at each place along the axis
  // the solid reaches as far as the farther side): the half on the side that holds the other when folded across the
  // axis (either one for a line symmetric about it, as the cardioid around the x axis); when neither holds the other,
  // the two together, from the drawn line (≈). The volume along the line (the line integral of Green's theorem):
  // V = π|∫ u² w′ dt| over the part turned (u: the distance from the axis, w: the place along it; the axis adds 0), exact
  // when the engine can (8π/3 for the cardioid). The region and its mirror image are drawn in 2D, its volume in the
  // corner as for y = f(x), and the solid is turned in 3D (QCalc Pro) from the outline of the region. Cross sections stay
  // for y = f(x); an implicit line cannot be turned (it is said).
  const revCurves = () => (P.curves || []).filter((C) => (C.kind === 'param' || C.kind === 'polar') && (C.xs || []).some((x) => x !== null));
  const canTurn = () => !!((P.series && P.series.length) || revCurves().length);
  // why there is nothing to work on (no function: a parametric or polar line, only implicit lines, or nothing drawn)
  function noFnReason(forSolid) {
    const cs = P.curves || [];
    if (cs.some((C) => C.kind === 'param' || C.kind === 'polar')) {
      return forSolid ? tr('t.the-parametric-or-polar-line.94c690', 'The parametric or polar curve has no points in its range: check the range', '媒介変数・極座標の線に、範囲の中の点がありません。範囲を確かめてください') : tr('t.for-a-parametric-or-polar.06b55d', 'For a parametric or polar curve, its length and the area inside it are in its row under the graph (Length, Area). "Make a solid" turns it around an axis.', '媒介変数・極座標の線の長さと囲む面積は、グラフの下の線の行（長さ・面積）で出せます。「立体にする」で軸のまわりに回せます。');
    }
    if (cs.length) {
      return forSolid ? tr('t.an-implicit-line-cannot-be.23bb69', 'An implicit curve cannot be turned into a solid: draw y = f(x), or a parametric or polar curve', '陰関数の線は立体にできません。y = f(x)、媒介変数、極座標の線を描いてください')
        : tr('t.the-area-tools-are-for-lines.8fb39f', 'The area tools are for curves y = f(x): an implicit curve has none', '面積の道具は y = f(x) の線に使えます（陰関数の線には使えません）');
    }
    return forSolid ? tr('t.draw-a-line-first-y-f-x-or-a.5f4360', 'Draw a curve first: y = f(x), or a parametric or polar curve', '先に線を描いてください（y = f(x)、媒介変数、極座標）') : tr('t.draw-a-function-first.e8c33b', 'Draw a function first', '先に関数を描いてください');
  }
  // the parts of the box shown for a line (no function drawn) or for functions
  function syncCurveMode() {
    const U = P.areaUI, R = U && U.rev;
    if (!R || !R.curveRow) return;
    const cm = !(P.series && P.series.length);
    revLit(R); // (the lines drawn again: lit only when one can be turned and its solid could be made)
    if (U.common) U.common.hidden = cm;
    R.curveRow.hidden = !cm || revCurves().length < 2;
    R.slicesRow.hidden = cm || R.kind !== 'rev';
    R.fxHint.hidden = cm; R.curveHint.hidden = !cm;
    if (cm) { R.more.hidden = !R.curveMore; R.pappus.textContent = ''; } // ((1.18.2) the surface areas of the solid of the line, once it has them)
  }
  // the expressions of a line in the engine's x (its parameter t or θ): the place along the axis w and the signed
  // distance from it u
  function curveSolidExprs(C, ax) {
    const sub = (e) => QalcCore.vars.asX(e, 't');
    const X = C.kind === 'polar' ? `(${sub(C.r)}) × cos(x)` : `(${sub(C.x)})`, Y = C.kind === 'polar' ? `(${sub(C.r)}) × sin(x)` : `(${sub(C.y)})`;
    const k = ax.k === '0' ? '' : ' − ' + revParen(ax.k);
    return ax.kind === 'h' ? { u: Y + k, w: X } : { u: X + k, w: Y };
  }
  // a number and a text worked out with the angle in radians (the parameter of a line), whatever the settings say
  async function radValue(expr) {
    const r = await Bridge.send('calc', { expr: String(expr), opts: engineOpts.value({ angle: 'rad', approx: 'approx', precision: 20, grouping: false, fraction: 'decimal' }), timeout: 3000 });
    return numberOr(numberOf(kindOf(r)), NaN, () => NaN); // (no number, and no answer: the solid is "could not be calculated")
  }
  async function radText(expr) {
    const r = await Bridge.send('calc', { expr: String(expr), opts: engineOpts.value({ angle: 'rad', approx: 'exact', grouping: false, base: 10 }), timeout: 4000 });
    const k = kindOf(r);
    return (k.kind === 'value' || k.kind === 'form') && !/diff|∂/.test(k.text) ? k.first : '';
  }
  // The region turned, from the drawn points of the line: { kind ('open': between the line and the axis, 'inside': a
  // closed line on one side, 'half': the half of a closed line on one side, 'union': the two halves together), side,
  // uw (its outline: [w, u], u signed, the axis joining the pieces), ends ([{ a, b }]: the ends of the parts of the
  // parameter turned, { t, text } or a crossing of the axis to refine { t, lo, hi, ulo, uhi }), sum (π Σ u² Δw along
  // them: the volume from the drawn line, its sign the direction), vol (for 'union'), sides (the two halves' volumes) }
  // or { error }
  function curveSolidShape(C, ax, range) {
    const T = [], W = [], U = [];
    let seen = false, ended = false, gap = false, first = -1, last = -1;
    for (let i = 0; i < C.xs.length; i++) {
      const x = C.xs[i], y = C.ys[i];
      if (x === null || !isFinite(x) || !isFinite(y)) { if (seen) ended = true; continue; }
      if (ended) gap = true;
      if (!seen) first = i;
      seen = true; last = i;
      T.push(C.ts[i]);
      if (ax.kind === 'h') { W.push(x); U.push(y - ax.kv); } else { W.push(y); U.push(x - ax.kv); }
    }
    if (gap) return { error: tr('t.the-line-has-gaps-no-real.c13436', 'The curve has gaps (no real values in a part of its range): it cannot be turned into a solid', '線に切れ目があります（範囲の一部で実数の値がありません）。立体にできません') };
    const n = T.length;
    if (n < 4) return { error: tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした') };
    let w0 = Infinity, w1 = -Infinity, um = 0;
    for (let i = 0; i < n; i++) { w0 = Math.min(w0, W[i]); w1 = Math.max(w1, W[i]); um = Math.max(um, Math.abs(U[i])); }
    const size = Math.max(w1 - w0, um) || 1, eps = size * 1e-9;
    if (um <= eps) return { error: tr('t.the-line-lies-on-the-axis.66b2b5', 'The curve lies on the axis: turning it makes no solid', '線が軸の上にあるので、回しても立体になりません') };
    // the ends of the range as written (0 and 2π), when the line has values there
    const endA = { t: T[0], text: range && (first === 0 || range.real) ? range[0] : '' }, endB = { t: T[n - 1], text: range && (last === C.xs.length - 1 || range.real) ? range[1] : '' };
    const seg = (i, j) => (U[i] * U[i] + U[j] * U[j]) / 2 * (W[j] - W[i]);
    if (!closedCurve(C)) {
      // an open line: the region between it and the axis, as y = f(x); it must go one way along the axis
      let dir = 0;
      for (let i = 1; i < n; i++) {
        const d = W[i] - W[i - 1];
        if (Math.abs(d) <= eps) continue;
        const sg = d > 0 ? 1 : -1;
        if (dir && sg !== dir) return { error: tr('t.the-line-goes-back-along-the.91dc25', 'The curve goes back along the axis, so the region between it and the axis is not clear. Turn a closed curve, or a curve that goes one way along the axis.', '線が軸に沿って行ったり来たりするので、線と軸の間の領域が決まりません。閉じた線か、軸に沿って一方向に進む線を回してください。') };
        dir = sg;
      }
      let sum = 0;
      for (let i = 1; i < n; i++) sum += seg(i - 1, i);
      const uw = W.map((w, i) => [w, U[i]]).concat([[W[n - 1], 0], [W[0], 0]]);
      // ((1.18.2) the surface area, 2π∫|u| ds: the parts of the parameter where the line is on one side of the axis, cut where it
      // crosses the axis (refined later, as the ends of the arcs of a closed line), with the sign of u there; a part on the axis
      // adds nothing. The flat faces at the ends: π u² where the line ends away from the axis)
      const surf = [];
      let from = endA, li = -1, ls = 0;
      for (let i = 0; i < n; i++) {
        const si = U[i] > eps ? 1 : U[i] < -eps ? -1 : 0;
        if (!si) continue;
        if (ls && si !== ls) {
          const cut = i === li + 1 ? { t: T[li] + (T[i] - T[li]) * U[li] / (U[li] - U[i]), lo: T[li], hi: T[i], ulo: U[li], uhi: U[i] } : { t: T[Math.round((li + i) / 2)] };
          surf.push({ a: from, b: cut, s: ls });
          from = cut;
        }
        li = i; ls = si;
      }
      surf.push({ a: from, b: endB, s: ls });
      // (a line that goes over itself, along a part across the axis and back: the volume is the same, its surface is not clear)
      return { kind: 'open', side: 0, uw, ends: [{ a: endA, b: endB }], sum: Math.PI * sum, surf, faces: [Math.abs(U[0]) > eps, Math.abs(U[n - 1]) > eps], noSurf: overlapShare(C) > 0.01 };
    }
    // ((1.18.3, the owner's report of 12-01 14:04: x = cos t, y = sin 2t, an 8) a line that crosses itself only on the axis is cut
    // there into loops, each a closed line turned as before (below); crossing itself anywhere else, the region is not clear
    const crossErr = { error: tr('t.the-line-crosses-itself-so.79323f', 'The curve crosses itself, so the region inside it is not clear', '線が自分自身と交わるため、内側の領域が決まりません') };
    const cross = selfCrossings(C), tolA = size * 2e-3;
    if (cross === null) return crossErr;
    if (cross.length && !cross.every((p) => Math.abs((ax.kind === 'h' ? p.y : p.x) - ax.kv) <= tolA)) return crossErr;
    const onAxis = cross.map((p) => (ax.kind === 'h' ? p.x : p.y));
    // (crossing itself and going over itself too, as the rose r = cos(2θ) through the origin: it crosses itself, as before)
    if (cross.length && overlapShare(C) > 0.01) return crossErr;
    // ((1.18.2) a closed line that goes over itself, as (|cos t|, sin t), up a half circle and back down it: no crossing is found, and
    // the inside was not clear (its volume "could not be calculated"))
    if (overlapShare(C) > 0.01) return { error: tr('t.the-line-goes-over-itself-so.af4782', 'The curve goes over itself, so the region inside it is not clear', '曲線が自分自身と重なるため、内側の領域が決まりません') };
    // a closed line: its points around (the last one is the first again)
    const m = Math.hypot(W[n - 1] - W[0], U[n - 1] - U[0]) <= size * 1e-6 ? n - 1 : n;
    const sgn = (v) => (v > eps ? 1 : v < -eps ? -1 : 0), s = U.slice(0, m).map(sgn);
    // the crossings of the axis: between two points on its two sides, or at a point on it between them (not a touch)
    const roots = [];
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m;
      if (s[i] && s[j] && s[i] !== s[j]) { const f = U[i] / (U[i] - U[j]); roots.push({ pos: i + f, w: W[i] + f * (W[j] - W[i]), lo: i, hi: j }); continue; }
      if (s[i] || !s[(i - 1 + m) % m]) continue;
      let prev = 0, next = 0;
      for (let k = 1; k < m && !prev; k++) prev = s[(i - k + m) % m];
      for (let k = 1; k < m && !next; k++) next = s[(i + k) % m];
      if (prev && next && prev !== next) roots.push({ pos: i, w: W[i], at: i, lo: (i - 1 + m) % m, hi: (i + 1) % m });
    }
    const tOf = (i) => T[i];
    // a crossing as an end of a part of the parameter: refined later (bracketed by the points before and after it)
    const rootEnd = (r) => {
      if (r.at !== undefined && r.at === 0) return endA;
      const lo = r.lo, hi = r.hi;
      const tlo = tOf(lo), thi = hi < lo ? tOf(hi) + (T[n - 1] - T[0]) : tOf(hi);
      return { t: r.at !== undefined ? T[r.at] : tlo + (thi - tlo) * (r.pos - lo), lo: tlo, hi: thi, ulo: U[lo], uhi: U[hi], at: r.at };
    };
    if (!roots.length) {
      // on one side of the axis: the region inside the line
      let sum = 0;
      for (let i = 0; i < m; i++) sum += seg(i, (i + 1) % m);
      const side = s.find((x) => x) || 1;
      return { kind: 'inside', side, uw: W.slice(0, m).map((w, i) => [w, U[i]]), ends: [{ a: endA, b: endB }], sum: Math.PI * sum };
    }
    // the arcs between the crossings, around; each on one side
    const arcs = [];
    for (let q = 0; q < roots.length; q++) {
      const r0 = roots[q], r1 = roots[(q + 1) % roots.length];
      const idx = [];
      let i = Math.floor(r0.pos) + 1;
      const stop = r1.pos <= r0.pos ? r1.pos + m : r1.pos;
      for (let k = i; k < stop - 1e-9; k++) idx.push(k % m);
      if (!idx.length) continue;
      const side = idx.map((k) => s[k]).find((x) => x) || 0;
      if (!side) continue;
      let sum = 0;
      const pts = [[r0.w, 0]].concat(idx.map((k) => [W[k], U[k]]), [[r1.w, 0]]);
      for (let k = 1; k < pts.length; k++) sum += (pts[k - 1][1] ** 2 + pts[k][1] ** 2) / 2 * (pts[k][0] - pts[k - 1][0]);
      // the part of the parameter: across the end of the range when the arc goes round it
      const a = rootEnd(r0), b = rootEnd(r1);
      const ends = r1.pos > r0.pos || r1.pos === 0 ? [{ a, b: r1.pos === 0 ? endB : b }] : [{ a, b: endB }, { a: endA, b }];
      arcs.push({ side, pts, sum, ends, q });
    }
    const sides = {};
    for (const sd of [1, -1]) {
      const A = arcs.filter((x) => x.side === sd);
      sides[sd] = { arcs: A, sum: A.reduce((t, x) => t + x.sum, 0) };
    }
    const segsOf = (A) => { const out = []; for (const x of A) for (let k = 1; k < x.pts.length; k++) out.push([x.pts[k - 1], x.pts[k]]); return out; };
    const at = (S, c) => {
      const d = [];
      for (const [p, q] of S) if ((p[0] <= c && q[0] > c) || (q[0] <= c && p[0] > c)) d.push(Math.abs(p[1] + (q[1] - p[1]) * (c - p[0]) / (q[0] - p[0])));
      d.sort((x, y) => x - y);
      const iv = [];
      if (d.length % 2) { iv.push([0, d[0]]); for (let k = 1; k + 1 < d.length; k += 2) iv.push([d[k], d[k + 1]]); } else for (let k = 0; k + 1 < d.length; k += 2) iv.push([d[k], d[k + 1]]);
      return iv;
    };
    const measure = (iv) => iv.reduce((t, [a, b]) => t + b * b - a * a, 0);
    const union = (iv) => { const o = []; for (const [a, b] of iv.slice().sort((x, y) => x[0] - y[0])) { if (o.length && a <= o[o.length - 1][1]) o[o.length - 1][1] = Math.max(o[o.length - 1][1], b); else o.push([a, b]); } return o; };
    const N = 600, tol = um * um * 1e-3;
    const places = Array.from({ length: N + 1 }, (_, j) => w0 + (w1 - w0) * (1 - Math.cos(Math.PI * (j + 0.5) / (N + 1))) / 2); // (more near the ends)
    // π ∫ (the measure of the union of the regions of the segment lists Ss) dw
    const volOf = (Ss) => { let v = 0, pc = null, pm = 0; for (const c of places) { const mu = measure(union(Ss.flatMap((S) => at(S, c)))); if (pc !== null) v += (c - pc) * (mu + pm) / 2; pc = c; pm = mu; } return Math.PI * v; };
    // the side of a closed line on both sides that holds the other when folded (1, −1), or 0
    const holdSide = (S1, S2) => {
      let h1 = true, h2 = true;
      for (const c of places) { const i1 = at(S1, c), i2 = at(S2, c), mu = measure(union(i1.concat(i2))); if (mu > measure(i1) + tol) h1 = false; if (mu > measure(i2) + tol) h2 = false; }
      return h1 ? 1 : h2 ? -1 : 0;
    };
    if (onAxis.length) {
      // ((1.18.3) the loops: the two crossings of the axis at each crossing of the line with itself, and the line cut there into
      // cycles of arcs; each loop as a closed line (inside it on one side, or the half that holds the other); the solid is that of
      // the loops together: loops apart (the 8 around the x axis) add their volumes, a loop that the others hold (the two loops of the
      // 8 around the y axis make the same solid) is left out; other overlaps: the two together from the drawn line, ≈)
      let cycles = [roots.map((r, q) => q)];
      for (const w of onAxis) {
        const pair = roots.map((r, q) => [q, Math.abs(r.w - w)]).filter(([, d]) => d <= tolA).map(([q]) => q);
        if (pair.length !== 2) return crossErr;
        const c = cycles.find((cy) => cy.includes(pair[0]) && cy.includes(pair[1]));
        if (!c) return crossErr;
        const i0 = Math.min(c.indexOf(pair[0]), c.indexOf(pair[1])), i1 = Math.max(c.indexOf(pair[0]), c.indexOf(pair[1]));
        cycles = cycles.filter((x) => x !== c).concat([c.slice(i0, i1), c.slice(i1).concat(c.slice(0, i0))]);
      }
      const loops = [];
      for (const cy of cycles) {
        const A = arcs.filter((x) => cy.includes(x.q));
        if (!A.length) continue;
        const pos = A.filter((x) => x.side === 1), neg = A.filter((x) => x.side === -1);
        let side = pos.length ? 1 : -1;
        if (pos.length && neg.length) { side = holdSide(segsOf(pos), segsOf(neg)); if (!side) return { kind: 'union', side: 0, uw: W.slice(0, m).map((w, i) => [w, U[i]]), ends: [], sum: 0, vol: volOf([segsOf(arcs)]) }; }
        const chosen = pos.length && neg.length ? (side === 1 ? pos : neg) : A;
        const sum = chosen.reduce((t, x) => t + x.sum, 0);
        loops.push({ arcs: chosen, side, sum, segs: segsOf(chosen), vol: Math.PI * Math.abs(sum) });
      }
      if (!loops.length) return crossErr;
      // the loops that make the solid, the largest first: each one that adds to the solid of those before it
      const volU = volOf(loops.map((L) => L.segs)), use = [];
      let have = 0;
      for (const L of loops.slice().sort((x, y) => y.vol - x.vol)) {
        const v = volOf(use.concat([L]).map((x) => x.segs));
        if (v - have > volU * 2e-3) { use.push(L); have = v; }
      }
      const added = use.reduce((t, L) => t + volOf([L.segs]), 0);
      if (Math.abs(added - volU) > volU * 2e-3) return { kind: 'union', side: 0, uw: W.slice(0, m).map((w, i) => [w, U[i]]), ends: [], sum: 0, vol: volU };
      const uw = [];
      for (const L of use) for (const x of L.arcs) for (const pnt of x.pts) uw.push(pnt);
      return { kind: 'loops', side: use[0].side, uw, loops: loops.length, used: use.length, sum: use.reduce((t, L) => t + L.vol, 0),
        ends: use.flatMap((L) => L.arcs.flatMap((x) => x.ends.map((e) => Object.assign({ sg: L.sum < 0 ? -1 : 1, side: L.side }, e)))) };
    }
    if (!sides[1].arcs.length || !sides[-1].arcs.length) {
      const sd = sides[1].arcs.length ? 1 : -1;
      return { kind: 'inside', side: sd, uw: W.slice(0, m).map((w, i) => [w, U[i]]), ends: [{ a: endA, b: endB }], sum: Math.PI * sides[sd].sum };
    }
    // on both sides: at each place w along the axis, the distances where each side's arcs cross it, and the region of
    // that side there (from the axis outwards, inside after an odd number of crossings beyond); the two folded together
    const S1 = segsOf(sides[1].arcs), S2 = segsOf(sides[-1].arcs);
    let holds1 = true, holds2 = true, vol = 0, prevC = null, prevM = 0;
    for (let j = 0; j <= N; j++) {
      // (more places near the ends, where the region narrows)
      const c = w0 + (w1 - w0) * (1 - Math.cos(Math.PI * (j + 0.5) / (N + 1))) / 2;
      const i1 = at(S1, c), i2 = at(S2, c), mu = measure(union(i1.concat(i2)));
      if (mu > measure(i1) + tol) holds1 = false;
      if (mu > measure(i2) + tol) holds2 = false;
      if (prevC !== null) vol += (c - prevC) * (mu + prevM) / 2;
      prevC = c; prevM = mu;
    }
    const sd = holds1 ? 1 : holds2 ? -1 : 0;
    if (!sd) return { kind: 'union', side: 0, uw: W.slice(0, m).map((w, i) => [w, U[i]]), ends: [], sum: 0, vol: Math.PI * vol };
    // the half on the side that holds the other: its arcs, joined along the axis
    const uw = [];
    for (const x of sides[sd].arcs) for (const pnt of x.pts) uw.push(pnt);
    return { kind: 'half', side: sd, uw, ends: sides[sd].arcs.flatMap((x) => x.ends), sum: Math.PI * sides[sd].sum, sides: [Math.PI * Math.abs(sides[1].sum), Math.PI * Math.abs(sides[-1].sum)] };
  }
  // an end of a part of the parameter as a text: the range as written, or a crossing of the axis refined (regula falsi,
  // Illinois) and read as a round number or a multiple of π when it is one; { text, v } or null
  async function curveEnd(e, u) {
    if (e.text) { const v = await radValue(normalizeExpr(e.text)); return isFinite(v) ? { text: normalizeExpr(e.text), v } : null; }
    let t = e.t;
    if (e.lo !== undefined && e.ulo * e.uhi < 0) {
      let a = e.lo, b = e.hi, fa = e.ulo, fb = e.uhi;
      for (let i = 0; i < 60 && Math.abs(b - a) > 1e-14 * Math.max(1, Math.abs(b)); i++) {
        const c = b - fb * (b - a) / (fb - fa), fc = await radValue(subXY(u, engineNum(c), 'y'));
        if (!isFinite(fc)) return null;
        if (fc === 0) { a = b = c; break; }
        if (fc * fb < 0) { a = b; fa = fb; } else fa /= 2;
        b = c; fb = fc;
      }
      t = b;
    }
    return { text: niceNumber(t) || engineNum(t), v: t };
  }
  // the solid of a parametric or polar line (with "Make a solid" open and no function drawn)
  async function computeCurveSolid(auto) {
    const U = P.areaUI, R = U.rev;
    const seq = R.gen.next(), stale = () => !R.gen.current(seq); R.failText = ''; revLit(R); // ((1.18.3) lit again while it is worked out)
    R.view.hidden = true; R.three = null; R.curveModel = null; R.kErr.textContent = ''; R.k.removeAttribute('aria-invalid'); R.outs.textContent = ''; R.method.textContent = '';
    R.stlBtn.hidden = true; R.stlSpec = null; R.moreOuts.textContent = ''; R.curveMore = false; R.more.hidden = true; R.pappus.textContent = ''; P.revVolText = ''; P.area = null;
    const fail = (text) => { if (stale()) return; R.go3d = 0; P.revCurve = null; R.msg.textContent = text || tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした'); R.outs.textContent = ''; R.moreOuts.textContent = ''; R.curveMore = false; R.more.hidden = true; draw(); revFailed(R, text); };
    const list = revCurves();
    // (the row of the line: which one, when there are several)
    R.curveSel.textContent = '';
    list.forEach((C, i) => R.curveSel.append(el('option', { value: String(i), text: clip(toDisplay(C.text), 30) })));
    if (R.curveIdx >= list.length) R.curveIdx = 0;
    R.curveSel.value = String(R.curveIdx || 0);
    syncCurveMode();
    if (!list.length) { P.revAxis = null; return fail(noFnReason(true)); }
    if (R.kind === 'sec') { P.revAxis = null; return fail(tr('t.cross-sections-stand-on-a.6e55be', 'Cross sections stand on a region between curves y = f(x). For a parametric or polar curve, choose Revolution.', '断面の立体は、y = f(x) の線の間の領域に立てます。媒介変数・極座標の線は「回転体」を選んでください。')); }
    const C = list[R.curveIdx || 0];
    let k = '0', kv = 0;
    if (R.axis === 'h' || R.axis === 'v') {
      k = normalizeExpr.typed(R.k.value);
      { const n = k ? numberOr(await askNumber(k), NaN, Bridge.noAnswer) : NaN; if (stale()) return; if (typeof n === 'string') return fail(n); kv = n; } // (NG-303)
      if (!k || !isFinite(kv)) {
        R.kErr.textContent = tr('t.enter-a-number-for-k-for.011e9a', 'Enter a number for k (for example −1 or 1/2)', 'k に数を入れてください（例：−1、1/2）');
        R.k.setAttribute('aria-invalid', 'true');
        P.revAxis = null; P.revCurve = null; draw();
        return fail(' ');
      }
    }
    const ax = { kind: R.axis === 'x' || R.axis === 'h' ? 'h' : 'v', k, kv };
    P.revAxis = { kind: ax.kind, v: kv };
    const range = await P.lineShape.curveRange(C, tRange(C.kind)); if (stale()) return;
    const sh = curveSolidShape(C, ax, range);
    if (sh.error) { P.revCurve = null; draw(); return fail(sh.error); }
    P.revCurve = Object.assign({ ax, color: C.color }, sh);
    draw();
    const pv = C.kind === 'polar' ? 'θ' : 't';
    const vrow = revRow(R, tr('t.volume.3b18e8', 'Volume', '体積'), 'π|∫u² dw|');
    R.rows = [{ row: vrow, name: tr('t.volume.3b18e8', 'Volume', '体積'), small: 'π|∫u² dw|' }];
    R.msg.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    const method = tr('t.along-the-line-v-u-dw-u-the.2a6699', 'Along the curve: V = π|∫u² dw| (u: the distance of the curve from the axis, w: the place along the axis; Green\'s theorem, the same as π∫R² dx for y = f(x))', '線に沿って：V = π|∫u² dw|（u：線と軸の距離、w：軸に沿った位置。グリーンの定理で、y = f(x) の π∫R² dx と同じ）');
    const what = sh.kind === 'open' ? tr('t.the-region-between-the-line.bf0a6a', 'The region between the curve and the axis', '線と軸の間の領域')
      : sh.kind === 'inside' ? tr('t.the-region-inside-the-line.dc5d40', 'The region inside the curve (on one side of the axis)', '線が囲む領域（軸の片側）')
      : sh.kind === 'union' ? tr('t.the-line-is-on-both-sides-of.830b64', 'The curve is on both sides of the axis, and the two sides cross when folded: the two together, from the drawn curve', '線が軸の両側にあり、折り返すと両側が交わるので、両側を合わせたもの（描いた線から）')
      : sh.kind === 'loops' ? (sh.used < sh.loops ? tr('t.the-line-crosses-itself-on.3b72bd', 'The curve crosses itself on the axis: cut there into loops, each turned; the loops make the same solid, which is counted once', '線が軸の上で自分と交わるので、そこで輪に分けて輪ごとに回しました。輪が同じ立体になるので、1 つだけ数えます')
        : tr('t.the-line-crosses-itself-on.9d61a4', 'The curve crosses itself on the axis: cut there into loops, each turned, the solids added', '線が軸の上で自分と交わるので、そこで輪に分けて輪ごとに回し、立体を足しました'))
      : tr('t.the-line-is-on-both-sides-of.7e8076', 'The curve is on both sides of the axis: the half on one side, which holds the other side when folded', '線が軸の両側にあるので、片側の半分（折り返すともう片側が入る側）');
    if (sh.kind === 'union') {
      revShow(vrow, { text: '≈ ' + fmtV(+sh.vol.toPrecision(4)), exact: '', v: sh.vol, digits: 4 }, String(+sh.vol.toPrecision(4)));
      R.msg.textContent = '';
      R.method.textContent = method + '\n' + what;
      P.revVolText = shortValue('V', vrow.result); draw();
      // ((1.18.2) its surface: which parts of the line are outside the solid is not worked out for the two sides together; the row
      // stays, with why)
      const su = curveSurfRows(R, false);
      su.srow.val.textContent = noSurfText();
      R.rows = R.rows.slice(0, 1).concat(su.rows);
      if (R.go3d || R.asked) { R.go3d = 0; R.msg.textContent = tr('t.the-3d-view-is-not-made-for.e659e0', 'The 3D view is not made for this region', 'この領域は 3D で見られません'); if (R.asked && clock.now() - R.asked < 60000) toast(R.msg.textContent, 4000); R.asked = 0; }
      return;
    }
    const t0 = clock.now(), limit = Math.max(30, timeLimit() * 2) * 1000, late = () => clock.now() - t0 > limit;
    const ex = curveSolidExprs(C, ax);
    iRad++;
    try {
      const dw = await radText(`diff(${ex.w}, x)`);
      if (stale()) return;
      if (!dw) return fail();
      // (the direction: the integral is taken with the sign that makes the volume positive)
      // ((1.18.3) a loop of a line crossing itself on the axis has its own direction: sg on its parts)
      const Fof = (q) => ((q.sg ? q.sg < 0 : sh.sum < 0) ? '−' : '') + `π × (${ex.u})^2 × (${dw})`;
      const parts = [];
      for (const e of sh.ends) {
        const a = await curveEnd(e.a, ex.u), b = await curveEnd(e.b, ex.u);
        if (stale()) return;
        if (!a || !b) return fail();
        if (b.v - a.v <= 1e-12 * Math.max(1, Math.abs(a.v))) continue;
        parts.push({ a: a.text, b: b.text, lo: a.v, hi: b.v, sg: e.sg, side: e.side });
      }
      if (!parts.length) return fail();
      const vals = [], vexpr = [];
      for (const q of parts) {
        const F = Fof(q), v = await revIntegral(F, q, []);
        if (stale()) return;
        if (late()) return fail(tr('t.it-took-too-long-the-time.c9f6ae', 'It took too long (the time limit can be changed in the settings)', '時間がかかりすぎました（制限時間は設定で変えられます）'));
        if (!v) { vrow.val.textContent = tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'); R.msg.textContent = ''; return; }
        if (v.inf) { vrow.val.textContent = tr('t.infinite.1937d7', 'infinite', '無限大'); R.msg.textContent = ''; return; }
        vals.push(v); vexpr.push(`integrate(${F}, ${q.a}, ${q.b})`);
      }
      const V = await sumValues(vals);
      if (stale()) return;
      revShow(vrow, V, vexpr.join(' + '));
      R.msg.textContent = '';
      R.method.textContent = method + '\n' + what + tr('t.x.ceca32', ': ', '：') + parts.map((q) => pv + ' = ' + toDisplay(q.a) + ' 〜 ' + toDisplay(q.b)).join(tr('t.x.d3bc9a', ', ', '、'));
      P.revVolText = shortValue('V', vrow.result); draw();
      // ((1.18.2, the owner's report in the closed test of 1.18.1: the volume only, no surface area) the rows of the surface area,
      // made before the 3D view takes the rows of the solid; filled below
      const su = curveSurfRows(R, sh.kind === 'open');
      R.rows = R.rows.slice(0, 1).concat(su.rows);
      const waitText = sh.noSurf ? noSurfText() : tr('t.calculating.c57377', 'Calculating…', '計算中…');
      for (const q of su.rows) q.row.val.textContent = waitText;
      // the 3D view (QCalc Pro): the solid turned from the outline of the region, folded across the axis
      R.curveModel = { Q: sh.uw.map(([w, u]) => [w, Math.abs(u)]), lying: ax.kind === 'h' };
      R.three = { model: true };
      R.view.hidden = false; revReady(R);
      if (sh.noSurf) { solidRefresh(R); return; }
      // The surface area: the line turned, S = 2π∫|u| ds, over the parts of the line that bound the solid: all of an open line (cut
      // where it crosses the axis, u changing sign), of a closed line on one side, and of the half turned (the other half, folded,
      // is inside the solid: the small loop of the cardioid around the y axis is not counted). ds = √(r² + r′²) dθ for a polar
      // line, √(x′² + y′²) dt for a parametric one. Exact when the engine can, else numeric (as for y = f(x)).
      const bad = (text) => { if (stale()) return; for (const q of su.rows) q.row.val.textContent = text; solidRefresh(R); };
      const speed = await curveSpeed(C);
      if (stale()) return;
      if (!speed) return bad(tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'));
      let pieces = parts.map((q) => Object.assign({}, q, { s: q.side || sh.side }));
      if (sh.kind === 'open') {
        pieces = [];
        for (const e of sh.surf) {
          const a = await curveEnd(e.a, ex.u), b = await curveEnd(e.b, ex.u);
          if (stale()) return;
          if (!a || !b) return bad(tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'));
          if (b.v - a.v <= 1e-12 * Math.max(1, Math.abs(a.v))) continue;
          pieces.push({ a: a.text, b: b.text, lo: a.v, hi: b.v, s: e.s });
        }
      }
      // ((1.18.3, the owner's request of 12-01 14:15) ds as a half angle: √(a + a cos x) = √(2a) |cos(x/2)| and √(a − a cos x) =
      // √(2a) |sin(x/2)| (the cardioid, the cycloid), which the engine integrates exactly where it could not integrate the root;
      // each part cut where the half angle changes sign, its absolute value taken off there. The exact value is still checked
      // against the numeric one (revIntegral) before it is shown with "="; otherwise "≈" as before)
      const half = await halfAngleSpeed(speed);
      if (stale()) return;
      if (half) pieces = halfAnglePieces(pieces, half.k);
      const curved = [], sexpr = [];
      for (const q of pieces) {
        const sign = (q.s < 0 ? -1 : 1) * (q.h || 1);
        const Fs = half ? `${sign < 0 ? '−' : ''}2π × (${ex.u}) × ${revParen(half.c)} × ${half.k}(x/2)` : `${q.s < 0 ? '−' : ''}2π × (${ex.u}) × ${revParen(speed)}`;
        const v = await revIntegral(Fs, q, []);
        if (stale()) return;
        if (late()) return bad(tr('t.took-too-long.e9ef5d', 'took too long', '時間がかかりすぎました'));
        if (!v) return bad(tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'));
        if (v.inf) return bad(tr('t.infinite.1937d7', 'infinite', '無限大'));
        curved.push(v); sexpr.push(`integrate(${Fs}, ${q.a}, ${q.b})`);
      }
      if (!curved.length) return bad(tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'));
      const S1 = await sumValues(curved);
      if (stale()) return;
      revShow(su.srow, S1, sexpr.join(' + '));
      R.method.textContent += '\n' + tr('t.surface-area-s-2-u-ds-along.c3bdfd', 'Surface area: S = 2π∫|u| ds along the parts of the curve on the outside of the solid (a part of the curve inside the solid is not counted)', '表面積：S = 2π∫|u| ds（立体の外側に出ている線に沿って。立体の中に入る線は数えません）');
      if (su.erow) {
        // the flat faces at the ends of an open line, π u², where it ends away from the axis
        const faces = [], fexpr = [];
        for (const [i, e] of [[0, parts[0].a], [1, parts[parts.length - 1].b]]) {
          if (!sh.faces[i]) continue;
          const fe = `π × (${subXY(ex.u, e, 'y')})^2`, num = await radValue(fe);
          if (stale()) return;
          const v = bestValue(await exactIntegral(fe, 3000), num, 10);
          if (stale()) return;
          if (v && Math.abs(v.v) > 1e-13) { faces.push(v); fexpr.push(fe); }
        }
        const S2 = faces.length ? await sumValues(curved.concat(faces)) : S1;
        if (stale()) return;
        revShow(su.erow, S2, sexpr.concat(fexpr).join(' + '));
      }
      solidRefresh(R);
    } finally { iRad--; }
  }
  // (1.18.2) the rows of the surface area of the solid of a line, under "More: surface areas ▾" (shown) and for its 3D view: one for
  // a closed line (its solid has no flat faces), two for an open one (the curved surface, and with the flat faces at its ends);
  // { srow, erow, rows }
  function curveSurfRows(R, open) {
    const n1 = open ? tr('t.surface-area-curved-surfaces.4a7ecd', 'Surface area (curved surfaces)', '表面積（曲面だけ）') : tr('t.surface-area.412007', 'Surface area', '表面積');
    const srow = revRow(R, n1, '2π∫|u| ds');
    srow.kind = 'area';
    R.moreOuts.textContent = '';
    R.moreOuts.append(srow.node);
    const rows = [{ row: srow, name: n1, small: '2π∫|u| ds' }];
    let erow = null;
    if (open) {
      const n2 = tr('t.surface-area-with-the-end.b5661f', 'Surface area (with the end faces)', '表面積（端の面も含む）');
      erow = revRow(R, n2, tr('t.the-flat-faces-at-the-two.8f4f71', '+ the flat faces at the two ends', '＋ 両端の平らな面'));
      erow.kind = 'area';
      R.moreOuts.append(erow.node);
      rows.push({ row: erow, name: n2, small: '' });
    }
    R.curveMore = true; R.more.hidden = false;
    return { srow, erow, rows };
  }
  const noSurfText = () => tr('t.the-surface-area-cannot-be.f82468', 'The surface area cannot be found for this shape', 'この形では表面積を求められません');
  // (1.18.3) ds/dt = √(R) of the form √(a + a cos x) or √(a − a cos x) (a > 0), checked at points (with the angle in radians):
  // { k: 'cos' | 'sin', c: √(2a) as the engine writes it }, or null
  async function halfAngleSpeed(speed) {
    const m = /^(?:√|sqrt)\((.*)\)$/.exec(String(speed).trim());
    if (!m) return null;
    const R = m[1];
    let depth = 0;
    for (const ch of R) { if (ch === '(') depth++; else if (ch === ')' && --depth < 0) return null; }
    if (depth) return null;
    const at = (t) => radValue(subXY(R, '(' + t + ')', 'y'));
    const r0 = await at('0'), rpi = await at('π');
    if (!isFinite(r0) || !isFinite(rpi)) return null;
    const tol = 1e-10 * Math.max(1, Math.abs(r0), Math.abs(rpi));
    let k, a, at0;
    if (Math.abs(rpi) <= tol && r0 > tol) { k = 'cos'; a = r0 / 2; at0 = '0'; } else if (Math.abs(r0) <= tol && rpi > tol) { k = 'sin'; a = rpi / 2; at0 = 'π'; } else return null;
    for (const t of [0.7, 1.9, 2.6, -1.3, 4.4]) {
      const v = await radValue(subXY(R, '(' + t + ')', 'y')), want = a * (k === 'cos' ? 1 + Math.cos(t) : 1 - Math.cos(t));
      if (!isFinite(v) || Math.abs(v - want) > 1e-9 * Math.max(1, Math.abs(want))) return null;
    }
    const c = await radText(`√(2 × (${subXY(R, '(' + at0 + ')', 'y')}) / 2)`);
    const cv = c ? await radValue(c) : NaN;
    if (!c || !(Math.abs(cv - Math.sqrt(2 * a)) <= 1e-9 * Math.max(1, cv))) return null;
    return { k, c };
  }
  // the parts of the parameter cut where cos(x/2) (at x = π + 2nπ) or sin(x/2) (at x = 2nπ) changes sign: each with h, the sign
  // of the half angle in it
  function halfAnglePieces(pieces, k) {
    const out = [];
    const text = (m) => (m === 0 ? '0' : m === 1 ? 'π' : m === -1 ? '−π' : (m < 0 ? '−' : '') + Math.abs(m) + 'π');
    for (const q of pieces) {
      const span = q.hi - q.lo, cuts = [];
      for (let n = Math.ceil((q.lo / Math.PI - (k === 'cos' ? 1 : 0)) / 2) - 1; ; n++) {
        const m = 2 * n + (k === 'cos' ? 1 : 0), t = m * Math.PI;
        if (t >= q.hi - span * 1e-9) break;
        if (t > q.lo + span * 1e-9) cuts.push({ v: t, text: text(m) });
      }
      const bounds = [{ v: q.lo, text: q.a }].concat(cuts, [{ v: q.hi, text: q.b }]);
      for (let i = 0; i + 1 < bounds.length; i++) {
        const mid = (bounds[i].v + bounds[i + 1].v) / 2, h = (k === 'cos' ? Math.cos(mid / 2) : Math.sin(mid / 2)) < 0 ? -1 : 1;
        out.push(Object.assign({}, q, { a: bounds[i].text, b: bounds[i + 1].text, lo: bounds[i].v, hi: bounds[i + 1].v, h }));
      }
    }
    return out;
  }
  // ds/dt of a line, in the engine's x (its parameter), with the angle in radians: √(r² + r′²) for a polar line, √(x′² + y′²) for a
  // parametric one, as the engine writes it (√(2cos(x) + 2) for the cardioid); '' when it cannot
  async function curveSpeed(C) {
    const sub = (e) => QalcCore.vars.asX(e, 't');
    const e = C.kind === 'polar' ? `√((${sub(C.r)})^2 + (diff(${sub(C.r)}, x))^2)` : `√((diff(${sub(C.x)}, x))^2 + (diff(${sub(C.y)}, x))^2)`;
    return radText(e);
  }
  // the region of the line and its mirror image across the axis in the 2D graph (the solid cut through its axis), and
  // the volume in the corner, as for y = f(x)
  function drawCurveSolid(g, sx, sy, W) {
    const K = P.revCurve, c = P.canvas;
    if (!K || !K.uw || !revOpen()) { if (c.dataset.revcurve) { delete c.dataset.revcurve; delete c.dataset.mirror; } return; }
    const ax = K.ax, real = (w, u) => (ax.kind === 'h' ? [w, ax.kv + u] : [ax.kv + u, w]);
    const path = (mir) => { g.beginPath(); K.uw.forEach(([w, u], i) => { const [x, y] = real(w, mir ? -u : u); if (i) g.lineTo(sx(x), sy(y)); else g.moveTo(sx(x), sy(y)); }); g.closePath(); };
    g.save();
    g.fillStyle = K.color; g.globalAlpha = 0.22; path(false); g.fill('evenodd');
    g.globalAlpha = 0.1; path(true); g.fill('evenodd');
    g.globalAlpha = 0.45; g.strokeStyle = K.color; g.lineWidth = 1; g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]);
    c.dataset.mirror = ax.kind + ':' + ax.kv;
    c.dataset.revcurve = K.kind + ':' + K.side + ':' + K.uw.length;
    const t = P.revVolText || '';
    c.dataset.area = t;
    if (t) {
      const css = getComputedStyle(document.documentElement), bg = css.getPropertyValue('--plot-bg').trim() || '#fff';
      g.globalAlpha = 1; g.font = '600 13px system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      const w = Math.min(W - 70, g.measureText(t).width + 16);
      g.globalAlpha = 0.9; g.fillStyle = bg; g.beginPath(); g.rect(6, 6, w, 26); g.fill();
      g.globalAlpha = 1; g.strokeStyle = K.color; g.lineWidth = 1; g.strokeRect(6.5, 6.5, w, 26);
      g.fillStyle = css.getPropertyValue('--text').trim() || '#222'; g.fillText(t, 14, 19, w - 14);
    }
    g.restore();
  }
  // the solid of a line in the 3D graph (QCalc Pro): its outline turned around the axis, lying along x (an axis across)
  // or standing (an axis up), grown by turning as the other solids; "← Back to 2D"
  function curveSolid3d(R) {
    const K = R.curveModel, M = K && curveSolidModel(K.Q, K.lying);
    if (!M) { R.msg.textContent = tr('t.the-3d-view-is-not-made-for.e659e0', 'The 3D view is not made for this region', 'この領域は 3D で見られません'); return; }
    const rows = R.rows || [];
    openSolid3d({ model: M, src: R, title: tr('t.solid-of-revolution.e21282', 'Solid of revolution', '回転体'), lines: () => [P.revVolText ? tr('t.volume.fa15ea', 'Volume ', '体積 ') + P.revVolText : ''],
      rows: () => rows.map((q) => ({ name: q.name, small: q.small, result: q.row.result, expr: q.row.expr, text: q.row.result ? '' : q.row.val.textContent })),
      valuesTitle: tr('t.values-of-the-solid-of.5b6f91', 'Values of the solid of revolution', '回転体の値'),
      hint: tr('t.the-values-found-in-make-a.18aec8', 'The values found in "Make a solid" of the 2D graph. Other formulas drawn here are measured as an ordinary 3D graph.', '2D グラフの「立体にする」で出した値です。ここで別の式を描くと、ふつうの 3D グラフとして測ります。'),
      back: tr('t.back-to-2d.235aa5', '← Back to 2D', '← 2D に戻る'),
      onBack: () => { endModel3d(false); if (P.setMode) P.setMode('2d'); revHint(); } });
  }
  // the model of the solid of a line: Q the outline of the region folded across the axis ([w, d], d ≥ 0, around), turned
  // around the axis (the 3D x axis when lying, the z axis when standing), as profileModel; null when it cannot be made
  function curveSolidModel(Q, lying) {
    const C = modelColors();
    let t0 = Infinity, t1 = -Infinity, R = 0;
    for (const [t, r] of Q) { if (!isFinite(t) || !isFinite(r)) return null; t0 = Math.min(t0, t); t1 = Math.max(t1, t); R = Math.max(R, r); }
    if (!(R > 0) || !(t1 > t0)) return null;
    const span = Math.max(t1 - t0, R), eps = span * 1e-9;
    let P2 = [];
    for (const p of Q) { const q = P2[P2.length - 1]; if (!q || Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) > eps) P2.push([p[0], Math.max(0, p[1])]); }
    while (P2.length > 2 && Math.abs(P2[0][0] - P2[P2.length - 1][0]) + Math.abs(P2[0][1] - P2[P2.length - 1][1]) <= eps) P2.pop();
    for (let tol = span * 1e-4; P2.length > 360 && tol < span * 0.02; tol *= 2) P2 = pfSimplify(P2, tol);
    // (around as the profiles go: clockwise in (t, r), so that the normals point out)
    let ar = 0;
    for (let i = 0; i < P2.length; i++) { const a = P2[i], b = P2[(i + 1) % P2.length]; ar += a[0] * b[1] - b[0] * a[1]; }
    if (ar > 0) P2.reverse();
    const n = P2.length;
    if (n < 3) return null;
    const onAxis = (p) => p[1] <= eps;
    const dir = (k) => { const a = P2[k], b = P2[(k + 1) % n], dt = b[0] - a[0], dr = b[1] - a[1], L = Math.hypot(dt, dr) || 1; return [dt / L, dr / L]; };
    const axisEdge = (k) => onAxis(P2[k]) && onAxis(P2[(k + 1) % n]);
    const corner = (k) => { const a = dir((k + n - 1) % n), b = dir(k); return a[0] * b[0] + a[1] * b[1] < PF_CORNER; };
    let start = 0;
    for (let k = 0; k < n; k++) if (!axisEdge(k) && (axisEdge((k + n - 1) % n) || corner(k))) { start = k; break; }
    const pieces = [];
    let cur = null;
    for (let q = 0; q < n; q++) {
      const k = (start + q) % n;
      if (axisEdge(k)) { cur = null; continue; }
      if (!cur || corner(k)) { cur = [P2[k]]; pieces.push(cur); }
      cur.push(P2[(k + 1) % n]);
    }
    if (!pieces.length) return null;
    const segs = [];
    pieces.forEach((pc, j) => {
      const mm = pc.length - 1, pts = [];
      for (let q = 0; q <= mm; q++) {
        const a = pc[Math.max(0, q - 1)], b = pc[Math.min(mm, q + 1)], dt = b[0] - a[0], dr = b[1] - a[1], L = Math.hypot(dt, dr) || 1;
        const gj = q === 0 ? (onAxis(pc[0]) ? j + 0.5 : j) : q === mm ? (onAxis(pc[mm]) ? j + 0.5 : j + 1) : j + q / mm;
        pts.push(pp(pc[q][0], pc[q][1], -dr / L, dt / L, gj));
      }
      segs.push({ pts, flat: false });
    });
    const edges = pieces.reduce((a, pc) => a + pc.length - 1, 0);
    const N = Math.max(24, Math.min(72, Math.floor(6000 / Math.max(1, edges))));
    const out = profileOutline(segs);
    const M = { k: 'curvesolid', s: {}, lab: {}, colors: C, grow: 'rev', R, top: t1 - t0 };
    const room = Math.max(R * 0.28, (t1 - t0) * 0.06);
    M.box = lying ? [t0 - room, t1 + room, -R - room, R + room, -R - room, R + room] : [-R - room, R + room, -R - room, R + room, t0 - room * 0.3, t1 + room];
    M.mesh = (f) => {
      if (M.meshF === f && M.meshC) return M.meshC;
      M.meshF = f;
      return (M.meshC = revolve(newMesh(), segs, { axis: lying ? 'x' : 'z', theta: 2 * Math.PI * f, n: N, rgb: C.solid, mer: 0, cut: C.cut, poly: out.poly, tri: out.tri }));
    };
    // (for the tests: the volume and the area of the whole mesh, near those worked out along the line)
    const Wm = M.mesh(1), V = Wm.v;
    let vol = 0, area = 0;
    for (let t = 0; t < Wm.t.length; t += 3) {
      const a = Wm.t[t] * MV, b = Wm.t[t + 1] * MV, c = Wm.t[t + 2] * MV;
      const ux = V[b] - V[a], uy = V[b + 1] - V[a + 1], uz = V[b + 2] - V[a + 2], wx = V[c] - V[a], wy = V[c + 1] - V[a + 1], wz = V[c + 2] - V[a + 2];
      area += Math.hypot(uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx) / 2;
      vol += (V[a] * (V[b + 1] * V[c + 2] - V[b + 2] * V[c + 1]) - V[a + 1] * (V[b] * V[c + 2] - V[b + 2] * V[c]) + V[a + 2] * (V[b] * V[c + 1] - V[b + 1] * V[c])) / 6;
    }
    M.info = { pts: n, pieces: pieces.length, turns: N, tris: Wm.t.length / 3, vol: +Math.abs(vol).toPrecision(8), area: +area.toPrecision(8), lying };
    return M;
  }
  // the volume and the surface of the solid, for the functions and the range of the area tools.
  // auto: opened or drawn (not a tap on the axis): the same, it only tells how long it took
  async function computeRevolution(auto) {
    const U = P.areaUI, R = U && U.rev;
    if (!R || R.box.hidden || U.box.hidden) return;
    if (P.fresh()) return; // ((2.2.1, WW-5) a graph made with other settings is drawn again first, and this is worked out again at its end
    P.fits.made(1); syncCurveMode();
    if (!(P.series && P.series.length)) return computeCurveSolid(auto); // ((1.18.1) a parametric or polar line)
    P.revCurve = null;
    if (R.kind === 'sec') return computeSections(auto);
    const seq = R.gen.next(), stale = () => !R.gen.current(seq); R.failText = ''; revLit(R); // ((1.18.3) lit again while it is worked out)
    R.view.hidden = true; R.three = null; R.kErr.textContent = ''; R.k.removeAttribute('aria-invalid'); R.outs.textContent = ''; R.method.textContent = '';
    R.stlBtn.hidden = true; R.stlSpec = null;
    // ((1.18.1, found by the search for buttons that do nothing) "More: surface areas ▾" opened while the solid is calculated showed
    // nothing (its rows come at the end), and after a failure it stayed, empty: now "Calculating…" in it, and it goes with a failure)
    R.moreOuts.textContent = ''; R.moreOuts.append(el('div', { class: 'form-hint', text: tr('t.calculating.c57377', 'Calculating…', '計算中…') })); R.curveMore = false; R.more.hidden = false; R.pappus.textContent = ''; P.revVolText = '';
    const fail = (text) => { if (!stale()) { R.go3d = 0; R.msg.textContent = text || tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした'); R.outs.textContent = ''; R.moreOuts.textContent = ''; R.more.hidden = true; revFailed(R, text); } };
    const f = P.series[Number(U.f1.value)];
    if (!f) return fail(tr('t.draw-a-function-first.e8c33b', 'Draw a function first', '先に関数を描いてください'));
    const a = normalizeExpr.typed(U.a.value), b = normalizeExpr.typed(U.b.value);
    if (!a || !b) return fail(tr('t.enter-the-range-of-x-a-and-b.cc12e6', 'Enter the range of x (a and b)', 'x の範囲（a と b）を入れてください'));
    let k = '0', kv = 0;
    if (R.axis === 'h' || R.axis === 'v') {
      k = normalizeExpr.typed(R.k.value);
      { const n = k ? numberOr(await askNumber(k), NaN, Bridge.noAnswer) : NaN; if (stale()) return; if (typeof n === 'string') return fail(n); kv = n; } // (NG-303)
      if (!k || !isFinite(kv)) {
        R.kErr.textContent = tr('t.enter-a-number-for-k-for.011e9a', 'Enter a number for k (for example −1 or 1/2)', 'k に数を入れてください（例：−1、1/2）');
        R.k.setAttribute('aria-invalid', 'true');
        P.revAxis = null; draw();
        return fail(' ');
      }
    }
    const ax = { kind: R.axis === 'x' || R.axis === 'h' ? 'h' : 'v', k, kv };
    P.revAxis = { kind: ax.kind, v: kv }; draw();
    const g = areaG(), ge = g ? g.expr : '0';
    R.msg.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    const t0 = clock.now(), limit = Math.max(30, timeLimit() * 2) * 1000, late = () => clock.now() - t0 > limit;
    const rn = await rangeNums(a, b);
    if (stale()) return;
    if (!rn) return fail(tr('t.a-and-b-must-be-two.2210ba', 'a and b must be two different numbers', 'a と b は異なる数にしてください'));
    const rp = await realParts(g ? [f.expr, g.expr] : [f.expr], rn.a, rn.b, rn.lo, rn.hi);
    if (stale()) return;
    if (rp && !rp.parts.length) return fail(noRealText());
    const parts = rp ? rp.parts : [rn];
    const solid = await revSolid(f.expr, ge, parts, ax, () => stale() || late());
    if (stale()) return;
    if (late()) return fail(tr('t.it-took-too-long-the-time.c9f6ae', 'It took too long (the time limit can be changed in the settings)', '時間がかかりすぎました（制限時間は設定で変えられます）'));
    if (!solid || solid.error) return fail(solid && solid.error);
    const vrow = revRow(R, tr('t.volume.3b18e8', 'Volume', '体積'), ax.kind === 'h' ? 'π∫(R² − r²) dx' : '2π∫ρ h dρ');
    const srow = revRow(R, tr('t.surface-area-curved-surfaces.4a7ecd', 'Surface area (curved surfaces)', '表面積（曲面だけ）'), '2π∫ρ ds');
    srow.kind = 'area';
    R.moreOuts.textContent = '';
    R.moreOuts.append(srow.node); // (1.12.0, B0: the surfaces under "More ▾")
    const erow = revRow(R, tr('t.surface-area-with-the-end.b5661f', 'Surface area (with the end faces)', '表面積（端の面も含む）'), ax.kind === 'h' ? tr('t.the-flat-faces-at-x-a-and-b.e54c25', '+ the flat faces at x = a and b', '＋ x = a、b の平らな面') : tr('t.the-faces-the-sides-at-x-a.6b3ef8', '+ the faces the sides at x = a and b make', '＋ x = a、b の辺が作る面'));
    R.moreOuts.append(erow.node);
    erow.kind = 'area';
    // (BG21: the rows of this solid, for "Volume and surface" in its 3D view)
    R.rows = [{ row: vrow, name: tr('t.volume.3b18e8', 'Volume', '体積'), small: ax.kind === 'h' ? 'π∫(R² − r²) dx' : '2π∫ρ h dρ' },
      { row: srow, name: tr('t.surface-area-curved-surfaces.4a7ecd', 'Surface area (curved surfaces)', '表面積（曲面だけ）'), small: '2π∫ρ ds' },
      { row: erow, name: tr('t.surface-area-with-the-end.b5661f', 'Surface area (with the end faces)', '表面積（端の面も含む）'), small: '' }];
    R.msg.textContent = '';
    R.method.textContent = solid.method + '\n' + solid.detail + (rp && rp.clipped ? '\n' + realNote(!!g, parts) : '');
    // the volume
    const vols = [], vexpr = [];
    for (const p of solid.pieces) {
      if (p.vol === '0') continue;
      const v = await revIntegral(p.vol, p, []);
      if (stale()) return;
      if (late()) return fail(tr('t.it-took-too-long-the-time.c9f6ae', 'It took too long (the time limit can be changed in the settings)', '時間がかかりすぎました（制限時間は設定で変えられます）'));
      if (!v) { vrow.val.textContent = tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'); vols.length = 0; break; }
      if (v.inf) { vrow.val.textContent = tr('t.infinite.1937d7', 'infinite', '無限大'); vols.length = 0; break; }
      vols.push(v); vexpr.push(`integrate(${p.vol}, ${p.a}, ${p.b})`);
    }
    if (vols.length) { const V = await sumValues(vols); if (stale()) return; revShow(vrow, V, vexpr.join(' + ')); }
    else if (!solid.pieces.some((p) => p.vol !== '0')) revShow(vrow, { text: '0', v: 0 }, '0');
    if (vrow.result) { P.revVolText = shortValue('V', vrow.result); draw(); } // also in the corner of the graph
    if (vols.length) revPappus(R, f, g, parts, ax, vols.reduce((t, v) => t + v.v, 0), stale);
    R.three = solid.three; R.view.hidden = false; revReady(R);
    // (the STL file: the meridian from the same curves, its volume checked against this one; D3)
    if (vols.length && solid.stl) { R.stlSpec = Object.assign({}, solid.stl, { volume: vols.reduce((t, v) => t + v.v, 0) }); stlShow(R.stlBtn); }
    // the surfaces: each curve that bounds the solid, turned: 2π ∫ (its distance) √(1 + f′²) dx
    const curved = [], sexpr = [];
    let bad = '';
    for (const p of solid.pieces) {
      for (const s of p.surf) {
        const arc = await revArc(s.e);
        if (stale()) return;
        if (!arc) { bad = tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'); break; }
        const F = `2π × (${s.w}) × (${arc.L || P.lineShape.arcByValues(s.e, p.a, p.b)})`; // ((2.3.0, NG-260) both in brackets: around x = −1 the distance x + 1 was read as 2π × x + 1 × L: 27.98 for x² from −1 to 2, not 97.61)
        const v = await revIntegral(F, p, arc.points);
        if (stale()) return;
        if (late()) { bad = tr('t.took-too-long.e9ef5d', 'took too long', '時間がかかりすぎました'); break; }
        if (!v) { bad = tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'); break; }
        if (v.inf) { bad = tr('t.infinite.1937d7', 'infinite', '無限大'); break; }
        if (Math.abs(v.v) > 0 || v.exact) { curved.push(v); sexpr.push(`integrate(${F}, ${p.a}, ${p.b})`); }
      }
      if (bad) break;
    }
    if (bad) { srow.val.textContent = bad; erow.val.textContent = bad; solidRefresh(R); return; }
    const S1 = curved.length ? await sumValues(curved) : { text: '0', exact: '0', v: 0 };
    if (stale()) return;
    revShow(srow, S1, sexpr.join(' + ') || '0');
    const ends = [], eexpr = [];
    for (const e of solid.ends) {
      const v = await revConst(e);
      if (stale()) return;
      if (v && Math.abs(v.v) > 1e-13) { ends.push(v); eexpr.push(e); }
    }
    const S2 = ends.length ? await sumValues(curved.concat(ends)) : S1;
    if (stale()) return;
    revShow(erow, S2, sexpr.concat(eexpr).join(' + ') || '0');
    solidRefresh(R);
  }
  // the axis of a solid of revolution in the graph: a dash-dot line, y = k or x = k, with "↻ axis"
  // (in the color of the text, so it is not taken for the dashed edges of the area)
  function drawRevAxis(g, sx, sy, W, H) {
    const A = P.revAxis, css = getComputedStyle(document.documentElement);
    g.save();
    // 1.12.0 (B0): thick and in the accent color (tap an axis line to turn around it; y = k and
    // x = k can be dragged), with k beside it
    g.strokeStyle = g.fillStyle = css.getPropertyValue('--accent').trim() || '#2563eb';
    g.globalAlpha = 0.95;
    g.lineWidth = 3;
    g.setLineDash([10, 4, 2, 4]);
    g.beginPath();
    const R = P.areaUI && P.areaUI.rev, kv = R && (R.axis === 'h' || R.axis === 'v') ? toDisplay(fmtK(A.v)) : '';
    const label = '↻ ' + (kv ? (A.kind === 'h' ? 'y = ' : 'x = ') + kv : tr('t.axis.3cfe8d', 'axis', '回転軸'));
    g.font = '700 12px system-ui, sans-serif';
    if (A.kind === 'h') {
      const y = sy(A.v);
      g.moveTo(0, y); g.lineTo(W, y); g.stroke();
      g.textAlign = 'right'; g.textBaseline = 'bottom';
      if (y > 14 && y < H + 2) g.fillText(label, W - 56, y - 3);
    } else {
      const x = sx(A.v);
      g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
      // (on the left of the line: the numbers of the y axis are on its right)
      g.textAlign = 'right'; g.textBaseline = 'bottom';
      if (x > 60 && x < W + 2) g.fillText(label, x - 4, H - 6);
      else if (x > -2 && x <= 60) { g.textAlign = 'left'; g.fillText(label, x + 34, H - 6); }
    }
    g.restore();
  }


