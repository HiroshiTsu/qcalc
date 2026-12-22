// fix/reading-calc-221 (2.2.1; C1 to C7 of handoff/integration/refactor-reading-cross-221.md, the owner's decisions of 12-22 15:1x): what the page
// sends to the engine for the forms that libqalculate reads as no textbook does.
//   RQ01  the calculation of the field (engineForm), each form
//   RQ02  every other request (a graph and its range, a definition, a tool, ans) through the bridge: the same; the names, the settings and texts in
//         quotes as they are
//   RQ03  what was read well, and a number of 200,000 digits: the same text as before, in time
//   RQ06  ln^-1(x) is refused, with what to type (C9)
//   RQ05  sin^2 30 is no longer stopped as "2 30"
//   RQ04  the textbook input: 7÷2π is 7/(2π), as in the field
// node --test tests/refactor/reading-calc-221.cjs, on another tree: node tests/refactor/reading-calc-221.cjs <tree>
// (S2 of plan/one-parser-221: these are the texts of the old way, READ.way 'old', kept until S5 takes it away; the tree's own: core/test/tree.test.ts, their values: tests/reading)
'use strict';
const vm = require('node:vm');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const T = treeOf();
const page = (way) => {
  const q = pageVm(path.join(T.root || path.join(__dirname, '../..'), 'app/assets'), 'en-US', 'dot', 'en', [], 'engineReady = true;\nif (Bridge.READ) Bridge.READ.way = ' + JSON.stringify(way || 'tree') + ';\nwindow.qa = { Bridge, engineForm, normalizeExpr, digitSpaces, formatProblem, native: (f) => { window.QalcNative = { send: f }; } };', {});
  q.got = [];
  q.native((t) => { const o = JSON.parse(t); q.got.push(o); Promise.resolve().then(() => q.Bridge.receiveText(JSON.stringify({ id: o.id, ok: true, messages: [], result: '1' }))); });
  return q;
};
const P = page('old'), sent = (t) => P.engineForm(P.normalizeExpr(t)).expr;
const FORMS = [['ln²(x)', 'ln(x)^(2)'], ['ln^2(x)', 'ln(x)^(2)'], ['arcsin²(0.5)', 'arcsin(0.5)^(2)'], ['√²(5)', '√(5)^(2)'], ['√5e-2', '√(5e-2)'], ['ln5e-2', 'ln(5e-2)'], ['log2 6e+2', 'log2(6e+2)'], ['2e3²', '(2e3)²'],
  ['ln sin x', 'ln(sin x)'], ['log₂ sin x', 'log(sin x, 2)'], ['log2 8(5)', 'log2(8(5))'], ['50%²', '(50%)²'], ['50%^2', '(50%)^2'], ['log₂²(8)', 'log(8, 2)^(2)'],
  ['sin^2 x', 'sin(x)^(2)'], ['cos^3x', 'cos(x)^(3)'], ['sin^(2)(1)', 'sin(1)^(2)'], ['sin^n(1)', 'sin(1)^(n)'], ['sin^2 30', 'sin(30)^(2)'], ['sin^-1 0.5', 'sin^-1(0.5)'], ['sin^-1(0.5)', 'sin^-1(0.5)'], ['2 gcd(12, 8)', '2 gcd(12, 8)'], ['2 gcd(0, 8)', '2 (8)'], ['2^+x', '2^x'], ['3²!', '(3²)!'], ['x 2%−2%', 'x (2%)−2%'], ['log₂ 1 000', 'log(1 000, 2)']];
