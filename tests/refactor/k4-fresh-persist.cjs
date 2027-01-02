// Stage 3 of handoff/plan/refactor-prevention-221.md (K4: what is kept is not what is now), 2.2.1:
//   K4-01  every save of the page goes through store.persist (0020), which knows the kind of each key (QalcCore.persist.PAGE_KEYS): no
//          store.set anywhere else (the guard rawStores of core/tools/ratchet.mjs counts them: 152 before)
//   K4-02  every key the page saves is registered, the keys made from parts too (qalc.plot.t.min, qalc.tool.<id>, qalc.digits.<screen>)
//   K4-03  a key of an expression or a table of typed texts is read through store.kept (in the number format of now), never with store.get
//   K4-04  the box and the range of the 2D graph, the box and the ranges of the 3D graph and the value of the converter, kept with "," and
//          read with ".": the same expressions (WW-2: x^2 + 1,5 was drawn as x^2 + 1 and 5; I4-05 and I4-06 of tests/ui/test-i4-fresh.js)
//   K4-05  what was kept before 2.2.1 (as shown, with no format) is read as it was
//   K4-06  the version of the definitions (Bridge.fresh, the page's QalcCore.fresh.scope()): advanced by invalidateCatalogs and by Bridge.commit of an
//          expression that changes something, not by a preview; a graph or a 3D graph sampled under another version is drawn again
//          before its tools work on it (I4-01: the solid of revolution of ff(x) stayed that of the old ff)
//   K4-08  (the owner 12-21 18:30) the calculation notes (their lines and tables; a comment as typed) and the drafts of the forms, kept with
//          "," and read with ".": the same expressions; and a page whose format changes writes again what it shows (store.onFormat)
//   K8     (appendix B) the parts of "Reset everything…" and of the data file come from the registry (resetKeys, backupPartOf): as before
//          for every key, but qalc.rev (the solid of revolution: in neither before) and a key that is no key of the page; the fields an edit
//          of a line keeps (ENTRY_KEYS) are registered fields of the history
//   K4-07  the kept answers of the page are its derived caches, emptied by the version or the settings they depend on; each made once, in
//          start() (a cache named twice stops the page: one made in a function run again would)
// Each fails before stage 3 (815f20b7, refactor/k2-ask-commit). The engine is a stand-in; with the app's engine:
// tests/ui/test-i4-fresh.js.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/k4-fresh-persist.cjs
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('../../core/tools/ts.mjs').default;
const read = f => fs.readFileSync(f, 'utf8');
const root = path.resolve('app/assets');
const parts = fs.readdirSync('page/app').filter(f => f.endsWith('.js')).sort();
const page = parts.map(f => read('page/app/' + f)).join('');
const core = Object.fromEntries(fs.readdirSync('core/src').filter(f => f.endsWith('.ts'))
  .map(f => [f.split('.')[0], require(path.resolve('core/src', f))]));
// (the harness of tests/refactor/graph-review8.cjs: the stock fake DOM, the source parts instead of the generated bundle; the store of
// the page kept in a Map that a test can read and give to another page)
const vmCode = read('tests/lib/page-vm.cjs')
  .replace("require('./page-scripts.cjs')", "{vmScripts:require('../lib/page-scripts.cjs').sourceScripts}")
  .replace("const js = read('app.js');", "const js = page;")
  .replace('s.window = s;', 's.QalcCore=core; s.window=s; s.__values=values;');
const pageVm = vm.compileFunction(vmCode + ';return pageVm', ['require', 'page', 'core', 'module'])(require, page, core, {});
const plain = (v) => JSON.parse(JSON.stringify(v));
const has = (name) => `(typeof ${name} !== 'undefined' ? ${name} : undefined)`;
const hook = `
engineReady = true;
window.qa = { Bridge, P, Q3, S, invalidateCatalogs, revSolve, revArc, store, values: window.__values,
  persist: store.persist && store.persist.bind(store), kept: store.kept && store.kept.bind(store), saved: store.saved, misfits: store.misfits,
  fresh: Bridge.fresh, sampleStamp: Bridge.fresh && (() => Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES)),
  resetKeys: ${has('resetKeys')}, backupPartOf: ${has('backupPartOf')}, ENTRY_KEYS: ${has('ENTRY_KEYS')},
  formDrafts, applyNumFmt, formBefore: store.formBefore && store.formBefore.bind(store), formAfter: store.formAfter && store.formAfter.bind(store) };`;
