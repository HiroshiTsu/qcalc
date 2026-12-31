// The one door to TypeScript for the tools and the tests that walk through a source (2.5.2, D-256): TypeScript 7 (the compiler in Go), whose interface for scripts is another one than that of
// 6.0.3, the last version written in JavaScript. A program of its own parses, and gives the tree; this file gives it the names that the tools use (ts.createSourceFile, ts.forEachChild,
// ts.isCallExpression …), so that no tool speaks to the package itself: when its interface changes, this file changes.
// What is another way in 7, and is made here as it was:
//   - in a .js file the types of a JSDoc comment are put into the tree as nodes that are not in the text, /** @type {T} */ (x) as x as T: a script is given to it as .ts, which reads a comment as
//     a comment (the trees of all the scripts of the app were the same as those of 6.0.3, node by node: core/test/ts-door.test.ts keeps what the tools need of it);
//   - a hole of an array, [, a], is an empty BindingElement, not an OmittedExpression (isOmittedExpression);
//   - the errors of the parser are asked for (parseDiagnostics).
import { createRequire } from 'node:module';
import { API, DiagnosticCategory, ModuleKind, ModuleResolutionKind, TypeFlags, flattenDiagnosticMessage, formatDiagnostics, sortAndDeduplicateDiagnostics } from 'typescript-7/sync';
import { serverFS } from 'typescript-7/fs';
import * as ast from 'typescript-7/ast';

let api = null; // the program, started when the first source is read
const open = () => { if (!api) { api = new API({}); process.once('exit', () => { try { api.close(); } catch (e) { /* it ended by itself */ } }); } return api; };
const K = ast.SyntaxKind;
let count = 0;

const ts = Object.assign({}, ast, {
  DiagnosticCategory, ModuleKind, ModuleResolutionKind, TypeFlags, formatDiagnostics,
  flattenDiagnosticMessageText: flattenDiagnosticMessage,
  /** The tree of a text. target and parents are those of 6.0.3: every node of 7 has its parent, and the parser has one level. */
  createSourceFile(name, text, target, parents, kind) {
    const sf = open().createSourceFile('/ts-mjs/' + (++count) + '/' + name.replace(/^.*[\\/]/, '').replace(/\.[^.]*$/, '') + '.ts', text, { scriptKind: ast.ScriptKind.TS }).sourceFile;
    // (asked for only when somebody looks: the text read once more, as the script it is)
    let bad = null;
    return Object.defineProperty(sf, 'parseDiagnostics', { get: () => bad || (bad = (open().transpileModule(text, { reportDiagnostics: true, fileName: '/ts-mjs/' + (kind === 3 ? 'a.ts' : 'a.js') }).diagnostics || []).map((d) => ({ start: d.pos, code: d.code, messageText: d.text }))) });
  },
  version: createRequire(import.meta.url)('typescript-7/package.json').version,
  /** The files of a tsconfig.json (or those given), with other options: the errors as texts, and every module as JavaScript, name → text (emit). */
  compile(config, files, options) {
    const cfg = open().parseConfigFile(config), p = open().createProgram(files || cfg.fileNames, Object.assign({}, cfg.options, options));
    const all = (cfg.errors || []).concat(p.getProgramDiagnostics(), p.getSyntacticDiagnostics(), p.getGlobalDiagnostics(), p.getSemanticDiagnostics()).filter((d) => d.category === DiagnosticCategory.Error);
    return { errors: sortAndDeduplicateDiagnostics(all), text: (l) => formatDiagnostics(l, p),
      emit() { const r = p.getJavaScriptEmit(files); return { ok: !r.emitSkipped && !r.diagnostics.length, errors: r.diagnostics, out: new Map(Array.from(r.outputFiles, ([k, f]) => [k.replace(/^.*[\\/]/, ''), typeof f === 'string' ? f : f.text])) }; } };
  },
  /** The checker of some files, and their trees. */
  checker(files, options) { const p = open().createProgram(files, options); return { checker: p.getProject().checker, sourceOf: (f) => p.getSourceFile(f), nodeOf: (h) => h && h.resolve(p.getProject()) }; },
  /** A script and what each name in it is: symbolOf(identifier), valueOf(the { a } of an object: the a it is given), declOf(what it is: where it is declared). All asked at once: one question takes 0.1 ms, a page has 200,000 names. */
  scriptNames(text) {
    const file = '/ts-mjs/names.ts', own = new API({ fs: Object.assign(Object.fromEntries(['getAccessibleEntries', 'realpath', 'stat', 'writeFile', 'removeFile'].map((k) => [k, k === 'realpath' ? serverFS.identity : k === 'stat' ? serverFS.fakeStat : /File$/.test(k) ? serverFS.noop : () => ({ files: [], directories: [] })])),
      { readFile: (f) => (f === file ? text : undefined), fileExists: (f) => f === file, directoryExists: (d) => file.startsWith(d) }) });
    process.once('exit', () => { try { own.close(); } catch (e) { /* it ended by itself */ } });
    const program = own.createProgram([file], { noLib: true, noEmit: true, target: ast.ScriptTarget.ES2023, types: [] }), sf = program.getSourceFile(file), ids = [], shorts = [];
    (function walk(n) { if (ast.isIdentifier(n)) ids.push(n); if (ast.isShorthandPropertyAssignment(n)) shorts.push(n); n.forEachChild(walk); })(sf);
    const ck = program.getProject().checker, all = (l, f) => { const m = new Map(); for (let i = 0; i < l.length; i += 20000) { const part = l.slice(i, i + 20000); f(part).forEach((s, j) => { if (s) m.set(part[j], s); }); } return m; };
    const of = all(ids, (l) => ck.getSymbolAtLocation(l)), decls = new Map(), value = new Map(shorts.map((n) => [n, ck.getShorthandAssignmentValueSymbol(n)]));
    return { sf, symbolOf: (n) => of.get(n), valueOf: (n) => value.get(n), declOf: (s) => (s.valueDeclaration ? (decls.has(s) ? decls : decls.set(s, s.valueDeclaration.resolve(program.getProject()))).get(s) : null) };
  },
  forEachChild: (n, f, list) => n.forEachChild(f, list),
  getModifiers: (n) => n.modifiers && Array.from(n.modifiers),
  isOmittedExpression: (n) => n.kind === K.OmittedExpression || (n.kind === K.BindingElement && !n.name),
  isParameter: ast.isParameterDeclaration, isGetAccessor: ast.isGetAccessorDeclaration, isSetAccessor: ast.isSetAccessorDeclaration,
  isStringLiteralLike: (n) => n.kind === K.StringLiteral || n.kind === K.NoSubstitutionTemplateLiteral
});
export default ts;
