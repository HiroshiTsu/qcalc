// (the reviewer, 12-20) Every text of the ledger of symbols (name, reading, why) is written in the 10 languages of QCalc: the ratchet of
// the page does not see the texts of the core, and textIn falls back to English without a word.
// ((2.2.0, the reviewer's K-3 of 12-20, moved by QCalc実装 into tests/refactor/ and the CI after R-3 (fix/r3-r4-k45, 8309e5c): 183 symbols,
// 10 languages, none missing; it failed on 48 before R-3. Also: it fails when the ledger or the languages are not there, so that an empty
// list is not "none missing")
// Usage: node tests/refactor/names-languages.cjs <root of the repository>      exit 1 when a text has no translation
'use strict';
const path = require('node:path');
global.window = global;
require(path.join(path.resolve(process.argv[2] || '.'), 'app/assets/qalc-core.js'));
const S = global.QalcCore.symbols, bad = [];
for (const s of S.SYMBOLS) for (const k of ['name', 'reading', 'why']) if (s[k]) for (const l of S.LANGS) if (!s[k][l] || !String(s[k][l]).trim()) bad.push(s.id + '.' + k + ' ' + l);
console.log(JSON.stringify({ symbols: S.SYMBOLS.length, languages: S.LANGS.length, missing: bad.length }));
if (bad.length) console.log(bad.join('\n'));
process.exit(bad.length || S.SYMBOLS.length < 100 || S.LANGS.length !== 10 ? 1 : 0);
