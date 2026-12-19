// The ratchets of the refactoring (R1, refactor-design.md version 7 §9.2 and §9.3): counts that may go down and may not go up.
// Read with the TypeScript parser (the syntax tree, not the text), on the scripts of the page that are QCalc's own (not KaTeX,
// MathLive, MathJax, Filament, OpenCASCADE, the generated qalc-core.js or licenses.js).
//   numbers   the places where a value becomes a JavaScript Number: Number(…), parseFloat, parseInt, a unary +, .toFixed(…), and the
//             old readers and writers of a Number (exprNum, boxNum, boxAmount, statVal, numOf; approxExpr, which writes a value worked out
//             in floating point in exprNum's place, 2.2.0 D-060【３】; statPlain until 2.2.0). A place marked on its line with
//             "// num-ok: draw|count|index|approx" (a Number for drawing, a count, an index, a value marked approximate) is not counted.
//   syntax    ?. , ?? and # (private names): 0 in every file (the level of app.js, design-review-2 #2; the WebView of Android 7 and 8).
//   shared    the uses in app.js of the settings shared by every function (S, NF, commaMode, §5 row 1 of the design): code moved to
//             take a SettingsSnapshot (core/src/settings.ts) passed in makes it go down (one count for the three together).
//   stores    the changes of the list of the history outside its one writer histStore (R2, §5.2 row 4): history = …, and
//             history.push, splice, unshift, pop, shift, sort, reverse, fill, copyWithin. 0, and it stays 0.
//   latest    the generations counted by hand in app.js (R3, §5.2 row 5): ++x, x++, x += 1 of a name or a property ending in "seq" or
//             "Seq" (cadSeq, U.seq …). Code moved to QalcCore.async.latest makes it go down.
//   clock     the time read in app.js without the clock (R5): Date.now() and new Date() with nothing in it. 0, and it stays 0 (the
//             page reads the time through clock.now() and clock.date(), QalcCore.clock).
//   engine    the questions of app.js to the engine that do not go through the gate of the tools, askEngine (2.2.0, D-056 EngineGate):
//             Bridge.send('calc', …) outside askEngine. Code moved to askEngine (or to a helper that uses it) makes it go down.
//   orphans   the translations (the page's file and the tools' file of each of the 8 languages) whose English is no text of QCalc's
//             scripts any more: left when an English text was changed or its code taken out (2.2.0, design-review-20261214 #6). With
//             "texts", a changed English text stops CI until its translations follow it.
//   texts     the English texts of tr(…) and trf(…) in app.js with no translation in a language (the page's file and the tools' file
//             together): one count for each of the 8 languages of the files. ((2.2.0, D-060【１】) the first string of a call is the ID of
//             its sentence, and the files are keyed by it; a key chosen by a condition (a ? 'x' : 'y') counts both.)
//   tools     the texts of the tools' scripts (it*.js, cad.js, ar.js, tech.js) with no translation in a language: every ID of a sentence
//             written as a string in them (the ID of a call, of a table of names, one chosen by a condition), but the IDs of a text with
//             no word to translate ('?'). 0, and it stays 0 (2.2.0, fix/tool-texts: 34 texts of the tools had none in any language,
//             as no check saw them: err() of it-trace, the table of names of cad.js, the look of it.js chosen by a condition).
// Usage: node core/tools/ratchet.mjs            check against core/tools/ratchet-limits.json; exit 1 when a count went up
//        node core/tools/ratchet.mjs --update   write the counts of now as the new limits (only when none went up; the first time, when
//                                               there is no limits file, any count but syntax)
//        node core/tools/ratchet.mjs --list numbers app.js   the places counted, one a line (to choose what to move next)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const repo = process.env.QCALC_REPO || join(here, '..', '..');
const ts = createRequire(join(here, '..', '..', 'package.json'))('typescript');
const ASSETS = join(repo, 'app', 'assets');
const LIMITS = join(here, 'ratchet-limits.json');
const args = process.argv.slice(2);

