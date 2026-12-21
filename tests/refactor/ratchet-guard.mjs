// The ratchet refuses what it should (R1): a copy of app/assets in a temporary folder, changed one way at a time, checked by
// core/tools/ratchet.mjs against the committed limits. Exit 0 only when every case gives the exit code it should.
// Usage: node tests/refactor/ratchet-guard.mjs [checkout]
import { mkdtempSync, mkdirSync, readdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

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
  ['RG23', 'the same request inside a function commit → not counted', ['app.js', "\n;(function () { function commit() { return Bridge.send('set_ans', { store: true }); } return commit; })();\n"], 0],
  ['RG24', 'a new Map() made outside the registry of kept answers (caches, K4)', ['app.js', '\n;(function () { return new Map(); })();\n'], 1],
  ['RG25', 'a new Set() marked // cache-ok: dom → not counted', ['app.js', '\n;(function () { return new Set(); })(); // cache-ok: dom\n'], 0],
  ['RG26', 'a new Map() made through QalcCore.engine.defCache → not counted', ['app.js', '\n;(function (QalcCore) { return QalcCore.engine.defCache(new Map()); })({ engine: { defCache: (m) => m } });\n'], 0],
  ['RG27', "store.set('qalc.…') outside persist (rawStores, K4)", ['app.js', "\n;(function (store) { store.set('qalc.guard', 1); })({ set() {} });\n"], 1],
  ['RG28', 'a shared state written after an await with no check of a generation (awaitWrites, K3)', ['app.js', "\n;(function () { async function guardLate() { await Bridge.send('user_defs'); P.guard = 1; } return guardLate; })();\n"], 1],
  ['RG29', 'the same with a check of its generation between them → not counted', ['app.js', "\n;(function () { async function guardLate() { const g = P.seqG; await Bridge.send('user_defs'); if (g !== P.seqG) return; P.guard = 1; } return guardLate; })();\n"], 0],
  // ((2.2.1, stage 2, K3) the counters made by hand that the rule latest did not see until then: named gen or job, x = (x || 0) + 1
  ['RG30', 'a generation counted by hand named gen (++fooGen) in app.js', ['app.js', '\n;(function () { let fooGen = 0; return ++fooGen; })();\n'], 1],
  ['RG31', 'a generation counted by hand as P.barJob = (P.barJob || 0) + 1 in app.js', ['app.js', '\n;(function (P) { return P.barJob = (P.barJob || 0) + 1; })({});\n'], 1],
  ['RG32', 'the same as x = x + 1 (fooSeq = fooSeq + 1) in app.js', ['app.js', '\n;(function () { let fooSeq = 0; fooSeq = fooSeq + 1; return fooSeq; })();\n'], 1],
  ['RG33', 'a sum that is not a counter (fooGen = barGen + 1, total = total + 1) → not counted', ['app.js', '\n;(function (barGen) { let fooGen = 0, total = 0; fooGen = barGen + 1; total = total + 1; return fooGen + total; })(1);\n'], 0],
  ['RG34', 'a generation of QalcCore.async.latest(lane) → not counted', ['app.js', "\n;(function (QalcCore) { const fooGen = QalcCore.async.latest('memory'); return fooGen.next(); })(window.QalcCore);\n"], 0],
  // ((2.2.1, stage 2) the mark of awaitWrites on the line where a function starts: that whole function, and no other
  ['RG35', 'RG28 with "// await-ok:" on the line where its function starts → not counted', ['app.js', "\n;(function () { async function guardLate() { // await-ok: runs alone (the guard's case)\n await Bridge.send('user_defs'); P.guard = 1; } return guardLate; })();\n"], 0],
  ['RG36', 'the same mark on another function → the write is still counted', ['app.js', "\n;(function () { function other() { return 1; } // await-ok: not this one\n async function guardLate() { await Bridge.send('user_defs'); P.guard = 1; } return [other, guardLate]; })();\n"], 1],
  ['RG37', 'the mark on the line of the await, not of the write → still counted', ['app.js', "\n;(function () { async function guardLate() {\n await Bridge.send('user_defs'); // await-ok: the wrong line\n P.guard = 1; } return guardLate; })();\n"], 1],
];
const dir = mkdtempSync(join(tmpdir(), 'ratchet-guard-'));
const fails = [];
try {
  for (const [id, what, change, want] of cases) {
    const a = join(dir, id, 'app', 'assets');
    mkdirSync(a, { recursive: true });
    for (const f of readdirSync(src)) if (f.endsWith('.js')) copyFileSync(join(src, f), join(a, f));
    // (a change: [file, text added at its end], or a list of them)
    for (const [f, t] of change ? (Array.isArray(change[0]) ? change : [change]) : []) writeFileSync(join(a, f), readFileSync(join(a, f), 'utf8') + t);
    const r = spawnSync(process.execPath, [tool], { env: Object.assign({}, process.env, { QCALC_REPO: join(dir, id) }), encoding: 'utf8' });
    const ok = r.status === want;
    console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + ' → exit ' + r.status + ' (want ' + want + ')');
    if (!ok) { fails.push(id); console.log(r.stdout + r.stderr); }
  }
} finally { rmSync(dir, { recursive: true, force: true }); }
console.log((cases.length - fails.length) + ' passed, ' + fails.length + ' failed');
process.exit(fails.length || cases.length !== 29 ? 1 : 0);
