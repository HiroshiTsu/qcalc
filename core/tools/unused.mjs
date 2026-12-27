// The functions of app.js that nothing calls (12-19, the list asked before anything is deleted: 【4】 of the review of 12-19 21:55). Read
// with the TypeScript parser. A function at the top of the page's functions (the outer function of app.js and start()) is "not used"
// when its name is read nowhere but in its own body (a call, a reference passed on, a property of an object) in app.js, and the name is
// in no other file of the page (it.js, cad.js … read the page's functions given to them by name), in no text of app.js ("name" or 'name':
// an action named by a text) and in no test (tests/ hook a function by name). Those whose name is in a text or another file are listed
// apart ("to check by hand"). Nothing is deleted here: the list waits for the owner's approval.
// Usage: node core/tools/unused.mjs        write handoff/refactor/unused-functions.md
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const ts = createRequire(join(repo, 'package.json'))('typescript');
// (start() of app.js: const start = (function start() {…}), compiled while it is read, item 46; before 2.3.2 a declaration)
const startFn = (s) => { if (ts.isFunctionDeclaration(s) && s.name && s.name.text === 'start') return s; if (!ts.isVariableStatement(s)) return null; let i = s.declarationList.declarations[0].initializer; while (i && ts.isParenthesizedExpression(i)) i = i.expression; return i && ts.isFunctionExpression(i) && i.name && i.name.text === 'start' ? i : null; };
const text = readFileSync(join(repo, 'app', 'assets', 'app.js'), 'utf8');
const sf = ts.createSourceFile('app.js', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const lineOf = (pos) => sf.getLineAndCharacterOfPosition(pos).line + 1;

// the levels: the outer function's body and start()'s body
const levels = [];
for (const st of sf.statements) {
  let e = ts.isExpressionStatement(st) ? st.expression : null;
  while (e && ts.isParenthesizedExpression(e)) e = e.expression;
  if (!e || !ts.isCallExpression(e)) continue;
  let f = e.expression;
  while (ts.isParenthesizedExpression(f)) f = f.expression;
  if (!ts.isFunctionExpression(f)) continue;
  levels.push(f.body);
  for (const s of f.body.statements) if (startFn(s) && startFn(s).body) levels.push(startFn(s).body);
}
const fns = [];
for (const body of levels) for (const st of body.statements) {
  if (ts.isFunctionDeclaration(st) && st.name) fns.push({ name: st.name.text, node: st });
  else if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name) && d.initializer && (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer))) fns.push({ name: d.name.text, node: d });
}
const byName = new Map(fns.map((f) => [f.name, f]));
// every identifier read in app.js, with where it is (to leave out the reads inside the function itself)
const reads = new Map();
(function walk(n) {
  if (ts.isIdentifier(n) && byName.has(n.text)) {
    const p = n.parent;
    const isDecl = (ts.isFunctionDeclaration(p) || ts.isVariableDeclaration(p)) && p.name === n;
    const isProp = (ts.isPropertyAccessExpression(p) && p.name === n) || (ts.isPropertyAssignment(p) && p.name === n);
    if (!isDecl && !isProp) { if (!reads.has(n.text)) reads.set(n.text, []); reads.get(n.text).push(n.getStart(sf)); }
    // { name } in an object is a read of name (ShorthandPropertyAssignment): counted above, as its parent is not a declaration
  }
  ts.forEachChild(n, walk);
})(sf);
// the texts of app.js and the other files that may name a function
const strings = new Set();
(function walk(n) { if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) strings.add(n.text); ts.forEachChild(n, walk); })(sf);
const others = [];
const assets = join(repo, 'app', 'assets');
for (const f of readdirSync(assets)) if (f.endsWith('.js') && f !== 'app.js' && !/^app-[12]\.js$/.test(f) && !/^i18n-/.test(f) && f !== 'licenses.js') others.push([f, readFileSync(join(assets, f), 'utf8')]);
const tests = [];
(function list(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) { if (f !== 'node_modules') list(p); } else if (/\.(c?js|mjs|ts|py|sh)$/.test(f)) tests.push([relative(repo, p), readFileSync(p, 'utf8')]); } })(join(repo, 'tests'));
// the part of page/app of a line
const partAt = (() => {
  const dir = join(repo, 'page', 'app'), list = readdirSync(dir).filter((f) => /^\d{4}-[a-z0-9-]+\.js$/.test(f)).sort(), ends = [];
  let n = 0;
  for (const f of list) { n += readFileSync(join(dir, f), 'utf8').split('\n').length - 1; ends.push([n, f]); }
  return (line) => { for (const [e, f] of ends) if (line <= e) return f; return ''; };
})();
const word = (name) => new RegExp('(^|[^\\w$])' + name.replace(/\$/g, '\\$') + '(?![\\w$])');
// which top function each read is in (null: at the top level, run when the page starts)
const spans = fns.map((f) => [f.node.getStart(sf), f.node.getEnd(), f.name]).sort((a, b) => a[0] - b[0]);
const owner = (pos) => { let lo = 0, hi = spans.length - 1, got = null; while (lo <= hi) { const m = (lo + hi) >> 1; if (spans[m][0] <= pos) { if (pos < spans[m][1]) got = spans[m][2]; lo = m + 1; } else hi = m - 1; } return got; };
// (spans of the top functions do not overlap: each is a statement of its level; start() is not one of them)
const readers = new Map(fns.map((f) => [f.name, new Set((reads.get(f.name) || []).map(owner).filter((o) => o !== f.name))]));
// not used: read by no one, or only by functions not used themselves (repeated until nothing changes; a read at the top level is a use)
const dead = new Set();
for (let changed = true; changed;) {
  changed = false;
  for (const f of fns) {
    if (dead.has(f.name)) continue;
    const r = readers.get(f.name);
    if ([...r].every((o) => o !== null && dead.has(o))) { dead.add(f.name); changed = true; }
  }
}
const unused = [], check = [];
for (const f of fns) {
  if (!dead.has(f.name)) continue;
  const start = f.node.getStart(sf), end = f.node.getEnd();
  const w = word(f.name);
  const inStr = strings.has(f.name) || [...strings].some((t) => t.length < 200 && w.test(t));
  const inOther = others.filter(([, t]) => w.test(t)).map(([n]) => n);
  const inTests = tests.filter(([, t]) => w.test(t)).map(([n]) => n);
  const by = [...readers.get(f.name)].filter(Boolean);
  const row = { name: f.name, line: lineOf(start), len: lineOf(end) - lineOf(start) + 1, part: partAt(lineOf(start)), inStr, inOther, inTests, by };
  (inStr || inOther.length || inTests.length ? check : unused).push(row);
}
const out = ['# app.js の使われない関数の一覧（12-19、core/tools/unused.mjs で作った。消す前にオーナーの承認を待つ）', '',
  '- 根拠：構文の木で、その関数の名前が app.js のどこからも読まれていない（自分の中の再帰だけ）か、読むのが使われない関数だけ（繰り返して求めた）。名前が app.js の文字、ほかの script（it.js・cad.js ほか）、試験（tests/）にもない。',
  '- 「手で確かめる」の表は、名前が文字・ほかの script・試験に出てくるもの（名前で呼ばれている、または試験が名前で取っている）：消してよいとは言えない。',
  '- 消す時は、移すだけのコミットで 1 つずつ（部品を直して `npm run build:app`）、影響範囲の試験と全体試験。', '',
  '## 使われない関数（' + unused.length + '、合わせて ' + unused.reduce((a, r) => a + r.len, 0) + ' 行）', '', '| 関数 | 行 | 長さ | 部品 | 呼ぶのは（使われない関数だけ） |', '|---|---|---|---|---|']
  .concat(unused.map((r) => '| ' + r.name + ' | ' + r.line + ' | ' + r.len + ' | ' + r.part + ' | ' + (r.by.join('、') || '—') + ' |'))
  .concat(['', '## 手で確かめる（' + check.length + '）', '', '| 関数 | 行 | 長さ | 部品 | 名前が出てくる所 |', '|---|---|---|---|---|'])
  .concat(check.map((r) => '| ' + r.name + ' | ' + r.line + ' | ' + r.len + ' | ' + r.part + ' | ' + [r.inStr ? 'app.js の文字' : '', ...r.inOther, ...r.inTests].filter(Boolean).join('、') + ' |'));