// QCalc's own scripts of the page (the generated core and the list of licences are checked where they are made)
const OWN = readdirSync(ASSETS).filter((f) => f.endsWith('.js') && !/^i18n-/.test(f) && f !== 'qalc-core.js' && f !== 'licenses.js').sort();
// ((2.2.0, D-060【３】) statPlain is not counted any more: since refactor/field-policy it gives the decimal typed as a text (readAmount, no
// Number in it), which is what an expression wants; statVal, the Number of it, is counted)
const NUM_READERS = new Set(['exprNum', 'approxExpr', 'boxNum', 'boxAmount', 'statVal', 'numOf']);
const MARK = /\/\/\s*num-ok:\s*(draw|count|index|approx)\b/;

function parse(file) {
  const text = readFileSync(join(ASSETS, file), 'utf8');
  return { text, lines: text.split('\n'), sf: ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS) };
}

function scan(file) {
  const { lines, sf } = parse(file);
  const nums = [], syntax = [];
  const lineOf = (n) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
  const addNum = (n, what) => { const l = lineOf(n); if (!MARK.test(lines[l])) nums.push({ line: l + 1, what }); };
  const calleeName = (e) => (ts.isIdentifier(e) ? e.text : ts.isPropertyAccessExpression(e) && ts.isIdentifier(e.expression) && e.expression.text === 'Number' ? 'Number.' + e.name.text : '');
  (function walk(n) {
    if (ts.isCallExpression(n)) {
      const c = calleeName(n.expression);
      if (c === 'Number' || c === 'parseFloat' || c === 'parseInt' || c === 'Number.parseFloat' || c === 'Number.parseInt') addNum(n, c);
      else if (NUM_READERS.has(c)) addNum(n, c);
      else if (ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === 'toFixed') addNum(n, '.toFixed');
      if (n.questionDotToken) syntax.push({ line: lineOf(n) + 1, what: '?.' });
    } else if (ts.isPrefixUnaryExpression(n) && n.operator === ts.SyntaxKind.PlusToken) addNum(n, 'unary +');
    if ((ts.isPropertyAccessExpression(n) || ts.isElementAccessExpression(n)) && n.questionDotToken) syntax.push({ line: lineOf(n) + 1, what: '?.' });
    if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken) syntax.push({ line: lineOf(n) + 1, what: '??' });
    if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.QuestionQuestionEqualsToken) syntax.push({ line: lineOf(n) + 1, what: '??=' });
    if (n.kind === ts.SyntaxKind.PrivateIdentifier) syntax.push({ line: lineOf(n) + 1, what: '#' });
    ts.forEachChild(n, walk);
  })(sf);
  return { nums, syntax };
}

// ((2.2.0, M2 of review/coordinator-220) a text written in the script: a string, or strings joined with + (tr('All calculations … ' +
// 'Expressions …', …) of the page About); null for anything else. Until then only one string was seen: the paragraph About, two strings
// joined, was counted an orphan in the 8 languages and its translations taken out (refactor/i18n-orphans), and as no English of tr()
// it was not counted by "texts" either)
function textOf(n) {
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
  if (ts.isParenthesizedExpression(n)) return textOf(n.expression);
  if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const a = textOf(n.left), b = a === null ? null : textOf(n.right);
    return a === null || b === null ? null : a + b;
  }
  return null;
}

// the English texts of tr('…', '…') and trf('…', '…', …) in app.js (a literal first argument, or literals joined with +; a text built at
// run time is not seen)
function trKeys() {
  const { sf } = parse('app.js');
  const keys = new Set();
  (function walk(n) {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && (n.expression.text === 'tr' || n.expression.text === 'trf') && n.arguments.length >= 2) {
      for (const t of textsOf(n.arguments[0])) keys.add(t);
    }
    ts.forEachChild(n, walk);
  })(sf);
  return keys;
}

// the texts a key can be: a text (textOf), or both texts of a condition (a ? 'x' : 'y', in brackets too, one inside another)
function textsOf(n) {
  if (ts.isParenthesizedExpression(n)) return textsOf(n.expression);
  if (ts.isConditionalExpression(n)) return textsOf(n.whenTrue).concat(textsOf(n.whenFalse));
  const t = textOf(n);
  return t === null ? [] : [t];
}

