// Builds app/assets/qalc-core.js from the TypeScript of core/src (refactor/pilot-price-split, 12-15, D-046, design-review-5 §3 #3).
// 1. tsc (the pinned version of package.json, the options of tsconfig.json) writes each module as JavaScript, in memory;
// 2. each module's JavaScript, read as a syntax tree (its places, not a search in the text: ChatGPT's review of 12-15 【3】), is made the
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
// ((2.3.2, the owner's limit of the core and item 46) the modules in WAITS, which read the words of an expression, are written to scripts of their own, app/assets/qalc-tex.js, qalc-voice.js, qalc-words.js, qalc-phrases.js and qalc-offers.js: the page reads them when the
// first screen is there (page/app/0580-boot.js). They may import the others; no other may import one of them)
// Usage: node core/build-core.mjs            write app/assets/qalc-core.js, qalc-voice.js, qalc-words.js, qalc-phrases.js and qalc-offers.js
//        node core/build-core.mjs --check    exit 1 when a committed file is not what tsc gives now (CI)
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import ts from './tools/ts.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..');
// (four scripts, so that each stays small, and each needs those before it: the LaTeX of the textbook input and the gate, what is said, the words of the ten languages and the unit an answer is shown in, the ways of saying a sum and the questions of every day)
const LATER = [['qalc-tex.js', ['texread', 'evidence', 'unitplace']], ['qalc-voice.js', ['voice', 'spoken']], ['qalc-words.js', ['localwords', 'answerunit', 'sides']], ['qalc-phrases.js', ['asform', 'phrases']], ['qalc-offers.js', ['offers']]], WAITS = LATER.flatMap(([, l]) => l), OUT = (name) => join(repo, 'app', 'assets', name);
const CHECK = process.argv.includes('--check');
const fail = (msg) => { console.error('build-core: ' + msg); process.exit(1); };

