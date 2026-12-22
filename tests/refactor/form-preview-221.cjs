// fix/form-preview-221 (2.2.1, FM-1): what a form shows under its boxes while they are filled in, with the engine's replies as they are:
//   FP-01  ∫₀^∞ sin(x)/x dx, which the engine gives back as an antiderivative (Si(x) + C): "the integral could not be found", as after = (until
//          then "= Si(x) + C"); so the same for ∫(2 / x², 0, 1)
//   FP-02  an answer worked out is shown as before
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/form-preview-221.cjs, on another tree: node tests/refactor/form-preview-221.cjs <tree>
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
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
function setup(reply) {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { S, Bridge, CF, formChanged, timers: (f) => { setTimeout = f; } };', {});
  q.timers(setTimeout); // (the stand-in has none: the form asks 0.25 s after the last key)
  q.asked = [];
  q.Bridge.send = async (cmd, p) => { q.asked.push(p && p.expr); return Object.assign({ ok: true, id: 1, messages: [] }, reply); };
  return q;
}
// (the form's boxes and lines as openForm makes them, without its layout)
async function form(reply, vals) {
  const q = setup(reply), node = () => ({ textContent: '', className: '', hidden: false, childNodes: [], children: [], dataset: {}, style: {}, isConnected: false, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, append(...a) { this.textContent += a.map((x) => (typeof x === 'string' ? x : x && x.textContent || '')).join(''); } });
  const box = (k, v) => Object.assign(node(), { value: v, placeholder: '', dataset: { k } });
  q.CF.id = 'int'; q.CF.order = ['f', 'a', 'b', 'v']; q.CF.boxes = Object.fromEntries(q.CF.order.map((k) => [k, box(k, vals[k] || '')])); q.CF.dir = '';
  q.CF.nodes = Object.fromEntries(['expr', 'note', 'res', 'msg', 'graph'].map((k) => [k, node()])); q.CF.reveal = false;
  q.formChanged();
  await new Promise((r) => setTimeout(r, 500));
  return [q.CF.nodes.res.textContent, q.CF.nodes.msg.textContent, q.asked.length];
}
test('FP-01 an integral the engine left unworked out', async () => {
  for (const [vals, result] of [[{ f: 'sin(x)/x', a: '0', b: '∞' }, 'Si(x) + C'], [{ f: '2/x^2', a: '0', b: '1' }, 'integrate(2 / x^2, 0, 1)']]) {
    const [res, msg, n] = await form({ result }, vals);
    assert.ok(n >= 1, 'asked'); assert.equal(res, ''); assert.match(msg, /the integral could not be found/);
  }
});
test('FP-02 an answer worked out', async () => {
  const [res, msg] = await form({ result: '1/3 ≈ 0.333333333' }, { f: 'x^2', a: '0', b: '1' });
  assert.match(res, /1\/3/); assert.equal(msg, '');
});
