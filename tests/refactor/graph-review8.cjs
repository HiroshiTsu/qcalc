// The graphs, the whole review of 12-21 (handoff/reviews/qcalc-impl2-20261221-whole/review.md on review/qcalc-impl2-whole) and the
// owner's decision of 12-21 14:06 (WW-3 on the page's side, WW-4 and WW-5 in 2.2.1):
//   WW-3  a line of a graph that defines a name or changes something (zv := x^2, x + save(7, "zq"), a range save(2, "zr")) is not sent
//         to the engine: its plot and plot3d ran it (zv was 99.55…, zq 7). One check, in Bridge.send (0030), for every request of samples,
//         and the lines of the 2D and 3D boxes that are not drawn, with a note; y = x^2 and x = 2 are drawn as before
//   WW-4  the kept answers worked out from expressions are all emptied when a definition changes (one registry, QalcCore.engine.defCache): the surface of a solid
//         of revolution of ff(x) stayed that of the old ff (revArcCache), and so the roots (revSolveCache) and the enclosed regions (encCache)
//   WW-5  the settings that change the samples (QalcCore.settings.sampleKey: the angle unit, complex numbers, units) go with them: a graph
//         drawn with other settings is drawn again before its tools work on it (its zeros were worked out in degrees on a curve in
//         radians), and the kept answers of the solids of revolution are kept for their settings
//   CN-1  (the reviewer, 12-21 14:30) a cell of a table of the calculation notes with k := 5 or 2 + save(9, "k"), its column seen in the
//         statistics or drawn: k was defined (valueNumber asked with preview false). The same check (changesSomething) for valueNumber, and
//         valueNumber, answerNumber and tableAnswer ask with preview true (a value of a line read from a file may be any text)
// Each failed before its fix (780b83fe). The engine is a stand-in that records what it is asked; with the app's engine:
// tests/ui/test-review8graph.js.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/graph-review8.cjs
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
// (the harness of tests/refactor/refine-221.cjs: the stock fake DOM, the source parts instead of the generated bundle)
const vmCode = read('tests/lib/page-vm.cjs')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", "const js = page;")
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
// (what is looked up by name only where it is there: before a fix the test fails on what it checks, not on a name not found)
const plain = (v) => JSON.parse(JSON.stringify(v)); // (arrays of the page's realm compared as plain data)
// the stamp a graph's samples are kept with. ((2.2.1, stage 3, K4) the page's own (Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES)): the
// version of the definitions with the settings of WW-5 (I4-01); before stage 3 the settings only (QalcCore.settings.sampleKey))
const NEW_STAMP = page.includes('QalcCore.fresh.SAMPLES');
const stamp = (q) => (NEW_STAMP ? q.Bridge.fresh.freshKey(core.fresh.SAMPLES) : core.settings.sampleKey(q.engineOpts()));
const has = (name) => `(typeof ${name} !== 'undefined' ? ${name} : undefined)`;
const hook = `
engineReady = true;
window.qa = { Bridge, P, Q3, S, setItems, plotExprs, invalidateCatalogs, revSolve, revArc, engineOpts, valueNumber, answerNumber, tableAnswer,
  native: window.QalcNative, keptLines: ${has('keptLines')},
  caches: () => ({ exactCache, realPartsCache, realRegionCache, revArcCache, revSolveCache, encCache, headCache }) };`;
function setup() {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], hook, {});
  q.asks = [];
  q.Bridge.send = async (c, p) => {
    q.asks.push(Object.assign({cmd: c}, p));
    if (c === 'user_defs') return {ok: true, variables: [], functions: []};
    if (c === 'plot' || c === 'plot3d') return {ok: true, series: [], x: [], y: [], messages: []};
    return {ok: true, result: 'x = 0', input: 'x = 0', approx: false, messages: []};
  };
  return q;
}

