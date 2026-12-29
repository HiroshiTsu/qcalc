// The areas, lengths and volumes that QCalc says of shapes, against sums over small pieces (2.2.1, D-146, R21 of handoff/quality/root-causes-221.md): each shape is cut here
// into short lines, rings or slices from its definition, not from a formula, with random sizes. The faults of shapes had one cause each (CD-5, CL, GR-14, SV-6 …), so that
// what they share is this test: a new shape goes into WANT with its pieces, and one without them stops the test.
//   geo      every result of every shape of "Shapes" (GEO, the tanks and their heads too), worked out by the engine in degrees, radians and gradians
//   profile  the solid from a profile: straight and smooth, to a height, its surface; and its texts for the engine
//   drawing  closed outlines with arcs, circles and ellipses of a DXF, and splines, in blocks turned, mirrored, made larger, one in another with another scale across: area, length, place; and paths of an SVG
//   low      the lying tanks with very little in them
//   mesh     the volume of a mesh (STL, OBJ, PLY) and the areas of its cuts added up
//   node tests/reading/shapes-sum.cjs [--n 6] [--seed 1]      Exit code 1: a result that is not the sum, or a result with no sum to compare
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs');
const ROOT = path.join(__dirname, '../..'), at = engineOf(ROOT), arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : Number(process.argv[i + 1]); };
let seed = arg('seed', 1) * 7919 + 1; const N = arg('n', 6), rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647, from = (a, b) => Number((a + (b - a) * rnd()).toFixed(3)), whole = (a, b) => Math.floor(a + (b - a + 1) * rnd());
const count = {}, bad = [];
function same(group, what, got, want, tol) {
  count[group] = (count[group] || 0) + 1;
  if (!(Math.abs(got - want) <= tol * Math.max(1e-3, Math.abs(want)))) bad.push(group + ' ' + what + ': ' + got + ', the sum is ' + want);
}
// ---- sums. finer: a sum with n pieces has an error of 1/n²: from n and 2n, one of 1/n⁴
const finer = (sum, n = 400) => (4 * sum(2 * n) - sum(n)) / 3;
const line = (f, n) => Array.from({ length: n + 1 }, (z, k) => f(k / n));
const long = (P) => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(...P[i].map((x, j) => x - P[i - 1][j])); return s; };
const flat = (P) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; };
const lengthOf = (...fs) => fs.reduce((s, f) => s + finer((n) => long(line(f, n))), 0), areaOf = (...fs) => finer((n) => flat(fs.flatMap((f) => line(f, n))));
const seg = (a, b) => (t) => a.map((x, i) => x + (b[i] - x) * t), arc = (r, a, b, c = [0, 0], q = r) => (t) => [c[0] + r * Math.cos(a + (b - a) * t), c[1] + q * Math.sin(a + (b - a) * t)];
const farthest = (P) => Math.max(...P.map((p) => Math.max(...P.map((q) => Math.hypot(...p.map((x, i) => x - q[i])))))), T = 2 * Math.PI;
// a line [r, z] turned about the axis: its surface and what it holds, as rings (frustums) of short lines
const rings = (n, fs, of) => fs.reduce((s, f) => { const P = line(f, n); for (let i = 1; i < P.length; i++) s += of(P[i - 1], P[i]); return s; }, 0);
const skin = (...fs) => finer((n) => rings(n, fs, (a, b) => Math.PI * (a[0] + b[0]) * Math.hypot(b[0] - a[0], b[1] - a[1])));
const held = (...fs) => Math.abs(finer((n) => rings(n, fs, (a, b) => Math.PI * (b[1] - a[1]) * (a[0] * a[0] + a[0] * b[0] + b[0] * b[0]) / 3)));
// a solid of triangles: its volume and its surface
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], minus = (a, b) => a.map((x, i) => x - b[i]);
const solid = (Q) => ({ vol: Math.abs(Q.reduce((s, [a, b, c]) => s + dot(a, cross(b, c)), 0)) / 6, area: Q.reduce((s, [a, b, c]) => s + Math.hypot(...cross(minus(b, a), minus(c, a))) / 2, 0) });
const hull = (base, top) => { const Q = [], n = base.length, up = top.length === 1; for (let i = 0; i < n; i++) { const j = (i + 1) % n; Q.push([base[i], base[j], up ? top[0] : top[j]]); if (!up) Q.push([base[i], top[j], top[i]]); } for (let i = 1; i < n - 1; i++) { Q.push([base[0], base[i + 1], base[i]]); if (!up) Q.push([top[0], top[i], top[i + 1]]); } return Q; };
const ball = (n, f) => { const Q = [], p = (i, j) => f(Math.PI * i / n, Math.PI * j / n); for (let i = 0; i < n; i++) for (let j = 0; j < 2 * n; j++) Q.push([p(i, j), p(i + 1, j), p(i + 1, j + 1)], [p(i, j), p(i + 1, j + 1), p(i, j + 1)]); return Q; };
const regular = (n, a, z) => { const P = [[0, 0]]; let t = 0; for (let i = 1; i < n; i++) { const q = P[P.length - 1]; P.push([q[0] + a * Math.cos(t), q[1] + a * Math.sin(t)]); t += T / n; } return P.map((p) => (z === undefined ? p : p.concat(z))); };
// a lying tank: at each height, the length across times the length along, over the slices up to h (r: its radius at x along it)
function lying(r, L, h, depth, prof) {
  const M = 1200, K = 600; let s = 0;
  // (the heights by an angle, y = −r cos u, so that the ends, where the width starts as a root, do no harm)
  const end = Math.acos(Math.max(-1, Math.min(1, (r - h) / r)));
  for (let i = 0; i < M; i++) {
    const u = end * (i + 0.5) / M, y = r * Math.cos(u); let w = L * 2 * r * Math.sin(u);
    if (depth) { let reach = 0, hi = depth; for (let k = 0; k < 60; k++) { const m = (reach + hi) / 2; if (prof(m) > Math.abs(y)) reach = m; else hi = m; } // (how far along the head this height goes)
      for (let j = 0; j < K; j++) { const v = Math.PI / 2 * (j + 0.5) / K, x = reach * Math.sin(v), q = prof(x); w += 2 * 2 * Math.sqrt(Math.max(0, q * q - y * y)) * reach * Math.cos(v) * Math.PI / 2 / K; } }
    s += w * r * Math.sin(u) * end / M;
  }
  return s;
}
const heads = {
  hemi: (r) => [r, (x) => Math.sqrt(Math.max(0, r * r - x * x))], ell: (r) => [r / 2, (x) => r * Math.sqrt(Math.max(0, 1 - 4 * x * x / (r * r)))], eld: (r, a) => [a, (x) => r * Math.sqrt(Math.max(0, 1 - x * x / (a * a)))],
  // (a crown of the radius 2r and a knuckle of 0.12 r that touches the cylinder: what is inside both)
  fd: (r) => { const R = 2 * r, k = 0.12 * r, c = Math.sqrt((R - k) ** 2 - (r - k) ** 2), join = c * k / (R - k); return [R - c, (x) => (x < join ? r - k + Math.sqrt(k * k - x * x) : Math.sqrt(Math.max(0, R * R - (x + c) ** 2)))]; }
};
// the volume of a round solid between two heights of [radius at z], cut where its form changes
const standing = (prof, cuts, h) => { let s = 0; const C = cuts.filter((z) => z < h).concat(h); for (let i = 1; i < C.length; i++) { const a = C[i - 1], b = C[i], M = 20000; for (let k = 0; k < M; k++) { const u = Math.PI * (k + 0.5) / M, z = (a + b) / 2 - (b - a) / 2 * Math.cos(u); s += Math.PI * prof(z) ** 2 * (b - a) / 2 * Math.sin(u) * Math.PI / M; } } return s; };
// what each result of a shape is, in the order of its results
const WANT = {
  circle: ({ r }) => [areaOf(arc(r, 0, T)), lengthOf(arc(r, 0, T)), farthest(line(arc(r, 0, T), 200))],
  ellipse: ({ a, b }) => [areaOf(arc(a, 0, T, [0, 0], b)), lengthOf(arc(a, 0, T, [0, 0], b))],
  sector: ({ r, t }) => { const A = arc(r, 0, t * Math.PI / 180), s = seg([0, 0], A(0)), e = seg(A(1), [0, 0]); return [areaOf(s, A, e), lengthOf(A), lengthOf(s, A, e)]; },
  rect: ({ a, b }) => { const P = [[0, 0], [a, 0], [a, b], [0, b]]; return [flat(P), long(P.concat([P[0]])), farthest(P)]; },
  tri: ({ b, h }) => [flat([[0, 0], [b, 0], [b * 0.7, h]])],
  tri3: ({ a, b, c }) => { const x = (a * a - b * b + c * c) / (2 * c), P = [[0, 0], [c, 0], [x, Math.sqrt(a * a - x * x)]]; return [flat(P), long(P.concat([P[0]]))]; },
  rtri: ({ a, b }) => { const P = [[0, 0], [a, 0], [0, b]]; return [farthest(P), flat(P), long(P.concat([P[0]]))]; },
  trap: ({ a, b, h }) => [flat([[0, 0], [b, 0], [0.3 + a, h], [0.3, h]])],
  poly: ({ n, a }) => { const P = regular(n, a); return [flat(P), long(P.concat([P[0]]))]; },
  sphere: ({ r }) => { const f = arc(r, -T / 4, T / 4); return [held(f), skin(f)]; },
  cyl: ({ r, h }) => { const s = seg([r, 0], [r, h]); return [held(s), skin(seg([0, 0], [r, 0]), s, seg([r, h], [0, h])), skin(s)]; },
  cone: ({ r, h }) => { const s = seg([r, 0], [0, h]); return [held(s), skin(seg([0, 0], [r, 0]), s), skin(s), lengthOf(s)]; },
  box: ({ a, b, c }) => { const P = [[0, 0], [a, 0], [a, b], [0, b]], B = P.map((p) => p.concat(0)), U = P.map((p) => p.concat(c)), S = solid(hull(B, U)); return [S.vol, S.area, farthest(B.concat(U))]; },
  pyr: ({ a, h }) => { const S = solid(hull([[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0]], [[a / 2, a / 2, h]])); return [S.vol, S.area]; },
  torus: ({ R, r }) => { const f = arc(r, 0, T, [R, 0]); return [held(f), skin(f)]; },
  frustum: ({ R, r, h }) => { const s = seg([R, 0], [r, h]); return [held(s), skin(seg([0, 0], [R, 0]), s, seg([r, h], [0, h])), skin(s), lengthOf(s)]; },
  hemi: ({ r }) => { const f = arc(r, 0, T / 4); return [held(f), skin(f), skin(f, seg([0, 0], [r, 0]))]; },
  cap: ({ r, h }) => { const a = Math.acos((r - h) / r), f = (t) => [r * Math.sin(a * t), r * Math.cos(a * t)], e = f(1); return [held(f), skin(f), e[0], skin(f, seg(e, [0, e[1]]))]; },
  ellipsoid: ({ a, b, c }) => { const S = (n) => solid(ball(n, (u, v) => [a * Math.sin(u) * Math.cos(v), b * Math.sin(u) * Math.sin(v), c * Math.cos(u)])); const p = S(60), q = S(120); return [(4 * q.vol - p.vol) / 3, (4 * q.area - p.area) / 3]; },
  nprism: ({ n, a, h }) => { const S = solid(hull(regular(n, a, 0), regular(n, a, h))); return [S.vol, S.area, flat(regular(n, a))]; },
  prism: ({ A, h }) => [solid(hull([[0, 0, 0], [A, 0, 0], [0.4, 2, 0]], [[0, 0, h], [A, 0, h], [0.4, 2, h]])).vol],
  pipe: ({ R, r, L }) => { const o = seg([R, 0], [R, L]), i = seg([r, 0], [r, L]); return [held(o) - held(i), held(i), skin(o), skin(i)]; },
  htank: ({ r, L, h }) => { const v = lying(r, L, h), f = lying(r, L, 2 * r); return [v, v / f * 100, f]; },
  vtank: ({ r, H, h }) => { const v = held(seg([r, 0], [r, h])), f = held(seg([r, 0], [r, H])); return [v, v / f * 100, f]; },
  stank: ({ r, h }) => { const p = (z) => Math.sqrt(Math.max(0, r * r - (z - r) ** 2)), v = standing(p, [0], h), f = standing(p, [0], 2 * r); return [v, v / f * 100, f]; },
  ctank: ({ R, H, h }) => { const v = held(seg([0, 0], [R * h / H, h])), f = held(seg([0, 0], [R, H])); return [v, v / f * 100, f]; }
};
for (const type of Object.keys(heads)) {
  const of = (r, a) => { const [d, prof] = heads[type](r, a), k = type === 'fd' ? [0, Math.sqrt((1.88 * r) ** 2 - (0.88 * r) ** 2) * 0.12 / 1.88, d] : [0, d]; return { d, prof, k, one: standing(prof, k, d) }; };
  const rows = (v, f, g, all) => [v, v / f * 100, f, g.one].concat(type === 'fd' ? [g.d, all] : [all]);
  WANT['htank_' + type] = ({ r, L, h, a }) => { const g = of(r, a); return rows(lying(r, L, h, g.d, g.prof), held(seg([r, 0], [r, L])) + 2 * g.one, g, L + 2 * g.d); };
  WANT['vtank_' + type] = ({ r, H, h, a }) => {
    const g = of(r, a), top = H + 2 * g.d, prof = (z) => (z < g.d ? g.prof(g.d - z) : z > g.d + H ? g.prof(z - g.d - H) : r), cuts = g.k.map((x) => g.d - x).reverse().concat(g.k.map((x) => g.d + H + x));
    return rows(standing(prof, cuts, h), standing(prof, cuts, top), g, top);
  };
}
// sizes that a shape can have
function sizes(k, keys) {
  const v = Object.fromEntries(keys.map((p) => [p, from(0.5, 5)]));
  if (k === 'sector') v.t = from(5, 355); if (v.n !== undefined) v.n = whole(3, 12); if (k === 'tri3') v.c = Number((Math.abs(v.a - v.b) + (v.a + v.b - Math.abs(v.a - v.b)) * (0.1 + 0.8 * rnd())).toFixed(3));
  if (k === 'pipe') v.r = Number((v.R * (0.2 + 0.7 * rnd())).toFixed(3)); if (k === 'torus') v.r = Number((v.R * (0.1 + 0.8 * rnd())).toFixed(3)); if (k === 'cap') v.h = Number((2 * v.r * (0.05 + 0.9 * rnd())).toFixed(3));
  const m = /^([hvsc])tank(?:_(\w+))?$/.exec(k);
  if (m) { const d = m[2] && heads[m[2]](v.r, v.a)[0], top = m[1] === 'h' || m[1] === 's' ? 2 * v.r : v.H + (d ? 2 * d : 0); v.h = Number((top * (0.03 + 0.94 * rnd())).toFixed(3)); }
  return v;
}

