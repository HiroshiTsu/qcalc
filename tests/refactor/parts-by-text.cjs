// No test takes a part of its texts by their place in the list (2.3.2, fix/more-5d-232): a line put in moved all the others to other parts, and a full test failed for it (tests/lib/part.cjs).
//   PT01 the scripts of tests/ take a part, or one in N, with inPart() or eachOf(); a place is taken only where every part is run each time (part-ok: why)
//   PT02 a line put in moves no other: the five parts of people.txt, with six lines more in the middle
//   PT03 the parts are about as large as each other, and together they are all of it
// Usage: node --test tests/refactor/parts-by-text.cjs
// tree-ok: it looks at the tests themselves, not at the app
'use strict';
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const { inPart, eachOf } = require('../lib/part.cjs'), ROOT = path.join(__dirname, '../..');
const BY_PLACE = /\b[A-Za-z_$]\w*(?:\+\+)?\)? % (?:OF|PARTS?|EVERY|every|parts|of|Number\((?:part|every)\[\d\]\))\s*(?:[=!]==|\|\||&&|\))/;

test('PT01 a part is taken by the text', () => {
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'tests'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter((f) => /\.(?:c|m)?js$|\.py$/.test(f) && fs.existsSync(path.join(ROOT, f)) && !f.endsWith('parts-by-text.cjs'));
  const bad = files.flatMap((f) => fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').map((l, i) => [f + ':' + (i + 1), l]).filter(([, l]) => !/^\s*(?:\/\/|#|\*)/.test(l) && BY_PLACE.test(l) && !/part-ok: \S/.test(l)).map(([at, l]) => at + '  ' + l.trim().slice(0, 140)));
  assert.ok(files.length > 500); assert.deepEqual(bad, []);
  for (const l of ['filter((t, i) => i % OF === PART - 1)', 'if (i++ % EVERY || !q.br)', 'i % Number(part[2]) === 0']) assert.match(l, BY_PLACE);
});
const L = fs.readFileSync(path.join(ROOT, 'tests/reading/people.txt'), 'utf8').split('\n').filter((l) => l.trim() && !/^#/.test(l)), U = [...new Set(L)];
test('PT02 a line put in moves no other', () => {
  const more = U.slice(0, 1000).concat(['$1 and one', '$2 and two', '3 more', '4 more', '5 more', '6 more'], U.slice(1000));
  for (let p = 1; p <= 5; p++) assert.deepEqual(more.filter((t) => inPart(t, p, 5) && U.includes(t)), U.filter((t) => inPart(t, p, 5)));
});
test('PT03 the parts are all of it, and about as large', () => {
  for (const of of [2, 3, 4, 5, 6, 8, 16, 40]) {
    const n = Array.from({ length: of }, (_, i) => U.filter((t) => inPart(t, i + 1, of)).length);
    assert.equal(n.reduce((a, b) => a + b, 0), U.length); assert.ok(Math.min(...n) > 0.7 * U.length / of && Math.max(...n) < 1.35 * U.length / of, of + ': ' + n);
    assert.deepEqual(U.filter((t) => eachOf(t, of)), U.filter((t) => inPart(t, 1, of)));
  }
  assert.equal(U.filter((t) => inPart(t, 1, 1)).length, U.length);
});
