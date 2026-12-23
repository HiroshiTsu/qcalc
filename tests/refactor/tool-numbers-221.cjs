// fix/tool-rest-221 (2.2.1; UI-1, LP-1, GX-1 of handoff/reviews/qcalc-impl4-all.md): what is typed into the boxes of the tools (it.js, it-mgmt.js, it-gfx.js).
//   TN01  a list with thousands separators (1,000 2,000; -1 000 300) is not read as 1, 0, 2, 0: what to type is said; the lists as they were
//   TN02  one number with a space between its digits (1 2) is not 12; its groups of three are read
//   TN03  linear programming: x*2 is 2x (it was x + 2), 1 000 is not 1, two terms need a sign between
//   TN04  the mirror "F y = x" is the diagonal, not the y axis; the line 2 3x = y is not 23x
// node --test tests/refactor/tool-numbers-221.cjs, on another tree: node tests/refactor/tool-numbers-221.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const W = { document: { createElement: () => ({}), head: { append() { } } } };
W.window = W;
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-mgmt.js', 'it-gfx.js']) vm.runInContext(treeOf().read('app/assets', f), W);
W.QIT.add('x', () => 0);
let comma = false;
W.QIT.open('x', 0, { tr: (id, en) => en, trf: (id, en, ja, ...a) => en.replace(/\{(\d)\}/g, (m, k) => a[k]), sym: () => '', commaMode: () => comma, toInternal: (t) => (comma ? t.replace(/,/g, '.') : t), toDisplay: (t) => t, groupText: (t) => t });
const H = W.QIT.h, list = (t) => Array.from(H.numList(t, 'x', 20)), num = (t) => Number(H.numIn(t, 'x'));
const refused = (f, how) => assert.throws(f, (e) => e.user === true && (!how || how.test(H.errText(e))) || assert.fail(String(e && e.message || e)));
test('TN01 lists', () => {
  for (const t of ['-1,000 300 400', '1,500 2,300 4,100', '1,000,000', '-1,000,000; 300,000', '5, 1 000, 7', '-1 000 300', '1,000, 2,000']) refused(() => list(t), /separator/);
  refused(() => list('-1,000 300'), /-1000/);
  for (const [t, want] of [['1,2,3', [1, 2, 3]], ['100,200,300', [100, 200, 300]], ['1, 2, 3', [1, 2, 3]], ['100 200', [100, 200]], ['1,23 4', [1, 23, 4]], ['0.5 1e3;-2', [0.5, 1000, -2]], ['0 000 1', [0, 0, 1]], ['10,20 30,40', [10, 20, 30, 40]], ['', []]]) assert.deepEqual(list(t), want, t);
  comma = true;
  try { assert.deepEqual(list('1,000 2,5'), [1, 2.5]); refused(() => list('1 000 2'), /1000/); } finally { comma = false; }
});
test('TN02 one number', () => {
  for (const t of ['1 2', '1 2.5', '12 34 567', '1 0000', '3 .5']) refused(() => num(t));
  for (const [t, want] of [['12 000', 12000], ['1 234 567.25', 1234567.25], ['0.333 333 3', 0.3333333], ['- 5', -5], ['1_000', 1000], ['1200', 1200], [' 7 ', 7]]) assert.equal(num(t), want, t);
});
const { lpParse, lpSolve } = W.QIT._.mgmt, f = (r) => Number(r.n) / Number(r.d);
const lp = (o, c) => { const P = lpParse(o, c); return [Array.from(P.c).map(f), Array.from(P.cons).map((k) => Array.from(k.a).map(f).concat(f(k.b)))]; };
test('TN03 linear programming', () => {
  assert.deepEqual(lp('max 3x + 2y', 'x*2 + y <= 10\nx + 3 × y ≤ 9'), [[3, 2], [[2, 1, 10], [1, 3, 9]]]);
  assert.deepEqual(lp('max 3*x − 1/2 y + 4', '2x + y >= x·0.5 + 1'), [[3, -0.5], [[1.5, 1, 1]]]);
  assert.equal(f(lpSolve(lpParse('max 3x + 2y', 'x*2 + y <= 10\nx + y <= 8')).best.z), 18);
  for (const [o, c] of [['max 3x + 2y', '2x + y <= 1 000'], ['max 1 000x + y', 'x + y <= 4'], ['max 3x 2y', 'x + y <= 4'], ['max x 2 + y', 'x + y <= 4'], ['max x*y', 'x + y <= 4']]) refused(() => lp(o, c), /Not understood/);
});
test('TN04 mirrors and lines', () => {
  const { opLine, linEq } = W.QIT._.gfx.sets, pl = (t) => opLine(t, 0, 2).pl;
  for (const [t, want] of [['F y = x', 'y=x'], ['F y=x', 'y=x'], ['F y = −x', 'y=-x'], ['F x', 'x'], ['F y axis', 'y'], ['F o', 'o']]) assert.equal(pl(t), want, t);
  for (const t of ['F x 3', 'F y = 2x', 'F', 'F x = 3']) refused(() => pl(t));
  assert.equal(opLine('F xy', 0, 3).pl, 'xy');
  refused(() => linEq('2 3x = y')); assert.deepEqual(Array.from(linEq('3 x + 4 y − 12 = 0')), [3, 4, -12]);
});
