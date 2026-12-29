// One answer for a word (D-189, core/src/meaning.ts): every word of the lists, in every place, with every state, is what meaningOf says it is, or stops. No list of examples: all the pairs.
//   words    the names of the engine (units.ts), of six other programs (names-elsewhere.txt), the spellings, the common words of ten languages (words-lang.txt), all of two letters
//   places   after a number, alone, in brackets, before a power, in a list, in a function, on the right of :=, after where, in a textbook's \mathrm{…}
//   states   nothing given; one letter of the word is the user's
//   node tests/reading/meaning-one.cjs [--show n]      exit code 1 when a place gives another meaning without a word
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), P = pages(ROOT).dot, { tree, meaning, units, symbols, texread } = P.core, show = Number((/--show (\d+)/.exec(process.argv.join(' ')) || [])[1] || 40);
const file = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((l) => l && l[0] !== '#');
const LETTERS = (/--letters (\w+)/.exec(process.argv.join(' ')) || [])[1] || 'amstLg', L = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', words = new Set([...L].flatMap((a) => [...L].map((b) => a + b)));
for (const w of [...units.FIXED, ...units.SHORT, ...units.MONEY, ...units.LONG].concat(file('names-elsewhere.txt').join(' ').split(/\s+/), file('spellings.tsv').map((l) => l.split('\t')[0]), file('words-lang.txt').join(' ').split(/\s+/))) if (/^\p{L}{2,}$/u.test(w)) words.add(w);
// what the tree made of the word: the names and the functions in it, or that it stopped
const kinds = (n) => { const out = []; const look = (x) => { if (x.k === 'name') out.push(x.name); if (x.k === 'call') out.push(x.name + '('); if (x.k === 'to') out.push('to ' + x.to); tree.parts(x).forEach(look); }; look(n); return out; };
const PLACES = { 'after a number': (w) => '3 ' + w, alone: (w) => w, 'in brackets': (w) => '2 (3 ' + w + ')', 'before a power': (w) => '3 ' + w + '^2', 'in a list': (w) => '[3 ' + w + ', 1]', 'in a function': (w) => 'abs(3 ' + w + ')', 'after :=': (w) => 'q9 := 3 ' + w, 'after where': (w) => 'x where x = 3 ' + w };
// (left to the gate of words, tree.ts: two letters with a power behind them, d·z² or dz²; nox² with x)
const LEFT = /^(?:to|TO|nox|toz|dz|try|ppq)$/;
// (MN-1, decided 12-28: 5 gm is 5 g, 5 gm^2 is 5 g·m², as in 2.3.0. Nobody writes a gram to a power, and a small moment of inertia is written so; gms^2 the same)
const GRAM = /^gms?$/;
// (dz is the end of an integral, and no with an n or an o is a product: letters, D-189)
const LETTERED = /^(?:dz|no|ans|pie|sinn|tant)$/i; // (and sin n, tan t, which words.ts tells)
const wrong = [], seen = { unit: 0, value: 0, function: 0, two: 0, unknown: 0, own: 0 };
const test = (w, state) => {
  if (LETTERED.test(w) || state && [...w].every((c) => c === state)) return; // (MM with M given: M · M)
  const m = meaning.meaningOf(w); seen[m.is]++;
  for (const [place, f] of Object.entries(PLACES).filter(([p]) => !state || p !== 'alone') /* (ma alone, with a given: a formula) */.concat([['\\mathrm', null]])) {
    let n; try { n = f ? tree.parse(f(w)) : texread.readTeX('3\\mathrm{' + w + '}'); if (!f) n = tree.parse(P.core.typed.typedText(n)); } catch (e) { continue; } // (a stop)
    if (n.k === 'refused' || n.k === 'other' || n.cut || /"hole"/.test(JSON.stringify(n))) { if (!state && place === 'after a number' && (m.is === 'unit' || m.is === 'value')) wrong.push([w, state, place, m.is + ' ' + m.name, 'stops: ' + n.why + ' ' + (n.text || '')]); continue; }
    const k = kinds(n).filter((x) => !['x', 'abs(', 'q9'].includes(x) || x === w), ok = m.is === 'unit' || m.is === 'value' ? k.includes(m.name) || (w === 'Rs' && k.includes('INR')) /* (rupees: the engine has no Rs) */ : m.is === 'function' ? k.some((x) => x === m.name + '(') : m.is === 'unknown' ? meaning.isAlgebra(w) || /^(?:[xyzei]|pi)+$/.test(w) /* (letters of a formula) */ || (place === 'before a power' && /^[A-Za-z]e$/.test(w)) /* (Ae²) */ || (k.includes(w) && place === 'alone') : m.is === 'own' ? k.includes(w) : false;
    if (!ok && !(place === 'alone' && /^[yz].$/.test(w)) /* (yr alone is y · r, D-189) */ && !(place === 'before a power' && (LEFT.test(w) || GRAM.test(w) || (w.length === 2 && (state || /[xyz]/i.test(w)))))) wrong.push([w, state, place, m.is + (m.name ? ' ' + m.name : ''), k.join(' · ')]);
  }
};
for (const w of words) test(w, '');
// (one letter of it is the user's: a word that is one stays what it is; what is not known may be a product with it)
const plain = new Map([...words].map((w) => [w, JSON.stringify(meaning.meaningOf(w))]));
for (const c of LETTERS) { symbols.useDefined(() => [c]); for (const w of words) if (w.includes(c)) { if (JSON.stringify(meaning.meaningOf(w)) !== plain.get(w)) wrong.push([w, c, 'meaningOf', plain.get(w), 'with ' + c]); else if (!/unknown/.test(plain.get(w))) test(w, c); } }
symbols.useDefined(null);
console.log(words.size + ' words × ' + (Object.keys(PLACES).length + 1) + ' places: ' + JSON.stringify(seen) + ', ' + wrong.length + ' that differ');
const by = new Map(); for (const x of wrong) { const key = x[3].split(' ')[0] + ' | ' + x[2] + ' | ' + (x[4].startsWith('stops') ? 'stops' : 'read'); by.set(key, (by.get(key) || []).concat([x])); }
for (const [key, l] of [...by].sort((a, b) => b[1].length - a[1].length)) console.log(l.length + '\t' + key + '\t' + l.slice(0, show).map((x) => x[0] + ' [' + x[3].split(' ').slice(1).join(' ') + '→' + x[4] + ']').join(', '));
console.log(JSON.stringify({ looked: words.size, wrong: wrong.length })); // num-ok: a count, for tests/ci/counted.mjs
process.exit(wrong.length ? 1 : 0);
