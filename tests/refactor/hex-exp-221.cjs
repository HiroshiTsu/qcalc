// fix/hex-exp-221 (2.2.1, HX-1; found by tests/ui/test-sweep221.js): the digit E of a hexadecimal number is not the E of an exponent.
//   HX-01  0x1E6 (486, with base 16 or "486 to hex") is written 0x1E6; until then "0x1 × 10⁶", since 1.15.0
//   HX-02  the digits of a hexadecimal number after its point are not rounded as decimal ones: 0xA.5E3B was made 0xA.5000B
//   HX-03  (a control) 2.6525E32 is still 2.6525 × 10³², 1.50 without its last zero after "≈", 33.5103216 with the digits of its screen
// With the app's engine: tests/ui/test-hexexp221.js.
// node --test tests/refactor/hex-exp-221.cjs, on another tree: node tests/refactor/hex-exp-221.cjs <tree>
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
const open = (fmt) => pageVm(root, 'en-US', fmt || 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { S, el, plainInto, digitsText };', {});
const line = (q, t, approx) => { const got = []; q.plainInto({ append: (...x) => got.push(...x) }, t, approx); return got.map((n) => (typeof n === 'string' ? n : n.textContent || '')).join('').replace(/\u00a0/g, ' '); };
test('HX-01 the digit E', () => {
  const q = open();
  for (const t of ['= 0x1E6', '= −0x1E6', '= 0x1E23', '= 0xA5E3', '= [0x1E6  0x1E23]', '= 0x1E6 × m', '= 0x1E6i']) assert.equal(line(q, t), t);
  assert.equal(line(q, '≈ 0xA.5E3B', true), '≈ 0xA.5E3B'); assert.equal(line(q, '≈ 0x24.60D5E10', true), '≈ 0x24.60D5E10');
  assert.equal(line(open('comma'), '≈ 0xA,5E3B', true), '≈ 0xA,5E3B');
});
test('HX-02 not rounded as decimal digits', () => {
  const q = open();
  for (const t of ['≈ 0xA.5E3B', '≈ 0x2F.14159265', '≈ 0x0.C587E6B75', '= 0x1E6 ≈ 0xA.14159265']) for (const k of ['shapes', 'graph']) assert.equal(q.digitsText(k, t), t, k);
});
test('HX-03 decimal numbers as before', () => {
  const q = open();
  assert.match(line(q, '≈ 2.6525E32', true), /^≈ 2\.6525 × 10³²/); assert.match(line(q, '= 1E−7'), /^= 1 × 10⁻⁷/); assert.equal(line(q, '≈ 1.50', true), '≈ 1.5');
  assert.equal(q.digitsText('shapes', '≈ 33.5103216'), '≈ 33.5103');
});
