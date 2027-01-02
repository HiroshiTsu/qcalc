// Every test is run by a job of the CI, or stands in tests/ci/not-run.tsv with why; and none can pass having checked nothing (2.3.2, fix/more-5c-231).
//   TN01 every script of tests/ is run by check.yml, full-test.yml (tests/server/run_all.py, tests/ci/*.sh) or package.json, or is used by one that is, or is in the list; the list has no other
//   TN01b and every script that a shell script of the CI starts is there
//   TN02 the tests of the page read their arguments through tests/lib/testrun.cjs alone, which counts what they check
//   TN03 the steps of check.yml that run a test go through tests/ci/counted.mjs
//   TN04 every test that runs has its least number of checks in tests/ci/min-checks.tsv, and every row is of a script that is there
// Usage: node --test tests/refactor/tests-run.cjs      (LIST=1: what runs what)
// tree-ok: it looks at the tests themselves, not at the app
'use strict';
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const ROOT = path.join(__dirname, '..', '..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
// (stubs: stand-ins for the classes of Android, compiled together by tests/java/run.sh)
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'tests'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter((f) => /\.(?:[cm]?js|py|sh|java)$/.test(f) && !/\/stubs\//.test(f) && fs.existsSync(path.join(ROOT, f)));
// (a script named in a note runs nothing: the lines of notes away)
const code = (f) => { const t = read(f).split('\n').filter((l) => !/^\s*(?:\/\/|#|\*)/.test(l)).join('\n');
  // (for t in a b; do node "tests/x/$t.cjs": the names it stands for)
  return !f.endsWith('.sh') ? t : t + '\n' + [...t.matchAll(/for (\w+) in ([^;\n]+); do([\s\S]*?)\bdone\b/g)].flatMap((m) => [...m[3].matchAll(new RegExp('(tests/[\\w/-]*)\\$\\{?' + m[1] + '\\}?([\\w.-]*)', 'g'))].flatMap((u) => m[2].trim().split(/\s+/).map((w) => u[1] + w + u[2]))).join('\n'); };
const list = new Map(read('tests/ci/not-run.tsv').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.split('\t')));
// (a name that several folders have counts with its folder, or beside the script that names it)
const same = new Map(); for (const f of files) same.set(path.basename(f), (same.get(path.basename(f)) || 0) + 1);
// (test-upgrade221.js puts the version into the name)
const names = (t, f, from) => { if (/\/upgrade-[\d.]+\/lib\.cjs$/.test(f)) return /test-upgrade221\.js$/.test(from || ''); const b = (same.get(path.basename(f)) > 1 && path.dirname(from || '') !== path.dirname(f) ? path.basename(path.dirname(f)) + '/' : '') + path.basename(f).replace(/[.]/g, '\\.'), stem = path.basename(f).replace(/\.[^.]+$/, ''); return new RegExp('(?<![\\w-])' + b + '(?![\\w-])').test(t) || /\.[cm]?js$/.test(f) && new RegExp("require\\([^)]*[/']" + stem + "'\\)").test(t) || /\.py$/.test(f) && new RegExp('^\\s*(?:import|from) ' + stem + '\\b', 'm').test(t) || /\.java$/.test(f) && new RegExp('\\b' + stem + '\\b').test(t); };
const ROOTS = ['.github/workflows/check.yml', '.github/workflows/full-test.yml', 'package.json'];
const yml = ROOTS.map((f) => read(f).split('\n').filter((l) => !/^\s*(?:#|- name:)/.test(l)).join('\n')).join('\n');

function reached() {
  const by = new Map(), todo = [];
  const add = (f, w) => { if (!by.has(f)) { by.set(f, w); todo.push(f); } };
  for (const f of files) if (names(yml, f)) add(f, 'the workflows');
  // (run_all.py runs every tests/ui/test-*.js; ui, run and withgiac of the shell scripts name a test without "test-" and ".js", all of them among those)
  while (todo.length) { const f = todo.pop(), t = code(f); if (f === 'tests/server/run_all.py') for (const g of files) if (/^tests\/ui\/test-[^/]+\.js$/.test(g) && !list.has(g)) add(g, f); for (const g of files) if (!by.has(g) && !list.has(g) && names(t, g, f)) add(g, f); }
  return by;
}

test('TN01 every script is run by a job, or used by one that is, or stands in not-run.tsv with why', () => {
  const by = reached(); if (process.env.LIST) for (const [f, w] of by) console.log(f + ' <- ' + w);
  assert.deepEqual(files.filter((f) => !by.has(f) && !list.has(f)), [], 'run by nothing: give it a job, or put it into tests/ci/not-run.tsv with why');
  assert.deepEqual([...list].filter(([f, why]) => !files.includes(f) || by.has(f) || String(why || '').length < 15).map(([f]) => f), [], 'in not-run.tsv, but gone, run after all, or without why');
});
// (2.6.0: a test of the walk had been given another name, and the walk still called it by the old one: 50 minutes of a job for a file that was not there)
test('TN01b what the shell scripts of the CI start is there', () => {
  const gone = []; let n = 0;
  for (const f of files.concat(fs.readdirSync(path.join(ROOT, 'tests/ci')).map((x) => 'tests/ci/' + x)).filter((x, i, l) => /\.sh$/.test(x) && l.indexOf(x) === i)) for (const l of read(f).split('\n')) {
    if (/^\s*#/.test(l)) continue;
    const ui = f.endsWith('ui-walk.sh') && /^ui ([\w-]+)/.exec(l), to = ui ? ['tests/ui/test-' + ui[1] + '.js'] : [...l.matchAll(/(?:^|[\s"(])(tests\/[\w./-]+\.(?:js|cjs|mjs|py|sh))(?=[\s")]|$)/g)].map((m) => m[1]);
    for (const t of to) { n++; if (!fs.existsSync(path.join(ROOT, t))) gone.push(f + ': ' + t); }
  }
  assert.ok(n > 120, String(n)); assert.deepEqual(gone, []);
});
test('TN02 the tests of the page read what they are given through testrun.cjs', () => {
  const ui = files.filter((f) => /^tests\/ui\/test-[^/]+\.js$/.test(f)); assert.ok(ui.length > 380);
  assert.deepEqual(ui.filter((f) => !/require\('\.\.\/lib\/testrun\.cjs'\)|require\('\.\/test-/.test(code(f))), [], 'without tests/lib/testrun.cjs');
  assert.deepEqual(ui.filter((f) => /process\.argv(?!\.push)|process\.env\.BASE\b/.test(code(f))), [], 'read process.argv or BASE themselves: ARGS.base, opt, flag, lang, langs, words');
});
test('TN03 the steps of check.yml count what is checked', () => {
  const bare = yml.split('\n').filter((l) => /(?:run:|&&|^)\s*(?:- )?(?:run: )?(?:node (?:--test )?|python3 (?:-I )?|\$QCALC_CI_VENV\/bin\/python3 )tests\/(?!ci\/)/.test(l.trim()));
  assert.deepEqual(bare, []);
});
test('TN04 every test has its least number of checks', () => {
  const { rows } = require('../lib/checks.cjs'), R = rows(), of = new Set([...R.keys()].map((k) => k.split(' ')[0]));
  assert.deepEqual([...R.keys()].filter((k) => !k.startsWith('job ') && !files.includes(k.split(' ')[0])), [], 'rows of scripts that are gone');
  assert.deepEqual(files.filter((f) => /^tests\/ui\/test-[^/]+\.js$/.test(f) && !list.has(f) && !of.has(f)), [], 'no row: node tests/ci/min-checks.mjs --from FILE');
  const steps = [...yml.matchAll(/counted\.mjs ((?:--test )?(?:\S*python3 (?:-I )?)?)((?:tests\/\S+ ?)+)/g)].flatMap((m) => (m[1].startsWith('--test') ? m[2].trim().split(' ') : [m[2].split(' ')[0]]));
  assert.ok(steps.length > 100); assert.deepEqual(steps.filter((f) => !of.has(f)), [], 'a step without a row');
});
