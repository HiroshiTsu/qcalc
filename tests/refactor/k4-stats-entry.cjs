// 2.2.1 stage 4a (handoff/plan/refactor-prevention-221.md, §2.2 of ChatGPT's plan of 12-21): the one way into the statistics. statsWith
// takes the values in the engine's form and writes them, once, as cells of the table in the number format of now; the lines selected, a
// paste and the table of values send the values so. Each value sent reads back from its cell as the same decimal, in both formats.
// (K5) a table written again in another number format, and the question about an old table, compare the decimals read, not Numbers.
// Run from the QCalc repository root: node --test tests/refactor/k4-stats-entry.cjs; on another tree (the code before a fix, with the test
// of now): node tests/refactor/k4-stats-entry.cjs <tree> (tests/lib/tree.cjs, T4)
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
  toDisplay, toInternal, decSign, send: (o) => statsWith(o), statTextTo, statsAmbiguous, NUMFMTS,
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

const SENT = ['-5', '−2.5', '0.5', '1.5E8', '1.50E+8', '9007199254740993', '9007199254740992', '1' + '0'.repeat(30) + '.25', '-0.000001', '7'];
for (const nf of ['dot', 'comma']) {
  test('E1 ' + nf + ': each value sent to statsWith in the engine\'s form reads back from its cell as the same decimal', () => {
    const q = setup([], {}, nf);
    q.probeStats(); q.send({ cols: 1, rows: SENT.map((v) => [v]), mode: 'data' });
    const got = q.data.result.rows.map((r) => q.statPlain(r[0]));
    SENT.forEach((v, i) => assert.ok(got[i] !== null && core.numbers.decEq(got[i], v.replace('−', '-')), nf + ' ' + v + ' read back as ' + got[i]));
  });
  test('E2 ' + nf + ': two columns sent stay pairs, in the order sent', () => {
    const q = setup([], {}, nf);
    q.probeStats(); q.send({ cols: 2, rows: [['1.5', '-2'], ['3', '4.25']], mode: 'data' });
    same(q.data.result.rows.map((r) => r.map((c) => q.statPlain(c))), [['1.5', '-2'], ['3', '4.25']]);
  });
}
test('E3 comma: the table of values sends its x and the text it copies in the engine\'s form; written again they are what it showed', () => {
  const q = setup([], {}, 'comma');
  for (const c of ['1,5', '−2,25', '3', '1,5 × 10^8', '0,000001']) assert.equal(q.toDisplay(q.toInternal(c)), c);
  for (const x of ['-5', '0.5', '2.25', '1e-7', '10']) assert.equal(q.toDisplay(x), q.decSign(x));
});
test('E4 the lines selected go to the statistics in the engine\'s form, a decimal comma or not', async () => {
  for (const nf of ['dot', 'comma']) {
    const q = setup([row(1, '1.234'), row(2, '-2.5')], {}, nf);
    q.select(); q.choose('stats'); await q.selMore();
    same(q.data.stats.rows, [['1.234'], ['-2.5']]);
  }
});

// ---- K5: decimals, not JavaScript numbers
const DOTF = { dec: '.', group: ',' }, COMMAF = { dec: ',', group: '.' };
test('E5 a cell written again in another number format is the same decimal, every digit (both ways)', () => {
  const q = setup([], {}, 'dot');
  for (const [s, from, to, want] of [['9.007.199.254.740.993', COMMAF, DOTF, '9007199254740993'], ['9,007,199,254,740,993', DOTF, COMMAF, '9007199254740993'],
    ['1.234,500000000000000001', COMMAF, DOTF, '1234.500000000000000001'], ['−0,5', COMMAF, DOTF, '-0.5'], ['1,5e3', COMMAF, DOTF, '1500'], ['abc', COMMAF, DOTF, null]]) {
    const w = q.statTextTo(s, from, to), p = q.statPlain(w, to);
    if (want === null) assert.equal(w, s); else assert.ok(p && core.numbers.decEq(p, want), s + ' → ' + w + ' read as ' + p);
  }
});
test('E6 the question about an old table: the readings are decimals, and those of the other formats apart', () => {
  const q = setup([], {}, 'dot');
  const a = q.statsAmbiguous({ rows: [['1,234']], cols: 1 });
  assert.equal(a.cell, '1,234'); assert.equal(a.as, '1234');
  assert.ok(a.other.length >= 1 && a.other.every(([, v]) => core.numbers.decEq(v, '1.234')), JSON.stringify(a.other));
  assert.equal(q.statsAmbiguous({ rows: [['1234'], ['1.5']], cols: 1 }), null);
});

