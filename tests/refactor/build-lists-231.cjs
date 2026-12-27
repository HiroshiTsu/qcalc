// (2.3.1, WA-9) The lists that say what the app is built from and what it has, against the things themselves, both ways:
//   BL01 third_party/check.sh: a changed, a missing and an unlisted archive each stop it; the archives of this tree are all listed and right
//   BL02 nothing is unpacked before it: fetch-sources.sh and tests/sanitize/build.sh run it before their first tar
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
