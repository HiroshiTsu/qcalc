// fix/steps-angle-221 (2.2.1, ST-1): the lines of the steps kept in the history are worked out in the angle unit they are written in.
//   ST-01  the steps of an integral and of a derivative: radians, whatever unit is set (until then an integral's in degrees: 2 was kept as 0.0015)
//   ST-02  those of a fraction, an equation, an expansion: the unit set
//   ST-03  "Keep in the history" asks the engine with them
// With the app's engine and the sheet: tests/ui/test-steps-angle221.js
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/steps-angle-221.cjs, on another tree: node tests/refactor/steps-angle-221.cjs <tree>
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
const setup = (angle) => { const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nwindow.qa = { S, opts: typeof stepKeepOpts === "function" ? stepKeepOpts : null };', {}); q.S.angle = angle; return q; };
test('ST-01 an integral and a derivative: radians', () => { for (const a of ['deg', 'gra', 'rad']) for (const kind of ['int', 'diff']) assert.equal(setup(a).opts({ kind }).angle, 'rad', a + ' ' + kind); });
test('ST-02 the others: the unit set', () => { for (const kind of ['frac', 'eq', 'expand', 'factor']) assert.equal(setup('deg').opts({ kind }).angle, 'deg', kind); });
test('ST-03 "Keep in the history" uses them', () => { assert.match(page.slice(page.indexOf('async function keepSteps()')).slice(0, 400), /opts = stepKeepOpts\(job\)/); });
