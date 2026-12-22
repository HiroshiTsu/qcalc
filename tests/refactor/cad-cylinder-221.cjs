// fix/cad-cylinder-221 (2.2.1, CD-6): a round face of a STEP file (brepOf, app/assets/cadp.js): its area and how far around it goes.
//   CY-01  a whole band and a band of part of the way around, bounded by lines and arcs: r × angle × length, as before
//   CY-02  a band with a corner cut out (a keyway at the end of a shaft): its own area, not that of the whole band, and exact
//   CY-03  a face of 310° goes 310° around, not 360° (no gap below 60° was seen), and is no hole all around
//   CY-04  the mesh coarse or fine, the axis any way: the same (with 24 pieces the short arc of the corner has too few points to be
//          known as an arc: the area is then from the triangles, shown with ≈)
//   CY-05  the two ends of the band divided at different angles, the seam at 180° anywhere: 360° is 360°, 300° is 300° (the reviewer: 3 of 792 whole
//          bands were some 353°, a triangle over the seam written on one side of it only)
//   CY-06  (CD-a) the holes: one for the faces that touch along the axis and go all the way around together, however they are cut and turned
// node --test tests/refactor/cad-cylinder-221.cjs, on another tree: node tests/refactor/cad-cylinder-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const C = vm.runInNewContext(treeOf().read('app/assets', 'cadp.js') + ';CADP()', { TextDecoder, window: {} });
// a band of radius r, n pieces around, m along (1 long each): the pieces kept; turned to the axis (1, 2, 2)/3 when tilt; inward: a hole
function band(keep, { n = 72, m = 20, r = 10, tilt = false, inward = false } = {}) {
  const u = [2 / 3, 1 / 3, -2 / 3], w = [-2 / 3, 2 / 3, -1 / 3], a = [1 / 3, 2 / 3, 2 / 3], P = [];
  const p = (i, j) => { const x = r * Math.cos(2 * Math.PI * i / n), y = r * Math.sin(2 * Math.PI * i / n); return tilt ? [0, 1, 2].map((k) => x * u[k] + y * w[k] + j * a[k]) : [x, y, j]; };
  let cells = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (keep(i * 360 / n, j)) {
    cells++;
    const [A, B, D, E] = [p(i, j), p((i + 1) % n, j), p((i + 1) % n, j + 1), p(i, j + 1)];
    if (inward) P.push(...A, ...D, ...B, ...A, ...E, ...D); else P.push(...A, ...B, ...D, ...A, ...D, ...E);
  }
  const t = P.length / 9, B = C.brepOf(Float64Array.from(P), new Int32Array(t), [{ first: 0, last: t - 1 }], 0.01);
  return { f: B.faces[0], B, want: cells * r * 2 * Math.PI / n };
}
const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9 * Math.abs(b), (m || '') + ' ' + a + ' for ' + b);
const around = (f) => f.sweep * 180 / Math.PI;
test('CY-01 bands', () => {
  for (const d of [360, 300, 180, 90]) { const { f, want } = band((a) => a < d); assert.equal(f.kind, 'cyl'); assert.ok(f.exact); near(f.area, want); near(around(f), d); }
});
test('CY-02 a corner cut out', () => {
  for (const keep of [(a, j) => !(a < 30 && j < 8), (a, j) => a < 180 && !(a < 60 && j > 10)]) { const { f, want } = band(keep); assert.ok(f.exact); near(f.area, want); }
});
test('CY-03 310° is 310°', () => {
  const { f, want } = band((a) => a < 310); near(around(f), 310); near(f.area, want);
  const { B } = band((a) => a < 310, { inward: true }); assert.equal(B.holes.length, 0); // (CD-a: a face of 310° alone is no hole; until then one that was not full)
  assert.equal(band(() => true, { inward: true }).B.holes[0].full, true);
});
test('CY-04 coarse, fine and tilted', () => {
  for (const n of [24, 36, 144]) for (const tilt of [false, true]) { const { f, want } = band((a, j) => !(a < 30 && j < 8), { n, tilt }); if (f.exact) near(f.area, want, n + ' ' + tilt); else assert.ok(n === 24 && Math.abs(f.area / want - 1) < 0.01, n + ' ' + tilt); near(around(f), 360); }
});
test('CY-05 the ends divided at different angles, over the seam', () => {
  let seed = 1, seen = 0;
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (const deg of [360, 300]) for (let k = 0; k < 400; k++) {
    const r = 10, off = rnd() * 2 * Math.PI, end = deg * Math.PI / 180, P = [];
    const cut = (n) => { const a = [0, end]; for (let i = 1; i < n; i++) a.push(end * (i + (rnd() - 0.5) * 0.9) / n); return a.sort((p, q) => p - q); };
    const b = cut(20 + Math.floor(rnd() * 30)), t = cut(12 + Math.floor(rnd() * 12));
    const pt = (a, z) => { const q = (deg === 360 && a === end ? 0 : a) + off; return [r * Math.cos(q), r * Math.sin(q), z]; };
    const tri = (...x) => { const s = Math.floor(rnd() * 3); for (let i = 0; i < 3; i++) P.push(...x[(i + s) % 3]); };
    for (let i = 0, j = 0; i < b.length - 1 || j < t.length - 1;) {
      if (j === t.length - 1 || (i < b.length - 1 && b[i + 1] <= t[j + 1])) { tri(pt(b[i], 0), pt(b[i + 1], 0), pt(t[j], 20)); i++; } else { tri(pt(b[i], 0), pt(t[j + 1], 20), pt(t[j], 20)); j++; }
    }
    const n = P.length / 9, f = C.brepOf(Float64Array.from(P), new Int32Array(n), [{ first: 0, last: n - 1 }], 0.01).faces[0];
    if (!f || f.kind !== 'cyl') continue; // (too coarse to be known as round)
    seen++; assert.ok(Math.abs(around(f) - deg) < 1e-4, 'band ' + k + ': ' + around(f) + '° for ' + deg + '°'); // (the axis is fitted to the points)
  }
  assert.ok(seen > 700, 'bands read as round: ' + seen);
});
test('CY-06 the holes counted', () => {
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  // bands: [from°, to°, z0, z1] of radius 10, looking to the axis, turned any way
  const holes = (bands) => {
    const th = rnd() * Math.PI, ph = rnd() * 6, a0 = rnd() * 360, a = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)], u = [Math.cos(th) * Math.cos(ph), Math.cos(th) * Math.sin(ph), -Math.sin(th)], w = [-Math.sin(ph), Math.cos(ph), 0];
    const P = [], of = [], fs = [], pt = (d, z) => { const g = ((d + a0) % 360) * Math.PI / 180; return [0, 1, 2].map((k) => 10 * Math.cos(g) * u[k] + 10 * Math.sin(g) * w[k] + z * a[k]); };
    bands.forEach(([d0, d1, z0, z1], f) => {
      const first = of.length, n = Math.ceil((d1 - d0) / 5);
      for (let i = 0; i < n; i++) { const A = d0 + (d1 - d0) * i / n, B = i === n - 1 ? d1 % 360 : d0 + (d1 - d0) * (i + 1) / n; for (const t of [[pt(A, z0), pt(B, z1), pt(B, z0)], [pt(A, z0), pt(A, z1), pt(B, z1)]]) { P.push(...t.flat()); of.push(f); } }
      fs.push({ first, last: of.length - 1 });
    });
    return Array.from(C.brepOf(Float64Array.from(P), Int32Array.from(of), fs, 0.01).holes, (h) => h.faces.length + ':' + h.len.toFixed(4)).sort().join(' ');
  };
  for (let k = 0; k < 60; k++) {
    const c = 40 + Math.round(rnd() * 200), e = c + 30 + Math.round(rnd() * 60);
    assert.equal(holes([[0, c, 0, 10], [c, 360, 0, 10]]), '2:10.0000', 'two parts, ' + c);
    assert.equal(holes([[0, c, 0, 10], [c, e, 0, 10], [e, 360, 0, 10]]), '3:10.0000', 'three parts');
    assert.equal(holes([[0, c, 0, 10], [c, 355, 0, 10]]), '', 'a gap of 5°');
    assert.equal(holes([[0, 330, 0, 10], [0, 330, 40, 50]]), '', 'keyways in two ears');
    assert.equal(holes([[0, 360, 0, 10], [0, 360, 40, 55]]), '1:10.0000 1:15.0000', 'two ears');
    assert.equal(holes([[0, 360, 0, 10], [0, 360, 10, 25]]), '2:25.0000', 'cut across');
    assert.equal(holes([[0, 180, 0, 10], [0, 180, 40, 50]]), '', 'two scallops');
    assert.equal(holes([[0, 90, 0, 10]]), '', 'a rounded inside corner');
  }
});
