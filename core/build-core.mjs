// Builds app/assets/qalc-core.js from the TypeScript of core/src (refactor/pilot-price-split, 12-15, D-046, design-review-5 §3 #3).
// 1. tsc (the pinned version of package.json, the options of tsconfig.json) writes each module as JavaScript, in memory;
// 2. a transformer added to tsc's own emit (on the syntax tree, not on the text: ChatGPT's review of 12-15 【3】) makes each module the
//    body of a classic script: "export function" and "export const" lose "export" (their names are kept), a named import of another
//    module of core/src becomes "var n = core.<module>.n"; anything else (export default, export { }, a namespace or side-effect import,
//    an import of something outside core/src) stops the build;
// 3. the bodies are wrapped on window.QalcCore.<module>, in the order of their imports (a circle stops the build);
// 4. the syntax level is checked on the result with the TypeScript parser: an ES2020 script without ?., ??, # (the level of app.js
//    until D-046 (2) is decided), no import or export left;
// 5. it is run as a classic script in a fresh vm, as the WebView runs it.
// ((2.2.1, the reviewer 12-22) the comments of core/src are left out of the script: 18 % of what every start of the app loads and reads.
// They are in core/src, the source; the script names it in its first line and before each module)
// ((2.2.1, S2; 2.3.0) no indentation: 15 % of the script)
// ((2.3.2, the owner's limit of the core and item 46) the modules in WAITS, which read the words of an expression, are written to scripts of their own, app/assets/qalc-voice.js, qalc-words.js and qalc-sayings.js: the page reads them when the
// first screen is there (page/app/0580-boot.js). They may import the others; no other may import one of them)
// Usage: node core/build-core.mjs            write app/assets/qalc-core.js, qalc-voice.js, qalc-words.js and qalc-sayings.js
//        node core/build-core.mjs --check    exit 1 when a committed file is not what tsc gives now (CI)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..');
const ts = createRequire(join(repo, 'package.json'))('typescript');
// (three scripts, so that each stays small: what is said, qalc-voice.js, the words of the ten languages and the unit an answer is shown in, qalc-words.js, and the sayings and questions of every day, qalc-sayings.js; each needs those before it)
const LATER = [['qalc-voice.js', ['voice', 'spoken']], ['qalc-words.js', ['localwords', 'answerunit']], ['qalc-sayings.js', ['phrases']]], WAITS = LATER.flatMap(([, l]) => l), OUT = (name) => join(repo, 'app', 'assets', name);
const CHECK = process.argv.includes('--check');
const fail = (msg) => { console.error('build-core: ' + msg); process.exit(1); };

