// fix/undo-format-221 (2.2.1): what "Undo" brings back is an expression typed in the number format of then: written again in another one.
//   UF-01  2,5 × 2 cleared (AC), the number format changed from "," to ".": Undo gives 2.5 × 2 (until then 2,5 × 2, which is read as [2  10])
//   UF-02  the steps of Ctrl+Z and Ctrl+Y the same, and the change of the format is not a step of its own
//   UF-03  another setting changed: the texts stay letter by letter (1.234,5 is not written again as 1234,5)
//   UF-04  (UF-a) the text the field gets back when the editing of a line is cancelled
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/undo-format-221.cjs, on another tree: node tests/refactor/undo-format-221.cjs <tree>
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
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-steps.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
function setup(numfmt) {
  const q = pageVm(root, 'en-US', numfmt, 'en', [{ n: 1, t: 1, expr: '1 + 1', result: '2', approx: false, base: 10, angle: 'rad', msgs: [], input: '2' }], '\nwindow.qa = { S, exprEl, settingsChanged, action, stepField: (b) => QC.steps.step(b), exprChanged, steps: QC.steps, history, edit: (h) => { histEdit = { h, keep: exprEl.value }; }, endHistEdit, undo: () => QC.steps.state.past[QC.steps.state.past.length - 1].v };', {});
  q.type = (t) => { q.exprEl.value = t; q.steps.apart(); q.exprChanged(); };
  return q;
}
test('UF-01 the expression cleared by AC, brought back after another number format', () => {
  const q = setup('comma');
  q.type('2,5 × 2'); q.steps.apart(); q.action('clear');
  assert.equal(q.undo(), '2,5 × 2');
  q.S.numfmt = 'dot'; q.settingsChanged();
  assert.equal(q.undo(), '2.5 × 2');
});
test('UF-02 the steps of Ctrl+Z and Ctrl+Y', () => {
  const q = setup('comma');
  q.type('1,5'); q.type('1,5 + 2'); q.type('max(1,5; 2)'); q.stepField(true);
  const n = q.steps.state.past.length;
  q.S.numfmt = 'dot'; q.settingsChanged();
  assert.equal(q.exprEl.value, '1.5 + 2');
  assert.equal(q.steps.state.past.length, n, 'no step for the format');
  q.stepField(false); assert.equal(q.exprEl.value, 'max(1.5, 2)');
  q.stepField(true); q.stepField(true); assert.equal(q.exprEl.value, '1.5');
});
test('UF-03 another setting: as typed', () => {
  const q = setup('comma');
  q.type('1.234,5 + 1'); q.steps.apart(); q.action('clear');
  q.S.precision = 20; q.settingsChanged();
  assert.equal(q.undo(), '1.234,5 + 1');
  assert.ok(q.steps.state.past.some((x) => x.v === '1.234,5 + 1'));
});
test('UF-04 the text of the field before a line is edited, back at Cancel', () => {
  const q = setup('comma');
  q.type('2,5 × 2'); q.edit(q.history[0]);
  q.S.numfmt = 'dot'; q.settingsChanged();
  q.endHistEdit();
  assert.equal(q.exprEl.value, '2.5 × 2');
});
