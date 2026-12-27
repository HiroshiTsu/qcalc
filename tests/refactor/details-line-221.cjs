// fix/details-line-221 (2.2.1, DT-1): "Exact" in the details of a line of the history is that line's expression, as it was worked out.
//   DL-01  ans and #n in it are the answers of its lines (until then "ans × sqrt(2)" was sent as it stands: "= √(2) × ans")
//   DL-02  its angle unit is its own, not that of now
//   DL-03  no such row when a line it used is gone, or approximate
//   DL-04  the expression in the field (not a line yet): as before
//   DL-05  (DL-a) no such row for a line with an ans inside a word (ansπ), known from the engine or not asked yet: it would be the ans of now
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/details-line-221.cjs, on another tree: node tests/refactor/details-line-221.cjs <tree>
// (S2 of plan/one-parser-221, 2026-12-23: what is sent is written from the tree, with every bracket and ×; the text is another, what it means is not)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf(), root = tree.at('app/assets');
const page = tree.list('page/app', '.js').map((f) => tree.read('page/app', f)).join('');
const core = Object.fromEntries(tree.list('core/src', '.ts').map((f) => [f.split('.')[0], require(tree.at('core/src', f))]));
const vmCode = fs.readFileSync(path.join(__dirname, '..', 'lib', 'page-vm.cjs'), 'utf8')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const line = (n, expr, result, more) => Object.assign({ n, t: n, expr, result, approx: false, base: 10, angle: 'deg', msgs: [], input: result.split(' ')[0] }, more);
function setup(lines) {
  const q = pageVm(root, 'en-US', 'dot', 'en', lines, '\nengineReady = true;\nwindow.qa = { S, history, detailRows };', {});
  q.S.angle = 'rad';
  q.exact = (h) => q.detailRows(h, h.input || '1', null).find((r) => r.id === 'exact');
  return q;
}
test('DL-01 ans and #n', () => {
  const q = setup([line(1, '2/3', '2/3 ≈ 0.667'), line(2, 'ans × sqrt(2)', '(2/3) × √(2)', { ansAt: [1] }), line(3, '#1 + sqrt(3)', '√(3) + 2/3')]);
  // (2.3.1, UW02: the ans of the line, and #1 (D-195), is a value, 1 × (2/3), so that the engine tells what it comes to)
  assert.match(q.exact(q.history[1]).expr, /^\(1\*\(2\/3\)\)\*sqrt\(2\)$/);
  assert.match(q.exact(q.history[2]).expr, /^\(1\*\(2\/3\)\)\+sqrt\(3\)$/);
});
test('DL-02 the angle unit of the line', () => { const q = setup([line(1, 'sin(30)', '1/2')]); assert.equal(q.exact(q.history[0]).opts.angle, 'deg'); });
test('DL-03 a line gone, an approximate one', () => {
  const q = setup([line(2, '#1 × 2', '4/3'), line(3, 'sqrt(2)', '1.41421356', { approx: true, input: '1.41421356' }), line(4, '#3 × 2', '2.828', { approx: true, input: '2.828' })]);
  assert.equal(q.exact(q.history[0]), undefined); assert.equal(q.exact(q.history[2]), undefined);
});
test('DL-04 the expression in the field', () => { const q = setup([line(1, '2/3', '2/3')]); assert.equal(q.exact({ expr: '1/3 + 1', result: '4/3', approx: false, input: '4/3' }).expr, '(1/3)+1'); });
test('DL-05 an ans inside a word', () => {
  const q = setup([line(1, '5', '5'), line(2, 'ansπ', '5π', { ansAt: [1], uses: { names: [], ans: [1] } }), line(3, 'ansπ', '5π', { ansAt: [1] }), line(4, 'kπ', '3π', { uses: { names: ['k'], ans: [] } })]);
  assert.equal(q.exact(q.history[1]), undefined); assert.equal(q.exact(q.history[2]), undefined);
  assert.equal(q.exact(q.history[3]).expr, 'k*pi'); // (written as the two factors that it is, 2.3.1)
});