// ---- K1 (§2.1, the first rule of ChatGPT's plan): the statistics take a line's value, not the answer shown. A fake engine gives the
// decimal of an exact form with the digits asked for (precision), as the engine does; the same line kept with the precision 12 and 4.
const DEC = { '1/7': '0.142857142857142857142857142857', 'sqrt(2)': '1.41421356237309504880168872421', '1649': '1649' };
function fakeEngine(q) {
  q.asked = [];
  q.Bridge.send = async (c, p) => {
    if (c !== 'calc') return { ok: true };
    q.asked.push(p);
    const d = DEC[String(p.expr).replace(/^\((.*)\)$/, '$1')], n = (p.opts && p.opts.precision) || 12;
    if (!d) return { ok: false, error: 'probe' };
    const [i, f = ''] = d.split('.');
    return { ok: true, result: f ? i + '.' + f.slice(0, Math.max(0, n - i.length)) : i };
  };
}
const kept = (n, expr, input, shown, prec, props = {}) => row(n, expr, shown, Object.assign({ input, prec, approx: false }, props));
for (const [what, rows] of [
  ['1/7 and √2 kept with the precision 12 and 4', [[kept(1, '1/7', '1/7', '1/7 ≈ 0.142857142857', 12), kept(2, 'sqrt(2)', 'sqrt(2)', '√2 ≈ 1.41421356237', 12)],
    [kept(1, '1/7', '1/7', '0.1429', 4), kept(2, 'sqrt(2)', 'sqrt(2)', '1.414', 4)]]]]) {
  test('K1-1 ' + what + ': the statistics get the same values', async () => {
    const got = [];
    for (const [hist, nf, prec] of [[rows[0], 'dot', 12], [rows[1], 'comma', 4]]) {
      const q = setup(hist, {}, nf); q.S.precision = prec; fakeEngine(q);
      q.select(); q.choose('stats'); await q.selMore();
      got.push(q.data.stats && q.data.stats.rows);
    }
    same(got[0], JSON.parse(JSON.stringify(got[1])));
    assert.equal(got[0].length, 2);
    // (more digits than either answer shown: 0.142857142857 and 0.1429)
    assert.ok(/^0\.14285714285714285/.test(got[0][0][0]) && /^1\.4142135623730950/.test(got[0][1][0]), JSON.stringify(got[0]));
  });
}
test('K1-2 a line shown rounded (1600) whose value is 1649: the statistics get 1649', async () => {
  const q = setup([kept(1, 'x', '1649', '1600', 12, { shownRound: true }), kept(2, '2', '2', '2', 12)]); fakeEngine(q);
  q.select(); q.choose('stats'); await q.selMore();
  same(q.data.stats.rows, [['1649'], ['2']]);
});
test('K1-3 a decimal line needs no engine; a shortened line and a line of a tool are left out (not 0, not their text)', async () => {
  const q = setup([kept(1, '2.5', '2.5', '2.5', 12), kept(2, 'big', '9…9', '9…9', 12, { cut: true }), kept(3, 'IP', '', '192.168.0.1', 12, { tool: 'it' }), kept(4, '-3', '−3', '−3', 12)]); fakeEngine(q);
  q.select(); q.choose('stats'); await q.selMore();
  same(q.data.stats.rows, [['2.5'], ['-3']]);
  assert.equal(q.asked.length, 0);
});
