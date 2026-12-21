// ChatGPT's review of 2.2.0 of 12-21 (the field, the history, the table and the statistics, handoff/reviews/chatgpt-20261221-input-stats/ on
// review/chatgpt-220-input-stats): the items of QCalc実装 (A7, A8, A9, A10, A11 of the statistics, A12, A14, A15, A16), from its tests
// (review-220.cjs) with the decisions of the owner of 12-21 (A7 ((2)), A10 one judgement, A16 the texts typed, A9 the edits of the field) and
// controls. The items of QCalc実装2 (A1-A6, A13, A11 of the CSV) are not here. Each item failed on 2fffed86 (release/2.2.0) before its fix.
// Run from the QCalc repository root: node --test tests/refactor/review7-stats-input.cjs
// Page contracts only (a Node vm of the page, tests/lib/page-vm.cjs with the parts of page/app): no engine, no browser, no user data.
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
  .replace("require('./page-scripts.cjs')", "{vmScripts:()=>['engine-bridge.js','qc-num.js','math3d.js','it.js','app.js']}")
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
exprChanged = () => noteField();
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
  copySelectedTable, updateSelected, selMore, answerNumber, editDependents, formatProblem, sugContext, statPlain, statVal, statOne,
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

// ---- A15: a table kept in another number format, then values sent from the history or a paste
for (const [nf, old, prev] of [['comma', '.,', '4.500'], ['dot', ',.', '4,500']]) for (const from of ['history', 'paste']) {
  test('A15 ' + from + ' -> statistics after the number format became ' + nf + ': the new rows and the table of before both kept', async () => {
    const q = setup([row(1, '1.234'), row(2, '2.345')], {'qalc.stats': {fmt: old, rows: [[prev]], cols: 1}}, nf);
    q.probeStats(); q.select(); q.choose('stats');
    if (from === 'history') await q.selMore(); else await q.pasteChoice(q.pastedValues(nf === 'comma' ? '1,234\n2,345' : '1.234\n2.345'));
    const s = q.data.result;
    same(s.rows.map(r => q.statPlain(r[0])), ['1.234', '2.345']);
    assert.equal(q.statPlain(s.prev.rows[0][0]), '4.500');
  });
}
test('A15 control: a table kept in the format of now is not written again', async () => {
  const q = setup([row(1, '1.5'), row(2, '2.5')], {'qalc.stats': {fmt: '.,', rows: [['4.5']], cols: 1}}, 'dot');
  q.probeStats(); q.select(); q.choose('stats'); await q.selMore();
  const s = q.data.result;
  same(s.rows.map(r => r[0]), ['1.5', '2.5']); same(s.prev.rows, [['4.5']]);
});

// ---- A16: the expressions of the statistics from the texts of the cells (the part of run() of 0470 that makes them, in a vm of its own)
function oneColumn(q, rows) {
  const src = read('page/app/0470-statistics-2.js');
  const start = src.indexOf('      const list = (vs) =>'), end = src.indexOf('          drawChart(xs, s, dx);', start);
  assert.ok(start >= 0 && end > start, '0470: the part of run() not found');
  const fake = `const D={rows,cols:1},msg={},outs={},moreOut={},more={},chartBox={},modelRow={},captured=[];
  let seen;const fmtDigits=(k,v)=>String(v),digitsMark=()=>0,decimalsOf=()=>0,digitsRule=()=>({chosen:true}),tr=(id,en)=>en,trf=tr,statNum=String;
  const row=(box,name,label,text,expr)=>{captured.push([label,expr,String(text)]);return {querySelector:()=>({classList:{add(){}}})}};
  const row2=(box,name,label,a,b)=>{captured.push([a[0],a[2],String(a[1])],[b[0],b[2],String(b[1])])};`;
  return vm.compileFunction(fake + src.slice(start, end) + 'return captured;}};return run();', ['rows', 'statVal', 'statPlain', 'statOne', 'QalcCore'])(rows, q.statVal, q.statPlain, q.statOne, {numbers: core.numbers});
}
test('A16 two values JavaScript cannot tell apart: the sum, the quartiles and the list keep both, in the order typed', async () => {
  const a = '9007199254740993', b = '9007199254740992', q = setup([row(1, a), row(2, b)]);
  q.select(); q.choose('stats'); await q.selMore(); same(q.data.stats.rows, [[a], [b]]);
  const r = oneColumn(q, q.data.stats.rows), at = l => r.find(x => x[0] === l);
  assert.equal(at('Σx')[1], 'total([' + a + ', ' + b + '])');
  assert.equal(at('Q1')[1], 'median([' + b + '])'); assert.equal(at('Q3')[1], 'median([' + a + '])');
  // (each cell with its own text: 0.10 is not the 0.1 of the cell before, found again by its number)
  const t = oneColumn(q, [['0.1'], ['0.10'], ['1e-3'], ['3']]), tt = l => t.find(x => x[0] === l);
  assert.equal(tt('Σx')[1], 'total([0.1, 0.10, 1e-3, 3])'); assert.equal(tt('Q1')[1], 'median([1e-3, 0.1])');
  assert.ok(t.every(x => !/^≈/.test(x[2])), JSON.stringify(t));
});
test('A16 those values worked out on the screen are said to be near (≈), the count is not', () => {
  const r = oneColumn(setup(), [['9007199254740993'], ['9007199254740992']]), at = l => r.find(x => x[0] === l);
  for (const l of ['x̄', 'Σx', 'min', 'max']) assert.match(at(l)[2], /^≈ /, l);
  assert.equal(at('n')[2], '2');
});
test('A16 controls: ordinary values keep their order and halves, and no ≈', () => {
  const r = oneColumn(setup(), [['2.5'], ['1.25'], ['-3'], ['4']]), at = l => r.find(x => x[0] === l);
  assert.equal(at('Σx')[1], 'total([2.5, 1.25, −3, 4])');
  assert.equal(at('Q1')[1], 'median([−3, 1.25])'); assert.equal(at('Q3')[1], 'median([2.5, 4])');
  assert.ok(r.every(x => !/^≈/.test(x[2])), JSON.stringify(r));
});

