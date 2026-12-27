// "1 row", not "1 rows" (feature/next-8, app/assets/qc-one.js), in en, es, pt-BR, de, fr, it.
// 1. what people see for 1, 0 and 2; 2. every word right after a number in every text of the page is known: put into the singular, gone past, or said here to be the
// same for one and many. A new text with a new word stops this check until the word is in one of the lists; 3. the sentences written out for one hold the parts of the text.
//   node tests/refactor/one-next8.cjs [folder of the app]      (exit 0: all passed)
'use strict';
const fs = require('fs'), path = require('path');
const { treeOf } = require('../lib/tree.cjs');
const root = treeOf().root, A = path.join(root, 'app/assets');
global.window = {};
require(path.join(A, 'qc-one.js'));
const one = global.window.QC.one;
let ok = 0, bad = 0;
const check = (name, got, want) => { if (got === want) ok++; else { bad++; console.log(`NG  ${name}\n    got  ${JSON.stringify(got)}\n    want ${JSON.stringify(want)}`); } };
const LANGS = ['es', 'pt-BR', 'de', 'fr', 'it'];
const files = [...fs.readdirSync(path.join(root, 'page/app')).filter((f) => f.endsWith('.js')).map((f) => path.join(root, 'page/app', f)), ...fs.readdirSync(A).filter((f) => f.endsWith('.js') && f !== 'app.js' && !f.startsWith('i18n-') && f !== 'qc-one.js').map((f) => path.join(A, f))];
const T = { en: {} };
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/'(t\.[a-z0-9-]+\.[0-9a-f]{6})',\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)) T.en[m[1]] = m[2] ?? m[3];
for (const l of LANGS) { T[l] = {}; for (const f of [`i18n-${l}.js`, `i18n-${l}-tools.js`]) for (const m of fs.readFileSync(path.join(A, f), 'utf8').matchAll(/"(t\.[^"]+)":\s*("(?:[^"\\]|\\.)*")/g)) T[l][m[1]] = JSON.parse(m[2]); }
const say = (l, id, ...p) => one(l, id, T[l][id] ?? '(no text)', p);

const SUB = 't.subnets-addresses-used.ccf913';
check('en 1', say('en', SUB, 1, 256), '1 subnet, 256 addresses used');
check('en 2', say('en', SUB, 2, 1), '2 subnets, 1 address used');
check('es', say('es', SUB, '1', '1'), '1 subred, 1 dirección usada');
check('pt-BR', say('pt-BR', SUB, 1, 1), '1 sub-rede, 1 endereço usado');
check('de', say('de', SUB, 1, 1), '1 Subnetz, 1 Adresse belegt');
check('fr 0', say('fr', SUB, 1, 0), T.fr[SUB].replace(/\{0\}[^,]*/, '1 sous-réseau').replace(/\{1\}.*/, '0 adresse utilisée'));
check('it', say('it', SUB, 1, 1), '1 sottorete, 1 indirizzo usato');
check('ja stays', one('ja', SUB, 'サブネット {0} 個、アドレス {1} 個', [1, 1]), 'サブネット 1 個、アドレス 1 個');
check('11 stays', say('en', SUB, 11, 21), '11 subnets, 21 addresses used');
check('1.5 stays', one('en', 't.x', '{0} hours', ['1.5']), '1.5 hours');
check('1 of 3', one('en', 't.x', '{0} of {1} rows', [1, 3]), '1 of 3 rows');
check('times faster', one('en', 't.x', '{0} times faster', [1]), '1 times faster');
check('no part', one('en', 't.x', 'a {3} b', [1]), 'a {3} b');
check('$ in a part', one('en', 't.x', '{0} rows $1', ['$&']), '$& rows $1');
check('whole en', say('en', 't.rows-took-too-long-so-they.81db3b', 1), '(“…”: 1 row took too long, so it was stopped)');
check('whole es, 2', say('es', 't.rows-took-too-long-so-they.81db3b', 2), '(«…»: 2 filas tardaban demasiado y se detuvieron)');

// 2. where the English has a word that looks like a plural after a number (within 3 words), the first word after that number is known in each language
const SAME = { // the same for one and many, or no noun that counts ("{0} is", "{0} mm")
  en: 'never to of in axis the works runs or',
  es: 'nunca los sirve o', 'pt-BR': 'das nunca aos varia os serve ou', de: 'mal deiner gilt addieren läuft simuliert positiv negativ passt verschiedene Unbekannte von',
  fr: 'n’est varie les ne premières', it: 'delle a i va in o',
};
const looksMany = (t, i) => { const m = new RegExp('\\{' + i + "\\}[ \\u00a0](?!is |has |was |looks |appears |goes |takes |needs |uses |comes |inverts |separates |waits |gives |runs |works |equals |buys |approaches |less |plus |minus |does )((?:[a-z’'-]+ ?){1,3})", 'u').exec(t); return !!m && m[1].split(' ').some((w) => /[^su]s$/.test(w) && !/^(its|this|as|is|has|was|ms|ns|minus|plus|less|does)$/.test(w)); };
let words = 0;
for (const l of ['en', ...LANGS]) {
  const L = one.words(l), same = new Set(SAME[l].split(' ')), miss = new Map();
  for (const [id, t] of Object.entries(T[l])) for (const m of t.matchAll(/\{(\d)\}[ \u00a0\u202f]([\p{L}’'-]+)/gu)) {
    if (!looksMany(T.en[id] || '', m[1])) continue;
    words++; if (!L.w.has(m[2]) && !L.go.has(m[2]) && !same.has(m[2])) miss.set(m[2], id);
  }
  check(`${l}: words after a number not in a list`, [...miss].map(([w, id]) => `${w} (${id})`).join(', '), '');
}
// 3.
for (const [id, [i, by]] of Object.entries(one.whole)) for (const l of ['en', ...LANGS]) {
  const parts = (t) => [...new Set(t.match(/\{\d\}/g) || [])].filter((x) => x !== `{${i}}`).sort().join('');
  check(`${id} ${l}: the parts`, by[l] === undefined ? 'none' : parts(by[l]), T[l][id] === undefined ? 'no text' : parts(T[l][id]));
}
console.log(`one-next8: ${ok} passed, ${bad} failed (${words} words after a number looked at)`);
process.exit(bad ? 1 : 0);
