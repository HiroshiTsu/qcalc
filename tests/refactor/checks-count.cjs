// A test that checked nothing does not pass (2.3.2, fix/more-5c-231): what counts the checks, tried on small tests made here.
//   CC01 tests/lib/checks.cjs and tests/ci/checks.py read the same numbers from the same texts
//   CC02 testrun.cjs: nothing checked, a word not read, a language there is not, a failure with exit 0 fail; one that checked passes; the address is no language
//   CC03 counted.mjs: a script, a file of node --test and a program of Python with nothing in them fail; with a check they pass, and what fails goes on failing
//   CC04 fewer than the row of the table says fails
// Usage: node --test tests/refactor/checks-count.cjs
// tree-ok: it looks at the tests themselves, not at the app
'use strict';
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync } = require('node:child_process');
const ROOT = path.join(__dirname, '..', '..'), DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'checks-count-'));
const env = { ...process.env }; for (const k of ['QCALC_TEST_PART', 'NODE_TEST_CONTEXT', 'BASE', 'LANGS']) delete env[k];
const go = (cmd, ...a) => { const r = spawnSync(cmd, a, { cwd: ROOT, encoding: 'utf8', env }); return { code: r.status, out: r.stdout + r.stderr }; };
const put = (name, text) => { const f = path.join(DIR, name); fs.writeFileSync(f, text); return f; };
const LIB = JSON.stringify(path.join(ROOT, 'tests/lib/testrun.cjs')), U = 'http://127.0.0.1:9/';

test('CC01 the two counts read the same', () => {
  const { counter } = require('../lib/checks.cjs');
  const T = ['', 'nothing here', 'PASS a\nFAIL b\n  PASS c', 'SKIP a\nSKIP b', 'PASS a\n12 passed, 1 failed', '3 passed, 0 failed\n4 passed, 0 failed', 'PASS a\nPASS b\n1 passed, 0 failed', '{"checks":7,"wrong":0}', '{"wrong":0}', '{"asked":{"a":3,"b":4}}',
    '{"examples":5,"differ":0}', '{"read":9}', '{"checks":0,"asked":6}', '{"checks":true}', '{"passed":4,"failed":1}', '{broken', '12/12 ok', 'refcheck gamma: 40 cases, 0 wrong', '88 looked at', 'ℹ pass 5', '| a | ok |\n| b | ok |', 'A1 {"pass":true}', '0 passed, 0 failed', 'PASSED', '5 passes, 0 fail', 'passed 8, failed 0'];
  const js = T.map((t) => { const c = counter(); for (let i = 0; i < t.length; i += 3) c.add(t.slice(i, i + 3)); const n = c.end(); return [n.checked, n.skipped]; });
  const p = spawnSync('python3', [path.join(ROOT, 'tests/ci/checks.py')], { input: JSON.stringify(T), encoding: 'utf8' }); assert.equal(p.status, 0, p.stderr);
  assert.deepEqual(JSON.parse(p.stdout).map(([n, , s]) => [n, s]), js);
  assert.deepEqual(js.map((n) => n[0]), [0, 0, 3, 0, 13, 7, 2, 7, 0, 7, 5, 9, 6, 0, 5, 0, 12, 40, 88, 5, 2, 1, 0, 0, 5, 8]);
});
test('CC02 testrun.cjs', () => {
  const t = (name, body, ...a) => go(process.execPath, put('test-' + name + '.js', 'const ARGS = require(' + LIB + ');\n' + body), ...a);
  const ok = "console.log('PASS a');";
  assert.equal(t('ok', 'ARGS.base(1);' + ok, U).code, 0);
  let r = t('none', 'ARGS.base(1);', U); assert.equal(r.code, 1); assert.match(r.out, /nothing was checked/);
  r = t('skips', "ARGS.base(1); console.log('SKIP a');", U); assert.equal(r.code, 1); assert.match(r.out, /1 skipped/);
  r = t('unread', ok, U); assert.equal(r.code, 1); assert.match(r.out, /not read by this test: http/);
  r = t('misspelt', "ARGS.base(1); ARGS.opt('seeds', '1');" + ok, U, '--seed=3'); assert.equal(r.code, 1);
  r = t('nolang', "ARGS.base(1); ARGS.langs('ja,en');" + ok, U, 'xx'); assert.notEqual(r.code, 0);
  r = t('url', "ARGS.base(1); console.log('PASS ' + ARGS.langs('ja,en').join('+') + ' ' + ARGS.words().length);", U); assert.equal(r.code, 0); assert.match(r.out, /PASS ja\+en 0/);
  r = t('fail0', "ARGS.base(1); console.log('PASS a\\nFAIL b');", U); assert.equal(r.code, 1);
  assert.equal(t('known', "ARGS.base(1); console.log('PASS a\\nFAIL b [known: X-1]');", U).code, 0);
});
test('CC03 counted.mjs', () => {
  const c = (...a) => go(process.execPath, 'tests/ci/counted.mjs', ...a), T = "const { test } = require('node:test');";
  assert.equal(c(put('a.cjs', "console.log('3 passed, 0 failed')")).code, 0);
  assert.equal(c(put('b.cjs', "console.log('done')")).code, 1);
  assert.equal(c(put('c.cjs', "console.log('PASS a'); process.exit(3)")).code, 3);
  assert.equal(c('--test', put('d.cjs', T + "test('x', () => {});")).code, 0);
  const r = c('--test', path.join(DIR, 'd.cjs'), put('e.cjs', "console.log('PASS not a test of node');")); assert.equal(r.code, 1); assert.match(r.out, /FAIL .*e\.cjs {2}nothing was checked/);
  assert.equal(c('--test', put('f.cjs', T + "test('x', { skip: true }, () => {});")).code, 1);
  assert.equal(c('python3', put('g.py', "print('{\"asked\": 4}')")).code, 0);
  assert.equal(c('python3', put('h.py', "print('{\"asked\": 0}')")).code, 1);
});
test('CC04 fewer than the row', () => {
  const { rows } = require('../lib/checks.cjs'), key = 'tests/refactor/tools-decimal.cjs .'; assert.ok(rows().get(key) >= 4, 'the row of ' + key);
  const dir = path.join(DIR, 'tree'); for (const d of ['tests/lib', 'tests/ci', 'tests/refactor']) fs.mkdirSync(path.join(dir, d), { recursive: true });
  for (const f of ['tests/lib/checks.cjs', 'tests/lib/per-file.mjs', 'tests/lib/whole-output.cjs', 'tests/ci/counted.mjs', 'tests/ci/min-checks.tsv']) fs.copyFileSync(path.join(ROOT, f), path.join(dir, f));
  fs.writeFileSync(path.join(dir, 'tests/refactor/tools-decimal.cjs'), "console.log('1 passed, 0 failed')");
  const r = spawnSync(process.execPath, ['tests/ci/counted.mjs', 'tests/refactor/tools-decimal.cjs', '.'], { cwd: dir, encoding: 'utf8', env }); assert.equal(r.status, 1); assert.match(r.stdout, /only 1 were checked/);
});
