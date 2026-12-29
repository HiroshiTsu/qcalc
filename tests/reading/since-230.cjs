// What 2.3.0 answered and this version does not, or answers otherwise (2.3.1, the reviewer 12-27: ans beside variables n and s was a × n × s, and only a test of another thing saw it).
// Every text of the tests, the manual in ten languages, the examples and the problems (corpus of against-old.cjs, people*.txt), and the forms of every day made of #1, ans and %, is read by both
// versions, with no variable, with each letter of the text as the one variable, with all of its letters, with two of them (made at random), with the words of each language, and with the
// decimal comma. Where the text for the engine is another one, both are asked of the engine of this version, the variables with values of their own: another value, or none where there was one,
// is a fault, or was gone through and is meant (since-230.tsv: V another value, R refused now, and the text; most are words of the corpus that 2.3.0 multiplied letter by letter). Only what is not
// there is said, exit code 1; --accept writes the list, after each new line was read.
//   git archive 730dbd4f app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C DIR
//   node tests/reading/since-230.cjs DIR [--every N] [--from K] [--only TEXT] [--jobs 2] [--out FILE] [--show 60] [--accept]
'use strict';
require('../lib/whole-output.cjs');
const { eachOf } = require('../lib/part.cjs');
const fs = require('node:fs'), path = require('node:path'), ROOT = path.join(__dirname, '../..');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
if (!argv[0] || argv[0].startsWith('--')) { console.error('the tree of files of 2.3.0: see the head of this file'); process.exit(2); }
const { corpus } = require('./against-old.cjs'), { pages } = require('./tree-doors.cjs'), { engineOf, Engine } = require('./engine.cjs');
const EVERY = Number(opt('every', 1)), FROM = Number(opt('from', 0)), ONLY = opt('only', ''), JOBS = Number(opt('jobs', 2)), SHOW = Number(opt('show', 60)), OUT = opt('out', '');
const lines = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(Boolean);
const old = pages(path.resolve(argv[0])), now = pages(ROOT);
// ---- the texts
const all = new Map(), add = (t, comma) => { if (t && t.length < 200 && !/\n/.test(t) && (!ONLY || t.includes(ONLY))) all.set((comma ? ',' : '.') + t, { t, comma: !!comma }); };
const FILE_ = opt('file', ''); // (these texts alone, one a line, ",", a tab: with the decimal comma; changed.cjs)
if (FILE_) for (const t of fs.readFileSync(FILE_, 'utf8').split('\n').filter(Boolean)) add(t.replace(/^,\t/, ''), t.startsWith(',\t')); else {
for (const q of corpus()) add(q.t, q.comma);
for (const t of lines('people.txt')) add(t);
for (const t of lines('people-comma.txt')) add(t, true);
for (const a of ['ans', '#1', '5', '2.5', 'pi', 'ans²', '(#1 + 1)', 'x']) for (const b of ['%s × 2', '%s + 10%', '%s - 5%', '%s/3', '2%s', '%s%', 'sqrt(%s)', '√%s', '%s^2', '-%s', '%s + ans', '%s × #1', '%s km to m', '%s m²', 'sin(%s)', 'sin %s', 'ln %s', '%s!', '%s kg + 2 g', '(%s)(2)', '%s mod 3', '%s to hex',
  '%s where x = 2', 'max(%s, 2)', '%s min + 30 s', '1/%s', '%s°', 'abs(%s)', '%s million', '%s e', 'e^%s', '%s i', '%s inf', '%s to 1/8', '%s % of 200', '%s or 2', 'round(%s, 2)', '%s = 5', '%s cm × 2 cm', '%s h 30 min', '%s USD to EUR']) add(b.replace('%s', a));
}
const T = Array.from(all.values()).filter((q) => eachOf((q.comma ? ',' : '.') + q.t, EVERY, FROM));
// ---- the text for the engine, or why there is none
let names = [];
const read = (V, q) => {
  const P = q.comma ? V.comma : V.dot;
  P.core.symbols.useDefined(() => names, () => false, () => null);
  try {
    const j = P.normalizeJa(q.t).trim(), no = P.formatProblem(j); if (no) return { no: String(no) };
    const f = P.engineForm(P.normalizeExpr(j.replace(/#1(?!\d)/g, '(7.25)'))); return f.error ? { no: String(f.error) } : { e: f.expr };
  } catch (e) { return { no: 'THROWS ' + String(e.message).slice(0, 60) }; }
};
let s = 12345; const rnd = (n) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s % n; };
const found = new Map(); let asked = 0;
const look = (q, l, how) => {
  names = l; asked++;
  const o = read(old, q); if (o.no) return;
  const n = read(now, q); if (n.e === o.e) return;
  const key = how + ' ' + (q.comma ? ',' : '.') + q.t; if (!found.has(key)) found.set(key, { t: q.t, comma: q.comma, names: l, how, old: o.e, now: n.e, no: n.no });
};
const words = {}; for (const f of fs.readdirSync(path.join(ROOT, 'app/assets')).filter((x) => /^words-.*\.js$/.test(x))) { const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'))(w); Object.assign(words, w.QCALC_WORDS); }
const t0 = Date.now(); // now-ok: the time it took
for (const q of T) {
  look(q, [], 'none');
  const l = Array.from(new Set(q.t.match(/\p{L}/gu) || []));
  for (const c of l) look(q, [c], 'one');
  if (l.length > 1) { look(q, l, 'all'); for (let k = 0; k < 2; k++) { const a = l[rnd(l.length)], b = l[rnd(l.length)]; if (a !== b) look(q, [a, b], 'two'); } }
}
for (const [lang, w] of Object.entries(words)) { for (const P of [now.dot, now.comma]) P.core.localwords.useWords(w); for (const q of T) { const P = (q.comma ? now.comma : now.dot); names = []; P.core.symbols.useDefined(() => names, () => false, () => null); let e; try { e = P.normalizeExpr(q.t) !== P.toInternal(P.normalizeJa(q.t)).trim(); } catch (x) { e = true; } if (e) look(q, [], lang); } }
for (const P of [now.dot, now.comma]) P.core.localwords.useWords(null);
// ---- the values
(async () => {
  const at = engineOf(ROOT), rows = Array.from(found.values()), value = new Map(), n = { refused: 0, same: 0, value: 0, noValue: 0 };
  const VAL = (c) => '(' + (1.37 + (c.codePointAt(0) % 53) * 0.0713).toFixed(4) + ')';
  const put = (e, l) => { let r = e; for (const c of l) r = r.replace(new RegExp('(?<![\\p{L}\\p{N}_"])\\\\?' + c + '(?:__v)?(?![\\p{L}\\p{N}_"(])', 'gu'), (m) => (m.endsWith('__v') || !new RegExp('^[A-Za-zΩÅµ]$', 'u').test(m) || !e.includes(c + '__v') ? VAL(c) : m)); return r; };
  let k = 0; const Q = rows.flatMap((r) => { const l = [[r, 'vo', put(r.old, r.names)]]; if (r.now !== undefined) l.push([r, 'vn', put(r.now, r.names)]); return l; });
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const E = new Engine(at); await E.send({ cmd: 'init' });
    while (k < Q.length) { const [r, f, e] = Q[k++]; if (!value.has(e)) { const a = await E.ask({ cmd: 'calc', expr: e, opts: { angle: 'rad', approx: 'approximate', fraction: 'off', precision: 14, max_decimals: -1, base: 10, notation: 'auto', units: 'base', complex: 'rect', grouping: false }, timeout: 2500, store: false }); value.set(e, a && a.ok && !a.timeout ? String(a.result) + (/error/.test(JSON.stringify((a.messages || []).map((m) => m.type))) ? ' !' : '') : 'NONE ' + ((a && a.error) || '')); } r[f] = value.get(e); }
    E.p.kill();
  }));
  const out = [];
  for (const r of rows) { const kind = /^NONE| !$/.test(r.vo) ? 'noValue' : r.no !== undefined ? 'refused' : r.vo === r.vn ? 'same' : 'value'; n[kind]++; if (kind === 'refused' || kind === 'value') out.push(Object.assign({ kind }, r)); }
  // (one line for a text, whatever the variables: its kind says enough)
  const FILE = path.join(__dirname, 'since-230.tsv'), key = (r) => (r.kind === 'value' ? 'V' : 'R') + (r.comma ? ',' : '') + '\t' + r.t, meant = new Set(fs.existsSync(FILE) ? lines('since-230.tsv') : []);
  if (argv.includes('--accept')) { if (ONLY || FILE_ || EVERY > 1) throw new Error('--accept is for all texts'); fs.writeFileSync(FILE, Array.from(new Set(out.map(key))).sort().join('\n') + '\n'); }
  const fresh = out.filter((r) => !meant.has(key(r)));
  if (OUT) fs.writeFileSync(OUT, out.map((r) => JSON.stringify(r)).join('\n') + '\n');
  for (const r of fresh.slice(0, SHOW)) console.log(r.kind + ' [' + r.how + ' ' + r.names.join('').slice(0, 12) + '] ' + r.t + '   2.3.0: ' + r.old + ' = ' + r.vo + '   now: ' + (r.no || r.now + ' = ' + r.vn));
  console.log(JSON.stringify({ texts: T.length, asked, apart: rows.length, ...n, new: fresh.length, seconds: Math.round((Date.now() - t0) / 1000) })); // now-ok: the time it took
  process.exit(fresh.length && !argv.includes('--accept') ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
