// fix/form-preview-221 (2.2.1, FM-1): what a form shows under its boxes while they are filled in, with the engine's replies as they are:
//   FP-01  ∫₀^∞ sin(x)/x dx, which the engine gives back as an antiderivative (Si(x) + C): "the integral could not be found", as after = (until
//          then "= Si(x) + C"); so the same for ∫(2 / x², 0, 1)
//   FP-02  an answer worked out is shown as before
//   FP-03  (FD-1) a form opened from an expression with the decimal comma has 1,5x in its box (until then 1.5x)
//   FP-04  (FM-2) #n in a box: the answer of that line is put in before the engine is asked; a line that is gone is said
//   FP-05  (FP-a) the expression under the boxes in the number format of now
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/form-preview-221.cjs, on another tree: node tests/refactor/form-preview-221.cjs <tree>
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
function setup(reply, nf, lines) {
  const q = pageVm(root, 'en-US', nf || 'dot', 'en', lines || [], '\nengineReady = true;\nwindow.qa = { S, Bridge, CF, formChanged, openForm, exprEl, timers: (f) => { setTimeout = f; } };', {});
  q.timers(setTimeout); // (the stand-in has none: the form asks 0.25 s after the last key)
  q.asked = [];
  q.Bridge.send = async (cmd, p) => { q.asked.push(p && p.expr); return Object.assign({ ok: true, id: 1, messages: [] }, reply); };
  return q;
}
// (the form's boxes and lines as openForm makes them, without its layout)
async function form(reply, vals, lines, nf) {
  const q = setup(reply, nf || 'dot', lines), node = () => ({ textContent: '', className: '', hidden: false, childNodes: [], children: [], dataset: {}, style: {}, isConnected: false, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, drawn: 0, append(...a) { this.drawn += a.length; } });
  const box = (k, v) => Object.assign(node(), { value: v, placeholder: '', dataset: { k } });
  q.CF.id = 'int'; q.CF.order = ['f', 'a', 'b', 'v']; q.CF.boxes = Object.fromEntries(q.CF.order.map((k) => [k, box(k, vals[k] || '')])); q.CF.dir = '';
  q.CF.nodes = Object.fromEntries(['expr', 'note', 'res', 'msg', 'graph'].map((k) => [k, node()])); q.CF.reveal = false;
  q.formChanged();
  await new Promise((r) => setTimeout(r, 500));
  return [q.CF.nodes.res.textContent, q.CF.nodes.msg.textContent, q.asked.length, q.CF.nodes.res.drawn, q.asked, q.CF.nodes.expr.textContent];
}
test('FP-01 an integral the engine left unworked out', async () => {
  for (const [vals, result] of [[{ f: 'sin(x)/x', a: '0', b: '∞' }, 'Si(x) + C'], [{ f: '2/x^2', a: '0', b: '1' }, 'integrate(2 / x^2, 0, 1)']]) {
    const [res, msg, n, drawn] = await form({ result }, vals);
    assert.ok(n >= 1, 'asked'); assert.equal(res, ''); assert.equal(drawn, 0); assert.match(msg, /the integral could not be found/);
  }
});
test('FP-02 an answer worked out', async () => {
  const [, msg, , drawn] = await form({ result: '1/3 ≈ 0.333333333' }, { f: 'x^2', a: '0', b: '1' });
  assert.equal(msg, ''); assert.ok(drawn > 0, 'the answer is drawn');
});
test('FP-03 a form opened from the expression in the field, or from a line of the history: its boxes in the number format of now', () => {
  for (const [nf, d] of [['comma', '1,5x'], ['space', '1,5x'], ['dot', '1.5x']]) {
    const q = setup({}, nf), open = (id, init) => { try { q.openForm(id, init); } catch (e) { /* (the stand-in's boxes have no placeholder: it stops after they are filled) */ } }, half = d.replace('1', '2').replace('x', '');
    q.exprEl.value = nf === 'dot' ? 'integrate(1.5x, 0, 2.5)' : 'integrate(1,5x; 0; 2,5)';
    open('int');
    assert.deepEqual(['f', 'a', 'b'].map((k) => q.CF.boxes[k].value), [d, '0', half], nf);
    q.exprEl.value = ''; open('diff', { f: '1.5x' });
    assert.equal(q.CF.boxes.f.value, d, nf);
    open('solve', { eqs: ['1.5x = 0'] });
    assert.equal(q.CF.boxes.l0.value, d, nf);
  }
});
test('FP-04 #n in a box', async () => {
  const lines = [{ n: 1, t: 1, expr: '10/4', result: '2.5', approx: false, base: 10, angle: 'rad', msgs: [], input: '2.5', prec: 15 }];
  const [, , , drawn, asked] = await form({ result: '5' }, { f: '#1 × x', a: '0', b: '2' }, lines);
  assert.ok(drawn > 0); assert.ok(asked.some((e) => e === 'integrate((1*(2.5))*x, 0, 2)'), JSON.stringify(asked)); assert.ok(!asked.some((e) => /#/.test(e || '')));
  const [, msg] = await form({ result: '5' }, { f: '#3 × x', a: '0', b: '2' }, lines);
  assert.match(msg, /#3/);
});
test('FP-05 the expression under the boxes', async () => {
  for (const [nf, f, shown] of [['comma', '1,5x', 'integrate(1,5x; 0; 2,5)'], ['dot', '1.5x', 'integrate(1.5x, 0, 2.5)']]) {
    const [, , , , asked, expr] = await form({ result: '4.6875' }, { f, a: '0', b: nf === 'dot' ? '2.5' : '2,5' }, [], nf);
    assert.equal(expr, shown); assert.ok(asked.some((e) => e === 'integrate(1.5x, 0, 2.5)'), JSON.stringify(asked));
  }
});
