// app/assets/app.js in two scripts for the start of the app (2.3.2, item 46): app-1.js, what the first screen needs, and app-2.js, the graphs, the 3D view, the shapes, the statistics
// and the tools, more than half of it, read when the first screen is there. app.js stays the whole page in one script, for the tests and the tools that read it, and is not in the app.
//   Both are made from app.js, by its statements (the TypeScript parser; each name to its declaration): a statement of start() that is in a part named in LATER goes to app-2.js, but the ones
// that the first screen reads at once (FIRST), with what they use themselves. Nothing else changes: the order of the statements stays in each, and
//   · a name of app-1.js in app-2.js is the same thing: a const or a function is handed over, a let is read and written where it is (_$.name);
//   · a function of app-2.js called before it is there waits for it (const LATER in 0580-boot.js: there); taps on anything but the keys wait too, and no expression is worked out before.
// Written and checked by core/tools/build-app.mjs.
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ts = createRequire(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'package.json'))('typescript');
/** The parts that wait. */
export const LATER = /^0(?:18|19|2\d|3[0-7]|44|46|47|48|49)\d?/;
/** Names of those parts that the first screen, or typing, reads at once: they stay in app-1.js, with what they use. */
export const FIRST = ['CODECS', 'statsAmbiguous', 'AND_WORD', 'itKindOf', 'sigDigits', 'short', 'statNum', 'STAT_MAX', 'NOTE_MAX', 'DIG_KINDS', 'DIG_MAX', 'DIG_DEF', 'digUIs', 'digits', 'digitsGroupChanged', 'unitWord',
  'toolNorm', 'cardForLine', 'unitKind', 'toolFresh', 'SECTION_CARD', 'FN_CARD', 'answerPng', 'shareData', 'keyWhere', 'P', 'Q3', 'statsFmtTo', 'messageSheet', 'askText', 'askNumber'];
const MARK = 'const LATER = null;';

/** A script without its comments and the space at the start of its lines, a third of app.js, which the phone read at each start: the tokens stay the same, one after the other (checked), and
 * a line break stays one (some statements end with it). The comments are in page/app/*.js, and in app.js. */
export function lean(text) {
  const tokens = (t) => { const f = ts.createSourceFile('/lean.js', t, ts.ScriptTarget.ES2023, true, ts.ScriptKind.JS), l = []; (function walk(n) { if (n.kind >= ts.SyntaxKind.FirstJSDocNode && n.kind <= ts.SyntaxKind.LastJSDocNode) return; const c = n.getChildren(f); if (c.length) c.forEach(walk); else if (n.end > n.getStart(f)) l.push([n.pos, n.getStart(f), n.end]); })(f); return l; };
  const list = tokens(text); let out = '', end = 0;
  for (const [, a, b] of list) { const gap = text.slice(end, a); out += (gap.includes('\n') ? '\n' : gap ? ' ' : '') + text.slice(a, b); end = b; }
  out = text.slice(0, text.indexOf('\n') + 1) + out.replace(/^\n/, '') + '\n';
  const again = tokens(out); if (again.length !== list.length || again.some(([, a, b], i) => out.slice(a, b) !== text.slice(list[i][1], list[i][2]))) throw new Error('split-start: the script without comments is not the same script');
  return out;
}

