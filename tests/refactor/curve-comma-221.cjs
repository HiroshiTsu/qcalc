// fix/curve-comma-221 (2.2.1, SW-2; found by tests/ui/test-sweep221.js): the length and the area of a parametric or polar line with a decimal comma.
//   CC-01  "Area = (3/2) × π ≈ 4,71239"; until then "Area (3/2) × π ≈ 4;712388980384…": the text already written with the comma was written
//          once more, and its value not read (no 6 digits, no "=")
//   CC-02  (a control) with the decimal point: as before
// node --test tests/refactor/curve-comma-221.cjs, on another tree: node tests/refactor/curve-comma-221.cjs <tree>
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
const value = async (fmt, reply) => {
  const q = pageVm(root, 'en-US', fmt, 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, S, curveValue, el };', {});
  q.Bridge.send = async () => Object.assign({ ok: true, messages: [] }, reply);
  const out = q.el('div'), xs = [], ys = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI, r = 1 + Math.cos(t); xs.push(r * Math.cos(t)); ys.push(r * Math.sin(t)); }
  await q.curveValue({ kind: 'polar', r: '1 + cos(t)', text: 'r', xs, ys }, 'area', out);
  return out.textContent;
};
const A = { result: '(3/2) × π ≈ 4.71238898038', approx: false }, B = { result: '12345.678912', approx: true };
test('CC-01 the decimal comma', async () => { assert.equal(await value('comma', A), 'Area = (3/2) × π ≈ 4,71239'); assert.match(await value('comma', B), /^Area ≈ 12\.?345,7$/); });
test('CC-02 the decimal point', async () => { assert.equal(await value('dot', A), 'Area = (3/2) × π ≈ 4.71239'); assert.match(await value('dot', B), /^Area ≈ 12,?345\.7$/); });
