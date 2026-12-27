// fix/slider-typed-221 (2.2.1, GR-5 and GR-16 of handoff/reviews/qcalc-impl2-all.md, the owner's decisions of 12-22):
//   ST-01  a value typed for a slider is used as typed, whatever the step (3.14159 with step 0.1; until then 3.1), shown with its digits, and kept
//   ST-02  a value the finger left has the digits of the step, from the start of the range (0.5, 1.5 … for 0.5 to 5 in steps of 1: shown 1, 2 until then)
//   ST-03  a value kept by an earlier version (no mark) is read as before
//   ST-04  A(s) of a cross section: 2s, 3s², s(4 − s), πs, 2s^2, √(s) are in s as 2 s is; sin(2s) too; a name with s in it (as, s2, sin) is not s
// With the app's engine: tests/ui/test-slidertyped221.js.
// node --test tests/refactor/slider-typed-221.cjs, on another tree: node tests/refactor/slider-typed-221.cjs <tree>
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
const page1 = () => pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { S, sliderOf, sliderSet, sliderValues, sliderShown, normalizeExpr, withSliders, sliderLetters };', {});
const K = 'qalc.plot.sliders', D = { min: -5, max: 5, step: 0.1 };
test('ST-01 as typed', () => {
  const q = page1();
  q.sliderSet(K, 'a', Object.assign({}, D, { v: 3.14159, typed: true }), true);
  assert.equal(q.sliderValues(K, ['a']).a, '3.14159'); assert.equal(q.sliderShown(q.sliderOf(K, 'a')), '3.14159');
  q.sliderSet(K, 'a', Object.assign({}, D, { v: 1 / 3, typed: true }), true);
  assert.equal(q.sliderValues(K, ['a']).a, '0.3333333333333333'); assert.equal(q.sliderShown(q.sliderOf(K, 'a')), '≈ 0.33333333');
  q.sliderSet(K, 'a', Object.assign({}, D, { v: -1e-7, typed: true }), true);
  assert.equal(Number(q.sliderValues(K, ['a']).a.replace('E', 'e').replace('−', '-')), -1e-7);
  // (a value kept outside the range kept with it, as no version writes it: its end)
  q.sliderSet(K, 'a', Object.assign({}, D, { v: 7.25, typed: true }), true);
  assert.equal(q.sliderValues(K, ['a']).a, '5');
});
test('ST-02 by the finger', () => {
  const q = page1();
  q.sliderSet(K, 'a', Object.assign({}, D, { v: 0.30000000000000004 }), true); assert.equal(q.sliderValues(K, ['a']).a, '0.3');
  q.sliderSet(K, 'a', { min: 0.5, max: 5, step: 1, v: 1.5 }, true); assert.equal(q.sliderValues(K, ['a']).a, '1.5'); assert.equal(q.sliderShown(q.sliderOf(K, 'a')), '1.5');
});
test('ST-03 kept before', () => { const q = page1(); q.sliderSet(K, 'a', Object.assign({}, D, { v: 1.23456 }), true); assert.equal(q.sliderValues(K, ['a']).a, '1.2'); });
test('ST-04 the letter s', () => {
  const put = core.lex.putName || (() => 'no putName'), q = page1();
  for (const [t, want] of [['2 s', '2 #'], ['2s', '2#'], ['3s²', '3#²'], ['3s^2', '3#^2'], ['s(4 − s)', '#(4 − #)'], ['πs', 'π#'], ['s', '#'], ['√(s)', '√(#)'], ['sin(2s)', 'sin(2#)'], ['1.5s/2', '1.5#/2']]) assert.equal(put(q.normalizeExpr(t), 's', '#').replace(/ \* /g, ' ').replace(/-/g, '−'), want.replace(/-/g, '−'), t);
  for (const t of ['as', 's2 + 1', 'sin(1)', 'abs(2)', 's_1']) assert.equal(put(t, 's', '#'), t);
  // (the sliders read a letter before a raised digit too)
  assert.equal(q.withSliders(q.normalizeExpr('a² x'), { a: '2' }).replace(/\s/g, ''), '((2)^2)*x'); // (put in on the tree, so written as for the engine; it was (2)²x, the same value, NG-147)
  assert.deepEqual(Array.from(q.sliderLetters([q.normalizeExpr('a² x + b')], false)), ['a', 'b']);
});
