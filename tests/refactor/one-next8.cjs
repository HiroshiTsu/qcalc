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
  en: 'never to of in axis the works runs or repeats becomes no still',
  es: 'nunca los sirve o repite coincida pasa sigue también', 'pt-BR': 'das nunca aos varia os serve ou repete corresponda vira ainda também', de: 'mal Kästchen deiner gilt addieren läuft simuliert positiv negativ passt verschiedene Unbekannte von beliebige oder wiederholt wird',
  fr: 'n’est varie les ne premières répète correspond corresponde devient', it: 'delle a i va in o ripete corrisponde corrisponda diventa',
};
const looksMany = (t, i) => { const m = new RegExp('\\{' + i + "\\}[ \\u00a0](?!is |has |was |looks |appears |goes |takes |needs |uses |comes |inverts |separates |waits |gives |runs |works |equals |buys |approaches |less |plus |minus |does )((?:[a-z’'-]+ ?){1,3})", 'u').exec(t); return !!m && m[1].split(' ').some((w) => /[^su]s$/.test(w) && !/^(its|this|as|is|has|was|ms|ns|minus|plus|less|does)$/.test(w)); };
let words = 0;
for (const l of ['en', ...LANGS]) {
  const L = one.words(l), same = new Set(SAME[l].split(' ')), miss = new Map();
  for (const [id, t] of Object.entries(T[l])) for (const m of t.matchAll(/(?<!#)\{(\d)\}[ \u00a0\u202f]([\p{L}’'-]+)/gu)) { // (#{0} is the name of a line, no number of things)
    if (!looksMany(T.en[id] || '', m[1])) continue;
    words++; if (!L.w.has(m[2]) && !L.go.has(m[2]) && !same.has(m[2])) miss.set(m[2], id);
  }
  check(`${l}: words after a number not in a list`, [...miss].map(([w, id]) => `${w} (${id})`).join(', '), '');
}
// 3.
// (feature/next-one-44: a second part of a text has the id with #2; a language that is not written there is right by the lists of words, and is looked at in 4.)
for (const [key, [i, by]] of Object.entries(one.whole)) for (const l of ['en', ...LANGS]) {
  const id = key.split('#')[0]; if (by[l] === undefined && T[l][id] !== undefined) { check(`${key} ${l}: another language is written`, Object.keys(by).length > 0, true); continue; }
  const parts = (t) => [...new Set(t.match(/\{\d\}/g) || [])].filter((x) => x !== `{${i}}`).sort().join('');
  check(`${id} ${l}: the parts`, by[l] === undefined ? 'none' : parts(by[l]), T[l][id] === undefined ? 'no text' : parts(T[l][id]));
}
// 4. read by another than the writer (feature/next-one-44): a value that is no count stays; a word before the number, and a verb after another number, go with the 1
const SQ = 't.the-numbers-whose-square-is.6931ad', LM = 't.of-lines-match.5d13f7', BK = 't.the-first-bits-kept-the.ce4cfb', AM = 't.of-addresses-matched.223e56';
check('en x² = 1', say('en', SQ, 1, 1), 'The numbers whose square is 1 are ±1');
check('de x² = 1', say('de', SQ, 1, 1), 'Die Zahlen mit dem Quadrat 1 sind ±1');
check('de t = 1', /bei t = 1 sind die Gewichte/.test(say('de', 't.b-zier-b-t-c-i-1-t-i-t-p-at.2739c8', 'a', 3, 1, 'b')), true);
check('en 1/3', say('en', 't.recurring-digits-repeat.ef53d2', 1, '0.(3)'), 'Recurring (1 digit repeats): 0.(3)');
check('en 1 of 4 lines', say('en', LM, 1, 4), '1 of 4 lines matches');
check('en 2 of 4 lines', say('en', LM, 2, 4), '2 of 4 lines match');
check('fr 1 of 4 lines', say('fr', LM, 1, 4), '1 ligne sur 4 correspond');
check('fr 0 of 4 lines', say('fr', LM, 0, 4), '0 ligne sur 4 correspond');
check('it 0 of 1 line', say('it', LM, 0, 1), '0 righe su 1 corrispondono');
check('it 1 of 1 address', say('it', AM, 1, 1), '1 indirizzo su 1 trovato');
check('es /1', say('es', BK, 1, 31, 'x'), 'Se conserva el primer bit y los otros 31 se ponen a 0 → x');
check('es /127', say('es', BK, 127, 1, 'x'), 'Se conservan los primeros 127 bits y el último se pone a 0 → x');
check('es /24', say('es', BK, 24, 8, 'x'), 'Se conservan los primeros 24 bits y los otros 8 se ponen a 0 → x');
check('es 1 read', say('es', 't.read-rows-from.d7f04c', 1, 'a.csv'), 'Leída 1 fila de «a.csv»');
check('pt-BR 1 reference', say('pt-BR', 't.not-drawn-references-to.bcaffe', 1, 'P'), 'Não desenhada: 1 referência a uma parte que não está no arquivo (P)');
check('it 1 selected', say('it', 't.selected.e5084b', 1), '1 selezionata');
check('de 1 of them', say('de', 't.of-them-are-in-the-history.78309e', 1), '(1 davon ist schon im Verlauf)');
console.log(`one-next8: ${ok} passed, ${bad} failed (${words} words after a number looked at)`);
process.exit(bad ? 1 : 0);