// ---- A7: "Copy as a table" and the table pasted back as lines of the history
test('A7 (2) and (3) copied as a table and pasted as lines keep their sign; (300) of an accounting table stays −300', async () => {
  const a = setup([row(1, '(2)', '2'), row(2, '(3)', '3')]); a.select(); a.choose('both'); await a.copySelectedTable();
  assert.match(a.data.copy, /^\(\(2\)\)\t2\r?\n\(\(3\)\)\t3/);
  const b = setup(); await b.pasteToHistory(b.pastedValues(a.data.copy));
  same(b.calls.map(x => x.replace(/[()]/g, '')), ['2', '3']);
  assert.equal(b.pastedExpr('(300)'), '−300'); assert.equal(b.pastedExpr('(1,200)'), '−1200');
});
test('A7 controls: other expressions are copied as before', async () => {
  const a = setup([row(1, '(2+3)', '5'), row(2, '-(2)', '-2'), row(3, '2(3)', '6'), row(4, '1/2', '1/2')]); a.select(); a.choose('both'); await a.copySelectedTable();
  same(a.data.copy.split(/\r?\n/).filter(Boolean).map(l => l.split('\t')[0]), ['(2+3)', '−(2)', '2(3)', '1 ÷ 2']);
});

// ---- A8: full-width numbers with a comma pasted while the decimal sign is a point
test('A8 full-width 3,0 and 1,50 are decimals as the same half-width ones; １，２３４ is still a group', () => {
  const a = setup();
  same(a.pastedValues('３，０\n１，５０').vals, [['3.0'], ['1.50']]);
  same(a.pastedValues('3,0\n1,50').vals, [['3.0'], ['1.50']]);
  same(a.pastedValues('１，２３４\n２，３４５').vals, [['1234'], ['2345']]);
});

// ---- A9: RPN ENTER while the engine works, and the field typed meanwhile
const enterWaiting = async (q, during) => {
  q.input('1+2'); let done;
  q.Bridge.send = async c => (c === 'calc' ? await new Promise(r => { done = r; }) : {ok: true});
  const job = q.rpnEnter(); await tick();
  during();
  done({ok: true, result: '3', input: '3', messages: []}); await job;
};
test('A9 typed while ENTER waits: 789 stays in the field, 3 goes onto the stack', async () => {
  const q = setup();
  await enterWaiting(q, () => { q.input('1+2', 0, 3); q.insert('789'); });
  assert.equal(q.RPN.stack.at(-1).v, '3'); assert.equal(q.exprEl.value, '789'); assert.equal(q.exprEl.selectionStart, 3);
});
test('A9 1+2, then 789, then 1+2 typed again while ENTER waits: the 1+2 typed stays (an edit, though the same text)', async () => {
  const q = setup();
  await enterWaiting(q, () => { q.input('1+2', 0, 3); q.insert('789'); q.input('789', 0, 3); q.insert('1+2'); });
  assert.equal(q.RPN.stack.at(-1).v, '3'); assert.equal(q.exprEl.value, '1+2');
});
test('A9 control: nothing typed meanwhile: the field is emptied as before', async () => {
  const q = setup();
  await enterWaiting(q, () => {});
  assert.equal(q.RPN.stack.at(-1).v, '3'); assert.equal(q.exprEl.value, '');
});

