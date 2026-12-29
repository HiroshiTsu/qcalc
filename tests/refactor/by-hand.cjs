// The tests that no job runs (tests/ci/not-run.tsv) still start (2.3.2; own-since.cjs had not started for a day, and nobody saw it: a pattern in the words that page-vm.cjs puts into app.js).
//   BH1 each of them can be read: its syntax, and every file of tests/ that it asks for is there
//   BH2 those with a short run in the list do it: the exit status 0, and the line that they must write. Beside itself, a version differs in nothing
// tree-ok: it looks at the tests themselves, not at the app
// Usage: node tests/refactor/by-hand.cjs [ROOT] [--only WORD]
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync } = require('node:child_process');
const argv = process.argv.slice(2), ROOT = path.resolve(argv.filter((a, i) => a[0] !== '-' && argv[i - 1] !== '--only')[0] || path.join(__dirname, '../..')), only = argv.includes('--only') ? argv[argv.indexOf('--only') + 1] : '';
const PY = process.env.QCALC_CI_VENV ? path.join(process.env.QCALC_CI_VENV, 'bin/python3') : 'python3', dir = fs.mkdtempSync(path.join(os.tmpdir(), 'by-hand-'));
const rows = fs.readFileSync(path.join(ROOT, 'tests/ci/not-run.tsv'), 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split('\t')).filter((r) => !only || r[0].includes(only));
let bad = 0; const say = (ok, id, text, why) => { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + text + (ok ? '' : '  | ' + String(why).slice(0, 600))); };
const run = (cmd, args) => spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8', timeout: 240000, maxBuffer: 1 << 28 });
for (const [f, , args, want] of rows) {
  const file = path.join(ROOT, f), js = /\.[cm]?js$/.test(f), text = fs.readFileSync(file, 'utf8');
  const r = js ? run(process.execPath, ['--check', file]) : f.endsWith('.sh') ? run('bash', ['-n', file]) : run(PY, ['-c', 'import ast,sys; ast.parse(open(sys.argv[1], encoding="utf-8").read())', file]);
  const away = js ? [...text.matchAll(/^(?!\s*\/\/).*?\brequire\('(\.[^']+)'\)/gm)].map((m) => m[1]).filter((m) => { try { require.resolve(path.resolve(path.dirname(file), m)); return false; } catch (e) { return true; } }) : [];
  say(!r.status && !away.length, 'BH1', f, away.length ? 'not there: ' + away.join(', ') : r.stderr || r.status);
  if (!args) continue;
  const q = run(js ? process.execPath : PY, [file, ...args.split(' ').map((a) => (a === 'OUT' ? path.join(dir, path.basename(f)) : a))]), re = new RegExp(want, 'm');
  say(q.status === 0 && re.test(q.stdout + '\n' + q.stderr), 'BH2', f + ' ' + args, 'exit ' + q.status + '; ' + want + ' is not in: ' + String(q.stdout).slice(-300) + String(q.stderr).slice(-250));
}
fs.rmSync(dir, { recursive: true, force: true });
process.exit(bad || !rows.length ? 1 : 0);
