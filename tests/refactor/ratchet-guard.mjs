// The ratchet refuses what it should (R1): a copy of app/assets in a temporary folder, changed one way at a time, checked by
// core/tools/ratchet.mjs against the committed limits. Exit 0 only when every case gives the exit code it should.
// Usage: node tests/refactor/ratchet-guard.mjs [checkout]
import { mkdtempSync, mkdirSync, readdirSync, copyFileSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';

const root = resolve(process.argv[2] || '.');
const tool = join(root, 'core', 'tools', 'ratchet.mjs');
const src = join(root, 'app', 'assets');
const cases = [
  ['RG01', 'nothing changed', null, 0],
  ['RG02', 'a Number( more in app.js', ['app.js', '\n;(function () { var q = Number("1"); return q; })();\n'], 1],
  ['RG03', 'the same, marked // num-ok: draw', ['app.js', '\n;(function () { var q = Number("1"); return q; })(); // num-ok: draw\n'], 0],
  ['RG04', 'a unary + and a parseFloat in it-la.js', ['it-la.js', '\n;(function () { return +"1" + parseFloat("2"); })();\n'], 1],
  ['RG05', '?? in cad.js', ['cad.js', '\n;(function (a, b) { return a ?? b; })();\n'], 1],
  ['RG06', '?. in mathview.js', ['mathview.js', '\n;(function (a) { return a?.b; })();\n'], 1],
  ['RG07', 'a private name # in tech.js', ['tech.js', '\n;class QQ { #x = 1; get x() { return this.#x; } }\n'], 1],
  ['RG08', 'a new English text in tr() with no translation', ['app.js', '\n;(function (tr) { return tr("A text no language has 20261219", "新しい文"); })(function (a) { return a; });\n'], 1],
  ['RG09', 'exprNum( more in app.js (an old reader of a Number)', ['app.js', '\n;(function (exprNum) { return exprNum("1"); })(String);\n'], 1],
  ['RG10', 'one use more of the shared settings NF in app.js', ['app.js', '\n;(function () { return typeof NF; })();\n'], 1],
  ['RG11', 'a line pushed on the history outside histStore (R2)', ['app.js', '\n;(function (history) { history.push(1); })([]);\n'], 1],
  ['RG12', 'a generation counted by hand (++fooSeq) in app.js (R3)', ['app.js', '\n;(function () { let fooSeq = 0; return ++fooSeq; })();\n'], 1],
  ['RG13', 'the time read without the clock (Date.now()) in app.js (R5)', ['app.js', '\n;(function () { return Date.now(); })();\n'], 1],
  ['RG14', "a question to the engine outside the gate (Bridge.send('calc')) in app.js (EngineGate, 2.2.0)", ['app.js', "\n;(function () { return Bridge.send('calc', {}); })();\n"], 1],
  ['RG15', 'the same question inside a function askEngine (the gate) → not counted', ['app.js', "\n;(function () { function askEngine() { return Bridge.send('calc', {}); } return askEngine; })();\n"], 0],
  ['RG16', 'a German translation whose English is no text of the scripts (an orphan, 2.2.0)', ['i18n-de.js', "\n;(function () { const f = window.QCALC_I18N.de; window.QCALC_I18N.de = () => { const o = f(); o.texts = Object.assign({}, o.texts, { 'An orphan text of the guard': 'x' }); return o; }; })();\n"], 1],
  // ((2.2.0, M2 of review/coordinator-220) a text of two strings joined with +, as the paragraph About: its translation is used, not an
  // orphan; and taken out, the English of tr() has no translation (texts). Until then neither was seen, and the paragraph lost its
  // translations in the 8 languages
  ['RG17', 'a German translation whose English is two strings joined with + in app.js → not an orphan', [['app.js', "\n;(function () { return 'A joined text ' + ('of the ' + 'guard'); })();\n"], ['i18n-de.js', "\n;(function () { const f = window.QCALC_I18N.de; window.QCALC_I18N.de = () => { const o = f(); o.texts = Object.assign({}, o.texts, { 'A joined text of the guard': 'x' }); return o; }; })();\n"]], 0],
  ['RG18', 'the German translation of the paragraph About (a tr() of two strings joined) taken out → a text with no translation', ['i18n-de.js', "\n;(function () { const f = window.QCALC_I18N.de; window.QCALC_I18N.de = () => { const o = f(); o.texts = Object.assign({}, o.texts); for (const k of Object.keys(o.texts)) if (k.indexOf('t.all-calculations-are-done-by.') === 0) delete o.texts[k]; return o; }; })();\n"], 1],
  // ((2.2.0, fix/tool-texts) the texts of the tools' scripts: every ID of a sentence in them needs its translation, wherever it is written
  // (35 texts had none in any language, as no check saw them: err() of it-trace, the table of names of cad.js, the look of it.js)
  ['RG19', "a new text of a tool (T in it-trace.js) with no translation", ['it-trace.js', "\n;(function (T) { return T('t.a-tool-text-of-the-guard.0a1b2c', 'A tool text of the guard', '見張りの文'); })(String);\n"], 1],
  ['RG20', 'the German translation of a text chosen by a condition (the look of it.js) taken out', ['i18n-de-tools.js', "\n;(function () { const f = window.QCALC_I18N_TOOLS.de; window.QCALC_I18N_TOOLS.de = () => { const o = Object.assign({}, f()); delete o['t.where-follows-nothing-taken.b9e53e']; return o; }; })();\n"], 1],
  ['RG21', "a text of a tool with no word to translate ('?') → not counted", ['cad.js', "\n;(function (T) { return [T('t.x.5bab61', '?', '?'), ['t.x.0a0b0c', ' / ', ' / ']]; })(String);\n"], 0],
  // ((2.2.1, stage 0 of handoff/plan/refactor-prevention-221.md) the four guards against the faults of 2.2.1
  ['RG22', 'a request with preview: false outside commit (effects, K2)', ['app.js', "\n;(function () { function askEngine() { return Bridge.send('calc', { expr: 'x', preview: false }); } return askEngine; })();\n"], 1],
  ['RG23', 'the same request inside the function engineCommit (Bridge.commit) → not counted', ['app.js', "\n;(function () { return function engineCommit() { return Bridge.send('set_ans', { store: true }); }; })();\n"], 0],
  ['RG30', 'a request with a preview that is not the literal true (preview: !x) outside engineCommit (effects, stage 1)', ['app.js', "\n;(function (x) { return Bridge.send('set_ans', { preview: !x }); })(1);\n"], 1],
  ['RG31', "Bridge.ask('calc') outside askEngine (engine, stage 1)", ['app.js', "\n;(function () { return Bridge.ask('calc', {}); })();\n"], 1],
  ['RG24', 'a new Map() made outside the registry of kept answers, kept by a function given back (caches, K4)', ['app.js', '\n;(function () { const guardKept = new Map(); return (k) => guardKept.get(k); })();\n'], 1],
  ['RG33', 'a new Set() for the work of one call, dropped at its end (stage 3) → not counted', ['app.js', '\n;(function (xs) { const seen = new Set(); return xs.filter((x) => !seen.has(x) && seen.add(x)); })([]);\n'], 0],
  ['RG34', 'a new Map() put on an object (P.guard = new Map()) → counted', ['app.js', '\n;(function (P) { P.guardKept = new Map(); })({});\n'], 1],
  // ((2.2.1, the review of 12-21 17:4x) the same faults written other ways: each was let through by the counts of stage 0
  ['RG35', 'preview given as a shorthand ({ preview }) in a request (effectForms, K2)', ['app.js', "\n;(function () { const preview = false; return { expr: 'x', preview }; })();\n"], 1],
  ['RG36', 'preview set afterwards (o.preview = false) (effectForms, K2)', ['app.js', "\n;(function () { const o = { expr: 'x' }; o.preview = false; return o; })();\n"], 1],
  ['RG37', "store with a computed name (['store']: true) (effectForms, K2)", ['app.js', "\n;(function () { return { expr: 'x', ['store']: true }; })();\n"], 1],
  ['RG38', 'the page store given to a tool as { el, store } → not counted', ['app.js', "\n;(function (el, store) { return { el, store }; })();\n"], 0],
  ['RG39', 'a shared state written in a callback of .then with no check of a generation (lateWrites, K3)', ['app.js', "\n;(function () { return Promise.resolve(1).then((r) => { P.guardThen = r; }); })();\n"], 1],
  ['RG40', 'the same with a check of its generation first → not counted', ['app.js', "\n;(function () { const g = P.seqG; return Promise.resolve(1).then((r) => { if (g !== P.seqG) return; P.guardThen = r; }); })();\n"], 0],
  ['RG41', 'a shared array changed with push after an await, no check (lateWrites, K3)', ['app.js', "\n;(function () { async function guardPush() { await Promise.resolve(); P.guardList.push(1); } return guardPush; })();\n"], 1],
  ['RG42', 'a kept answer in a plain object named …Cache (plainCaches, K4)', ['app.js', "\n;(function () { const answerCache = {}; return answerCache; })();\n"], 1],
  ['RG43', 'the same marked // cache-ok: math → not counted', ['app.js', "\n;(function () { const nodeCache = {}; return nodeCache; })(); // cache-ok: math\n"], 0],
  ['RG44', 'localStorage written directly (rawStorage, K4)', ['app.js', "\n;(function () { localStorage.setItem('qalc.guard', '1'); })();\n"], 1],
  ['RG45', "store['set'](…) (rawStorage, K4)", ['app.js', "\n;(function (store) { store['set']('qalc.guard', 1); })({ set() {} });\n"], 1],
  ['RG46', 'localStorage written in the store itself, marked // storage-ok: the store → not counted', ['app.js', "\n;(function () { localStorage.setItem('qalc.guard', '1'); })(); // storage-ok: the store\n"], 0],
  // ((2.2.1, stage 4, K8) a list of the parts of a history line written by hand: ENTRY_KEYS as 2.2.0 had it
  ['RG61', 'a list of the parts of a line written by hand in the page (rowLists, K8)', ['app.js', "\n;(function () { return ['expr', 'result', 'approx', 'cmp', 'base', 'msgs']; })();\n"], 1],
  ['RG62', 'the same marked // rows-ok: the few parts a tool sets → not counted; a list of four other words → not counted', ['app.js', "\n;(function () { return [['expr', 'result', 'tool', 'tin'], ['alpha', 'beta', 'gamma', 'expr']]; })(); // rows-ok: the parts of a tool's line\n;(function () { return ['alpha', 'beta', 'gamma', 'expr']; })();\n"], 0],
  // ((2.2.1, the review of 12-21 18:26, K10) a day or a time read in UTC where the page means the user's own
  ['RG63', 'getUTCDate() in app.js (clock, K10)', ['app.js', '\n;(function (d) { return d.getUTCDate(); })(new Date(0));\n'], 1],
  ['RG64', 'toISOString().slice(0, 10) for a day in app.js (clock, K10)', ['app.js', "\n;(function (d) { return d.toISOString().slice(0, 10); })(new Date(0));\n"], 1],
  ['RG65', 'the same marked // clock-ok: calendar → not counted', ['app.js', "\n;(function (d) { return d.getUTCFullYear(); })(new Date(0)); // clock-ok: calendar\n"], 0],
  ['RG66', 'toISOString() whole (a time with its zone, for a file) → not counted', ['app.js', "\n;(function (d) { return d.toISOString(); })(new Date(0));\n"], 0],
  ['RG25', 'a new Set() marked // cache-ok: dom → not counted', ['app.js', '\n;(function () { return new Set(); })(); // cache-ok: dom\n'], 0],
  ['RG26', 'a cache made through Bridge.fresh.derivedCache (stage 3) → not counted', ['app.js', "\n;(function (Bridge) { return Bridge.fresh.derivedCache('guard', { defs: true }); })({ fresh: { derivedCache: () => null } });\n"], 0],
  ['RG27', "store.set('qalc.…') outside persist (rawStores, K4)", ['app.js', "\n;(function (store) { store.set('qalc.guard', 1); })({ set() {} });\n"], 1],
  ['RG32', "store.set inside the method persist of the store (stage 3) → not counted", ['app.js', "\n;(function () { const store = { set() {}, persist(k, v) { store.set(k, v); } }; return store; })();\n"], 0],
  ['RG28', 'a shared state written after an await with no check of a generation (awaitWrites, K3)', ['app.js', "\n;(function () { async function guardLate() { await Bridge.send('user_defs'); P.guard = 1; } return guardLate; })();\n"], 1],
  ['RG29', 'the same with a check of its generation between them → not counted', ['app.js', "\n;(function () { async function guardLate() { const g = P.seqG; await Bridge.send('user_defs'); if (g !== P.seqG) return; P.guard = 1; } return guardLate; })();\n"], 0],
  // ((2.2.1, stage 2, K3) the counters made by hand that the rule latest did not see until then: named gen or job, x = (x || 0) + 1
  ['RG58', 'a generation counted by hand named gen (++fooGen) in app.js', ['app.js', '\n;(function () { let fooGen = 0; return ++fooGen; })();\n'], 1],
  ['RG59', 'a generation counted by hand as P.barJob = (P.barJob || 0) + 1 in app.js', ['app.js', '\n;(function (P) { return P.barJob = (P.barJob || 0) + 1; })({});\n'], 1],
  ['RG60', 'the same as x = x + 1 (fooSeq = fooSeq + 1) in app.js', ['app.js', '\n;(function () { let fooSeq = 0; fooSeq = fooSeq + 1; return fooSeq; })();\n'], 1],
  ['RG47', 'a sum that is not a counter (fooGen = barGen + 1, total = total + 1) → not counted', ['app.js', '\n;(function (barGen) { let fooGen = 0, total = 0; fooGen = barGen + 1; total = total + 1; return fooGen + total; })(1);\n'], 0],
  ['RG48', 'a generation of QalcCore.async.latest(lane) → not counted', ['app.js', "\n;(function (QalcCore) { const fooGen = QalcCore.async.latest('memory'); return fooGen.next(); })(window.QalcCore);\n"], 0],
  // ((2.2.1, stage 2) the mark of awaitWrites on the line where a function starts: that whole function, and no other
  ['RG49', 'RG28 with "// await-ok:" on the line where its function starts → not counted', ['app.js', "\n;(function () { async function guardLate() { // await-ok(1): runs alone (the guard's case)\n await Bridge.send('user_defs'); P.guard = 1; } return guardLate; })();\n"], 0],
  ['RG50', 'the same mark on another function → the write is still counted', ['app.js', "\n;(function () { function other() { return 1; } // await-ok: not this one\n async function guardLate() { await Bridge.send('user_defs'); P.guard = 1; } return [other, guardLate]; })();\n"], 1],
  ['RG51', 'the mark on the line of the await, not of the write → still counted', ['app.js', "\n;(function () { async function guardLate() {\n await Bridge.send('user_defs'); // await-ok: the wrong line\n P.guard = 1; } return guardLate; })();\n"], 1],
  // ((2.2.1, stage 2) lateWrites: not on what a call gives back; the mark on the line where the function starts
  ['RG52', 'lateWrites: pop() of split(…) after an await (a new array) → not counted', ['app.js', "\n;(function () { async function guardLate(r) { await Bridge.send('user_defs'); return String(r).split(' ').pop(); } return guardLate; })();\n"], 0],
  ['RG53', 'lateWrites: pop() of a shared array after an await → counted', ['app.js', "\n;(function () { async function guardLate() { await Bridge.send('user_defs'); return P.guardList.pop(); } return guardLate; })();\n"], 1],
  ['RG54', 'lateWrites: the same with "// await-ok:" on the line where its function starts → not counted', ['app.js', "\n;(function () { async function guardLate() { // await-ok(1): runs alone (the guard's case)\n await Bridge.send('user_defs'); return P.guardList.pop(); } return guardLate; })();\n"], 0],
  // ((2.2.1 stage 4a, K5) numCompare: a value compared or looked up as a Number (the reader on a line of its own, marked, so that only this
  // count can see it)
  ['RG67', 'a value compared as a Number (a === statVal(x)), the reader marked for numbers (numCompare, K5)', ['app.js', "\n;(function (a, x) { return a ===\n statVal(x); // num-ok: count\n })(1, '1');\n"], 1],
  ['RG68', 'a set asked with a Number (m.has(Number(k)), numCompare, K5)', ['app.js', "\n;(function (m, k) { return m.has(\n Number(k)); // num-ok: index\n })(window.guardSet, '1');\n"], 1],
  ['RG69', 'two decimals compared with QalcCore.numbers.decEq → not counted', ['app.js', "\n;(function (a, b) { return QalcCore.numbers.decEq(a, b); })('1', '1');\n"], 0],
  ['RG70', 'a base compared as a Number, marked on its line // num-ok: count → not counted', ['app.js', "\n;(function (h) { return Number(h.base) !== 10; // num-ok: count\n })({ base: 10 });\n"], 0],
  // ((2.2.1 stage 4, K7) exprRegex: a regular expression of its own that reads a name or a number
  ['RG71', 'a regular expression that reads a name (exprRegex, K7)', ['app.js', "\n;(function (s) { return /[\\p{L}_][\\p{L}\\p{N}_]*/u.test(s); })('a');\n"], 1],
  ['RG72', 'the same marked // regex-ok: on its line → not counted', ['app.js', "\n;(function (s) { return /[\\p{L}_][\\p{L}\\p{N}_]*/u.test(s); })('a'); // regex-ok: the guard's case\n"], 0],
  // ((2.2.1, T2b-6, the reviewer 12-22 09:14) the mark await-ok on the line where a function starts lets the whole function go: it says how
  // many awaits the function has, so that one added later is seen (editDependents in applyHistEdit was not)
  ['RG76', 'await-ok(2) on a function with two awaits → not counted', ['app.js', "\n;(function () { async function guardOk() { // await-ok(2): the guard's case\nawait 1; P.guardA = 1; await 2; P.guardA = 2; } return guardOk; })();\n"], 0],
  ['RG77', 'an await added to it: await-ok(2) on a function with three (awaitWrites, K3)', ['app.js', "\n;(function () { async function guardOk() { // await-ok(2): the guard's case\nawait 1; P.guardA = 1; await 2; P.guardA = 2; await 3; P.guardA = 3; } return guardOk; })();\n"], 1],
  ['RG78', 'an await taken out of it: await-ok(2) on a function with one', ['app.js', "\n;(function () { async function guardOk() { // await-ok(2): the guard's case\nawait 1; P.guardA = 1; } return guardOk; })();\n"], 1],
  ['RG79', 'await-ok with no number on the line where an async function starts', ['app.js', "\n;(function () { async function guardOk() { // await-ok: the guard's case\nawait 1; P.guardA = 1; await 2; P.guardA = 2; } return guardOk; })();\n"], 1],
  ['RG80', 'await-ok(1) on a function with one await, and an async function in it with its own → its own is not in the number', ['app.js', "\n;(function () { async function guardOk() { // await-ok(1): the guard's case\nawait 1; P.guardA = 1; const inner = async () => { await 2; }; P.guardB = inner; } return guardOk; })();\n"], 0],
  // ((2.2.1, T4 of appendix C) testTree: a new test of tests/refactor that reads the working folder, not the tree it is given (R3 of
  // handoff/reviews/qcalc-impl2-221.md: "fails before the fix" was then checked on the tree of now)
  ['RG73', 'a new test of tests/refactor that reads the working folder (path.resolve(\'app/assets\')) (testTree, T4)', ['tests/refactor/guard-new.cjs', "'use strict';\nconst path = require('node:path');\nconst root = path.resolve('app/assets');\n"], 1],
  ['RG74', 'the same test taking its tree from tests/lib/tree.cjs (treeOf) → not counted', ['tests/refactor/guard-new.cjs', "'use strict';\nconst { treeOf } = require('../lib/tree.cjs');\nconst root = treeOf().at('app/assets');\n"], 0],
  ['RG75', 'a tool of the tests that reads no tree, marked // tree-ok: → not counted', ['tests/refactor/guard-tool.mjs', "// tree-ok: the guard's tool, it reads no tree\nexport const x = 1;\n"], 0],
  // ((2.2.1, T8 of appendix D) the app's Java
  ['RGJ1', 'Java: a catch with nothing in it, not even why (javaCatches, T6)', ['app/src/Guard.java', 'class Guard { void f() { try { g(); } catch (Exception e) {\n    }\n } void g() { } }\n'], 1],
  ['RGJ2', 'Java: the same with why, and a time marked // clock-ok: → not counted', ['app/src/Guard.java', 'class Guard { long f() { try { g(); } catch (Exception e) {\n // (nothing to do)\n }\n return System.currentTimeMillis(); // clock-ok: a name\n } void g() { } }\n'], 0],
  ['RGJ3', 'Java: the time of day for how long something takes (javaClock)', ['app/src-ar/Guard.java', 'class Guard { long f() {\n return System.currentTimeMillis() + 500;\n } }\n'], 1],
  // ((2.2.1, T8 of appendix D) the same faults written in the tools' and the drawing's own scripts: until then only app.js was counted
  ['RG90', 'a request with preview: false in a tool (effects, it-la.js)', ['it-la.js', "\n;(function (A) { return A.Bridge.send('set_ans', { expr: 'x', preview: false }); });\n"], 1],
  ['RG91', "store.persist of a tool → not counted; A.store.set in it → counted (rawStores, ar.js)", ['ar.js', "\n;(function (A) { A.store.set('qalc.guard', 1); });\n"], 1],
  ['RG92', 'the same with A.store.persist → not counted', ['ar.js', "\n;(function (A) { A.store.persist('qalc.guard', 1); });\n"], 0],
  ['RG93', "A.Bridge.send('calc') in a tool (engine, it-emb.js)", ['it-emb.js', "\n;(function (A) { return A.Bridge.send('calc', {}); });\n"], 1],
  ['RG94', 'a Map of answers kept at the top of a tool (caches, it-ml.js)', ['it-ml.js', '\n;(function () { const guardKept = new Map(); return (k) => guardKept.get(k); })();\n'], 1],
  ['RG95', 'a Set for the work of one call of a tool → not counted', ['it-ml.js', '\n;(function () { return function (xs) { const seen = new Set(); return xs.filter((x) => !seen.has(x) && seen.add(x)); }; })();\n'], 0],
  ['RG96', 'a shared state written after an await in a tool, no check (awaitWrites, it-sys.js)', ['it-sys.js', '\n;(function (U) { return async function guardLate() { const r = await Promise.resolve(1); U.guard = r; }; })({});\n'], 1],
  ['RG97', 'a generation counted by hand in a tool (latest, ar.js)', ['ar.js', '\n;(function () { let fooSeq = 0; return () => ++fooSeq; })();\n'], 1],
  ['RG98', 'the time read without the clock in a tool (clock, ar.js)', ['ar.js', '\n;(function () { return Date.now(); });\n'], 1],
  ['RG99', 'an expression read by a regular expression of its own in a tool (exprRegex, it-la.js)', ['it-la.js', "\n;(function (t) { return /[\\p{L}_]+/u.exec(t); });\n"], 1],
  ['RG100', 'localStorage written by a tool (rawStorage, mathview.js)', ['mathview.js', "\n;(function () { localStorage.setItem('qalc.guard', '1'); });\n"], 1],
  ['RG101', 'a value compared as a Number in a tool (numCompare, it-test.js)', ['it-test.js', "\n;(function (a) { return Number(a) === 1; // num-ok: none\n});\n"], 1],
  ['RG121', 'a NaN of its own in a tool (toolNaN, it-la.js)', ['it-la.js', "\n;(function (a) { return a ? 1 : NaN; });\n"], 1],
  ['RG122', 'Number.isNaN in a tool (toolNaN, it.js)', ['it.js', "\n;(function (a) { return Number.isNaN(a); });\n"], 1],
  ['RG123', 'a NaN in the tool about the computer\'s numbers (it-num.js), and one marked none-ok: not counted', ['it-num.js', "\n;(function (a) { return a ? 1 : NaN; });\n"], 0],
  ['RG700', 'a number typed taken as a JavaScript number by a tool (realIns, it-mgmt.js)', ['it-mgmt.js', "\n;(function (realIn) { return realIn('1', 'x'); });\n"], 1],
  // ((2.2.1, M4-4) the settings of a value's request
  ['RG102', 'a tool that asks with the settings of the calculator (A.engineOpts()) (looseOpts, it-emb.js)', ['it-emb.js', "\n;(function (A) { return Object.assign(A.engineOpts(), { base: 10 }); });\n"], 1],
  ['RG103', 'a value read by the page with no max_decimals (looseOpts, app.js)', ['app.js', "\n;(function (engineOpts) { return Object.assign(engineOpts(), { approx: 'approx', grouping: false }); });\n"], 1],
  ['RG105', 'a calculation asked with the bare settings, { expr, opts: engineOpts() } (looseOpts, app.js)', ['app.js', "\n;(function (engineOpts) { return { expr: '1/3', opts: engineOpts(), timeout: 1 }; });\n"], 1],
  ['RG104', 'engineOpts.value, .tool, and .shown marked // shown-only: → not counted', ['app.js', "\n;(function (engineOpts) { return [engineOpts.value({ grouping: false }), engineOpts.tool({ precision: 6 }),\n { expr: '1/3', opts: engineOpts.shown({ grouping: false }) }]; }); // shown-only: a label\n"], 0],
  // ((2.2.1, refactor/result-value-221, D-126) an answer kept in the history says its form and its value
  ['RG110', 'an answer kept with no value said (results, app.js)', ['app.js', "\n;(function (keepResult) { keepResult({ expr: '1/3', shown: '0.3' }); });\n"], 1],
  ['RG111', 'an answer kept with no form said, or both (results, app.js)', ['app.js', "\n;(function (resultSheet) { resultSheet({ title: 'a', expr: '1/3', shown: '0.3', engine: '0.3', value: { ask: '1/3' } }); });\n"], 1],
  ['RG112', 'as before, by position (results, app.js)', ['app.js', "\n;(function (resultSheet) { resultSheet('a', '1/3', '0.3'); });\n"], 1],
  ['RG113', 'asShown with no why, or value: undefined (results, app.js)', ['app.js', "\n;(function (keepResult) { keepResult({ expr: '1', shown: '1', value: { asShown: '' } }); });\n"], 1],
  ['RG113b', 'by position from the script of a tool (results, cad.js; fix/result-callers-221)', ['cad.js', "\n;(function (A) { A.resultSheet('a', '1/3', '0.3', undefined, undefined, undefined, 'n'); });\n"], 1],
  ['RG114', 'form and value said → not counted', ['app.js', "\n;(function (keepResult) { keepResult({ expr: '1/3', engine: '0.3', value: { ask: '1/3' } }); keepResult({ expr: '1', shown: '1', value: { input: '1' } }); });\n"], 0],
  ['RG115', 'a value asked in base 10 with the decimal places of the calculator (mixedOpts, app.js)', ['app.js', "\n;(function (engineOpts) { return Object.assign(engineOpts(), { base: 10 }); });\n"], 1],
  ['RG116', 'the same marked digits-ok only (mixedOpts, app.js)', ['app.js', "\n;(function (engineOpts) { return Object.assign(engineOpts(), { grouping: false, base: 10 }); }); // digits-ok: as shown\n"], 1],
  ['RG117', 'marked // shown-only: → not counted', ['app.js', "\n;(function (engineOpts) { return engineOpts.shown({ fraction: 'decimal' }); }); // shown-only: a label\n"], 0],
  ['RG143', 'one more answer whose number shown is its value (asShown, app.js)', ['app.js', "\n;(function (keepResult) { keepResult({ expr: '1/3', shown: '0.3', value: { asShown: 'the digits chosen' } }); });\n"], 1],
  // ((2.2.1, refactor/calculus-sweep-221) varRegex: a pattern of its own for where a variable stands
  ['RG140', 'a pattern that looks for x in an expression (varRegex, app.js)', ['app.js', "\n;(function (s) { return /(^|[^\\p{L}_])x(?![\\p{L}\\p{Nd}_])/u.test(s); // regex-ok: the guard's case\n })('x');\n"], 1],
  ['RG141', 'a pattern with the letter put into it (varRegex, it.js)', ['it.js', "\n;(function (s, v) { return new RegExp('(^|[^A-Za-z])' + v + '(?![A-Za-z0-9_])').test(s); // regex-ok: the guard's case\n });\n"], 1],
  ['RG142', 'the first marked // var-ok: → not counted', ['app.js', "\n;(function (s) { return /(^|[^\\p{L}_])x(?![\\p{L}\\p{Nd}_])/u.test(s); // regex-ok: the guard's case // var-ok: the guard's case\n })('x');\n"], 0],
  ['RG118', 'a calculation asked as shown with no why (bareOpts, app.js)', ['app.js', "\n;(function (engineOpts) { return { expr: '1/3', opts: engineOpts.shown(), timeout: 1 }; });\n"], 1],
  ['RG119', 'the settings of the calculator themselves (bareOpts, app.js)', ['app.js', "\n;(function (engineOpts) { const o = engineOpts(); return o; });\n"], 1],
  ['RG120', 'a value asked as shown in base 10 (mixedOpts, app.js)', ['app.js', "\n;(function (engineOpts) { const o = engineOpts.shown({ base: 10 }); return o; });\n"], 1],
];
// ((2.2.1, T3 of appendix C, M4) no number of cases to write again with each case: every id once, and at least FLOOR cases (raised on
// purpose, not with each case added; two branches that each add cases no longer clash here)
const FLOOR = 81;
// (--ids: only those two, no run: the job "merged" of CI)
if (process.argv.includes('--ids')) {
  const twice0 = cases.map((c) => c[0]).filter((id, i, a) => a.indexOf(id) !== i);
  console.log(cases.length + ' cases' + (twice0.length ? ', ids twice: ' + twice0.join(', ') : ', every id once'));
  process.exit(twice0.length || cases.length < FLOOR ? 1 : 0);
}
const dir = mkdtempSync(join(tmpdir(), 'ratchet-guard-'));
const fails = [];
// ((2.2.1, D-096) the cases run side by side, as many at once as the computer has cores: each has its own copy and its own run of the
// ratchet, so the result is the same; the lines are printed in the order of the cases. 63 cases one after another took 11 min 26 s on CI)
const run = (id, what, change, want) => new Promise((done) => {
  const a = join(dir, id, 'app', 'assets');
  mkdirSync(a, { recursive: true });
  for (const f of readdirSync(src)) if (f.endsWith('.js')) copyFileSync(join(src, f), join(a, f));
  // ((T4) the tests of tests/refactor, for testTree)
  const t = join(dir, id, 'tests', 'refactor');
  mkdirSync(t, { recursive: true });
  for (const f of readdirSync(join(root, 'tests', 'refactor'))) if (/\.(c|m)?js$/.test(f)) copyFileSync(join(root, 'tests', 'refactor', f), join(t, f));
  // (a change: [file, text added at its end], or a list of them; a file of app/assets, or tests/… and app/… from the top of the copy, new or not)
  for (const [f, t] of change ? (Array.isArray(change[0]) ? change : [change]) : []) {
    const p = /^(tests|app)\//.test(f) ? join(dir, id, f) : join(a, f);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, (existsSync(p) ? readFileSync(p, 'utf8') : '') + t);
  }
  const p = spawn(process.execPath, [tool], { env: Object.assign({}, process.env, { QCALC_REPO: join(dir, id) }) });
  let out = '';
  p.stdout.on('data', (d) => { out += d; });
  p.stderr.on('data', (d) => { out += d; });
  p.on('close', (status) => { rmSync(join(dir, id), { recursive: true, force: true }); done({ id, what, want, status, out }); });
});
try {
  const results = new Array(cases.length);
  let next = 0;
  const worker = async () => { while (next < cases.length) { const i = next++; results[i] = await run(...cases[i]); } };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(availableParallelism(), cases.length)) }, worker));
  for (const { id, what, want, status, out } of results) {
    const ok = status === want;
    console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + ' → exit ' + status + ' (want ' + want + ')');
    if (!ok) { fails.push(id); console.log(out); }
  }
} finally { rmSync(dir, { recursive: true, force: true }); }
console.log((cases.length - fails.length) + ' passed, ' + fails.length + ' failed');
const twice = cases.map((c) => c[0]).filter((id, i, a) => a.indexOf(id) !== i);
if (twice.length) console.log('ids twice: ' + twice.join(', '));
if (cases.length < FLOOR) console.log('fewer cases than ' + FLOOR + ': ' + cases.length);
process.exit(fails.length || twice.length || cases.length < FLOOR ? 1 : 0);
