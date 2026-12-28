// The tests of tests/reading read a text as the page does (2.3.2, fix/test-base-232): with normalizeExpr, that is, with what the page stops (partOnly, leftOver, stopped). Until 12-28 some of them asked
// spokenExpr, localExpr or the tree themselves; what the page stopped had a value there, and what it read wrongly was not seen (half of 16 minus 5 hours was read as (16 − 5 h) ÷ 2, and words-signs.cjs was green).
//   RP1 a script that asks a reader of the core goes by normalizeExpr or tests/lib/page-read.cjs as well, or is in OWN, with what it looks at
//   RP2 OWN has no name too many
// Usage: node --test tests/refactor/read-by-page.cjs
// tree-ok: it looks at the tests themselves, not at the app
'use strict';
const { test } = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), DIR = path.join(__dirname, '../reading');
const OWN = {
  'evidence.cjs': 'the gate of the spoken and the textbook input itself: what it says of an expression that is changed on purpose',
  'meaning-one.cjs': 'meaningOf against the tree, one word in every place: both are of the core',
  'against-right.cjs': 'puts values into what normalizeExpr made (its engine side): a formula is made to be asked',
  'gate-exit.cjs': 'what Bridge.send lets out, whatever the readers before it made',
  'screen-old.cjs': 'reads through the page itself, key by key; engineForm only for sums of two answers',
};
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.cjs')).map((f) => [f, fs.readFileSync(path.join(DIR, f), 'utf8').split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n')]);
const alone = files.filter(([, s]) => /\b(?:spokenExpr|localExpr|tree\.parse|phraseExpr|engineForm)\(/.test(s) && !/\bnormalizeExpr\(|page-read\.cjs/.test(s)).map(([f]) => f);
test('RP1 a text is read as the page reads it', () => { assert.ok(files.length > 60); assert.deepEqual(alone.filter((f) => !OWN[f]), []); });
test('RP2 the list of what looks at one reader is not too long', () => { assert.deepEqual(Object.keys(OWN).filter((f) => !alone.includes(f)), []); for (const w of Object.values(OWN)) assert.match(w, /\S+ \S+ \S+/); });
