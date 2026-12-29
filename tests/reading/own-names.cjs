// A function or variable of the user whose name is a word that a voice or a language uses (サイン, 正負, 等於, equals) is the user's, alone, in brackets and beside other words (2.3.1, ON-1:
// サイン(サイン(2)) was サイン(sin(2)), 2正負(3) was 2 ± 3, 4 equals + 1 was 4 = 1). own-since.cjs asks the same of every word, against the version before; this one needs no other version.
//   node tests/reading/own-names.cjs      Exit code 1 when a text is read otherwise than it is written here.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const APP = path.join(__dirname, '../../app/assets');
const HOOK = (words) => words + ';QalcCore.localwords.useWords((window.QCALC_WORDS || {})[LANG]);' +
  'window.qa = { own: (n, f) => { definedVars.clear(); definedVars.funcs.clear(); definedVars.values.clear(); if (n && f) definedVars.funcs.add(n); else if (n) { definedVars.add(n); definedVars.values.set(n, "7"); } },' +
  ' ask: (t) => { const stop = formatProblem(t); if (stop) return "REFUSED"; const f = engineForm(normalizeExpr(t)); return f.error ? "REFUSED" : f.expr; } };';
// [language, 'f' a function or 'v' a variable, its name ('' = none), text, what the engine is sent]
const ROWS = [
  ['ja', 'f', 'サイン', 'サイン(3)', 'サイン(3)'], ['ja', 'f', 'サイン', '2サイン(3)', '2*サイン(3)'], ['ja', 'f', 'サイン', 'サイン(サイン(2))', 'サイン(サイン(2))'], ['ja', 'f', 'コサイン', 'コサイン(コサイン(2))', 'コサイン(コサイン(2))'], ['ja', 'f', 'タンジェント', 'タンジェント(タンジェント(2))', 'タンジェント(タンジェント(2))'],
  ['ja', 'f', 'ルート', 'ルート(ルート(2))', 'ルート(ルート(2))'], ['ja', 'f', 'ルート', 'ルート(9)足す3', 'ルート(9)+3'], ['ja', 'f', 'サイン', 'サイン(コサイン(2))', 'サイン(cos(2))'], ['ja', 'f', 'サイン', 'コサイン(サイン(2))', 'cos(サイン(2))'], ['ja', 'f', 'サイン', '10引くサイン(3)', '10-サイン(3)'], ['ja', 'f', 'サイン', 'サイン(30)の2乗', 'サイン(30)^2'],
  ['ja', 'f', '税込', '税込(1000)足す500', '税込(1000)+500'], ['ja', 'f', '税込', '2割る税込(3)', '2/税込(3)'], ['ja', 'v', 'イコール', '4 イコール + 1', '(4*イコール)+1'],
  ['zh-TW', 'f', '正負', '2正負(3)', '2*正負(3)'], ['zh-TW', 'f', '加減', '2加減(3)', '2*加減(3)'], ['zh-TW', 'v', '正負', '2 正負 3', '2*正負*3'], ['zh-TW', 'f', '等於', '2等於(3)', '2*等於(3)'], ['zh-TW', 'f', '等於', '2+等於(3)', '2+等於(3)'], ['zh-TW', 'v', '等於', '4 等於 + 1', '(4*等於)+1'], ['zh-TW', 'f', '正弦', '3加正弦(2)', '3+正弦(2)'],
  ['ko', 'f', '사인', '사인(3) 더하기 4', '사인(3)+4'], ['ko', 'v', '사인', '코사인(2) 더하기 1', 'cos(2)+1'], ['en', 'v', 'equals', '4 equals + 1', '(4*equals)+1'], ['en', 'f', 'equals', '2 equals (3)', '2*equals(3)'],
  // (AN-1, AN-2, 2.3.2: a word between two amounts. 3 m a s with a := 2 was 3 minutes in seconds; 1/2 an hour half of an hour whatever a is)
  ['en', 'v', 'a', '3 m a s', '3*m*a__v*s'], ['en', 'v', 'a', '5 m a cm', '5*m*a__v*cm'], ['en', 'v', 'a', '3 h a min', '3*h*a__v*min'], ['en', 'v', 'a', '(2+3) a s', '(2+3)*a__v*s'], ['en', 'v', 'a', '5 day a day', '5*day*a__v*day'], ['en', 'v', 'a', '5 feet a miles', '5*feet*a__v*miles'], ['en', 'v', 'a', '1/2 an hour', '(1/2)*hour'], ['en', 'v', 'a', '(1/2) an hour', '(1/2)*hour'], ['en', 'v', 'a', '½ an hour', '((1/2))*hour'], ['en', 'v', 'a', '5 kg a day', '5*kg*a__v*day'],
  ['es', 'v', 'a', '5 m a cm', '5*m*a__v*cm'], ['es', 'v', 'a', 'a raiz de 16', 'a__v*sqrt(16)'], ['en', 'v', 'in', '5 ft in cm', '5*ft*in__v*cm'], ['en', 'v', 'in', '20 C in F', '20*C*in__v*F'], ['en', 'v', 'each', '5 kg each day', '5*kg*each*day'], ['en', 'v', 'ten', '3 h ten min', '3*h*ten*min'],
  ['en', 'v', 'square', '5 square cm', '5*square*cm'], ['en', 'v', 'factorial', '1/2 factorial s', '(1/2)*factorial*s'], ['de', 'v', 'kilowatt', '1/2 kilowatt hour', '(1/2)*kilowatt__v*hour'], ['fr', 'v', 'en', '5 m en cm', '5*m*en*cm'],
  // (another name: the word)
  ['en', 'v', 'b', '3 m a s', '(3*min) to s'], ['en', 'v', 'i', '5 ft in cm', '(5*ft) to cm'], ['es', 'v', 'b', '5 m a cm', '(5*m) to cm'], ['en', 'v', 'a', '5 m in cm', '(5*m) to cm'], ['en', 'v', 'b', '1/2 an hour', '(1/2)*hour'], ['en', 'v', 'b', '3 h ten min', '(3*h)+(10*min)'],
  // (without a name of the user: the words)
  ['ja', 'f', '', 'サイン(サイン(2))', 'sin(sin(2))'], ['ja', 'f', '', 'ルート(ルート(2))', 'sqrt(sqrt(2))'], ['ja', 'f', '', 'コサイン(コサイン(2))', 'cos(cos(2))'], ['zh-TW', 'f', '', '5正負3', '5±3'], ['zh-TW', 'f', '', '2加減(3)', '2±(3)'], ['zh-TW', 'f', '', '4 等於 1', '4 = 1'], ['en', 'v', '', '4 equals 1', '4 = 1']
];
const pages = new Map(), page = (lang) => { const f = path.join(APP, 'words-' + lang + '.js'); if (!pages.has(lang)) pages.set(lang, pageVm(APP, 'en-US', 'dot', lang, [], HOOK(fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''), {})); return pages.get(lang); };
let wrong = 0;
for (const [lang, kind, name, t, e] of ROWS) {
  const p = page(lang); p.own(name, kind === 'f'); const got = p.ask(t);
  if (got !== e) { wrong++; console.log('WRONG ' + lang + ' ' + (name || '(none)') + '  ' + t + '   ' + e + '   got ' + got); }
}
console.log(JSON.stringify({ rows: ROWS.length, wrong })); process.exit(wrong ? 1 : 0);
