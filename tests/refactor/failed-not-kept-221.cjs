// fix/failed-not-kept-221 (2.2.1, T6 of appendix D of handoff/plan/refactor-prevention-221.md): an answer that did not come is not kept.
//   FN-01  a name typed as a function while the engine is started again (the list of functions and the question about the name both fail):
//          when the engine answers again, foo(3) is noted as no function (until then foo was kept as one until a definition was made: foo(3)
//          was worked out as f × o × o × 3 without a word)
//   FN-02  what the engine did answer is kept: asked once, for a function and for a name that is none
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/failed-not-kept-221.cjs, on another tree: node tests/refactor/failed-not-kept-221.cjs <tree>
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
function setup() {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, inputNotes };', {});
  q.up = true; q.asks = [];
  q.Bridge.send = async (cmd, p) => {
    q.asks.push(cmd === 'calc' ? p.expr : cmd + ' ' + (p.kind || ''));
    if (!q.up) return { ok: false, code: 'cancelled', error: 'The calculation was stopped', messages: [] };
    if (cmd === 'catalog') return { ok: true, items: p.kind === 'functions' ? [{ name: 'sin', category: 'T', title: 'Sine' }] : [] };
    return { ok: true, result: '0', messages: p.expr === 'arcsin()' ? [] : [{ type: 'warning', text: 'Empty expression in parentheses interpreted as zero.' }] };
  };
  q.noted = async (e) => (await q.inputNotes(e)).some((n) => n && n.unknownFn);
  return q;
}
test('FN-01 a name asked while the engine did not answer is asked again', async () => {
  const q = setup();
  q.up = false;
  assert.equal(await q.noted('foo(3)'), false, 'nothing is known: nothing is said');
  q.up = true;
  assert.equal(await q.noted('foo(3)'), true, 'foo is not a function');
});
test('FN-02 what the engine answered is kept: asked once', async () => {
  const q = setup();
  for (let i = 0; i < 3; i++) { assert.equal(await q.noted('foo(3)'), true); assert.equal(await q.noted('arcsin(1)'), false); assert.equal(await q.noted('sin(1)'), false); }
  assert.equal(q.asks.filter((x) => x === 'foo()').length, 1);
  assert.equal(q.asks.filter((x) => x === 'arcsin()').length, 1);
  assert.equal(q.asks.filter((x) => x === 'catalog functions').length, 1);
});
