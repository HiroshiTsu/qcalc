// fix/refs-gate-221 (2.2.1, RG-1): #n in any request of the page is the answer of that line. The engine reads # as the start of a comment, so that
// #1 in a box which did not put it in was 0, with no word (the converter: #1 km = 0 mi).
//   RG-01  calc, plot (its lines and range), a definition: what the engine gets
//   RG-02  a line that is gone, or never was: the message, nothing sent
//   RG-03  an approximate line: with its uncertainty and the digits that are sure in calc, its decimal elsewhere
//   RG-04  no #n, or # in a text: the request as it is, the same object
// The engine is a stand-in (tests/lib/page-vm.cjs). With the app's engine: tests/ui/test-refsgate221.js
// node --test tests/refactor/refs-gate-221.cjs, on another tree: node tests/refactor/refs-gate-221.cjs <tree>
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
const line = (n, expr, result, more) => Object.assign({ n, t: n, expr, result, approx: false, base: 10, angle: 'rad', msgs: [], input: result, prec: 15 }, more);
function setup(reply) {
  const q = pageVm(root, 'en-US', 'dot', 'en', [line(1, '10/4', '2.5'), line(3, 'sin(1)', '0.841470984807897', { approx: true })], '\nengineReady = true;\nwindow.qa = { Bridge, native: (f) => { window.QalcNative = { send: f }; }, setNo: (n) => { histNo = n; } };', {});
  q.setNo(3); q.got = [];
  q.native((t) => { const o = JSON.parse(t); q.got.push(o); Promise.resolve().then(() => q.Bridge.receiveText(JSON.stringify(Object.assign({ id: o.id, ok: true, messages: [] }, reply && reply(o))))); });
  return q;
}
test('RG-01 what the engine gets', async () => {
  const q = setup();
  await q.Bridge.send('calc', { expr: '(#1 (km)) / (1 (mi))', opts: { precision: 15 }, timeout: 100 });
  await q.Bridge.ask('calc', { expr: 'max(#1, 2)', opts: {} });
  await q.Bridge.send('plot', { exprs: ['#1 × x', 'x'], min: '−#1', max: '#1', opts: {} });
  await q.Bridge.send('define_var', { name: 'k', value: '#1 + 1' });
  assert.deepEqual(q.got.map((o) => o.expr || o.exprs && o.exprs.concat(o.min, o.max) || o.value), ['((1*(2.5))*(km))/(1*(mi))', 'max(1*(2.5), 2)', ['(1*(2.5))*x', 'x', '-(2.5)', '(2.5)'], '(2.5)+1']);
});
test('RG-02 a line that is gone', async () => {
  const q = setup();
  for (const [e, said] of [['#2 + 1', /#2/], ['#9 + 1', /#9/]]) { const r = await q.Bridge.send('calc', { expr: e, opts: {} }); assert.equal(r.ok, false); assert.match(r.error, said); }
  assert.equal(q.got.length, 0);
});
test('RG-03 an approximate line', async () => {
  const q = setup(() => ({ result: '1.68294196961579±1.0E-15', approx: true }));
  const r = await q.Bridge.send('calc', { expr: '#3 × 2', opts: { precision: 15 } });
  assert.match(q.got[0].expr, /^\(0\.841470984807897±\S+\)\*2$/); assert.doesNotMatch(r.result, /±/); assert.equal(r.approx, true);
  await q.Bridge.send('define_var', { name: 'k', value: '#3' });
  assert.equal(q.got[1].value, '(0.841470984807897)');
});
test('RG-04 nothing to put in', async () => {
  const q = setup();
  await q.Bridge.send('calc', { expr: '"#1" + ans', opts: {} }); await q.Bridge.send('define_var', { name: '#1', value: '2' });
  assert.equal(q.got[0].expr, '"#1"+ans'); assert.deepEqual([q.got[1].name, q.got[1].value], ['#1', '2']);
});
