// 2.2.1 stage 4, the rest of K7 (handoff/plan/refactor-prevention-221.md, appendix B.4): what is in a text in quotes is not read as an
// expression by the page either. engineForm (inf as ∞, a date, "% of", a factorial of a decimal, the order of the arguments of sum and
// integrate) rewrote it inside texts: len("inf") became len("∞"); inputNotes noted a "," or sin(30) inside a text; casKind said "= works
// it out in Giac" for an expression that toGiac does not send (a text in '', => that Giac would store). Each T case failed before.
// Run from the QCalc repository root: node --test tests/refactor/k4b-readers.cjs
// Page contracts only (a Node vm of the page, the harness of review7-stats-input.cjs): no engine, no browser, no user data.
// (S2 of plan/one-parser-221, 2026-12-23: what is sent is written from the tree, with every bracket and ×; the text is another, what it means is not)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(f, 'utf8');
const root = path.resolve('app/assets');
// (A15) the kept state the statistics open with, after it was written in the number format of now: openStatsTool stops there
const page0 = fs.readdirSync('page/app').filter(f => f.endsWith('.js')).sort().map(f => read('page/app/' + f)).join('').replace('const statsWith =', 'let statsWith =');
const page = page0.replace('const ex0 = STAT_EX()[0];', 'if (window.statsProbe) { window.statsProbe.result = saved; return; } const ex0 = STAT_EX()[0];');
assert.notEqual(page, page0, 'openStatsTool: const ex0 not found');
const core = Object.fromEntries(fs.readdirSync('core/src').filter(f => f.endsWith('.ts')).map(f => [f.split('.')[0], require(path.resolve('core/src', f))]));
const vmCode = read('tests/lib/page-vm.cjs')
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
  toDisplay, toInternal, decSign, send: (o) => statsWith(o), statTextTo, statsAmbiguous, NUMFMTS, lineRefs, replaceRefs, referenceText, ansUses, engineForm, inputNotes, casKind, S, digitSpaces, formatProblem, setComma: (v) => { commaMode = v; },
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

const ef = (q, e) => q.engineForm(e).expr;
test('T1 engineForm leaves the texts as they are: inf, a date, "% of", a factorial, the order of sum (controls outside the texts)', () => {
  const q = setup();
  for (const e of ['len("inf")', 'len("30% of 200")', 'len("0.5!")', '"sum(x, x, 1, 3)"', 'len("2026-12-31")+1']) assert.equal(ef(q, e), e, e);
  assert.equal(ef(q, 'inf + 1'), '∞+1');
  assert.equal(ef(q, '30% of 200'), '(30/(10^2))*200');
  assert.equal(ef(q, '0.5!'), '0.5!');
  assert.equal(ef(q, 'len("inf") + inf'), 'len("inf")+∞');
  assert.equal(ef(q, '2026-12-31'), '"2026-12-31"');
});
test('T2 inputNotes reads no "," of a text as a separator of values (control: 1,000 outside a text)', async () => {
  const q = setup();
  assert.equal((await q.inputNotes('"1,000"')).length, 0);
  assert.ok((await q.inputNotes('1,000')).length >= 1);
});
test('T3 inputNotes notes no sin(30) of a text with radians (control: sin(30) outside a text)', async () => {
  const q = setup(); q.S.angle = 'rad';
  const inText = await q.inputNotes('len("sin(30)")'), out = await q.inputNotes('sin(30)');
  assert.ok(out.some((n) => /radians|ラジアン/.test(String(n))), JSON.stringify(out.map(String)));
  assert.ok(!inText.some((n) => /radians|ラジアン/.test(String(n))), JSON.stringify(inText.map(String)));
});
test('T4 casKind: no Giac for what toGiac does not send (=> that Giac would store, a text in \'\'); controls', () => {
  const q = setup(); q.Bridge.giacPresent = () => true;
  assert.equal(q.casKind('laplace(t => 2, t, s)'), null);
  assert.equal(q.casKind("laplace('t', t, s)"), null);
  assert.equal(q.casKind('len("integrate(x, 0, 1)")'), null);
  assert.equal(q.casKind('laplace(t, t, s)'), 'only');
  assert.equal(q.casKind('integrate(x^2, x)'), 'fallback');
});

// (the readers that took any two quotes for a text: in 5' … 2' the feet are units, as the engine reads them, and what is between is read)
test("T5 digitSpaces: the space in 1 2 between feet (5'3\" + 1 2 + x') is noted; inside a text it is not", () => {
  const q = setup();
  assert.ok(q.digitSpaces("5'3\" + 1 2 + x'"), 'noted');
  assert.equal(q.digitSpaces('len("1 2") + 3'), null);
});
test("T6 formatProblem (decimal comma): 1.5 between feet (5' + 1.5 + 2') is noted; inside a text it is not", () => {
  const q = setup([], {}, 'comma');
  assert.ok(/","|「,」/.test(q.formatProblem("5' + 1.5 + 2'")), q.formatProblem("5' + 1.5 + 2'"));
  assert.equal(q.formatProblem('len("1.5") + 2'), '');
});
test("T7 a symbol for writing only (≈) between feet stops the calculation; inside a text it does not (the core's stopSymbol)", () => {
  const q = setup();
  assert.ok(/≈/.test(q.formatProblem("5' ≈ 2'")), q.formatProblem("5' ≈ 2'"));
  assert.equal(q.formatProblem('len("≈") + 1'), '');
});