// 1. tsc, in memory
const src = join(here, 'src');
const files = readdirSync(src).filter((f) => f.endsWith('.ts')).sort().map((f) => join(src, f));
const program = ts.compile(join(repo, 'tsconfig.json'), files, { noEmit: false, outDir: join(here, '.out'), rootDir: src, declaration: false, sourceMap: false, removeComments: true });
if (program.errors.length) fail(program.text(program.errors));
const emitted = new Map(), deps = new Map(), names = new Map();
const modOf = (f) => basename(f).replace(/\.[cm]?[jt]s$/, '');
const mods = files.map(modOf).sort();
// ((R3) the name of a module is the name of its namespace, window.QalcCore.<name>: one word, so that the script is valid)
for (const m of mods) if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(m)) fail('core/src/' + m + '.ts: the name of a module must be one word (letters, digits, _)');
// 2. on the tree of each module's JavaScript (types erased, imports used only as types gone): the statements that import or export are changed at their places in the text; nothing else is
// ((2.5.2, D-256) TypeScript 7 takes no transformer into its emit, as 6.0.3 did; the scripts are the same, byte by byte)
const classic = (mod, text) => {
  const sf = ts.createSourceFile(mod + '.js', text, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS), uses = [], exported = [], K = ts.SyntaxKind;
  const head = (n) => n.getText(sf).split('\n')[0];
  // (for the messages: the line of the source that begins as the statement does; the JavaScript has other lines)
  const same = (t) => t.replace(/\.[jt]s\b|["';\s]/g, ''), what = (n) => { const h = same(head(n)).slice(0, 24), at = readFileSync(join(src, mod + '.ts'), 'utf8').split('\n').findIndex((l) => same(l).startsWith(h)); return 'core/src/' + mod + '.ts' + (at < 0 ? '' : ':' + (at + 1)) + ': '; };
  let out = '', from = 0;
  const put = (a, b, t) => { out += text.slice(from, a) + t; from = b; };
  const drop = (n) => put(n.getStart(sf), n.getEnd() + (text[n.getEnd()] === '\n' ? 1 : 0), ''); // (the statement and the end of its line)
  for (const n of sf.statements) {
    if (ts.isImportDeclaration(n)) {
      const spec = ts.isStringLiteral(n.moduleSpecifier) ? n.moduleSpecifier.text : '';
      const m = /^\.\/([A-Za-z]\w*)\.[jt]s$/.exec(spec), c = n.importClause;
      if (!m || !mods.includes(m[1]) || m[1] === mod) fail(what(n) + 'imports "' + spec + '", not another module of core/src');
      if (!c || c.name || !c.namedBindings || !ts.isNamedImports(c.namedBindings)) fail(what(n) + 'only named imports are allowed: ' + head(n));
      uses.push(m[1]);
      const l = Array.from(c.namedBindings.elements, (e) => e.name.text + ' = core.' + m[1] + '.' + (e.propertyName || e.name).text);
      if (l.length) put(n.getStart(sf), n.getEnd(), 'var ' + l.join(', ') + ';'); else drop(n);
      continue;
    }
    if (ts.isExportDeclaration(n)) {
      if (!n.moduleSpecifier && n.exportClause && ts.isNamedExports(n.exportClause) && n.exportClause.elements.length === 0) { drop(n); continue; }
      fail(what(n) + 'an export that is not allowed: ' + head(n));
    }
    if (ts.isExportAssignment(n)) fail(what(n) + 'export default / export = is not allowed');
    const mark = (ts.getModifiers(n) || []).find((m) => m.kind === K.ExportKeyword);
    if (!mark) continue;
    if (ts.getModifiers(n).some((m) => m.kind === K.DefaultKeyword)) fail(what(n) + 'export default is not allowed');
    if (ts.isFunctionDeclaration(n) && n.name) exported.push(n.name.text);
    else if (ts.isVariableStatement(n) && (n.declarationList.flags & ts.NodeFlags.Const)) {
      for (const d of n.declarationList.declarations) { if (!ts.isIdentifier(d.name)) fail(what(n) + 'export const with a pattern is not allowed'); exported.push(d.name.text); }
    } else fail(what(n) + 'only export function and export const are allowed: ' + head(n));
    put(mark.getStart(sf), mark.getEnd() + 1, '');
  }
  deps.set(mod, uses); names.set(mod, exported);
  return out + text.slice(from);
};
const res = program.emit();
if (!res.ok) fail('tsc did not emit\n' + program.text(res.errors));
for (const [name, text] of res.out) if (name.endsWith('.js')) emitted.set(modOf(name), classic(modOf(name), text.replace(/\r\n/g, '\n')).replace(/^ +/gm, '').trimEnd());
for (const m of mods) if (!emitted.has(m) || !names.has(m)) fail('core/src/' + m + '.ts was not emitted');

// 3. the modules wrapped, in the order of their imports
const order = [], seen = new Set();
const visit = (m, path) => { if (seen.has(m)) return; if (path.includes(m)) fail('imports in a circle: ' + path.concat(m).join(' → ')); for (const d of deps.get(m)) visit(d, path.concat(m)); seen.add(m); order.push(m); };
for (const m of mods) visit(m, []);
for (const m of WAITS) if (!mods.includes(m)) fail('no core/src/' + m + '.ts (WAITS)');
for (const m of mods) for (const d of deps.get(m)) if (WAITS.includes(d) && !WAITS.includes(m)) fail('core/src/' + m + '.ts imports ' + d + ', which is in a script that waits (qalc-tex.js, qalc-voice.js, qalc-words.js, qalc-phrases.js, qalc-offers.js)');
for (const [i, [, l]] of LATER.entries()) for (const m of l) for (const d of deps.get(m)) if (LATER.slice(i + 1).some(([, x]) => x.includes(d))) fail('core/src/' + m + '.ts imports ' + d + ', which is in a script after it');
const version = ts.version;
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
const scripts = [['qalc-core.js', script('qalc-core.js', first, 'var core = window.QalcCore = window.QalcCore || {};')], ...LATER.map(([name, l], i) => [name, script(name, later.filter((m) => l.includes(m)), 'var core = window.QalcCore;' + (i ? ' if (!core.' + LATER[i - 1][1].slice(-1)[0] + ') { document.currentScript.remove(); return; }' : ''))])]; // (without the one before it: the page reads them again, 0580-boot.js)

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
