// 2.2.1 stage 4, K7 (handoff/plan/refactor-prevention-221.md, appendix B.4): the readers of the page read the words of an expression
// with the one reading of the core (QalcCore.lex): the lines that follow a changed variable (editDependents), the references #n, ans.
// Each R case failed before the readers were moved (two readings: a name inside '' followed, 2budget not; #n after 5'3" hidden).
// Run from the QCalc repository root: node --test tests/refactor/k7-readers.cjs; on another tree (the code before a fix, with the test
// of now): node tests/refactor/k7-readers.cjs <tree> (tests/lib/tree.cjs, T4)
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
  toDisplay, toInternal, decSign, send: (o) => statsWith(o), statTextTo, statsAmbiguous, NUMFMTS, lineRefs, replaceRefs, referenceText, ansUses,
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

test('R1 2budget (2 × budget) follows the variable budget', async () => {
  const q = setup([row(1, 'budget:=3', '3'), row(2, '2budget', '6'), row(3, '7', '7')]);
  same(await q.editDependents(0, new Set(['budget'])), [1]);
});
test("R2 'budget' in single quotes is a text, as the engine reads it: len('budget') does not follow budget", async () => {
  const q = setup([row(1, 'budget:=3', '3'), row(2, "len('budget')", '6'), row(3, 'budget+1', '4')]);
  same(await q.editDependents(0, new Set(['budget'])), [2]);
});
test("R3 a reference after feet and inches (5'3\" + #1 + 2') is a reference", () => {
  const q = setup();
  same(q.lineRefs("5'3\" + #1 + 2'"), [1]);
  assert.equal(q.referenceText("5'3\" + #1"), "5'3\" + #1");
});
test('R4 controls: len("budget") does not follow budget, budget + 1 does; #1 inside "" is a text; ans and ans2', async () => {
  const q = setup([row(1, 'budget:=3', '3'), row(2, 'len("budget")', '6'), row(3, 'budget+1', '4')]);
  same(await q.editDependents(0, new Set(['budget'])), [2]);
  same(q.lineRefs('#1 + "#2" + #3'), [1, 3]);
  assert.equal(q.replaceRefs('#1 + "#1"', () => '(5)'), '(5) + "#1"');
  same(q.ansUses('ans + ans2 + "ans3"'), [1, 2]);
});