// ---- A10: the bar and "the sum as a formula" judge the same lines once
test('A10 a sum the bar refuses for its units is not put into the field as a formula: the same reason', async () => {
  for (const pair of [['30°', '5'], ['5 km', '3 kg']]) {
    const q = setup(pair.map((s, i) => row(i + 1, s, s, {prec: 15, units: s.includes(' ') ? {base: 'mock'} : undefined})));
    q.select(); q.choose('formula'); q.input('');
    q.Bridge.send = async (c, p) => { if (c === 'calc') q.calls.push(p.expr); return {ok: true, result: pair.join(' + ')}; };
    await q.updateSelected(); await q.selMore();
    assert.equal(q.exprEl.value, '', pair.join()); assert.match(q.data.toast[0], /単位/);
    assert.equal(q.calls.length, 1, 'one request for the bar and the formula: ' + q.calls.join(' | '));
  }
});
test('A10 the menu opened before the bar has its answer: the formula waits for that judgement', async () => {
  const q = setup([row(1, '30°', '30°', {prec: 15}), row(2, '5', '5', {prec: 15})]); q.select(); q.choose('formula'); q.input(''); let finish;
  q.Bridge.send = (c, p) => { q.calls.push(p.expr); return new Promise(r => { finish = r; }); };
  const bar = q.updateSelected(), menu = q.selMore(); await tick();
  finish({ok: true, result: '30° + 5'}); await Promise.all([bar, menu]);
  assert.equal(q.exprEl.value, ''); assert.match(q.data.toast[0], /単位/); assert.equal(q.calls.length, 1);
});
test('A10 a line changed after the judgement: its old judgement is not used', async () => {
  const q = setup([row(1, '3 h', '3 h', {prec: 15, units: {base: 's'}}), row(2, '20 min', '20 min', {prec: 15})]); q.select(); q.choose('formula'); q.input('');
  q.Bridge.send = async (c, p) => { q.calls.push(p.expr); return /kg/.test(p.expr) ? {ok: true, result: p.expr} : {ok: true, result: '3 h + 20 min', units: {base: 's'}}; };
  await q.updateSelected();
  Object.assign(q.get()[1], {expr: '3 kg', result: '3 kg', input: '3 kg', units: {base: 'kg'}});
  await q.selMore();
  // (the requests of the sum: the bar's, then the formula's for the line changed; the bar's average not counted)
  assert.equal(q.exprEl.value, ''); assert.match(q.data.toast[0], /単位/); assert.equal(q.calls.filter(e => !/\) \/ \d+$/.test(e)).length, 2, q.calls.join(' | '));
});
test('A10 a line gone while the menu was open: no formula of the old lines', async () => {
  const q = setup([row(1, '2', '2', {prec: 15}), row(2, '3', '3', {prec: 15})]); q.select(); q.input(''); q.pending();
  q.Bridge.send = async (c, p) => { q.calls.push(p.expr); return {ok: true, result: '5'}; };
  const m = q.selMore(); await tick();
  q.histStore.set(q.get().slice(0, 1)); q.data.resolve('formula'); await m;
  assert.equal(q.exprEl.value, '');
});
test('A10 controls: times that the engine adds up, a sum with a symbol, and an engine that does not answer are put in as before', async () => {
  for (const [a, b, units, answer] of [['3 h', '20 min', {base: 's'}, {ok: true, result: '3 h + 20 min', units: {base: 's'}}], ['3x', '1', null, {ok: true, result: '3x + 1'}], ['2', '3', null, {ok: false, error: 'probe'}]]) {
    const q = setup([row(1, a, a, {prec: 15, units}), row(2, b, b, {prec: 15})]); q.select(); q.choose('formula'); q.input('');
    q.Bridge.send = async () => answer; await q.updateSelected(); await q.selMore();
    assert.equal(q.exprEl.value, '#1 + #2', a + ' ' + b);
  }
  const q = setup(Array.from({length: 300}, (_, i) => row(i + 1, String(i + 1))));
  q.select(); q.choose('formula'); q.input('2*+3', 2); await q.selMore();
  assert.equal(q.exprEl.value, '2*(' + q.get().map(h => '#' + h.n).join(' + ') + ')+3');
});

