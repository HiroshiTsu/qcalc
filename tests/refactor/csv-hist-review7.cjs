// ChatGPT's 3rd review of 2.2.0 (handoff/reviews/chatgpt-20261221-input-stats/review.md on review/chatgpt-220-input-stats): the items of
// QCalc実装2, the history's CSV file and the history kept (A1–A6, A13, and the CSV side of A11), taken from its review-220.cjs and fitted
// to the decisions of 12-21 (D-077: A2 a ★ only on the file's line puts ★ on the line there; A3 a file with a number twice is refused whole;
// A5 what the file cannot keep, the approximate width and the base, is said before writing; A13 checked as whole numbers, the exponents
// bounded). The items of the statistics, the paste and the field are QCalc実装's (fix/review7-stats-input). Each failed before its fix.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/csv-hist-review7.cjs
// Page contracts only (the page's parts in a VM, the core's TypeScript). No native arithmetic, browser layout or real user data.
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
engineReady = true; editBand.querySelector = () => document.createElement('span');
const data = {};
renderHistory = () => numberLines();
toast = Object.assign((...args) => { data.toast = args; }, { undo: toast.undo }); // (its undo calls toast: the button is args[2])
sheet = async () => data.choice;
window.qa = {
  data, store, Bridge, histValueFits, histSolFits, plainNumber, historyCsv, parseHistoryFile, historyFileText, readHistoryFile,
  expandHistRefs, editRefs, insertText, fitHistory, keepResult, saveHistoryNow, rpnOp, RPN, answerNumber,
  get: () => history, choose: c => data.choice = c, histNo: () => histNo
};`;
function setup(history = [], format = 'dot') {
  const q = pageVm(root, 'ja-JP', format, 'ja', history, hook, {});
  q.calls = [];
  q.Bridge.send = async (c, p) => { if (c === 'calc') { q.calls.push(p.expr); return {ok: false, error: 'probe'}; } return {ok: true}; };
  return q;
}
const row = (n, expr, result = expr, props = {}) => ({n, expr, result, input: result, base: 10, angle: 'rad', msgs: [], t: 1797303600000 + n * 60000, ...props});
const add = (q, t) => { q.choose('add'); return q.readHistoryFile(t); };
const eq = (x, y) => assert.deepEqual(JSON.parse(JSON.stringify(x)), y);

test('A1 a file line with the same minute, expression and answer shown but another value for #n is a line of its own; adding twice adds nothing', async () => {
  const q = setup(), b = setup();
  for (const [app, x] of [[q, '1648'], [b, '1649']]) { await app.keepResult({ expr: 'price', engine: '1600', note: null, value: { value: x, input: x } }); app.saveHistoryNow(); }
  await b.keepResult({ expr: '#1+1', engine: '1650', value: undefined }); b.saveHistoryNow(); q.get()[0].t = b.get()[0].t;
  const f = b.historyFileText();
  assert.ok(f.ok);
  await add(q, f.text);
  assert.equal(q.expandHistRefs(q.get().at(-1).expr, 999).expr, '(1649)+1');
  await add(q, f.text);
  assert.equal(q.get().length, 3);
  assert.equal(q.get()[0].input, '1648');
});

test('A2 a ★ only on the line of the file puts ★ on the line already there (one line); a different memo is a line of its own', async () => {
  const q = setup([row(1, '2')]), file = setup([row(1, '2', '2', {star: true})]).historyCsv();
  await add(q, file);
  await add(q, file);
  assert.equal(q.get().length, 1);
  assert.equal(q.get()[0].star, true);
  // (the ★ put on is taken back with Undo)
  const u = setup([row(1, '2')]);
  await add(u, file);
  assert.equal(u.get()[0].star, true);
  await u.data.toast[2][1]();
  assert.equal(!!u.get()[0].star, false);
  // (a ★ there and none in the file: kept)
  const k = setup([row(1, '2', '2', {star: true})]);
  await add(k, setup([row(1, '2')]).historyCsv());
  assert.equal(k.get().length, 1);
  assert.equal(k.get()[0].star, true);
  // (another memo: added as a line of its own, the memo there kept)
  const m = setup([row(1, '2', '2', {note: 'a'})]);
  await add(m, setup([row(1, '2', '2', {note: 'b'})]).historyCsv());
  eq(m.get().map(h => h.note), ['a', 'b']);
});

test('A3 a file with a number twice (1 and 01) is refused whole: the history and the next number unchanged', async () => {
  const q = setup([row(9, '4')]), no = q.histNo();
  const file = '"式","結果","#"\r\n"1","1","1"\r\n"7","7","01"\r\n"#1+1","2","3"\r\n';
  assert.equal(q.parseHistoryFile(file).error, 'histtwice 1');
  await add(q, file);
  eq(q.get().map(h => h.expr), ['4']);
  assert.equal(q.histNo(), no);
  // (control: numbers once each are read as before)
  const ok = '"式","結果","#"\r\n"1","1","1"\r\n"7","7","2"\r\n"#1+1","2","3"\r\n';
  assert.equal(q.parseHistoryFile(ok).lines.length, 3);
});

test('A4 a solution changed by one at 2^53 in the value column is not taken: #n uses the answer', async () => {
  const s = '9007199254740992', t = '9007199254740993', q = setup();
  const csv = setup([row(1, 'x=' + s, 'x = ' + s, {cmp: true, input: s})]).historyCsv().replace(',"' + s + '","v1', ',"' + t + '","v1');
  assert.ok(csv.includes(t));
  await add(q, csv);
  assert.equal(q.expandHistRefs('#1+1', 3).expr, '(' + s + ')+1');
});

test('A4 control: the same numbers written otherwise are the same; 1E400 and 2E400 are not', () => {
  const q = setup();
  assert.ok(q.histSolFits('[−2  1.50E+2]', 'x = -2 or x = 150'));
  assert.ok(q.histSolFits('2', 'x = 2.0'));
  assert.equal(q.histSolFits('1E400', 'x = 2E400'), false);
});

test('A5 the approximate width of a line (unc) is not kept by the file: said before writing, at that line', async () => {
  const a = setup();
  a.Bridge.send = async (c, p) => { if (c === 'calc') a.calls.push(p.expr); return {ok: true, result: '2.414', input: '2.414', approx: true, messages: []}; };
  a.RPN.stack.push({a: true, v: '1.414', x: '1.414', p: 4}, {v: '1'});
  await a.rpnOp((x, y) => x + '+' + y, 2);
  assert.match(a.calls[0], /±/);
  assert.ok(a.get()[0].unc.includes('1.414'));
  assert.match(a.editRefs('1.414+1', a.get()[0]).expr, /±/);
  const out = a.historyFileText();
  assert.equal(out.ok, false);
  assert.equal(out.at, 0);
});

test('A5 an answer in base 16 without its prefix (10, that is 16) is not kept by the file: said before writing', () => {
  const q = setup([row(1, '16', '10', {base: 16, input: '16'})]);
  const out = q.historyFileText();
  assert.equal(out.ok, false);
  assert.equal(out.at, 0);
  // (with its prefix it comes back so: 0x10, base 16; RF03 of r2-fixes keeps the price in yen and the groups of digits)
  assert.equal(setup([row(1, '16 to hex', '0x10', {input: '16'})]).historyFileText().ok, true);
});

test('A5 control: an exact value behind a decimal shown (√2 ≈ 1.414) comes back approximate, with the width of its digits: not a value made up', () => {
  const q = setup([row(1, 'sqrt(2)', '1.414', {approx: true, input: 'sqrt(2)'})]), out = q.historyFileText();
  assert.equal(out.ok, true);
  const f = q.parseHistoryFile(out.text).lines[0];
  assert.equal(f.approx, true);
  assert.equal(q.insertText(f), '1.414');
});

test('A6 fitHistory, 6 × 200,000 digits: the line cut stays unusable through the file, the last value whole', () => {
  const d = '7'.repeat(200000), q = setup(Array.from({length: 6}, (_, i) => row(i + 1, 'x' + i, d, {input: undefined, big: true})));
  q.fitHistory();
  assert.equal(q.get()[0].cut, true);
  assert.ok(q.expandHistRefs('#1+1', 10).error);
  const f = q.parseHistoryFile(q.historyCsv()).lines;
  assert.equal(f[0].cut, true);
  assert.equal(q.insertText(f[0]), null, 'the text cut with … became a value');
  assert.equal(f[5].result, d);
  assert.equal(q.insertText(f[5]), d);
});

test('A6 a file written before the kind "cut": an answer cut with … is not a value for #n', async () => {
  const q = setup();
  await add(q, '"式","結果","#"\n"2^100","123…","1"\n');
  assert.equal(q.get().length, 1);
  assert.ok(q.expandHistRefs('#1+1', 3).error);
  const t = setup();
  await add(t, '"式","結果","#"\n"2^100","123 … 376","1"\n');
  assert.ok(t.expandHistRefs('#1+1', 3).error);
});

test('A11 the number column of the file: positive exponents and powers of ten as the table copy writes them', () => {
  const q = setup();
  for (const [a, b] of [['1.50E+8', '1.50E+8'], ['1.0 × 10⁵', '1.0E+5'], ['1E−20', '1E-20'], ['2.5 × 10^−3', '2.5E-3'], ['-4.2E7', '-4.2E+7']]) assert.equal(q.plainNumber(row(1, 'x', a)), b, a);
  for (const a of ['1.5 × 100 m', '0x10', '2 m', '1/3']) assert.equal(q.plainNumber(row(1, 'x', a)), '', a);
});

test('A11 an answer 0x10 read back from a file keeps its base: not 0 with the unit x10', async () => {
  const q = setup();
  await add(q, setup([row(1, '16', '0x10', {base: 16, input: '16'})]).historyCsv());
  const h = q.get()[0];
  assert.equal(h.base, 16);
  assert.equal(await q.answerNumber(h), null);
  assert.equal(q.plainNumber(h), '');
  assert.equal(q.expandHistRefs('#1+1', 3).expr, '(0x10)+1');
  for (const [r, b] of [['0b101', 2], ['−0o77', 8]]) {
    const p = setup();
    await add(p, '"式","結果","#"\n"x","' + r + '","1"\n');
    assert.equal(p.get()[0].base, b, r);
  }
});

test('A13 a value of the file checked without JavaScript numbers (2^53 + 1 − 2^53 is 1)', () => {
  const t = '(9007199254740992+1)-9007199254740992', q = setup();
  assert.equal(q.histValueFits(t, '0.00'), false);
  assert.equal(q.histValueFits('(9007199254740993)/1', '9007199254740992'), false);
  assert.equal(q.histValueFits(t, '1.00'), true);
});

test('A13 controls: fractions, percentages, rounding, bad expressions and a division by zero', () => {
  const q = setup();
  for (const [a, b] of [['(1)/3', '0.333'], ['(100)/(3) %', '33.333 %'], ['(.25*8)+1', '3'], ['(-1)/3', '−0.333'], ['(2E400)/2', '1E400'], ['(1648)/1', '1600'], ['-(-2)', '2']]) assert.ok(q.histValueFits(a, b), a);
  assert.ok(q.histValueFits('(-19)/10', '-1', 'down'));
  assert.ok(q.histValueFits('(-11)/10', '-2', 'up'));
  for (const a of ['(1)/0', '(2+3', '2*', '1e99999999+1', '1+foo', '(0-1)/(2-2)', '1e900000*1e900000']) assert.equal(q.histValueFits(a, '1'), false, a);
});

test('A13 the rule of rounding against whole numbers, 4,131 cases', () => {
  const q = setup();
  let seen = 0;
  for (let n = -25n; n <= 25n; n++) for (let d = 1n; d <= 9n; d++) for (const mode of ['near', 'up', 'down']) {
    const r = n * 10n / d;
    for (const k of [r - 1n, r, r + 1n]) {
      const abs = x => x < 0n ? -x : x, mag = abs(k);
      const label = (k < 0n ? '-' : '') + String(mag / 10n) + '.' + String(mag % 10n);
      const rem = abs(n) * 10n - mag * d;
      const ok = mode === 'near' ? 2n * abs(10n * n - k * d) <= d : ((k === 0n || (n < 0n) === (k < 0n)) && (mode === 'up' ? rem <= 0n && rem > -d : rem >= 0n && rem < d));
      assert.equal(q.histValueFits('(' + n + ')/(' + d + ')', label, mode), ok, [n, d, mode, label].join(' '));
      seen++;
    }
  }
  assert.equal(seen, 4131);
});

test('A13 the size of the exponents is bounded: a value of a file with huge powers of ten is not worked out (quick)', () => {
  const q = setup(), t0 = Date.now();
  assert.equal(q.histValueFits('(1E999999)*(1E999999)', '1E1999998'), false);
  assert.equal(q.histValueFits('(1E600000)/(3)+(1E600000)/(7)', '1E600000'), false);
  assert.ok(Date.now() - t0 < 2000, (Date.now() - t0) + ' ms');
});

test('control (D-077): one map from the numbers of the file to the new numbers, for #n and ans; a line there with the same number is not that line', async () => {
  const q = setup([row(1, '2'), row(2, '#1*10', '20')]);
  const file = setup([row(1, '5', '5', {t: 1797303600000 + 50 * 60000}), row(2, '#1+1', '6', {t: 1797303600000 + 51 * 60000, ansAt: [1, 0, 0, 0, 0]})]).historyCsv();
  await add(q, file);
  const [a, b] = q.get().slice(2);
  assert.equal(b.expr, '#' + a.n + '+1');
  assert.equal(q.expandHistRefs(b.expr, 999).expr, '(5)+1');
  eq(b.ansAt, [a.n, 0, 0, 0, 0]);
  assert.ok(a.n > 2);
});

// (fix/walk-b2-221, NG-617) the exact value kept with the answer of a shape or of the converter (since 2.2.1) comes back from the file: 2.2.0 wrote the file, 2.2.1 said "Line #1 would not
// come back the same" at every one of them
test('NG-617 the lines kept from the tools: the file keeps what #n takes', async () => {
  const kept = [['π × 2^2', '4π ≈ 12.5664', '4π'], ['4/3 × π × 2^3', '(32/3) × π ≈ 33.5103', '(32/3) × π'], ['(22) × 1 m^3', '22 m³ = 22000 L', '22 m³'], ['(64/3) × 1 m^3', '64/3 m³ ≈ 21.3333 m³ ≈ 21333.3 L', '(64/3) m³'],
    ['1 km to mi', '0.62137119 mi', '(15625/25146) mi', true], ['2π × 2', '12.5664', '4π', true], ['a', '1.22837', '(2/3) × π − 0.5 × √(3)', true], ['b', '9.8696 m²', 'π² m²', true], ['c', '1.41421', '√(2)', true], ['d', '5.65685', '4√(2)', true], ['e', '33.3', '(100)/(3)', true]];
  for (const format of ['dot', 'comma']) for (const [e, r, input, approx] of kept) {
    const q = setup([row(1, e, r, { input, noans: true, approx: !!approx })], format), was = q.expandHistRefs('#1+1', 2).expr, f = q.historyFileText();
    assert.ok(f.ok, r + ' is written');
    const b = setup([], format); await add(b, f.text); assert.equal(b.get().length, 1, r); assert.equal(b.expandHistRefs('#1+1', 2).expr, was, r + ' as #1');
  }
  // the value of another answer, of another unit, a word, a root of less than 0: not taken
  const q = setup();
  for (const [t, a] of [['5π', '12.5664'], ['√(3)', '1.41421'], ['√(-2)', '1.41421'], ['π^21', '27.4'], ['ln(2)', '0.69315'], ['π(', '3.14159']]) assert.equal(q.histValueFits(t, a, undefined, true), false, t);
  assert.equal(q.histValueFits('4π', '12.5664'), false); // (a calculation of the history: plain arithmetic only, as before)
  const b = setup([row(1, '1 km to mi', '0.62137119 mi', { input: '(15625/25146) km', noans: true, approx: true })]); assert.ok(!b.historyFileText().ok);
});

// (fix/walk-222, NG-619) a matrix typed with "," and the format changed to the decimal comma after it: shown, and written, with spaces between its entries. It is the same line
test('NG-619 a matrix typed with "," is the same line with the decimal comma', async () => {
  const lines = [['[1,2,3]', '[1  2  3]'], ['[1.5,2,3]', '[1.5  2  3]'], ['[1,2;3,4]', '[1  2; 3  4]'], ['[[1,2],[3,4]]', '[1  2; 3  4]'], ['[1, -2]', '[1  −2]'], ['[max(1,2),.5]', '[2  0.5]']];
  for (const format of ['dot', 'comma']) for (const [e, r] of lines) {
    const q = setup([row(1, e, r)], format), f = q.historyFileText(); assert.ok(f.ok, format + ' ' + e + ' is written');
    await add(q, f.text); assert.equal(q.get().length, 1, format + ' ' + e + ' is there already');
  }
  // (stage/2.3.0-a, with NG-545 of fix/next-230: where spaces would be read another way an EM SPACE stands for the ",") the same, and what comes back is the matrix typed
  for (const format of ['dot', 'comma']) for (const [e, r] of [['[1, s]', '[1  1 s]'], ['[5 m, 3 x]', '[5 m  3x]'], ['[1.5, s]', '[1.5  1 s]']]) {
    const q = setup([row(1, e, r)], format), f = q.historyFileText(); assert.ok(f.ok, format + ' ' + e + ' is written');
    if (format === 'comma') assert.ok(f.text.includes('\u2003'), e + ' is written with the EM SPACE');
    await add(q, f.text); assert.equal(q.get().length, 1, format + ' ' + e + ' is there already');
    const n = setup([], format); await add(n, f.text); assert.equal(n.get().length, 1); assert.equal(n.get()[0].expr.replace(/\s+/g, ''), e.replace(/\s+/g, ''), format + ' ' + e + ' comes back');
  }
  const f = setup([row(1, '[1,2,3]', '[1  2  3]')], 'comma').historyCsv(), q = setup([row(1, '[1,23]', '[1  2  3]')], 'comma'); await add(q, f); assert.equal(q.get().length, 2); // (another matrix is another line)
});
