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
//   latest    the generations counted by hand in app.js (R3, §5.2 row 5): ++x, x++, x += 1 of a name or a property ending in "seq",
//             "gen" or "job" (any case: cadSeq, U.seq, commitGen, olderJob …), and x = (x || 0) + 1 or x = x + 1 of such a name (P.drawGen
//             = (P.drawGen || 0) + 1). 0 since 2.2.1 stage 2 (K3): a generation comes from QalcCore.async.latest(lane), whose lane is a
//             name of the table QalcCore.async.LANES (tests/refactor/async-lanes.cjs).
//   clock     the time read in app.js without the clock (R5): Date.now() and new Date() with nothing in it. 0, and it stays 0 (the
//             page reads the time through clock.now() and clock.date(), QalcCore.clock).
//   engine    the questions of app.js to the engine that do not go through the gate of the tools, askEngine (2.2.0, D-056 EngineGate):
//             Bridge.send('calc', …) outside askEngine ((2.2.1, stage 1) and Bridge.ask('calc', …) and Bridge.commit('calc', …): the two
//             ways of K2 are not a gate of the tools). Code moved to askEngine (or to a helper that uses it) makes it go down.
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
// The guards of stage 0 of the refactoring against the faults of 2.2.1 (handoff/plan/refactor-prevention-221.md §3; the owner's decision
// of 12-21 14:37: in CI with the counts of now as their limits, made to go down by stages 1 to 3):
//   effects     (K2) a request to the engine that may change something, written in app.js: an object with a preview that is not the
//               literal true or a store that is not the literal false (preview: false, store: true, preview: !x, store: keep …),
//               outside the one function that may (engineCommit, Bridge.commit of 0030; stage 1). A tool, the preview, a graph, a value
//               worked out again, the statistics or a CSV ask with Bridge.ask (WW-3, CN-1, CW-4, MK04 were such requests).
//   caches      (K4) a new Map() or new Set() in app.js that is not made through the registry of kept answers (QalcCore.engine.defCache,
//               later derivedCache) and not marked on its line "// cache-ok: <why>" (a table of the page's elements, a set of an
//               algorithm …): a kept answer that a change of a definition or a setting does not empty (WW-4, WW-5).
//   rawStores   (K4) store.set(…) in app.js outside the one writer of what is kept (persist, stage 3): a value kept without its kind and
//               its number format (WW-2, A15).
//   awaitWrites (K3) the functions of app.js that, after an await, write a shared state (a property of a name not their own, a name not
//               their own, the text or the value of an element) with no check of a generation (a condition with seq, gen, current,
//               stale, live, latest, alive) between the await and the write: a late answer can overwrite a newer operation (WW-1,
//               CW-2, CW-3, A9, A10). A list made from the syntax tree; marked "// await-ok: <why>" on the line of the write when the
//               write is right whatever came after, or on the line where the function starts when the whole function runs alone by its
//               making (stage 2, 2.2.1: a wait of a lane is checked with current(g) of QalcCore.async.latest(lane)).
// Usage: node core/tools/ratchet.mjs            check against core/tools/ratchet-limits.json; exit 1 when a count went up
//        node core/tools/ratchet.mjs --update   write the counts of now as the new limits (only when none went up; the first time, when
//                                               there is no limits file, any count but syntax)
//        node core/tools/ratchet.mjs --list numbers app.js   the places counted, one a line (to choose what to move next)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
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
const OWN = readdirSync(ASSETS).filter((f) => f.endsWith('.js') && !/^i18n-/.test(f) && !/^qalc-(?:core|tex|voice|words|phrases)\.js$/.test(f) && f !== 'licenses.js' && !/^app-[12]\.js$/.test(f)) /* (app-1 and app-2: app.js again, in two) */.sort();
// ((2.2.0, D-060【３】) statPlain is not counted any more: since refactor/field-policy it gives the decimal typed as a text (readAmount, no
// Number in it), which is what an expression wants; statVal, the Number of it, is counted)
const NUM_READERS = new Set(['exprNum', 'approxExpr', 'boxNum', 'boxAmount', 'statVal', 'numOf']);
const MARK = /\/\/\s*num-ok:\s*(draw|count|index|approx)\b/;

// ((2.2.1, T8 of appendix D of handoff/plan/refactor-prevention-221.md) the script the guards of the faults (K2 to K5, K7, K10) read:
// app.js, and each of the tools' and the drawing's own scripts in turn (SPREAD, in measure). Until then they counted app.js only, and the
// same fault written in it.js or cad.js passed
let FILE = 'app.js';
// (store, Bridge: the names of app.js, or the page's helpers given to a script: A.store, A.Bridge)
const isHelper = (e, name) => (ts.isIdentifier(e) && e.text === name) || (FILE !== 'app.js' && ts.isPropertyAccessExpression(e) && e.name.text === name);

// (each script read once: the kinds only look at its tree)
const PARSED = new Map();
function parse(file) {
  let p = PARSED.get(file);
  if (!p) {
    const text = readFileSync(join(ASSETS, file), 'utf8');
    p = { text, lines: text.split('\n'), sf: ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS) };
    PARSED.set(file, p);
  }
  return p;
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
  const { sf } = parse(FILE);
  const out = [];
  const NAME = /(?:seq|gen|job)$/i;
  const isSeq = (e) => (ts.isIdentifier(e) && NAME.test(e.text)) || (ts.isPropertyAccessExpression(e) && NAME.test(e.name.text));
  // ((2.2.1, stage 2) x = (x || 0) + 1 and x = x + 1: the counters the rule did not see until then (P.drawGen, U.pairSeq, Q3.seq))
  const strip = (e) => { while (ts.isParenthesizedExpression(e)) e = e.expression; return e; };
  const same = (a, b) => a.getText(sf) === b.getText(sf);
  const plusOne = (e, x) => {
    e = strip(e);
    if (!ts.isBinaryExpression(e) || e.operatorToken.kind !== ts.SyntaxKind.PlusToken || !ts.isNumericLiteral(strip(e.right)) || strip(e.right).text !== '1') return false;
    const l = strip(e.left);
    return same(l, x) || (ts.isBinaryExpression(l) && l.operatorToken.kind === ts.SyntaxKind.BarBarToken && same(strip(l.left), x));
  };
  (function walk(n) {
    const hit = ((ts.isPrefixUnaryExpression(n) || ts.isPostfixUnaryExpression(n)) && n.operator === ts.SyntaxKind.PlusPlusToken && isSeq(n.operand))
      || (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusEqualsToken && isSeq(n.left))
      || (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && isSeq(n.left) && plusOne(n.right, n.left));
    if (hit) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 40) });
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}

