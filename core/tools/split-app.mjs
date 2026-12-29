// The first split of app/assets/app.js into page/app/ (R4, 12-19), kept for the record: run once; after it the parts are the source and
// core/tools/build-app.mjs joins them. A part is a section of app.js (its lines "// ------- name"), or, for a section longer than 1,500
// lines, a run of it cut at the start of a statement at the top of the page's function (with the comments before it), so that no
// function is cut. Byte for byte: the join of the parts is app.js.
// Usage: node core/tools/split-app.mjs   (refuses when page/app has parts already)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const ts = createRequire(join(repo, 'package.json'))('typescript');
// (start() of app.js: const start = (function start() {…}), compiled while it is read, item 46; before 2.3.2 a declaration)
const startFn = (s) => { if (ts.isFunctionDeclaration(s) && s.name && s.name.text === 'start') return s; if (!ts.isVariableStatement(s)) return null; let i = s.declarationList.declarations[0].initializer; while (i && ts.isParenthesizedExpression(i)) i = i.expression; return i && ts.isFunctionExpression(i) && i.name && i.name.text === 'start' ? i : null; };
const DIR = join(repo, 'page', 'app');
if (existsSync(DIR) && readdirSync(DIR).some((f) => f.endsWith('.js'))) { console.error('split-app: page/app has parts already'); process.exit(1); }
const text = readFileSync(join(repo, 'app', 'assets', 'app.js'), 'utf8');
const sf = ts.createSourceFile('app.js', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const starts = [0];
for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 10 && i + 1 < text.length) starts.push(i + 1);
const N = starts.length; // lines (0-based index; the file ends with a new line)
const lineOf = (pos) => sf.getLineAndCharacterOfPosition(pos).line;

// the statements at the top of the outer function and of start(): where a part may begin (the first of its leading comments)
const cuts = new Set();
const addStmts = (list) => { for (const s of list) { const c = ts.getLeadingCommentRanges(text, s.pos); cuts.add(lineOf(c && c.length ? c[0].pos : s.getStart(sf))); } };
for (const st of sf.statements) {
  let e = ts.isExpressionStatement(st) ? st.expression : null;
  while (e && ts.isParenthesizedExpression(e)) e = e.expression;
  if (e && ts.isCallExpression(e)) {
    let f = e.expression;
    while (ts.isParenthesizedExpression(f)) f = f.expression;
    if (ts.isFunctionExpression(f)) {
      addStmts(f.body.statements);
      for (const s of f.body.statements) if (startFn(s) && startFn(s).body) addStmts(startFn(s).body.statements);
    }
  }
}
// the sections
const secs = [{ line: 0, name: 'start of app.js' }];
text.split('\n').forEach((l, i) => { const m = /^\s*\/\/ -{8,}\s*(.+?)\s*$/.exec(l); if (m) secs.push({ line: i, name: m[1] }); });
const slug = (s) => (s.replace(/\(.*$/, '').toLowerCase().match(/[a-z0-9]+/g) || ['part']).slice(0, 4).join('-');
const parts = [];
for (let k = 0; k < secs.length; k++) {
  const a = secs[k].line, b = k + 1 < secs.length ? secs[k + 1].line : N, name = slug(secs[k].name);
  if (b - a <= 1500) { parts.push({ a, b, name }); continue; }
  let cur = a, n = 1;
  while (b - cur > 1500) {
    let best = -1;
    for (const c of cuts) if (c > cur + 300 && c <= cur + 1450 && c < b && c > best) best = c;
    if (best < 0) for (const c of cuts) if (c > cur && c <= cur + 1500 && c < b && c > best) best = c;
    if (best < 0) { console.error('split-app: no place to cut ' + name + ' after line ' + (cur + 1)); process.exit(1); }
    parts.push({ a: cur, b: best, name: name + '-' + n++ });
    cur = best;
  }
  parts.push({ a: cur, b, name: name + '-' + n });
}
mkdirSync(DIR, { recursive: true });
let joined = '';
parts.forEach((p, i) => {
  const body = text.slice(starts[p.a], p.b < N ? starts[p.b] : text.length);
  joined += body;
  writeFileSync(join(DIR, String((i + 1) * 10).padStart(4, '0') + '-' + p.name + '.js'), body);
});
if (joined !== text) { console.error('split-app: the parts do not join into app.js'); process.exit(1); }
console.log(JSON.stringify({ parts: parts.length, longest: Math.max(...parts.map((p) => p.b - p.a)), lines: N }));
