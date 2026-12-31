// fix/failed-not-kept-221 (2.2.1, T6 of appendix D of handoff/plan/refactor-prevention-221.md): an answer that did not come is not kept.
//   FN-01  a name typed as a function while the engine is started again (the list of functions and the question about the name both fail):
//          when the engine answers again, foo(3) is noted as no function (until then foo was kept as one until a definition was made: foo(3)
//          was worked out as f × o × o × 3 without a word). ((2.3.1) the name is planck here, a constant: foo(3) is refused by the reader, S-10, and nothing is asked about it)
//   FN-02  what the engine did answer is kept: asked once, for a function and for a name that is none
//   FN-03  the guard: every value the page keeps after an await in a store of its own (store.set(key, value), store[key] = value) is in the list
//          KEPT below, with what happens to an answer that did not come. A new one stops here until its reason is written
//   FN-05  (PG-4) the derivative and the roots of a solid of revolution, the sizes of a tank with heads: asked again after no answer, kept after one
//   FN-06  (GR-1) where a function has real values (√(4 − x²) from −2.6 to 2.6): a run the engine did not answer about is cut all the same, not kept
//   FN-04  the guard finds one put in
//   FN-05  the guard: "done" is not set to true by itself after an await (x.done = true: the lines of the notes kept an answer that did not come,
//          FK-a). Other ways of keeping one in a part of an object are not seen here
// (the steps and the tables of the notes, PG-2 and PG-3, on the page with the app's engine: tests/ui/test-failed-kept221.js)
// The engine is a stand-in (tests/lib/page-vm.cjs).
// node --test tests/refactor/failed-not-kept-221.cjs, on another tree: node tests/refactor/failed-not-kept-221.cjs <tree>
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('../../core/tools/ts.mjs').default;
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const tree = treeOf(), root = tree.at('app/assets');
const files = tree.list('page/app', '.js').map((f) => [f, tree.read('page/app', f)]), page = files.map((f) => f[1]).join('');
const core = Object.fromEntries(tree.list('core/src', '.ts').map((f) => [f.split('.')[0], require(tree.at('core/src', f))]));
const vmCode = fs.readFileSync(path.join(__dirname, '..', 'lib', 'page-vm.cjs'), 'utf8')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
function setup() {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, inputNotes, revArc, revSolve, headSizes, realParts };', {});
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
  assert.equal(await q.noted('planck(3)'), false, 'nothing is known: nothing is said');
  q.up = true;
  assert.equal(await q.noted('planck(3)'), true, 'planck is not a function');
});
test('FN-02 what the engine answered is kept: asked once', async () => {
  const q = setup();
  for (let i = 0; i < 3; i++) { assert.equal(await q.noted('planck(3)'), true); assert.equal(await q.noted('arcsin(1)'), false); assert.equal(await q.noted('sin(1)'), false); }
  assert.equal(q.asks.filter((x) => x === 'planck()').length, 1);
  assert.equal(q.asks.filter((x) => x === 'arcsin()').length, 1);
  assert.equal(q.asks.filter((x) => x === 'catalog functions').length, 1);
});

test('FN-05 a solid of revolution and a tank with heads: no answer is not kept, an answer is', async () => {
  const q = setup();
  q.up = true;
  q.Bridge.send = async (cmd, p) => {
    q.asks.push(p.expr);
    if (q.up === 'slow') return { ok: true, timeout: true, result: '', messages: [] };
    if (!q.up) return { ok: false, code: 'cancelled', error: 'The calculation was stopped', messages: [] };
    return { ok: true, result: /solve/.test(p.expr) ? 'x = 1' : /diff/.test(p.expr) ? 'sqrt(1 + 4x^2)' : '2', messages: [] };
  };
  const ctx = { unit: '', base: '' };
  for (const none of [false, 'slow']) {
    const f = 'x^2 + ' + String(none), v = { r: none ? '3' : '4', a: '1' };
    q.up = none;
    assert.equal(await q.revArc(f), null); assert.equal((await q.revSolve(f)).length, 0); assert.ok(!(Object.values(await q.headSizes('k', v, ctx)).every(Number.isFinite)));
    q.up = true;
    const n0 = q.asks.length;
    let first = 0; // (what is asked for a length is checked at some points, too: how many questions that takes is not of this test)
    for (let i = 0; i < 2; i++) { if (i) first = q.asks.length - n0; assert.ok((await q.revArc(f)).L, 'the derivative, after ' + none); assert.equal((await q.revSolve(f)).length, 1); assert.deepEqual(Object.values(await q.headSizes('k', v, ctx)), [2, 2]); }
    assert.ok(first >= 4, 'asked once more: ' + first); assert.equal(q.asks.length - n0, first, 'then kept');
  }
});

