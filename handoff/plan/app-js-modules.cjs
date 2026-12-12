// (C-2 of handoff/agents/qcalc-impl.md, 12-12) The functions of app.js that touch neither the page nor a state: a list for
// handoff/plan/app-js-modules.md. It reads app.js only and changes nothing. It needs acorn and acorn-walk on the PC (not in the
// app; NODE_PATH to them), as the analysis is of the syntax, not of the text.
// Usage, from the root of the repository: NODE_PATH=… node handoff/plan/app-js-modules.cjs > handoff/plan/app-js-modules.tsv
//
// What is pure here: a function (or const name = arrow) at the level of app.js's main function whose free names are only
//   - globals of the language that give the same answer for the same arguments (Math, Number, String, JSON, BigInt, …), and
//   - other names of that level that are pure themselves, or constants whose value is fixed when app.js is read (a const of
//     literals, or of pure calls of literals).
// "text": pure but for tr()/trf(), LANG and JA (the text depends on the language chosen, which is fixed while the page is open).
// Anything else (document, window, localStorage, $, el, Bridge, history, S, Q3, … or a name that is assigned again) is not pure:
// the first such name is given. Date, Intl and Math.random are not pure (the time, the phone's region, chance).
'use strict';
const fs = require('node:fs');
const acorn = require('acorn');
const walk = require('acorn-walk');
const src = fs.readFileSync(process.argv[2] || 'app/assets/app.js', 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script', locations: true, allowHashBang: true });
const lineOf = (pos) => src.slice(0, pos).split('\n').length;

// the main function: the (function () { … })() of the file, and in it start(), which holds most of the page (both levels are listed)
let iife = null;
for (const st of ast.body) if (st.type === 'ExpressionStatement' && st.expression.type === 'CallExpression' && st.expression.callee.type === 'FunctionExpression') iife = st.expression.callee.body;
if (!iife) throw new Error('the main function of app.js was not found');
const startFn = iife.body.find((st) => st.type === 'FunctionDeclaration' && st.id.name === 'start');
const main = { type: 'BlockStatement', body: iife.body.filter((st) => st !== startFn).concat(startFn ? startFn.body.body : []), start: iife.start, end: iife.end };

const PURE_GLOBALS = new Set(['Math', 'Number', 'String', 'Boolean', 'Array', 'Object', 'JSON', 'BigInt', 'RegExp', 'Map', 'Set', 'WeakMap', 'Symbol',
  'isFinite', 'isNaN', 'parseFloat', 'parseInt', 'Infinity', 'NaN', 'undefined', 'Error', 'TypeError', 'RangeError', 'Float64Array', 'Float32Array',
  'Int32Array', 'Uint8Array', 'Uint16Array', 'Uint32Array', 'Int8Array', 'Int16Array', 'Uint8ClampedArray', 'encodeURIComponent', 'decodeURIComponent',
  'escape', 'unescape', 'Promise', 'arguments']);
const TEXT = new Set(['tr', 'trf', 'LANG', 'JA']); // (the language: chosen when the page is loaded, fixed while it is open)
// impure members of pure globals
const IMPURE_MEMBERS = new Set(['Math.random', 'Date.now', 'performance.now']);

// the names declared at the main function's level, and the lines of the section headers
const top = new Map(); // name -> { kind, node, line, end }
for (const st of main.body) {
  if (st.type === 'FunctionDeclaration') top.set(st.id.name, { kind: 'function', node: st, init: st, line: lineOf(st.start), end: lineOf(st.end) });
  else if (st.type === 'VariableDeclaration') {
    for (const d of st.declarations) {
      const names = [];
      (function collect(p) {
        if (!p) return;
        if (p.type === 'Identifier') names.push(p.name);
        else if (p.type === 'ObjectPattern') p.properties.forEach((q) => collect(q.type === 'RestElement' ? q.argument : q.value));
        else if (p.type === 'ArrayPattern') p.elements.forEach(collect);
        else if (p.type === 'AssignmentPattern') collect(p.left);
        else if (p.type === 'RestElement') collect(p.argument);
      })(d.id);
      for (const nm of names) {
        const fn = d.init && (d.init.type === 'ArrowFunctionExpression' || d.init.type === 'FunctionExpression');
        top.set(nm, { kind: fn ? 'function' : st.kind, node: d, init: d.init, line: lineOf(d.start), end: lineOf(d.end), pattern: d.id.type !== 'Identifier' });
      }
    }
  } else if (st.type === 'ClassDeclaration') top.set(st.id.name, { kind: 'class', node: st, init: st, line: lineOf(st.start), end: lineOf(st.end) });
}
const headers = [];
src.split('\n').forEach((l, i) => { const m = /^ {2}\/\/ -{5,} (.+)$/.exec(l); if (m) headers.push([i + 1, m[1].trim()]); });
const sectionOf = (line) => { let s = ''; for (const [l, t] of headers) { if (l <= line) s = t; else break; } return s; };

// the names of the main level that are assigned again anywhere (x = …, x += …, x++): not constants
const reassigned = new Set();
walk.full(main, (n) => {
  if (n.type === 'AssignmentExpression' && n.left.type === 'Identifier') reassigned.add(n.left.name);
  if (n.type === 'UpdateExpression' && n.argument.type === 'Identifier') reassigned.add(n.argument.name);
});

// the names of the main level whose objects are changed in place anywhere (x.y = …, x.y++, delete x.y, x.push(…), Object.assign(x, …)):
// state, not constants. (By the name only, not by its scope: a local of the same name counts too, so the list errs toward "not pure".)
const MUTATORS = new Set(['push', 'pop', 'shift', 'unshift', 'splice', 'sort', 'reverse', 'fill', 'copyWithin', 'set', 'delete', 'clear', 'add']);
const rootOf = (n) => { while (n && (n.type === 'MemberExpression' || n.type === 'ChainExpression')) n = n.type === 'ChainExpression' ? n.expression : n.object; return n && n.type === 'Identifier' ? n.name : null; };
const mutated = new Set();
walk.full(main, (n) => {
  if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression') mutated.add(rootOf(n.left));
  if (n.type === 'UpdateExpression' && n.argument.type === 'MemberExpression') mutated.add(rootOf(n.argument));
  if (n.type === 'UnaryExpression' && n.operator === 'delete') mutated.add(rootOf(n.argument));
  if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression') {
    const c = n.callee;
    if (!c.computed && MUTATORS.has(c.property.name)) mutated.add(rootOf(c.object));
    if (!c.computed && c.object.type === 'Identifier' && c.object.name === 'Object' && c.property.name === 'assign' && n.arguments[0]) mutated.add(rootOf(n.arguments[0]));
  }
});

