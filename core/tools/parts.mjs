// The parts of app.js and what holds them together (2.2.0, refactor/parts-qc, D-056 【３】): a part of page/app is not a script by itself
// as long as it uses the names of the other parts inside the page's function start(). Read with TypeScript's checker (each name to its
// declaration, not by its text), this counts:
//   cross    the names a part takes from the other parts (each name once a part): the names of start() declared in another part. A name
//            start() takes from a script of its own under the namespace QC (const { … } = QC.…;, as qc-num.js) or from the core is not
//            counted: it is not the page's function any more. Going down as parts become scripts.
//   lets     the let of start() (the shared state, §5.1 of the design: the "shared 133" of function-map.md).
// Both may go down and may not go up (core/tools/parts-limits.json), as the ratchets of core/tools/ratchet.mjs.
// It writes handoff/refactor/parts.md: for each part, the names it takes from others and how many parts take its names; and the names
// of start() that use no name of start() at all, the ones that can be moved to a script under QC first.
// Usage: node core/tools/parts.mjs            write parts.md and check against the limits (exit 1 when a count went up)
//        node core/tools/parts.mjs --update   the counts of now as the limits (only when none went up)
//        node core/tools/parts.mjs --check    check only (CI): exit 1 when a count went up or parts.md is not what app.js gives now
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = process.env.QCALC_REPO || join(here, '..', '..');
const ts = createRequire(join(here, '..', '..', 'package.json'))('typescript');
const LIMITS = join(here, 'parts-limits.json'), DOC = join(repo, 'handoff', 'refactor', 'parts.md');
const args = process.argv.slice(2);

const parts = readdirSync(join(repo, 'page', 'app')).filter((f) => /^\d{4}-[a-z0-9-]+\.js$/.test(f)).sort();
const ranges = [];
let line = 1;
for (const f of parts) {
  const t = readFileSync(join(repo, 'page', 'app', f), 'utf8');
  const n = t.endsWith('\n') ? t.split('\n').length - 1 : t.split('\n').length;
  ranges.push([f, line, line + n - 1]);
  line += n;
}
const partOf = (l) => (ranges.find((r) => l >= r[1] && l <= r[2]) || ['?'])[0];
const file = join(repo, 'app', 'assets', 'app.js');
const program = ts.createProgram([file], { allowJs: true, noEmit: true, target: ts.ScriptTarget.ES2020 });
const checker = program.getTypeChecker(), sf = program.getSourceFile(file);
const lineOf = (n) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
let start = null;
(function find(n) { if ((ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n)) && n.name && n.name.text === 'start') start = n; else ts.forEachChild(n, find); })(sf);
if (!start) { console.error('parts: no function start() in app.js'); process.exit(1); }
// a declaration of start() that takes its names from QC, the core or another script of the page (window.…): not the page's own
const fromScript = (d) => !!d.initializer && ts.isPropertyAccessExpression(d.initializer)
  && /^(QC|QalcCore|window)$/.test(d.initializer.getText(sf).split('.')[0]) && !ts.isIdentifier(d.name);
const top = new Map(), decls = [];
let lets = 0;
for (const st of start.body.statements) {
  const p = partOf(lineOf(st));
  const add = (id, node, kind) => { const s = checker.getSymbolAtLocation(id); if (s) { const d = { s, name: id.text, part: p, node, kind }; top.set(s, d); decls.push(d); } };
  if (ts.isFunctionDeclaration(st) && st.name) add(st.name, st, 'function');
  else if (ts.isClassDeclaration(st) && st.name) add(st.name, st, 'class');
  else if (ts.isVariableStatement(st)) {
    const isLet = !!(st.declarationList.flags & ts.NodeFlags.Let);
    for (const d of st.declarationList.declarations) {
      const kind = fromScript(d) ? 'script' : isLet ? 'let' : 'const';
      if (ts.isIdentifier(d.name)) { add(d.name, d, kind); if (isLet) lets++; } else for (const e of d.name.elements) if (e.name && ts.isIdentifier(e.name)) { add(e.name, d, kind); if (isLet) lets++; }
    }
  }
}
// the names each part takes from the others; the names each declaration of start() uses
const takes = new Map(ranges.map(([f]) => [f, new Map()])), takenBy = new Map(ranges.map(([f]) => [f, new Set()]));
const uses = new Map(decls.map((d) => [d.s, new Set()]));
(function walk(n, owner) {
  let own = owner;
  const d0 = top.get(n.name && ts.isIdentifier(n.name) ? checker.getSymbolAtLocation(n.name) : undefined);
  if (d0 && d0.node === n) own = d0;
  if (ts.isIdentifier(n)) {
    const s = checker.getSymbolAtLocation(n), d = s && top.get(s);
    if (d) {
      if (own && d !== own) uses.get(own.s).add(d);
      const p = partOf(lineOf(n));
      if (p !== d.part && d.kind !== 'script') { takes.get(p).set(d.name, d.part); takenBy.get(d.part).add(p); }
    }
  }
  ts.forEachChild(n, (c) => walk(c, own));
})(start.body, null);
const cross = [...takes.values()].reduce((a, m) => a + m.size, 0);
// the declarations that use no name of start() (but the scripts'), directly or through others of the same kind: the first to move to QC
const free = new Set(decls.filter((d) => d.kind === 'function' || d.kind === 'const').filter((d) => [...uses.get(d.s)].every((u) => u.kind === 'script')).map((d) => d.name));
let grew = true;
while (grew) {
  grew = false;
  for (const d of decls) if ((d.kind === 'function' || d.kind === 'const') && !free.has(d.name) && [...uses.get(d.s)].every((u) => u.kind === 'script' || free.has(u.name))) { free.add(d.name); grew = true; }
}
const scripts = decls.filter((d) => d.kind === 'script').map((d) => d.name);

