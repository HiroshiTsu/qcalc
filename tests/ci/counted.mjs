// A test run with its checks counted (2.3.2, fix/more-5c-231): what it writes is shown as it comes, and an exit status 0 is not enough: a test that checked nothing, or fewer than its row of
// tests/ci/min-checks.tsv says, fails here. The tests of the page (tests/ui/test-*.js) count themselves (tests/lib/testrun.cjs).
//
//   node tests/ci/counted.mjs tests/refactor/price-split.cjs .          a script of node
//   node tests/ci/counted.mjs --test tests/refactor/a.cjs …             node --test, each file by itself (a file without a test in it "passes" in node)
//   node tests/ci/counted.mjs python3 tests/engine/limits.py --n 150    another program
//   --learn FILE before them (or QCALC_LEARN=FILE, for a whole job): what was counted is written to FILE as rows of the table, and nothing is asked of it (node tests/ci/min-checks.mjs --from FILE puts them in)
//
// How the checks are counted: tests/lib/checks.cjs. A row "-" is a script judged by its exit status alone, with why.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const need = createRequire(import.meta.url), { counter, keyOf, rowOf } = need('../lib/checks.cjs'), WHOLE = need.resolve('../lib/whole-output.cjs'); need(WHOLE); // (what a test wrote last is not lost when it ends by process.exit, nor here)
let argv = process.argv.slice(2), learn = '';
if (argv[0] === '--learn') { learn = argv[1]; argv = argv.slice(2); }
else if (process.env.QCALC_LEARN) learn = process.env.QCALC_LEARN;
if (!argv.length) { console.log('FAIL counted.mjs  nothing to run'); process.exit(2); }
const isNode = argv[0] === '--test' || /\.[cm]?js$/.test(argv[0]), nodeTest = argv[0] === '--test';
const files = nodeTest ? argv.slice(1).filter((a) => !a.startsWith('-')) : [], tmp = nodeTest ? path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'counted-')), 'tests.jsonl') : '';
const cmd = isNode ? process.execPath : argv[0];
const args = nodeTest ? ['--test', '--test-reporter=spec', '--test-reporter-destination=stdout', '--test-reporter=' + path.resolve('tests/lib/per-file.mjs'), '--test-reporter-destination=' + tmp, ...argv.slice(1)] : isNode ? argv : argv.slice(1);
const child = spawn(cmd, args, { stdio: ['inherit', 'pipe', 'inherit'], env: { ...process.env, NODE_OPTIONS: ((process.env.NODE_OPTIONS || '') + ' --require=' + JSON.stringify(WHOLE)).trim() } }), seen = counter();
child.stdout.setEncoding('utf8'); child.stdout.on('data', (t) => { process.stdout.write(t); if (!nodeTest) seen.add(t); });
child.on('error', (e) => { console.log('FAIL counted.mjs  ' + e.message); process.exit(2); });
child.on('close', (code, signal) => {
  const got = []; // [key, checked, skipped]
  if (nodeTest) {
    const by = new Map(files.map((f) => [path.resolve(f), [0, 0]]));
    for (const l of fs.existsSync(tmp) ? fs.readFileSync(tmp, 'utf8').split('\n') : []) { if (!l) continue; const t = JSON.parse(l), c = by.get(t.file); if (c && !t.itself) c[t.skip ? 1 : 0]++; }
    for (const [f, [n, s]] of by) got.push([keyOf(f, []), n, s]);
  } else { const at = argv.findIndex((a) => /\.(?:[cm]?js|py|sh)$/.test(a)), n = seen.end(); got.push([at < 0 ? argv.join(' ') : keyOf(argv[at], argv.slice(at + 1)), n.checked, n.skipped]); }
  if (learn) { fs.appendFileSync(learn, got.map((g) => g.join('\t') + '\n').join('')); process.exit(signal ? 1 : code); }
  if (code || signal) process.exit(code || 1);
  let bad = 0;
  for (const [key, n, s] of got) {
    const low = rowOf(key); if (low === '-') continue;
    const why = !n ? 'nothing was checked' + (s ? ' (' + s + ' skipped)' : '') : n + s < (low || 1) ? 'only ' + (n + s) + ' were checked, ' + low + ' at least are expected (tests/ci/min-checks.tsv)' : '';
    if (why) { bad++; console.log('FAIL ' + key + '  ' + why); }
  }
  process.exit(bad ? 1 : 0);
});