// ---- A11 (the statistics): numbers with an exponent, and numbers of another base
test('A11 answers with a positive exponent or × 10 raised are numbers for the statistics and graphs', async () => {
  const q = setup();
  for (const [a, b] of [['1.50E+8', '1.50E+8'], ['1.0 × 10⁵', '1.0E+5'], ['1E−20', '1E-20'], ['2.5E8', '2.5E+8'], ['1.5 × 10^−3', '1.5E-3']]) {
    const v = await q.answerNumber(row(1, 'x', a)); assert.equal(v && v.v, b, a);
  }
  assert.equal(await q.answerNumber(row(1, 'x', '1.5 × 100 m')), null);
});
test('A11 0x10, 0b101 and 0o77 are not the number 0 with a unit', async () => {
  const q = setup();
  for (const h of [row(1, '16', '0x10'), row(2, 'x', '0b101'), row(3, 'x', '0o77'), row(4, 'x', '-0x1F')]) assert.equal(await q.answerNumber(h), null, h.result);
  same(await q.answerNumber(row(5, 'x', '0.5 m')), {v: '0.5', unit: 'm'});
});

// ---- A12: long inputs (the time grows with the length, not with its square) and their controls
const ms = (f) => { f(); const t = process.hrtime.bigint(); f(); return Number(process.hrtime.bigint() - t) / 1e6; };
const grows = (name, make, run) => {
  const a = ms(() => run(make(2000))), b = ms(() => run(make(16000)));
  // (8 times the length: about 8 times the time when linear, 64 when it is the square; 25 leaves room for a busy computer)
  assert.ok(b < 40 || b / Math.max(a, 0.5) < 25, name + ': ' + a.toFixed(2) + ' ms for 2,000, ' + b.toFixed(2) + ' ms for 16,000');
};
test('A12 the four slow paths of long inputs grow linearly', () => {
  const c = setup([], {}, 'comma'), q = setup();
  grows('formatProblem', n => '1,'.repeat(n) + '+1.2', t => c.formatProblem(t));
  grows('pastedValues', n => '7' + ' '.repeat(n) + '2\n3', t => q.pastedValues(t));
  grows('⌫', n => 'x'.repeat(n) + '1+(', t => { q.input(t); q.action('del'); });
  grows('sugContext', n => 'a1'.repeat(n / 2) + '+', t => { q.input(t); q.sugContext(); });
});
test('A12 controls: the decimal sign, the trailing spaces, ⌫ after a name and the word of the suggestions', () => {
  const c = setup([], {}, 'comma'), q = setup();
  assert.match(c.formatProblem('1,'.repeat(100) + '+1.2'), /1,2/); assert.equal(c.formatProblem('max(1,5;2)'), '');
  same(c.pastedValues('7\n2\t  ').vals, [['7'], ['2']]);
  for (const [t, at, want] of [['2sin()', 5, '2'], ['1+func2()', 8, '1+'], ['123()', 4, '123)'], ['1+√()', 4, '1+'], ['a1b2+', 5, 'a1b2'], ['x_1(, )', 4, ''], ['1+comb(, 123)', 7, '1+comb, 123)']]) {
    q.input(t, at); q.action('del'); assert.equal(q.exprEl.value, want, t);
  }
  for (const [s, w] of [['123sin', 'sin'], ['α23_1', 'α23_1'], ['abc1+', ''], ['１２sin', 'sin'], ['a1b2', 'a1b2'], ['123', ''], ['_x2', '_x2'], ['2 to km', 'km']]) {
    q.input(s); assert.equal(q.sugContext().word, w, s);
  }
});

// ---- A14: a name inside quotes is text, not the variable
test('A14 len("budget") does not follow the variable budget; budget + 1 does', () => {
  const q = setup([row(1, 'budget:=3', '3'), row(2, 'len("budget")', '6'), row(3, '#2+1', '7'), row(4, 'budget+1', '4')]);
  same(q.editDependents(0, new Set(['budget'])), [3]);
});
test('A14 control: a name outside the quotes, or inside \' (also feet and minutes: 5\'3"), is still followed', () => {
  const q = setup([row(1, 'a:=3', '3'), row(2, 'concat("x", a)', 'x3'), row(3, 'a*2', '6'), row(4, "a*5' + 1'", '16 ft'), row(5, '1*5\'3" + a*2\'1"', '11 ft')]);
  same(q.editDependents(0, new Set(['a'])), [1, 2, 3, 4]);
});
