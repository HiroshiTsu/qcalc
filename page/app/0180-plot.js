  // -------------------------------------------------------------- plot
  const COLORS = ['#2563eb', '#e11d48', '#059669', '#d97706', '#7c3aed', '#0891b2'];
  const P = { series: [], view: null, dataX: null, exprs: [], curves: [], drawGen: QalcCore.async.latest('plot'), implicitGen: QalcCore.async.latest('implicit'), zerosGen: QalcCore.async.latest('graphZeros'), tangentGen: QalcCore.async.latest('graphTangent') };
  // ---- (1.15.0, feature/graph-kinds) four kinds of lines in the 2D graph, each line of the box told from its form:
  //   y = f(x)              sin(x), y = x^2 (as before: the engine's plot over the range of x)
  //   parametric            x = cos(t), y = sin(2t)  (or (cos(t), sin(2t))): t over its range, 0 to 2π at first
  //   polar                 r = 1 + cos(θ)  (θ, theta or t): θ over its range, 0 to 2π at first
  //   implicit              x^2 + y^2 = 1, x^3 + y^3 = 3xy: an equation with x and y that is not y = f(x)
  // Parametric and polar lines are sampled by the engine (t as their variable, in radians); an implicit line is the
  // set where F = left − right changes its sign: F on a grid over the view (plot3d), the curve through the cells
  // where the sign changes (marching squares, linear between the corners), and the blocks of cells it crosses worked
  // out again on a finer grid while there is time (about 1 s on a phone); a change of sign across a pole (tan) is not
  // a curve. These lines move and zoom with the graph (an implicit one is worked out again for the new view); a tap
  // shows the point of the line nearest to it. The tools below the graph (derivative, area, solid) are for y = f(x).
  const KIND_IDS = ['fx', 'param', 'polar', 'implicit'];
  const kindName = (k) => ({ fx: 'y = f(x)', param: tr('t.parametric.044c65', 'Parametric', '媒介変数'), polar: LANG === 'en' ? 'Polar' : tr('t.polar-graph.9272b5', 'Polar (graph)', '極座標'), implicit: tr('t.implicit.de1466', 'Implicit', '陰関数') })[k];
  // the parts of a line at its top-level commas and semicolons (a decimal comma between digits stays), as plotExprs
  function topParts(line) {
    const parts = [];
    let d = 0, cur = '';
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--;
      const dec = c === ',' && commaMode && isDigit(line[i + 1] || '') && (isDigit(line[i - 1] || '') || !/[\p{L}\p{N}_)\]]/u.test(line[i - 1] || ''));
      if ((c === ',' || c === ';') && d <= 0 && !dec) { parts.push(cur); cur = ''; } else cur += c;
    }
    parts.push(cur);
    return parts.map((s) => s.trim());
  }
  // the one "=" of an equation at the top level (not ==, <=, >=, !=, :=), or −1
  function topEquals(s) {
    let d = 0, at = -1;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--;
      else if (c === '=' && d === 0 && !/[=<>!:≤≥≠]/.test(s[i - 1] || '') && s[i + 1] !== '=') { if (at >= 0) return -1; at = i; }
    }
    return at;
  }
  // (put in as " t ": kθ is k times t, not kt, the kilotonne; (2.2.0, D-058 ②) with its backslash: normalizeExpr gives θ as \θ, the unknown)
  const POLAR_VAR = /\\?(?:θ|theta)/g;
  // ((2.2.1, NG-237) no space beside a bar, a sign or a root: r = θ|θ| went as t | t |, two bars that open nothing, and sin -θ as sin - t; both refused)
  const polarText = (t) => t.replace(POLAR_VAR, (m, i) => (/[|\-−(√]$/.test(t.slice(0, i)) ? '' : ' ') + 't' + (/^[|)]/.test(t.slice(i + m.length)) ? '' : ' '));
  // one line of the box: [{ kind, text (as typed), f (y = f(x)) | x, y (in t) | r (in t) | F (in x and y) }]
  function lineItems(raw) {
    const line = raw.trim();
    if (!line) return [];
    const parts = topParts(line);
    const N = normalizeExpr;
    if (parts.length === 2) {
      const mx = /^x\s*=\s*([\s\S]+)$/.exec(parts[0]), my = /^y\s*=\s*([\s\S]+)$/.exec(parts[1]);
      if (mx && my) return [{ kind: 'param', text: line, x: N(mx[1]), y: N(my[1]) }];
    }
    // a point that moves with t, as (cos(t), sin(t)): its commas are inside the parentheses
    const tup = parts.length === 1 ? /^\(([\s\S]*)\)$/.exec(line) : null;
    const tp = tup ? topParts(tup[1]) : null;
    if (tp && tp.length === 2 && (hasVar(tp[0], 't') || hasVar(tp[1], 't'))) return [{ kind: 'param', text: line, x: N(tp[0]), y: N(tp[1]) }];
    if (parts.length > 1) return parts.flatMap((p) => lineItems(p));
    const s = parts[0];
    const mr = /^r\s*=\s*([\s\S]+)$/.exec(s);
    if (mr) return [{ kind: 'polar', text: line, r: polarText(N(mr[1])) }];
    const q = topEquals(s);
    if (q < 0) {
      if (/θ|theta/.test(s) && !hasVar(s, 'x') && !hasVar(s, 'y')) return [{ kind: 'polar', text: 'r = ' + line, r: polarText(N(s)) }];
      return [{ kind: 'fx', text: line, f: N(s) }];
    }
    const L = s.slice(0, q).trim(), R = s.slice(q + 1).trim();
    if (!L || !R) return [{ kind: 'fx', text: line, f: N(s) }];
    if (L === 'y' && !hasVar(R, 'y')) return [{ kind: 'fx', text: line, f: N(R) }];
    if (R === 'y' && !hasVar(L, 'y')) return [{ kind: 'fx', text: line, f: N(L) }];
    return [{ kind: 'implicit', text: line, F: '(' + N(L) + ') − (' + N(R) + ')' }];
  }
  // all the lines of the box (up to max items; .more: how many were left out)
  // (1.16.2, B3) the 1:1 of the 2D graph: the choice for every graph (qalc.plot.equal, the button), or that of the functions
  // it was made for (a circle or a heart of the samples, kept with them: qalc.plot.equalFor { exprs, on }), so that they are
  // round again when the page is opened again (Android ends the page of the app to free memory, and it is loaded again)
  const equal2dKey = (text) => plotItems(text, 6).map((q) => q.text).join('\n');
  function equal2dFor(text) {
    if (store.get('qalc.plot.equal', false) === true) return true;
    const kf = store.kept('qalc.plot.equalFor', null);
    if (kf && typeof kf === 'object' && typeof kf.exprs === 'string' && kf.exprs === equal2dKey(text)) return kf.on === true;
    // ((1.18.1, the review of 11-30) parametric, polar and implicit lines alone: the same scale unless 1:1 was turned off for them, as
    // they were always drawn; until 1.18.0 autoView made them 1:1 whatever the button said, so that 1:1 did nothing for them)
    const its = plotItems(text, 6);
    return its.length > 0 && its.every((q) => q.kind !== 'fx');
  }
  function plotItems(text, max) {
    const all = [];
    for (const line of String(text || '').split('\n')) all.push(...lineItems(line));
    const out = all.slice(0, max);
    out.more = all.length - out.length;
    return out;
  }
  // ((2.2.1, the whole review of 12-21, WW-3) a line of the box that defines or changes something (not QalcCore.engine.isAutoSafe), in
  // the expressions it is sent as (y = x^2 as x^2, an equation as the difference of its sides): not drawn (P.refused, noted). Bridge.send
  // refuses it too (0030), as everything the graphs and their tools send
  const itemDefines = (q) => [q.f, q.x, q.y, q.r, q.F].some((e) => !!e && !QalcCore.engine.isAutoSafe(e));
  // ((2.2.1, the whole review of 12-21, WW-5; stage 3, K4) the version of the definitions and the settings the samples of a graph were made
  // with (Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES): the angle unit, complex numbers, units), kept with them (P.sampleKey, Q3.sampleKey).
  // (I4-01: after ff(x) := 2x a graph of ff drawn before stayed that of the old ff.) A graph made with others is drawn again before anything is
  // worked out on it: with the angle changed to degrees, sin(x) stayed drawn in radians and "Zeros and extrema" worked out in degrees gave
  // "zero x = 0" 7 times and min (−5π/2, −0.13665) off the curve. P.fresh() draws the 2D graph again (P.drawAgain) when its samples were
  // made with other settings, one drawing at a time (the one going on is the answer); null when they were not (or none is drawn).
  // Q3.fresh() the same for the 3D graph (0290)
  P.fresh = () => {
    if (!P.fresh.stale() || !P.drawAgain) return null;
    if (!P.freshJob) P.freshJob = Promise.resolve(P.drawAgain()).finally(() => { P.freshJob = null; });
    return P.freshJob;
  };
  P.fresh.stale = () => !!P.sampleKey && P.sampleKey !== Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES); // (its samples are those of other settings)
  // the kind of the box: that of its first line (y = f(x) when empty)
  const boxKind = (text) => { const it = plotItems(text, 1); return it.length ? it[0].kind : 'fx'; };
  // the range of t (parametric) and θ (polar), kept apart from the range of x
  const tRange = (kind) => [store.kept('qalc.plot.' + kind + '.min', '0'), store.kept('qalc.plot.' + kind + '.max', '2π')];
  // sampled lines: parametric and polar, as polylines (null between pieces)
  async function sampleCurve(C) {
    const [a, b] = tRange(C.kind);
    const exprs = C.kind === 'param' ? [C.x, C.y] : [C.r];
    const r = await Bridge.send('plot', { exprs, min: engineNum(normalizeExpr(a)), max: engineNum(normalizeExpr(b)), steps: 900, var: 't', opts: engineOpts.shown({ angle: 'rad' }), timeout: 6000 });
    C.xs = []; C.ys = []; C.ts = [];
    if (!r.ok || !Array.isArray(r.series)) { C.error = r.ok ? '' : r.error === 'invalid range' ? (C.kind === 'param' ? tr('t.check-the-range-of-t.10295b', 'Check the range of t', 't の範囲を確認してください') : tr('t.check-the-range-of.364fea', 'Check the range of θ', 'θ の範囲を確認してください')) : localMessage(r.error); return; }
    const s0 = r.series[0], s1 = r.series[1];
    // (the engine may take another number of points for each expression: y(t) is read at the t of x(t), between its points)
    const at = (s, t) => {
      let lo = 0, hi = s.x.length - 1;
      if (hi < 0 || t < s.x[0] - 1e-12 || t > s.x[hi] + 1e-12) return null;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (s.x[m] <= t) lo = m; else hi = m; }
      const ya = s.y[lo], yb = s.y[hi];
      if (Math.abs(s.x[lo] - t) < 1e-12) return ya;
      if (Math.abs(s.x[hi] - t) < 1e-12) return yb;
      if (ya === null || yb === null) return null;
      return ya + (yb - ya) * (t - s.x[lo]) / (s.x[hi] - s.x[lo]);
    };
    for (let i = 0; i < s0.x.length; i++) {
      const t = s0.x[i];
      let x = null, y = null;
      if (C.kind === 'param') { x = s0.y[i]; y = s1 ? at(s1, t) : null; }
      else if (s0.y[i] !== null) { x = s0.y[i] * Math.cos(t); y = s0.y[i] * Math.sin(t); }
      const ok = x !== null && y !== null && isFinite(x) && isFinite(y);
      C.ts.push(t); C.xs.push(ok ? x : null); C.ys.push(ok ? y : null);
    }
  }
  // marching squares on a grid z (rows of nx values from y0 up), xs and ys its coordinates: segments [x1, y1, x2, y2, …]
  // and the cells to work out again on a finer grid (ambiguous saddles, values close to 0 at all four corners)
  function marchCells(z, xs, ys, nx, ny, flags) {
    const segs = [];
    let mags = [];
    for (let k = 0; k < z.length; k += Math.max(1, Math.floor(z.length / 400))) if (z[k] !== null) mags.push(Math.abs(z[k]));
    mags.sort((p, q) => p - q);
    const med = mags.length ? mags[mags.length >> 1] || 1e-300 : 1;
    const pole = med * 1e3, tiny = med * 0.02;
    const at = (i, j) => z[j * nx + i];
    for (let j = 0; j + 1 < ny; j++) {
      for (let i = 0; i + 1 < nx; i++) {
        const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); // corners: bottom left, bottom right, top right, top left
        if (a === null || b === null || c === null || d === null) continue;
        const k = (a > 0 ? 1 : 0) | (b > 0 ? 2 : 0) | (c > 0 ? 4 : 0) | (d > 0 ? 8 : 0);
        if (k === 0 || k === 15) continue;
        const x0 = xs[i], x1 = xs[i + 1], y0 = ys[j], y1 = ys[j + 1];
        // a crossing on an edge between two values (none across a pole: both ends far from 0)
        const cross = (u, v) => (Math.min(Math.abs(u), Math.abs(v)) > pole ? NaN : u / (u - v));
        const e = [
          () => { const f = cross(a, b); return [x0 + (x1 - x0) * f, y0]; },
          () => { const f = cross(b, c); return [x1, y0 + (y1 - y0) * f]; },
          () => { const f = cross(d, c); return [x0 + (x1 - x0) * f, y1]; },
          () => { const f = cross(a, d); return [x0, y0 + (y1 - y0) * f]; }
        ];
        let pairs;
        switch (k) {
          case 1: case 14: pairs = [[0, 3]]; break;
          case 2: case 13: pairs = [[0, 1]]; break;
          case 3: case 12: pairs = [[1, 3]]; break;
          case 4: case 11: pairs = [[1, 2]]; break;
          case 6: case 9: pairs = [[0, 2]]; break;
          case 7: case 8: pairs = [[2, 3]]; break;
          case 5: case 10: {
            const m = (a + b + c + d) / 4, same = (m > 0) === (a > 0);
            pairs = (k === 5) === same ? [[0, 1], [2, 3]] : [[0, 3], [1, 2]];
            if (flags) flags.push([i, j]);
            break;
          }
        }
        if (flags && Math.max(Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d)) < tiny) flags.push([i, j]);
        for (const [p, q] of pairs) {
          const P1 = e[p](), P2 = e[q]();
          if (P1[0] === P1[0] && P1[1] === P1[1] && P2[0] === P2[0] && P2[1] === P2[1]) segs.push(P1[0], P1[1], P2[0], P2[1]);
        }
        if (flags && flags.cross) flags.cross.push([i, j]);
      }
    }
    return segs;
  }
  const gridAxis = (lo, hi, n) => { const a = []; for (let i = 0; i < n; i++) a.push(i === n - 1 ? hi : lo + (hi - lo) * i / (n - 1)); return a; };
  // the implicit lines over a window: a grid over it, then a finer grid in the blocks the curves cross (busy ones first)
  async function computeImplicit(items, win, quick) {
    if (!items.length) return;
    // ((2.2.1, stage 2, K3) the lane implicit: a newer call (another view, other lines) makes this one stop after its waits; until then an
    // older one that ended later put the lines of the view before back, or mixed them with the newer ones)
    const g = P.implicitGen.next(), live = () => P.implicitGen.current(g);
    const t0 = clock.now();
    const W = Math.max(1, (P.canvas && P.canvas.clientWidth) || 360), H = Math.max(1, (P.canvas && P.canvas.clientHeight) || 300);
    const nx = 97, ny = Math.max(41, Math.min(121, Math.round(97 * H / W)));
    const r = await Bridge.send('plot3d', { exprs: items.map((C) => C.F), xmin: engineNum(win.x0), xmax: engineNum(win.x1), ymin: engineNum(win.y0), ymax: engineNum(win.y1), nx, ny, opts: engineOpts.shown(), timeout: 6000 });
    if (!live()) return;
    for (const C of items) { C.segs = []; C.win = Object.assign({}, win); }
    if (!r.ok || !Array.isArray(r.series)) { for (const C of items) C.error = r.ok ? '' : localMessage(r.error); return; }
    const xs = r.x, ys = r.y;
    const blocks = new Map(), B = 8;
    items.forEach((C, n) => {
      const flags = []; flags.cross = [];
      const s = r.series[n];
      C.segs = marchCells(s.z, xs, ys, nx, ny, flags);
      C.empty = !C.segs.length;
      C.cells = flags.cross.length;
      for (const [i, j] of flags.cross) { const key = Math.floor(i / B) + ',' + Math.floor(j / B); const o = blocks.get(key) || { bi: Math.floor(i / B), bj: Math.floor(j / B), busy: 0 }; o.busy += 1; blocks.set(key, o); }
      for (const [i, j] of flags) { const key = Math.floor(i / B) + ',' + Math.floor(j / B); const o = blocks.get(key); if (o) o.busy += 20; }
    });
    // finer: 4 times as many cells in a block, busy blocks first, while there is time
    const list = Array.from(blocks.values()).sort((p, q) => q.busy - p.busy);
    const fine = [];
    for (const o of list) {
      if (quick || clock.now() - t0 > 650 || fine.length >= 40) break; // (not while a slider moves)
      const i0 = o.bi * B, j0 = o.bj * B, i1 = Math.min(nx - 1, i0 + B), j1 = Math.min(ny - 1, j0 + B);
      const m = (i1 - i0) * 4 + 1, n2 = (j1 - j0) * 4 + 1;
      const rr = await Bridge.send('plot3d', { exprs: items.map((C) => C.F), xmin: engineNum(xs[i0]), xmax: engineNum(xs[i1]), ymin: engineNum(ys[j0]), ymax: engineNum(ys[j1]), nx: m, ny: n2, opts: engineOpts.shown(), timeout: 1500 });
      if (!live()) return;
      if (!rr.ok || !Array.isArray(rr.series)) break;
      fine.push({ x0: xs[i0], x1: xs[i1], y0: ys[j0], y1: ys[j1], segs: items.map((C, k) => marchCells(rr.series[k].z, rr.x, rr.y, m, n2, null)) });
    }
    // the coarse segments inside a block worked out again are replaced by the fine ones
    if (fine.length) {
      const inside = (x, y, f) => x >= f.x0 && x <= f.x1 && y >= f.y0 && y <= f.y1;
      items.forEach((C, k) => {
        const keep = [];
        for (let q = 0; q < C.segs.length; q += 4) {
          const mx = (C.segs[q] + C.segs[q + 2]) / 2, my = (C.segs[q + 1] + C.segs[q + 3]) / 2;
          if (!fine.some((f) => inside(mx, my, f))) keep.push(C.segs[q], C.segs[q + 1], C.segs[q + 2], C.segs[q + 3]);
        }
        for (const f of fine) keep.push(...f.segs[k]);
        C.segs = keep;
      });
    }
    P.implicitMs = clock.now() - t0;
  }
  // the window of the implicit lines: the view, or the range of x with the same scale on both axes around y = 0
  function implicitWindow(min, max) {
    if (P.view) return Object.assign({}, P.view);
    const a = Number(min), b = Number(max);
    const x0 = isFinite(a) ? a : -5, x1 = isFinite(b) && b > x0 ? b : x0 + 10;
    const W = (P.canvas && P.canvas.clientWidth) || 360, H = (P.canvas && P.canvas.clientHeight) || 300;
    const hy = (x1 - x0) * H / W / 2;
    return { x0, x1, y0: -hy, y1: hy };
  }
  // the lines of the box: the functions (P.exprs, for the engine's plot and the tools) and the other lines (P.curves);
  // the colors in the order of the lines
  // a formula of the 2D graph as written (with its letters, not the values of their sliders)
  const shownExpr = (e) => (P.slLabels && P.slLabels.get(e)) || e;
  function setItems(text) {
    P.itemsText = text;
    // ((2.2.1, WW-3) a line that defines or changes something is not drawn: P.refused, noted under the graph)
    const all = /** @type {any[] & { more?: number }} */ (plotItems(text, 6)), items = /** @type {any[] & { more?: number }} */ (all.filter((q) => !itemDefines(q)));
    items.more = all.more;
    P.refused = all.filter(itemDefines).map((q) => q.text);
    items.forEach((q, n) => { q.color = COLORS[n % COLORS.length]; });
    // (1.15.0) the letters with a slider, and their values put in their place (in this graph only); the formulas as
    // written stay for what is shown (P.slLabels: the formula with the values → as written)
    const letters = sliderLetters(items.flatMap((q) => [q.f, q.x, q.y, q.r, q.F].filter(Boolean)), false);
    const vals = letters.length ? sliderValues(SL_KEY2D, letters) : null;
    P.slLabels = new Map(); // cache-ok: elements on screen
    if (vals) {
      for (const q of items) {
        const raw = q.f;
        for (const k of ['f', 'x', 'y', 'r', 'F']) if (q[k]) q[k] = withSliders(q[k], vals);
        // ((2.2.1, GR-4) a x^2 and b x^2 with a = b are the same formula: a space more keeps each line its own name)
        if (q.kind === 'fx') { while (P.slLabels.has(q.f)) q.f += ' '; P.slLabels.set(q.f, raw); }
      }
    }
    P.slVals = vals;
    if (P.sl) P.sl.set(letters);
    P.items = items;
    const fx = items.filter((q) => q.kind === 'fx');
    P.exprs = fx.map((q) => q.f);
    P.exprs.more = items.more;
    P.exprColors = fx.map((q) => q.color);
    P.curves = items.filter((q) => q.kind !== 'fx');
  }