// 1. tsc, in memory
const cfg = ts.getParsedCommandLineOfConfigFile(join(repo, 'tsconfig.json'), {}, Object.assign({}, ts.sys, { onUnRecoverableConfigFileDiagnostic: (d) => fail(ts.flattenDiagnosticMessageText(d.messageText, '\n')) }));
const src = join(here, 'src');
const files = readdirSync(src).filter((f) => f.endsWith('.ts')).sort().map((f) => join(src, f));
const options = Object.assign({}, cfg.options, { noEmit: false, outDir: join(here, '.out'), rootDir: src, declaration: false, sourceMap: false, removeComments: true });
const program = ts.createProgram(files, options);
const diags = ts.getPreEmitDiagnostics(program);
if (diags.length) fail(ts.formatDiagnostics(diags, { getCanonicalFileName: (f) => f, getCurrentDirectory: () => repo, getNewLine: () => '\n' }));
const emitted = new Map(), deps = new Map(), names = new Map();
const modOf = (f) => basename(f).replace(/\.[cm]?[jt]s$/, '');
const mods = files.map(modOf).sort();
// ((R3) the name of a module is the name of its namespace, window.QalcCore.<name>: one word, so that the script is valid)
for (const m of mods) if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(m)) fail('core/src/' + m + '.ts: the name of a module must be one word (letters, digits, _)');
// (for the messages: a node made by tsc's transformers may have no place in the source)
const textOf = (sf, n) => { try { return n.getText(sf).split('\n')[0]; } catch (e) { return ts.SyntaxKind[n.kind]; } };
const what = (sf, n) => { let at = ''; try { at = ':' + (sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1); } catch (e) { at = ''; } return 'core/src/' + modOf(sf.fileName) + '.ts' + at + ': '; };
// the transformer runs after tsc's own ones (types erased, imports used only as types gone), on each module's JavaScript
const classic = (context) => (sf) => {
  const f = context.factory, mod = modOf(sf.fileName), uses = [], exported = [];
  const noExport = (mods0) => (mods0 || []).filter((m) => m.kind !== ts.SyntaxKind.ExportKeyword);
  const isExport = (n) => ts.canHaveModifiers(n) && (ts.getModifiers(n) || []).some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
  const statements = sf.statements.map((n) => {
    if (ts.isImportDeclaration(n)) {
      const spec = ts.isStringLiteral(n.moduleSpecifier) ? n.moduleSpecifier.text : '';
      const m = /^\.\/([A-Za-z]\w*)\.[jt]s$/.exec(spec), c = n.importClause;
      if (!m || !mods.includes(m[1]) || m[1] === mod) fail(what(sf, n) + 'imports "' + spec + '", not another module of core/src');
      if (!c || c.name || !c.namedBindings || !ts.isNamedImports(c.namedBindings) || c.isTypeOnly) fail(what(sf, n) + 'only named imports are allowed: ' + textOf(sf, n));
      uses.push(m[1]);
      const decls = c.namedBindings.elements.map((e) => {
        if (e.isTypeOnly) return null;
        const from = (e.propertyName || e.name).text;
        return f.createVariableDeclaration(e.name.text, undefined, undefined, f.createPropertyAccessExpression(f.createPropertyAccessExpression(f.createIdentifier('core'), m[1]), from));
      }).filter(Boolean);
      // the new statement takes the import's place in the source, so the comments before it are kept
      if (!decls.length) return f.createNotEmittedStatement(n);
      return ts.setOriginalNode(ts.setTextRange(f.createVariableStatement(undefined, f.createVariableDeclarationList(decls, ts.NodeFlags.None)), n), n);
    }
    if (ts.isExportDeclaration(n)) {
      if (!n.moduleSpecifier && !n.isTypeOnly && n.exportClause && ts.isNamedExports(n.exportClause) && n.exportClause.elements.length === 0) return f.createNotEmittedStatement(n);
      fail(what(sf, n) + 'an export that is not allowed: ' + textOf(sf, n));
    }
    if (ts.isExportAssignment(n)) fail(what(sf, n) + 'export default / export = is not allowed');
    if (!isExport(n)) return n;
    if ((ts.getModifiers(n) || []).some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)) fail(what(sf, n) + 'export default is not allowed');
    if (ts.isFunctionDeclaration(n) && n.name) {
      exported.push(n.name.text);
      return f.updateFunctionDeclaration(n, noExport(n.modifiers), n.asteriskToken, n.name, n.typeParameters, n.parameters, n.type, n.body);
    }
    if (ts.isVariableStatement(n) && (n.declarationList.flags & ts.NodeFlags.Const)) {
      for (const d of n.declarationList.declarations) { if (!ts.isIdentifier(d.name)) fail(what(sf, n) + 'export const with a pattern is not allowed'); exported.push(d.name.text); }
      return f.updateVariableStatement(n, noExport(n.modifiers), n.declarationList);
    }
    fail(what(sf, n) + 'only export function and export const are allowed: ' + textOf(sf, n));
  }).filter(Boolean);
  deps.set(mod, uses); names.set(mod, exported);
  // the list keeps its place in the source too: the comment at the head of a file (detached by a blank line) is placed by it
  return f.updateSourceFile(sf, ts.setTextRange(f.createNodeArray(statements), sf.statements));
};
const res = program.emit(undefined, (name, text) => { if (name.endsWith('.js')) emitted.set(basename(name, '.js'), text.replace(/\r\n/g, '\n').replace(/^ +/gm, '').trimEnd()); }, undefined, false, { after: [classic] });
if (res.emitSkipped) fail('tsc did not emit');
if (res.diagnostics.length) fail(ts.formatDiagnostics(res.diagnostics, { getCanonicalFileName: (f) => f, getCurrentDirectory: () => repo, getNewLine: () => '\n' }));
for (const m of mods) if (!emitted.has(m) || !names.has(m)) fail('core/src/' + m + '.ts was not emitted');