const HOOK = `window.qa = { S, GEO, TANK_V, headTankV, headTankTop, headGeo, headVolume, ellipsoidAreaNum, pfPoints, pfShape, pfExact, pfSurfaceExact, turn: () => fullTurn(), engineForm: (t) => engineForm(normalizeExpr(t)) };`;
async function shapes(P, E) {
  const value = async (t) => { const f = P.engineForm(t); if (f.error) return NaN; const r = await E.ask({ cmd: 'calc', expr: f.expr, opts: Object.assign({}, OPTS, { angle: P.S.angle, approx: 'approx', digits: 15 }) }); return Number(String(r && r.result).replace(/−/g, '-').replace(/\s*×\s*10\^/, 'e').replace(/[\s,]/g, '')); };
  const none = P.GEO.map((s) => s.k).filter((k) => !WANT[k]); if (none.length) bad.push('geo: no sum for ' + none.join(', '));
  for (const sh of P.GEO) for (let i = 0; i < N && WANT[sh.k]; i++) {
    P.S.angle = ['deg', 'rad', 'gra'][i % 3];
    const v = sizes(sh.k, sh.p.map((p) => p[0])), want = WANT[sh.k](v), tol = sh.d === 4 ? 2e-5 : 1e-6;
    if (want.length !== sh.out.length) { bad.push('geo ' + sh.k + ': ' + sh.out.length + ' results, ' + want.length + ' sums'); break; }
    if (P.TANK_V[sh.k]) same('geo', sh.k + ' by numbers (the height from an amount) ' + JSON.stringify(v), P.TANK_V[sh.k](v, v.h), want[0], tol);
    for (let j = 0; j < want.length; j++) {
      const f = sh.out[j][2]; let got;
      if (typeof f === 'string') got = await value(f.replace(/\{turn\}/g, P.turn()).replace(/\{(\w+)\}/g, (m, k) => '(' + v[k] + ')'));
      else if (sh.k === 'ellipsoid') got = Number(P.ellipsoidAreaNum(v.a, v.b, v.c).v);
      else { const g = P.headGeo(sh.head, v.r, v.a), top = P.headTankTop(sh.k, v), full = P.headTankV(sh.k, v, top), all = [P.headTankV(sh.k, v, v.h), P.headTankV(sh.k, v, v.h) / full * 100, full, P.headVolume(g)].concat(sh.head === 'fd' ? [g.a] : [], [sh.base === 'htank' ? v.L + 2 * g.a : top]); got = all[j]; }
      same('geo', sh.k + ' ' + sh.out[j][0] + ' ' + JSON.stringify(v) + ' ' + P.S.angle, got, want[j], tol);
    }
  }
  P.S.angle = 'deg';
  for (let i = 0; i < 4 * N; i++) {
    const rows = []; let z = from(-3, 3); for (let k = whole(2, 7); k > 0 || rows.length < 2; k--) { rows.push([String(Number(z.toFixed(3))), String(rnd() < 0.1 ? 0 : from(0.2, 6))]); if (rnd() < 0.2) rows.push([rows[rows.length - 1][0], String(from(0.2, 6))]); z += from(0.2, 4); }
    const dia = rnd() < 0.5, pts = P.pfPoints(rows, dia); if (pts.error) continue;
    for (const smooth of [false, true]) {
      const M = P.pfShape(pts, smooth), name = JSON.stringify(rows) + (dia ? ' diameters' : '') + (smooth ? ' smooth' : ''), r = (z0) => (s) => [M.at(s, z0)[0], z0];
      const f = M.segs.map((s) => (t) => r(s.a.z + (s.b.z - s.a.z) * t)(s)), ends = [seg([0, 0], [pts[0].r, 0]), seg([0, 0], [pts[pts.length - 1].r, 0])], steps = pts.slice(1).map((p, k) => [pts[k], p]).filter(([a, b]) => a.z === b.z).map(([a, b]) => seg([a.r, 0], [b.r, 0]));
      // (the curve goes through the points and stays between them)
      for (const s of M.segs) for (let q = 0; q <= 20; q++) { const x = M.at(s, s.a.z + (s.b.z - s.a.z) * q / 20)[0], lo = Math.min(s.a.r, s.b.r), hi = Math.max(s.a.r, s.b.r); if (x < lo - 1e-9 || x > hi + 1e-9) bad.push('profile leaves its points ' + name); }
      const vol = held(...f), area = f.reduce((s, g) => s + skin(g), 0) + ends.concat(steps).reduce((s, g) => s + Math.abs(finer((n) => rings(n, [g], (a, b) => Math.PI * (b[0] * b[0] - a[0] * a[0])))), 0);
      same('profile', 'volume ' + name, M.volume, vol, 1e-6); same('profile', 'surface ' + name, M.surface, area, 1e-5);
      const y = M.height * rnd(), top = pts[0].z + y; same('profile', 'to ' + y + ' ' + name, M.volumeTo(y), M.segs.filter((s) => s.a.z < top).reduce((q, s) => q + held((t) => r(s.a.z + (Math.min(s.b.z, top) - s.a.z) * t)(s)), 0), 1e-6);
      if (!smooth) { same('profile', 'the engine\'s volume ' + name, await value(P.pfExact(pts)), vol, 1e-7); same('profile', 'the engine\'s surface ' + name, await value(P.pfSurfaceExact(pts)), area, 1e-7); }
    }
  }
}

