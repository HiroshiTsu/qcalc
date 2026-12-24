// fix/tool-scripts-221 (2.2.1, CD-5 of handoff/reviews/qcalc-impl4-all.md): the cut of a mesh by a plane (section, app/assets/cadp.js).
//   CS-01  a box: one closed loop, its area and the length around (as before)
//   CS-02  a sheet (open): one line of the length of the sheet, at a plane through its vertices and between them (until then no line: "The plane
//          does not cut the shape here"), wherever the sheet is
//   CS-03  a box with a hole through it: two loops, the hole taken away; and a plane that only touches a corner: nothing
// node --test tests/refactor/cad-section-221.cjs, on another tree: node tests/refactor/cad-section-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const C = vm.runInNewContext(treeOf().read('app/assets', 'cadp.js') + ';CADP()', { TextDecoder, window: {} });
const quad = (a, b, c, d) => [...a, ...b, ...c, ...a, ...c, ...d];
// a box, its faces outward (or inward: the walls of a hole)
function box(x0, x1, y0, y1, z0, z1, inward, caps = true) {
  const p = (x, y, z) => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0], q = [];
  const side = [[[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], [[1, 1, 0], [0, 1, 0], [0, 1, 1], [1, 1, 1]], [[0, 1, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1]]];
  const cap = [[[0, 1, 0], [1, 1, 0], [1, 0, 0], [0, 0, 0]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]];
  for (const f of side.concat(caps ? cap : [])) { const v = f.map((t) => p(...t)); q.push(...(inward ? quad(v[3], v[2], v[1], v[0]) : quad(v[0], v[1], v[2], v[3]))); }
  return q;
}
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)), a + ' for ' + b);
test('CS-01 a box: one closed loop', () => {
  const r = C.section(box(0, 4, 0, 3, 0, 2), 1, 2);
  assert.equal(r.loops.length, 1); assert.equal(r.open, 0); near(r.area, 12); near(r.per, 14);
});
test('CS-02 a sheet: its line, whole, wherever it is', () => {
  for (const n of [1, 12]) for (const off of [0, 1000]) for (const turn of [false, true]) {
    const P = [], v = (i, j) => [i + off, j + off, 0.25 * (i % 2)];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) P.push(...(turn ? quad(v(i, j + 1), v(i + 1, j + 1), v(i + 1, j), v(i, j)) : quad(v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1))));
    for (const at of n > 1 ? [6, 6.3] : [0.4]) {
      const r = C.section(P, at + off, 0);
      assert.equal(r.loops.length, 1, 'n ' + n + ', plane ' + at + ': ' + r.loops.length + ' lines'); assert.equal(r.open, 1); near(r.per, n); near(1 + r.area, 1);
    }
  }
});
test('CS-03 a hole is taken away; a plane that only touches cuts nothing', () => {
  const ring = box(0, 10, 0, 10, 0, 5, false, false).concat(box(3, 7, 3, 7, 0, 5, true, false));
  const r = C.section(ring, 2.5, 2);
  assert.equal(r.loops.length, 2); near(r.area, 84); near(r.per, 56);
  const t = C.section([0, 0, 0, 1, 0, 1, 0, 1, 1], 0, 2);
  assert.equal(t.loops.length, 0); assert.equal(t.open, 0);
});