// ---- WW-3
test('WW-3 the bridge does not send a plot or plot3d whose expression or range defines or changes something, and says which', async () => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], hook, {});
  const sent = [];
  q.native.send = (t) => { sent.push(JSON.parse(t)); };
  const refused = [
    ['plot', {exprs: ['zv := x^2'], min: '-1', max: '1', steps: 10, var: 'x'}, 'zv := x^2'],
    ['plot', {exprs: ['x^2', 'x + save(7, "zq")'], min: '-1', max: '1', steps: 10, var: 'x'}, 'save(7'],
    ['plot', {exprs: ['x^2'], min: 'save(2, "zr")', max: '5', steps: 10, var: 'x'}, 'save(2'],
    ['plot', {exprs: ['x^2'], min: '-1', max: 'b := 5', steps: 10, var: 'x'}, 'b := 5'],
    ['plot3d', {exprs: ['x + y + save(9, "zw")'], xmin: '-1', xmax: '1', ymin: '-1', ymax: '1', nx: 3, ny: 3}, 'save(9'],
    ['plot3d', {exprs: ['x y'], xmin: '-1', xmax: '1', ymin: 'c := 1', ymax: '2', nx: 3, ny: 3}, 'c := 1']
  ];
  for (const [cmd, p, what] of refused) {
    const r = await q.Bridge.send(cmd, p);
    assert.equal(r && r.ok, false, what);
    assert.equal(r.refused, true, what);
    assert.ok(String(r.error).includes(what), String(r.error));
  }
  assert.deepEqual(sent, []);
  // what changes nothing is sent as it is (the answer is not awaited: the stand-in of the native side does not answer)
  q.Bridge.send('plot', {exprs: ['x^2', 'sin(x)'], min: '-10', max: '10', steps: 10, var: 'x'});
  q.Bridge.send('plot3d', {exprs: ['(x^2 + y^2) − (1)'], xmin: '-1', xmax: '1', ymin: '-1', ymax: '1', nx: 3, ny: 3});
  await new Promise((r) => setTimeout(r, 50));
  assert.deepEqual(sent.map((m) => m.cmd), ['plot', 'plot3d']);
});

test('WW-3 the 2D box: a line that defines is not drawn and is noted; y = x^2 and x = 2 are drawn as before', () => {
  const q = setup();
  q.setItems('zv := x^2\ny = x^2\nx = 2\nx + save(7, "zq")\nsin(x)');
  assert.deepEqual(Array.from(q.P.exprs), ['x^2', 'sin(x)']);
  assert.deepEqual(plain(q.P.curves.map((c) => [c.kind, c.F])), [['implicit', '(x) − (2)']]);
  assert.deepEqual(Array.from(q.P.refused || []), ['zv := x^2', 'x + save(7, "zq")']);
  // (a parametric or polar line too)
  q.setItems('x = cos(t), y = save(1, "s")\nr = 1 + cos(θ)');
  assert.deepEqual(plain(q.P.curves.map((c) => c.kind)), ['polar']);
  assert.deepEqual(Array.from(q.P.refused), ['x = cos(t), y = save(1, "s")']);
  q.setItems('y = x^2');
  assert.deepEqual(Array.from(q.P.refused), []);
});

test('WW-3 the 3D box: a line that defines is not drawn and is noted', () => {
  const q = setup();
  assert.equal(typeof q.keptLines, 'function');
  const k = q.keptLines(q.plotExprs('zw := x + y\nsin(x) cos(y)\nx y + save(1, "s")', 4));
  assert.deepEqual(Array.from(k), ['sin(x) cos(y)']);
  assert.deepEqual(Array.from(k.refused), ['zw := x + y', 'x y + save(1, "s")']);
});

// ---- WW-4
test('WW-4 a definition changed: every kept answer worked out from expressions is emptied, those of the solids too', () => {
  const q = setup();
  const c = q.caches();
  for (const m of Object.values(c)) m.set('ff(x)', {kept: true});
  q.invalidateCatalogs();
  assert.deepEqual(Object.fromEntries(Object.entries(c).map(([k, m]) => [k, m.size])),
    {exactCache: 0, realPartsCache: 0, realRegionCache: 0, revArcCache: 0, revSolveCache: 0, encCache: 0, headCache: 0});
});

test('WW-4 the kept answers are made through one registry (Bridge.fresh.derivedCache since stage 3; QalcCore.engine.defCache before): none is a Map of its own that invalidateCatalogs may miss', () => {
  const own = [];
  for (const f of parts) {
    const s = read('page/app/' + f);
    for (const m of s.matchAll(/\b(\w*Cache)\s*=\s*new Map\(\)/g)) own.push(f + ': ' + m[1]);
  }
  assert.deepEqual(own, []);
});

