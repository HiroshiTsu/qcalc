// What a change of this version changes, in minutes and before the full test (2.3.2, fix/more-5d-232).
// 2026-12-28, version 61: "100 usd in eur" was mended, and the full test (90 minutes) failed at its end: 29 texts had another answer than 2.2.0 and no reason for it in
// against-right.json, and test-inch200.js expected what the mended reading had been. Both can be known at once: only what the change touches is asked.
//   node tests/reading/changed.cjs REF [--old DIR] [--sample 40] [--jobs 2] [--out DIR] [--list]
//   REF: a commit where the full test was right (tests/ci/last-full.txt when it is left out), or a directory with its app/assets and engine
// 1  every text of the tests, the manual, the problems, the tables and people*.txt is read by the page of REF and by this one, without an engine, with the decimal point and the decimal
//    comma: what is sent, or why nothing is. Where that is another one, both are asked; and of the others one in --sample, for what is done with an answer after it (it is said how many differ: if any does, --sample 1)
// 2  REASON  a text whose answer is another one now, and that has no reason beside 2.2.0 (against-old.cjs, with the settings of the full test, and what 2.2.0 kept of it) or beside 2.3.0 (since-230.tsv): a failure
// 3  TEST    the tests that hold such a text, or words of the app that are gone from it: their expected values may have changed. A list, to be run: no failure by itself
// Exit code 1: a text without a reason; 2: it could not be asked.
'use strict';
require('../lib/whole-output.cjs');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync, execFileSync } = require('node:child_process');
const { inPart } = require('../lib/part.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const LAST = path.join(ROOT, 'tests/ci/last-full.txt'), REF = argv[0] && !argv[0].startsWith('--') ? argv[0] : fs.readFileSync(LAST, 'utf8').split('\n').find((l) => /^[\da-f]{7,40}\b/.test(l)).split(/\s/)[0];
const SAMPLE = Number(opt('sample', 40)), JOBS = Number(opt('jobs', 2)), OUT = opt('out', '') || fs.mkdtempSync(path.join(os.tmpdir(), 'changed-')); fs.mkdirSync(OUT, { recursive: true });
const t0 = Date.now(), secs = () => Math.round((Date.now() - t0) / 1000); // now-ok: the time it took

// ---- REF as files
let BASE = REF;
if (!fs.existsSync(path.join(REF, 'app/assets'))) {
  BASE = path.join(OUT, 'ref');
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, maxBuffer: 1e9 });
  try { git('cat-file', '-e', REF + '^{commit}'); } catch (e) { git('fetch', '-q', '--no-tags', '--depth=1', 'origin', REF); }
  fs.mkdirSync(BASE, { recursive: true });
  const t = spawnSync('tar', ['-x', '-C', BASE], { input: git('archive', REF, 'app/assets', 'app/jniLibs/arm64-v8a', 'version.properties') }); if (t.status) throw new Error('tar: ' + t.stderr);
}
const { corpus, Version, differ } = require('./against-old.cjs'), { pages } = require('./tree-doors.cjs');

