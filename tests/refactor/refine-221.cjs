// #n of a line worked out again for more digits (refineRefs, bigExact in 0120), the reviewer's whole review of 12-21, CW-4
// (handoff/reviews/coordinator-20261221-whole/review.md on review/coordinator-221-whole), and the owner's answer of 12-21 12:16:
//   - a line that defines something (a := …, f(x) := …, name = …, save(…)) is not worked out again: it ran the definition again (a := 5,
//     then #1 + 0 of the line a := sqrt(2): a was √2 again, with nothing said)
//   - a line is worked out again only with a request that changes nothing (preview: true)
//   - a line not worked out here (read from a history file: no digits it was worked out with) is not worked out again: its digits shown
//     with their ± (the expressions of a file are not worked out on their own, D-077)
// Each failed before its fix. The engine is a stand-in that records what it is asked; with the app's engine: tests/ui/test-refine221.js.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/refine-221.cjs
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(f, 'utf8');
const root = path.resolve('app/assets');
const page = fs.readdirSync('page/app').filter(f => f.endsWith('.js')).sort().map(f => read('page/app/' + f)).join('');
const core = Object.fromEntries(fs.readdirSync('core/src').filter(f => f.endsWith('.ts'))
  .map(f => [f.split('.')[0], require(path.resolve('core/src', f))]));
// (the harness of tests/refactor/history-review-220.cjs: the stock fake DOM, the source parts instead of the generated bundle)
const vmCode = read('tests/lib/page-vm.cjs')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", "const js = page;")
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;')
  .replace('setSelectionRange: none', 'setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const hook = `
engineReady = true;
const data = {};
sheet = async () => data.choice;
toast = Object.assign((...args) => { data.toast = args; }, { undo: toast.undo }); // (its undo calls toast: the button is args[2])
window.qa = { data, Bridge, refineRefs, expandHistRefs, readHistoryFile, historyCsv, get: () => history, choose: c => data.choice = c };`;
const row = (n, expr, result = expr, props = {}) => ({n, expr, result, input: result, base: 10, angle: 'rad', msgs: [], t: 1797303600000 + n * 60000, ...props});
// the stand-in engine: what it is asked, and an answer with more digits for sqrt(2) and the integral
function setup(history) {
  const q = pageVm(root, 'en-US', 'dot', 'en', history, hook, {});
  q.asks = [];
  q.Bridge.send = async (c, p) => {
    if (c !== 'calc') return {ok: true};
    q.asks.push(p);
    if (/sqrt\(2\)/.test(p.expr)) return {ok: true, result: '1.41421356237309504880', input: '1.41421356237309504880', approx: true, messages: []};
    if (/^2\^1000$/.test(p.expr.replace(/\s/g, ''))) return {ok: true, result: (2n ** 1000n).toString(), input: (2n ** 1000n).toString(), approx: false, messages: []};
    return {ok: true, result: '0.783430510909', input: '0.783430510909', approx: true, messages: []};
  };
  return q;
}
const deadline = () => Date.now() + 60000;

test('CW-4 a line that defines a variable (a := sqrt(2), approximate) is not worked out again for #n: the definition is not run again', async () => {
  const q = setup([row(1, 'a := sqrt(2)', '1.414213562', {approx: true, prec: 10})]);
  await q.refineRefs('#1+0', 2, 15, deadline(), 0);
  assert.deepEqual(q.asks.map(p => p.expr), []);
  assert.match(q.expandHistRefs('#1+0', 2, 15).expr, /1\.414213562±5E-10/);
});

test('CW-4 nor one that defines with save(…), name = … or a function', async () => {
  for (const e of ['1 + save(sqrt(2), "s9")', 'b = sqrt(2)', 'f(x) := x + sqrt(2)']) {
    const q = setup([row(1, e, '1.414213562', {approx: true, prec: 10})]);
    await q.refineRefs('#1+0', 2, 15, deadline(), 0);
    assert.deepEqual(q.asks.map(p => p.expr), [], e);
  }
});

test('CW-4 a long line that defines (b := 2^1000, kept without its exact form) is not worked out again either (bigExact)', async () => {
  const q = setup([row(1, 'b := 2^1000', (2n ** 1000n).toString(), {input: undefined, big: true, prec: 15})]);
  await q.refineRefs('#1+0', 2, 15, deadline(), 0);
  assert.deepEqual(q.asks.map(p => p.expr), []);
});

test('CW-4 a line worked out here is worked out again with a request that changes nothing (preview), and its digits are used', async () => {
  const q = setup([row(1, 'sqrt(2)', '1.414213562', {approx: true, prec: 10})]);
  await q.refineRefs('#1+0', 2, 15, deadline(), 0);
  assert.equal(q.asks.length, 1);
  assert.equal(q.asks[0].preview, true);
  assert.match(q.expandHistRefs('#1+0', 2, 15).expr, /1\.4142135623730950488/);
  // (and a long line, 2^1000 kept without its exact form: worked out again so too, kept exact)
  const b = setup([row(1, '2^1000', (2n ** 1000n).toString(), {input: undefined, big: true, prec: 15})]);
  await b.refineRefs('#1+0', 2, 15, deadline(), 0);
  assert.equal(b.asks.length, 1);
  assert.equal(b.asks[0].preview, true);
});

test('CW-4 a line read from a history file is not worked out again: its digits shown with their ± (the integral of the file is not worked out)', async () => {
  const file = setup([row(1, 'integrate(x^x, 0, 1)', '0.78343051', {approx: true, input: '0.78343051'})]).historyCsv();
  for (const [what, csv] of [['with its value', file], ['without', '"Expression","Result","#"\n"integrate(x^x, 0, 1)","≈ 0.78343051","1"\n']]) {
    const q = setup([]);
    q.choose('add');
    await q.readHistoryFile(csv);
    const n = q.get()[0].n;
    q.asks.length = 0;
    await q.refineRefs('#' + n + '+0', n + 1, 15, deadline(), 0);
    assert.deepEqual(q.asks.map(p => p.expr), [], what);
    assert.match(q.expandHistRefs('#' + n + '+0', n + 1, 15).expr, /0\.78343051±5E-9/, what);
  }
});
