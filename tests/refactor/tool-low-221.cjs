// fix/tool-low-221 (2.2.1, D-130): the medium and low faults of the last part of the review of the tools' scripts.
//   TL01  UI-3 an example puts every box, not only those it names (it-*.js: each example of each mode)
//   TL02  GX-2 parallel, on the line: not decided by the rounding of 0.1; GX-3 the length of a Bézier curve that turns back
//   TL03  NV-1 an internal rate of return above 1205 %; TD-1 "Plan 1" is a name in a decision tree; UI-1 an item with 4 000
//   TL04  CD-7 the side of a hexagon is not a round edge, a circle of 720 pieces is; its middle where the points are closer on one side
// node --test tests/refactor/tool-low-221.cjs, on another tree: node tests/refactor/tool-low-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const T = treeOf(), W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-mgmt.js', 'it-gfx.js', 'cadp.js']) vm.runInContext(T.read('app/assets', f), W);
W.QIT.add('x', () => 0);
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en) => en, sym: () => '', commaMode: () => false, toInternal: (t) => t, toDisplay: (t) => t, groupText: (t) => t });
const { mgmt, gfx, } = W.QIT._, H = W.QIT.h, near = (a, b, e) => assert.ok(Math.abs(a - b) <= (e || 1e-9) * Math.max(1, Math.abs(b)), a + ' ' + b);
test('TL01 examples', () => {
  const m = { fields: [['a', '', '1', {}], ['b', '', '', {}], ['c', '', 'x', { pick: [['x', 'x'], ['y', 'y']] }]] };
  assert.deepEqual(Object.assign({}, H.exampleOf(m, { a: '5' })), { a: '5', b: '' }); assert.deepEqual(Object.assign({}, H.exampleOf(m, { b: '2', c: 'y' })), { a: '1', b: '2', c: 'y' });
});
test('TL02 vectors and curves', () => {
  const { zeroOf, arcLen, powerForm } = gfx.sets, len = (P) => arcLen(...P[0].map((z, d) => powerForm(P, d)));
  assert.equal(zeroOf(0.1 * 0.6 - 0.2 * 0.3, 0.15), 0); assert.equal(zeroOf(1e-14, 1e-14), 1e-14);
  for (const [P, want] of [[[[0, 0], [3, 0], [1, 0]], 2.6], [[[0, 0], [10, 0], [0, 0]], 10], [[[0, 0, 0], [3, 0, 0], [1, 0, 0]], 2.6], [[[0, 0], [6, 2]], Math.sqrt(40)], [[[0, 0], [1, 3], [4, 3], [5, 0]], 7.9317]]) near(len(P).L, want, want === 7.9317 ? 1 : 1e-12);
  assert.equal(len([[0, 0], [3, 0], [1, 0]]).digits, 8);
});
test('TL03 money and decisions', () => {
  const R = (t) => mgmt.rDec(t), irr = (l) => Array.from(mgmt.irrOf(l.map((x) => R(String(x)))));
  near(irr([-1, 100])[0], 99); near(irr([-1, 1e6])[0], 999999); near(irr([-1000, 300, 400, 500, 200])[0], 0.153, 1); near(irr([-100, 2])[0], -0.98);
  assert.deepEqual(irr([-100, 230, -132]).map((x) => Math.round(x * 1e6) / 1e6), [0.1, 0.2]); assert.equal(irr([1, 2]).length, 0);
  const T1 = (t) => mgmt.treeParse(t).kids.map((k) => [k.name, k.p ? Number(k.p.n) / Number(k.p.d) : null]);
  assert.deepEqual(Array.from(T1('Plan 1: 500\nPlan 2: 300'), (x) => Array.from(x)), [['Plan 1', null], ['Plan 2', null]]);
  assert.deepEqual(Array.from(T1('Good 0.6: 5\nBad 0.4: 3'), (x) => Array.from(x)), [['Good', 0.6], ['Bad', 0.4]]); assert.deepEqual(Array.from(T1('Sure 1: 5\nNever 0.0: 3'), (x) => Array.from(x)), [['Sure', 1], ['Never', 0]]);
  assert.deepEqual(Array.from(mgmt.abcItems('Nuts M8 80\nPart 12 200'), (x) => x.name), ['Nuts M8', 'Part 12']);
  assert.throws(() => mgmt.abcItems('P01 4 000'), (e) => e.user === true);
  assert.deepEqual(Array.from(mgmt.lpParse('max .5x + y', 'x + y <= 4').c, (r) => Number(r.n) / Number(r.d)), [0.5, 1]);
});
test('TL04 the edges of a mesh', () => {
  const C = W.CADP(), ring = (n, r, f) => Array.from({ length: n }, (z, i) => { const a = 2 * Math.PI * (f ? f(i / n) : i / n); return [5 + r * Math.cos(a), 2 + r * Math.sin(a), 7]; });
  assert.equal(C.loopOf(ring(6, 10)).kind, 'corners'); assert.equal(C.loopOf(ring(8, 10)).kind, 'corners');
  const o = C.loopOf(ring(64, 10, (t) => t * t * 0.3 + t * 0.7)); assert.equal(o.kind, 'round'); near(o.r, 10); near(o.c[0], 5); near(o.c[1], 2);
  for (const n of [12, 24, 720]) { const q = C.loopOf(ring(n, 4)); assert.equal(q.kind, 'round', n); near(q.r, 4); }
  assert.equal(C.loopOf([[0, 0, 0], [5, 0, 0], [10, 0, 0], [10, 3, 0], [10, 6, 0], [5, 6, 0], [0, 6, 0], [0, 3, 0]]).kind, 'loop');
  assert.equal(C.straight(ring(720, 10).slice(0, 5)), false); assert.equal(C.straight([[0, 0, 0], [1, 1e-7, 0], [2, 0, 0], [5, 0, 0]]), true);
});
