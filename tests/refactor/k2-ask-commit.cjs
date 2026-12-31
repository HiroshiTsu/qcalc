// Stage 1 of the refactoring (K2, handoff/plan/refactor-prevention-221.md §3, QCalc実装2, 12-21): the two ways to ask the engine to work
// out an expression.
//   Bridge.ask     changes nothing: preview true and store false, whatever is given (the tools, the preview, the graphs, a value worked
//                  out again, the statistics, the checks of Giac's answers)
//   Bridge.commit  may change something (a definition, ans): "=", a line of the history edited, the history given back to the engine,
//                  the screen of definitions; it is the one place (function engineCommit) that sends preview false or store true
//   isAutoSafe     (QalcCore.engine) whether an expression may be worked out on its own (not after "="): no definition, no :=, no call
//                  that changes something. refineRefs, the values of the notes and the history, the graphs and their boxes use it
// Each failed before stage 1 (refactor/guards-221 9b0d99be). The engine is a stand-in (the native side records what it is sent).
// Run from the QCalc repository root with Node 24: node --test tests/refactor/k2-ask-commit.cjs
// (S2 of plan/one-parser-221, 2026-12-23: what is sent is written from the tree, with every bracket and ×; the text is another, what it means is not)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('../../core/tools/ts.mjs').default;
const read = f => fs.readFileSync(f, 'utf8');
const root = path.resolve('app/assets');
const parts = fs.readdirSync('page/app').filter(f => f.endsWith('.js')).sort();
const page = parts.map(f => read('page/app/' + f)).join('');
const core = Object.fromEntries(fs.readdirSync('core/src').filter(f => f.endsWith('.ts'))
  .map(f => [f.split('.')[0], require(path.resolve('core/src', f))]));
const vmCode = read('tests/lib/page-vm.cjs')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", "const js = page;")
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const row = (n, expr, result = expr, props = {}) => ({n, expr, result, input: result, base: 10, angle: 'rad', msgs: [], t: 1797303600000 + n * 60000, ...props});
const hook = `
engineReady = true;
window.qa = { Bridge, native: window.QalcNative, casSame, casChecks, casBoolNum, refineRefs, expandHistRefs, engineOpts,
  get: () => history };`;
// the page with a native side that records the requests (and answers nothing, or what answer() says)
function setup(history, answer) {
  const q = pageVm(root, 'en-US', 'dot', 'en', history || [], hook, {});
  q.sent = [];
  q.native.send = (t) => {
    const m = JSON.parse(t);
    q.sent.push(m);
    const r = answer ? answer(m) : null;
    if (r) setTimeout(() => window_receive(q, Object.assign({ id: m.id, ok: true }, r)), 0);
  };
  return q;
}
const window_receive = (q, r) => q.Bridge.receiveText(JSON.stringify(r));

test('K2 Bridge.ask sends preview true and store false whatever it is given; Bridge.commit what it is given', async () => {
  const q = setup();
  assert.equal(typeof q.Bridge.ask, 'function');
  assert.equal(typeof q.Bridge.commit, 'function');
  q.Bridge.ask('calc', { expr: '1 + 1', opts: {}, preview: false, store: true });
  q.Bridge.ask('calc', { expr: '2 + 2', opts: {} });
  q.Bridge.commit('calc', { expr: 'a := 5', opts: {} }, false);
  q.Bridge.commit('calc', { expr: '3 + 3', opts: {}, store: false }, true);
  await new Promise((r) => setTimeout(r, 20));
  assert.deepEqual(q.sent.map((m) => [m.expr, m.preview, m.store]), [['1+1', true, false], ['2+2', true, false], ['a__v := 5', false, false], ['3+3', false, true]]);
});

test('K2 no request of the page may change something outside engineCommit (preview not true, store not false): the ratchet effects is 0', () => {
  const sf = ts.createSourceFile('app.js', page, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
  const out = [];
  const isGate = (n) => (ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n)) && !!n.name && n.name.text === 'engineCommit';
  (function walk(n, gate) {
    gate = gate || isGate(n);
    if (!gate && ts.isPropertyAssignment(n) && ts.isIdentifier(n.name)) {
      const k = n.name.text, v = n.initializer;
      if ((k === 'preview' && v.kind !== ts.SyntaxKind.TrueKeyword) || (k === 'store' && v.kind !== ts.SyntaxKind.FalseKeyword))
        out.push(sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1 + ': ' + n.getText(sf));
    }
    ts.forEachChild(n, (c) => walk(c, gate));
  })(sf, false);
  assert.deepEqual(out, []);
});

test('K2 the checks of Giac\'s answers ask with preview (casSame, the number of a value, casBoolNum)', async () => {
  const q = setup([], (m) => ({ result: 'true', approx: false, messages: [] }));
  await q.casSame('1', '1', q.engineOpts());
  await (await q.casChecks()).num('2', q.engineOpts()); // (in cas.js since NG-418)
  await q.casBoolNum('1 < 2', q.engineOpts());
  assert.ok(q.sent.length >= 3, String(q.sent.length));
  assert.deepEqual(q.sent.filter((m) => m.preview !== true || m.store), []);
});

test('K2 isAutoSafe: the opposite of changesSomething', () => {
  const I = core.engine.isAutoSafe;
  assert.equal(typeof I, 'function');
  for (const e of ['x^2', 'sqrt(2)', '(y) − (x^2)', 'a == b', '"save(1)"']) assert.equal(I(e), true, e);
  for (const e of ['a := 2', 'x + (b := 2)', '2save(1, "c")', 'save(1, "d")', 'export([1], "f")', 'k = 5']) assert.equal(I(e), false, e);
});

test('K2 refineRefs does not work again a line that is not safe to work out on its own (:= inside, 2save)', async () => {
  // (definitionLength saw neither: the line was worked out again, with preview since CW-4, but a line that is not safe is not worked out)
  for (const e of ['sqrt(2) + (b := 3) × 0', '2save(sqrt(2), "c")']) {
    const q = setup([row(1, e, '1.414213562', {approx: true, prec: 10})], (m) => ({ result: '1.41421356237309504880', input: '1.41421356237309504880', approx: true, messages: [] }));
    await q.refineRefs('#1+0', 2, 15, Date.now() + 60000, 0);
    assert.deepEqual(q.sent.filter((m) => m.cmd === 'calc').map((m) => m.expr), [], e);
  }
});
