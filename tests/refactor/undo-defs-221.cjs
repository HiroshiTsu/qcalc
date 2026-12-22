// fix/undo-defs-221 (2.2.1, RS-1): Undo of "Reset everything…" and "Read data…" and the user's variables and functions.
//   RD-01  one definition not answered (the engine stopped or started again in the middle): made once more; all of them are back
//   RD-02  none answered: the copy stays, with what is left only (not the keys, which are back), and the mark is open for the next start; until
//          then it counted as done and the copy was deleted: the variables and functions were gone
//   RD-03  three starts at most
//   RD-04  the keys not held (the storage full): they stay in the copy
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/undo-defs-221.cjs, on another tree: node tests/refactor/undo-defs-221.cjs <tree>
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
const DEFS = { variables: [{ name: 'kv', value: '2.5' }, { name: 'av', value: 'fq(3)' }], functions: [{ name: 'fq', expr: 'x^2 + 1' }] };
function setup(fails) {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], `
engineReady = true;
window.qa = { Bridge, store, putBackDefs, later: typeof putBackLater === 'function' ? putBackLater : null, undo: RESET_UNDO, step: RESET_STEP, timers: (f) => { setTimeout = f; } };`, {});
  q.timers((f) => { Promise.resolve().then(f); return 0; });
  q.have = { variables: new Map(), functions: new Map() };
  let n = 0;
  q.Bridge.send = async (cmd, p) => {
    if (cmd === 'user_defs') return { ok: true, variables: [...q.have.variables].map(([name, value]) => ({ name, value })), functions: [...q.have.functions].map(([name, expr]) => ({ name, expr })) };
    if (/^define_/.test(cmd)) {
      if (n++ < fails) return { ok: false, code: 'cancelled', error: 'The calculation was stopped' };
      if (cmd === 'define_var') q.have.variables.set(p.name, p.value); else q.have.functions.set(p.name, p.expr);
    }
    return { ok: true, saved: true, messages: [], items: [], variables: [], functions: [] };
  };
  return q;
}
const ru = (more) => Object.assign({ at: 5, keys: ['qalc.histno'], data: { 'qalc.histno': 3 }, defs: DEFS, parts: ['history', 'defs'] }, more);
test('RD-01 one not answered', async () => {
  const q = setup(1);
  assert.equal(await q.putBackDefs(ru()), true);
  assert.deepEqual([...q.have.variables.keys()].sort(), ['av', 'kv']); assert.deepEqual([...q.have.functions.keys()], ['fq']);
});
test('RD-02 none answered: the copy stays, with what is left', async () => {
  const q = setup(1e9);
  assert.equal(await q.putBackDefs(ru()), false);
  q.later(ru(), true);
  const left = q.store.get(q.undo, null);
  assert.deepEqual(JSON.parse(JSON.stringify(left.defs)), DEFS); assert.equal(left.keys.length, 0); assert.equal(left.tries, 1);
  assert.equal(q.store.get(q.step, null).open, true); assert.equal(q.store.get(q.step, null).at, left.at);
});
test('RD-03 three starts at most', () => {
  const q = setup(0); q.later(ru({ tries: 2 }), true); assert.equal(q.store.get(q.undo, null).tries, 3);
  q.later(ru({ tries: 3 }), true); assert.equal(q.store.get(q.undo, null), null); assert.equal(q.store.get(q.step, null), null);
});
test('RD-04 the keys not held', () => { const q = setup(0); q.later(ru(), false); assert.equal(q.store.get(q.undo, null).keys.length, 1); });
