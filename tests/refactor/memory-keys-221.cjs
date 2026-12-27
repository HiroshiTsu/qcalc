// The memory keys (M+ M− MR MC, 0410), the reviewer's whole review of 12-21 (handoff/reviews/coordinator-20261221-whole/review.md on
// review/coordinator-221-whole): CW-1 the memory keeps the value the next calculation needs (the exact form, or an approximate decimal
// with its ±), not the answer shown; CW-2 the operations of the memory one after another, and MC drops an answer still on its way.
// Each failed before its fix. The engine is a stand-in (the answers of the app's engine, written in); with the app's engine:
// tests/ui/test-memkeys221.js.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/memory-keys-221.cjs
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
proGate = () => true;
const data = {};
toast = (...args) => { data.toast = args; };
window.qa = { data, Bridge, memOp, exprEl, shown: () => ($('#mem-val') || {}).textContent, memory: () => memory,
  field: (t) => { exprEl.value = t; exprEl.setSelectionRange(t.length, t.length); } };`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
// the stand-in engine: answers by expression (CW-1), or sums worked out with a delay by request (CW-2)
function setup(answer) {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], hook, {});
  q.asks = [];
  q.Bridge.send = async (c, p) => { if (c !== 'calc') return {ok: true}; q.asks.push(p); return answer(p.expr, p); };
  return q;
}
const sum = (delays) => {
  let k = 0;
  return async (expr) => {
    const m = /^\((.*)\) ([+−]) \((.*)\)$/.exec(expr), wait = delays[k++] || 0; // ((2.3.0, NG-570) the value typed is worked out by itself first, then the sum)
    if (wait) await sleep(wait);
    const v = !m ? expr : String(Number(m[1]) + (m[2] === '+' ? 1 : -1) * Number(m[3]));
    return {ok: true, result: v, input: v, approx: false, messages: []};
  };
};

test('CW-1 M+ keeps the exact value of 2^0.3 (2^(3/10), as #n), not the 15 digits shown: MR^10 is 8', async () => {
  const q = setup(() => ({ok: true, result: '1.23114441334492', approx: true, input: '2^(3/10)', messages: []}));
  q.field('2^0.3');
  await q.memOp('M+');
  assert.equal(q.asks[0].input, true);
  assert.equal(q.memory(), '2^(3/10)');
  q.field('');
  await q.memOp('MR');
  assert.match(q.exprEl.value, /2\^\(3\/10\)/);
});

test('CW-1 an approximate value without an exact form is kept with its ± (as #n of an approximate line), shown ≈', async () => {
  const q = setup(() => ({ok: true, result: '0.7834305107', approx: true, input: '0.7834305107', messages: []}));
  q.field('integrate(x^x, 0, 1)');
  await q.memOp('M+');
  assert.equal(q.memory(), '0.7834305107±5E-11');
  assert.equal(q.shown(), 'M ≈ 0.7834305107');
  // (M+ again: the memory goes with its ±, and the answer's digits that are right are kept, with their ±)
  q.Bridge.send = async (c, p) => { q.asks.push(p); if (p.expr === '1') return {ok: true, result: '1', input: '1', approx: false, messages: []}; return {ok: true, result: '1.7834305107±5E-11', input: '1.7834305107±5E-11', approx: false, messages: []}; };
  q.field('1');
  await q.memOp('M+');
  assert.match(q.asks.at(-1).expr, /0\.7834305107±5E-11/);
  assert.match(q.memory(), /^1\.78343051\d*±5E-\d+$/);
});

test('CW-1 controls: 1/3 stays 1/3, an exact decimal as it is, an answer without its exact form as shown (± when approximate)', async () => {
  for (const [r, want] of [[{result: '0.3333333333', approx: true, input: '1/3'}, '1/3'], [{result: '5', approx: false, input: '5'}, '5'],
    [{result: '5', approx: false}, '5'], [{result: '1.5', approx: true}, '1.5±5E-2'], [{result: '−2.25', approx: false, input: '−9/4'}, '−9/4']]) {
    const q = setup(() => Object.assign({ok: true, messages: []}, r));
    q.field('x');
    await q.memOp('M+');
    assert.equal(q.memory(), want, JSON.stringify(r));
  }
});

test('CW-2 two M+ in a row while the engine is busy add both (1 + 2 = 3), one after the other', async () => {
  const q = setup(sum([60, 0]));
  q.field('1');
  const a = q.memOp('M+');
  q.field('2');
  const b = q.memOp('M+');
  await Promise.all([a, b]);
  assert.equal(q.memory(), '3');
  assert.deepEqual(q.asks.map((a) => a.expr), ['1', '2', '(1) + (2)']); // (NG-570: each value by itself first; the first is the memory)
});

test('CW-2 MC while an M+ is on its way: the memory stays clear; an M+ after MC starts from it', async () => {
  const q = setup(sum([60, 0]));
  q.field('5');
  const a = q.memOp('M+');
  q.memOp('MC');
  await a;
  assert.equal(q.memory(), '');
  q.field('7');
  await q.memOp('M+');
  assert.equal(q.memory(), '7');
});

test('CW-2 MR after an M+ still on its way puts in the memory as that M+ leaves it', async () => {
  const q = setup(sum([60]));
  q.field('4');
  const a = q.memOp('M+');
  q.field('');
  const b = q.memOp('MR');
  await Promise.all([a, b]);
  assert.equal(q.exprEl.value, '4');
  assert.equal(q.data.toast, undefined);
});

test('control: a value of 200,000 digits is kept whole, every digit (as before)', async () => {
  const d = '7'.repeat(200000);
  const q = setup(() => ({ok: true, result: d, approx: false, input: d, messages: []}));
  q.field(d);
  await q.memOp('M+');
  assert.equal(q.memory(), d);
});

test('CW-1 (12-21 13:03) M+ asks as a preview, which changes nothing: save(7, "zz") in the field is not run (as before CW-1)', async () => {
  const q = setup(() => ({ok: true, result: '', deferred: true, messages: []}));
  q.field('save(7, "zz")');
  await q.memOp('M+');
  assert.equal(q.asks[0].preview, true);
  assert.equal(q.asks[0].input, true);
  assert.equal(q.memory(), '');
});
