// (the reviewer, 12-20) Every text of the ledger of symbols (name, reading, why) is written in the 10 languages of QCalc: the ratchet of
// the page does not see the texts of the core, and textIn falls back to English without a word.
// Usage: node names-languages.cjs <root of the repository>      exit 1 when a text has no translation
'use strict';
const path = require('node:path');
global.window = global;
require(path.join(path.resolve(process.argv[2] || '.'), 'app/assets/qalc-core.js'));
const S = global.QalcCore.symbols, bad = [];
for (const s of S.SYMBOLS) for (const k of ['name', 'reading', 'why']) if (s[k]) for (const l of S.LANGS) if (!s[k][l] || !String(s[k][l]).trim()) bad.push(s.id + '.' + k + ' ' + l);
console.log(JSON.stringify({ symbols: S.SYMBOLS.length, languages: S.LANGS.length, missing: bad.length }));
if (bad.length) console.log(bad.join('\n'));
process.exit(bad.length ? 1 : 0);
