// The engine asked with whole_words and without it, side by side (whole-words-twin.cjs), for every text that this folder has: typed into the page of this version, read by its tree and
// written for the engine, as = does (against-old.cjs, Version), with #n × 3 and M+ after it. 2.3.1, D-189. What differs is a word that the page leaves for the engine to cut.
//   node tests/reading/whole-words.cjs [--texts corpus,made,table,units,cells,accepted,names,words,defs,joined] [--out FILE] [--part 1/8] [--jobs 2] [--n 1000] [--seed 1]
//   READ_ENGINE=… another engine
// names: every name in the catalog of the engine and in the lists of core/src, after 5, before (2), after "to", in a power, in a matrix, in where. words: every name in the data of the engine, those
// of six other programs, the spellings, every word of 2 letters and of 3: "5 word", and the first four in other places too
// Each text whose answers differ is one line of FILE (JSON), and is of one kind here:
//   refused    the page gives no answer in either case: the refusal of the engine comes first now
//   said       an answer now, with a word about it (its text is in "said"); none with whole_words
//   SILENT     an answer now, without a word; none with whole_words. The engine took a word apart: what it made of it is in "parsed"
//   OTHER      an answer in both, and not the same one
'use strict';
const { inPart } = require('../lib/part.cjs');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync, execFileSync } = require('node:child_process');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const sum = require('./whole-words-twin.cjs').install('');
const ROOT = path.join(__dirname, '../..'), { Version, differ } = require('./against-old.cjs'), { Engine, engineOf } = require('./engine.cjs'), { pages } = require('./tree-doors.cjs');
const WHICH = opt('texts', 'corpus,made,table,units,cells,accepted,names,words').split(','), JOBS = Number(opt('jobs', 2)), [PART, OF] = opt('part', '1/1').split('/').map(Number), OUT = opt('out', '');
const OLD = WHICH.filter((k) => /^(?:corpus|made|table|units|cells)$/.test(k)), core = pages(ROOT).dot.core;
const PLACES = (u) => ['5 ' + u, '5' + u, u + '(2)', '3 m to ' + u, '[1 ' + u + '; 2 3]', 'a ' + u + ' where a = 2', '2 kg/' + u, '5 ' + u + '²', '3' + u + '(2)', 'x' + u, u];
async function names() {
  const E = new Engine(engineOf(ROOT)), all = new Set(), F = core.functions, U = core.units; await E.send({ cmd: 'init' });
  for (const kind of ['units', 'variables', 'functions']) for (const it of (await E.send({ cmd: 'catalog', kind })).items) for (const k of ['name', 'singular', 'plural', 'abbr', 'symbol', 'names', 'aliases']) for (const v of [].concat(it[k] || [])) for (const t of String(v).split(/[,;]\s*/)) all.add(t);
  E.p.kill();
  for (const t of [].concat(F.OTHER_NAMES, F.BARE_NAMES, F.INFIX_NAMES, F.CALL_NAMES, F.TEXT_NAMES, Array.from(U.LONG), Array.from(U.SHORT), Array.from(U.COMPOSITE), Array.from((core.vars.MADE || core.spellings.MADE).keys()))) all.add(String(t));
  return Array.from(all).filter((t) => t && !/["'\\]/.test(t)).flatMap(PLACES);
}
function words() {
  const data = (f) => execFileSync('tar', ['-xJOf', path.join(ROOT, 'third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/' + f + '.xml.in'], { maxBuffer: 1 << 26 }).toString().replace(/<!--[\s\S]*?-->/g, '');
  const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l && l[0] !== '#');
  const W = new Set(['units', 'currencies', 'variables', 'functions'].flatMap((f) => Array.from(data(f).matchAll(/<_?names[^>]*>([^<]*)</g)).flatMap((m) => m[1].split(',')).map((n) => n.trim().replace(/^[^:]*:/, ''))).filter((n) => n && !/["'\\;]/.test(n)));
  for (const w of read('names-elsewhere.txt').join(' ').split(/\s+/)) if (w) W.add(w);
  for (const l of read('spellings.tsv')) W.add(l.split('\t')[0]);
  const L = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', out = Array.from(W).flatMap((w) => ['5 ' + w, w + '(2)', '3 m to ' + w, 'x ' + w]);
  for (const a of L) for (const b of L) { out.push('5 ' + a + b); for (const c of L) out.push('5 ' + a + b + c); }
  return out;
}
(async () => {
  if (!engineOf(ROOT).there) { console.error('no engine to ask'); process.exit(2); }
  const L = [], add = (from, l) => { for (const t of l) if (t.trim()) { const c = t.startsWith(',\t'), [a, b] = (c ? t.slice(2) : t).split(' ⏎ '); L.push(b ? { t: b, first: a, comma: c, from } : { t: a, comma: c, from }); } };
  for (const kind of OLD) {
    const f = path.join(os.tmpdir(), 'whole-' + process.pid);
    const r = spawnSync(process.execPath, [path.join(__dirname, 'against-old.cjs'), ROOT, '--texts', kind, '--list', f, '--n', opt('n', '1000'), '--seed', opt('seed', '1')], { stdio: ['ignore', 'inherit', 'inherit'] });
    if (r.status) process.exit(2);
    add(kind, fs.readFileSync(f, 'utf8').split('\n')); fs.rmSync(f);
  }
  if (WHICH.includes('accepted')) add('accepted', fs.readFileSync(path.join(__dirname, 'accepted.tsv'), 'utf8').split('\n').map((l) => l.split('\t')[0].replace(/\\(.)/g, (m, c) => (c === 't' ? '\t' : c === 'n' ? '\n' : c))).filter((t) => !/^TEX /.test(t)).map((t) => t.replace(/^COMMA /, ',\t')));
  if (WHICH.includes('names')) add('names', await names());
  if (WHICH.includes('words')) add('words', words());
  const T = L.filter((q) => inPart(q.t, PART, OF)), t0 = Date.now(), rows = [], count = {}, texts = {}; let k = 0; // now-ok: the time it took
  await Promise.all(Array.from({ length: T.length ? JOBS : 0 }, async () => {
    const V = await new Version(ROOT).start();
    while (k < T.length) {
      const q = T[k++], E = V.E; E.pairs = []; texts[q.from] = (texts[q.from] || 0) + 1;
      const now = await V.type(q); if (k % 20000 === 0) console.error(k + '/' + T.length + ' ' + JSON.stringify(sum));
      if (!E.pairs.length) continue;
      const p = E.pairs[0], kind = E.pairs.some((x) => !x.b.error) && !p.b.error ? 'OTHER' : now.no ? 'refused' : now.said.length ? 'said' : 'SILENT';
      count[q.from] = count[q.from] || {}; count[q.from][kind] = (count[q.from][kind] || 0) + 1;
      rows.push({ kind, from: q.from, t: (q.first ? q.first + ' ⏎ ' : '') + q.t, comma: q.comma || undefined, cmd: p.q.cmd, sent: p.q.expr, word: p.b.unread, definition: p.b.definition, shown: now.no ? 'no: ' + now.no : now.text, said: now.said, parsed: p.a.parsed, withIt: p.b.error || p.b.result });
    }
    V.E.p.kill();
  }));
  let steps = 0;
  for (const kind of ['defs', 'joined']) if (WHICH.includes(kind)) {
    const list = kind === 'joined' ? require('./joined-names.cjs').made(Number(opt('seed', 1)), Number(opt('n', 1000))) : require('./defs-texts.cjs').DEFS, made = [];
    steps += (await require('./against-defs.cjs').defs({ make: async () => { const V = await new Version(ROOT).start(), start = V.start.bind(V); V.E.pairs = made; V.start = async () => { const r = await start(); V.E.pairs = made; return r; }; return V; }, differ, part: PART, of: OF, jobs: JOBS, texts: list })).asked;
    const seen = new Set();
    for (const p of made) { const key = JSON.stringify([p.q.cmd, p.q.expr, p.q.value, p.b.error]); if (seen.has(key)) continue; seen.add(key); const bad = (p.a.messages || []).some((m) => m.type === 'error') || p.a.ok === false, c = !p.b.error ? 'OTHER' : bad ? 'refused' : (p.a.messages || []).length ? 'said' : 'SILENT'; count[kind] = count[kind] || {}; count[kind][c] = (count[kind][c] || 0) + 1;
      rows.push({ kind: c, from: kind, cmd: p.q.cmd, sent: p.q.expr || p.q.value || p.q.exprs, word: p.b.unread, definition: p.b.definition, shown: p.a.result, parsed: p.a.parsed, withIt: p.b.error || p.b.result }); }
  }
  const by = new Map(); for (const r of rows) if (r.kind !== 'refused') { const key = r.kind + ' ' + (r.word || r.withIt); by.set(key, (by.get(key) || []).concat(r)); }
  for (const [key, l] of Array.from(by).sort((a, b) => b[1].length - a[1].length).slice(0, Number(opt('show', 60)))) console.log(String(l.length).padStart(5) + '  ' + key + '   ' + l[0].t + ' → ' + l[0].sent + '   now ' + String(l[0].shown).slice(0, 60) + '   read as ' + String(l[0].parsed).slice(0, 60));
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  console.log(JSON.stringify(Object.assign({ texts, steps, count, seconds: Math.round((Date.now() - t0) / 1000) }, sum))); // now-ok: the time it took
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(2); });