test('RQ01 the field', () => { for (const [t, want] of FORMS) assert.equal(sent(t), want, t); });
test('RQ05 the space after the power of a function parts it from its argument; between other digits it is still said', () => {
  for (const t of ['sin^2 30', 'sin^-1 0.5', 'ln^2 1 000', '2 cos^2.5 3']) assert.equal(P.digitSpaces(t), null, t);
  for (const t of ['x^2 3', '1 2', 'sin^2 1 2', '2^2 30']) assert.ok(P.digitSpaces(t), t);
});
test('RQ06 ln^-1(x) is not worked out, typed, in a graph or in a tool: what to type instead', async () => {
  assert.match(P.formatProblem('2 ln^-1(5)'), /ln\^-1 .*1\/ln\(x\).*e\^x/); assert.match(P.formatProblem('arcsin⁻¹(0.5)'), /arcsin⁻¹ .*1\/arcsin\(x\)/);
  for (const t of ['sin^-1(0.5)', 'ln(x)^-1', '"ln^-1(x)"']) assert.equal(P.formatProblem(t), '', t);
  const q = page();
  for (const [cmd, p] of [['plot', { exprs: ['x', 'ln⁻¹(x)'], min: '1', max: '2' }], ['calc', { expr: '√^-1(4)', opts: {} }], ['define_var', { name: 'k', value: 'ln^-1(2)' }]]) { const r = await q.Bridge.send(cmd, p); assert.equal(r.ok, false); assert.match(r.error, /two ways/); }
  assert.equal(q.got.length, 0);
});
test('RQ02 the graphs, definitions and tools', async () => {
  const q = page();
  await q.Bridge.ask('plot', { exprs: ['ln²(x)', 'x²'], min: '√5e-2', max: '3', var: 'x', opts: { precision: 15 } });
  await q.Bridge.ask('calc', { expr: '"ln²(x)" + ln²(2)', opts: { angle: 'rad' } });
  await q.Bridge.send('set_ans', { expr: '2e3²', precision: 15 });
  await q.Bridge.send('define_var', { name: 'ln²(x)', value: '50%²' });
  assert.deepEqual([q.got[0].exprs, q.got[0].min, q.got[0].max, q.got[0].var, q.got[0].opts], [['ln(x)^2', 'x^2'], 'sqrt(5e-2)', '3', 'x', { precision: 15 }]);
  assert.equal(q.got[1].expr, '"ln²(x)"+(ln(2)^2)');
  assert.equal(q.got[2].expr, '(2e3)^2');
  assert.deepEqual([q.got[3].name, q.got[3].value], ['ln²(x)', '(50/100)^2']);
});
test('RQ03 what was read well, and 200,000 digits', () => {
  for (const t of ['sin²(x)', 'sin² x', 'ln 2x', '√2x', '5e-2 × 3', '2e3^2', 'ln(sin(x))', '50% × 2', '100 + 10%', '3^2!', 'x²y³', '"ln²(x)"']) assert.equal(sent(t), t, t);
  const d = '7'.repeat(200000), t0 = Date.now();
  assert.equal(sent(d), d); assert.equal(sent(d + ' × 3'), d + ' × 3'); assert.equal(sent('√' + d), '√' + d); assert.equal(sent('ln²(' + d + ')'), 'ln(' + d + ')^(2)');
  assert.ok(Date.now() - t0 < 3000, (Date.now() - t0) + ' ms');
});
test('RQ04 the textbook input', () => {
  const W = { window: {} };
  vm.createContext(W);
  W.window = W; W.console = console;
  for (const f of ['qalc-core.js', 'mltex.js']) vm.runInContext(T.read('app/assets', f), W);
  for (const [tex, want] of [['7\\div2\\pi', '7/(2π)'], ['7\\div2\\left(1+2\\right)', '7/(2(1+2))'], ['7\\div2\\times\\pi', '7/2*π'], ['7\\div2\\,\\pi', '7/2 π'], ['7\\div2!', '7/2!'], ['7\\div-2x+1', '7/(-2 x)+1'], ['7\\div2', '7/2'], ['7\\div x^2y\\div3z', '7/(x^(2)y)/(3 z)'], ['\\sqrt{7\\div2\\pi}', 'sqrt(7/(2π))'], ['6\\div2\\%', '6/2%']])
    assert.equal(W.window.QalcLatex.toExpr(tex).expr, want, tex);
});
