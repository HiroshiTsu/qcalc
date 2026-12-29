// fix/undo-defs-221 (2.2.1, RS-1): Undo of "Reset everything…" and "Import data…" and the user's variables and functions.
//   RD-01  one definition not answered (the engine stopped or started again in the middle): made once more; all of them are back
//   RD-02  none answered: the copy stays, with what is left only (not the keys, which are back), and the mark is open for the next start; until
//          then it counted as done and the copy was deleted: the variables and functions were gone
//   RD-03  three starts at most
//   RD-04  the keys not held (the storage full): they stay in the copy, the others not (UD-c)
//   RD-05  (UD-a) after a data file, the engine not ready: the names of the file stay in the copy, and the next start deletes them, not others
//   RD-06  (UD-b) some back: only the others stay in the copy; at the next start a name made meanwhile stays as it is
//   RD-08  (fix/undo-words-221) the third start: said what is lost, with the values, and the names of the other parts; the copy goes at "OK" only
//   RD-09  the data not saved: "put back" is said only when all is; in the 10 languages
//   RD-07  (UD-c) the storage full: the keys that are back leave the copy first, which makes room for the others
// (expected values of RD-01 to RD-04 written for what putBackDefs and putBackLater give since UD-a to UD-c: what is left, not true or false)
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
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const DEFS = { variables: [{ name: 'kv', value: '2.5' }, { name: 'av', value: 'fq(3)' }], functions: [{ name: 'fq', sig: 'fq(x)', expr: 'x^2 + 1' }] };
function setup(fails, lang) {
  const q = pageVm(root, 'en-US', 'dot', lang || 'en', [], `
engineReady = true;
const said = []; let answer = 'ok'; messageSheet = (t) => { said.push(t); return Promise.resolve(answer); };
window.qa = { said, answer: (a) => { answer = a; }, undoAfterFailure, ready: (v) => { engineReady = v; }, putBackKeys, ls: localStorage, all: () => Object.fromEntries(Array.from({ length: localStorage.length }, (_, i) => [localStorage.key(i), localStorage.getItem(localStorage.key(i))])), Bridge, store, putBackDefs, later: typeof putBackLater === 'function' ? putBackLater : null, undo: RESET_UNDO, step: RESET_STEP, timers: (f) => { setTimeout = f; } };`, {});
  q.timers((f) => { Promise.resolve().then(f); return 0; });
  q.have = { variables: new Map(), functions: new Map() };
  let n = 0;
  q.Bridge.send = async (cmd, p) => {
    if (cmd === 'user_defs') return { ok: true, variables: [...q.have.variables].map(([name, value]) => ({ name, value })), functions: [...q.have.functions].map(([name, expr]) => ({ name, expr })) };
    if (cmd === 'delete_def') q.have[p.kind + 's'].delete(p.name);
    if (/^define_/.test(cmd)) {
      if (typeof fails === 'function' ? fails(p.name) : n++ < fails) return { ok: false, code: 'cancelled', error: 'The calculation was stopped' };
      if (cmd === 'define_var') q.have.variables.set(p.name, p.value); else q.have.functions.set(p.name, p.expr);
    }
    return { ok: true, saved: true, messages: [], items: [], variables: [], functions: [] };
  };
  return q;
}
const ru = (more) => Object.assign({ at: 5, keys: ['qalc.histno'], data: { 'qalc.histno': 3 }, defs: DEFS, parts: ['history', 'defs'] }, more);
test('RD-01 one not answered', async () => {
  const q = setup(1);
  assert.equal(await q.putBackDefs(ru()), null);
  assert.deepEqual([...q.have.variables.keys()].sort(), ['av', 'kv']); assert.deepEqual([...q.have.functions.keys()], ['fq']);
});
test('RD-02 none answered: the copy stays, with what is left', async () => {
  const q = setup(1e9);
  q.later(ru(), [], await q.putBackDefs(ru()));
  const left = q.store.get(q.undo, null);
  assert.deepEqual([left.defs.variables.map((v) => v.name), left.defs.functions.map((f) => f.name)].join(), 'kv,av,fq'); assert.equal(left.keys.length, 0); assert.equal(left.tries, 1);
  assert.equal(q.store.get(q.step, null).open, true); assert.equal(q.store.get(q.step, null).at, left.at);
});
const ALL = { defs: DEFS, put: null };
// (since fix/undo-words-221 the copy goes when the message was read, not at once)
test('RD-03 three starts at most', async () => {
  const q = setup(0); q.later(ru({ tries: 2 }), [], ALL); assert.equal(q.store.get(q.undo, null).tries, 3); assert.equal(q.said.length, 0);
  q.later(ru({ tries: 3 }), [], ALL); await new Promise((r) => setImmediate(r));
  assert.equal(q.store.get(q.undo, null), null); assert.equal(q.store.get(q.step, null), null);
});
test('RD-08 what is lost is said', async () => {
  const q = setup(0);
  q.answer(null);
  q.later(ru({ tries: 3, keys: ['qalc.histno', 'qalc.notes'], data: { 'qalc.notes': 'N' } }), ['qalc.notes'], ALL); await new Promise((r) => setImmediate(r));
  assert.equal(q.said.length, 1);
  for (const w of [/kv = 2\.5/, /av = fq\(3\)/, /fq\(x\) = x\^2 \+ 1/, /Calculation notes/, /Your definitions/]) assert.match(q.said[0], w);
  assert.equal(q.store.get(q.undo, null).tries, 3); assert.equal(q.store.get(q.step, null).open, true);
  q.answer('ok'); q.later(ru({ tries: 3, defs: null }), ['qalc.histno'], null); await new Promise((r) => setImmediate(r));
  assert.doesNotMatch(q.said[1], /kv|definitions/); assert.match(q.said[1], /History/); assert.equal(q.store.get(q.undo, null), null);
});
test('RD-09 the data not saved', async () => {
  for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'ko', 'pt-BR', 'zh-TW', 'id']) {
    const all = setup(0, lang); await all.undoAfterFailure(ru()); const some = setup(1e9, lang); await some.undoAfterFailure(ru());
    assert.equal(all.said.length, 1); assert.equal(some.said.length, 1); assert.notEqual(all.said[0], some.said[0], lang);
    if (lang !== 'en') assert.doesNotMatch(some.said[0], /could not be saved/, lang);
    assert.ok(some.store.get(some.undo, null)); assert.equal(all.store.get(all.undo, null), null);
    some.later(ru({ tries: 3 }), [], ALL); assert.match(some.said[1], /kv = 2[.]5/); if (lang !== 'en') assert.doesNotMatch(some.said[1], /put back/, lang);
  }
});
test('RD-04 the keys not held', () => {
  const q = setup(0); q.later(ru({ keys: ['qalc.histno', 'qalc.notes', 'qalc.x'], data: { 'qalc.histno': 3, 'qalc.notes': 'N' } }), ['qalc.notes', 'qalc.x'], null);
  const left = q.store.get(q.undo, null);
  assert.equal(left.keys.join(), 'qalc.notes,qalc.x'); assert.equal(JSON.stringify(left.data), '{"qalc.notes":"N"}'); assert.equal(left.defs, null); assert.equal(left.parts.join(), 'history,defs');
});
const names = (q) => [...q.have.variables].map((x) => x.join('=')).concat([...q.have.functions].map((x) => x.join('='))).sort().join();
test('RD-05 after a data file, the engine not ready', async () => {
  const q = setup(0), put = { variables: ['imp', 'kv'], functions: ['impf'] };
  q.have.variables.set('imp', '9').set('kv', '100'); q.have.functions.set('impf', 'x + 9');
  q.ready(false);
  const back = await q.putBackDefs(ru({ kind: 'import', put }));
  assert.ok(back); q.later(ru({ kind: 'import', put }), [], back);
  q.ready(true); q.have.variables.set('mine', '1');
  assert.equal(await q.putBackDefs(q.store.get(q.undo, null)), null);
  // (kv is a name of the file: deleted, then made again as it was before)
  assert.equal(names(q), 'av=fq(3),fq=x^2 + 1,kv=2.5,mine=1');
});
test('RD-06 some back', async () => {
  let fails = true;
  const q = setup((name) => fails && name === 'fq'), back = await q.putBackDefs(ru());
  assert.equal(names(q), 'av=fq(3),kv=2.5');
  assert.equal(back.defs.variables.length, 0); assert.equal(back.defs.functions.map((f) => f.name).join(), 'fq');
  q.later(ru(), [], back); q.have.variables.set('kv', '7'); q.have.variables.delete('av');
  fails = false;
  assert.equal(await q.putBackDefs(q.store.get(q.undo, null)), null);
  assert.equal(names(q), 'fq=x^2 + 1,kv=7');
  q.have.functions.set('fq', 'x');
  assert.equal(await q.putBackDefs(q.store.get(q.undo, null)), null);
  assert.equal(names(q), 'fq=x,kv=7');
});
test('RD-07 the storage full: room made by what is back', () => {
  const q = setup(0), big = (c) => c.repeat(1000), full = ru({ keys: ['qalc.a', 'qalc.b'], data: { 'qalc.a': big('a'), 'qalc.b': big('b') }, defs: null });
  q.store.persist(q.undo, full);
  const L = q.ls, set = L.setItem.bind(L), size = (k, v) => Object.entries(q.all()).reduce((n, [x, t]) => n + (x === k ? 0 : t.length), v.length), room = size('', '') + 1600; // (the copy and one of the two, not both)
  L.setItem = (k, v) => { if (size(k, String(v)) > room) throw new Error('full'); set(k, v); };
  assert.equal(q.putBackKeys(full).length, 0);
  assert.equal(q.store.get('qalc.b', ''), big('b'));
});
