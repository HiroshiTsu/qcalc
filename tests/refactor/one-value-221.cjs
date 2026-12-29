// fix/one-value-221 (2.2.1, GR-23 of handoff/reviews/qcalc-impl2-all.md): several values asked at once as a vector (sumVector). The engine gives a vector of
// one value as the number alone ("[3]" is 3), which was not read: a region given by one inequality (x^2 + y^2 ≤ 4, the example of the
// message too) was "not solved for y" and measured on a grid, ≈ 13 instead of 4π.
//   OV-01  one value: read; several, in a row or a column: read as before
//   OV-02  a text, a unit, an error, no answer: null as before
//   OV-03  (GR-26) an exact value written with i although it is real (π − i × √(−2) × π) is not taken: the numeric value is shown
// With the app's engine: tests/ui/test-onevalue221.js.
// node --test tests/refactor/one-value-221.cjs, on another tree: node tests/refactor/one-value-221.cjs <tree>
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
const ask = async (result, more) => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, sumVector };', {});
  q.Bridge.send = async () => Object.assign({ ok: true, result, messages: [] }, more);
  const v = await q.sumVector('[x]', 20); return v && Array.from(v);
};
test('OV-01 the values', async () => {
  assert.deepEqual(await ask('−1.0625'), [-1.0625]); assert.deepEqual(await ask('≈ 3.5E−12'), [3.5e-12]); assert.deepEqual(await ask('17/16 ≈ 1.0625'), [1.0625]);
  assert.deepEqual(await ask('[1  −2.5]'), [1, -2.5]); assert.deepEqual(await ask('[1; 2]'), [1, 2]);
});
test('OV-02 not a value', async () => {
  for (const t of ['x', '3 m', '1 + 2i', 'undefined', '∞', '[x]', '[1  x]']) assert.equal(await ask(t), null, t);
  assert.equal(await ask('3', { ok: false }), null); assert.equal(await ask('3', { timeout: true }), null); assert.equal(await ask('3', { messages: [{ type: 'error', text: 'e' }] }), null);
});
test('OV-03 a real value written with i', async () => {
  const get = async (result) => { const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, exactIntegral };', {}); q.Bridge.send = async () => ({ ok: true, result, messages: [] }); const r = await q.exactIntegral('e'); return r && r.v; };
  assert.equal(await get('−i × √(−2) × π ≈ 4.4428829'), null); assert.equal(await get('π − i × √(−2) × π ≈ 7.5844756'), null);
  assert.equal(await get('3π ≈ 9.424778'), 9.424778); assert.equal(await get('sin(1) ≈ 0.84147098'), 0.84147098);
});