function setup(numfmt, more) {
  const q = pageVm(root, 'en-US', numfmt || 'dot', 'en', [], hook, more || {});
  q.asks = [];
  q.Bridge.send = async (c, p) => {
    q.asks.push(Object.assign({cmd: c}, p));
    if (c === 'user_defs') return {ok: true, variables: [], functions: []};
    if (c === 'plot' || c === 'plot3d') return {ok: true, series: [], x: [], y: [], messages: []};
    return {ok: true, result: 'x = 0', input: 'x = 0', approx: false, messages: []};
  };
  return q;
}
// what a page kept under the keys named, as the next start of the app reads it (the generation of the store taken off)
function keptOf(q, keys) {
  const out = {};
  for (const k of keys) {
    const line = q.values.get(k);
    if (line === undefined) continue;
    const m = /^\u0001g\d+\u0001/.exec(line);
    out[k] = JSON.parse(m ? line.slice(m[0].length) : line);
  }
  return out;
}

// ---- K4-01..03 (what the page's code says)
const sf = ts.createSourceFile('page.js', page, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
// (the name of the function a call is in: a function declared, a function expression or a method with a name)
function calls(obj, method) {
  const out = [];
  (function walk(n, fn) {
    const name = ((ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isMethodDeclaration(n)) && n.name) ? n.name.getText(sf) : fn;
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && ts.isIdentifier(n.expression.expression)
      && n.expression.expression.text === obj && n.expression.name.text === method) out.push({ fn: name, arg: n.arguments[0], text: n.getText(sf).slice(0, 80) });
    ts.forEachChild(n, (c) => walk(c, name));
  })(sf, '');
  return out;
}
test('K4-01 every save of the page goes through persist: no store.set anywhere else', () => {
  const outside = calls('store', 'set').filter((c) => c.fn !== 'persist');
  assert.deepEqual(outside.map((c) => c.text), []);
  assert.ok(calls('store', 'set').length >= 1, 'persist itself saves');
});
test('K4-02 every key the page saves is registered with its kind', () => {
  const q = setup();
  assert.equal(typeof q.persist, 'function', 'persist');
  const literal = new Set();
  (function walk(n) {
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.getText(sf) === 'store.persist' && n.arguments[0] && ts.isStringLiteral(n.arguments[0])) literal.add(n.arguments[0].text);
    ts.forEachChild(n, walk);
  })(sf);
  assert.ok(literal.size >= 70, String(literal.size));
  const made = ['qalc.plot.param.min', 'qalc.plot.polar.max', 'qalc.plot3d.xmin', 'qalc.plot3d.ymax', 'qalc.tool.loan', 'qalc.tool.price',
    'qalc.digits.calc', 'qalc.resetundo', 'qalc.resetstep', 'qalc.practice.redo', 'qalc.plot.sliders', 'qalc.plot3d.sliders', 'qalc.symreplace'];
  const missing = [...literal, ...made].filter((k) => !q.saved.entry(k));
  assert.deepEqual(missing, []);
  // the keys of the storage after a start are all registered, and each value fits its kind
  assert.deepEqual([...q.values.keys()].filter((k) => /^qalc\./.test(k) && !q.saved.entry(k)), []);
  assert.deepEqual(plain(q.misfits), []);
});
test('K4-03 a key of an expression or of a table of typed texts is read through kept, not store.get', () => {
  const q = setup();
  assert.ok(q.saved, 'the registry');
  const gets = calls('store', 'get').filter((c) => c.fn !== 'kept');
  const bad = gets.filter((c) => c.arg && ts.isStringLiteral(c.arg)).filter((c) => {
    const e = q.saved.entry(c.arg.text);
    return e && (e.kind === 'expr' || (e.kind === 'table' && !e.own));
  });
  assert.deepEqual(bad.map((c) => c.text), []);
  // (the ranges of t: qalc.plot.param.min …, made from parts)
  assert.deepEqual(gets.filter((c) => /^store\.get\('qalc\.plot\.' \+/.test(c.text)).map((c) => c.text), []);
});

// ---- K4-04, K4-05
const GRAPH = ['qalc.plot.exprs', 'qalc.plot.min', 'qalc.plot.max', 'qalc.plot.param.min', 'qalc.plot3d.exprs', 'qalc.plot3d.xmin', 'qalc.plot3d.ymax', 'qalc.conv'];
test('K4-04 the graphs\' boxes and ranges and the converter\'s value kept with "," are read with "." as the same expressions (WW-2)', () => {
  const a = setup('comma');
  assert.equal(typeof a.persist, 'function', 'persist');
  a.persist('qalc.plot.exprs', 'x^2 + 1,5\nsin(x) + 0,25');
  a.persist('qalc.plot.min', '-0,5'); a.persist('qalc.plot.max', '2,5'); a.persist('qalc.plot.param.min', '0,5');
  a.persist('qalc.plot3d.exprs', 'x*y + 1,5'); a.persist('qalc.plot3d.xmin', '-1,5'); a.persist('qalc.plot3d.ymax', '2,5');
  a.persist('qalc.conv', { kind: 'Length', a: 'm', b: 'ft', va: '1,5' });
  // read in the same format
  assert.equal(a.kept('qalc.plot.exprs', ''), 'x^2 + 1,5\nsin(x) + 0,25');
  assert.equal(a.kept('qalc.conv', {}).va, '1,5');
  const b = setup('dot', keptOf(a, GRAPH));
  assert.equal(b.kept('qalc.plot.exprs', ''), 'x^2 + 1.5\nsin(x) + 0.25');
  assert.deepEqual(['qalc.plot.min', 'qalc.plot.max', 'qalc.plot.param.min', 'qalc.plot3d.xmin', 'qalc.plot3d.ymax'].map((k) => b.kept(k, '')), ['-0.5', '2.5', '0.5', '-1.5', '2.5']);
  assert.equal(b.kept('qalc.plot3d.exprs', ''), 'x*y + 1.5');
  assert.deepEqual(plain(b.kept('qalc.conv', {})), { kind: 'Length', a: 'm', b: 'ft', va: '1.5' });
  // and back
  const c = setup('comma', keptOf(b, GRAPH));
  assert.equal(c.kept('qalc.plot.exprs', ''), 'x^2 + 1,5\nsin(x) + 0,25');
  // a key not kept: the default
  assert.equal(b.kept('qalc.plot.polar.min', '0'), '0');
});
test('K4-05 what was kept before 2.2.1 is read as it was', () => {
  const q = setup('dot', { 'qalc.plot.exprs': 'x^2 + 1.5', 'qalc.plot.min': '-0.5', 'qalc.conv': { kind: 'Length', va: '1.5' } });
  assert.equal(typeof q.kept, 'function', 'kept');
  assert.equal(q.kept('qalc.plot.exprs', ''), 'x^2 + 1.5');
  assert.equal(q.kept('qalc.plot.min', ''), '-0.5');
  assert.deepEqual(plain(q.kept('qalc.conv', {})), { kind: 'Length', va: '1.5' });
});

// ---- K4-06
test('K4-06 the version of the definitions: invalidateCatalogs and Bridge.commit of a definition advance it, a preview does not', async () => {
  const q = setup();
  assert.ok(q.fresh && typeof q.fresh.defsVersion === 'function', 'the page\'s QalcCore.fresh');
  const v0 = q.fresh.defsVersion();
  q.invalidateCatalogs();
  const v1 = q.fresh.defsVersion();
  assert.ok(v1 > v0, 'invalidateCatalogs');
  await q.Bridge.ask('calc', { expr: 'ff(x) := 2x' });
  assert.equal(q.fresh.defsVersion(), v1, 'a preview changes nothing');
  await q.Bridge.commit('calc', { expr: '1 + 2' });
  assert.equal(q.fresh.defsVersion(), v1, 'an expression that defines nothing');
  await q.Bridge.commit('calc', { expr: 'ff(x) := 2x' });
  assert.ok(q.fresh.defsVersion() > v1, 'a definition sent');
  const v2 = q.fresh.defsVersion();
  await q.Bridge.commit('calc', { expr: '2 + save(9, "k")' });
  assert.ok(q.fresh.defsVersion() > v2, 'save( sent');
});
test('K4-06 a graph sampled under another version of the definitions is drawn again before its tools work on it (I4-01)', async () => {
  const q = setup();
  assert.equal(typeof q.sampleStamp, 'function', 'the stamp of the samples');
  let draws = 0;
  q.P.drawAgain = () => { draws++; return Promise.resolve(); };
  q.P.series = [{expr: 'ff(x)', x: [0], y: [0]}];
  q.P.sampleKey = q.sampleStamp();
  assert.equal(q.P.fresh(), null);
  q.invalidateCatalogs();
  const j = q.P.fresh();
  assert.ok(j && typeof j.then === 'function');
  await j;
  assert.equal(draws, 1);
  q.Q3.drawAgain = () => { draws++; return Promise.resolve(); };
  q.Q3.data = {series: []};
  q.Q3.sampleKey = q.sampleStamp();
  assert.equal(q.Q3.fresh(), null);
  await q.Bridge.commit('calc', { expr: 'gg(x, y) := x y' });
  await q.Q3.fresh();
  assert.equal(draws, 2);
  // the digits shown do not change the samples
  q.P.sampleKey = q.sampleStamp();
  q.S.precision = 50;
  assert.equal(q.P.fresh(), null);
});

// ---- K4-07
test('K4-07 the kept answers are the page\'s derived caches: they depend on the definitions, and the samples\' ones on the settings', async () => {
  const q = setup();
  assert.ok(q.fresh && typeof q.fresh.caches === 'function', 'the page\'s caches');
  const list = plain(q.fresh.caches());
  const names = list.map((c) => c.name);
  for (const n of ['exact', 'realParts', 'revArc', 'revSolve', 'realRegion', 'enclosed', 'tankHead', 'callKind']) assert.ok(names.includes(n), n);
  assert.ok(list.every((c) => c.deps.defs), 'each one depends on the definitions');
  for (const n of ['revArc', 'revSolve']) assert.deepEqual(list.find((c) => c.name === n).deps.settings, ['angle', 'complex', 'units'], n);
  // emptied by a definition sent, not by hand
  q.S.angle = 'rad';
  await q.revSolve('ff(x)'); const n = q.asks.length;
  await q.revSolve('ff(x)');
  assert.equal(q.asks.length, n, 'kept');
  await q.Bridge.commit('calc', { expr: 'ff(x) := 3x' });
  const m = q.asks.length;
  await q.revSolve('ff(x)');
  assert.ok(q.asks.length > m, 'asked again after ff changed');
});
test('K4-07 each derived cache is made once, at the start of the page (in start(), not in a function that may run again)', () => {
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const asf = ts.createSourceFile('app.js', app, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
  const isFn = (n) => ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n);
  const made = [];
  (function walk(n) {
    if (ts.isCallExpression(n) && /(^|\.)derivedCache$/.test(n.expression.getText(asf))) {
      let f = n.parent; while (f && !isFn(f)) f = f.parent;
      made.push({ name: n.arguments[0] && ts.isStringLiteral(n.arguments[0]) ? n.arguments[0].text : '?', in: f && f.name ? f.name.getText(asf) : '(a function with no name)' });
    }
    ts.forEachChild(n, walk);
  })(asf);
  assert.ok(made.length >= 10, String(made.length));
  assert.deepEqual(made.filter((m) => m.in !== 'start'), []);
  assert.equal(new Set(made.map((m) => m.name)).size, made.length, 'each name once');
});

// ---- K4-08
const NOTES = { memos: [{ id: 1, title: 'Miete 1,5', lines: ['# Kosten; Strom 1,5', 'a = 1,5', 'a * 2 + 0,25'] }, { id: 2, kind: 'table', title: 'T', table: { cols: [{ n: 'Preis', f: '' }, { n: 'B', f: 'Preis * 1,5' }], rows: [['1,25', ''], ['Brot', '']] } }], cur: 1 };
const NOTES_DOT = { memos: [{ id: 1, title: 'Miete 1,5', lines: ['# Kosten; Strom 1,5', 'a = 1.5', 'a * 2 + 0.25'] }, { id: 2, kind: 'table', title: 'T', table: { cols: [{ n: 'Preis', f: '' }, { n: 'B', f: 'Preis * 1.5' }], rows: [['1.25', ''], ['Brot', '']] } }], cur: 1 };
test('K4-08 the notes and the drafts of the forms kept with "," are read with "." as the same expressions (comments and words as typed)', () => {
  const a = setup('comma');
  assert.equal(typeof a.persist, 'function', 'persist');
  a.persist('qalc.notes', NOTES);
  a.persist('qalc.forms', { int: { vals: { f: 'x^2 + 0,5', a: '0,5', b: '1' }, dir: '' }, mat: { vals: { '0,0': '1,5' }, rows: 2, cols: 2, op: '' } });
  assert.deepEqual(plain(a.kept('qalc.notes', null)), NOTES, 'read in the same format');
  const b = setup('dot', keptOf(a, ['qalc.notes', 'qalc.forms']));
  assert.deepEqual(plain(b.kept('qalc.notes', null)), NOTES_DOT);
  assert.deepEqual(plain(b.kept('qalc.forms', null)), { int: { vals: { f: 'x^2 + 0.5', a: '0.5', b: '1' }, dir: '' }, mat: { vals: { '0,0': '1.5' }, rows: 2, cols: 2, op: '' } });
  assert.equal(b.formDrafts.int.vals.a, '0.5', 'the forms of a new page start in its format');
  // kept before 2.2.1 (as typed, no format): as it was
  const c = setup('dot', { 'qalc.notes': NOTES });
  assert.deepEqual(plain(c.kept('qalc.notes', null)), NOTES);
});
test('K4-08 the number format changed on the page: what it shows of the drafts of the forms is written in the new one (store.onFormat)', () => {
  const a = setup('comma', { 'qalc.forms': { kept: 1, nf: ',.', t: { int: { vals: { a: '0.5', f: 'max(1.5, 2)' }, dir: '' } } } });
  assert.equal(typeof a.formBefore, 'function', 'formBefore');
  assert.equal(a.formDrafts.int.vals.a, '0,5');
  assert.equal(a.formDrafts.int.vals.f, 'max(1,5; 2)');
  const was = a.formBefore();
  a.S.numfmt = 'dot'; a.applyNumFmt();
  a.formAfter(was);
  assert.equal(a.formDrafts.int.vals.a, '0.5');
  assert.equal(a.formDrafts.int.vals.f, 'max(1.5, 2)');
  assert.deepEqual(plain(a.kept('qalc.forms', null)).int.vals, { a: '0.5', f: 'max(1.5, 2)' }, 'and kept so');
});

// ---- K8
test('K8 the parts of the reset and of the data file are the registry\'s, as before but qalc.rev; the fields an edit keeps are registered', () => {
  const q = setup('dot', { 'qalc.digits.price': { m: 'sig', n: 2 }, 'qalc.tool.loan': { f: '.,' }, 'qalc.plot.foo': 1, 'qalc.langsys': 'de' });
  const keys = Object.keys(core.persist.PAGE_KEYS).filter((k) => k.indexOf('*') < 0).concat(['qalc.digits.price', 'qalc.tool.loan', 'qalc.plot.foo', 'qalc.dev.gl3d']).sort();
  const reset = (part) => Array.from(q.resetKeys(part)).filter((k) => keys.includes(k)).sort();
  assert.deepEqual(reset('history'), ['qalc.ansnos', 'qalc.draft', 'qalc.draftat', 'qalc.draftto', 'qalc.histimport', 'qalc.histno', 'qalc.history', 'qalc.memory', 'qalc.widths']);
  assert.deepEqual(reset('notes'), ['qalc.notes']);
  assert.deepEqual(reset('study'), ['qalc.learn', 'qalc.physics.own', 'qalc.practice.redo', 'qalc.symlearned', 'qalc.tool.physics', 'qalc.tool.practice']);
  assert.deepEqual(reset('defs'), ['qalc.it.setvars']); // ((M4-5, the owner 12-22) the sets with the variables; the tools of IT and AR with the settings)
  // (the settings as at 9a3e88c5, with qalc.rev; qalc.plot.foo, no key of the page, out; qalc.tool.fmt0 and qalc.tool.vtable whether here or not)
  assert.deepEqual(reset('settings'), ['qalc.ar', 'qalc.it.code', 'qalc.it.stepsopen', 'qalc.area.mode', 'qalc.area' /* RW-8 */, 'qalc.conv', 'qalc.conv.recent', 'qalc.units.recent' /* 2.3.1 */, 'qalc.units.typed' /* 2.6.0, the units of the row over the field (D-276): what was used last, as the two beside it */, 'qalc.digits.price', 'qalc.forms', 'qalc.lang', 'qalc.langsys',
    'qalc.lists.tab', 'qalc.plot.equal', 'qalc.plot.equalFor', 'qalc.plot.exprs', 'qalc.plot.max', 'qalc.plot.min', 'qalc.plot.mode', 'qalc.plot.param.max',
    'qalc.plot.param.min', 'qalc.plot.polar.max', 'qalc.plot.polar.min', 'qalc.plot.sliders', 'qalc.plot3d.equal', 'qalc.plot3d.exprs', 'qalc.plot3d.res',
    'qalc.plot3d.rims', 'qalc.plot3d.see', 'qalc.plot3d.sliders', 'qalc.plot3d.xmax', 'qalc.plot3d.xmin', 'qalc.plot3d.ymax', 'qalc.plot3d.ymin', 'qalc.prog',
    'qalc.profile', 'qalc.rev', 'qalc.sections', 'qalc.settings', 'qalc.shapes', 'qalc.stats', 'qalc.stl', 'qalc.symfield', 'qalc.sympins', 'qalc.symrecent',
    'qalc.symreplace', 'qalc.tablecopy', 'qalc.tbopen', 'qalc.keymode' /* 2.3.0, the way of the keys */, 'qalc.fieldkeys', 'qalc.fieldpage', 'qalc.fieldwords', 'qalc.fieldnum', 'qalc.boxkeys' /* 2.3.0, the keys of a box for a formula */, 'qalc.tool.fmt0', 'qalc.tool.loan', 'qalc.tool.vtable', 'qalc.tools.recent', 'qalc.touched',
    'qalc.vol.custom', 'qalc.vol.signed'].sort());
  const file = Object.fromEntries(keys.map((k) => [k, q.backupPartOf(k)]));
  assert.equal(file['qalc.rev'], 'settings');
  assert.equal(file['qalc.plot.foo'], '');
  assert.equal(file['qalc.histimport'], '');
  assert.equal(file['qalc.langsys'], '');
  assert.equal(file['qalc.plot.ok'], '');
  for (const k of keys) if (file[k]) assert.ok(reset(file[k]).includes(k), 'a key of the file is reset with its part: ' + k);
  assert.ok(Array.isArray(Array.from(q.ENTRY_KEYS)) && q.ENTRY_KEYS.length >= 15);
  const rows = core.persist.PAGE_KEYS['qalc.history'].rows;
  assert.deepEqual(Array.from(q.ENTRY_KEYS).filter((f) => !rows[f]), []);
});