// the time read without the clock in app.js
function rawTime() {
  const { sf, lines } = parse(FILE);
  const out = [];
  (function walk(n) {
    const isNow = ts.isCallExpression(n) && n.arguments.length === 0 && ts.isPropertyAccessExpression(n.expression) && ts.isIdentifier(n.expression.expression) && n.expression.expression.text === 'Date' && n.expression.name.text === 'now';
    const isNew = ts.isNewExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'Date' && (!n.arguments || n.arguments.length === 0);
    if (isNow || isNew) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: isNow ? 'Date.now()' : 'new Date()' });
    // ((2.2.1, the review of 12-21 18:26, K10) a day or a time read in UTC where the page means the user's own: getUTC…() and
    // toISOString().slice(0, 10) ("today" was the day of UTC: before 9:00 in Tokyo, yesterday). A calendar worked out on UTC days on
    // purpose is marked // clock-ok: <why>; the local day is QalcCore.clock.localDay(clock.date())
    const call = ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) ? n.expression : null;
    const utc = !!call && /^getUTC[A-Za-z]+$/.test(call.name.text);
    const isoDay = !!call && call.name.text === 'slice' && ts.isCallExpression(call.expression) && ts.isPropertyAccessExpression(call.expression.expression)
      && call.expression.expression.name.text === 'toISOString' && n.arguments.length === 2 && n.arguments[0].getText(sf) === '0' && n.arguments[1].getText(sf) === '10';
    if (utc || isoDay) {
      const line = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
      if (!CLOCK_OK.test(lines[line - 1])) out.push({ line, what: utc ? call.name.text + '()' : 'toISOString().slice(0, 10)' });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
const CLOCK_OK = /\/\/\s*clock-ok:\s*\S/;

// ((2.2.0, D-056 【１】 EngineGate) the questions of app.js to the engine that do not go through the gate of the tools (askEngine):
// Bridge.send('calc', …) outside the function askEngine
function rawAsks() {
  const { sf } = parse(FILE);
  const out = [];
  (function walk(n, inGate) {
    const gate = inGate || (ts.isFunctionDeclaration(n) && !!n.name && n.name.text === 'askEngine');
    const hit = ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && isHelper(n.expression.expression, 'Bridge')
      && /^(send|ask|commit)$/.test(n.expression.name.text) && n.arguments.length > 0 && ts.isStringLiteral(n.arguments[0]) && n.arguments[0].text === 'calc';
    if (hit && !gate) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: 'Bridge.' + n.expression.name.text + "('calc')" });
    ts.forEachChild(n, (c) => walk(c, gate));
  })(sf, false);
  return out;
}

