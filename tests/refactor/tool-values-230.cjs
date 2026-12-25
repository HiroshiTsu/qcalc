// fix/tool-values-230 (2.3.0, handoff/integration/fix-tool-values-230.md): values of the tools that had wrong digits, or another meaning, without a
// word. The numbers wanted are from Python (mpmath 40 digits, fractions), not from the app.
//   TW01  NG-742: the perimeter of a thin ellipse and the surface of an ellipsoid of any proportions, 13 digits
//   TW02  NG-743: a compression below 1 or with % is the size left (40 %, 0.4, 2/5, 2/100), 1 or more what the size is divided by (100, 10:1); 1/100 as before
//   TW03  NG-744: a loan, savings and growth with sums over 10¹³ to the last digit shown, the usual sums as before
//   TW04  NG-745: Euler's method with a step longer than the way says so
//   TW05  NG-746: "≈" where the screen rounds an exact value; "=" stays where nothing is rounded
//   TW06  NG-160: the text of Examples and tips names the key page with the = of an equation
// node --test tests/refactor/tool-values-230.cjs, on another tree: node tests/refactor/tool-values-230.cjs <tree>
'use strict';
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const ASSETS = treeOf().at('app', 'assets');
const page = (nf, loc, extra) => pageVm(ASSETS, loc, nf, 'en', undefined, extra);
const near = (x, w, name) => assert.ok(Math.abs(x / w - 1) < 1e-13, name + ': ' + x + ', wanted ' + w);

test('TW01 a thin ellipse, a flat ellipsoid', () => {
  const Q = page('dot', 'en-US', "window.qa = { P: typeof ellipsePerimeterNum === 'function' ? ellipsePerimeterNum : null, S: ellipsoidAreaNum, row: GEO.find((g) => g.k === 'ellipse').out[1] };");
  assert.ok(Q.P && typeof Q.row[6] === 'function', 'the row has its own way for a thin ellipse');
  for (const [a, b, w] of [[100, 1, 400.10983297226505], [1, 1000, 4000.0155881046882], [13, 1, 52.531943092020843], [5, 5, 31.415926535897932]]) { near(Q.P(a, b), w, a + ' × ' + b); near(Q.P(b, a), w, b + ' × ' + a); }
  for (const [a, b, c, w] of [[39.96, 418.7, 380.6, 1031547.2780588043], [3, 2, 1, 48.882146302582060], [2, 2, 2, 50.265482457436690], [1000, 1, 1, 9869.6093317064667], [1, 1000, 1, 9869.6093317064667]]) near(Q.S(a, b, c).v, w, [a, b, c].join(' × '));
});

// the modes of a tool of the IT tools: what H.modeTool is given
const MODES = {};
const node = () => ({ append() { }, setAttribute() { }, addEventListener() { }, classList: { add() { }, toggle() { } }, dataset: {}, style: {} });
const W = { document: { createElement: node, createElementNS: node, createTextNode: node, head: { append() { } } }, navigator: { language: 'en' }, TextEncoder, TextDecoder, Intl, URL };
W.window = W;
W.Node = class { };
vm.createContext(W);
for (const f of ['qalc-core.js', 'it.js', 'it-sys.js', 'it-la.js', 'it-prac.js']) vm.runInContext(treeOf().read('app/assets', f), W);
W.QIT.h.modeTool = (id, title, modes) => { MODES[id] = modes; };
for (const id of ['sysperf', 'linalg', 'prac']) W.QIT.open(id, undefined, { tr: (i, en) => en, trf: (i, en, ja, ...a) => en + ' ' + a.join(' '), sym: () => '', el: node, tapButton: node, groupText: (x) => x, commaMode: () => false, toInternal: (x) => x, toDisplay: (x) => x, decSign: (x) => x });
const mode = (tool, k) => MODES[tool].find((m) => m.k === k);

test('TW02 the compression of a video', async () => {
  const m = mode('sysperf', 'media'), size = async (ratio) => (await m.compute({ w: '100', h: '100', bits: '8', colors: '', fps: '10', sec: '10', ratio })).ans.replace(/[^\d.]/g, ''); // (1,000,000 B)
  for (const [t, w] of [['1/100', '10000'], ['100', '10000'], ['', '1000000'], ['1', '1000000'], ['40 %', '400000'], ['0.4', '400000'], ['2/5', '400000'], ['2/100', '20000'], ['10:1', '100000'], ['100 %', '1000000']]) assert.equal(await size(t), w, t || 'none');
});
test('TW02 the compression of a backup', async () => {
  const m = mode('prac', 'backup'), run = async (comp) => { const r = await m.compute({ size: '10 TB', chg: '3 %', rate: '400 MB/s', win: '6 h', keep: '4', comp, pick: 'diff' }); return JSON.stringify([r.ans, r.sub, r.note, r.steps, r.answer]); };
  const half = await run('2:1'), none = await run('');
  assert.notEqual(half, none);
  for (const t of ['50 %', '50', '0.5']) assert.equal(await run(t), half, t);
});
test('TW04 a step longer than the way', async () => {
  const m = mode('linalg', 'euler'), run = (h, xe) => m.compute({ f: 'x + y', x0: '0', y0: '1', h, xe, ex: '' });
  await assert.rejects(async () => run('7.4', '1'), (e) => /longer than the way/.test(String(e && (e.message || e.en || e.text || e))));
  assert.match((await run('0.1', '1')).ans, /3\.187484/);
  assert.match((await run('0.1', '0')).ans, /y\(0\) ≈ 1$/);
});

