// Two lines of the same minute, expression and answer shown: one line or two when a history file is added (refactor/history-260, 整理 2).
// Every pair of the lines below, one in the history and the other in the file: they are two lines exactly when #n of the two, each read back from a file of its own, is not the same
// (its value, whether it is exact or marked approximate, whether ans is it) or the one is a formula. The file added once more adds nothing, and a history's own file adds nothing.
// Run from the root: NODE_PATH=$(npm root -g) node tests/refactor/history-pairs-260.cjs .
'use strict';
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs');
const root = treeOf().at('app', 'assets');
const hook = `engineReady = true; editBand.querySelector = () => document.createElement('span'); renderHistory = () => numberLines(); toast = Object.assign(() => {}, { undo: toast.undo }); sheet = async () => 'add';
  Bridge.send = async () => ({ ok: false, error: 'probe' });
  window.qa = { set: (l) => histStore.set(l), get: () => history, csv: () => historyCsv(), read: (t) => parseHistoryFile(t).lines, add: (t) => readHistoryFile(t), of: (h) => QalcCore.value.ofRow(h) };`;
const T = 1797303600000;
const calc = (result, p) => ({ expr: p.formula ? '2x' : 'p', result, base: 10, angle: 'rad', msgs: [], t: T, ...p });
const tool = (p) => ({ tool: 'mc', icon: '🎲', tin: 'n', expr: '', result: 'about 3', state: null, base: 10, angle: 'rad', msgs: [], t: T, ...p });
const GROUPS = {
  price: { value: { input: '1648' }, other: { input: '1649' }, shown: { input: '1600' }, kept: { input: '1648', noans: true }, 'kept other': { input: '1649', noans: true }, 'kept by =': { input: '1648', noans: true, isans: true } },
  equation: { answer: { input: '2', cmp: true }, plain: { input: 'x = 2' } },
  formula: { formula: { input: '2x', formula: true, noans: true }, kept: { input: '2x', noans: true, formula: undefined, expr: '2x' } },
  tool: { none: {}, count: { input: '3' }, 'count 4': { input: '4' }, kept: { input: '3', noans: true }, near: { input: '3', noans: true, approx: true }, about: { input: '3', noans: true, approx: true, near: ['3'] }, 'kept 3.1': { input: '3.1', noans: true },
    'near 3.1': { input: '3.1', noans: true, approx: true }, byte: { input: '3 byte', noans: true }, bit: { input: '3 bit', noans: true } },
};
const SHOWN = { price: '1600', equation: 'x = 2', formula: '2x' };
const qa = pageVm(root, 'en-US', 'dot', 'en', [], hook);
const line = (g, p, n) => ({ n, ...(g === 'tool' ? tool(p) : calc(SHOWN[g], p)) });
const file = (l) => { qa.set([l]); return qa.csv(); };
const own = (l) => { const h = qa.read(file(l))[0], k = qa.of(h); return JSON.stringify([!!h.noans, !!h.isans, !!h.formula, !!h.approx, k && k.text, k && k.exact]); };
const added = async (l, t) => { qa.set([JSON.parse(JSON.stringify(l))]); await qa.add(t); const one = qa.get().length; await qa.add(t); return [one, qa.get().length]; };
(async () => {
  let pass = 0; const wrong = [];
  for (const [g, set] of Object.entries(GROUPS)) for (const [a, pa] of Object.entries(set)) for (const [b, pb] of Object.entries(set)) {
    const x = line(g, pa, 1), y = line(g, pb, 1), two = own(x) !== own(y), t = file(y), got = await added(x, t), want = two ? 2 : 1;
    if (got[0] === want && got[1] === want) { pass++; console.log('PASS ' + g + ': ' + a + ' | ' + b); } else wrong.push(g + ': ' + a + ' there, ' + b + ' in the file: lines ' + got.join(', then ') + ', want ' + want + ' | ' + own(x) + ' ' + own(y));
  }
  // the form of before 2.1 (without the columns of the kind, the value and the context) says nothing of them: the line there stays one line
  for (const [g, set] of Object.entries(GROUPS)) for (const [a, pa] of Object.entries(set)) {
    const x = line(g, pa, 1), t = file(x).split('\r\n').map((l) => l.split(',').slice(0, 8).join(',')).join('\r\n'), got = await added(x, t);
    if (got[0] === 1 && got[1] === 1) { pass++; console.log('PASS ' + g + ': ' + a + ' | its file of the old form'); } else wrong.push(g + ': ' + a + ' and its file of the old form: lines ' + got.join(', then '));
  }
  // the number of a tool, with each unit and mark: what #n is, from the line kept, from the line as the store has it (JSON) and from the file
  const all = (h) => { const k = qa.of(h); return JSON.stringify([h.input, !!h.noans, !!h.approx, k && k.text, k && k.exact, k && k.near]); };
  for (const num of ['3', '-3.5', '1/3', '3.14159265358979324', '1.5E-3']) for (const u of ['', 'byte', 'kB', 'kiB', 'GiB', 'bit', 's', 'ms', 'µs', 'min', 'h']) for (const mark of [{}, { approx: true }, { approx: true, near: [num] }]) {
    const x = line('tool', { input: u ? (num.includes('/') ? '(' + num + ')' : num) + ' ' + u : num, noans: true, ...mark }, 1), want = all(x), what = 'tool number: ' + x.input + ' ' + JSON.stringify(mark);
    const got = [all(JSON.parse(JSON.stringify(x))), all(qa.read(file(x))[0])];
    if (got.every((g) => g === want)) { pass++; console.log('PASS ' + what); } else wrong.push(what + ': ' + got.join(' ') + ', want ' + want);
  }
  for (const w of wrong) console.log('FAIL ' + w);
  console.log(JSON.stringify({ pass, fail: wrong.length }));
  process.exit(wrong.length ? 1 : 0);
})();