// ((2.2.1, refactor/reply-kinds-221, R5 and R6 of handoff/quality/root-causes-221.md) where a reply of the engine is judged by itself, not by its kind (QalcCore.answer.kindOf):
// replyTexts: the text of an answer (….result, String(….result …)) matched, tested, split or replaced, and the English of a message (….text) tested;
// replyLates: whether it came in time (….timeout, but of the requests' own { timeout: … }). "// reply-ok: <why>": a text that is made or shown, not judged
const REPLY_OK = /\/\/.*\breply-ok:\s*\S/;
function replyFind(hit) {
  const { sf, lines } = parse(FILE), out = [];
  (function walk(n) {
    const what = hit(n, sf);
    if (what) { const line = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1; if (!REPLY_OK.test(lines[line - 1] || '')) out.push({ line, what: what.slice(0, 90) + ' in ' + ownerName(n, sf) }); }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
const READS_TEXT = /^(?:match|matchAll|test|exec|split|replace|search|startsWith|endsWith|includes|indexOf)$/;
const replyTexts = () => replyFind((n, sf) => {
  if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression) || !READS_TEXT.test(n.expression.name.text)) return '';
  const isRegex = /^(?:test|exec)$/.test(n.expression.name.text), of = isRegex ? n.arguments[0] : n.expression.expression;
  if (!of) return '';
  const s = of.getText(sf);
  return /\.result\b/.test(s) && !/=>/.test(s) ? n.getText(sf) : isRegex && /\bm\w*\.text\b/.test(s) && /[A-Za-z]{4}/.test(n.expression.expression.getText(sf)) ? n.getText(sf) : '';
});
const replyLates = () => replyFind((n, sf) => (ts.isPropertyAccessExpression(n) && n.name.text === 'timeout' ? n.parent.getText(sf) : ''));

// ((2.2.1, stage 0, K2) the requests that may change something, outside engineCommit ((stage 1) any preview but true, any store but false)
function effects() {
  const { sf } = parse(FILE);
  const out = [];
  (function walk(n, inCommit) {
    const gate = inCommit || ((ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n)) && !!n.name && n.name.text === 'engineCommit');
    if (ts.isPropertyAssignment(n) && ts.isIdentifier(n.name) && !gate
      && ((n.name.text === 'preview' && n.initializer.kind !== ts.SyntaxKind.TrueKeyword) || (n.name.text === 'store' && n.initializer.kind !== ts.SyntaxKind.FalseKeyword)))
      out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf) + ' in ' + ownerName(n, sf) });
    ts.forEachChild(n, (c) => walk(c, gate));
  })(sf, false);
  return out;
}
// the name of the function a node is in (for the lists)
function ownerName(n, sf) {
  for (let p = n.parent; p; p = p.parent) {
    if ((ts.isFunctionDeclaration(p) || ts.isFunctionExpression(p) || ts.isMethodDeclaration(p)) && p.name) return p.name.getText(sf);
    if ((ts.isArrowFunction(p) || ts.isFunctionExpression(p)) && p.parent && (ts.isVariableDeclaration(p.parent) || ts.isPropertyAssignment(p.parent))) return p.parent.name.getText(sf);
    if ((ts.isArrowFunction(p) || ts.isFunctionExpression(p)) && p.parent && ts.isBinaryExpression(p.parent)) return p.parent.left.getText(sf);
  }
  return '(top)';
}
// ((2.2.1, stage 0, K4) a Map or a Set made outside the registry of kept answers and not marked
// ((2.2.1, stage 3) only one that outlives the call that made it is a place where answers can be kept: made in start() or at the top, put
// on an object or in an outer variable (P.guides = new Set(), histSel = new Set(), TB = { calc: new Map() }), or held by a function made in
// the same call that may run after it (an event, a timer, a function kept or given back). One made for the work of a call and dropped at
// its end (a list without doubles, the points seen, a value given back) is no cache and is not counted: until stage 3 they were (122, of
// which 88 such). A counted one is made through Bridge.fresh.derivedCache (core/src/fresh.ts) or marked "// cache-ok: <why>".
const CACHE_OK = /\/\/\s*cache-ok:\s*\S/;
// the callbacks that run while the call that gives them runs
const SYNC_CALLBACK = /^(forEach|map|filter|some|every|reduce|reduceRight|find|findIndex|findLast|findLastIndex|sort|flatMap|replace|replaceAll|from)$/;
function caches() {
  const { sf, lines } = parse(FILE);
  const isFn = (n) => ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n) || ts.isGetAccessor(n) || ts.isSetAccessor(n);
  const fnOf = (n) => { for (let p = n.parent; p; p = p.parent) if (isFn(p)) return p; return null; };
  let start = null;
  (function find(n) { if (start) return; if ((ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n)) && n.name && n.name.text === 'start') { start = n; return; } ts.forEachChild(n, find); })(sf);
  // (a tool's script: its one function of the top, run once when it is read, holds what lives as long as the page, as start() of app.js)
  const longScope = (f) => !f || f === start || (FILE !== 'app.js' && !fnOf(f));
  // whether a function made in a call runs only while that call runs: a callback of an array method, a function run at once, or a helper
  // kept in a const of the call that is only ever called (never given away, kept or given back)
  const syncFn = (f) => {
    const p = f.parent;
    if (p && ts.isCallExpression(p) && p.arguments.includes(f) && ts.isPropertyAccessExpression(p.expression) && SYNC_CALLBACK.test(p.expression.name.text)) return true;
    if (!!p && ts.isParenthesizedExpression(p) && !!p.parent && ts.isCallExpression(p.parent) && p.parent.expression === p) return true; // (run at once)
    if (p && ts.isVariableDeclaration(p) && ts.isIdentifier(p.name) && p.initializer === f) {
      const outer = fnOf(f), name = p.name.text;
      if (!outer || outer === start) return false;
      if (visiting.has(f)) return false;
      visiting.add(f);
      let onlyCalled = true;
      (function look(m) {
        if (!onlyCalled) return;
        if (ts.isIdentifier(m) && m.text === name && m !== p.name) {
          // (called, and from where the call runs while outer runs: outer itself, or a function made in it that runs then too)
          if (!(ts.isCallExpression(m.parent) && m.parent.expression === m)) onlyCalled = false;
          else for (let q = fnOf(m); q && q !== outer; q = fnOf(q)) if (q === f || !syncFn(q)) { onlyCalled = false; break; }
        }
        ts.forEachChild(m, look);
      })(outer.body || outer);
      visiting.delete(f);
      return onlyCalled;
    }
    return false;
  };
  const visiting = new Set();
  // whether a name declared in f is used by a function made in f that may run after f has returned
  const captured = (f, name, decl) => {
    let found = false;
    (function look(m, later) {
      if (found) return;
      if (m !== f && isFn(m)) later = later || !syncFn(m);
      if (later && ts.isIdentifier(m) && m.text === name && m !== decl) found = true;
      ts.forEachChild(m, (c) => look(c, later));
    })(f.body || f, false);
    return found;
  };
  const declaredIn = (f, name) => {
    let found = false;
    (function look(m) {
      if (found) return;
      if (m !== f && isFn(m)) return;
      if ((ts.isVariableDeclaration(m) || ts.isParameter(m)) && ts.isIdentifier(m.name) && m.name.text === name) found = true;
      ts.forEachChild(m, look);
    })(f);
    return found;
  };
  // whether the value made at n outlives the call that made it
  const kept = (n) => {
    const f = fnOf(n);
    if (longScope(f)) return true;
    let p = n.parent;
    while (p && (ts.isParenthesizedExpression(p) || ts.isConditionalExpression(p) || (ts.isBinaryExpression(p) && [ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken, ts.SyntaxKind.AmpersandAmpersandToken].includes(p.operatorToken.kind)))) { n = p; p = p.parent; }
    if (!p) return false;
    if (ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p)) return kept(p.parent); // (as the object it is in)
    if (ts.isArrayLiteralExpression(p)) return kept(p);
    if (ts.isVariableDeclaration(p) && ts.isIdentifier(p.name)) return captured(f, p.name.text, p.name);
    if (ts.isBinaryExpression(p) && p.operatorToken.kind === ts.SyntaxKind.EqualsToken && p.right === n) {
      if (!ts.isIdentifier(p.left)) return true; // (on an object)
      return !declaredIn(f, p.left.text) || captured(f, p.left.text, null);
    }
    return false; // (given back, an argument, looked at once: the work of the call)
  };
  const out = [];
  (function walk(n) {
    if (ts.isNewExpression(n) && ts.isIdentifier(n.expression) && (n.expression.text === 'Map' || n.expression.text === 'Set')) {
      const reg = !!n.parent && ts.isCallExpression(n.parent) && /(^|\.)derivedCache$/.test(n.parent.expression.getText(sf));
      const line = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
      if (!reg && !CACHE_OK.test(lines[line - 1]) && kept(n)) out.push({ line, what: 'new ' + n.expression.text + '() in ' + ownerName(n, sf) });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1, stage 0, K4) store.set outside persist
function rawStores() {
  const { sf } = parse(FILE);
  const out = [];
  (function walk(n, inPersist) {
    // ((2.2.1, stage 3) persist is the method of the store (store.persist, 0020): a function or a method of that name)
    const gate = inPersist || ((ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isMethodDeclaration(n)) && !!n.name && n.name.getText(sf) === 'persist');
    if (!gate && ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && isHelper(n.expression.expression, 'store') && n.expression.name.text === 'set')
      out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 50) });
    ts.forEachChild(n, (c) => walk(c, gate));
  })(sf, false);
  return out;
}
// ((2.2.1, stage 0, K3) the functions that write a shared state after an await with no check of a generation in between
const GEN = /(seq|Seq|gen|Gen|current|stale|live|latest|alive)/, AWAIT_OK = /\/\/\s*await-ok(?:\((\d+)\))?:\s*\S/, ELEMENT = /^(textContent|innerHTML|value|hidden|className|checked|disabled)$/;
function awaitWrites() {
  const { sf, lines } = parse(FILE);
  const out = [];
  const isFn = (n) => ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n);
  const names = (b, into) => { if (ts.isIdentifier(b)) into.add(b.text); else if (ts.isObjectBindingPattern(b) || ts.isArrayBindingPattern(b)) for (const e of b.elements) if (!ts.isOmittedExpression(e)) names(e.name, into); };
  const check = (f) => {
    if (!f.body || !(f.modifiers || []).some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)) return;
    // ((2.2.1, stage 2) "// await-ok(n): <why>" on the line where the function starts: the whole function, for one that runs alone by its
    // making (= with its busy mark, the start of the engine, a reset the user confirmed); its why says so)
    // ((T2b-6, the reviewer 12-22 09:14) "await-ok(3): <why>": with how many awaits the function has (its own, not those of a function in
    // it). Not that number, or none written: counted here, so that an await added later is read (the one of editDependents was not)
    const at = sf.getLineAndCharacterOfPosition(f.getStart(sf)).line, ok = AWAIT_OK.exec(lines[at]);
    if (ok) {
      let has = 0;
      (function walk(n) { if (n !== f.body && isFn(n)) return; if (ts.isAwaitExpression(n) || (ts.isForOfStatement(n) && n.awaitModifier)) has++; ts.forEachChild(n, walk); })(f.body);
      if (ok[1] === undefined || Number(ok[1]) !== has) out.push({ line: at + 1, what: ownerName(f.body, sf) + ': await-ok(' + (ok[1] === undefined ? 'no number' : ok[1]) + '), it has ' + has + ' await(s): read what it writes after each wait, then write await-ok(' + has + ')' });
      return;
    }
    const own = new Set(), ev = [];
    for (const p of f.parameters) names(p.name, own);
    (function walk(n) {
      if (n !== f.body && isFn(n)) return;
      if (ts.isVariableDeclaration(n)) names(n.name, own);
      if (ts.isAwaitExpression(n)) ev.push({ k: 'await', at: n.getEnd() });
      if ((ts.isIfStatement(n) && GEN.test(n.expression.getText(sf))) || (ts.isConditionalExpression(n) && GEN.test(n.condition.getText(sf)))) ev.push({ k: 'check', at: n.getStart(sf) });
      if (ts.isBinaryExpression(n) && n.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && n.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
        const l = n.left;
        let root = l;
        while (ts.isPropertyAccessExpression(root) || ts.isElementAccessExpression(root)) root = root.expression;
        const shared = ts.isIdentifier(root) && !own.has(root.text);
        const element = ts.isPropertyAccessExpression(l) && ELEMENT.test(l.name.text);
        if (shared || element) ev.push({ k: 'write', at: n.getStart(sf), n });
      }
      ts.forEachChild(n, walk);
    })(f.body);
    ev.sort((a, b) => a.at - b.at);
    let after = false, checked = false;
    for (const e of ev) {
      if (e.k === 'await') { after = true; checked = false; } else if (e.k === 'check') checked = true;
      else if (after && !checked) {
        const line = sf.getLineAndCharacterOfPosition(e.n.getStart(sf)).line + 1;
        if (AWAIT_OK.test(lines[line - 1])) continue;
        out.push({ line, what: ownerName(e.n, sf) + ': ' + e.n.left.getText(sf).slice(0, 40) });
        return;
      }
    }
  };
  (function walk(n) { if (isFn(n)) check(n); ts.forEachChild(n, walk); })(sf);
  return out;
}

