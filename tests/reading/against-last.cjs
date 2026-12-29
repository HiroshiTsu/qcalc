// This version beside the one that is out (2.3.2, the reviewer 12-28): "nothing that is worked out today may be broken". The same texts typed in both, each with its own page and its own engine,
// and every text whose line is another one: the value, #n × 3, the memory × 3, = for ≈, a word, how it is written, an answer that is new or gone (Version and differ of against-old.cjs).
// Each has its reason in against-last.tsv: d (what differs), what it is (mended, neither), the number of the record, a pattern of the text and of what is now; S lines: a sentence that was worded anew,
// a pattern of what it was and what it is. One without a reason is a failure.
//   git archive fd2531b7 app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C DIR
//   node tests/reading/against-last.cjs DIR FILE… [--part 1/4] [--jobs 2] [--out FILE] [--show 60] [--every N]
// FILE: texts, one a line, as --list of against-old.cjs writes them (",\t" first: the decimal comma; "a ⏎ b": b after a); accepted.tsv and manual-examples.tsv as they are (deg in the second column).
'use strict';
require('../lib/whole-output.cjs');
const fs = require('node:fs'), path = require('node:path'), ROOT = path.join(__dirname, '../..');
const { Version, differ } = require('./against-old.cjs');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const FILES = argv.slice(1).filter((x, i, l) => !x.startsWith('--') && !(i && l[i - 1].startsWith('--')));
if (!argv[0] || !FILES.length) { console.error('the tree of files of the version that is out, and the texts: see the head of this file'); process.exit(2); }
const JOBS = Number(opt('jobs', 2)), OUT = opt('out', ''), [PART, OF] = opt('part', '1/1').split('/').map(Number), EVERY = Number(opt('every', 1));
// (another answer each time)
const CHANCE = /rand|now|today|yesterday|tomorrow|time|stamp|uptime|weekday|yearday|daysInMonth|lunar|bootstrap/i;
const all = new Map();
for (const f of FILES) for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
  if (!l) continue;
  const comma = l.startsWith(',\t') || /comma/.test(path.basename(f)), cells = l.replace(/^,\t/, '').split('\t'), tsv = f.endsWith('.tsv');
  const [first, second] = (/^since-/.test(path.basename(f)) ? cells[1] : cells[0]).split(' ⏎ '), q = { t: second || first, first: second ? first : undefined, comma, set: tsv && cells[1] === 'deg' ? 'deg' : undefined, from: path.basename(f) };
  if (!CHANCE.test(q.t + (q.first || ''))) all.set((comma ? ',' : '.') + (q.set || '') + (q.first || '') + '⏎' + q.t, q);
}
const { inPart, eachOf } = require('../lib/part.cjs'), T = Array.from(all).filter(([k]) => inPart(k, PART, OF) && eachOf('every ' + k, EVERY)).map(([, q]) => q);
const TSV = path.join(__dirname, 'against-last.tsv');
const WHY = fs.existsSync(TSV) ? fs.readFileSync(TSV, 'utf8').split('\n').filter((l) => l && !/^(?:\/\/|S\t)/.test(l)).map((l) => { const [d, kind, no, t, now] = l.split('\t'); return { d: new RegExp('^(?:' + d + ')$'), kind, no, t: new RegExp(t, 'u'), now: new RegExp(now || '', 'u') }; }) : [];
const SAID = fs.existsSync(TSV) ? fs.readFileSync(TSV, 'utf8').split('\n').filter((l) => l.startsWith('S\t')).map((l) => { const [, a, b] = l.split('\t'); return [new RegExp(a, 'gu'), b || '']; }) : [];
const reworded = (r) => r.d === 'word' && SAID.reduce((x, [a, b]) => x.replace(a, b), r.old.said.join('|')) === r.now.said.join('|');
// (the line has its answer, and the next one or the memory no longer: 5 kcal/day in kcal_th, whose name was not read, was "the same value in another unit", BR-3)
const NONE = /^(?:NONE|no: )/, after = (r) => !r.now.no && !r.old.no && ['next', 'mem'].some((k) => r.old[k] && !NONE.test(r.old[k]) && (!r.now[k] || NONE.test(r.now[k])));
const text = (v) => (v.no ? 'no: ' + v.no : v.text), show = (r) => (r.d === 'next' ? '×3 ' + r.old.next + '   now: ×3 ' + r.now.next : r.d === 'memory' ? 'M×3 ' + r.old.mem + '   now: M×3 ' + r.now.mem : /^word/.test(r.d) ? r.old.said.join(' / ').slice(0, 150) + '   now: ' + r.now.said.join(' / ').slice(0, 150) : text(r.old).slice(0, 90) + '   now: ' + text(r.now).slice(0, 90));
// is the one value the other in another unit (1 kilobit/ms and 1 megabit/s, 50000 μm² and 5 L/(100 km)): the engine divides the one by the other
async function oneValue(V, q, a, b) {
  const P = q.comma ? V.P.comma : V.P.dot, m = (t) => P.normalizeJa(String(t).split('  {')[0].replace(/^[≈=]\s*/, '')), e = P.engineForm(P.normalizeExpr('(' + m(a) + ') / (' + m(b) + ')')), r = e.error ? null : await V.ask(P, e.expr, P.optsFor(e.expr)), t = r && r.ok ? String(r.result).trim() : '';
  return /^[\d.,]+$/.test(t) && Math.abs(Number(t.replace(',', '.')) - 1) < 1e-5; // num-ok: approx (money is shown with four decimals)
}
(async () => {
  const rows = [], count = {}, t0 = Date.now(); let k = 0; // now-ok: the time it took
  const pair = async (O, W, q) => { const old = await O.type(q), now = await W.type(q); return Object.assign({}, q, { d: differ(old, now), old, now }); };
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const O = await new Version(path.resolve(argv[0]), true).start(), W = await new Version(ROOT).start();
    while (k < T.length) {
      const q = T[k++], r = await pair(O, W, q); if (r.d) rows.push(r);
      if (k % 5000 === 0) console.error(k + '/' + T.length + '  ' + rows.length + '  ' + Math.round((Date.now() - t0) / 1000) + ' s'); // now-ok: the time it took
    }
    O.E.p.kill(); W.E.p.kill();
  }));
  // (asked once more, each of an engine of its own that nothing was asked of: what an earlier text left there, and a busy computer)
  const O = await new Version(path.resolve(argv[0]), true).start(), W = await new Version(ROOT).start(), still = [];
  for (const r of rows) {
    if (/TIME/.test((r.old.no || '') + (r.now.no || '')) || rows.length < 400) for (const v of [O, W]) { v.E.p.kill('SIGKILL'); await v.start(); }
    const x = await pair(O, W, { t: r.t, first: r.first, comma: r.comma, set: r.set, from: r.from }); if (!x.d) continue;
    if (/^(?:value|next|memory)$/.test(x.d)) { const f = x.d === 'value' ? 'raw' : x.d === 'next' ? 'next' : 'mem'; x.unit = await oneValue(W, x, x.old[f], x.now[f]); }
    still.push(x);
  }
  O.E.p.kill(); W.E.p.kill();
  for (const r of still) { if (after(r)) r.d += ', and nothing is worked out of it'; const w = WHY.find((y) => y.d.test(r.d) && y.t.test(r.t) && y.now.test(r.now.no ? 'no: ' + r.now.no : r.now.text)); r.why = w ? w.kind + ' ' + w.no : ''; if (!r.why && reworded(r)) r.why = 'neither item-40 the sentence in other words'; if (!r.why && r.unit && !after(r)) r.why = 'neither RU-1 the same value in another unit'; const key = r.d + ' / ' + (r.why || 'NO REASON'); count[key] = (count[key] || 0) + 1; }
  if (OUT) fs.writeFileSync(OUT, still.map((r) => JSON.stringify(r)).join('\n') + '\n');
  const none = still.filter((r) => !r.why);
  for (const r of none.slice(0, Number(opt('show', 60)))) console.log('NO REASON  [' + r.d + '] ' + (r.comma ? '(,) ' : '') + (r.set ? '(' + r.set + ') ' : '') + (r.first ? r.first + ' ⏎ ' : '') + r.t + '   out: ' + show(r));
  for (const [w, n] of Object.entries(count).sort()) console.log(w + ': ' + n);
  console.log(JSON.stringify({ texts: T.length, differ: still.length, none: none.length, seconds: Math.round((Date.now() - t0) / 1000) })); // now-ok: the time it took
  process.exit(none.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
