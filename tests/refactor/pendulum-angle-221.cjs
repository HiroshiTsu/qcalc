// fix/pendulum-angle-221 (2.2.1, PH-1): the exact period of the pendulum integrates over x in radians, whatever the angle setting. Until then "sin(x)" of
// its formula followed the setting: in degrees (the setting of a new phone) a swing of 60° had 2.007 s, the period of a small swing, not 2.154 s
//   PH-01  no formula of the physics tool has sin, cos or tan of anything but a box in ° or a value with "rad"
//          (as the tool sends it, through QalcCore.angles.radians: the formulas are written in radians since D-146)
//   PH-02  the guard finds one
// With the app's engine, in the three settings: tests/ui/test-pendulum221.js
// node --test tests/refactor/pendulum-angle-221.cjs, on another tree: node tests/refactor/pendulum-angle-221.cjs <tree>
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
const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nwindow.qa = { PHYS };', {});
// the arguments of a trigonometric function that follow the setting (vars: the boxes of the formula, with their units)
function bare(vars, expr) {
  const degrees = vars.filter((v) => v[3] === '°').map((v) => '{' + v[0] + '}');
  return Array.from(expr.matchAll(/(?<![a-z])(?:sin|cos|tan)\(((?:[^()]|\([^()]*\))*)\)/g)).map((m) => m[1]).filter((t) => !/\brad\b/.test(t) && !degrees.some((d) => t.indexOf(d) >= 0));
}
test('PH-01 no angle that follows the setting', () => {
  let n = 0;
  for (const F of q.PHYS()) for (const [k, f] of Object.entries(F[5])) { n++; assert.deepEqual(bare(F[4], core.angles.radians(f[1], '')), [], F[0] + ' ' + k); }
  assert.ok(n > 100, String(n));
});
test('PH-02 one put in is found', () => {
  assert.deepEqual(bare([['th', 'θ', 'th', '°']], 'cos({th}) + sin(x) + tan(2*{v})'), ['x', '2*{v}']);
  assert.deepEqual(bare([['th', 'θ', 'th', '°']], 'sin({th}/2) + sin(x rad)^2 + asin({v})'), []);
});
