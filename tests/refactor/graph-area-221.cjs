// fix/graph-area-221 (2.2.1, GR-14 and GR-9 of handoff/reviews/qcalc-impl2-all.md): "Area and length" of the 2D graph.
//   GA-01  sin(x) drawn 0 … 3, the area 0 … 2π: cut where it changes its sign (π), found over a … b. Until then the changes were looked for
//          in the drawn range only, and the area was |∫| over both halves: 0
//   GA-02  a change of sign after the first 12 of the drawn range (sin(10x) on −10 … 10, the area 5 … 6): cut
//   GA-03  (a control) a … b inside the drawn range: cut at the crossing points of the graph, nothing asked again
//   GA-04  no samples of a … b (the engine did not answer): the integral of the absolute value, never |∫| of a function whose sign is not known
//   GA-05  Fractions "As a fraction" and base 16: the ends of the range are asked as decimals in base 10 (1/2 and 0x0.8 were not read: no cut)
//   GA-06  engineOpts.value: base 10, plain numbers and decimals for what the page reads, whatever the calculator shows; what is given with it stays
//   GA-07  the roots of a solid of revolution (revSolve): read with "As a fraction" and in base 16 too
// The engine is a stand-in (tests/lib/page-vm.cjs). With the app's engine: tests/ui/test-grapharea221.js.
// node --test tests/refactor/graph-area-221.cjs, on another tree: node tests/refactor/graph-area-221.cjs <tree>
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
const num = (t) => Function('return ' + String(t).replace(/−/g, '-').replace(/(\d)π/g, '$1*π').replace(/π/g, 'Math.PI').replace(/E/g, 'e'))();
const FN = { 'sin(x)': Math.sin, 'sin(10x)': (x) => Math.sin(10 * x), 'x − 1': (x) => x - 1 };
const samples = (e, a, b, n = 600) => { const x = [], y = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; x.push(t); y.push(FN[e](t)); } return { x, y }; };
async function area(expr, drawn, a, b, o = {}) {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, P, S, el, engineOpts, findCrossings, computeAreaOnly };', {});
  Object.assign(q.S, { angle: 'rad' }, o.S || {});
  const asks = [];
  q.Bridge.send = async (cmd, p) => {
    asks.push(Object.assign({ cmd }, p));
    if (cmd === 'plot') {
      // (2.3.0: samples beside the ends and of pieces are asked for too, with x put in or ends worked out by the engine: not here)
      if (o.noPlot || p.exprs.some((e) => !FN[e]) || /[×()]/.test(p.min + p.max)) return { ok: false, error: 'stopped' };
      return { ok: true, series: p.exprs.map((e) => samples(e, num(p.min), num(p.max), p.steps)), messages: [] };
    }
    const list = /sum\(/.test(p.expr) ? null : /^\[(.*), (.*)\]$/.exec(p.expr);
    if (list) { // (the two ends, in the form asked for)
      const form = (v) => (p.opts.base === 16 ? '0x' + v.toString(16) : p.opts.fraction === 'fraction' && v % 1 ? v * 2 + '/2' : String(v));
      return { ok: true, result: '[' + list.slice(1).map((t) => form(num(t))).join('  ') + ']', messages: [] };
    }
    const sec = /^secantsolve\(.*, (\S+), (\S+)\)$/.exec(p.expr);
    if (sec) { const f = FN[expr]; let lo = num(sec[1]), hi = num(sec[2]); if (f(lo) === 0) hi = lo; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((f(m) < 0) === (f(lo) < 0)) lo = m; else hi = m; } return { ok: true, result: String(lo), messages: [] }; }
    return { ok: false, error: 'not here', messages: [] };
  };
  const E = () => q.el('div'), sel = (v) => ({ value: v });
  q.P.series = [Object.assign({ expr, color: '#000' }, samples(expr, drawn[0], drawn[1]))];
  q.P.dataX = drawn; q.P.view = { x0: drawn[0], x1: drawn[1], y0: -1.1, y1: 1.1 };
  q.P.areaUI = { f1: sel('0'), f2: sel('axis'), a: sel(a), b: sel(b), out: E(), len: E(), ins: E(), cross: E(), go: E(), lenBtn: E(), mode: 'area', areaOpen: true, box: E(), rev: null };
  q.P.areaCross = await q.findCrossings(q.P.series[0], null);
  const n0 = asks.length;
  await q.computeAreaOnly(false);
  const mine = asks.slice(n0), last = mine.filter((a) => /^(abs\(integrate|integrate\(abs)/.test(a.expr || '')).pop();
  return { q, mine, expr: last.expr, cuts: Array.from(last.expr.matchAll(/integrate\([^,]*, ([^,]+), ([^)]+)\)/g)).map((m) => [num(m[1]), num(m[2])]) };
}
const near = (got, want) => assert.ok(got.length === want.length && got.every((p, i) => Math.abs(p[0] - want[i][0]) < 1e-6 && Math.abs(p[1] - want[i][1]) < 1e-6), JSON.stringify(got) + ' for ' + JSON.stringify(want));
test('GA-01 beyond the drawn range', async () => { near((await area('sin(x)', [0, 3], '0', '2π')).cuts, [[0, Math.PI], [Math.PI, 2 * Math.PI]]); });
test('GA-02 after the first 12 changes', async () => {
  const cut = Array.from({ length: 5 }, (_, k) => (k + 16) * Math.PI / 10).filter((v) => v > 5 && v < 6);
  const at = [5].concat(cut, [6]);
  near((await area('sin(10x)', [-10, 10], '5', '6')).cuts, at.slice(1).map((v, i) => [at[i], v]));
});
test('GA-03 inside the drawn range', async () => {
  const r = await area('sin(x)', [-10, 10], '1', '5');
  near(r.cuts, [[1, Math.PI], [Math.PI, 5]]);
  assert.equal(r.mine.filter((a) => a.cmd === 'plot').length, 6); // (that of the real values, and since 2.3.0, NG-251, those which look for a pole or a jump: none for the crossings)
});
test('GA-04 the engine did not answer', async () => { const r = await area('sin(x)', [0, 3], '0', '2π', { noPlot: true }); assert.match(r.expr, /^integrate\(abs\(sin\(x\)\), 0, 2π\)$/); });
test('GA-05 fractions, base 16', async () => { for (const S of [{ fraction: 'fraction' }, { base: 16 }]) near((await area('x − 1', [-3, 3], '0.5', '2.5', { S })).cuts, [[0.5, 1], [1, 2.5]]); });
test('GA-06 engineOpts.value', () => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nwindow.qa = { S, engineOpts };', {});
  Object.assign(q.S, { base: 16, fraction: 'fraction', notation: 'sci', max_decimals: 2 });
  const v = q.engineOpts.value({ approx: 'approx' }), e = q.engineOpts.value({ precision: 9 });
  assert.deepEqual([v.base, v.fraction, v.notation, v.max_decimals], [10, 'decimal', 'auto', -1]);
  assert.deepEqual([e.base, e.fraction, e.notation, e.precision], [10, 'auto', 'auto', 9]);
  assert.equal(q.engineOpts.value({ approx: 'exact', fraction: 'fraction' }).fraction, 'fraction');
  q.S.fraction = 'decimal'; assert.equal(q.engineOpts.value({}).fraction, 'decimal');
  assert.equal(q.engineOpts().base, 16);
});
test('GA-07 the roots for a solid of revolution', async () => {
  for (const S of [{ fraction: 'fraction' }, { fraction: 'combined' }, { base: 16 }]) {
    const q = pageVm(root, 'en-US', 'dot', 'en', [], '\nengineReady = true;\nwindow.qa = { Bridge, S, revSolve };', {});
    Object.assign(q.S, S);
    // (as the engine answers x² = 1/4 in each form)
    q.Bridge.send = async (cmd, p) => ({ ok: true, messages: [], result: p.opts.base === 16 ? '[0x0.8  −0x0.8]' : /^(fraction|combined)$/.test(p.opts.fraction) ? '[1/2  −1/2]' : '[1/2  −1/2] = [0.5  −0.5]' });
    assert.deepEqual(Array.from(await q.revSolve('x^2 − 1/4'), (r) => r.v), [0.5, -0.5], JSON.stringify(S));
  }
});
