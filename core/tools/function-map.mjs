// The map of the functions of app.js (R1, refactor-design.md version 7 §6.1: "関数の地図（開発チャットがまず読む）"): what is where
// in the one function of 34,000 lines, so that a change starts from the right place and a move knows what it takes with it.
// Read with the TypeScript parser. For each part of app.js (the page's function is start(), inside the function called at the top) (the comments "// ------- name" that divide it) the functions defined at
// the top of the page's function, with their line, their length and the shared variables (the let of the page's function) they
// write; then the shared variables with how many functions read and write each (the counts of §5.1, kept by the ratchet in R2).
// Usage: node core/tools/function-map.mjs            write handoff/refactor/function-map.md
//        node core/tools/function-map.mjs --check    exit 1 when the committed map is not what app.js gives now (CI)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const ts = createRequire(join(repo, 'package.json'))('typescript');
// (start() of app.js: const start = (function start() {…}), compiled while it is read, item 46; before 2.3.2 a declaration)
const startFn = (s) => { if (ts.isFunctionDeclaration(s) && s.name && s.name.text === 'start') return s; if (!ts.isVariableStatement(s)) return null; let i = s.declarationList.declarations[0].initializer; while (i && ts.isParenthesizedExpression(i)) i = i.expression; return i && ts.isFunctionExpression(i) && i.name && i.name.text === 'start' ? i : null; };
const OUT = join(repo, 'handoff', 'refactor', 'function-map.md');
const text = readFileSync(join(repo, 'app', 'assets', 'app.js'), 'utf8');
const sf = ts.createSourceFile('app.js', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const lineOf = (pos) => sf.getLineAndCharacterOfPosition(pos).line + 1;

// the page's function: start() inside the function called at the top of app.js (lines 255 to 34,110 of 2.2.0: nearly all of it)
let body = null;
for (const st of sf.statements) {
  if (!ts.isExpressionStatement(st)) continue;
  let e = st.expression;
  while (ts.isParenthesizedExpression(e)) e = e.expression;
  if (!ts.isCallExpression(e)) continue;
  let fe = e.expression;
  while (ts.isParenthesizedExpression(fe)) fe = fe.expression;
  if (ts.isFunctionExpression(fe)) for (const s2 of fe.body.statements) if (startFn(s2) && startFn(s2).body) body = startFn(s2).body;
}
if (!body) { console.error('function-map: function start() of app.js was not found'); process.exit(1); }

// the shared variables: let at the top of the page's function
const shared = new Map();
for (const st of body.statements) if (ts.isVariableStatement(st) && (st.declarationList.flags & ts.NodeFlags.Let)) for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name)) shared.set(d.name.text, { line: lineOf(d.getStart(sf)), readers: new Set(), writers: new Set() });

// the parts: lines "// ------------------------------------------------------------ name"
const parts = [];
text.split('\n').forEach((l, i) => { const m = /^\s*\/\/ -{8,}\s*(.+?)\s*$/.exec(l); if (m) parts.push({ line: i + 1, name: m[1] }); });
const partOf = (line) => { let p = { line: 0, name: '(the start)' }; for (const q of parts) if (q.line <= line) p = q; else break; return p.name; };

