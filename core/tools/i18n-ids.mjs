// The sentence IDs of the translations (2.2.0, D-060【１】, design-review-20261214 #6): every translation call gets an ID before its English,
// and the 8 languages' files are keyed by the ID instead of the English, so that the English of a call can be changed without its
// translations falling off (the ID stays). A move only: what each call shows in each language is the same (tests/refactor/i18n-ids.cjs).
//   tr('English', '日本語')                → tr('t.english.3f2a9c', 'English', '日本語')      (trf, trW, sorry, T, TF, SetErr the same)
//   setTr(sel, attr, 'English', '日本語')  → setTr(sel, attr, 't.english.3f2a9c', 'English', '日本語')
//   TC(ctx, 'English', '日本語')           → TC(ctx, 't.english.3f2a9c', 'English', '日本語')   (looked up as "<ID> (<ctx>)" first)
//   "English": "Deutsch"                   → "t.english.3f2a9c": "Deutsch"; "English (ctx)" → "t.english.3f2a9c (ctx)"
// The ID comes from the English alone: "t." + its first words (letters and digits, 28 characters at most) + "." + the first 6 hex digits
// of its SHA-1. The same English gets the same ID on every branch, so that a branch written with tr('English', '日本語') is made to match
// by running this again. An English of strings joined with + (the paragraph About, M2) is one text. A call whose English is built at run
// time (a variable, a condition) is left as it is and listed: those were given their ID by hand.
// Usage: node core/tools/i18n-ids.mjs           give an ID to every call and key that has none (again: nothing more to do)
//        node core/tools/i18n-ids.mjs --check   exit 1 when a call or a key is left without its ID, or one ID has two English texts (CI)
//        node core/tools/i18n-ids.mjs --id 'English'   the ID of a text
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const repo = process.env.QCALC_REPO || join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const ts = createRequire(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'package.json'))('typescript');
const ASSETS = join(repo, 'app', 'assets'), PARTS = join(repo, 'page', 'app');
const CHECK = process.argv.includes('--check');
export const ID_RE = /^t\.[a-z0-9-]+\.[0-9a-f]{6}$/;
const CTX_RE = /^(t\.[a-z0-9-]+\.[0-9a-f]{6}) \(([^()]+)\)$/;

/** The ID of an English text. */
export function idOf(en) {
  const words = String(en).toLowerCase().replace(/<[^>]*>/g, ' ').replace(/\{\d+\}/g, ' ').match(/[a-z0-9]+/g) || [];
  let slug = '';
  for (const w of words) { const next = slug ? slug + '-' + w : w; if (next.length > 28) break; slug = next; }
  if (!slug) slug = words.length ? words[0].slice(0, 28) : 'x';
  return 't.' + slug + '.' + createHash('sha1').update(String(en), 'utf8').digest('hex').slice(0, 6);
}

// the files and the forms of their translation calls: the name called and the place of its English among its arguments
const PAGE_FORMS = { tr: 0, trf: 0, trW: 0, sorry: 0, setTr: 2 };
const IT_FORMS = { T: 0, TF: 0, SetErr: 0, TC: 1 };
export function scope() {
  const out = readdirSync(PARTS).filter((f) => f.endsWith('.js')).sort().map((f) => ({ file: join(PARTS, f), name: 'page/app/' + f, forms: PAGE_FORMS }));
  const tool = (f, forms) => ({ file: join(ASSETS, f), name: 'app/assets/' + f, forms });
  out.push(tool('engine-bridge.js', { tr: 0 }), tool('qc-keys.js', { tr: 0 }));
  for (const f of readdirSync(ASSETS).filter((x) => /^it(-[a-z]+)?\.js$/.test(x)).sort()) out.push(tool(f, f === 'it-trace.js' ? Object.assign({ err: 1 }, IT_FORMS) : IT_FORMS));
  out.push(tool('cad.js', { T: 0, TF: 0, TC: 1 }), tool('ar.js', { T: 0, TF: 0, TC: 1 }), tool('tech.js', { T: 0, TF: 0 }));
  return out;
}
// the languages' files: the page's (its texts) and the tools'
export function langFiles() {
  return readdirSync(ASSETS).map((f) => /^i18n-([A-Za-z-]+?)(-tools)?\.js$/.exec(f)).filter(Boolean).sort((a, b) => a[0].localeCompare(b[0]))
    .map((m) => ({ file: join(ASSETS, m[0]), name: 'app/assets/' + m[0], lang: m[1], tools: !!m[2] }));
}

// a text written in the script: a string, or strings joined with + (in brackets too); null for anything else
export function textOf(n) {
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
  if (ts.isParenthesizedExpression(n)) return textOf(n.expression);
  if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const a = textOf(n.left), b = a === null ? null : textOf(n.right);
    return a === null || b === null ? null : a + b;
  }
  return null;
}

// the translation calls of a file: { at (the place to put the ID), id (when it has one), en, ja, ctx, form, line }
export function calls(file, forms) {
  const text = readFileSync(file, 'utf8'), sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), out = [];
  (function walk(n) {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && Object.prototype.hasOwnProperty.call(forms, n.expression.text)) {
      const k = forms[n.expression.text], a = n.arguments, first = a[k] ? textOf(a[k]) : null;
      const c = { form: n.expression.text, line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, ctx: n.expression.text === 'TC' && a[0] ? textOf(a[0]) : null };
      const at = first !== null ? CTX_RE.exec(first) : null; // (tr('<ID> (<ctx>)', …): the page's form of TC, NG-620)
      if (at) Object.assign(c, { id: at[1], ctx: at[2], en: a[k + 1] ? textOf(a[k + 1]) : null, ja: a[k + 2] ? textOf(a[k + 2]) : null });
      else if (first !== null && ID_RE.test(first)) Object.assign(c, { id: first, en: a[k + 1] ? textOf(a[k + 1]) : null, ja: a[k + 2] ? textOf(a[k + 2]) : null });
      else Object.assign(c, { id: null, en: first, ja: a[k + 1] ? textOf(a[k + 1]) : null, at: a[k] ? a[k].getStart(sf) : -1 });
      if (a.length > k) out.push(c);
    }
    ts.forEachChild(n, walk);
  })(sf);
  return { text, list: out };
}

