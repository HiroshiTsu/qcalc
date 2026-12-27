// fix/shape-sizes-221 (2.2.1, GR-20 of handoff/reviews/qcalc-impl2-all.md): the limits between the sizes of a shape, on numbers in one unit
// (geoLimits), apart from the reading of plain numbers (geoProblem). With the app's engine, sizes with units: tests/ui/test-shapesizes221.js.
//   SZ-01  each limit refuses a size over it and lets one at it through, also when it is off in its last digits (tol)
//   SZ-02  a size that is not known (NaN) or left out is not judged
//   SZ-03  (a control) geoProblem of plain numbers as before; of a size with a unit nothing (it is looked at once it is worked out)
// node --test tests/refactor/shape-sizes-221.cjs, on another tree: node tests/refactor/shape-sizes-221.cjs <tree>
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
const q = pageVm(root, 'en-US', 'dot', 'en', [], "\nwindow.qa = { GEO, geoProblem, geoLimits: typeof geoLimits === 'function' ? geoLimits : () => 'no geoLimits' };", {});
const sh = (k) => q.GEO.find((s) => s.k === k), over = 1 + 1e-14, bad = (k, n) => assert.match(q.geoLimits(sh(k), n, 1e-12), /./, k + JSON.stringify(n)), ok = (k, n) => assert.equal(q.geoLimits(sh(k), n, 1e-12), '', k + JSON.stringify(n));
test('SZ-01 over the limit and at it', () => {
  bad('vtank', { r: 1, H: 3, h: 4 }); ok('vtank', { r: 1, H: 3, h: 3 * over });
  bad('ctank', { R: 1, H: 3, h: 4 }); bad('htank', { r: 1, L: 2, h: 2.1 }); bad('stank', { r: 1, h: 2.1 }); ok('stank', { r: 1, h: 2 * over });
  bad('pipe', { R: 2, r: 3, L: 1 }); bad('pipe', { R: 2, r: 2 / over, L: 1 }); ok('pipe', { R: 2, r: 1.9, L: 1 });
  bad('cap', { r: 2, h: 5 }); ok('cap', { r: 2, h: 4 * over }); bad('torus', { R: 1, r: 2 }); ok('torus', { R: 1, r: over });
  bad('tri3', { a: 1, b: 1, c: 3 }); bad('tri3', { a: 1, b: 1, c: 2 / over }); ok('tri3', { a: 3, b: 4, c: 5 });
  bad('poly', { n: 3.162, a: 1 }); bad('poly', { n: 2, a: 1 }); ok('poly', { n: 6 * over, a: 1 });
  bad('sector', { r: 1, t: 361 }); ok('sector', { r: 1, t: 360 * over });
});
test('SZ-02 not known', () => { ok('vtank', { r: 1, H: 3, h: NaN }); ok('vtank', { r: 1, h: 4 }); ok('pipe', { R: NaN, r: 3, L: 1 }); ok('tri3', { a: 1, b: NaN, c: 3 }); ok('poly', { n: NaN, a: 1 }); });
test('SZ-03 plain numbers', () => {
  const p = (k, v, dia) => q.geoProblem(sh(k), v, dia);
  assert.match(p('vtank', { r: '1', H: '3', h: '4' }), /higher/); assert.equal(p('vtank', { r: '1', H: '3', h: '3' }), '');
  assert.match(p('pipe', { R: '2', r: '2', L: '1' }), /inner/); assert.match(p('vtank', { r: '0', H: '3', h: '1' }), /positive/);
  assert.match(p('stank', { r: '1', h: '1.5' }, true), /higher/); // (a diameter of 1)
  assert.equal(p('vtank', { r: '1 m', H: '3 m', h: '4 m' }), '');
});
