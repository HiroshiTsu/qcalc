  // ------------------------------------------------- samples for the graphs
  // Graphs to try with one tap: a row of small pictures below the graph (2D and 3D). The pictures
  // are drawn by the page itself (f: the same functions in JavaScript), so they need no image files
  // and no calculation by the engine. The expressions are written in radians; sampleExprs
  // gives the text that draws the same with every angle setting (QalcCore.angles.radians; a polar or parametric one goes round a whole turn of the setting). r: the range of x (2D) or of x and y (3D); eq: the same scale on all axes; y: the
  // range of y of the picture (a function with poles); n: grid points of the picture; res: the grid
  // of the 3D graph; disk: the radius of the round region for "Volume and surface"; view: turned so at first (a heart, seen from above).
  const hyp = Math.hypot;
  const SAMPLES2D = [
    // ((2.3.0, feature/samples-230) two to look at first: a butterfly and a pattern as a gear toy draws it)
    { t: tr('t.butterfly.41a76f', 'Butterfly', 'ちょうちょ'), e: ['r = e^(sin(θ)) − 2cos(4θ)'], tr: ['0', '2π'], eq: true, k: 'polar', p: (q) => Math.exp(Math.sin(q)) - 2 * Math.cos(4 * q) },
    { t: tr('t.flower-pattern.01ec99', 'Flower pattern', '花の模様'), e: ['x = 5cos(t) − 3cos(9t), y = 5sin(t) − 3sin(9t)'], tr: ['0', '2π'], eq: true, k: 'param', p: (q) => [5 * Math.cos(q) - 3 * Math.cos(9 * q), 5 * Math.sin(q) - 3 * Math.sin(9 * q)] },
    { t: tr('t.waves.726f51', 'Waves', '波'), e: ['sin(x)', 'cos(x)'], r: ['-7', '7'], f: [Math.sin, Math.cos] },
    { t: tr('t.parabola-line.76573d', 'Parabola & line', '放物線と直線'), e: ['x^2', 'x + 2'], r: ['-3', '3'], f: [(x) => x * x, (x) => x + 2] },
    { t: tr('t.cubic.7a120f', 'Cubic', '3 次関数'), e: ['x^3 − 3x'], r: ['-2.5', '2.5'], f: [(x) => x * x * x - 3 * x] },
    { t: tr('t.heart.2a3733', 'Heart', 'ハート'), e: ['√(1 − (abs(x) − 1)^2)', '−3 √(1 − √(abs(x) / 2))'], r: ['-2', '2'], eq: true,
      f: [(x) => Math.sqrt(1 - (Math.abs(x) - 1) ** 2), (x) => -3 * Math.sqrt(1 - Math.sqrt(Math.abs(x) / 2))] },
    { t: tr('t.circle.1cc782', 'Circle', '円'), e: ['√(4 − x^2)', '−√(4 − x^2)'], r: ['-2.6', '2.6'], eq: true, f: [(x) => Math.sqrt(4 - x * x), (x) => -Math.sqrt(4 - x * x)] },
    // (1.15.0) parametric, polar and implicit lines (k: the kind; tr: the range of t or θ; p and F for the small picture)
    { t: tr('t.circle-implicit.d5ba25', 'Circle (implicit)', '円（陰関数）'), e: ['x^2 + y^2 = 4'], r: ['-3', '3'], eq: true, k: 'implicit', F: (x, y) => x * x + y * y - 4 },
    { t: tr('t.cardioid.4b357e', 'Cardioid', 'カージオイド'), e: ['r = 1 + cos(θ)'], tr: ['0', '2π'], eq: true, k: 'polar', p: (q) => 1 + Math.cos(q) },
    { t: tr('t.rose.51ad0e', 'Rose', 'バラ曲線'), e: ['r = cos(3θ)'], tr: ['0', 'π'], eq: true, k: 'polar', p: (q) => Math.cos(3 * q) },
    { t: tr('t.lissajous.a2f02b', 'Lissajous', 'リサジュー曲線'), e: ['x = sin(3t), y = sin(2t)'], tr: ['0', '2π'], eq: true, k: 'param', p: (q) => [Math.sin(3 * q), Math.sin(2 * q)] },
    { t: tr('t.folium-of-descartes.0f796b', 'Folium of Descartes', '正葉線（デカルト）'), e: ['x^3 + y^3 = 3x y'], r: ['-3', '3'], eq: true, k: 'implicit', F: (x, y) => x * x * x + y * y * y - 3 * x * y },
    { t: tr('t.bell-curve.21d92b', 'Bell curve', 'ベルカーブ'), e: ['e^(−x^2 / 2) / √(2π)'], r: ['-4', '4'], f: [(x) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI)] },
    { t: tr('t.damped-wave.724a8b', 'Damped wave', '減衰する波'), e: ['e^(−x / 5) sin(3x)', 'e^(−x / 5)', '−e^(−x / 5)'], r: ['0', '15'],
      f: [(x) => Math.exp(-x / 5) * Math.sin(3 * x), (x) => Math.exp(-x / 5), (x) => -Math.exp(-x / 5)] },
    { t: tr('t.square-wave.09bc00', 'Square wave', '矩形波に近づく'), e: ['sin(x)', 'sin(x) + sin(3x) / 3', 'sin(x) + sin(3x) / 3 + sin(5x) / 5 + sin(7x) / 7'], r: ['-7', '7'],
      f: [Math.sin, (x) => Math.sin(x) + Math.sin(3 * x) / 3, (x) => Math.sin(x) + Math.sin(3 * x) / 3 + Math.sin(5 * x) / 5 + Math.sin(7 * x) / 7] },
    { t: tr('t.beats.12aafd', 'Beats', 'うなり'), e: ['sin(10x) + sin(11x)'], r: ['0', '13'], f: [(x) => Math.sin(10 * x) + Math.sin(11 * x)], n: 400 },
    { t: 'sin(x) / x', e: ['sin(x) / x'], r: ['-20', '20'], f: [(x) => (x ? Math.sin(x) / x : 1)] },
    { t: tr('t.wave-packet.c0442e', 'Wave packet', '波のかたまり'), e: ['e^(−x^2 / 8) cos(5x)', 'e^(−x^2 / 8)', '−e^(−x^2 / 8)'], r: ['-7', '7'],
      f: [(x) => Math.exp(-x * x / 8) * Math.cos(5 * x), (x) => Math.exp(-x * x / 8), (x) => -Math.exp(-x * x / 8)] },
    { t: tr('t.e-and-ln-x.fa9843', 'eˣ and ln x', '指数と対数'), e: ['e^x', 'ln(x)', 'x'], r: ['-2.5', '2.5'], y: [-4, 8], f: [Math.exp, (x) => (x > 0 ? Math.log(x) : NaN), (x) => x] },
    { t: tr('t.five-zeros.7c85b1', 'Five zeros', '5 つの零点'), e: ['x (x^2 − 1) (x^2 − 4)'], r: ['-2.3', '2.3'], f: [(x) => x * (x * x - 1) * (x * x - 4)] },
    { t: tr('t.s-curve.c37919', 'S-curve', 'S 字カーブ'), e: ['1 / (1 + e^(−x))'], r: ['-6', '6'], f: [(x) => 1 / (1 + Math.exp(-x))] },
    { t: tr('t.hanging-chain.fee122', 'Hanging chain', '懸垂線と放物線'), e: ['cosh(x)', '1 + x^2 / 2'], r: ['-2.5', '2.5'], f: [Math.cosh, (x) => 1 + x * x / 2] },
    { t: tr('t.chirp.56a3ed', 'Chirp', 'だんだん速い波'), e: ['sin(x^2)'], r: ['0', '7'], f: [(x) => Math.sin(x * x)], n: 400 },
    { t: tr('t.growing-wave.b00f28', 'Growing wave', '広がる波'), e: ['x sin(x)', 'x', '−x'], r: ['-20', '20'], f: [(x) => x * Math.sin(x), (x) => x, (x) => -x] }
  ];
  const SAMPLES3D = [
    { t: tr('t.mountains.06beda', 'Mountains', '山の地形'), e: ['3e^(−((x − 1)^2 + (y − 1)^2) / 2) + 2e^(−((x + 2)^2 + (y + 1)^2) / 1.5) + 1.2e^(−(x − 2)^2 − (y + 2)^2) + 0.12sin(3x) cos(3y)'], r: ['-4', '4', '-4', '4'], res: '61', n: 33,
      f: [(x, y) => 3 * Math.exp(-((x - 1) ** 2 + (y - 1) ** 2) / 2) + 2 * Math.exp(-((x + 2) ** 2 + (y + 1) ** 2) / 1.5) + 1.2 * Math.exp(-((x - 2) ** 2) - (y + 2) ** 2) + 0.12 * Math.sin(3 * x) * Math.cos(3 * y)] },
    { t: tr('t.solid-heart.d5f92b', 'Solid heart', '立体のハート'), e: ['0.6√(x^2 y^3 − (x^2 + y^2 − 1)^3)', '−0.6√(x^2 y^3 − (x^2 + y^2 − 1)^3)'], r: ['-1.3', '1.3', '-1.2', '1.4'], res: '81', eq: true, n: 45, one: true, view: { az: -0.3, el: 1 },
      f: [(x, y) => 0.6 * Math.sqrt(x * x * y ** 3 - (x * x + y * y - 1) ** 3), (x, y) => -0.6 * Math.sqrt(x * x * y ** 3 - (x * x + y * y - 1) ** 3)] },
    { t: tr('t.egg-carton.f1651a', 'Egg carton', '波（卵パック）'), e: ['sin(x) cos(y)'], r: ['-5', '5', '-5', '5'], f: [(x, y) => Math.sin(x) * Math.cos(y)] },
    { t: tr('t.ripple.7148d0', 'Ripple', '波紋'), e: ['cos(√(x^2 + y^2)) e^(−(x^2 + y^2) / 60)'], r: ['-10', '10', '-10', '10'], res: '61', n: 29,
      f: [(x, y) => Math.cos(hyp(x, y)) * Math.exp(-(x * x + y * y) / 60)] },
    { t: tr('t.sphere.0446c3', 'Sphere', '球'), e: ['√(4 − x^2 − y^2)', '−√(4 − x^2 − y^2)'], r: ['-2.2', '2.2', '-2.2', '2.2'], res: '61', eq: true, disk: '2', n: 41, one: true, rims: { kind: 'ring', c: 0, R: 2, groups: [[0, 1]] },
      f: [(x, y) => Math.sqrt(4 - x * x - y * y), (x, y) => -Math.sqrt(4 - x * x - y * y)] },
    { t: tr('t.doughnut.e32b90', 'Doughnut', 'ドーナツ'), e: ['√(1 − (√(x^2 + y^2) − 2)^2)', '−√(1 − (√(x^2 + y^2) − 2)^2)'], r: ['-3.3', '3.3', '-3.3', '3.3'], res: '61', eq: true, n: 45, one: true, rims: { kind: 'ring', c: 2, R: 1, groups: [[0, 1]] },
      f: [(x, y) => Math.sqrt(1 - (hyp(x, y) - 2) ** 2), (x, y) => -Math.sqrt(1 - (hyp(x, y) - 2) ** 2)] },
    { t: tr('t.saddle.530f84', 'Saddle', '鞍（くら）'), e: ['x^2 − y^2'], r: ['-2', '2', '-2', '2'], f: [(x, y) => x * x - y * y] },
    { t: tr('t.bowl-and-lid.642967', 'Bowl and lid', 'おわんとふた'), e: ['x^2 + y^2', '4'], r: ['-2', '2', '-2', '2'], disk: '2', f: [(x, y) => x * x + y * y, () => 4] },
    { t: tr('t.hill.48e1ad', 'Hill', '山'), e: ['e^(−(x^2 + y^2))'], r: ['-2.5', '2.5', '-2.5', '2.5'], f: [(x, y) => Math.exp(-(x * x + y * y))] },
    { t: tr('t.peaks.d11a88', 'Peaks', '山と谷'), e: ['3 (1 − x)^2 e^(−x^2 − (y + 1)^2) − 10 (x / 5 − x^3 − y^5) e^(−x^2 − y^2) − e^(−(x + 1)^2 − y^2) / 3'], r: ['-3', '3', '-3', '3'], res: '61', n: 25,
      f: [(x, y) => 3 * (1 - x) ** 2 * Math.exp(-x * x - (y + 1) ** 2) - 10 * (x / 5 - x ** 3 - y ** 5) * Math.exp(-x * x - y * y) - Math.exp(-((x + 1) ** 2) - y * y) / 3] },
    { t: tr('t.double-cone.c8e3a2', 'Double cone', '2 つの円錐'), e: ['√(x^2 + y^2)', '−√(x^2 + y^2)'], r: ['-2', '2', '-2', '2'], eq: true, f: [(x, y) => hyp(x, y), (x, y) => -hyp(x, y)] },
    { t: tr('t.monkey-saddle.f8c3cf', 'Monkey saddle', 'モンキーサドル'), e: ['x^3 − 3x y^2'], r: ['-1.5', '1.5', '-1.5', '1.5'], f: [(x, y) => x * x * x - 3 * x * y * y] },
    { t: tr('t.crossing-waves.4fb5d7', 'Crossing waves', '交わる波'), e: ['sin(x) + sin(y)'], r: ['-6', '6', '-6', '6'], f: [(x, y) => Math.sin(x) + Math.sin(y)] },
    { t: tr('t.twisted-plane.a49d08', 'Twisted plane', 'ねじれた面'), e: ['x y'], r: ['-2', '2', '-2', '2'], f: [(x, y) => x * y] },
    { t: tr('t.pyramid.38d1f1', 'Pyramid', 'ピラミッド'), e: ['2 − abs(x) − abs(y)'], r: ['-2', '2', '-2', '2'], f: [(x, y) => 2 - Math.abs(x) - Math.abs(y)] },
    { t: tr('t.rings.75b04b', 'Rings', '輪の波'), e: ['sin(x^2 + y^2) / (1 + x^2 + y^2)'], r: ['-3', '3', '-3', '3'], res: '61', n: 33, f: [(x, y) => Math.sin(x * x + y * y) / (1 + x * x + y * y)] }
  ];
  // the expressions of a sample for the angle setting in use
  // ({…}: a sum that is an angle as a whole)
  const sampleExprs = (d) => d.e.map((t) => (d.k === 'polar' || d.k === 'param' ? t : QalcCore.angles.radians(t, S.angle)));
  const THUMB_W = 84, THUMB_H = 60;
  function thumbContext(c) {
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    c.width = Math.round(THUMB_W * dpr); c.height = Math.round(THUMB_H * dpr);
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, THUMB_W, THUMB_H);
    return g;
  }
  // (1.15.0) the small picture of a parametric, polar or implicit sample
  function thumbCurve(c, d) {
    const g = thumbContext(c), W = THUMB_W, H = THUMB_H, pad = 5;
    let pts = [];
    if (d.k === 'implicit') {
      const n = 60, x0 = Number(d.r[0]), x1 = Number(d.r[1]), hy = (x1 - x0) * H / W / 2, xs = gridAxis(x0, x1, n), ys = gridAxis(-hy, hy, Math.round(n * H / W));
      const z = []; for (const y of ys) for (const x of xs) z.push(d.F(x, y));
      const s = marchCells(z, xs, ys, xs.length, ys.length, null);
      const X = (x) => (x - x0) / (x1 - x0) * W, Y = (y) => H / 2 - y / (2 * hy) * H;
      g.strokeStyle = 'rgba(128,128,128,0.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); g.moveTo(X(0), 0); g.lineTo(X(0), H); g.stroke();
      g.strokeStyle = COLORS[0]; g.lineWidth = 1.7; g.lineCap = 'round'; g.beginPath();
      for (let q = 0; q < s.length; q += 4) { g.moveTo(X(s[q]), Y(s[q + 1])); g.lineTo(X(s[q + 2]), Y(s[q + 3])); }
      g.stroke();
      return;
    }
    const a = 0, b = d.tr[1] === 'π' ? Math.PI : 2 * Math.PI, N = 240;
    for (let i = 0; i <= N; i++) { const q = a + (b - a) * i / N; if (d.k === 'param') pts.push(d.p(q)); else { const r = d.p(q); pts.push([r * Math.cos(q), r * Math.sin(q)]); } }
    let lx = Infinity, hx = -Infinity, ly = Infinity, hy = -Infinity;
    for (const [x, y] of pts) { lx = Math.min(lx, x); hx = Math.max(hx, x); ly = Math.min(ly, y); hy = Math.max(hy, y); }
    const s = Math.min((W - 2 * pad) / ((hx - lx) || 1), (H - 2 * pad) / ((hy - ly) || 1));
    const X = (x) => W / 2 + (x - (lx + hx) / 2) * s, Y = (y) => H / 2 - (y - (ly + hy) / 2) * s;
    g.strokeStyle = 'rgba(128,128,128,0.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); g.moveTo(X(0), 0); g.lineTo(X(0), H); g.stroke();
    g.strokeStyle = COLORS[0]; g.lineWidth = 1.7; g.lineJoin = 'round'; g.beginPath();
    pts.forEach(([x, y], i) => { if (i) g.lineTo(X(x), Y(y)); else g.moveTo(X(x), Y(y)); });
    g.stroke();
  }
  function thumb2d(c, d) {
    if (d.k) return thumbCurve(c, d);
    const g = thumbContext(c), W = THUMB_W, H = THUMB_H, N = d.n || 140;
    const x0 = Number(d.r[0]), x1 = Number(d.r[1]);
    const ys = d.f.map((f) => { const a = []; for (let i = 0; i <= N; i++) { const v = f(x0 + (x1 - x0) * i / N); a.push(isFinite(v) ? v : NaN); } return a; });
    let lo = Infinity, hi = -Infinity;
    if (d.y) { lo = d.y[0]; hi = d.y[1]; } else for (const a of ys) for (const v of a) if (v === v) { if (v < lo) lo = v; if (v > hi) hi = v; }
    if (!(hi > lo)) { lo -= 1; hi += 1; }
    const pad = 5;
    let sx = (W - 2 * pad) / (x1 - x0), sy = (H - 2 * pad) / (hi - lo);
    if (d.eq) sx = sy = Math.min(sx, sy);
    const X = (x) => W / 2 + (x - (x0 + x1) / 2) * sx, Y = (y) => H / 2 - (y - (lo + hi) / 2) * sy;
    g.strokeStyle = 'rgba(128,128,128,0.5)'; g.lineWidth = 1; g.beginPath();
    if (lo < 0 && hi > 0) { g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); }
    if (x0 < 0 && x1 > 0) { g.moveTo(X(0), 0); g.lineTo(X(0), H); }
    g.stroke();
    ys.forEach((a, si) => {
      g.strokeStyle = COLORS[si % COLORS.length]; g.lineWidth = 1.7; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
      let pen = false, prev = NaN;
      a.forEach((v, i) => {
        // outside the picture, or a jump across a pole: the line stops
        if (v !== v || v < lo - (hi - lo) * 0.2 || v > hi + (hi - lo) * 0.2 || (pen && Math.abs(v - prev) > (hi - lo) * 0.8)) { pen = false; prev = v; return; }
        const px = X(x0 + (x1 - x0) * i / N), py = Y(v);
        if (pen) g.lineTo(px, py); else g.moveTo(px, py);
        pen = true; prev = v;
      });
      g.stroke();
    });
  }
  // a small surface: the cells of a coarse grid, lit and laid over the pixels as in the 3D graph
  // (surfacePaint, 1.9.2), seen as the 3D graph is at first
  function thumb3d(c, d) {
    const g = thumbContext(c), W = THUMB_W, H = THUMB_H, n = d.n || 19;
    const V = d.view || VIEW3D, ca = Math.cos(V.az), sa = Math.sin(V.az), ce = Math.cos(V.el), se = Math.sin(V.el);
    const [x0, x1, y0, y1] = d.r.map(Number);
    const surf = d.f.map((f) => { const z = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = f(x0 + (x1 - x0) * i / (n - 1), y0 + (y1 - y0) * j / (n - 1)); z.push(isFinite(v) ? v : NaN); } return z; });
    let z0 = Infinity, z1 = -Infinity;
    for (const z of surf) for (const v of z) if (v === v) { if (v < z0) z0 = v; if (v > z1) z1 = v; }
    if (!(z1 > z0)) { z0 -= 1; z1 += 1; }
    let EX = 1, EY = 1, EZ = ZS;
    if (d.eq) { const M = Math.max(x1 - x0, y1 - y0, z1 - z0); EX = (x1 - x0) / M; EY = (y1 - y0) / M; EZ = (z1 - z0) / M; }
    const EH = Math.hypot(EX, EY);
    const sc = Math.min((W - 4) / (2 * EH), (H - 4) / (2 * (EZ * Math.abs(ce) + EH * Math.abs(se))));
    const X = (i) => x0 + (x1 - x0) * i / (n - 1), Y = (j) => y0 + (y1 - y0) * j / (n - 1);
    const Uu = (x) => ((x - x0) / (x1 - x0) * 2 - 1) * EX, Vv = (y) => ((y - y0) / (y1 - y0) * 2 - 1) * EY, Ww = (v) => ((v - z0) / (z1 - z0) * 2 - 1) * EZ;
    // a corner of a triangle (as for the 3D graph, 1.9.2): screen x, y, depth, the normal in the camera's
    // axes, the color and the grid coordinates
    const many = d.f.length > 1 && !d.one;
    const vert = (x, y, v, nu, nv, nw, si) => {
      const u = Uu(x), vv = Vv(y), w = Ww(v), xr = u * ca - vv * sa, yr = u * sa + vv * ca;
      const t = Math.max(0, Math.min(1, (v - z0) / (z1 - z0)));
      const col = many ? hexRgb(COLORS[si % COLORS.length]).map((c3) => c3 * (0.6 + 0.4 * t)) : viridis(t);
      return [W / 2 + xr * sc, H / 2 - (w * ce + yr * se) * sc, yr * ce - w * se,
        nu * ca - nv * sa, nu * sa * se + nv * ca * se + nw * ce, nu * sa * ce + nv * ca * ce - nw * se,
        col[0], col[1], col[2], (x - x0) / (x1 - x0) * (n - 1), (y - y0) / (y1 - y0) * (n - 1)];
    };
    const tb = triBuf(null);
    surf.forEach((z, si) => {
      const f = d.f[si];
      const ok = (k) => z[k] === z[k];
      // the normal at a grid point, from the slopes to its neighbours (in the box's axes)
      const du = 2 * EX / (n - 1), dv = 2 * EY / (n - 1);
      const nrm = (k) => {
        const i = k % n, j = (k / n) | 0, il = i > 0 && ok(k - 1) ? i - 1 : i, ir = i < n - 1 && ok(k + 1) ? i + 1 : i;
        const jl = j > 0 && ok(k - n) ? j - 1 : j, jr = j < n - 1 && ok(k + n) ? j + 1 : j;
        const gu = ir > il ? (Ww(z[j * n + ir]) - Ww(z[j * n + il])) / ((ir - il) * du) : 0, gv = jr > jl ? (Ww(z[jr * n + i]) - Ww(z[jl * n + i])) / ((jr - jl) * dv) : 0;
        return [-gu, -gv, 1];
      };
      const vk = (k) => { const nn = nrm(k); return vert(X(k % n), Y((k / n) | 0), z[k], nn[0], nn[1], nn[2], si); };
      // the edge of the real values (a sphere, 1.8.3): on a cell side from a corner with a value to one
      // without, the last point with a value, found by halving (as refineRims does for the 3D graph),
      // so that the two halves of a sphere meet instead of leaving a torn band between them; there the
      // surface stands upright (its normal is level)
      const rim = (ka, kb) => {
        const xa = X(ka % n), ya = Y(Math.floor(ka / n)), xb = X(kb % n), yb = Y(Math.floor(kb / n));
        let lo = 0, hi = 1;
        for (let it = 0; it < 20; it++) { const m = (lo + hi) / 2; if (isFinite(f(xa + (xb - xa) * m, ya + (yb - ya) * m))) lo = m; else hi = m; }
        const x = xa + (xb - xa) * lo, y = ya + (yb - ya) * lo, nn = nrm(ka), h = Math.hypot(nn[0], nn[1]);
        return h > 0.05 ? vert(x, y, f(x, y), nn[0] / h, nn[1] / h, 0, si) : vert(x, y, f(x, y), Uu(xb) - Uu(xa), Vv(yb) - Vv(ya), 0, si);
      };
      for (let j = 0; j + 1 < n; j++) for (let i = 0; i + 1 < n; i++) {
        const ks = [j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i];
        const real = ks.filter(ok).length;
        if (!real) continue;
        const poly = [];
        ks.forEach((k, m) => {
          const k2 = ks[(m + 1) % 4];
          if (ok(k)) poly.push(vk(k));
          if (ok(k) !== ok(k2) && real < 4) poly.push(ok(k) ? rim(k, k2) : rim(k2, k));
        });
        for (let m = 1; m + 1 < poly.length; m++) tb.add(poly[0], poly[m], poly[m + 1]);
      }
    });
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    surfacePaint(g, tb, { W, H, q: dpr, dark: document.documentElement.classList.contains('dark'), mesh: [0, 0, 0, 0.16, 0.5], fade: null, cache: null });
  }
  // the row of samples; run(sample) draws one
  function buildSamples(defs, is3d, run, cap) {
    const row = el('div', { class: 'samples', role: 'group', 'aria-label': cap ? cap.label : tr('t.samples.0fb594', 'Samples', 'サンプル') });
    for (const d of defs) {
      const c = el('canvas', { 'aria-hidden': 'true' });
      const b = tapButton({ class: 'sample', title: d.t }, () => {
        for (const x of row.children) x.classList.toggle('on', x === b);
        run(d);
        seeGraphFrom(row);
      });
      b.append(c, el('span', { text: d.t }));
      row.append(b);
      try { (is3d ? thumb3d : thumb2d)(c, d.thumb || d); } catch (e) { /* a picture is not needed to use the sample */ }
    }
    const wrap = el('div', { class: 'smp-wrap' }, el('div', { class: 'smp-cap', text: cap ? cap.text : tr('t.samples-tap-one-to-draw-it.263906', 'Samples (tap one to draw it)', 'サンプル（タップすると描きます）') }), QC.ui.band(row, [tr('t.show-all.50a279', 'Show all', '全部見る'), tr('t.close.bbfa77', 'Close', '閉じる'), row.getAttribute('aria-label')]));
    wrap.clearChoice = () => { for (const x of row.children) x.classList.remove('on'); };
    return wrap;
  }
  // ((1.18.1, found by the search for buttons that do nothing) a sample or a lesson tapped below the graph, with the graph scrolled
  // out of sight (a box of the tools open above them): it was drawn where it was not seen, and only its card was marked. The graph
  // of the same mode (2D or 3D) is brought into sight, when it is not seen whole
  function seeGraphFrom(node) {
    let m = node.parentElement;
    while (m && !m.querySelector('.plot-wrap')) m = m.parentElement;
    const w = m && m.querySelector('.plot-wrap');
    if (!w) return;
    requestAnimationFrame(() => {
      const body = w.closest('.panel-body');
      if (!body) return;
      const r = w.getBoundingClientRect(), b = body.getBoundingClientRect();
      if (r.top >= b.top - 1 && r.bottom <= b.bottom + 1) return;
      QC.toSight(w, { block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }
  function drawSample2d(d) {
    P.cards.clear(P.cards.samples);
    openPlotWith(sampleExprs(d), { range: d.r, trange: d.tr, equal: !!d.eq, sample: true });
  }
  // ---- (1.18.0, ③ Learn by moving) Graphs to learn from with the sliders of the 2D graph (free): a quadratic a(x − p)² + q, a sine
  // A sin(ωx + φ), a tangent and its slope, rectangles that come near an integral, a Taylor polynomial, a throw, simple and damped
  // oscillation. A second row of the samples ("Learn by moving"). Each sets its sliders (range, step, first value) and, while its formulas
  // are in the box, shows what the letters mean and a line worked out from them (the vertex, the slope …), and draws its own marks (the
  // vertex, the point of the tangent, the rectangles). sl: letter → [min, max, step, first value]; note(): the letters; info(v): the line
  // (v: the values of the sliders); over(g, sx, sy, v, css): marks; thumb: the small picture when it is not that of e. A letter before "(" is
  // a function to the sliders (a(x − p): "a ×" is written).
  const lnum = (x, d) => { if (!isFinite(x)) return '—'; const r = Number(Number(x).toPrecision(d || 4)); return decSign(String(Object.is(r, -0) ? 0 : r)).replace(/^-/, '−'); };
  const lessonDot = (g, x, y, css, label) => {
    if (!isFinite(x) || !isFinite(y)) return;
    g.fillStyle = '#e11d48'; g.strokeStyle = css.getPropertyValue('--plot-bg').trim() || '#fff'; g.lineWidth = 2;
    g.beginPath(); g.arc(x, y, 5.5, 0, Math.PI * 2); g.fill(); g.stroke();
    if (label) { g.fillStyle = css.getPropertyValue('--plot-axis').trim(); g.font = '12px system-ui, sans-serif'; g.textBaseline = 'bottom'; g.textAlign = 'left'; g.fillText(label, x + 7, Math.max(y - 5, 14)); }
  };
  const fact = (n) => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
  const LESSONS2D = [
    { id: 'quad', t: tr('t.quadratic.0691e7', 'Quadratic', '二次関数'), e: ['a × (x − p)^2 + q'], r: ['-6', '6'], sl: { a: [-3, 3, 0.1, 1], p: [-4, 4, 0.1, 1], q: [-5, 5, 0.1, -2] },
      f: [(x) => (x - 1) ** 2 - 2], note: () => tr('t.y-a-x-p-q-a-is-the-opening-p.42eeb5', 'y = a(x − p)² + q: a is the opening, (p, q) the vertex', 'y = a(x − p)² + q：a は開き方、(p, q) は頂点'),
      info: (v) => trf('t.vertex-axis-x.9ddb4b', 'Vertex ({0}, {1}), axis x = {0}. {2}', '頂点 ({0}, {1})、軸 x = {0}。{2}', lnum(v.p), lnum(v.q),
        v.a > 0 ? tr('t.a-0-it-opens-upward.1fb829', 'a > 0: it opens upward', 'a > 0：下に凸') : v.a < 0 ? tr('t.a-0-it-opens-downward.bc8a39', 'a < 0: it opens downward', 'a < 0：上に凸') : tr('t.a-0-a-straight-line.98b654', 'a = 0: a straight line', 'a = 0：直線')),
      over: (g, sx, sy, v, css) => {
        g.save(); g.setLineDash([5, 4]); g.strokeStyle = css.getPropertyValue('--plot-axis').trim(); g.lineWidth = 1;
        g.beginPath(); g.moveTo(sx(v.p), 0); g.lineTo(sx(v.p), 4000); g.stroke(); g.restore();
        lessonDot(g, sx(v.p), sy(v.q), css, '(' + lnum(v.p) + ', ' + lnum(v.q) + ')');
      } },
    { id: 'sine', t: tr('t.sine-wave.8532de', 'Sine wave', '三角関数の波'), e: ['A sin(w x + p)', 'sin(x)'], r: ['-7', '7'], sl: { A: [-3, 3, 0.1, 2], w: [0.1, 4, 0.1, 2], p: [-3.2, 3.2, 0.1, 1] },
      f: [(x) => 2 * Math.sin(2 * x + 1), Math.sin], note: () => tr('t.y-a-sin-x-w-is-p-is-in.f4aff1', 'y = A sin(ωx + φ) (w is ω, p is φ in radians), and sin x', 'y = A sin(ωx + φ)（w が ω、p が φ。ラジアン）と sin x'),
      info: (v) => trf('t.amplitude-period-2-shifted.e0539a', 'Amplitude {0}, period 2π/ω = {1}, shifted by −φ/ω = {2}', '振幅 {0}、周期 2π/ω = {1}、ずれ −φ/ω = {2}', lnum(Math.abs(v.A)), lnum(2 * Math.PI / v.w), lnum(-v.p / v.w)) },
    { id: 'tangent', t: tr('t.tangent-and-slope.97cafd', 'Tangent and slope', '接線と傾き'), e: ['x^3 − 3x', '(3a^2 − 3)(x − a) + a^3 − 3a'], r: ['-3', '3'], sl: { a: [-2.5, 2.5, 0.05, 1.5] },
      f: [(x) => x ** 3 - 3 * x, (x) => 3.75 * (x - 1.5) - 1.125], thumb: null,
      note: () => tr('t.f-x-x-3x-and-its-tangent-at.c8b503', 'f(x) = x³ − 3x and its tangent at x = a: move a and watch the slope, the derivative f′(a)', 'f(x) = x³ − 3x と、x = a での接線。a を動かすと、傾き（微分係数 f′(a)）が変わります'),
      info: (v) => trf('t.at-x-f-slope-f-3a-3.70fbde', 'At x = {0}: f({0}) = {1}, slope f′({0}) = 3a² − 3 = {2}{3}', 'x = {0} で f({0}) = {1}、傾き f′({0}) = 3a² − 3 = {2}{3}', lnum(v.a), lnum(v.a ** 3 - 3 * v.a), lnum(3 * v.a * v.a - 3),
        Math.abs(3 * v.a * v.a - 3) < 0.03 ? tr('t.0-a-top-or-a-bottom.37a6ba', ' (0: a maximum or a minimum)', '（0：山か谷）') : ''),
      over: (g, sx, sy, v, css) => lessonDot(g, sx(v.a), sy(v.a ** 3 - 3 * v.a), css) },
    { id: 'riemann', t: tr('t.rectangles-integral.291af4', 'Rectangles → integral', '区分求積'), e: ['(2/n ceil(n x/2))^2', 'x^2'], r: ['0', '2'], sl: { n: [1, 40, 1, 4] },
      f: [(x) => x * x], thumb: { f: [(x) => x * x, (x) => (Math.ceil(x * 2) / 2) ** 2], r: ['0', '2'] },
      note: () => tr('t.n-rectangles-under-y-x-from.b47894', 'n rectangles under y = x² from 0 to 2, each as high as its right end: their sum comes near the integral', 'y = x² の 0 から 2 までを n 個の長方形で（高さは右端の値）。n を増やすと、和が積分に近づきます'),
      info: (v) => { const n = Math.max(1, Math.round(v.n)), S = 4 * (n + 1) * (2 * n + 1) / (3 * n * n);
        return trf('t.rectangles-their-sum-s-the.16b07a', '{0} rectangles: their sum S = {1}; the integral ∫₀² x² dx = 8/3 ≈ 2.667; S − 8/3 = {2}', '長方形 {0} 個の面積の和 S = {1}、積分 ∫₀² x² dx = 8/3 ≈ 2.667、S − 8/3 = {2}', n, lnum(S, 5), lnum(S - 8 / 3, 3)); },
      over: (g, sx, sy, v, css) => {
        const n = Math.max(1, Math.round(v.n)), h = 2 / n;
        g.save(); g.fillStyle = 'rgba(37, 99, 235, 0.16)'; g.strokeStyle = 'rgba(37, 99, 235, 0.55)'; g.lineWidth = 1;
        for (let k = 1; k <= n; k++) { const x0 = sx((k - 1) * h), x1 = sx(k * h), y = sy((k * h) ** 2), y0 = sy(0); g.fillRect(x0, y, x1 - x0, y0 - y); g.strokeRect(x0 + 0.5, y + 0.5, x1 - x0 - 1, y0 - y); }
        g.restore();
      } },
    { id: 'taylor', t: tr('t.taylor-polynomial.d7d692', 'Taylor polynomial', 'テイラー展開'), e: ['sin(x)', 'sum((−1)^y x^(2y + 1)/(2y + 1)!, 0, n, y)'], r: ['-7', '7'], sl: { n: [0, 8, 1, 2] },
      f: [Math.sin, (x) => x - x ** 3 / 6 + x ** 5 / 120], thumb: { f: [Math.sin, (x) => x - x ** 3 / 6 + x ** 5 / 120], r: ['-7', '7'], y: [-2, 2] },
      note: () => tr('t.sin-x-and-its-taylor.7085ff', 'sin x and its Taylor polynomial x − x³/3! + x⁵/5! − …: with more terms it follows sin x farther (x in radians)', 'sin x と、テイラー展開の多項式 x − x³/3! + x⁵/5! − …。項を増やすと、遠くまで sin x に重なります（x はラジアン）'),
      info: (v) => { const n = Math.max(0, Math.round(v.n)); let P = 0; for (let k = 0; k <= n; k++) P += (-1) ** k * 2 ** (2 * k + 1) / fact(2 * k + 1);
        return trf('t.up-to-x-at-x-2-the.2a6e9b', 'Up to x^{0}: at x = 2 the polynomial is {1}, sin 2 = {2}', 'x^{0} の項まで：x = 2 で多項式は {1}、sin 2 = {2}', 2 * n + 1, lnum(P, 6), lnum(Math.sin(2), 6)); },
      over: (g, sx, sy, v, css) => { const n = Math.max(0, Math.round(v.n)); let P = 0; for (let k = 0; k <= n; k++) P += (-1) ** k * 2 ** (2 * k + 1) / fact(2 * k + 1); lessonDot(g, sx(2), sy(P), css); } },
    { id: 'throw', t: tr('t.a-throw.938090', 'Projectile motion', '放物運動'), e: ['x = 2 v^2 sin(q°) cos(q°) t / 9.8, y = 2 v^2 sin(q°)^2 (t − t^2) / 9.8'], tr: ['0', '1'], eq: true, sl: { v: [1, 30, 0.5, 15], q: [5, 85, 1, 45] },
      f: [(x) => 0], thumb: { f: [(x) => x * (2 - x)], r: ['-0.2', '2.2'], eq: true },
      note: () => tr('t.thrown-at-v-m-s-and-q-no-air.6c37df', 'Thrown at v m/s and q° (no air, g = 9.8 m/s²): x = v cos θ · t, y = v sin θ · t − g t²/2', '速さ v m/s、角度 q° で投げる（空気の抵抗なし、g = 9.8 m/s²）：x = v cos θ · t、y = v sin θ · t − g t²/2'),
      info: (v) => { const th = v.q * Math.PI / 180, g0 = 9.8;
        return trf('t.range-m-highest-m-s-in-the.a97056', 'Range {0} m, highest {1} m, {2} s in the air (the farthest at 45°)', '飛ぶ距離 {0} m、最高点 {1} m、滞空 {2} 秒（45° でいちばん遠く）', lnum(v.v * v.v * Math.sin(2 * th) / g0), lnum((v.v * Math.sin(th)) ** 2 / (2 * g0)), lnum(2 * v.v * Math.sin(th) / g0)); },
      over: (g, sx, sy, v, css) => { const th = v.q * Math.PI / 180; lessonDot(g, sx(v.v * v.v * Math.sin(2 * th) / 19.6), sy((v.v * Math.sin(th)) ** 2 / 19.6), css); } },
    { id: 'osc', t: tr('t.oscillation.5e15a3', 'Oscillation', '単振動・減衰振動'), e: ['A e^(−b x) cos(w x)', 'A e^(−b x)', '−A e^(−b x)'], r: ['0', '15'], sl: { A: [0.2, 3, 0.1, 2], b: [0, 1, 0.01, 0.15], w: [0.2, 6, 0.1, 2] },
      f: [(x) => 2 * Math.exp(-0.15 * x) * Math.cos(2 * x), (x) => 2 * Math.exp(-0.15 * x), (x) => -2 * Math.exp(-0.15 * x)], thumb: null,
      note: () => tr('t.y-a-e-bx-cos-x-w-is-b-0-is.2bb699', 'y = A e^(−bx) cos(ωx) (w is ω): b = 0 is simple harmonic motion; a larger b dies away sooner', 'y = A e^(−bx) cos(ωx)（w が ω）：b = 0 は単振動。b を大きくすると早く小さくなります'),
      info: (v) => (v.b === 0 ? trf('t.simple-harmonic-motion.7f62c4', 'Simple harmonic motion: amplitude {0}, period 2π/ω = {1}', '単振動：振幅 {0}、周期 2π/ω = {1}', lnum(v.A), lnum(2 * Math.PI / v.w))
        : trf('t.damped-the-amplitude-falls.b26f17', 'Damped: the amplitude falls to 1/e in 1/b = {0}; the zeros come every π/ω = {1}', '減衰振動：振幅が 1/e になるまで 1/b = {0}、0 になる間隔は π/ω = {1}', lnum(1 / v.b), lnum(Math.PI / v.w))) }
  ];
  // ---- (2.3.0, feature/samples-230, the owner's yes of 12-24) Graphs from work and daily life, the first row under the graph: savings, the break-even
  // point, a loan, the way a car needs to stop, the length of the day (2D, as the lessons: sliders and a line with the answer) and a price, a
  // box, a hot plate (3D, with words). The amounts of the language's own money: big (in its big unit) for savings and loans, small for a price.
  const CASH = Object.assign({ big: '', save: [10, 2000, 10, 300], loan: [10000, 1000000, 10000, 200000], years: 30, rate: 4, small: '', k: 1 }, {
    ja: { big: ' 万円', save: [0.5, 20, 0.5, 3], loan: [100, 8000, 100, 3000], years: 35, rate: 2, small: ' 円', k: 100 },
    ko: { big: '만 원', save: [5, 200, 5, 30], loan: [1000, 80000, 1000, 30000], small: '원', k: 1000 },
    'zh-TW': { big: ' 萬元', save: [0.1, 10, 0.1, 0.5], loan: [50, 3000, 50, 1000], rate: 2, small: ' 元', k: 10 },
    id: { big: ' juta rupiah', save: [0.1, 10, 0.1, 0.5], loan: [50, 2000, 50, 500], rate: 8, small: ' rupiah', k: 1000 } }[LANG]);
  // (a number of the line: whole and in groups from 1,000 up, else 4 digits)
  const lifeNum = (x) => (isFinite(x) && Math.abs(x) >= 1000 ? groupedNum(String(Math.round(x))) : lnum(x));
  const bigCash = (x) => lifeNum(x) + CASH.big, smallCash = (x) => lifeNum(x) + CASH.small;
  const saved = (v, x) => v.a * ((1 + v.r / 1200) ** (12 * x) - 1) / (v.r / 1200);
  const monthly = (v) => { const i = v.r / 1200; return v.a * i / (1 - (1 + i) ** (-12 * v.n)); };
  const braked = (v, kmh, grip) => v.a * kmh / 3.6 + (kmh / 3.6) ** 2 / (2 * 9.8 * grip);
  const dayHours = (q, day) => 24 / Math.PI * Math.acos(-Math.tan(q * Math.PI / 180) * Math.tan(0.409 * Math.sin(2 * Math.PI * (day - 81) / 365)));
  const LIFE2D = [
    { id: 'savings', life: true, t: tr('t.monthly-savings.f34a79', 'Monthly savings', '毎月の積立'), e: ['a × ((1 + r/1200)^(12x) − 1) / (r/1200)', '12a x'], r: ['0', '30'], sl: { a: CASH.save, r: [0.1, 10, 0.1, 4] },
      f: [(x) => saved({ a: 1, r: 4 }, x), (x) => 12 * x],
      note: () => tr('t.upper-line-a-put-in-every.6ea698', 'Upper line: a put in every month at r % a year, after x years. Straight line: what you put in', '上の線：毎月 a を年 r % で積み立てた x 年後の額。まっすぐな線：自分で入れた額'),
      info: (v) => trf('t.a-month-at-after-30-years.b0577c', '{0} a month at {1}%: after 30 years {2} (put in: {3}, gain: {4})', '毎月 {0}・年 {1}%：30 年後に {2}（入れた額 {3}、ふえた額 {4}）', bigCash(v.a), lnum(v.r), bigCash(saved(v, 30)), bigCash(360 * v.a), bigCash(saved(v, 30) - 360 * v.a)) },
    { id: 'breakeven', life: true, t: tr('t.break-even-point.2c8738 (graph)', 'Break-even point', '何個で黒字か'), e: ['c x', 'a + b x'], r: ['0', '200'], sl: { a: [0, 1000 * CASH.k, 10 * CASH.k, 300 * CASH.k], b: [0, 10 * CASH.k, 0.1 * CASH.k, 2 * CASH.k], c: [0, 20 * CASH.k, 0.1 * CASH.k, 5 * CASH.k] },
      f: [(x) => 5 * x, (x) => 300 + 2 * x],
      note: () => tr('t.sales-c-x-and-costs-a-b-x.b3dce3', 'Sales c x and costs a + b x for x pieces: a the fixed costs, b the cost of one, c its price', 'x 個売ったときの売上 c x と費用 a + b x：a は固定費、b は 1 個の原価、c は 1 個の値段'),
      info: (v) => (v.c > v.b ? trf('t.from-pieces-on-the-sales.8eb3c4', 'From {0} pieces on the sales cover the costs (sales {1})', '{0} 個で元が取れます（売上 {1}）', lifeNum(Math.ceil(v.a / (v.c - v.b) - 1e-9)), smallCash(v.c * Math.ceil(v.a / (v.c - v.b) - 1e-9)))
        : tr('t.the-price-c-is-not-above-the.aa188b', 'The price c is not above the cost b: no number of pieces covers the costs', '値段 c が原価 b より高くないので、何個売っても元が取れません')),
      over: (g, sx, sy, v, css) => { if (v.c > v.b) lessonDot(g, sx(v.a / (v.c - v.b)), sy(v.c * v.a / (v.c - v.b)), css); } },
    { id: 'loan', life: true, t: tr('t.loan-balance.7d26de', 'Loan balance', 'ローンの残高'), e: ['max(0, a × ((1 + r/1200)^(12n) − (1 + r/1200)^(12x)) / ((1 + r/1200)^(12n) − 1))', 'max(0, a × (1 − x/n))'], r: ['0', String(CASH.years)],
      sl: { a: CASH.loan, r: [0.1, 15, 0.1, CASH.rate], n: [1, 40, 1, CASH.years] }, f: [(x) => (1.02 ** 35 - 1.02 ** x) / (1.02 ** 35 - 1), (x) => 1 - x / 35], thumb: { f: [(x) => (1.05 ** 35 - 1.05 ** x) / (1.05 ** 35 - 1), (x) => 1 - x / 35], r: ['0', '35'] },
      note: () => tr('t.what-is-left-after-x-years.e73e14', 'What is left after x years of a loan of a at r % a year, paid back in equal monthly payments over n years. Straight line: without interest', 'a を年 r % で借り、毎月同じ額を n 年で返すときの、x 年後の残り。まっすぐな線：利息がないとき'),
      info: (v) => trf('t.a-month-of-interest-in-all.a20879', '{0} a month, {1} interest in total', '毎月の返済 {0}、利息は全部で {1}', bigCash(monthly(v)), bigCash(monthly(v) * 12 * v.n - v.a)) },
    { id: 'stopping', life: true, t: tr('t.stopping-distance.3baadb', 'Stopping distance', '車が止まる距離'), e: ['a x/3.6 + (x/3.6)^2 / (2 × 9.8 b)', 'a x/3.6 + (x/3.6)^2 / (2 × 9.8 × 0.7)', 'a x/3.6'], r: ['0', '120'], sl: { a: [0.3, 3, 0.1, 1], b: [0.1, 0.7, 0.05, 0.4] },
      f: [(x) => braked({ a: 1 }, x, 0.4), (x) => braked({ a: 1 }, x, 0.7), (x) => x / 3.6],
      note: () => tr('t.metres-to-stop-from-x-km-h.4af5c3', 'Meters to stop from x km/h: wet road (grip b), dry road (0.7) and, lowest, the way until you brake (a seconds)', '時速 x km から止まるまでの距離（m）：ぬれた道（すべりにくさ b）、乾いた道（0.7）、いちばん下はブレーキを踏むまで（a 秒）に進む距離'),
      info: (v) => trf('t.about-at-60-km-h-m-dry-m-wet.3040c9', 'About: at 60 km/h {0} m dry, {1} m wet; at 100 km/h {2} m dry, {3} m wet', '目安：時速 60 km で乾いた道 {0} m・ぬれた道 {1} m、時速 100 km で {2} m・{3} m', ...[60, 100].flatMap((s) => [0.7, v.b].map((k) => lifeNum(Math.round(braked(v, s, k)))))),
      over: (g, sx, sy, v, css) => { lessonDot(g, sx(60), sy(braked(v, 60, 0.7)), css); lessonDot(g, sx(60), sy(braked(v, 60, v.b)), css); } },
    { id: 'daylight', life: true, t: tr('t.length-of-the-day.ba9bb5', 'Length of the day', '昼の長さ'), e: ['24 acos(−tan(q°) tan(0.409 sin(2π (x − 81) / 365))) / acos(−1)', '12'], r: ['1', '365'], sl: { q: [-65, 65, 1, 35] },
      f: [(x) => dayHours(35, x), () => 12],
      note: () => tr('t.hours-of-daylight-on-day-x.f81b5c', 'Hours of daylight on day x of the year at latitude q° (south: below 0). Day 172 is near June 21, day 355 near December 21', '緯度 q°（南はマイナス）での、1 年の x 日目の昼の長さ（時間）。172 日目が夏至、355 日目が冬至のころ'),
      info: (v) => trf('t.latitude-the-longest-day.9e6bab', 'Latitude {0}°: the longest day about {1} hours, the shortest about {2}', '緯度 {0}°：いちばん長い日は約 {1} 時間、いちばん短い日は約 {2} 時間', lnum(v.q), ...[172, 355].map((day) => lnum(Math.round(10 * dayHours(Math.abs(v.q), day)) / 10))) }
  ];
  const LIFE3D = [
    { life: true, t: tr('t.best-price.e01e9a', 'Best price', 'もうかる値段'), e: ['(x − 5) (220 − 10x + 2.5√(y)) − y'], r: ['5', '25', '0', '500'], f: [(x, y) => (x - 5) * (220 - 10 * x + 2.5 * Math.sqrt(y)) - y],
      note: () => tr('t.x-the-price-y-the-money-for.7642af', 'x: the price, y: the money for advertising, height: the profit (one piece costs 5). The top is the best choice: price about 15, advertising about 160', 'x は値段、y は広告費、高さは利益（1 個の原価は 5）。いちばん高い所が、いちばんもうかる組み合わせ：値段 約 15、広告費 約 160') },
    { life: true, t: tr('t.box-with-least-material.1300c5', 'Box with least material', 'むだのない箱'), e: ['2 (x y + 1000/x + 1000/y)'], r: ['4', '25', '4', '25'], f: [(x, y) => 2 * (x * y + 1000 / x + 1000 / y)],
      note: () => tr('t.a-box-for-1-litre-x-and-y.853752', 'A box for 1 liter: x and y are the sides of its base (cm), height: the material (cm²). The lowest point is the best box: 10 × 10 × 10 cm, 600 cm²', '1 L の箱：x と y は底の 2 辺（cm）、高さは材料の面積（cm²）。いちばん低い所が、材料のいちばん少ない箱：10 × 10 × 10 cm で 600 cm²') },
    { life: true, t: tr('t.heat-in-a-plate.5fe9fb', 'Heat in a plate', '板の温度'), e: ['100sin(π x) sinh(π y) / sinh(π)'], r: ['0', '1', '0', '1'], f: [(x, y) => 100 * Math.sin(Math.PI * x) * Math.sinh(Math.PI * y) / Math.sinh(Math.PI)],
      note: () => tr('t.the-temperature-of-a-square.9f96fb', 'The temperature of a square plate (height, °C): one side is heated, 100 °C in its middle, and the other three are kept at 0 °C', '四角い板の温度（高さ、℃）：1 つの辺を温め（真ん中が 100 ℃）、ほかの 3 つの辺は 0 ℃ に保ったとき') }
  ];
  // The rows of cards under a graph, one element: work and daily life, the samples, and in 2D the lessons. clear(but): no card is marked any
  // more but in the row given, and the words of a 3D card (note, shown under its graph) go. ((2.3.0) one place for all the rows: a graph from
  // elsewhere, a history line, left the card of a lesson marked)
  function graphCards(is3d) {
    const sample = is3d ? drawSample3d : drawSample2d, rows = {
      life: buildSamples(is3d ? LIFE3D : LIFE2D, is3d, is3d ? drawSample3d : drawLesson2d, { text: is3d ? tr('t.work-and-daily-life-tap-one.0bba82', 'Work and daily life (tap one to draw it)', '仕事とくらし（タップすると描きます）') : tr('t.work-and-daily-life-tap-one.a90cad', 'Work and daily life (tap one, then move its sliders)', '仕事とくらし（タップして、スライダーを動かします）'), label: tr('t.work-and-daily-life.a892ab', 'Work and daily life', '仕事とくらし') }),
      samples: buildSamples(is3d ? SAMPLES3D : SAMPLES2D, is3d, sample),
      // ((1.18.0, ③) the graphs to learn from with the sliders, after the samples (the owner's choice of 11-30: the samples stay where
      // they were for those who use them))
      lessons: is3d ? null : buildSamples(LESSONS2D, false, drawLesson2d, { text: tr('t.learn-by-moving-tap-one-then.43e3a9', 'Learn by moving (tap one, then move its sliders)', '動かして学ぶ（タップして、スライダーを動かします）'), label: tr('t.learn-by-moving.7ea15e', 'Learn by moving', '動かして学ぶ') })
    };
    const box = el('div', { class: 'graph-cards' }, ...Object.values(rows).filter(Boolean));
    const note = el('div', { class: 'lesson-box', hidden: true });
    const clear = (but) => { for (const row of Object.values(rows)) if (row && row !== but) row.clearChoice(); note.hidden = true; };
    return Object.assign(box, rows, { note, clear });
  }
  // the formulas of a lesson as the box has them, to know whether it is still the lesson
  const lessonKey = (text) => plotItems(text, 6).map((q) => q.text.replace(/\s+/g, '')).join('\n');
  function drawLesson2d(d) {
    P.cards.clear(d.life ? P.cards.life : P.cards.lessons);
    for (const [l, o] of Object.entries(d.sl)) sliderSet(SL_KEY2D, l, { min: o[0], max: o[1], step: o[2], v: o[3] }, true);
    openPlotWith(sampleExprs(d), { range: d.r, trange: d.tr, equal: !!d.eq, sample: true, lesson: d });
  }
  // the box of the lesson under the sliders: what the letters mean and the line worked out from their values (drawn with the graph)
  function lessonUpdate(g, sx, sy, css) {
    const B = P.lessonBox;
    if (!B) return;
    const d = P.lesson;
    if (!d || !P.slVals) { B.hidden = true; delete P.canvas.dataset.lesson; return; }
    const v = {};
    for (const l of Object.keys(d.sl)) v[l] = Number(String(P.slVals[l] !== undefined ? P.slVals[l] : d.sl[l][3]).replace('E', 'e'));
    if (d.over) { try { d.over(g, sx, sy, v, css); } catch (e) { /* the marks are not needed */ } }
    B.hidden = false;
    B.querySelector('.lesson-note').textContent = d.note();
    B.querySelector('.lesson-info').textContent = d.info(v);
    P.canvas.dataset.lesson = d.id;
    // ((1.18.0, 11-30 06:43) the same calculation at once with these values, the card, and the formulas kept as one's own graph)
    const H = LESSON_HOW[d.id], hb = B.querySelector('.lesson-how');
    if (H && hb) {
      const e = H.how(v);
      if (hb.dataset.e !== e || hb.dataset.id !== d.id) {
        hb.dataset.e = e; hb.dataset.id = d.id;
        hb.textContent = '';
        hb.append(howRow(e, keyWhere(H.key), H.card), tapButton({ class: 'btn lesson-keep', text: tr('t.keep-these-formulas-as-my.aae5b9', 'Keep these formulas as my graph (the values put in)', 'この値の式を自分のグラフにする') }, () => lessonKeep(d)));
      }
    } else if (hb) { hb.textContent = ''; hb.dataset.e = ''; } // (a graph of work and daily life has no card)
  }
  // the formulas of the lesson with the values of its sliders now, as one's own graph (the lesson ends: they have no letters left)
  function lessonKeep(d) {
    const v = {};
    for (const l of Object.keys(d.sl)) v[l] = Number(String(P.slVals && P.slVals[l] !== undefined ? P.slVals[l] : d.sl[l][3]).replace('E', 'e'));
    const list = lessonFill(d, v);
    P.ta.value = toDisplay(list.join('\n'));
    if (P.syncKind) P.syncKind(true);
    P.go.click();
    toast(tr('t.kept-as-your-graph-change-it.47224d', 'Kept as your graph: change it as you like', '自分のグラフにしました。自由に変えられます'), 2200);
  }
  function drawSample3d(d) {
    Q3.cards.clear(d.life ? Q3.cards.life : Q3.cards.samples);
    // (a sample with a view of its own is turned so; the one drawn after it has the first view again; else the graph stays as it was turned)
    if (d.view || Q3.turned) { resetView3d(); if (d.view) Q3.rot = window.QalcMath3d.rotAzEl(d.view.az, d.view.el); Q3.turned = !!d.view; }
    if (d.note) { Q3.cards.note.textContent = d.note(); Q3.cards.note.hidden = false; }
    Q3.ta.value = toDisplay(sampleExprs(d).join('\n'));
    Q3.inputs.forEach((e, i) => { e.value = toDisplay(String(d.r[i])); });
    if (Q3.resEl) Q3.resEl.value = d.res || '41';
    Q3.points = null; Q3.pending = null;
    // (fix/3d-first-colors: the sphere and the doughnut have their edges from their shape, as a solid of revolution, and are
    // one solid from the first drawing; for the expressions as the graph reads them from the box, while they are drawn)
    Q3.sampleRims = d.rims ? Object.assign({ exprs: plotExprs(Q3.ta.value, 4).join('\n') }, d.rims) : null;
    Q3.equalOnce = !!d.eq; // round for this drawing
    // ((1.16.2, B1, B2) and kept with the formulas, for the page opened again: round, one solid, with its exact edges)
    if (d.eq) keepEqual3d(Q3.ta.value);
    keepRims3d(Q3.sampleRims, true);
    // "Volume and surface" measures over the region that fits the sample (a disk for a sphere)
    const U = Q3.volUI;
    if (U) { U.setRegion(d.disk ? 'disk' : 'rect', true); if (d.disk) U.R.value = d.disk; U.regionSet = true; }
    Q3.keep = true;
    Q3.go.click();
  }