// the keys of a language's file: { node (the key's string), key, from, to }
export function keys(file, tools) {
  const text = readFileSync(file, 'utf8'), sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), out = [];
  let obj = null;
  (function walk(n) {
    if (obj) return;
    if (!tools && ts.isPropertyAssignment(n) && n.name && (ts.isIdentifier(n.name) || ts.isStringLiteral(n.name)) && n.name.text === 'texts' && ts.isObjectLiteralExpression(n.initializer)) obj = n.initializer;
    else if (tools && ts.isArrowFunction(n) && ts.isParenthesizedExpression(n.body) && ts.isObjectLiteralExpression(n.body.expression)) obj = n.body.expression;
    else ts.forEachChild(n, walk);
  })(sf);
  if (!obj) throw new Error(file + ': no object of texts');
  for (const p of obj.properties) if (ts.isPropertyAssignment(p) && ts.isStringLiteral(p.name)) out.push({ key: p.name.text, from: p.name.getStart(sf), to: p.name.getEnd() });
  return { text, list: out };
}

const edit = (text, edits) => edits.sort((x, y) => y.at - x.at).reduce((t, e) => t.slice(0, e.at) + e.put + t.slice(e.to === undefined ? e.at : e.to), text);

function run() {
  const known = new Map(); // English → ID, of every call
  const clash = new Map(), dynamic = [], todo = { calls: 0, keys: 0 }, changed = [];
  const note = (id, en, where) => { if (clash.has(id) && clash.get(id) !== en) throw new Error('two English texts with the same ID ' + id + ' (' + where + ')'); clash.set(id, en); };
  // (the IDs already there, first: two calls with the same ID and two different English texts would share one translation: refused,
  // and so is a new ID that is already that of another English, the ID kept when its English was changed)
  for (const s of scope()) for (const c of calls(s.file, s.forms).list) if (c.id && c.en !== null) note(c.id, c.en, s.name + ':' + c.line);
  for (const s of scope()) {
    const { text, list } = calls(s.file, s.forms), edits = [];
    for (const c of list) {
      if (c.id) { if (c.en !== null) known.set(c.en, known.get(c.en) || c.id); continue; }
      if (c.en === null) { dynamic.push(s.name + ':' + c.line + ' ' + c.form); continue; }
      const id = idOf(c.en);
      note(id, c.en, s.name + ':' + c.line);
      known.set(c.en, id);
      edits.push({ at: c.at, put: "'" + id + "', " });
    }
    if (edits.length) { todo.calls += edits.length; changed.push(s.name); if (!CHECK) writeFileSync(s.file, edit(text, edits)); }
  }
  // (an ID given by hand to a call whose English is built at run time, or kept when the English was changed: its English as written)
  for (const s of scope()) for (const c of calls(s.file, s.forms).list) if (c.id && c.en !== null && !known.has(c.en)) known.set(c.en, c.id);
  // ((2.3.1) a key written twice in a file: the later one takes the place of the other without a word (Used last, the units, had taken the heading of the tools in 5 languages))
  const left = [], twice = [];
  for (const l of langFiles()) {
    const { text, list } = keys(l.file, l.tools), edits = [], had = new Set();
    for (const k of list) {
      const its = ID_RE.test(k.key) || CTX_RE.test(k.key) ? k.key : known.get(k.key) || k.key;
      if (had.has(its)) twice.push(l.name + ': ' + its); else had.add(its);
      if (ID_RE.test(k.key) || CTX_RE.test(k.key)) continue;
      const m = /^(.+) \(([^()]+)\)$/.exec(k.key);
      const id = known.has(k.key) ? known.get(k.key) : m && known.has(m[1]) ? known.get(m[1]) + ' (' + m[2] + ')' : null;
      if (id === null) { left.push(l.name + ': ' + k.key.slice(0, 60)); continue; }
      edits.push({ at: k.from, to: k.to, put: JSON.stringify(id) });
    }
    if (edits.length) { todo.keys += edits.length; changed.push(l.name); if (!CHECK) writeFileSync(l.file, edit(text, edits)); }
  }
  const summary = { mode: CHECK ? 'check' : 'write', calls: todo.calls, keys: todo.keys, files: changed.length, texts: known.size, dynamic: dynamic.length, keysNotUsed: left.length };
  console.log(JSON.stringify(summary));
  if (dynamic.length) console.log('calls with an English built at run time (an ID by hand): ' + dynamic.join(', '));
  if (left.length) console.log('keys of no call (orphans; see the ratchet): ' + left.slice(0, 20).join(' | '));
  if (twice.length) { console.error('i18n-ids: a key twice in one file (give the new text other words, or take one away): ' + twice.slice(0, 12).join(' | ')); process.exit(1); }
  if (CHECK && (todo.calls || todo.keys)) { console.error('i18n-ids: ' + todo.calls + ' calls and ' + todo.keys + ' keys without their ID: run node core/tools/i18n-ids.mjs'); process.exit(1); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const at = process.argv.indexOf('--id');
  if (at >= 0) console.log(idOf(process.argv[at + 1]));
  else try { run(); } catch (e) { console.error('i18n-ids: ' + e.message); process.exit(1); }
}