// the free names of a node (names used that it does not declare itself), with the members used of globals
function freeNames(node) {
  const free = new Set(), members = new Set();
  // scopes: a stack of sets of names declared
  function declared(scopes, name) { return scopes.some((s) => s.has(name)); }
  function patternNames(p, out) {
    if (!p) return;
    if (p.type === 'Identifier') out.add(p.name);
    else if (p.type === 'ObjectPattern') p.properties.forEach((q) => patternNames(q.type === 'RestElement' ? q.argument : q.value, out));
    else if (p.type === 'ArrayPattern') p.elements.forEach((e) => patternNames(e, out));
    else if (p.type === 'AssignmentPattern') patternNames(p.left, out);
    else if (p.type === 'RestElement') patternNames(p.argument, out);
  }
  // the names declared directly in a block or function body (var, let, const, function, class), hoisted to the block
  function blockNames(body, out) {
    for (const st of body) {
      if (st.type === 'VariableDeclaration') st.declarations.forEach((d) => patternNames(d.id, out));
      else if (st.type === 'FunctionDeclaration' || st.type === 'ClassDeclaration') out.add(st.id.name);
    }
    // var anywhere in the function (not in nested functions)
  }
  function varNames(n, out) {
    walk.recursive(n, null, {
      Function() { }, // not into nested functions
      VariableDeclaration(d, st, c) { if (d.kind === 'var') d.declarations.forEach((x) => patternNames(x.id, out)); d.declarations.forEach((x) => { if (x.init) c(x.init, st); }); }
    });
  }
  function visit(n, scopes) {
    if (!n || typeof n.type !== 'string') return;
    switch (n.type) {
      case 'Identifier':
        if (!declared(scopes, n.name)) free.add(n.name);
        return;
      case 'MemberExpression':
        if (n.object.type === 'Identifier' && !n.computed && !declared(scopes, n.object.name)) members.add(n.object.name + '.' + n.property.name);
        visit(n.object, scopes);
        if (n.computed) visit(n.property, scopes);
        return;
      case 'Property':
        if (n.computed) visit(n.key, scopes);
        visit(n.value, scopes);
        return;
      case 'PropertyDefinition': case 'MethodDefinition':
        if (n.computed) visit(n.key, scopes);
        visit(n.value, scopes);
        return;
      case 'LabeledStatement': visit(n.body, scopes); return;
      case 'BreakStatement': case 'ContinueStatement': return;
      case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': {
        const s = new Set();
        if (n.id && n.type === 'FunctionExpression') s.add(n.id.name);
        n.params.forEach((p) => patternNames(p, s));
        if (n.body.type === 'BlockStatement') { blockNames(n.body.body, s); varNames(n.body, s); }
        const inner = scopes.concat([s]);
        n.params.forEach((p) => visitPattern(p, inner));
        if (n.body.type === 'BlockStatement') n.body.body.forEach((st) => visit(st, inner)); else visit(n.body, inner);
        return;
      }
      case 'ClassDeclaration': case 'ClassExpression': {
        if (n.superClass) visit(n.superClass, scopes);
        n.body.body.forEach((m) => visit(m, scopes));
        return;
      }
      case 'BlockStatement': case 'StaticBlock': {
        const s = new Set(); blockNames(n.body, s);
        const inner = scopes.concat([s]);
        n.body.forEach((st) => visit(st, inner));
        return;
      }
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': {
        const s = new Set();
        const init = n.type === 'ForStatement' ? n.init : n.left;
        if (init && init.type === 'VariableDeclaration') init.declarations.forEach((d) => patternNames(d.id, s));
        const inner = scopes.concat([s]);
        for (const k of ['init', 'test', 'update', 'left', 'right', 'body']) if (n[k]) visit(n[k], inner);
        return;
      }
      case 'CatchClause': {
        const s = new Set(); patternNames(n.param, s);
        visit(n.body, scopes.concat([s]));
        return;
      }
      case 'VariableDeclarator':
        visitPattern(n.id, scopes);
        if (n.init) visit(n.init, scopes);
        return;
      case 'SwitchStatement': {
        const s = new Set();
        n.cases.forEach((cs) => blockNames(cs.consequent, s));
        visit(n.discriminant, scopes);
        const inner = scopes.concat([s]);
        n.cases.forEach((cs) => { if (cs.test) visit(cs.test, inner); cs.consequent.forEach((st) => visit(st, inner)); });
        return;
      }
      default:
        for (const k of Object.keys(n)) {
          if (k === 'type' || k === 'start' || k === 'end' || k === 'loc') continue;
          const v = n[k];
          if (Array.isArray(v)) v.forEach((x) => x && typeof x.type === 'string' && visit(x, scopes));
          else if (v && typeof v.type === 'string') visit(v, scopes);
        }
    }
  }
  function visitPattern(p, scopes) {
    // default values in patterns are expressions
    if (!p) return;
    if (p.type === 'AssignmentPattern') { visitPattern(p.left, scopes); visit(p.right, scopes); }
    else if (p.type === 'ObjectPattern') p.properties.forEach((q) => { if (q.type === 'RestElement') visitPattern(q.argument, scopes); else { if (q.computed) visit(q.key, scopes); visitPattern(q.value, scopes); } });
    else if (p.type === 'ArrayPattern') p.elements.forEach((e) => visitPattern(e, scopes));
    else if (p.type === 'RestElement') visitPattern(p.argument, scopes);
  }
  visit(node, []);
  return { free, members };
}

