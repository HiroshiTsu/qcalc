// fix/cad-cylinder-221 (2.2.1, CD-6): a round face of a STEP file (brepOf, app/assets/cadp.js): its area and how far around it goes.
//   CY-01  a whole band and a band of part of the way around, bounded by lines and arcs: r × angle × length, as before
//   CY-02  a band with a corner cut out (a keyway at the end of a shaft): its own area, not that of the whole band, and exact
//   CY-03  a face of 310° goes 310° around, not 360° (no gap below 60° was seen), and is no hole all around
//   CY-04  the mesh coarse or fine, the axis any way: the same (with 24 pieces the short arc of the corner has too few points to be
//          known as an arc: the area is then from the triangles, shown with ≈)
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
  const { B } = band((a) => a < 310, { inward: true }); assert.equal(B.holes.length, 1); assert.equal(B.holes[0].full, false);
  assert.equal(band(() => true, { inward: true }).B.holes[0].full, true);
});
test('CY-04 coarse, fine and tilted', () => {
  for (const n of [24, 36, 144]) for (const tilt of [false, true]) { const { f, want } = band((a, j) => !(a < 30 && j < 8), { n, tilt }); if (f.exact) near(f.area, want, n + ' ' + tilt); else assert.ok(n === 24 && Math.abs(f.area / want - 1) < 0.01, n + ' ' + tilt); near(around(f), 360); }
});