// 3. the modules wrapped, in the order of their imports
const order = [], seen = new Set();
const visit = (m, path) => { if (seen.has(m)) return; if (path.includes(m)) fail('imports in a circle: ' + path.concat(m).join(' → ')); for (const d of deps.get(m)) visit(d, path.concat(m)); seen.add(m); order.push(m); };
for (const m of mods) visit(m, []);
for (const m of WAITS) if (!mods.includes(m)) fail('no core/src/' + m + '.ts (WAITS)');
for (const m of mods) for (const d of deps.get(m)) if (WAITS.includes(d) && !WAITS.includes(m)) fail('core/src/' + m + '.ts imports ' + d + ', which is in a script that waits (qalc-voice.js, qalc-words.js, qalc-sayings.js)');
for (const m of LATER[0][1]) for (const d of deps.get(m)) if (LATER[1][1].includes(d)) fail('core/src/' + m + '.ts imports ' + d + ', which is in the script after it');
const version = JSON.parse(readFileSync(join(repo, 'node_modules', 'typescript', 'package.json'), 'utf8')).version;
const script = (name, list, core) => {
const quoted = ['// GENERATED by core/build-core.mjs from core/src/*.ts (TypeScript ' + version + '): do not edit. Change the .ts and run: npm run build:core',
  '(function () {', "'use strict';", core]
  .concat(list.map((m) => '// ---- core/src/' + m + '.ts\ncore.' + m + ' = (function () {\n' + emitted.get(m) + '\nreturn Object.freeze({ ' + names.get(m).join(', ') + ' });\n})();'))
  .concat(['})();', '']).join('\n');

// ((2.3.0, the reviewer of 12-24: the core under 494,000 bytes) a name of a part that needs no quotes without them, { "de": … } as { de: … }: by the syntax tree, 1.5 % of the script
const cuts = []; // (the places of the characters left out)
// ((2.3.0, NG-172) and the ";" of the last statement of a block, which the "}" ends: 0.5 %)
const ENDS = new Set([ts.SyntaxKind.ReturnStatement, ts.SyntaxKind.ExpressionStatement, ts.SyntaxKind.VariableStatement, ts.SyntaxKind.ThrowStatement, ts.SyntaxKind.BreakStatement, ts.SyntaxKind.ContinueStatement]);
(function walk(n) {
  if (ts.isPropertyAssignment(n) && ts.isStringLiteral(n.name) && /^[A-Za-z_$][\w$]*$/.test(n.name.text) && n.name.text !== '__proto__' && n.name.getText().length === n.name.text.length + 2)
    cuts.push(n.name.getStart(), n.name.getEnd() - 1);
  if (ts.isBlock(n) && quoted.startsWith('{\n', n.getStart())) cuts.push(n.getStart() + 1); // (and the end of the line after its "{")
  if (ts.isBlock(n) && n.statements.length) { const z = n.statements[n.statements.length - 1]; if (ENDS.has(z.kind) && quoted[z.getEnd() - 1] === ';') cuts.push(z.getEnd() - 1); }
  ts.forEachChild(n, walk);
})(ts.createSourceFile(name, quoted, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS));
// ((2.3.1, D-189) and the one space beside a sign that ends a word by itself, (a, b) => a === b as (a,b)=>a===b: 10 % of the script. (2.3.2: beside every sign, n > 1 as n>1, but between two
// signs, which may join into another one (? .5, a - -b), and after a regular expression, whose flags a word would be; and the end of a line that begins no statement of a function or of a module:
// if(x)⏎return y; 3 % more. A line for each of those statements stays, for git, which merges by lines, and for the place of an error.) The tokens are compared below
const TIGHT = /^(?:,|=>|=|===|!==|&&|\|\||:|\(|\)|\{|\}|\[|\]|;)$/, WORD = /[\p{L}\p{N}_$]/u, MARK = /["'`]/;
const leaves = (file) => { const l = []; (function leaf(n) { const k = n.getChildren(file); if (k.length) k.forEach(leaf); else if (n.getEnd() > n.getStart(file)) l.push([n.getStart(file), n.getEnd(), n.kind]); })(file); return l; };
{
  const file = ts.createSourceFile(name, quoted, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS), l = leaves(file), text = ([a, b]) => quoted.slice(a, b), gone = new Set(cuts), begins = new Set();
  (function walk(n) { if (ts.isSourceFile(n) || (ts.isBlock(n) && ts.isFunctionLike(n.parent))) n.statements.forEach((x) => begins.add(x.getStart(file))); ts.forEachChild(n, walk); })(file);
  for (let i = 1; i < l.length; i++) {
    const at = l[i - 1][1], a = quoted[at - 1], b = quoted[at + 1], line = quoted[at] === '\n';
    if (l[i][0] !== at + 1 || gone.has(at) || (line ? begins.has(at + 1) : quoted[at] !== ' ')) continue;
    if (TIGHT.test(text(l[i - 1])) || TIGHT.test(text(l[i])) || (WORD.test(a) !== WORD.test(b) && !(l[i - 1][2] === ts.SyntaxKind.RegularExpressionLiteral && WORD.test(b))) || MARK.test(a) || MARK.test(b)) cuts.push(at);
  }
}
let out = '', done = 0;
for (const a of cuts.sort((x, y) => x - y)) { out += quoted.slice(done, a); done = a + 1; }
out += quoted.slice(done);

// 4. the syntax level
const sf = ts.createSourceFile(name, out, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS);
if (sf.parseDiagnostics && sf.parseDiagnostics.length) fail('not a valid script: ' + ts.flattenDiagnosticMessageText(sf.parseDiagnostics[0].messageText, '\n'));
{ // (token by token the script that tsc gave, but for the quotes and the ";" cut above)
  const file = ts.createSourceFile(name, quoted, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS), bare = (f, t) => leaves(f).map(([a, b]) => t.slice(a, b)).filter((x) => x !== ';').map((x) => (/^(["'])[A-Za-z_$][\w$]*\1$/.test(x) ? x.slice(1, -1) : x)).join('\n');
  const was = bare(file, quoted).split('\n'), now = bare(sf, out).split('\n'), at = was.findIndex((x, i) => x !== now[i]);
  if (at >= 0 || was.length !== now.length) fail('the cuts changed a token: ' + was.slice(at - 3, at + 4).join(' ') + ' | ' + now.slice(at - 3, at + 4).join(' '));
}
const bad = [];
(function walk(n) {
  if ((ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddleOrTemplateTail(n)) && n.getText(sf).includes('\n')) bad.push('a text over two lines (its indentation would be changed)');
  if (n.questionDotToken) bad.push('?.');
  if (n.kind === ts.SyntaxKind.BinaryExpression && n.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken) bad.push('??');
  if (n.kind === ts.SyntaxKind.PrivateIdentifier) bad.push('#');
  if (n.kind === ts.SyntaxKind.ImportDeclaration || n.kind === ts.SyntaxKind.ExportDeclaration || n.kind === ts.SyntaxKind.ExportAssignment || n.kind === ts.SyntaxKind.ImportKeyword) bad.push('import/export');
  ts.forEachChild(n, walk);
})(sf);
if (bad.length) fail(name + ': syntax above the level of app.js: ' + [...new Set(bad)].join(' '));
return out;
};
const first = order.filter((m) => !WAITS.includes(m)), later = order.filter((m) => WAITS.includes(m));
const scripts = [['qalc-core.js', script('qalc-core.js', first, 'var core = window.QalcCore = window.QalcCore || {};')], ['qalc-voice.js', script('qalc-voice.js', later.filter((m) => LATER[0][1].includes(m)), 'var core = window.QalcCore;')],
  ['qalc-words.js', script('qalc-words.js', later.filter((m) => LATER[1][1].includes(m)), 'var core = window.QalcCore; if (!core.spoken) { document.currentScript.remove(); return; }')],
  ['qalc-sayings.js', script('qalc-sayings.js', later.filter((m) => LATER[2][1].includes(m)), 'var core = window.QalcCore; if (!core.localwords) { document.currentScript.remove(); return; }')]]; // (without the one before it: the page reads both again, 0580-boot.js)

// 5. run as a classic script
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(scripts[0][1], ctx, { filename: 'qalc-core.js' });
const core = ctx.window.QalcCore;
if (later.some((m) => m in core)) fail('a module that waits is in qalc-core.js');
for (const [name, out] of scripts.slice(1)) vm.runInContext(out, ctx, { filename: name });
// (a function, or a constant made frozen: LIMITS)
for (const m of order) if (!core[m] || !names.get(m).every((n) => typeof core[m][n] === 'function' || (core[m][n] && Object.isFrozen(core[m][n])))) fail('window.QalcCore.' + m + ' is not complete');
if (core.numbers.exprText('-1.5') !== '−1.5' || core.numbers.readAmount('1.500,5', { dec: ',', group: '.' }).dec !== '1500.5') fail('the script does not work');

const told = { modules: first, waits: later, exported: order.map((m) => names.get(m).length), lines: scripts[0][1].split('\n').length };
if (CHECK) {
  for (const [name, out] of scripts) if ((existsSync(OUT(name)) ? readFileSync(OUT(name), 'utf8') : '') !== out) fail('app/assets/' + name + ' is not what tsc gives from core/src now: run npm run build:core and commit it');
  console.log(JSON.stringify(Object.assign({ check: 'same' }, told)));
} else {
  for (const [name, out] of scripts) writeFileSync(OUT(name), out);
  console.log(JSON.stringify(Object.assign({ written: scripts.map(([name, out]) => name + ' ' + Buffer.byteLength(out)).join(', ') }, told)));
}