const out = ['# app.js の部品のつながり（core/tools/parts.mjs で作った。手で直さない）', '',
  '2.2.0 の D-056【３】：部品を本当の script にするための数。部品の外の名前（ページの関数 start() の名前でほかの部品にあるもの）を使う数 **' + cross + '**、start() の let（共有の状態）**' + lets + '**。どちらも下がるだけ（core/tools/parts-limits.json、CI）。',
  '名前空間 QC の script から start() に入る名前（今は ' + scripts.length + '：' + scripts.join('、') + '）は数えない。', '',
  '## 部品ごと', '', '| 部品 | 行 | ほかの部品から使う名前 | この部品の名前を使う部品 | ほかの部品の名前（10 まで） |', '|---|---|---|---|---|'];
for (const [f, a, b] of ranges) {
  const t = takes.get(f);
  out.push('| ' + f + ' | ' + a + '〜' + b + ' | ' + t.size + ' | ' + takenBy.get(f).size + ' | ' + [...t.keys()].slice(0, 10).join(', ') + ' |');
}
const byPart = {};
for (const d of decls) if (free.has(d.name)) (byPart[d.part] = byPart[d.part] || []).push(d.name);
out.push('', '## start() の名前を使わない名前（QC の script に先に移せるもの：' + free.size + '）', '', '- 関数と const。let（状態）は入れない。値の const（要素の取得など）は、読み込みの時に動くので、移す前に確かめる。', '', '| 部品 | 数 | 名前（12 まで） |', '|---|---|---|');
for (const [p, ns] of Object.entries(byPart).sort((x, y) => y[1].length - x[1].length)) out.push('| ' + p + ' | ' + ns.length + ' | ' + ns.slice(0, 12).join(', ') + ' |');
const doc = out.join('\n') + '\n';
const summary = { cross, lets, scripts: scripts.length, free: free.size, parts: ranges.length };
const limits = existsSync(LIMITS) ? JSON.parse(readFileSync(LIMITS, 'utf8')) : null;
const up = limits ? ['cross', 'lets'].filter((k) => summary[k] > limits[k]) : [];
if (args.includes('--update')) {
  if (up.length) { console.log('parts: went up (' + up.map((k) => k + ' ' + summary[k] + ' > ' + limits[k]).join(', ') + '), not written'); process.exit(1); }
  writeFileSync(LIMITS, JSON.stringify({ about: 'The limits of core/tools/parts.mjs: they may only go down (node core/tools/parts.mjs --update).', cross, lets }, null, 1) + '\n');
}
if (args.includes('--check')) {
  if (!existsSync(DOC) || readFileSync(DOC, 'utf8') !== doc) { console.log('parts: handoff/refactor/parts.md is not what app.js gives now: run node core/tools/parts.mjs and commit it'); process.exit(1); }
} else writeFileSync(DOC, doc);
if (!limits && !args.includes('--update')) { console.log('parts: no limits file (run --update once)'); process.exit(1); }
if (up.length) { console.log('parts: went up: ' + up.map((k) => k + ' ' + summary[k] + ' > ' + limits[k]).join(', ') + ' (take the name from a script under QC, or keep the code in its part)'); process.exit(1); }
console.log(JSON.stringify(Object.assign({ status: 'ok' }, summary)));