// each name of the main level: its free names
const info = new Map();
for (const [name, t] of top) {
  const target = t.kind === 'function' && t.init !== t.node ? t.init : t.node.type === 'VariableDeclarator' ? t.init : t.node;
  const { free, members } = target ? freeNames(target) : { free: new Set(), members: new Set() };
  if (t.node.type === 'FunctionDeclaration' && t.node.id) free.delete(t.node.id.name);
  info.set(name, { ...t, free, members });
}

// purity, to a fixed point: pure, text (pure but for tr), or not (with the reason)
const state = new Map(); // name -> { cls: 'pure' | 'text' | 'no', why }
function judge(name, stack = new Set()) {
  if (state.has(name)) return state.get(name);
  const t = info.get(name);
  if (!t) return { cls: 'no', why: name };
  if (stack.has(name)) return { cls: 'pure', why: '' }; // a cycle: judged by its other names
  stack.add(name);
  let cls = 'pure', why = '';
  if (t.kind === 'class') { cls = 'no'; why = 'class'; }
  if (t.kind === 'let' || t.kind === 'var' || reassigned.has(name)) { cls = 'no'; why = name + ' (assigned again)'; }
  else if (t.kind !== 'function' && mutated.has(name)) { cls = 'no'; why = name + ' (changed in place)'; }
  if (cls !== 'no' && t.kind === 'const' && t.init && /^(NewExpression)$/.test(t.init.type)) { cls = 'no'; why = 'new ' + (t.init.callee.name || '…'); }
  // (the pure functions already in a file of their own: math3d.js, refactor/math3d)
  if (t.init && t.init.type === 'MemberExpression' && t.init.object.name === 'window' && t.init.property.name === 'QalcMath3d') { stack.delete(name); const r = { cls: 'pure', why: '' }; state.set(name, r); return r; }
  for (const m of t.members) if (IMPURE_MEMBERS.has(m) && cls !== 'no') { cls = 'no'; why = m; }
  if (cls !== 'no') {
    for (const f of [...t.free].sort()) {
      if (PURE_GLOBALS.has(f)) continue;
      if (TEXT.has(f)) { cls = 'text'; continue; }
      if (!top.has(f)) { cls = 'no'; why = f; break; }
      const j = judge(f, stack);
      if (j.cls === 'no') { cls = 'no'; why = f + (j.why && j.why !== f ? ' → ' + j.why : ''); break; }
      if (j.cls === 'text') cls = 'text';
    }
  }
  stack.delete(name);
  const r = { cls, why };
  state.set(name, r);
  return r;
}
for (const name of top.keys()) judge(name);