const WANT = { savings: ['694315885865460.71', '327871690594680.71'], growth: '2703397023868423.42', loan: ['324911422557312.84', '39902572760586243.86', '34775824636220928.98'] };
test('TW03 large sums with interest', async () => {
  const Q = page('dot', 'en-US', 'simpleTool = (id, title, spec) => spec; window.qa = { loan: openLoanTool(), savings: openSavingsTool(), yield: openYieldTool() };');
  const run = async (id, v) => { const s = Q[id], r = await s.run(Object.assign(Object.fromEntries(s.fields.map((f) => [f.k, typeof f.def === 'function' ? f.def() : f.def === undefined ? '' : f.def])), v)); assert.ok(!r.msg, r.msg); return r; };
  const n = (x) => x.value.replace(/[^\d.−]/g, '');
  let r = await run('savings', { monthly: '418315291405', rate: '1.6', years: '73' });
  assert.equal(n(r.rows[0]), WANT.savings[0]); assert.equal(n(r.rows[2]), WANT.savings[1]);
  r = await run('yield', { mode: 'grow', start: '1000000000000000', monthly: '123456789012', rate: '5', years: '20', comp: 'year' });
  assert.equal(n(r.rows[0]), WANT.growth);
  r = await run('loan', { amount: '77065539360046380', rate: '0', years: '10', method: 'equal' });
  assert.match(n(r.rows[1]), /^0(\.00)?$/); assert.equal(n(r.rows[2]).replace(/\.00$/, ''), '77065539360046380');
  r = await run('loan', { amount: '77065539360046380', rate: '3', years: '30', method: 'equal' });
  assert.equal(n(r.rows[0]), WANT.loan[0]); assert.equal(n(r.rows[1]), WANT.loan[1]); assert.match(r.table.rows[359][4], /^0(\.00)?$/);
  r = await run('loan', { amount: '77065539360046380', rate: '3', years: '30', method: 'principal' });
  assert.equal(n(r.rows[1]), WANT.loan[2]);
  r = await run('loan', { amount: '30000000', rate: '1', years: '35', method: 'equal' }); // (as before)
  assert.equal(n(r.rows[0]), '84685.71');
});

test('TW05 the sign of a rounded value', () => {
  for (const [nf, loc, d] of [['dot', 'en-US', '.'], ['comma', 'de-DE', ',']]) {
    const Q = page(nf, loc, "window.qa = { valueShown, roundedResult: typeof roundedResult === 'function' ? roundedResult : null };"), s = (t) => Q.valueShown(t, 'sections').split(d).join('.');
    assert.equal(s('= 5097.989 in³ = 0.0835411234 m³'), '≈ 5097.99 in³ ≈ 0.0835411 m³');
    assert.equal(s('= 6329668437 + 1/2 cm³ = 6329668437.5 cm³ = 6329.5 L'), '= 6329668437 + 1/2 cm³ ≈ 6329670000 cm³ = 6329.5 L');
    for (const t of ['= 0.25', '= 8π', '= 6 m²', '= 759922950 m²']) assert.equal(s(t), t);
    assert.equal(s('= 8π ≈ 25.13274123'), '= 8π ≈ 25.1327');
    assert.ok(Q.roundedResult, 'the shapes say what is rounded');
    const a = (result, approx) => { const r = Q.roundedResult('shapes', { result, approx }, 'area'); return [r.result, !!r.approx].join(' '); };
    assert.equal(a('4.161289'), '4.16129 true'); assert.equal(a('8.18'), '8.18 false'); assert.equal(a('8π ≈ 25.13274123'), '8π ≈ 25.1327 false'); assert.equal(a('2.5', true), '2.5 true');
  }
});

test('TW06 the = of an equation', () => {
  const read = (f) => treeOf().read('app/assets', f);
  const id = /t\.type-the-of-an-equation-with\.[0-9a-f]{6}/.exec(read('app.js'))[0];
  for (const l of ['de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW']) { const m = new RegExp('"' + id.replace(/\./g, '\\.') + '": "(.*)"').exec(read('i18n-' + l + '.js')); assert.ok(m && m[1].includes('≦∈α') && m[1].includes('a=b'), l); }
  assert.match(read('app.js'), /with the = of the key page ≦∈α/);
});