// ((2.2.0, fix/tool-texts) the IDs of the sentences of the tools' scripts that need a translation: every ID written as a string in them,
// wherever it is (a call T, TF, TC, SetErr, err; a table of names [ID, English, 日本語]; a condition choosing one), but those of a text
// with no word in it ('?': its English, written after the ID, has no two letters)
const ID_RE = /^t\.[a-z0-9-]+\.[0-9a-f]{6}$/, TOOLS = /^(it(-[a-z0-9]+)?|cad|ar|tech)\.js$/;
function toolIds() {
  const english = new Map(), all = new Set();
  for (const f of OWN.filter((x) => TOOLS.test(x))) {
    const { sf } = parse(f);
    (function walk(n) {
      if (ts.isStringLiteral(n) && ID_RE.test(n.text)) all.add(n.text);
      const list = ts.isCallExpression(n) ? n.arguments : ts.isArrayLiteralExpression(n) ? n.elements : null;
      if (list) for (let i = 0; i + 1 < list.length; i++) {
        const id = textOf(list[i]), en = id !== null && ID_RE.test(id) ? textOf(list[i + 1]) : null;
        if (en !== null) english.set(id, en);
      }
      ts.forEachChild(n, walk);
    })(sf);
  }
  return [...all].filter((id) => !english.has(id) || /[A-Za-z]{2}/.test(english.get(id))).sort();
}

// the uses of the shared settings in app.js: S, NF, commaMode as names read or written (not as property names, not where declared)
const SHARED = new Set(['S', 'NF', 'commaMode']);
function sharedUses() {
  const { sf } = parse('app.js');
  const out = {};
  for (const k of SHARED) out[k] = [];
  (function walk(n) {
    if (ts.isIdentifier(n) && SHARED.has(n.text)) {
      const p = n.parent;
      const isName = (ts.isPropertyAccessExpression(p) && p.name === n) || ((ts.isPropertyAssignment(p) || ts.isMethodDeclaration(p) || ts.isPropertyDeclaration(p)) && p.name === n) || (ts.isVariableDeclaration(p) && p.name === n) || (ts.isParameter(p) && p.name === n) || ts.isBindingElement(p);
      if (!isName) out[n.text].push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.text });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}

// the writes of the list of the history outside histStore (its object in app.js)
const MUTATORS = new Set(['push', 'splice', 'unshift', 'pop', 'shift', 'sort', 'reverse', 'fill', 'copyWithin']);
function storeWrites() {
  const { sf } = parse('app.js');
  let inside = null;
  (function find(n) { if (!inside && ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === 'histStore' && n.initializer) inside = n.initializer; else ts.forEachChild(n, find); })(sf);
  const out = [];
  (function walk(n) {
    if (inside && n === inside) return;
    const at = () => ({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 60) });
    if (ts.isBinaryExpression(n) && n.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && n.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
      const l = n.left;
      if ((ts.isIdentifier(l) && l.text === 'history') || (ts.isPropertyAccessExpression(l) && ts.isIdentifier(l.expression) && l.expression.text === 'history' && l.name.text === 'length') || (ts.isElementAccessExpression(l) && ts.isIdentifier(l.expression) && l.expression.text === 'history')) out.push(at());
    }
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && ts.isIdentifier(n.expression.expression) && n.expression.expression.text === 'history' && MUTATORS.has(n.expression.name.text)) out.push(at());
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}

// the generations counted by hand in app.js: ++ or += 1 on a name or property ending in seq
function handSeq() {
  const { sf } = parse('app.js');
  const out = [];
  const isSeq = (e) => (ts.isIdentifier(e) && /seq$/i.test(e.text)) || (ts.isPropertyAccessExpression(e) && /seq$/i.test(e.name.text));
  (function walk(n) {
    const hit = ((ts.isPrefixUnaryExpression(n) || ts.isPostfixUnaryExpression(n)) && n.operator === ts.SyntaxKind.PlusPlusToken && isSeq(n.operand))
      || (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusEqualsToken && isSeq(n.left));
    if (hit) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 40) });
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}

// the time read without the clock in app.js
function rawTime() {
  const { sf } = parse('app.js');
  const out = [];
  (function walk(n) {
    const isNow = ts.isCallExpression(n) && n.arguments.length === 0 && ts.isPropertyAccessExpression(n.expression) && ts.isIdentifier(n.expression.expression) && n.expression.expression.text === 'Date' && n.expression.name.text === 'now';
    const isNew = ts.isNewExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'Date' && (!n.arguments || n.arguments.length === 0);
    if (isNow || isNew) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: isNow ? 'Date.now()' : 'new Date()' });
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}