// ((2.2.1, the review of 12-21 17:4x, the guards of stage 0 tried with other ways to write the same faults) four more counts. The
// counts of stage 0 stay as they are (stages 2 and 3 take them down); these count what they did not see:
//   effectForms (K2) preview and store given as a shorthand ({ preview }), a computed name (['store']: …) or set afterwards
//               (o.preview = false), outside engineCommit: written in a request that is there already, no other count went up
//   lateWrites  (K3) a shared state written in the callback of .then(…) with no check of a generation before it (awaitWrites looks at
//               await only), and a method that changes a shared array, map or set (push, splice, set, add, delete, clear, sort …) after
//               an await or in such a callback with no check before it (awaitWrites looks at = only); not on what a call gives back
//               (split(…).pop()). "// await-ok: <why>" on the line (or, as for awaitWrites, on the line where the function starts)
//   plainCaches (K4) a kept answer that is no Map or Set: {}, [] or Object.create(…) given to a name or a property with "cache" in it
//               (the notes' N.cache), outside the registry; "// cache-ok: <why>" on the line when nothing it keeps depends on a
//               definition or a setting
//   rawStorage  (K4) localStorage, sessionStorage written directly and store['set'](…): kept outside store.set and persist (rawStores
//               looks at store.set only); "// storage-ok: <why>" on the line (the store itself)
const STORAGE_OK = /\/\/\s*storage-ok:\s*\S/;
function effectForms() {
  const { sf } = parse(FILE);
  const out = [];
  const key = (n) => (ts.isIdentifier(n) ? n.text : ts.isComputedPropertyName(n) && ts.isStringLiteralLike(n.expression) ? n.expression.text : '');
  const risky = (name, v) => (name === 'preview' && (!v || v.kind !== ts.SyntaxKind.TrueKeyword)) || (name === 'store' && (!v || v.kind !== ts.SyntaxKind.FalseKeyword));
  (function walk(n, inCommit) {
    const gate = inCommit || ((ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n)) && !!n.name && n.name.text === 'engineCommit');
    let hit = false;
    // (a shorthand store is also the page's store given to a tool ({ el, tr, store }): only in an object that asks the engine something)
    const asks = (o) => o.properties.some((q) => q.name && ts.isIdentifier(q.name) && /^(expr|exprs|input|precision|cmd)$/.test(q.name.text));
    if (!gate && ts.isShorthandPropertyAssignment(n) && (n.name.text === 'preview' || (n.name.text === 'store' && ts.isObjectLiteralExpression(n.parent) && asks(n.parent)))) hit = true;
    if (!gate && ts.isPropertyAssignment(n) && ts.isComputedPropertyName(n.name) && risky(key(n.name), n.initializer)) hit = true;
    if (!gate && ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isPropertyAccessExpression(n.left)
      && risky(n.left.name.text, n.right)) hit = true;
    if (!gate && ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isElementAccessExpression(n.left)
      && ts.isStringLiteralLike(n.left.argumentExpression) && risky(n.left.argumentExpression.text, n.right)) hit = true;
    if (hit) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 40) + ' in ' + ownerName(n, sf) });
    ts.forEachChild(n, (c) => walk(c, gate));
  })(sf, false);
  return out;
}
// ((2.2.1 stage 4a, K5) a value compared or looked up as a JavaScript Number:
//   numCompare  ===, !==, ==, != with a reader of a Number on one side (Number(…), parseFloat, parseInt, a unary +, statVal, exprNum …),
//               and a Map or a Set asked with one (.has, .get, .set, .add, .delete): two values one double apart are the same there
//               (9007199254740993 and 9007199254740992). Compare decimals with QalcCore.numbers.decEq or decCmp; "// num-ok:
//               draw|count|index|approx" on the line, as for numbers, when the Number is one of those
// ((2.2.1, R20) realIns: a number typed taken as a JavaScript number by a tool (realIn of it.js, the one place: numbers counts it once). A count or a key is read
// with countIn (a whole number that JavaScript holds exactly); money and exact fractions take the text (numIn, readField of core/src/numbers.ts).
function realIns() {
  const { sf } = parse(FILE), out = [];
  (function walk(n) {
    if (ts.isCallExpression(n) && /(?:^|\.)realIn$/.test(n.expression.getText(sf))) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 80) });
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1, D-146) toolNaN: a NaN, isNaN or Number.isNaN in a script of the tools (it*.js; not it-num.js, whose subject is the computer's numbers). No value has one
// form there, QalcCore.real.NONE (core/src/real.ts): a NaN is taken as 0, as false or as "not true" (NG-116, NG-122). 0. "// none-ok: <why>" on the line: not counted
function toolNaN() {
  if (!/^it(?!-num)[-\w]*\.js$/.test(FILE)) return [];
  const { sf, lines } = parse(FILE), out = [];
  (function walk(n) {
    if (ts.isIdentifier(n) && /^(?:NaN|isNaN)$/.test(n.text)) { const l = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line; if (!/\/\/ none-ok: \S/.test(lines[l])) out.push({ line: l + 1, what: lines[l].trim().slice(0, 100) }); }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
function numCompare() {
  const { sf, lines } = parse(FILE);
  const out = [];
  const EQ = new Set([ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken, ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsToken]);
  const isNum = (e) => {
    while (ts.isParenthesizedExpression(e)) e = e.expression;
    if (ts.isPrefixUnaryExpression(e) && e.operator === ts.SyntaxKind.PlusToken) return true;
    if (!ts.isCallExpression(e)) return false;
    const c = e.expression, name = ts.isIdentifier(c) ? c.text : ts.isPropertyAccessExpression(c) && ts.isIdentifier(c.expression) && c.expression.text === 'Number' ? 'Number.' + c.name.text : '';
    return /^(Number|parseFloat|parseInt|Number\.parseFloat|Number\.parseInt)$/.test(name) || NUM_READERS.has(name) || name === 'realIn';
  };
  (function walk(n) {
    let hit = '';
    if (ts.isBinaryExpression(n) && EQ.has(n.operatorToken.kind) && (isNum(n.left) || isNum(n.right))) hit = 'compare';
    else if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && /^(has|get|set|add|delete)$/.test(n.expression.name.text) && n.arguments.length && isNum(n.arguments[0])) hit = 'key';
    if (hit) {
      const l = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
      if (!MARK.test(lines[l])) out.push({ line: l + 1, what: hit + ': ' + n.getText(sf).slice(0, 60) + ' in ' + ownerName(n, sf) });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1 stage 4, K7) the regular expressions that read the words of an expression themselves:
//   exprRegex   a regular expression literal or new RegExp(…) in app.js whose pattern reads a name (\p{L}, [A-Za-z_ …) or a decimal
//               number (\d+(?:\.\d+), \d*\.?\d+, \d+(?:[.,]\d+)): a reading of its own beside the core's (QalcCore.lex, numbers). It goes
//               down as the readers move to the core; "// regex-ok: <why>" on the line for one that reads no expression (an answer of
//               the engine's own form, a file name, a setting)
const REGEX_OK = /\/\/\s*regex-ok:\s*\S/;
const EXPR_NAME = /\\p\{L\}|\[A-Za-z_|\[a-zA-Z_/, EXPR_NUM = /\\d\+\(\?:\\\.\\d\+\)|\\d\*\\\.\?\\d\+|\\d\+\(\?:\[\.,\]\\d\+\)/;
function exprRegex() {
  const { sf, lines } = parse(FILE);
  const out = [];
  (function walk(n) {
    let src = null;
    if (n.kind === ts.SyntaxKind.RegularExpressionLiteral) src = n.getText(sf);
    else if (ts.isNewExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'RegExp' && n.arguments && n.arguments.length) src = n.arguments[0].getText(sf).replace(/\\\\/g, '\\');
    if (src !== null && (EXPR_NAME.test(src) || EXPR_NUM.test(src))) {
      const l = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
      if (!REGEX_OK.test(lines[l])) out.push({ line: l + 1, what: src.slice(0, 60) + ' in ' + ownerName(n, sf) });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1, refactor/calculus-sweep-221) varRegex: a pattern that looks for a variable in an expression itself, (^|[^\p{L}_])x(?![…, or with a letter put into it,
// '…' + v + '(?![\\p{L}…': where a variable stands is said by QalcCore.vars alone (uses, put, readCalls). Each of the eight patterns until then was wrong for
// some form (2x, x², πx, xln x), and integrate(x², x) was +∞. (i in an answer is the imaginary unit, no variable.) "// var-ok: <why>" on the line for one that reads no expression as typed
const VAR_OK = /\/\/\s*var-ok:\s*\S/, VAR_LETTER = /\]\*?\)(?:\\\\)?(?:[a-hj-z]|\[[xyz]+\])(?:\(\?!|\(\$\||\(\[\^)/, VAR_NEXT = /^['"`]?\(?(?:\?!)?\[\^?[^\]]*(?:\\p\{L\}|A-Za-z)/;
function varRegex() {
  const { sf, lines } = parse(FILE), out = [];
  (function walk(n) {
    let hit = n.kind === ts.SyntaxKind.RegularExpressionLiteral && VAR_LETTER.test(n.getText(sf));
    if (ts.isNewExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'RegExp' && n.arguments && n.arguments.length) {
      const parts = [];
      (function flat(e) { if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.PlusToken) { flat(e.left); flat(e.right); } else parts.push(e); })(n.arguments[0]);
      const str = (e) => ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e);
      // (a name in capitals is a constant pattern, not a letter)
      hit = parts.some((e, i) => !str(e) && !/^[A-Z][A-Z0-9_]*$/.test(e.getText(sf)) && !/^QalcCore\./.test(e.getText(sf)) && parts[i + 1] && str(parts[i + 1]) && VAR_NEXT.test("'" + parts[i + 1].text)) || parts.some((e) => str(e) && VAR_LETTER.test(e.text));
    }
    const l = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
    if (hit && !VAR_OK.test(lines[l])) out.push({ line: l + 1, what: n.getText(sf).slice(0, 90) + ' in ' + ownerName(n, sf) });
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1, M4-4 of handoff/reviews/qcalc-impl4-all.md) looseOpts: a value asked with the settings of the calculator's own line, which
// change it (in degrees ∫₀¹ sin x dx was 0.0087 in a tool; with 2 decimal places 1/300 was 0 in the statistics):
//   a tool's script   every engineOpts(): the settings of its requests come from engOpts (it.js) alone
//   app.js            Object.assign(engineOpts(), { … grouping … }), the form of an answer that is read by the page, with no max_decimals
//                     in it: a value taken further is asked with engineOpts.value({ … }) (0060). An answer shown as the user set it, not
//                     read further: "// digits-ok: <why>" on the line
const DIGITS_OK = /\/\/\s*digits-ok:\s*\S/;
function looseOpts() {
  const { sf, lines } = parse(FILE);
  const out = [];
  const isOpts = (e) => ts.isCallExpression(e) && (ts.isIdentifier(e.expression) ? e.expression.text === 'engineOpts' : ts.isPropertyAccessExpression(e.expression) && e.expression.name.text === 'engineOpts');
  const has = (o, name) => ts.isObjectLiteralExpression(o) && o.properties.some((p) => p.name && p.name.getText(sf) === name);
  (function walk(n, inOwn) {
    const own = inOwn || (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === 'engOpts')
      || (ts.isBinaryExpression(n) && n.left.getText(sf) === 'engineOpts.value');
    let hit = false;
    if (!own && FILE !== 'app.js' && isOpts(n)) hit = true;
    if (!own && FILE === 'app.js' && ts.isCallExpression(n) && n.expression.getText(sf) === 'Object.assign' && n.arguments.length > 1 && isOpts(n.arguments[0])) {
      const rest = n.arguments.slice(1);
      hit = rest.some((o) => has(o, 'grouping')) && !rest.some((o) => has(o, 'max_decimals'));
    }
    // ((VO-a) a calculation asked with the bare settings, { expr, opts: engineOpts() }: its answer is only shown, or marked why it may be)
    if (!own && FILE === 'app.js' && ts.isPropertyAssignment(n) && n.name.getText(sf) === 'opts' && isOpts(n.initializer) && has(n.parent, 'expr')) hit = true;
    if (hit) {
      const l = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
      if (!DIGITS_OK.test(lines[l])) out.push({ line: l + 1, what: n.getText(sf).slice(0, 90) + ' in ' + ownerName(n, sf) });
    }
    ts.forEachChild(n, (c) => walk(c, own));
  })(sf, false);
  return out;
}
// ((2.2.1, refactor/result-value-221, D-126) results: an answer offered to be kept in the history, resultSheet({ … }) and keepResult({ … }), that does
// not say both the form of its text (shown: in the number format, or engine: as the engine writes it, one of them) and its value (value: what
// #n of it gives), each written out in the call. 0. (The text of one form read as the other kept 0.048 m as 48 m and 0.125 as two values; the
// text shown taken for the value, unsaid, made 0.0123 kg "= 0 lb" for the next calculation.) A value that is the text shown: { asShown: '<why>' }
// ((2.2.1, fix/result-callers-221) also as A.resultSheet(…), as the scripts of the tools write it: the three calls of cad.js and ar.js were left by
// position when the form changed, and were not seen: a value measured was "undefined" and could not be kept)
function results() {
  const { sf } = parse(FILE);
  const out = [];
  const names = (o) => new Set(o.properties.filter((p) => p.name).map((p) => p.name.getText(sf)));
  const bad = (n) => {
    const o = n.arguments[0];
    if (n.arguments.length !== 1 || !ts.isObjectLiteralExpression(o) || o.properties.some((p) => ts.isSpreadAssignment(p))) return true;
    const has = names(o), v = o.properties.find((p) => p.name && p.name.getText(sf) === 'value');
    if (has.has('shown') === has.has('engine') || !v) return true;
    if (!ts.isPropertyAssignment(v)) return false;
    const i = v.initializer;
    if (/^(undefined|null)$/.test(i.getText(sf))) return true;
    if (!ts.isObjectLiteralExpression(i)) return false;
    const k = names(i), why = i.properties.find((p) => p.name && p.name.getText(sf) === 'asShown');
    return why ? !(ts.isPropertyAssignment(why) && ts.isStringLiteralLike(why.initializer) && why.initializer.text.trim()) : !(k.has('ask') || k.has('input'));
  };
  (function walk(n) {
    if (ts.isCallExpression(n) && /^(?:A\.|QApp\.)?(resultSheet|keepResult)$/.test(n.expression.getText(sf)) && bad(n)) out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 90) + ' in ' + ownerName(n, sf) });
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1, fix/full-value-221, D-130) asShown: an answer kept in the history whose number shown is its value, value: { asShown: '<why>' }: a price
// rounded as its purpose, the fuel economy (2 decimals, worked out on the page). The count only goes down
function asShown() {
  const { sf } = parse(FILE);
  const out = [];
  (function walk(n) {
    if (ts.isPropertyAssignment(n) && n.name.getText(sf) === 'asShown') out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 90) + ' in ' + ownerName(n, sf) });
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1, refactor/engine-opts-221, D-126) bareOpts: a request does not say what its answer is for. 0. In app.js: engineOpts() itself (only
// engineOpts.value, .tool and .shown may use it, 0060), and { expr, …, opts: engineOpts.shown(…) }, an answer rounded by "Maximum decimal places",
// without "// shown-only: <why>" on the line: its answer is only read on the screen, or it is the line itself
function bareOpts() {
  if (FILE !== 'app.js') return [];
  const { sf, lines } = parse(FILE);
  const out = [];
  const add = (n) => out.push({ line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, what: n.getText(sf).slice(0, 110) + ' in ' + ownerName(n, sf) });
  (function walk(n, own) {
    if (ts.isBinaryExpression(n) && /^engineOpts\.(value|tool|shown)$/.test(n.left.getText(sf))) own = true;
    if (!own && ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'engineOpts') add(n);
    if (ts.isPropertyAssignment(n) && n.name.getText(sf) === 'opts' && ts.isCallExpression(n.initializer) && n.initializer.expression.getText(sf) === 'engineOpts.shown'
      && ts.isObjectLiteralExpression(n.parent) && n.parent.properties.some((p) => p.name && p.name.getText(sf) === 'expr')
      && !SHOWN_ONLY.test(lines[sf.getLineAndCharacterOfPosition(n.getStart(sf)).line])) add(n);
    ts.forEachChild(n, (c) => walk(c, own));
  })(sf, false);
  return out;
}
// ((2.2.1, refactor/result-value-221, D-126) mixedOpts: the settings of the calculator's own line, engineOpts(), with a part of the form of the answer
// changed (base, notation, fraction) and not the decimal places (max_decimals): a value asked so is rounded by "Maximum decimal
// places" (a formula of one's own was 4 for 3.5175, the memory kept 255.5 give or take 0.05). engineOpts.value({ … }), or with an answer that is
// only read on the screen and never goes on, "// shown-only: <why>" on the line ("digits-ok" of looseOpts is not enough: both had it, or no grouping)
const SHOWN_ONLY = /\/\/\s*shown-only:\s*\S/;
function mixedOpts() {
  const { sf, lines } = parse(FILE);
  const out = [];
  (function walk(n) {
    const shown = ts.isCallExpression(n) && /(^|\.)engineOpts\.shown$/.test(n.expression.getText(sf));
    if (shown || (ts.isCallExpression(n) && n.expression.getText(sf) === 'Object.assign' && n.arguments.length > 1 && ts.isCallExpression(n.arguments[0]) && /(^|\.)engineOpts$/.test(n.arguments[0].expression.getText(sf)))) {
      const props = n.arguments.slice(shown ? 0 : 1).filter(ts.isObjectLiteralExpression).flatMap((o) => o.properties.filter((p) => p.name).map((p) => p.name.getText(sf)));
      const l = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
      if (props.some((p) => /^(base|notation|fraction)$/.test(p)) && !props.includes('max_decimals') && !SHOWN_ONLY.test(lines[l])) out.push({ line: l + 1, what: n.getText(sf).slice(0, 110) + ' in ' + ownerName(n, sf) });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
const LATE_MUTATORS = /^(push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin|set|add|delete|clear)$/;
function lateWrites() {
  const { sf, lines } = parse(FILE);
  const out = [];
  const isFn = (n) => ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n);
  const names = (b, into) => { if (ts.isIdentifier(b)) into.add(b.text); else if (ts.isObjectBindingPattern(b) || ts.isArrayBindingPattern(b)) for (const e of b.elements) if (!ts.isOmittedExpression(e)) names(e.name, into); };
  const rootOf = (e) => { while (ts.isPropertyAccessExpression(e) || ts.isElementAccessExpression(e) || ts.isCallExpression(e) || ts.isParenthesizedExpression(e) || ts.isNonNullExpression(e)) e = e.expression; return e; };
  // (body: the statements looked at; startAfter: true in a callback of .then (all of it is after the answer), false in an async function
  // (after its first await))
  const check = (f, inThen) => {
    if (!f.body) return;
    // ((2.2.1, stage 2) as awaitWrites (which checks its number of awaits): "// await-ok(n): <why>" on the line where the function starts, for one that runs alone by its making
    if (AWAIT_OK.test(lines[sf.getLineAndCharacterOfPosition(f.getStart(sf)).line])) return;
    const own = new Set(), ev = [];
    for (const p of f.parameters) names(p.name, own);
    (function walk(n) {
      if (n !== f.body && isFn(n)) return;
      if (ts.isVariableDeclaration(n)) names(n.name, own);
      if (ts.isAwaitExpression(n)) ev.push({ k: 'await', at: n.getEnd() });
      if ((ts.isIfStatement(n) && GEN.test(n.expression.getText(sf))) || (ts.isConditionalExpression(n) && GEN.test(n.condition.getText(sf)))
        || (ts.isBinaryExpression(n) && (n.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken || n.operatorToken.kind === ts.SyntaxKind.BarBarToken) && GEN.test(n.left.getText(sf))))
        ev.push({ k: 'check', at: n.getStart(sf) });
      // (in a callback of .then: the assignments awaitWrites does not see; in both: the methods that change a shared array or map)
      if (inThen && ts.isBinaryExpression(n) && n.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && n.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
        const root = rootOf(n.left);
        const element = ts.isPropertyAccessExpression(n.left) && ELEMENT.test(n.left.name.text);
        if ((ts.isIdentifier(root) && !own.has(root.text)) || element) ev.push({ k: 'write', at: n.getStart(sf), n });
      }
      // ((2.2.1, stage 2) not on what a call gives back (String(r.result).split(…).pop(): a new array, nobody else's)
      if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && LATE_MUTATORS.test(n.expression.name.text) && !ts.isCallExpression(n.expression.expression)) {
        const root = rootOf(n.expression.expression);
        if (ts.isIdentifier(root) && !own.has(root.text) && !/^(store|history|console|Math|Object|Array|JSON|Promise|el|tr|trf|QalcCore|Bridge|window|document)$/.test(root.text))
          ev.push({ k: 'write', at: n.getStart(sf), n });
      }
      ts.forEachChild(n, walk);
    })(f.body);
    ev.sort((a, b) => a.at - b.at);
    let after = inThen, checked = false;
    for (const e of ev) {
      if (e.k === 'await') { after = true; checked = false; } else if (e.k === 'check') checked = true;
      else if (after && !checked) {
        const line = sf.getLineAndCharacterOfPosition(e.n.getStart(sf)).line + 1;
        if (AWAIT_OK.test(lines[line - 1])) continue;
        out.push({ line, what: ownerName(e.n, sf) + ': ' + e.n.getText(sf).slice(0, 40) });
        return;
      }
    }
  };
  (function walk(n) {
    if (isFn(n) && (n.modifiers || []).some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)) check(n, false);
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === 'then')
      for (const a of n.arguments) if (ts.isArrowFunction(a) || ts.isFunctionExpression(a)) check(a, true);
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
// ((2.2.1, stage 4 of the plan, K8) rowLists: a list of the parts of a history line written by hand in the page (an array of 4 texts or
// more, three quarters of them parts of core/src/history.ts ROW_FIELDS): such a list misses the parts added later (ENTRY_KEYS, QRF-52 to
// QRF-78; the CSV's columns, A6). The lists come from the table (QalcCore.history.EDIT_KEYS, FILE_KEY …); "// rows-ok: <why>" on the line
// for a list that is not one of every part (the few a tool sets)
const ROWS_OK = /\/\/\s*rows-ok:\s*\S/;
function rowParts() {
  // (the table of the tool's own tree: a tree given by QCALC_REPO has the page only, the guard's tests)
  const t = readFileSync(join(here, '..', 'src', 'history.ts'), 'utf8');
  const a = t.indexOf('export const ROW_FIELDS'), b = t.indexOf('});', a);
  return new Set((t.slice(a, b).match(/^\s{2}(\w+): f\(/gm) || []).map((x) => x.trim().replace(/: f\($/, '')));
}
function rowLists() {
  const { sf, lines } = parse('app.js');
  const parts = rowParts(), out = [];
  (function walk(n) {
    if (ts.isArrayLiteralExpression(n) && n.elements.length >= 4 && n.elements.every((e) => ts.isStringLiteral(e))) {
      const k = n.elements.filter((e) => parts.has(e.text)).length;
      const line = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
      if (k >= 4 && k >= 0.75 * n.elements.length && !ROWS_OK.test(lines[line - 1] || '')) out.push({ line, what: n.getText(sf).slice(0, 80) });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
function plainCaches() {
  const { sf, lines } = parse(FILE);
  const out = [];
  const plain = (v) => !!v && (ts.isObjectLiteralExpression(v) || ts.isArrayLiteralExpression(v)
    || (ts.isCallExpression(v) && /^Object\.create$/.test(v.expression.getText(sf))));
  (function walk(n) {
    let name = '', v = null;
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name)) { name = n.name.text; v = n.initializer; }
    else if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken) { name = ts.isPropertyAccessExpression(n.left) ? n.left.name.text : ts.isIdentifier(n.left) ? n.left.text : ''; v = n.right; }
    else if (ts.isPropertyAssignment(n) && ts.isIdentifier(n.name)) { name = n.name.text; v = n.initializer; }
    if (/cache/i.test(name) && plain(v)) {
      const line = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
      if (!CACHE_OK.test(lines[line - 1])) out.push({ line, what: name + ' in ' + ownerName(n, sf) });
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}
function rawStorage() {
  const { sf, lines } = parse(FILE);
  const out = [];
  (function walk(n) {
    if (ts.isCallExpression(n)) {
      const t = n.expression.getText(sf);
      if (/^(window\.)?(localStorage|sessionStorage)\.(setItem|removeItem|clear)$/.test(t) || /^(A\.)?store\[\s*['"](set|del)['"]\s*\]$/.test(t)) {
        const line = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
        if (!STORAGE_OK.test(lines[line - 1])) out.push({ line, what: t + ' in ' + ownerName(n, sf) });
      }
    }
    ts.forEachChild(n, walk);
  })(sf);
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

// ((2.2.1, T4 of appendix C; R3 of handoff/reviews/qcalc-impl2-221.md) testTree: a test of tests/refactor that does not take the tree
// it tests from tests/lib/tree.cjs (treeOf: the first argument, else the working folder). Such a test reads the working folder, and
// "fails before the fix" was checked on the tree of now. "// tree-ok: <why>" in a file that reads no tree (a tool of the tests).
// Counted under "tests", as testTexts; a tree given by QCALC_REPO with no tests/refactor has none
const TREE_OK = /\/\/\s*tree-ok:\s*\S/;
const USES_TREE = /(require\(\s*['"][^'"]*lib\/tree\.cjs['"]\s*\)|from\s+['"][^'"]*lib\/tree\.cjs['"])[\s\S]*\btreeOf\(/;
function testTree() {
  const dir = join(repo, 'tests', 'refactor');
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => /\.(c|m)?js$/.test(f)).sort()
    .filter((f) => { const t = readFileSync(join(dir, f), 'utf8'); return !USES_TREE.test(t) && !TREE_OK.test(t); })
    .map((f) => ({ what: f }));
}

// ((2.2.1, T8 of appendix D, fix/java-stop-221) the app's Java (app/src*), counted under "java": javaCatches, a catch with nothing in it, not
// even why (T6: a failure taken as no answer; a comment in it says why it may be let go); javaClock, the time of day read
// (System.currentTimeMillis: it jumps; SystemClock.elapsedRealtime or System.nanoTime for how long), or // clock-ok: <why>
function javaFind(re, ok) {
  const out = [];
  const walk = (d) => {
    for (const e of existsSync(d) ? readdirSync(d, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1)) : []) {
      const f = join(d, e.name);
      if (e.isDirectory()) { walk(f); continue; }
      if (!/\.java$/.test(e.name)) continue;
      const text = readFileSync(f, 'utf8');
      for (const m of text.matchAll(re)) {
        const line = text.slice(0, m.index).split('\n').length, src = text.split('\n')[line - 1];
        if (!/^\s*(\/\/|\*|\/\*)/.test(src) && !(ok && ok.test(src))) out.push({ line, what: e.name + ': ' + src.trim().slice(0, 100) });
      }
    }
  };
  for (const s of ['src', 'src-ar', 'src-billing', 'src-filament', 'src-gltfio']) walk(join(repo, 'app', s));
  return out;
}
const javaCatches = () => javaFind(/\bcatch\s*\([^)]*\)\s*\{\s*\}/g);
const javaClock = () => javaFind(/\bSystem\s*\.\s*currentTimeMillis\b/g, /\/\/\s*clock-ok:\s*\S/);

// ((2.2.1, T3 of appendix C of handoff/plan/refactor-prevention-221.md, the owner 12-22 06:1x) the kinds of the ratchet in one table:
// measure, the check, the summary and --update are made from it. They were five lists written by hand, and two branches that each
// added a kind clashed in all five (M4). A new kind: one line here (and its function above); a third item names what it is counted
// under (app.js when none).
// ((2.2.1, T8 of appendix D) the kinds counted in every script of QCalc's own, one count for each file: the limit of a script is its count
// of 12-22 (ab9aecb1), made to go down as its faults are taken out; a new script starts at 0
const SPREAD = [['replyTexts', replyTexts], ['replyLates', replyLates], ['latest', handSeq], ['clock', rawTime], ['engine', rawAsks], ['effects', effects], ['caches', caches], ['rawStores', rawStores], ['awaitWrites', awaitWrites], ['effectForms', effectForms], ['lateWrites', lateWrites], ['plainCaches', plainCaches], ['rawStorage', rawStorage], ['numCompare', numCompare], ['toolNaN', toolNaN], ['realIns', realIns], ['exprRegex', exprRegex], ['looseOpts', looseOpts], ['results', results], ['mixedOpts', mixedOpts], ['bareOpts', bareOpts], ['varRegex', varRegex], ['asShown', asShown]];
const APP_KINDS = [['rowLists', rowLists], ['testTree', testTree, 'tests'], ['javaCatches', javaCatches, 'java'], ['javaClock', javaClock, 'java']];
const KINDS = ['numbers', 'syntax', 'shared', 'stores'].concat(SPREAD.map(([k]) => k), APP_KINDS.map(([k]) => k), ['testTexts', 'texts', 'orphans', 'tools']);
// (kinds that must be 0 everywhere; tools: written to the limits file never, as before)
const ZERO = new Set(['syntax', 'stores', 'tools', 'rowLists', 'results', 'mixedOpts', 'bareOpts', 'toolNaN']);
// (0 in app.js, whatever the limits file says; a tool's script has its own limit)
const ZERO_APP = new Set(['clock']);
const NOT_WRITTEN = new Set(['tools']);

// ((2.2.1, T3, M1) testTexts: in the invariant tests (those that run with the page in German and Japanese, tests/ui/* that use
// lib-invariants.js), a line that finds a button or a field by its text (.find / .filter / .some with textContent or innerText and
// .test( / === / includes( / startsWith( ). The page's words change with its language: find it by data-* or id, or read a text by its id
// (textOf). The key labels (M+, =, ∫) are counted too, as they are now (5); the count may only go down. A line marked // text-ok: with
// why is not counted
function testTexts() {
  const dir = join(repo, 'tests', 'ui');
  if (!existsSync(dir)) return [];
  const out = [];
  const FIND = /(\.find\(|\.filter\(|\.some\().*(textContent|innerText).*(\.test\(|===|includes\(|startsWith\()|(\.find\(|\.filter\(|\.some\().*(\.test\(|===|includes\(|startsWith\().*(textContent|innerText)/;
  for (const f of readdirSync(dir).filter((x) => /\.js$/.test(x)).sort()) {
    const text = readFileSync(join(dir, f), 'utf8');
    if (!/lib-invariants/.test(text)) continue;
    text.split('\n').forEach((line, i) => {
      if (/^\s*\/\//.test(line) || /\/\/ text-ok:/.test(line)) return;
      if (FIND.test(line)) out.push({ line: i + 1, what: f + ': ' + line.trim().slice(0, 100) });
    });
  }
  return out;
}

function measure() {
  const counts = { numbers: {}, syntax: {}, shared: {}, stores: {}, texts: {} }, places = { numbers: {}, syntax: {}, shared: {}, stores: {}, texts: {} };
  // ((2.2.1, T8) the kinds of SPREAD in each script of QCalc's own, app.js among them
  for (const [k, f] of SPREAD) {
    counts[k] = {}; places[k] = {};
    for (const file of OWN) { FILE = file; const l = f(); counts[k][file] = l.length; places[k][file] = l; }
    FILE = 'app.js';
  }
  for (const [k, f, name = 'app.js'] of APP_KINDS) { const l = f(); counts[k] = { [name]: l.length }; places[k] = { [name]: l }; }
  const tt = testTexts();
  counts.testTexts = { tests: tt.length }; places.testTexts = { tests: tt };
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
for (const kind of KINDS) {
  for (const [name, n] of Object.entries(m.counts[kind])) {
    // a new file starts at 0 (a new file has no Number without a mark, no ?. ?? #, and a new language has every text)
    const zero = ZERO.has(kind) || (ZERO_APP.has(kind) && name === 'app.js');
    const lim = zero ? 0 : ((limits[kind] || {})[name] !== undefined ? limits[kind][name] : 0);
    if (n > lim) up.push(kind + ' ' + name + ': ' + n + ' > ' + lim + (zero ? ' (' + m.places[kind][name].slice(0, 12).map((p) => (p.line ? p.line + ' ' : '') + p.what).join(', ') + ')' : ''));
    else if (n < lim) down.push(kind + ' ' + name + ': ' + lim + ' → ' + n);
  }
}
const total = (k) => Object.values(m.counts[k]).reduce((a, b) => a + b, 0);
const summary = Object.assign(Object.fromEntries(KINDS.map((k) => [k, total(k)])), { trKeys: m.keys, files: OWN.length });
if (up.length && !(first && !up.some((u) => u.startsWith('syntax')))) {
  console.error('ratchet: went up (move the new place to the core, or mark it // num-ok: draw|count|index|approx when it is one of those; translate the new text):\n  ' + up.join('\n  '));
  console.error(JSON.stringify(summary));
  process.exit(1);
}
if (args[0] === '--update') {
  const out = Object.assign({ about: 'Limits of core/tools/ratchet.mjs: they may only go down (node core/tools/ratchet.mjs --update after a count went down).' }, Object.fromEntries(KINDS.filter((k) => !NOT_WRITTEN.has(k)).map((k) => [k, m.counts[k]])));
  writeFileSync(LIMITS, JSON.stringify(out, null, 1) + '\n');
  console.log(JSON.stringify(Object.assign({ written: 'core/tools/ratchet-limits.json' }, summary)));
} else {
  if (down.length) console.log('ratchet: went down (run node core/tools/ratchet.mjs --update and commit the new limits):\n  ' + down.join('\n  '));
  console.log(JSON.stringify(Object.assign({ ratchet: 'ok' }, summary)));
}