// ---- drawings: a DXF with one outline in blocks, one in another
const src = (f) => fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8');
function drawings() {
  const C = vm.runInNewContext(src('cadp.js') + ';CADP()', { TextDecoder, window: {} }), W = { console, TextDecoder, QalcCore: { async: { latest: () => ({}) } } };
  W.window = W; vm.runInNewContext(src('cad.js'), W); const { shapeMeasure: measure, pathPts } = W.QCAD._;
  // (with as many digits as are shown: six, or those that it says are sure)
  const tolOf = (m, j) => (m.approx ? 0.5 * 10 ** (1 - (m.sig[j] || 6)) : 1e-7);
  for (let i = 0; i < 40 * N; i++) {
    const kind = i % 5, dx = []; let f; const c = [from(-20, 20), from(-20, 20)], over = rnd() < 0.25, put = (...g) => dx.push(...g);
    if (kind < 2) {
      // (a star about c, its arcs shallow, so that it does not cross itself)
      const n = whole(3, 8), P = Array.from({ length: n }, (z, k) => { const t = T * (k + 0.6 * rnd()) / n, r = from(4, 10); return [Number((c[0] + r * Math.cos(t)).toFixed(4)), Number((c[1] + r * Math.sin(t)).toFixed(4)), rnd() < 0.5 ? from(-0.2, 0.4) : 0]; });
      if (rnd() < 0.5) { P.reverse(); }
      put('0', 'LWPOLYLINE', '8', '0', '90', String(n), '70', '1'); for (const [x, y, b] of P) { put('10', String(x), '20', String(y)); if (b) put('42', String(b)); }
      f = P.map((a, k) => { const b = P[(k + 1) % n], q = a[2]; if (!q) return seg(a.slice(0, 2), b.slice(0, 2)); const th = 4 * Math.atan(q), d = Math.hypot(b[0] - a[0], b[1] - a[1]), h = d / 2 / Math.tan(th / 2), m = [(a[0] + b[0]) / 2 - (b[1] - a[1]) / d * h, (a[1] + b[1]) / 2 + (b[0] - a[0]) / d * h], s = Math.atan2(a[1] - m[1], a[0] - m[0]); return arc(Math.hypot(a[0] - m[0], a[1] - m[1]), s, s + th, m); });
    } else if (kind === 2) { const r = from(1, 9); put('0', 'CIRCLE', '8', '0', '10', String(c[0]), '20', String(c[1]), '40', String(r)); f = [arc(r, 0, T, c)]; } else if (kind === 4) {
      // (a closed cubic B-spline with even knots, its first three points again at its end; each piece from its own four points, by the matrix of the B-spline)
      const n = whole(4, 30), P = Array.from({ length: n }, (z, k) => { const t = T * (k + 0.6 * rnd()) / n, r = from(4, 10); return [Number((c[0] + r * Math.cos(t)).toFixed(4)), Number((c[1] + r * Math.sin(t)).toFixed(4))]; }), Q = P.concat(P.slice(0, 3));
      put('0', 'SPLINE', '8', '0', '70', '1', '71', '3'); for (let k = 0; k < Q.length + 4; k++) put('40', String(k)); for (const [x, y] of Q) put('10', String(x), '20', String(y));
      f = P.map((z, k) => (t) => [0, 1].map((j) => { const [p, q, r, s] = Q.slice(k, k + 4).map((v) => v[j]); return ((1 - t) ** 3 * p + (3 * t ** 3 - 6 * t * t + 4) * q + (-3 * t ** 3 + 3 * t * t + 3 * t + 1) * r + t ** 3 * s) / 6; }));
    } else {
      const a = from(3, 9), q = from(0.2, 1), t = from(0, 6), M = [Number((a * Math.cos(t)).toFixed(4)), Number((a * Math.sin(t)).toFixed(4))];
      put('0', 'ELLIPSE', '8', '0', '10', String(c[0]), '20', String(c[1]), '11', String(M[0]), '21', String(M[1]), '40', String(q), '41', '0', '42', String(T)); f = [(s) => { const u = T * s; return [c[0] + M[0] * Math.cos(u) - q * M[1] * Math.sin(u), c[1] + M[1] * Math.cos(u) + q * M[0] * Math.sin(u)]; }];
    }
    // (an entity with the direction (0, 0, −1): its x goes the other way; an ELLIPSE is written in the coordinates of the world)
    if (over && kind < 3) { put('210', '0', '220', '0', '230', '-1'); const g = f; f = g.map((h) => (t) => { const p = h(t); return [-p[0], p[1]]; }); }
    const deep = whole(0, 2), blocks = []; let body = dx, even = true;
    for (let k = 0; k < deep; k++) {
      const p = [from(-9, 9), from(-9, 9)], b = [from(-3, 3), from(-3, 3)], sx = (rnd() < 0.3 ? -1 : 1) * from(0.4, 3), sy = rnd() < 0.35 ? from(0.4, 3) : Math.abs(sx), t = from(0, 360), w = t * Math.PI / 180, turned = rnd() < 0.2, g = f;
      if (sy !== Math.abs(sx)) even = false;
      blocks.push('0', 'BLOCK', '8', '0', '2', 'B' + k, '70', '0', '10', String(b[0]), '20', String(b[1]), ...body, '0', 'ENDBLK', '8', '0');
      body = ['0', 'INSERT', '8', '0', '2', 'B' + k, '10', String(p[0]), '20', String(p[1]), '41', String(sx), '42', String(sy), '50', String(t)].concat(turned ? ['210', '0', '220', '0', '230', '-1'] : []);
      f = g.map((h) => (s) => { const q = h(s), x = (q[0] - b[0]) * sx, y = (q[1] - b[1]) * sy, r = [p[0] + x * Math.cos(w) - y * Math.sin(w), p[1] + x * Math.sin(w) + y * Math.cos(w)]; return turned ? [-r[0], r[1]] : r; });
    }
    const text = ['0', 'SECTION', '2', 'BLOCKS', ...blocks, '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES', ...body, '0', 'ENDSEC', '0', 'EOF', ''].join('\n'), name = '(seed ' + arg('seed', 1) + ', no. ' + i + ') ' + dx.join(' ') + (deep ? ' in ' + deep + ' blocks' : '');
    let e; try { const d = C.read('a.dxf', new TextEncoder().encode(text)); if (d.ents.length !== 1) throw new Error(d.ents.length + ' shapes'); e = d.ents[0]; } catch (x) { bad.push('drawing ' + name + ': ' + x.message); continue; }
    const m = measure(e); if (!m) { bad.push('drawing ' + name + ': not closed'); continue; }
    if (m.approx && even && kind !== 4) bad.push('drawing ' + name + ': only about, with the same scale both ways');
    same('drawing', 'area ' + name, m.area, areaOf(...f), tolOf(m, 0)); same('drawing', 'length ' + name, m.per, lengthOf(...f), tolOf(m, 1));
    // (and where it is: the box around it)
    const Q = f.flatMap((g) => line(g, 400)), box = (V) => [Math.min(...V.map((p) => p[0])), Math.max(...V.map((p) => p[0])), Math.min(...V.map((p) => p[1])), Math.max(...V.map((p) => p[1]))], got = e.t === 'circle' ? [e.c[0] - e.r, e.c[0] + e.r, e.c[1] - e.r, e.c[1] + e.r] : box(e.pts), want = box(Q), size = Math.max(want[1] - want[0], want[3] - want[2]);
    count.place = (count.place || 0) + 1; if (got.some((x, k) => !(Math.abs(x - want[k]) < 0.01 * size))) bad.push('drawing, place ' + name + ': ' + got + ', not ' + want);
  }
  // ---- the path of an SVG: lines, arcs of ellipses and Bézier curves, from point to point of a star
  for (let i = 0; i < 20 * N; i++) {
    const n = whole(2, 7), P = Array.from({ length: n }, (z, k) => { const t = T * (k + 0.5 * rnd()) / n, r = from(4, 10); return [Number((r * Math.cos(t)).toFixed(4)), Number((r * Math.sin(t)).toFixed(4))]; }), f = []; let d = 'M' + P[0].join(' ');
    P.forEach((a, k) => {
      const b = P[(k + 1) % n], w = (s, q) => [a[0] + (b[0] - a[0]) * s + (b[1] - a[1]) * q, a[1] + (b[1] - a[1]) * s - (b[0] - a[0]) * q].map((x) => Number(x.toFixed(4))), what = whole(0, 3);
      if (what === 0) { d += 'L' + b.join(' '); f.push(seg(a, b)); } else if (what === 1) { const p = w(0.5, from(-0.2, 0.3)); d += 'Q' + [p, b].join(' '); f.push((t) => a.map((x, j) => (1 - t) ** 2 * x + 2 * t * (1 - t) * p[j] + t * t * b[j])); } else if (what === 2) {
        const p = w(0.3, from(-0.2, 0.4)), q = w(0.7, from(-0.2, 0.4)); d += 'C' + [p, q, b].join(' '); f.push((t) => a.map((x, j) => (1 - t) ** 3 * x + 3 * t * (1 - t) ** 2 * p[j] + 3 * t * t * (1 - t) * q[j] + t ** 3 * b[j]));
      } else {
        // (the ellipse x²/(k² R²) + y²/R² turned by an angle: a circle after its x is made k times shorter; the arc of it less than half round)
        const g = from(0.3, 3), t = from(0, 180), c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180), flat2 = (p) => [(p[0] * c + p[1] * s) / g, -p[0] * s + p[1] * c], back = ([x, y]) => [x * g * c - y * s, x * g * s + y * c], u = flat2(a), v = flat2(b), D = Math.hypot(v[0] - u[0], v[1] - u[1]), R = Number((D * from(0.6, 2)).toFixed(4)), h = Math.sqrt(R * R - D * D / 4), sweep = whole(0, 1), sg = sweep ? 1 : -1;
        const m = [(u[0] + v[0]) / 2 - sg * (v[1] - u[1]) / D * h, (u[1] + v[1]) / 2 + sg * (v[0] - u[0]) / D * h], a0 = Math.atan2(u[1] - m[1], u[0] - m[0]), th = sg * 2 * Math.asin(D / 2 / R), r = arc(R, a0, a0 + th, m);
        d += 'A' + [Number((g * R).toFixed(8)), R, t, 0, sweep, ...b].join(' '); f.push((q) => back(r(q)));
      }
    });
    const S = pathPts(d + 'Z')[0], m = measure({ t: 'poly', pts: S.pts, closed: S.closed, curve: S.runs.length > 0, runs: S.runs }), name = '(seed ' + arg('seed', 1) + ', no. ' + i + ') ' + d;
    same('path', 'area ' + name, m.area, areaOf(...f), tolOf(m, 0)); same('path', 'length ' + name, m.per, lengthOf(...f), tolOf(m, 1));
  }
  // ---- meshes
  for (let i = 0; i < 3 * N; i++) {
    const off = [from(-500, 500), from(-500, 500), from(-500, 500)], k = [from(1, 9), from(1, 9), from(1, 9), from(0, 0.3), whole(2, 4)], n = 14;
    const Q = ball(n, (u, v) => { const r = 1 + k[3] * Math.sin(k[4] * v) * Math.sin(u) ** 2, s = Math.sin(u); return [off[0] + k[0] * r * s * Math.cos(v), off[1] + k[1] * r * s * Math.sin(v), off[2] + k[2] * Math.cos(u)]; }).filter(([a, b, c]) => Math.hypot(...cross(minus(b, a), minus(c, a))) > 1e-9);
    const S = solid(Q.map((t) => t.map((p) => minus(p, off)))), V = Q.flat(), num = (p) => p.map((x) => x.toFixed(6)).join(' ');
    const files = { 'a.stl': 'solid a\n' + Q.map((t) => 'facet normal 0 0 0\nouter loop\n' + t.map((p) => 'vertex ' + num(p)).join('\n') + '\nendloop\nendfacet').join('\n') + '\nendsolid a\n',
      'a.obj': V.map((p) => 'v ' + num(p)).join('\n') + '\n' + Q.map((t, j) => (j % 2 ? 'f ' + [1, 2, 3].map((x) => 3 * j + x).join(' ') : 'f ' + [0, 1, 2].map((x) => 3 * j + x - V.length + '/1/1').join(' '))).join('\n') + '\n',
      'a.ply': 'ply\nformat ascii 1.0\nelement vertex ' + V.length + '\nproperty float x\nproperty float y\nproperty float z\nelement face ' + Q.length + '\nproperty list uchar int vertex_indices\nend_header\n' + V.map(num).join('\n') + '\n' + Q.map((t, j) => '3 ' + [0, 1, 2].map((x) => 3 * j + x).join(' ')).join('\n') + '\n' };
    for (const f of Object.keys(files)) {
      const d = C.read(f, new TextEncoder().encode(files[f])), W = C.weld(d.pos), A = C.analyze(d.pos, W), axis = i % 3, lo = A.box[2 * axis], hi = A.box[2 * axis + 1], M = 200; let cut2 = 0, sheets = 0;
      for (let j = 0; j < M; j++) { const r = C.section(d.pos, lo + (hi - lo) * (j + 0.5) / M, axis, W); cut2 += r.area * (hi - lo) / M; sheets += r.open ? 1 : 0; }
      same('mesh', f + ' volume ' + k, A.vol, S.vol, 1e-4); same('mesh', f + ' surface ' + k, A.area, S.area, 1e-4); same('mesh', f + ' its cuts added up ' + k, cut2, S.vol, 1e-3);
      if (!A.closed || sheets) bad.push('mesh ' + f + ' ' + k + ': closed ' + A.closed + ', cuts that do not close ' + sheets);
    }
  }
}
// (2.4.0, Q-7: a lying tank with very little in it was empty, or held less than nothing: the difference of two rounded numbers) a long one, so that its heads are next to nothing of it:
// the length times the segment, summed with y = h t², where the width 2√(2ry − y²) does no harm
function low(P) {
  for (const type of ['hemi', 'ell', 'eld', 'fd']) for (const h of [0.01, 1e-4, 1e-6, 1e-9, 1e-12]) for (const r of [1, 750]) {
    const M = 2000, L = 1000 * r, y1 = h * r; let s = 0; for (let i = 0; i < M; i++) { const t = (i + 0.5) / M, y = y1 * t * t; s += 2 * Math.sqrt(2 * r * y - y * y) * 2 * y1 * t / M; }
    same('low', type + ' filled to ' + h + ' of its radius ' + r, P.headTankV('htank_' + type, { r, L, a: r / 3 }, y1) / (L * s), 1, 2e-3);
  }
}
(async () => {
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], HOOK, {}), E = new Engine(at);
  await E.send({ cmd: 'init' }); await shapes(P, E); E.p.kill(); low(P); drawings();
  for (const b of bad.slice(0, arg('show', 20))) console.log('WRONG  ' + b);
  console.log(JSON.stringify({ compared: count, shapes: P.GEO.length, wrong: bad.length }));
  process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
