// 2.2.1 stage 5 (handoff/plan/refactor-prevention-221.md §6, A12, §6 of ChatGPT's plan of 12-21): the time of the paths of a long input,
// measured at 2,000, 4,000, 8,000 and 16,000 characters: the median and the slow side (the slowest of the runs) of each length, and how
// each doubling grows. A path is "square" when two doublings in a row take about 4 times as long (3.2 or more) and the longest takes 20
// ms or more: that, and only that, fails (a short jolt of a busy computer does not). The paths: the notice of the decimal sign
// (formatProblem, with a decimal comma), the end of a paste (pastedValues), ⌫ after a long name, the word of the suggestions
// (sugContext), and the readers of stage 4 (referenceText, lineRefs: QalcCore.lex) on a long expression.
// Usage: node tests/perf/input-paths.cjs [--runs N] [--json]   (from the repository root; a Node vm of the page, no engine)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(f, 'utf8');
const root = path.resolve('app/assets');
// (A15) the kept state the statistics open with, after it was written in the number format of now: openStatsTool stops there
const page0 = fs.readdirSync('page/app').filter(f => f.endsWith('.js')).sort().map(f => read('page/app/' + f)).join('').replace('const statsWith =', 'let statsWith =');
const page = page0.replace('const ex0 = STAT_EX()[0];', 'if (window.statsProbe) { window.statsProbe.result = saved; return; } const ex0 = STAT_EX()[0];');
assert.notEqual(page, page0, 'openStatsTool: const ex0 not found');
const core = Object.fromEntries(fs.readdirSync('core/src').filter(f => f.endsWith('.ts')).map(f => [f.split('.')[0], require(path.resolve('core/src', f))]));
const vmCode = read('tests/lib/page-vm.cjs')
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','qc-one.js','qc-steps.js','math3d.js','it.js','app.js']}")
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
  toDisplay, toInternal, decSign, send: (o) => statsWith(o), statTextTo, statsAmbiguous, NUMFMTS, lineRefs, referenceText, histStoreSet: (rows) => { history.length = 0; rows.forEach((r) => history.push(r)); },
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

const args = process.argv.slice(2), RUNS = args.indexOf('--runs') >= 0 ? Number(args[args.indexOf('--runs') + 1]) : 7;
const SIZES = [2000, 4000, 8000, 16000];
const once = (f) => { const t = process.hrtime.bigint(); f(); return Number(process.hrtime.bigint() - t) / 1e6; };
function measure(make, run) {
  return SIZES.map((n) => {
    const x = make(n); run(x); // (once before, not counted: the code compiled)
    const ts = Array.from({ length: RUNS }, () => once(() => run(x))).sort((p, q) => p - q);
    return { n, median: +ts[(RUNS - 1) >> 1].toFixed(3), slow: +ts[RUNS - 1].toFixed(3) };
  });
}
const c = setup([], {}, 'comma'), q = setup();
const PATHS = [
  ['decimal sign notice (formatProblem, decimal comma)', (n) => '1,'.repeat(n / 2) + '+1.2', (t) => c.formatProblem(t)],
  ['end of a paste (pastedValues)', (n) => '7' + ' '.repeat(n) + '2\n3', (t) => q.pastedValues(t)],
  ['⌫ after a long name', (n) => 'x'.repeat(n) + '1+(', (t) => { q.input(t); q.action('del'); }],
  ['word of the suggestions (sugContext)', (n) => 'a1'.repeat(n / 2) + '+', (t) => { q.input(t); q.sugContext(); }],
  ['texts and references (referenceText, lineRefs)', (n) => ('#1 + "a b" + 5\'3" + ').repeat(Math.ceil(n / 20)).slice(0, n), (t) => { q.referenceText(t); q.lineRefs(t); }],
  ['references, no quotes (referenceText, lineRefs)', (n) => '#1 + 2 * x + '.repeat(Math.ceil(n / 13)).slice(0, n), (t) => { q.referenceText(t); q.lineRefs(t); }]
];
const out = [];
for (const [name, make, run] of PATHS) {
  const rows = measure(make, run), r = rows.slice(1).map((x, i) => +(x.median / Math.max(rows[i].median, 0.01)).toFixed(2));
  const square = r.some((x, i) => i > 0 && x >= 3.2 && r[i - 1] >= 3.2) && rows[3].median >= 20;
  out.push({ path: name, rows, doubling: r, square });
}
if (args.includes('--json')) console.log(JSON.stringify(out, null, 1));
else {
  console.log('| path | 2,000 | 4,000 | 8,000 | 16,000 | each doubling | |');
  console.log('|---|---|---|---|---|---|---|');
  for (const o of out) console.log('| ' + o.path + ' | ' + o.rows.map((x) => x.median + ' (' + x.slow + ')').join(' | ') + ' | ' + o.doubling.join(', ') + ' | ' + (o.square ? 'SQUARE' : 'ok') + ' |');
  console.log('(ms: the median of ' + RUNS + ' runs, and the slowest in brackets)');
}
process.exit(out.some((o) => o.square) ? 1 : 0);