test('FN-06 the parts of a range with real values: no answer about a run is not a pole, and is not kept', async () => {
  const q = setup();
  q.Bridge.send = async (cmd, p) => {
    q.asks.push(p.expr || cmd);
    if (cmd === 'plot') { const a = Number(p.min), b = Number(p.max), x = Array.from({ length: p.steps + 1 }, (_, i) => a + (b - a) * i / p.steps); return { ok: true, series: p.exprs.map(() => ({ x, y: x.map((t) => (Math.abs(t) <= 2 ? Math.sqrt(4 - t * t) : null)) })), messages: [] }; }
    return q.up ? { ok: true, result: '1.5', messages: [] } : { ok: false, code: 'cancelled', error: 'The calculation was stopped', messages: [] };
  };
  const ends = (r) => r.parts.map((p) => [p.a, p.b]);
  q.up = false;
  const first = await q.realParts(['√(4 − x²)'], '-2.6', '2.6', -2.6, 2.6);
  assert.equal(first.clipped, true, 'cut at the ends of the circle');
  assert.deepEqual(JSON.parse(JSON.stringify(ends(first))), [['−2', '2']]);
  q.up = true;
  for (let i = 0; i < 2; i++) assert.deepEqual(JSON.parse(JSON.stringify(ends(await q.realParts(['√(4 − x²)'], '-2.6', '2.6', -2.6, 2.6)))), [['−2', '2']]);
  assert.equal(q.asks.filter((x) => /^im\(/.test(x)).length, 4, 'two runs, asked twice, then kept');
});

// file and store → what is done with an answer that did not come
const KEPT = {
  '0090 callKind': 'kept only when the engine answered (known)',
  '0100 targets': 'kept only when the engine answered',
  '0380 nearNames.of': 'a name put back (Undo): the mark counts only beside the very value it was made for, so a name that was not put back has none',
  '0380 lineDefs.of': 'a name put back (Undo): written only when the engine has the value of before again (failed: false is returned above it)',
  '0100 sessionEntries': 'not an answer kept: the line waiting for its exact form',
  '0100 definedVars.bodies': 'no answer (r.ok is false): nothing is written, the list before stays, as the names of definedVars',
  '0100 definedVars.values': 'no answer (r.ok is false): nothing is written, the list before stays, as the names of definedVars',
  '0100 definedVars.as': 'no answer (r.ok is false): nothing is written, the list before stays, as the names of definedVars',
  '0100 definedVars.made': 'no answer (r.ok is false): nothing is written, the list before stays, as the names of definedVars',
  '0120 hpCache': 'only a value that agrees with the line shown',
  '0120 bigCache': 'a time limit or no answer returns before it (HV-7)',
  '0140 cache': 'only when every line was gone through (PG-2)',
  '0150 told': 'no answer: returned before it, and the names of an old line stay unsaid (asked again at the next start)',
  '0210 exactCache': 'no answer: not kept; too long: kept with its time limit, asked again with a longer one',
  '0220 realPartsCache': 'no samples: returned before it; a run the engine was not able to tell: not kept (GR-1)',
  '0240 revArcCache': 'no answer: not kept (PG-4)',
  '0240 revSolveCache': 'no answer: not kept (PG-4)',
  '0260 realRegionCache': 'undefined (no answer): returned before it',
  '0260 encCache': 'made of the grid drawn',
  '0270 nums': 'not a cache: the numbers of this run',
  '0290 Q3.range': 'not a cache: the ranges typed',
  '0290 series[jb.si].rim': 'not a cache: the rims of this drawing',
  '0290 series[b].rim': 'not a cache: the rims of this drawing',
  '0330 headCache': 'only when every size has a value (PG-4)',
  '0380 tempFuncs': 'not a cache: a function the user defined, after the engine took it',
  '0460 memo().lines': 'not a cache: the line typed',
  '0460 TB.calc': 'no answer: not kept; too long: kept the second time (PG-3)',
  '0480 unitDims': 'kept only when the engine gave the unit'
};
function keptAfterWait(parts) {
  const text = parts.map((f) => f[1]).join(''), src = ts.createSourceFile('app.js', text, ts.ScriptTarget.Latest, true), out = new Set();
  const fileOf = (p) => { let at = 0; for (const [name, t] of parts) { if (p < at + t.length) return name.slice(0, 4); at += t.length; } return ''; };
  const look = (fn) => {
    const own = new Set(), waits = [], sets = [];
    const walk = (m) => {
      if (ts.isFunctionLike(m)) return;
      if (ts.isVariableDeclaration(m) && ts.isIdentifier(m.name)) own.add(m.name.text);
      if (ts.isAwaitExpression(m)) waits.push(m.pos);
      if (ts.isCallExpression(m) && ts.isPropertyAccessExpression(m.expression) && m.expression.name.text === 'set' && m.arguments.length === 2) sets.push([m, m.expression.expression.getText()]);
      if (ts.isBinaryExpression(m) && m.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isElementAccessExpression(m.left) && !ts.isNumericLiteral(m.left.argumentExpression)) sets.push([m, m.left.expression.getText()]);
      ts.forEachChild(m, walk);
    };
    walk(fn.body);
    for (const [m, store] of sets) if (!own.has(store.split(/[.[]/)[0]) && waits.some((p) => p < m.end)) out.add(fileOf(m.getStart()) + ' ' + store);
  };
  const visit = (n) => { if (ts.isFunctionLike(n) && n.body && (n.modifiers || []).some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)) look(n); ts.forEachChild(n, visit); };
  visit(src);
  return [...out];
}
test('FN-03 every store written after a wait says what it does with an answer that did not come', () => {
  const now = keptAfterWait(files);
  assert.deepEqual(now.filter((x) => !KEPT[x]), [], 'write in KEPT what happens when the engine did not answer (stopped, timed out)');
  assert.deepEqual(Object.keys(KEPT).filter((x) => now.indexOf(x) < 0), [], 'no longer there: take it off the list');
});
test('FN-04 the guard finds a store put in', () => {
  const f = (body) => keptAfterWait([['0999-x.js', 'const c = new Map(), o = {};\nasync function f(k) {\n' + body + '\n}\n']]);
  assert.deepEqual(f('const r = await ask(k); c.set(k, r.ok ? 1 : null);'), ['0999 c']);
  assert.deepEqual(f('o[k] = await ask(k);'), ['0999 o']);
  assert.deepEqual(f('c.set(k, 1); await ask(k);'), []);
  assert.deepEqual(f('const own = {}; const r = await ask(k); own[k] = r;'), []);
});
function doneAfterWait(parts) {
  const text = parts.map((f) => f[1]).join(''), src = ts.createSourceFile('app.js', text, ts.ScriptTarget.Latest, true), out = [];
  const visit = (n) => {
    if (ts.isFunctionLike(n) && n.body && (n.modifiers || []).some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)) {
      const waits = [], sets = [];
      const walk = (m) => {
        if (ts.isFunctionLike(m)) return;
        if (ts.isAwaitExpression(m)) waits.push(m.pos);
        if (ts.isBinaryExpression(m) && m.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isPropertyAccessExpression(m.left) && m.left.name.text === 'done' && m.right.kind === ts.SyntaxKind.TrueKeyword) sets.push(m);
        ts.forEachChild(m, walk);
      };
      walk(n.body);
      for (const m of sets) if (waits.some((p) => p < m.pos)) out.push(text.slice(text.lastIndexOf('\n', m.getStart()) + 1, text.indexOf('\n', m.getStart())).trim());
    }
    ts.forEachChild(n, visit);
  };
  visit(src);
  return out;
}
test('FN-05 nothing is marked done after a wait without a look at the answer', () => {
  assert.deepEqual(doneAfterWait(files), []);
  const f = (body) => doneAfterWait([['0999-x.js', 'async function f(c) {\n' + body + '\n}\n']]).length;
  assert.equal(f('const r = await ask(); c.done = true;'), 1);
  assert.equal(f('const r = await ask(); c.done = r.ok;'), 0);
  assert.equal(f('c.done = true; await ask();'), 0);
});
