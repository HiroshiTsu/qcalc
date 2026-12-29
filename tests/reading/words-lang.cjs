// The words of the languages (2.3.1, D-195; app/assets/words-*.js) leave alone what was typed until now: of every accepted expression and all that people type (accepted.tsv), with the
// words of each language, none is read otherwise than it was: what the tree read before has the same expression for the engine.
// (R-04 of fix-regress-4-231.md: ans was the years of French, and no text here had it) Also the everyday forms of ans and #1, and every name that the engine has - its functions, constants and
// units, as they stand in units.ts and functions.ts - alone, after a number, before a bracket and between two amounts. MEANT: what the language reads otherwise, and why.
// (R-09: 5 aN, an attonewton, was 5 years in French) Every word of every table in every mix of small letters and capitals (longer than 7 letters: each letter alone the other way, all capitals, a
// capital at the front), in eight forms: only small letters, a capital at the front or all capitals are the word; any other mix, and one or two letters with a capital, are read as on the
// English page, and so is a word that is a unit, a value or a function with its capitals and is none without them.
//   node tests/reading/words-lang.cjs [lang]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pages } = require('./tree-doors.cjs'), ROOT = path.join(__dirname, '../..'), PAGE = pages(ROOT).dot, P = PAGE.core, { readAs } = require('../lib/page-read.cjs'), only = process.argv[2];
const T = [...new Set(fs.readFileSync(path.join(__dirname, 'accepted.tsv'), 'utf8').split('\n').filter(Boolean).map((l) => l.split('\t')[0].replace(/^(?:COMMA|TEX) /, '')))], bad = [];
const MEANT = [[/^3 km a 2 m$/, 'the at of the language, no are: 3 kg a 5 €/kg (WD-2)'], [/^3 km [ey] 2 m$/, 'and: 3 km y 2 m'], [/^15% da 200$/, 'of'], [/^15% kilo 200$/, '15% of the kilo, 30 kg: the remainder of 15 by 200 kg is what nobody means (the whole value beside a word, DW-10)'], [/^(?:5|x) (?:factorial|cube)$/, 'after its value: x factorial, 5 cube'], [/^5 m (?:factorial|cube) cm$/, 'after its value'], [/^5 a day × 7 days$/, 'an English sentence, read by spoken.ts before the words of the language are asked: 35 on the pages of all ten (WR-5)']];
const NAMES = new Set(['ans', 'ans2', 'e', 'pi', 'i', 'π', ...'abcdfghjklmnopqrstuvwxyz']);
for (const m of [P.units, P.functions]) for (const v of Object.values(m)) for (const x of typeof v === 'string' ? [v] : v instanceof Map ? v.keys() : v instanceof Set || Array.isArray(v) ? v : v && typeof v === 'object' ? Object.keys(v) : []) {
  if (typeof x === 'string') for (const y of x.split(/[ |,=+*]+/)) if (/^\p{L}[\p{L}\d_]*$/u.test(y) && y.length < 25) NAMES.add(y);
}
if (NAMES.size < 800) { console.log('the names of the engine are not there: ' + NAMES.size); process.exit(1); }
for (const n of NAMES) T.push(n, '5 ' + n, n + '(2)', '2' + n + '(2)', n + ' + 1', 'x ' + n, '5 m ' + n + ' cm', '2 ' + n + ' 3', '5/' + n, '3 km ' + n + ' 2 m', '15% ' + n + ' 200');
for (const a of ['ans', '#1', 'ans2']) for (const t of ['A×2', 'A × 2', 'A+1', 'A / 3', 'A^2', 'A²', '(A)', '-A', '√A', 'sin(A)', 'A%', 'A + 10%', 'A - 5%', '5% of A', 'A to cm', 'A km to m', 'A + A', '2A', 'A A', '[A, 1]', 'A mod 5', 'A x', 'A!']) T.push(t.replace(/A/g, a));
let read = 0, cases = 0;
const page = readAs(PAGE), was = new Map(), sent = (t, none) => { if (!none) return page(t); if (!was.has(t)) { P.localwords.useWords(null); was.set(t, page(t)); P.localwords.useWords(none); } return was.get(t); }; // (as the page reads it, and as it did without the words of a language)
for (const f of fs.readdirSync(path.join(ROOT, 'app/assets')).filter((x) => /^words-.*\.js$/.test(x))) {
  const lang = f.slice(6, -3), w = {}; if (only && only !== lang) continue;
  new Function('window', fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'))(w); P.localwords.useWords(w.QCALC_WORDS[lang]);
  const known = (x) => P.meaning.meaningOf(x).is !== 'unknown' || P.meaning.meaningOf(x, '(').is !== 'unknown', W0 = w.QCALC_WORDS[lang], list = new Set();
  for (const k of ['ops', 'lead', 'post', 'units']) for (const p of W0[k].split('|')) for (const x of p.slice(0, p.lastIndexOf('=')).split(',')) if (!x.includes(' ')) list.add(x);
  for (const x of list) {
    const up = x.toUpperCase(), head = x[0].toUpperCase() + x.slice(1), mixes = new Set([up, head]), n = x.length, one = (m) => Array.from(x).map((c, i) => (m >> i & 1 ? c.toUpperCase() : c)).join('');
    if (n <= 7) for (let m = 1; m < 1 << n; m++) mixes.add(one(m)); else for (let i = 0; i < n; i++) { mixes.add(x.slice(0, i) + x[i].toUpperCase() + x.slice(i + 1)); mixes.add(up.slice(0, i) + x[i] + up.slice(i + 1)); }
    mixes.delete(x);
    for (const y of mixes) {
      const word = n > 2 && (y === up || y === head) && (known(x) || !known(y)); if (word) continue;
      for (const t of ['5 ' + y, y, y + ' + 1', '5 m ' + y + ' cm', '3 ' + y + ' 2 m', '10 ' + y + ' 2', 'km/' + y, y + ' 9']) { cases++; const a = sent(t, W0), e = sent(t); if (a !== 'refused' && e !== a) bad.push(lang + '  ' + t + '  ' + a + '  now ' + e); }
    }
  }
  for (const t of T) { const a = sent(t, W0), e = sent(t); if (a !== 'refused') read++; if (a !== 'refused' && a !== e && !MEANT.some(([r]) => r.test(t))) bad.push(lang + '  ' + t + '  ' + a + '  now ' + e); }
}
for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
console.log(JSON.stringify({ texts: T.length, read, cases, wrong: bad.length })); process.exit(bad.length ? 1 : 0);