// ((2.2.0, D-056 【１】 EngineGate) the questions of app.js to the engine that do not go through the gate of the tools (askEngine):
// Bridge.send('calc', …) outside the function askEngine
function rawAsks() {
  const { sf } = parse('app.js');
  const out = [];
  (function walk(n, inGate) {
    const gate = inGate || (ts.isFunctionDeclaration(n) && !!n.name && n.name.text === 'askEngine');
    const hit = ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && ts.isIdentifier(n.expression.expression) && n.expression.expression.text === 'Bridge'
      && n.expression.name.text === 'send' && n.arguments.length > 0 && ts.isStringLiteral(n.arguments[0]) && n.arguments[0].text === 'calc';
    if (hit && !gate) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: "Bridge.send('calc')" });
    ts.forEachChild(n, (c) => walk(c, gate));
  })(sf, false);
  return out;
}

function translations() {
  const langs = readdirSync(ASSETS).map((f) => /^i18n-([A-Za-z-]+?)\.js$/.exec(f)).filter((m) => m && !/-tools$/.test(m[1])).map((m) => m[1]).sort();
  const out = {};
  for (const lang of langs) {
    const ctx = { window: {} };
    vm.createContext(ctx);
    vm.runInContext(readFileSync(join(ASSETS, 'i18n-' + lang + '.js'), 'utf8'), ctx, { filename: 'i18n-' + lang + '.js' });
    let tools = {};
    try { vm.runInContext(readFileSync(join(ASSETS, 'i18n-' + lang + '-tools.js'), 'utf8'), ctx); tools = ctx.window.QCALC_I18N_TOOLS[lang](); } catch (e) { tools = {}; }
    const page = ctx.window.QCALC_I18N[lang]().texts || {};
    out[lang] = (k) => Object.prototype.hasOwnProperty.call(page, k) || Object.prototype.hasOwnProperty.call(tools, k);
    out[lang].keys = Object.keys(page).concat(Object.keys(tools));
  }
  return out;
}

// ((2.2.0, D-056 【２】, design-review-20261214 #6) every text written as a string in QCalc's own scripts (the English of tr() and trf(),
// and the texts passed to them through tables): a translation whose English is none of them is an orphan, left when the English was
// changed or its code taken out (the translation is then not used, and the new English has none: counted by "texts")
function literals() {
  const out = new Set();
  for (const f of OWN) {
    const { sf } = parse(f);
    (function walk(n) {
      const t = textOf(n); // (a string, and strings joined with +: the joined text too)
      if (t !== null) out.add(t);
      ts.forEachChild(n, walk);
    })(sf);
  }
  return out;
}

function measure() {
  const counts = { numbers: {}, syntax: {}, shared: {}, stores: {}, texts: {} }, places = { numbers: {}, syntax: {}, shared: {}, stores: {}, texts: {} };
  const rt = rawTime();
  counts.clock = { 'app.js': rt.length }; places.clock = { 'app.js': rt };
  const ra = rawAsks();
  counts.engine = { 'app.js': ra.length }; places.engine = { 'app.js': ra };
  const hs = handSeq();
  counts.latest = { 'app.js': hs.length }; places.latest = { 'app.js': hs };
  const sw = storeWrites();
  counts.stores['history'] = sw.length; places.stores['history'] = sw;
  // (one count for the three together: settingsNow, the one place that makes a snapshot, reads them all)
  const sh = sharedUses(), all = [].concat(...Object.values(sh)).sort((x, y) => x.line - y.line);
  counts.shared['app.js'] = all.length; places.shared['app.js'] = all;
  for (const f of OWN) {
    const s = scan(f);
    counts.numbers[f] = s.nums.length; places.numbers[f] = s.nums;
    counts.syntax[f] = s.syntax.length; places.syntax[f] = s.syntax;
  }
  const keys = [...trKeys()].sort(), has = translations(), lit = literals(), tids = toolIds();
  counts.orphans = {}; places.orphans = {}; counts.tools = {}; places.tools = {};
  for (const lang of Object.keys(has)) {
    const none = tids.filter((k) => !has[lang](k));
    counts.tools[lang] = none.length; places.tools[lang] = none.map((k) => ({ what: k }));
    const missing = keys.filter((k) => !has[lang](k));
    counts.texts[lang] = missing.length; places.texts[lang] = missing.map((k) => ({ what: k }));
    // (a word with its context, looked up first: "Step (trace)", "Edge (CAD)" (TC of it-trace.js, cad.js), the word and the context
    // both texts of the scripts)
    const ctxKey = (k) => { const m = /^(.+) \(([^()]+)\)$/.exec(k); return !!m && lit.has(m[1]) && lit.has(m[2]); };
    const orphans = has[lang].keys.filter((k) => !lit.has(k) && !ctxKey(k));
    counts.orphans[lang] = orphans.length; places.orphans[lang] = orphans.map((k) => ({ what: k }));
  }
  return { counts, places, keys: keys.length };
}