// ---- the texts
const all = new Map(), add = (t, comma) => { t = String(t).trim(); if (t && t.length < 200 && !/\n/.test(t)) all.set((comma ? ',' : '.') + t, { t, comma: !!comma }); };
const lines = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l.trim() && !/^# /.test(l));
for (const q of corpus()) { add(q.t); if (/\d,\d|;/.test(q.t)) add(q.t, true); }
for (const k of Object.keys(require('./against-right.json'))) add(k.slice(1), k[0] === ',');
for (const l of lines('people-doors.txt')) add(l.replace(/^,\t/, ''), l.startsWith(',\t'));
for (const l of lines('people.txt')) { add(l); if (/\d,\d|;/.test(l)) add(l, true); }
for (const l of lines('people-comma.txt')) add(l, true);
const table = new Set([...Object.keys(require('./against-right.json')), ...lines('people-doors.txt').map((l) => (l.startsWith(',\t') ? ',' : '.') + l.replace(/^,\t/, '').trim()), ...lines('people.txt').map((l) => '.' + l.trim())]); // (what the full test asks with the settings: --texts table)
const CHANCE = /rand|now|today|yesterday|tomorrow|time|stamp|uptime|weekday|yearday|daysInMonth|lunar|bootstrap|^ans|#/i; // (as against-old.cjs)
const T = Array.from(all.values()), was = pages(BASE), is = pages(ROOT);
const sent = (V, q) => {
  const P = q.comma ? V.comma : V.dot;
  try {
    const j = P.normalizeJa(q.t).trim(), no = P.formatProblem(j); if (no) return 'no: ' + no;
    const f = P.engineForm(P.normalizeExpr(j.replace(/#1(?!\d)/g, '(7.25)'))); return f.error ? 'no: ' + f.error : f.expr + '\t' + JSON.stringify(P.optsFor(f.expr)) + '\t' + JSON.stringify(f.notes || []);
  } catch (e) { return 'THROWS ' + String(e.message).slice(0, 80); }
};
const apart = [], alike = [];
for (const q of T) { const a = sent(was, q), b = sent(is, q); (a === b ? alike : apart).push(Object.assign(q, a === b ? {} : { from: a, to: b })); }
console.log(T.length + ' texts read by both, ' + apart.length + ' of them another way (' + secs() + ' s)');

// ---- the texts that a test or a table has only since REF: read as before, and never asked beside 2.2.0 until now (eleven of the 29 of 12-28 came with in-ways.cjs)
const fresh = [];
if (BASE !== REF) {
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e9 }), P = ['tests', 'core/test', 'manual/src', 'core/data'].filter((d) => fs.existsSync(path.join(ROOT, d)));
  const plus = git('diff', '--unified=0', REF, '--', ...P).split('\n').filter((l) => l[0] === '+' && !l.startsWith('+++')).map((l) => l.slice(1)).concat(git('ls-files', '-o', '--exclude-standard', '--', ...P).split('\n').filter(Boolean).flatMap((f) => fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n')));
  const own = new Set(plus.flatMap((l) => [l.replace(/^,\t/, '').trim(), ...Array.from(l.matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g), (m) => (m[1] || m[2] || m[3] || '').replace(/\\(.)/g, '$1').trim())]));
  for (const q of alike) if (own.has(q.t) || own.has((q.comma ? ',' : '.') + q.t)) fresh.push(q);
  console.log(fresh.length + ' texts are new in the tests, and asked beside 2.2.0 (' + secs() + ' s)');
}

// ---- what goes out of the app: words that REF had
const sources = (root) => fs.readdirSync(path.join(root, 'app/assets')).filter((f) => /\.(?:js|html)$/.test(f)).map((f) => fs.readFileSync(path.join(root, 'app/assets', f), 'utf8')).join('\n').replace(/\s+/g, '');
const tests = execFileSync('git', ['ls-files', 'tests/ui', 'tests/reading/*.cjs', 'tests/engine/*.cjs', 'core/test'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter((f) => /\.(?:js|cjs|ts)$/.test(f) && !/\/shots-/.test(f)).map((f) => ({ f, l: fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n') }));
const held = [];
{
  const A = sources(BASE), B = sources(ROOT), JA = /[\u3040-\u30ff\u4e00-\u9fff（）「」、。：・ー\d]{4,}/g, LATIN = /(?:[\p{Script=Latin}][\p{Script=Latin}'’]*[ ,.:;]*){2,}/gu;
  for (const { f, l } of tests) l.forEach((x, i) => {
    if (/^\s*(?:\/\/|\*)/.test(x)) return;
    for (const m of x.matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`|\/((?:[^/\\\n]|\\.){4,})\//g)) for (const w of (m[1] || m[2] || m[3] || m[4] || '').replace(/\\\./g, '.').matchAll(new RegExp(JA.source + '|' + LATIN.source, 'gu'))) {
      const k = w[0].replace(/\s+/g, ''); if (k.length >= (/[\u3040-\u9fff]/.test(k) ? 4 : 8) && A.includes(k) && !B.includes(k)) held.push({ f, n: i + 1, what: 'words gone: ' + w[0].trim() });
    }
  });
}

(async () => {
  // ---- asked, in both
  const ask = apart.concat(alike.filter((q) => inPart(q.t, 1, SAMPLE))).filter((q) => !CHANCE.test(q.t)), diff = [], count = {}; let k = 0, late = 0;
  const same = async (V, W, q) => { const o = await V.type(q), n = await W.type(q); return { o, n, d: /^TIME/.test((o.no || '') + (n.no || '')) ? 'time' : o.no && n.no ? (o.no === n.no ? '' : 'refusal') : differ(o, n) }; };
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const V = await new Version(BASE, true).start(), W = await new Version(ROOT).start();
    while (k < ask.length) { const q = ask[k++], r = await same(V, W, q); if (r.d === 'time') { late++; continue; } if (r.d) { count[r.d] = (count[r.d] || 0) + 1; diff.push(Object.assign({}, q, r, { quiet: q.to === undefined })); } }
    V.E.p.kill(); W.E.p.kill();
  }));
  const after = diff.filter((r) => r.quiet);
  console.log(ask.length + ' asked in both, ' + diff.length + ' with another answer ' + JSON.stringify(count) + (late ? ', ' + late + ' not in time' : '') + ' (' + secs() + ' s)');
  if (after.length) console.log('of those sent as before ' + after.length + ' have another answer: what is done after the engine has changed. Run it with --sample 1');
  const say = (o) => (o.no ? 'no: ' + o.no : o.text) + ((o.said || []).length ? ' {' + o.said.join(' / ') + '}' : '');
  fs.writeFileSync(path.join(OUT, 'changed.tsv'), diff.map((r) => [r.d, (r.comma ? ',' : '.') + r.t, say(r.o), say(r.n)].map((x) => String(x).replace(/[\t\n]/g, ' ')).join('\t')).join('\n') + '\n');
  if (argv.includes('--list')) for (const r of diff) console.log('  [' + r.d + '] ' + r.t + '   was: ' + say(r.o).slice(0, 80) + '   now: ' + say(r.n).slice(0, 80));

  // ---- the tests that hold them
  const texts = diff.filter((r) => !/^word/.test(r.d) && r.t.length > 2);
  for (const { f, l } of tests) l.forEach((x, i) => { if (/^\s*\/\//.test(x)) return; for (const r of texts) for (const Q of ["'", '"', '`']) if (x.includes(Q + r.t.replace(/\\/g, '\\\\') + Q)) held.push({ f, n: i + 1, what: '[' + r.d + '] ' + r.t + '   was: ' + say(r.o).slice(0, 50) + '   now: ' + say(r.n).slice(0, 50) }); });
  const by = new Map(); for (const h of held) by.set(h.f, (by.get(h.f) || new Map()).set(h.n + ' ' + h.what, h));
  for (const [f, m] of by) { console.log('TEST ' + f); for (const h of Array.from(m.values()).slice(0, 6)) console.log('    :' + h.n + '  ' + h.what); if (m.size > 6) console.log('    and ' + (m.size - 6) + ' more'); }

  // ---- the reasons
  let bad = 0, broke = 0;
  const asked = diff.concat(fresh.filter((q) => !CHANCE.test(q.t)));
  if (asked.length) {
    const file = path.join(OUT, 'texts.txt'), old = path.resolve(opt('old', path.join(OUT, 'old220')));
    const put = (name, l) => fs.writeFileSync(name, Array.from(new Set(l.map((r) => (r.comma ? ',\t' : '') + r.t))).join('\n') + '\n'), set = path.join(OUT, 'texts-set.txt');
    put(file, asked); put(set, diff.concat(fresh.filter((q) => !CHANCE.test(q.t) && table.has((q.comma ? ',' : '.') + q.t))));
    execFileSync('sh', [path.join(__dirname, 'old220.sh'), old], { cwd: ROOT, stdio: 'inherit' });
    const said = new Set(), new1 = new Set(fresh.map((q) => q.t)), right = require('./against-right.json');
    const beside = new Map(), proved = (t, value) => { const l = beside.get(t); return l ? l.every((q) => q.why) : value; };
    const run = (name, ...a) => {
      // (into files: what a process wrote last into a pipe is lost when it ends by process.exit)
      const log = path.join(OUT, name + '.log'), err = log + '.err', [o, e] = [log, err].map((x) => fs.openSync(x, 'w')), p = spawnSync(process.execPath, [path.join(__dirname, a[0]), ...a.slice(1)], { cwd: ROOT, stdio: ['ignore', o, e] });
      fs.closeSync(o); fs.closeSync(e); [p.stdout, p.stderr] = [log, err].map((x) => fs.readFileSync(x, 'utf8')); console.log('(' + name + ': ' + secs() + ' s)');
      let l = p.stdout.split('\n').filter((x) => /^NO REASON|^SAVED |^(?:value|refused) \[/.test(x));
      // (since-230.cjs has a line for each way of naming the letters: one is enough, and none where the right value of the text is in the table; of a text that is only new here, as it is without names. And none where the answer of now is that of 2.2.0, or has its reason beside it)
      l = l.filter((x) => { const m = /^(?:value|refused) \[(\S+)[^\]]*\] (.*?) {3}2\.3\.0: /.exec(x); if (!m) return true; if (said.has(m[2]) || right['.' + m[2]] || right[',' + m[2]] || (new1.has(m[2]) && m[1] !== 'none') || proved(m[2], x.startsWith('value'))) return false; said.add(m[2]); return true; }); for (const x of l) console.log('REASON (' + name + ') ' + x.replace(/^NO REASON\s*/, '').slice(0, 260));
      bad += l.length; if (p.status && !/^\{"texts"/m.test(p.stdout)) { broke++; console.log('REASON (' + name + ') exit ' + p.status + ': ' + (p.stderr || p.stdout).trim().split('\n').slice(-3).join(' | ').slice(0, 400)); }
    };
    run('2.2.0', 'against-old.cjs', old, '--report', '--texts', 'none', '--also', file, '--jobs', String(JOBS), '--show', '400', '--out', path.join(OUT, 'beside.jsonl'));
    for (const l of fs.existsSync(path.join(OUT, 'beside.jsonl')) ? fs.readFileSync(path.join(OUT, 'beside.jsonl'), 'utf8').split('\n').filter(Boolean) : []) { const q = JSON.parse(l); beside.set(q.t, (beside.get(q.t) || []).concat(q)); }
    run('2.2.0 with settings', 'against-old.cjs', old, '--texts', 'none', '--also', set, '--jobs', String(JOBS), '--show', '400', '--set', 'comma,deg,gra,base2,base8,base16');
    run('kept by 2.2.0', 'against-old.cjs', old, '--texts', 'none', '--also', set, '--jobs', String(JOBS), '--saved');
    const v230 = path.join(OUT, 'old230'); if (!fs.existsSync(v230)) { const C = '730dbd4f77b30b23f4eac19c630383573a204719'; try { execFileSync('git', ['cat-file', '-e', C + '^{commit}'], { cwd: ROOT, stdio: 'ignore' }); } catch (e) { execFileSync('git', ['fetch', '-q', '--no-tags', '--depth=1', 'origin', C], { cwd: ROOT }); }
      fs.mkdirSync(v230); spawnSync('tar', ['-x', '-C', v230], { input: execFileSync('git', ['archive', C, 'app/assets', 'app/jniLibs/arm64-v8a', 'version.properties'], { cwd: ROOT, maxBuffer: 1e9 }) }); }
    run('2.3.0', 'since-230.cjs', v230, '--file', file, '--jobs', String(JOBS), '--show', '400');
  }
  console.log(JSON.stringify({ checked: T.length, anotherWay: apart.length, asked: ask.length, changed: diff.length, newTexts: fresh.length, tests: by.size, withoutReason: bad, seconds: secs(), out: OUT }));
  process.exit(broke ? 2 : bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