// the functions at the top: function f() {} and const f = (…) => / function (…)
const fns = [];
for (const st of body.statements) {
  if (ts.isFunctionDeclaration(st) && st.name) fns.push({ name: st.name.text, node: st });
  else if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name) && d.initializer && (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer))) fns.push({ name: d.name.text, node: d });
}
const isWrite = (n) => {
  const p = n.parent;
  if (ts.isBinaryExpression(p) && p.left === n && p.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && p.operatorToken.kind <= ts.SyntaxKind.LastAssignment) return true;
  if ((ts.isPrefixUnaryExpression(p) || ts.isPostfixUnaryExpression(p)) && (p.operator === ts.SyntaxKind.PlusPlusToken || p.operator === ts.SyntaxKind.MinusMinusToken)) return true;
  return false;
};
for (const f of fns) {
  const writes = new Set(), reads = new Set(), local = new Set();
  // names declared inside the function hide the shared ones (a simple rule: any declaration of that name inside)
  (function decl(n) { if ((ts.isVariableDeclaration(n) || ts.isParameter(n) || ts.isFunctionDeclaration(n)) && n.name && ts.isIdentifier(n.name) && n !== f.node) local.add(n.name.text); ts.forEachChild(n, decl); })(f.node);
  (function walk(n) {
    if (ts.isIdentifier(n) && shared.has(n.text) && !local.has(n.text)) {
      const p = n.parent;
      const isName = (ts.isPropertyAccessExpression(p) && p.name === n) || ((ts.isPropertyAssignment(p) || ts.isMethodDeclaration(p)) && p.name === n);
      if (!isName) { if (isWrite(n)) writes.add(n.text); else reads.add(n.text); }
    }
    ts.forEachChild(n, walk);
  })(f.node);
  f.line = lineOf(f.node.getStart(sf)); f.end = lineOf(f.node.getEnd()); f.len = f.end - f.line + 1; f.writes = [...writes].sort(); f.part = partOf(f.line);
  for (const w of writes) shared.get(w).writers.add(f.name);
  for (const r of reads) shared.get(r).readers.add(f.name);
}

// ((R4) the part of page/app each function is in: the parts are runs of whole lines of app.js, in the order of their names)
const partAt = (() => {
  const dir = join(repo, 'page', 'app');
  if (!existsSync(dir)) return () => '';
  const list = readdirSync(dir).filter((f) => /^\d{4}-[a-z0-9-]+\.js$/.test(f)).sort();
  const ends = [];
  let n = 0;
  for (const f of list) { n += readFileSync(join(dir, f), 'utf8').split('\n').length - 1; ends.push([n, f]); }
  return (line) => { for (const [e, f] of ends) if (line <= e) return f; return ''; };
})();
const total = text.split('\n').length;
const out = [];
out.push('# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）', '');
out.push('R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 ' + total.toLocaleString('en') + '、ページの関数の一番上の関数 ' + fns.length.toLocaleString('en') + '、共有の変数（let）' + shared.size + '。', '');
out.push('- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。');
out.push('- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。', '');
out.push('- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。', '');
out.push('## 長い関数（上位 30）', '', '| 関数 | 行 | 長さ | 部分 | ファイル |', '|---|---|---|---|---|');
for (const f of fns.slice().sort((a, b) => b.len - a.len).slice(0, 30)) out.push('| ' + f.name + ' | ' + f.line + ' | ' + f.len + ' | ' + f.part + ' | ' + partAt(f.line) + ' |');
out.push('', '## 共有の変数（書く関数の多い順、上位 60）', '', '| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |', '|---|---|---|---|---|');
for (const [k, v] of [...shared.entries()].sort((a, b) => b[1].writers.size - a[1].writers.size || b[1].readers.size - a[1].readers.size).slice(0, 60)) out.push('| ' + k + ' | ' + v.line + ' | ' + v.readers.size + ' | ' + v.writers.size + ' | ' + [...v.writers].sort().slice(0, 10).join(', ') + ' |');
out.push('', '## 部分ごとの関数', '');
let cur = null;
for (const f of fns) {
  if (f.part !== cur) { cur = f.part; out.push('', '### ' + cur, '', '| 関数 | 行 | 長さ | 書く変数 | ファイル |', '|---|---|---|---|---|'); }
  out.push('| ' + f.name + ' | ' + f.line + ' | ' + f.len + ' | ' + (f.writes.join(', ') || '—') + ' | ' + partAt(f.line) + ' |');
}
const md = out.join('\n') + '\n';
if (process.argv.includes('--check')) {
  const now = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
  if (now !== md) { console.error('function-map: handoff/refactor/function-map.md is not what app.js gives now: run node core/tools/function-map.mjs and commit it'); process.exit(1); }
  console.log(JSON.stringify({ check: 'same', functions: fns.length, shared: shared.size }));
} else {
  writeFileSync(OUT, md);
  console.log(JSON.stringify({ written: 'handoff/refactor/function-map.md', lines: total, functions: fns.length, shared: shared.size, parts: parts.length }));
}