const m = measure();
if (args[0] === '--list') {
  const [, kind, name] = args;
  for (const p of (m.places[kind] || {})[name] || []) console.log((p.line ? p.line + '\t' : '') + p.what);
  process.exit(0);
}
let limits = null;
try { limits = JSON.parse(readFileSync(LIMITS, 'utf8')); } catch (e) { limits = null; }
// (the first time only: no limits file yet, --update writes the counts of now)
if (!limits && args[0] !== '--update') { console.error('ratchet: core/tools/ratchet-limits.json is missing'); process.exit(1); }
const first = !limits;
if (first) limits = {};
const up = [], down = [];
const ZERO = new Set(['syntax', 'stores', 'clock', 'tools']);
for (const kind of ['numbers', 'syntax', 'shared', 'stores', 'latest', 'clock', 'engine', 'texts', 'orphans', 'tools']) {
  for (const [name, n] of Object.entries(m.counts[kind])) {
    // a new file starts at 0 (a new file has no Number without a mark, no ?. ?? #, and a new language has every text)
    const lim = ZERO.has(kind) ? 0 : ((limits[kind] || {})[name] !== undefined ? limits[kind][name] : 0);
    if (n > lim) up.push(kind + ' ' + name + ': ' + n + ' > ' + lim + (ZERO.has(kind) ? ' (' + m.places[kind][name].slice(0, 12).map((p) => (p.line ? p.line + ' ' : '') + p.what).join(', ') + ')' : ''));
    else if (n < lim) down.push(kind + ' ' + name + ': ' + lim + ' → ' + n);
  }
}
const total = (k) => Object.values(m.counts[k]).reduce((a, b) => a + b, 0);
const summary = { numbers: total('numbers'), syntax: total('syntax'), shared: total('shared'), stores: total('stores'), latest: total('latest'), clock: total('clock'), engine: total('engine'), texts: total('texts'), orphans: total('orphans'), tools: total('tools'), trKeys: m.keys, files: OWN.length };
if (up.length && !(first && !up.some((u) => u.startsWith('syntax')))) {
  console.error('ratchet: went up (move the new place to the core, or mark it // num-ok: draw|count|index|approx when it is one of those; translate the new text):\n  ' + up.join('\n  '));
  console.error(JSON.stringify(summary));
  process.exit(1);
}
if (args[0] === '--update') {
  const out = { about: 'Limits of core/tools/ratchet.mjs: they may only go down (node core/tools/ratchet.mjs --update after a count went down).', numbers: m.counts.numbers, syntax: m.counts.syntax, shared: m.counts.shared, stores: m.counts.stores, latest: m.counts.latest, clock: m.counts.clock, engine: m.counts.engine, texts: m.counts.texts, orphans: m.counts.orphans };
  writeFileSync(LIMITS, JSON.stringify(out, null, 1) + '\n');
  console.log(JSON.stringify(Object.assign({ written: 'core/tools/ratchet-limits.json' }, summary)));
} else {
  if (down.length) console.log('ratchet: went down (run node core/tools/ratchet.mjs --update and commit the new limits):\n  ' + down.join('\n  '));
  console.log(JSON.stringify(Object.assign({ ratchet: 'ok' }, summary)));
}
