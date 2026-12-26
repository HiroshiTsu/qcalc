// The words of the languages (2.3.1, D-195; app/assets/words-*.js) leave alone what was typed until now: of every accepted expression and all that people type (accepted.tsv), with the
// words of each language, none is read otherwise than it was: what the tree read before has the same expression for the engine.
//   node tests/reading/words-lang.cjs [lang]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pages } = require('./tree-doors.cjs'), ROOT = path.join(__dirname, '../..'), P = pages(ROOT).dot.core, only = process.argv[2];
const T = [...new Set(fs.readFileSync(path.join(__dirname, 'accepted.tsv'), 'utf8').split('\n').filter(Boolean).map((l) => l.split('\t')[0].replace(/^(?:COMMA|TEX) /, '')))], bad = [];
let read = 0;
const sent = (t) => { const n = P.tree.parse(t); return n.k === 'refused' || n.k === 'other' ? n.k : String(P.write.forEngine(n)); };
for (const f of fs.readdirSync(path.join(ROOT, 'app/assets')).filter((x) => /^words-.*\.js$/.test(x))) {
  const lang = f.slice(6, -3), w = {}; if (only && only !== lang) continue;
  new Function('window', fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'))(w); P.localwords.useWords(w.QCALC_WORDS[lang]);
  for (const t of T) { const e = P.localwords.localExpr(t); if (!e) continue; read++; const was = sent(t); if (was !== 'refused' && was !== 'other' && was !== sent(e)) bad.push(lang + '  ' + t + '  ' + was + '  now ' + e); }
}
for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
console.log(JSON.stringify({ texts: T.length, read, wrong: bad.length })); process.exit(bad.length ? 1 : 0);
