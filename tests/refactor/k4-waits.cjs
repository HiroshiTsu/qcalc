// 2.2.1 stage 4, the waits (§5 of ChatGPT's plan of 12-21, appendix A of handoff/plan/refactor-prevention-221.md): the judgement of a sum
// of lines (the bar and "Put the sum into the field as a formula") is one, with its state and its reason: refused for units that cannot be
// added up, allowed with a reason when it took too long or the engine gave no sum (a timeout is not a mismatch of the units); and
// the formula, when the lines were edited while it was judged, is judged again for what they are now.
// Run from the QCalc repository root: node --test tests/refactor/k4-waits.cjs; on another tree (the code before a fix, with the test
// of now): node tests/refactor/k4-waits.cjs <tree> (tests/lib/tree.cjs, T4)
// Page contracts only (a Node vm of the page, the harness of review7-stats-input.cjs): no engine, no browser, no user data.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {treeOf} = require('../lib/tree.cjs');
const tree = treeOf(), read = f => fs.readFileSync(f, 'utf8');
const root = tree.at('app/assets');
// (A15) the kept state the statistics open with, after it was written in the number format of now: openStatsTool stops there
const page0 = tree.list('page/app', '.js').map(f => tree.read('page/app', f)).join('').replace('const statsWith =', 'let statsWith =');
const page = page0.replace('const ex0 = STAT_EX()[0];', 'if (window.statsProbe) { window.statsProbe.result = saved; return; } const ex0 = STAT_EX()[0];');
assert.notEqual(page, page0, 'openStatsTool: const ex0 not found');
const core = Object.fromEntries(tree.list('core/src', '.ts').map(f => [f.split('.')[0], require(tree.at('core/src', f))]));
const vmCode = read(path.join(__dirname, '..', 'lib', 'page-vm.cjs'))
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','math3d.js','it.js','app.js']}")
  .replace("const js = read('app.js');", 'const js = page;')
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;')
  .replace('setSelectionRange: none', 'setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const hook = `
engineReady = true; editBand.querySelector = () => document.createElement('span');
const data = {};
renderHistory = () => numberLines();
toast = (...args) => { data.toast = args; };
sheet = async () => data.choice;
exprChanged = () => QC.steps.note();
showPreview = () => {};
refreshSteps = () => {};
const realStats = statsWith;
statsWith = o => data.stats = o;
openForm = (id,o) => data.form = o;
openNotesTool = () => ({importLines: o => data.notes = o.lines});
copyText = s => data.copy = s;
userDefs = async () => null;
window.Event = class {};
exprEl.dispatchEvent = () => {};
window.qa = {
  data, exprEl, store, S, histStore, Bridge, RPN, action, insert, rpnEnter, pastedValues, pastedExpr, pasteChoice, pasteToHistory,
  copySelectedTable, updateSelected, selMore, answerNumber, editDependents, formatProblem, sugContext, statPlain, statVal, statOne, fmtDigits, decimalsOf,
  toDisplay, toInternal, decSign, send: (o) => statsWith(o), statTextTo, statsAmbiguous, NUMFMTS, selJudge, history: () => history, histSelDrop: (h) => histSel.delete(h),
  statOneDec: typeof statOneDec === 'function' ? statOneDec : undefined,
  get: () => history, select: () => histSel = new Set(history), choose: c => data.choice = c,
  pending: () => { sheet = () => new Promise(r => data.resolve = r); },
  input: (t,a=t.length,b=a) => { exprEl.value=t; exprEl.setSelectionRange(a,b); },
  probeStats: () => { window.statsProbe = data; panel = (id,title,fill) => fill({}); statsWith = realStats; }
};`;
function setup(history = [], extra = {}, format = 'dot') {
  const q = pageVm(root, 'ja-JP', format, 'ja', history, hook, extra);
  q.calls = [];
  q.Bridge.send = async (c, p) => {
    if (c === 'calc') { q.calls.push(p.expr); return {ok: false, error: 'probe'}; }
    return {ok: true};
  };
  return q;
}
const row = (n, expr, result = expr, props = {}) => ({n, expr, result, input: result, base: 10, angle: 'rad', msgs: [], t: 1797303600000 + n * 60000, ...props});
const tick = () => new Promise(r => setImmediate(r));
const same = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b);

// the engine of the sums: a reply for each sum asked (by its text), after a wait the test lets go
function engine(q, replies) {
  q.asked = []; q.later = [];
  q.Bridge.send = (c, p) => {
    if (c !== 'calc') return Promise.resolve({ ok: true });
    q.asked.push(p.expr);
    const r = replies(p.expr, q.asked.length);
    return r && r.wait ? new Promise((res) => q.later.push(() => res(r.reply))) : Promise.resolve(r);
  };
}
const lines = () => [row(1, '5', '5'), row(2, '7', '7')];
async function formula(q) { q.select(); q.choose('formula'); await q.selMore(); await tick(); return q.exprEl.value; }

test('W1 the judgement has a state and a reason: allowed', async () => {
  const q = setup(lines()); engine(q, () => ({ ok: true, result: '12' }));
  const j = await q.selJudge(q.get());
  assert.equal(j.state, 'allowed'); assert.equal(j.reason, '');
});
test('W2 the engine gives no sum (an error): allowed with the reason error and its text; the formula is put in (A10: = works it out)', async () => {
  const q = setup(lines()); engine(q, () => ({ ok: false, error: 'Incompatible matrices' }));
  const j = await q.selJudge(q.get());
  assert.equal(j.state, 'allowed'); assert.equal(j.reason, 'error'); assert.ok(j.text);
  assert.equal(await formula(q), '#1 + #2');
});
test('W3 it took too long: allowed, the reason timeout (not the units); the formula is put in', async () => {
  const q = setup(lines()); engine(q, () => ({ ok: true, timeout: true }));
  const j = await q.selJudge(q.get());
  assert.equal(j.state, 'allowed'); assert.equal(j.reason, 'timeout');
  assert.equal(await formula(q), '#1 + #2');
});
test('W4 units that do not match: refused with the reason units, nothing put in (A10, as before)', async () => {
  const q = setup([row(1, '5 km', '5 km', { units: 'm', prec: 12 }), row(2, '3 kg', '3 kg', { units: 'kg', prec: 12 })]);
  engine(q, () => ({ ok: true, result: '5 km + 3 kg' }));
  const j = await q.selJudge(q.get());
  assert.equal(j.state, 'refused'); assert.equal(j.reason, 'units');
  assert.equal(await formula(q), '');
});
test('W5 a line edited while the sum was judged: judged again for what it is now, then put in', async () => {
  const q = setup(lines());
  engine(q, (expr, n) => (n === 1 ? { wait: true, reply: { ok: true, result: '12' } } : { ok: true, result: '13' }));
  q.select(); q.choose('formula');
  const p = q.selMore();
  for (let i = 0; i < 20 && !q.later.length; i++) await tick();
  const h = q.get()[1]; h.expr = '8'; h.result = '8'; h.input = '8'; // (the line edited in place meanwhile)
  q.later.shift()();
  await p; await tick();
  assert.equal(q.asked.length, 2, 'asked again: ' + JSON.stringify(q.asked));
  assert.equal(q.exprEl.value, '#1 + #2');
});
test('W6 other lines chosen while the sum was judged: nothing put in (the menu was for the lines of then; A10)', async () => {
  const q = setup([row(1, '5', '5'), row(2, '7', '7'), row(3, '9', '9')]);
  engine(q, () => ({ wait: true, reply: { ok: true, result: '12' } }));
  q.select(); q.choose('formula');
  const p = q.selMore();
  for (let i = 0; i < 20 && !q.later.length; i++) await tick();
  q.histSelDrop(q.get()[2]);
  q.later.shift()();
  await p; await tick();
  assert.equal(q.exprEl.value, '');
});