// ---- WW-5
test('WW-5 the roots and the arc of a solid of revolution are kept for the settings they were worked out with (the angle unit)', async () => {
  const q = setup();
  q.S.angle = 'rad';
  await q.revSolve('sin(x)'); await q.revSolve('sin(x)');
  await q.revArc('sin(x)'); await q.revArc('sin(x)');
  const n = q.asks.length;
  assert.ok(n >= 2, String(n));
  q.S.angle = 'deg';
  await q.revSolve('sin(x)');
  await q.revArc('sin(x)');
  assert.equal(q.asks.length, 2 * n, 'asked again in degrees');
  assert.ok(q.asks.slice(n).every((a) => !a.opts || a.opts.angle === 'deg'));
});

test('WW-5 a 2D graph sampled with other settings is drawn again first (once while it is drawn), not for the digits', async () => {
  const q = setup();
  assert.equal(typeof q.P.fresh, 'function');
  let draws = 0, done;
  q.P.drawAgain = () => { draws++; return new Promise((r) => { done = r; }); };
  q.P.series = [{expr: 'sin(x)', x: [0], y: [0]}];
  q.S.angle = 'rad';
  q.P.sampleKey = stamp(q);
  assert.equal(q.P.fresh(), null);
  q.S.precision = 50;
  assert.equal(q.P.fresh(), null, 'the digits do not change the samples');
  q.S.angle = 'deg';
  const j = q.P.fresh();
  assert.ok(j && typeof j.then === 'function');
  assert.equal(q.P.fresh(), j, 'one drawing at a time');
  assert.equal(draws, 1);
  q.P.sampleKey = stamp(q);
  done();
  await j;
  assert.equal(q.P.fresh(), null);
  // (no graph drawn yet: nothing to draw again)
  q.P.sampleKey = undefined; q.S.angle = 'rad';
  assert.equal(q.P.fresh(), null);
});

test('WW-5 so is a 3D graph', async () => {
  const q = setup();
  assert.equal(typeof q.Q3.fresh, 'function');
  let draws = 0;
  q.Q3.drawAgain = () => { draws++; return Promise.resolve(); };
  q.Q3.data = {series: []};
  q.S.angle = 'rad';
  q.Q3.sampleKey = stamp(q);
  assert.equal(q.Q3.fresh(), null);
  q.S.angle = 'deg';
  await q.Q3.fresh();
  assert.equal(draws, 1);
});

// ---- CN-1
test('CN-1 a cell of the notes that defines (k := 5, 2 + save(9, "k")) is not a number of the column, and nothing is asked that runs it', async () => {
  const q = setup();
  for (const e of ['k := 5', '2 + save(9, "k")', 'f(x) := x', 'x + (a := 2)']) assert.equal(await q.valueNumber(e), null, e);
  assert.deepEqual(q.asks.filter((a) => a.preview !== true).map((a) => a.expr), []);
  assert.deepEqual(q.asks.map((a) => a.expr), []);
  // a cell that changes nothing is worked out, with a request that changes nothing either
  q.Bridge.send = async (c, p) => { q.asks.push(Object.assign({cmd: c}, p)); return {ok: true, result: '5', approx: false, messages: []}; };
  assert.equal((await q.valueNumber('2 + 3')).v, '5');
  assert.deepEqual(q.asks.map((a) => [a.expr, a.preview]), [['2 + 3', true]]);
});

test('CN-1 a fraction of a history line worked out as a decimal (answerNumber, tableAnswer): with preview, and not a value that defines', async () => {
  const q = setup();
  q.Bridge.send = async (c, p) => { q.asks.push(Object.assign({cmd: c}, p)); return {ok: true, result: '0.3333333333', approx: true, messages: []}; };
  const line = (input) => ({n: 1, expr: '1/3', result: '1/3', input, base: 10, angle: 'rad', msgs: []});
  await q.answerNumber(line('1/3'));
  await q.tableAnswer(line('1/3'));
  assert.deepEqual(q.asks.map((a) => [a.expr, a.preview]), [['(1/3)', true], ['(1/3)', true]]); // (the value as insertText gives it)
  q.asks.length = 0;
  // (a line read from a file: its value may be any text)
  await q.answerNumber(line('save(1, "k")'));
  await q.tableAnswer(line('save(1, "k")'));
  assert.deepEqual(q.asks.map((a) => a.expr), []);
});
