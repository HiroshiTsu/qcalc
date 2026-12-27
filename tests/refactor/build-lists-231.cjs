// (2.3.1, WA-9, WA-10) The lists that say what the app is built from and what it has, against the things themselves, both ways:
//   BL01 third_party/check.sh: a changed, a missing and an unlisted archive each stop it; the archives of this tree are all listed and right
//   BL02 nothing is unpacked before it: fetch-sources.sh and tests/sanitize/build.sh run it before their first tar
//   BL03 check-engine-libs.py: a version that is not known, here or there, is never called "up to date"
// node --test tests/refactor/build-lists-231.cjs
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync } = require('node:child_process');
const { treeOf } = require('../lib/tree.cjs'), T = treeOf();
const check = (dir) => spawnSync('bash', [T.at('third_party/check.sh'), dir], { encoding: 'utf8' });
test('BL01 the source archives and their list, both ways', () => {
  assert.equal(check(T.at('third_party')).status, 0, 'this tree');
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tp-')), put = (n, t) => fs.writeFileSync(path.join(d, n), t);
  const sum = (n) => spawnSync('sha256sum', [n], { cwd: d, encoding: 'utf8' }).stdout;
  put('a+b_1.0.orig.tar.xz', 'one'); put('c-2.tgz', 'two'); put('README.md', 'no archive');
  put('SHA256SUMS', sum('a+b_1.0.orig.tar.xz') + sum('c-2.tgz'));
  assert.equal(check(d).status, 0);
  put('c-2.tgz', 'two, changed'); let r = check(d); assert.equal(r.status, 1); assert.match(r.stdout + r.stderr, /c-2\.tgz/);
  put('c-2.tgz', 'two'); put('libq-5.tar.xz', 'three'); r = check(d); assert.equal(r.status, 1); assert.match(r.stderr, /libq-5\.tar\.xz: not in SHA256SUMS/);
  fs.renameSync(path.join(d, 'libq-5.tar.xz'), path.join(d, 'a+b_1.0Xorig.tar.xz')); assert.equal(check(d).status, 1, 'a name that only looks like one on the list');
  fs.rmSync(path.join(d, 'a+b_1.0Xorig.tar.xz')); fs.rmSync(path.join(d, 'c-2.tgz')); assert.equal(check(d).status, 1, 'one that is missing');
});
test('BL02 checked before anything is unpacked', () => {
  for (const f of ['fetch-sources.sh', 'tests/sanitize/build.sh']) {
    const t = T.read(f).replace(/^\s*#.*$/gm, ''), c = t.search(/bash "[^"]*\/check\.sh"/), x = t.search(/\btar xf\b/);
    assert.ok(c > 0 && x > c, f); assert.ok(!/\bget \S+ /.test(t.slice(c)) && !/archive --format=tar/.test(t.slice(c)), f + ': fetched after it was checked');
  }
});
test('BL03 a version that is not known is said to be not known', () => {
  const py = `
import importlib.util, sys
s = importlib.util.spec_from_file_location('libs', sys.argv[1]); m = importlib.util.module_from_spec(s); s.loader.exec_module(m)
def run(a, b):
    import io, contextlib
    m.ours, m.newest = (lambda: a), (lambda: {n: (b.get(n), 'https://x/' + n) for n in ('libqalculate', 'GMP', 'MPFR', 'FLINT', 'libxml2')})
    o = io.StringIO()
    with contextlib.redirect_stdout(o): m.main()
    print(o.getvalue().replace('\\n', '\\x1f'))
all_ = {'libqalculate': '5.13.2', 'GMP': '6.3.0', 'MPFR': '4.2.2', 'FLINT': '3.6.0', 'libxml2': '2.15.4'}
run(all_, all_)
run({k: v for k, v in all_.items() if k != 'GMP'}, all_)
run(all_, {k: v for k, v in all_.items() if k != 'MPFR'})
run({}, {})
run(all_, dict(all_, FLINT='3.10.0'))
`;
  const r = spawnSync('python3', ['-I', '-c', py, T.at('check-engine-libs.py')], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr);
  const out = r.stdout.trim().split('\n').map((x) => Object.fromEntries(x.split('\x1f').filter((l) => /^\| (?!Library|---)/.test(l)).map((l) => { const c = l.split('|').map((y) => y.trim()); return [c[1], c[4]]; })));
  const same = (o, n, re) => { for (const k of n) assert.match(o[k], re, k + ': ' + o[k]); };
  const A = ['libqalculate', 'GMP', 'MPFR', 'FLINT', 'libxml2'], but = (x) => A.filter((k) => k !== x);
  same(out[0], A, /^up to date$/);
  same(out[1], ['GMP'], /not known/i); same(out[1], but('GMP'), /^up to date$/);
  same(out[2], ['MPFR'], /not read/); same(out[2], but('MPFR'), /^up to date$/);
  same(out[3], A, /not known/i); for (const k of A) assert.doesNotMatch(out[3][k], /up to date/);
  same(out[4], ['FLINT'], /NEWER/); same(out[4], but('FLINT'), /^up to date$/);
});
