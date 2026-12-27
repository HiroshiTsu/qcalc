// app/assets/app.js made from its parts in page/app/ (R4, refactor-design.md version 7 §6.1: "ui の層を分ける（1 ファイル 1,500 行以下）",
// modernization-plan R4: "コードの移動だけ。動作は変えない"). The page loads one script as before (file:// cannot load modules: design-review
// #1), so the parts are joined, in the order of their names, into the same file, byte for byte. A part is a run of whole lines of app.js:
// most are inside start(), the one function of the page, so a part is not a script by itself (it uses the names of the other parts); the
// join is checked as a script. No new tool: node only.
//   node core/tools/build-app.mjs            write app/assets/app.js from page/app/*.js
//   node core/tools/build-app.mjs --check    exit 1 when app/assets/app.js is not the join of the parts, a part is longer than 1,500 lines,
//                                            or the join is not a script (CI)
//   node core/tools/build-app.mjs --resplit  put a changed app/assets/app.js back into the parts: each part keeps its first line as its
//                                            anchor (for a branch made before R4 that changed app.js); then --check
// The first split (12-19) was made by core/tools/split-app.mjs, kept for the record.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { split } from './split-start.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = process.env.QCALC_REPO || join(here, '..', '..');
const ts = createRequire(join(here, '..', '..', 'package.json'))('typescript');
const DIR = join(repo, 'page', 'app'), OUT = join(repo, 'app', 'assets', 'app.js');
const MAX_LINES = 1500;
const fail = (m) => { console.error('build-app: ' + m); process.exit(1); };
const parts = readdirSync(DIR).filter((f) => /^\d{4}-[a-z0-9-]+\.js$/.test(f)).sort();
if (!parts.length) fail('no parts in page/app');
const texts = parts.map((f) => readFileSync(join(DIR, f), 'utf8'));
const lines = (t) => (t.endsWith('\n') ? t.split('\n').length - 1 : t.split('\n').length);

if (process.argv.includes('--resplit')) {
  // each part from its first line (its anchor) in the new app.js, in order
  const now = readFileSync(OUT, 'utf8');
  const at = [];
  let from = 0;
  for (let i = 0; i < parts.length; i++) {
    const anchor = texts[i].slice(0, texts[i].indexOf('\n') + 1);
    const k = i === 0 ? 0 : now.indexOf('\n' + anchor, from - 1);
    if (k < 0) fail(parts[i] + ': its first line is no longer in app.js (in this order): move the part\'s first line back, or split by hand');
    at.push(i === 0 ? 0 : k + 1);
    from = at[i] + anchor.length;
  }
  for (let i = 0; i < parts.length; i++) writeFileSync(join(DIR, parts[i]), now.slice(at[i], i + 1 < parts.length ? at[i + 1] : now.length));
  console.log(JSON.stringify({ resplit: parts.length }));
  process.exit(0);
}

const out = texts.join('');
const long = parts.map((f, i) => [f, lines(texts[i])]).filter(([, n]) => n > MAX_LINES);
if (long.length) fail('longer than ' + MAX_LINES + ' lines: ' + long.map(([f, n]) => f + ' ' + n).join(', ') + ' (split it at the start of a function)');
for (let i = 0; i < parts.length - 1; i++) if (!texts[i].endsWith('\n')) fail(parts[i] + ' does not end with a new line');
const sf = ts.createSourceFile('app.js', out, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
if (sf.parseDiagnostics && sf.parseDiagnostics.length) {
  const d = sf.parseDiagnostics[0], ln = sf.getLineAndCharacterOfPosition(d.start).line + 1;
  let n = 0, part = parts[0];
  for (let i = 0; i < parts.length; i++) { const c = lines(texts[i]); if (ln <= n + c) { part = parts[i] + ' line ' + (ln - n); break; } n += c; }
  fail('the join is not a script: ' + ts.flattenDiagnosticMessageText(d.messageText, '\n') + ' (' + part + ')');
}
// (item 46) the same page in two scripts, app-1.js and app-2.js: these are in the app, app.js is not
const ends = []; { let n = 0; for (const t of texts) ends.push(n += lines(t)); }
const partOf = (ln) => parts[ends.findIndex((e) => ln <= e)] || '';
let two = null;
if (out.includes('const LATER = null;')) { try { two = split(out, partOf); } catch (e) { fail(e.message); } }
const more = two ? [['app-1.js', two.one], ['app-2.js', two.two]].map(([n, t]) => [join(repo, 'app', 'assets', n), t]) : [];
const info = { parts: parts.length, lines: lines(out), longest: Math.max(...texts.map(lines)) };
if (process.argv.includes('--check')) {
  let now = '';
  try { now = readFileSync(OUT, 'utf8'); } catch (e) { now = ''; }
  if (now !== out) fail('app/assets/app.js is not the join of page/app/*.js: change the parts and run node core/tools/build-app.mjs (or, for app.js changed by an older branch, --resplit)');
  for (const [f, t] of more) { let is = ''; try { is = readFileSync(f, 'utf8'); } catch (e) { is = ''; } if (is !== t) fail(f.split('/').pop() + ' is not what core/tools/split-start.mjs makes of app.js: run node core/tools/build-app.mjs'); }
  console.log(JSON.stringify(Object.assign({ check: 'same' }, info)));
} else {
  writeFileSync(OUT, out);
  for (const [f, t] of more) writeFileSync(f, t);
  console.log(JSON.stringify(Object.assign({ written: 'app/assets/app.js' }, info)));
}