/** text: app.js; partOf(line): the part a line (from 1) is in. */
export function split(text, partOf) {
  const sf = ts.createSourceFile('/app.js', text, ts.ScriptTarget.ES2023, true, ts.ScriptKind.JS), stop = (m) => { throw new Error('split-start: ' + m); };
  const host = ts.createCompilerHost({}); host.getSourceFile = (n) => (n === '/app.js' ? sf : undefined); host.fileExists = (n) => n === '/app.js';
  const ck = ts.createProgram(['/app.js'], { allowJs: true, noLib: true, noResolve: true, target: ts.ScriptTarget.ES2023 }, host).getTypeChecker();
  let start = null;
  (function find(n) { if (start) return; if (ts.isFunctionExpression(n) && n.name && n.name.text === 'start') { start = n; return; } ts.forEachChild(n, find); })(sf);
  if (!start) stop('no function start() in app.js');
  const list = start.body.statements, lineAt = (p) => sf.getLineAndCharacterOfPosition(p).line + 1, late = (st) => st.parent === start.body && LATER.test(partOf(lineAt(st.getStart(sf))));
  // the names of start(): what they are and where they are declared
  const names = new Map(), byName = new Map();
  // (those before start(), in the function around it, too: LANG, tr, store …)
  let around = start.parent; while (around && !(ts.isBlock(around) && ts.isFunctionLike(around.parent))) around = around.parent;
  const outer = around ? [...around.statements].filter((st) => !(st.pos <= start.pos && start.end <= st.end)) : [];
  for (const st of outer.concat([...list])) {
    const add = (id, kind) => { const d = { name: id.text, kind, st, id }; names.set(ck.getSymbolAtLocation(id), d); if (byName.has(id.text)) stop('two of ' + id.text); byName.set(id.text, d); };
    if (ts.isFunctionDeclaration(st)) add(st.name, 'fn');
    else if (ts.isClassDeclaration(st)) add(st.name, 'const');
    else if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) (function each(n) { if (ts.isIdentifier(n)) add(n, st.declarationList.flags & ts.NodeFlags.Let ? 'let' : d.initializer && (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer)) ? 'fn' : 'const'); else for (const e of n.elements) if (e.name) each(e.name); })(d.name);
  }
  const uses = new Map();
  for (const st of list) {
    const u = []; uses.set(st, u);
    (function walk(n) {
      if (ts.isIdentifier(n)) { const short = n.parent && ts.isShorthandPropertyAssignment(n.parent) && n.parent.name === n, y = short ? ck.getShorthandAssignmentValueSymbol(n.parent) : ck.getSymbolAtLocation(n), d = names.get(y); if (d && d.id !== n) u.push({ d, n, short }); else if (!d && y && y.valueDeclaration && (ts.isVariableDeclaration(y.valueDeclaration) || ts.isFunctionDeclaration(y.valueDeclaration) || ts.isBindingElement(y.valueDeclaration)) && late(st) && !(y.valueDeclaration.pos >= st.pos && y.valueDeclaration.end <= st.end) && y.valueDeclaration.getSourceFile() === sf) stop(n.text + ' in line ' + lineAt(n.getStart(sf)) + ' is no name of start() nor of the function around it'); }
      ts.forEachChild(n, walk);
    })(st);
  }
  // what stays in the first although it is in a part that waits
  const kept = new Set(), queue = FIRST.map((n) => (byName.get(n) || stop('no ' + n + ' in app.js')).st);
  while (queue.length) { const st = queue.pop(); if (kept.has(st) || !late(st)) continue; kept.add(st); for (const { d } of uses.get(st)) queue.push(d.st); }
  const second = new Set(list.filter((st) => late(st) && !kept.has(st)));
  const taken = new Map(), given = new Map(); // the names of the first that the second uses; those of the second that the first uses
  for (const st of list) for (const { d } of uses.get(st)) if (second.has(st) !== second.has(d.st)) (second.has(st) ? taken : given).set(d.name, d);
  for (const d of given.values()) if (d.kind === 'let') stop(d.name + ' is a let of a part that waits and the first screen uses it: put it into FIRST');
  // a name of the second that the first uses as soon as it is read would be missing there
  const at1 = (n) => { for (let p = n.parent; p !== start.body; p = p.parent) if (ts.isFunctionLike(p)) return false; return true; };
  for (const st of list) if (!second.has(st)) for (const { d, n } of uses.get(st)) if (second.has(d.st) && at1(n)) stop(d.name + ' is used at once in line ' + lineAt(n.getStart(sf)) + ' and waits: put it into FIRST');

  // app-1.js: app.js without the statements that wait
  const cuts = [...second].map((st) => [st.getFullStart(), st.end]), fns = [...given.values()].filter((d) => d.kind === 'fn').map((d) => d.name), consts = [...given.values()].filter((d) => d.kind !== 'fn').map((d) => d.name);
  let one = '', from = 0;
  for (const [a, b] of cuts) { one += text.slice(from, a); from = b; }
  one += text.slice(from);
  const handed = [...taken.values()].filter((d) => d.kind !== 'let').map((d) => d.name).sort(), live = [...taken.values()].filter((d) => d.kind === 'let').map((d) => d.name).sort(), all = fns.concat(consts);
  if (one.split(MARK).length !== 2) stop('"' + MARK + '" is to stand once in app.js');
  one = one.replace(MARK, () => '// (made by core/tools/split-start.mjs: the names of app-2.js, and those it is given)\n'
    + '  let ' + fns.map((n) => n + ' = (...a) => LATER.there.then(() => ' + n + '(...a))').concat(consts).join(', ') + ';\n'
    + '  const LATER = laterScript(\'app-2.js\', () => ({ ' + handed.join(', ') + ',\n    '
    + live.map((n) => 'get ' + n + '() { return ' + n + '; }, set ' + n + '(v) { ' + n + ' = v; }').join(', ') + ',\n    $take(o) { ({ ' + all.map((n) => n + ' = ' + n).join(', ') + ' } = o); } }));');
  // app-2.js: they, in the same order, with the let of the first read where they are
  let two = '';
  for (const st of list) {
    if (!second.has(st)) continue;
    let t = '', p = st.getFullStart();
    for (const { d, n, short } of uses.get(st)) if (!second.has(d.st) && d.kind === 'let') { const a = n.getStart(sf); t += text.slice(p, a) + (short ? d.name + ': _$.' : '_$.') + d.name; p = n.end; }
    two += t + text.slice(p, st.end);
  }
  const decls = fns.filter((n) => ts.isFunctionDeclaration(byName.get(n).st)), later = all.filter((n) => !decls.includes(n));
  two = '// GENERATED by core/tools/split-start.mjs from page/app/*.js: do not edit. The parts of the page that are read after the first screen (app-1.js).\n\'use strict\';\nwindow.QCALC_LATER = (function later(_$) {\n'
    + '  const { ' + handed.join(', ') + ' } = _$;\n  _$.$take({ ' + decls.join(', ') + ' });\n' + two.replace(/^\n+/, '') + '\n  _$.$take({ ' + later.join(', ') + ' });\n});\n';
  one = '// GENERATED by core/tools/split-start.mjs from page/app/*.js: do not edit.\n' + one;
  one = lean(one); two = lean(two);
  for (const [n, t] of [['app-1.js', one], ['app-2.js', two]]) { const s = ts.createSourceFile(n, t, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS); if (s.parseDiagnostics.length) stop(n + ' is not a script: ' + ts.flattenDiagnosticMessageText(s.parseDiagnostics[0].messageText, ' ') + ' at ' + t.slice(Math.max(0, s.parseDiagnostics[0].start - 60), s.parseDiagnostics[0].start + 60)); }
  return { one, two, info: { 'app-1.js': one.length, 'app-2.js': two.length, waits: fns.length, handed: handed.length, live: live.length, consts } };
}