// the functions of the core (window.QalcCore) the page never calls: used inside the core or by its tests, or not at all
import('node:vm').then(({ default: vm }) => {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const coreText = readFileSync(join(assets, 'qalc-core.js'), 'utf8');
  vm.runInContext(coreText, ctx);
  const page = text + '\n' + others.filter(([n]) => n !== 'qalc-core.js').map(([, t]) => t).join('\n');
  const coreTests = readdirSync(join(repo, 'core', 'test')).map((f) => readFileSync(join(repo, 'core', 'test', f), 'utf8')).join('\n');
  const rows = [];
  for (const [m, o] of Object.entries(ctx.window.QalcCore)) for (const k of Object.keys(o)) {
    if (new RegExp('QalcCore\\.' + m + '\\.' + k + '(?![\\w$])').test(page)) continue;
    const inside = (coreText.match(new RegExp('(^|[^\\w$.])' + k + '(?![\\w$])', 'g')) || []).length - 2; // (less its definition and its export)
    rows.push('| QalcCore.' + m + '.' + k + ' | ' + (inside > 0 ? 'core の中で ' + inside + ' 回' : '—') + ' | ' + (new RegExp('(^|[^\\w$])' + k + '(?![\\w$])').test(coreTests) ? 'ある' : 'ない') + ' |');
  }
  out.push('', '## core の関数でページが呼ばないもの（' + rows.length + '）', '', '- core の中の部品として使うもの、R5 以降で使うもの（valueForNext など）がある。消すかどうかは同じくオーナーの承認。', '', '| 関数 | core の中で使う | 単体の試験 |', '|---|---|---|');
  out.push(...rows);
  writeFileSync(join(repo, 'handoff', 'refactor', 'unused-functions.md'), out.join('\n') + '\n');
});
console.log(JSON.stringify({ functions: fns.length, unused: unused.length, lines: unused.reduce((a, r) => a + r.len, 0), check: check.length }));
