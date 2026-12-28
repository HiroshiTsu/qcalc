// LO-1 (2.3.2): a function with nothing after it, typed after a value. = left it out: 9 square root was 9, 100 log was 100, 30sin( (the keys 3 0 sin) was 30, with a small note.
// It is no sign that is still to come (5 +, 2 × (, D-144, which stay as they are): = says so, and for a function of one value what to type instead. Read by the page's own code, 10 languages.
//   LO1  every name of a function of the engine, every root sign, with and without the bracket of its key, after every kind of value: = says something
//   LO2  what is offered is read, is that function, and holds the value that was typed
//   LO3  what stays: the signs (D-144), the operators that are words, what is whole
// Run: node tests/reading/after-name.cjs [the root of another tree]
const path = require('path'), fs = require('fs'), ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), A = path.join(ROOT, 'app', 'assets');
const { pageVm } = require('../lib/page-vm.cjs');
const LOC = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const V = ['9', '2½', '½', '0.5', '-4', '5!', '#1', 'ans', 'π', 'x', '(2+3)', 'sqrt(9)', '3^2', '50%', '5 km', '2+3', '2×3', '2π', '1/4', '[1 2]'];
const NAMES = [...new Set((fs.readFileSync(path.join(ROOT, 'core/src/functions.ts'), 'utf8').split('\n').slice(40, 64).join(' ').match(/[A-Za-z_][A-Za-z_0-9]+/g) || []))].concat(['sin', 'cos', 'tan', 'asin', 'sinh', 'ln', 'log', 'log2', 'sqrt', 'cbrt', 'square root', 'cube root', '√', '∛', '∜']);
const silent = [], wrong = [], stay = []; let asked = 0, offered = 0;
for (const lang of Object.keys(LOC)) {
  const P = pageVm(A, LOC[lang], 'dot', lang, [], 'window.qa = { asRead, formatProblem, core: QalcCore };'), T = P.core.tree, left = P.asRead.left || (() => ''), names = NAMES.filter((f) => /^(?:call|root)$/.test(T.parse(f + '(1)').k) && T.parse('9 ' + f).k !== 'prod' && !P.core.functions.INFIX_NAMES.includes(f));
  for (const f of names) for (const v of V) for (const b of ['', '(']) {
    const t = v + ' ' + f + b, n = T.parse(P.asRead(t)); if (n.k !== 'refused' && !n.cut) continue; // (whole: x min is a unit, ans rem)
    asked++; const said = P.formatProblem(t) || left(t); if (!said) { silent.push(lang + '\t' + t); continue; }
    const i = said.indexOf(f + '('), way = i < 0 || said.indexOf(f + b) === i && b ? '' : said.slice(i).replace(/(?: ein| と入れてください|\(으\)로 .*)$/, ''); if (!way) continue;
    offered++; const w = T.parse(way), want = v.replace(/^\((.*)\)$/, '$1').replace(/-/g, '−').replace(/\s/g, ''); if (!/^(?:call|root)$/.test(w.k) || w.cut || way.replace(/\s/g, '').replace(/-/g, '−') !== (f + '(' + want + ')').replace(/\s/g, '')) wrong.push(lang + '\t' + t + '\t' + way);
  }
  for (const t of ['5 +', '5 ×', '5 −', '2 × (', '5 mod', 'sin', 'sin(', 'sin(30', 'sin 30', '5 pi', '5 min', '5 rand()', '100 to', 'sqrt 9', 'max(5, ']) if (left(t)) stay.push(lang + '\t' + t + '\t' + left(t));
}
const tell = (id, l, text) => { console.log((l.length ? 'FAIL ' : 'PASS ') + id + '  ' + text + l.length); l.slice(0, 20).forEach((x) => console.log('    ' + x)); };
tell('LO1', silent, NAMES.length + ' names, ' + asked + ' texts, not a word said: '); tell('LO2', wrong, offered + ' offered, not the function of the value: '); tell('LO3', stay, 'stopped that are to stay: ');
if (asked < 50000 || (!process.argv[2] && offered < 1500)) { console.log('FAIL LO0  too few (' + asked + ', ' + offered + ')'); process.exit(1); }
process.exit(silent.length || wrong.length || stay.length ? 1 : 0);