// who uses each name (the lines of the main level's functions that use it), and the tests that name it
const usedBy = new Map();
for (const [name, t] of info) for (const f of t.free) if (top.has(f)) { if (!usedBy.has(f)) usedBy.set(f, new Set()); usedBy.get(f).add(name); }
const testsText = (() => {
  const out = [];
  const walkDir = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = d + '/' + e.name; if (e.isDirectory()) walkDir(p); else if (/\.(c?js|py|sh)$/.test(e.name)) out.push([p, fs.readFileSync(p, 'utf8')]); } };
  if (fs.existsSync('tests')) walkDir('tests');
  return out;
})();
const testsOf = (name) => testsText.filter(([, t]) => new RegExp('(?<![\\w$])' + name.replace(/\$/g, '\\$') + '(?![\\w$])').test(t)).map(([p]) => p.replace(/^tests\//, ''));

const rows = [];
for (const [name, t] of info) {
  const j = state.get(name);
  if (t.kind !== 'function' && j.cls === 'no') continue; // (state and objects that change: not listed)
  const deps = [...t.free].filter((f) => top.has(f)).sort();
  const users = [...(usedBy.get(name) || [])];
  rows.push({ name, kind: t.kind === 'function' ? 'function' : 'data', cls: j.cls, why: j.why, line: t.line, lines: t.end - t.line + 1, section: sectionOf(t.line),
    deps, users: users.length, usersSample: users.slice(0, 4), tests: testsOf(name) });
}
rows.sort((a, b) => a.line - b.line);
console.log(['name', 'kind', 'class', 'not pure because', 'line', 'lines', 'section', 'names of app.js used', 'used by (count)', 'used by (some)', 'tests that name it'].join('\t'));
for (const r of rows) console.log([r.name, r.kind, r.cls, r.why, r.line, r.lines, r.section, r.deps.join(' '), r.users, r.usersSample.join(' '), r.tests.join(' ')].join('\t'));
