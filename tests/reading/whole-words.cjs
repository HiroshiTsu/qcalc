// The engine asked with whole_words and without it, side by side (whole-words-twin.cjs), for every text that this folder has: typed into the page of this version, read by its tree and
// written for the engine, as = does (against-old.cjs, Version), with #n × 3 and M+ after it. 2.3.1, D-189. What differs is a word that the page leaves for the engine to cut.
//   node tests/reading/whole-words.cjs --out FILE [--texts corpus,made,table,units,cells,accepted,names,defs,joined] [--part 1/8] [--jobs 2] [--n 1000] [--seed 1]
//   READ_ENGINE=… another engine. FILE.<pid>: one line of JSON for each pair of answers that differ; tests/reading/whole-words-read.cjs reads it
// names: every name of a unit, a constant and a function in the catalog of the engine, after 5, before (2), after "to", in a power, in a matrix, after where and defined as a value of its own
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync } = require('node:child_process');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
if (!opt('out', '')) { console.error('--out FILE: see the head of this file'); process.exit(2); }
const sum = require('./whole-words-twin.cjs').install(path.resolve(opt('out')));
const ROOT = path.join(__dirname, '../..'), { Version, differ } = require('./against-old.cjs'), { Engine, engineOf } = require('./engine.cjs');
const WHICH = opt('texts', 'corpus,made,table,units,cells,accepted,names').split(','), JOBS = Number(opt('jobs', 2)), [PART, OF] = opt('part', '1/1').split('/').map(Number);
const OLD = WHICH.filter((k) => /^(?:corpus|made|table|units|cells)$/.test(k));
async function names() {
  const E = new Engine(engineOf(ROOT)), out = []; await E.send({ cmd: 'init' });
  const all = { units: new Set(), variables: new Set(), functions: new Set() };
  for (const kind of Object.keys(all)) for (const it of (await E.send({ cmd: 'catalog', kind })).items) for (const k of ['name', 'singular', 'plural', 'abbr', 'symbol', 'names', 'aliases']) for (const v of [].concat(it[k] || [])) for (const t of String(v).split(/[,;]\s*/)) if (t && !/["'\\]/.test(t)) all[kind].add(t);
  E.p.kill();
  for (const u of all.units) out.push('5 ' + u, '5' + u, u + '(2)', '3 m to ' + u, '[1 ' + u + '; 2 3]', 'a ' + u + ' where a = 2', '2 kg/' + u, '5 ' + u + '²');
  for (const u of all.variables) out.push(u, '5 ' + u, '5' + u, u + '(2)', 'x' + u, '[1 ' + u + '; 2 3]');
  for (const u of all.functions) out.push(u + '(2)', '3' + u + '(2)', u + ' 2', 'x' + u + '(2)', u + '(2; 3)');
  return out;
}
(async () => {
  const L = [], add = (l) => { for (const t of l) if (t.trim()) { const c = t.startsWith(',\t'), [a, b] = (c ? t.slice(2) : t).split(' ⏎ '); L.push(b ? { t: b, first: a, comma: c } : { t: a, comma: c }); } };
  if (OLD.length) {
    const f = path.join(os.tmpdir(), 'whole-' + process.pid);
    const r = spawnSync(process.execPath, [path.join(__dirname, 'against-old.cjs'), ROOT, '--texts', OLD.join(','), '--list', f, '--n', opt('n', '1000'), '--seed', opt('seed', '1')], { stdio: ['ignore', 'inherit', 'inherit'] });
    if (r.status) process.exit(2);
    add(fs.readFileSync(f, 'utf8').split('\n')); fs.rmSync(f);
  }
  if (WHICH.includes('accepted')) add(fs.readFileSync(path.join(__dirname, 'accepted.tsv'), 'utf8').split('\n').map((l) => l.split('\t')[0].replace(/\\(.)/g, (m, c) => (c === 't' ? '\t' : c === 'n' ? '\n' : c))).filter((t) => !/^TEX /.test(t)).map((t) => t.replace(/^COMMA /, ',\t')));
  if (WHICH.includes('names')) add(await names());
  const T = L.filter((q, i) => i % OF === PART - 1), t0 = Date.now(); let k = 0; // now-ok: the time it took
  await Promise.all(Array.from({ length: T.length ? JOBS : 0 }, async () => {
    const V = await new Version(ROOT).start();
    while (k < T.length) { const q = T[k++]; await V.type(q); if (k % 5000 === 0) console.error(k + '/' + T.length + ' ' + JSON.stringify(sum)); }
    V.E.p.kill();
  }));
  let steps = 0;
  for (const kind of ['defs', 'joined']) if (WHICH.includes(kind)) {
    const texts = kind === 'joined' ? require('./joined-names.cjs').made(Number(opt('seed', 1)), Number(opt('n', 1000))) : require('./defs-texts.cjs').DEFS;
    steps += (await require('./against-defs.cjs').defs({ make: () => new Version(ROOT).start(), differ, part: PART, of: OF, jobs: JOBS, texts })).asked;
  }
  console.log(JSON.stringify(Object.assign({ texts: T.length, steps, seconds: Math.round((Date.now() - t0) / 1000) }, sum))); // now-ok: the time it took
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(2); });
