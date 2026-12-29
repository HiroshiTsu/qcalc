// What the 7th round into 2.3.2 had changed of 2.3.1's right answers (MG-1 to MG-3, QCalc実装8, 12-28), read by the page's own code
//   MG1  a number, "point" and digits: 3 point 14 was refused, 3 point 05 too (2.3.0 read it)
//   MG2  no reading of a text in any of the 10 languages puts two numbers side by side that were not typed so: 3 백 was "3 100", worked out as 3100
//   MG3  2 x 3 is 2 × 3 of two amounts, but x is x in a function (normalizeExpr.ofX: graphs, the table, a definition) and where the notes have an x
// Run: node tests/reading/merge7.cjs
const path = require('path'), fs = require('fs'), ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..', '..')), A = path.join(ROOT, 'app', 'assets');
const { pageVm } = require('../lib/page-vm.cjs');
const LOC = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const NUMBERS = { en: 'hundred,a hundred,twenty,two,half a million,a dozen,two dozen,half', ja: '百,十,百五十,二百,半ダース,千,万,百万', ko: '백,십,이백,이천,백오십만,반,천,만', 'zh-TW': '百,十,一百,二十,半打,千,萬', de: 'hundert,zwanzig,zwei,ein halb,tausend,ein Dutzend', es: 'cien,veinte,dos,medio,mil,una docena', fr: 'cent,vingt,deux,demi,mille,une douzaine', it: 'cento,venti,due,mezzo,mille,una dozzina', 'pt-BR': 'cem,vinte,dois,meio,mil,uma dúzia', id: 'seratus,dua puluh,dua,setengah,seribu,selusin' };
const wrong = { MG1: [], MG2: [], MG3: [] }; let asked = 0;
for (const lang of Object.keys(LOC)) {
  const P = pageVm(A, LOC[lang], 'dot', lang, [], 'window.qa = { normalizeExpr, formatProblem, core: QalcCore };'), wf = path.join(A, 'words-' + lang + '.js');
  if (fs.existsSync(wf)) { const w = {}; new Function('window', fs.readFileSync(wf, 'utf8'))(w); P.core.localwords.useWords(w.QCALC_WORDS[lang]); }
  const read = (t, f) => { asked++; return P.formatProblem(t) ? 'STOP' : (f || P.normalizeExpr)(t).replace(/\s*([×*+])\s*/g, '$1'); };
  for (const [t, e] of [['3 point 14', '3.14'], ['12 point 25', '12.25'], ['3 point 05', '3.05'], ['3 point 5', '3.5'], ['three point one four', '3.14'], ['3 point fourteen', '3.14'], ['5 plus 3 point 14', '5+3.14'], ['3 point 14 times 2', '3.14×2']]) if (read(t) !== e) wrong.MG1.push(lang + '\t' + t + '\t' + read(t));
  for (const n of ['3', '16', '2.5', '1/2', '2½']) for (const w of NUMBERS[lang].split(',')) for (const t of [n + ' ' + w, n + ' ' + w + ' + 1', n + w]) { const e = read(t); if (e !== 'STOP' && e !== t.replace(/\s*\+\s*/g, '+') && /[\d.½] \d/.test(e)) wrong.MG2.push(lang + '\t' + t + '\t' + e); }
  for (const [t, a, x] of [['2 x 3', '2×3', '2×x×3'], ['3 x 5 ft', '3×5 ft', '3×x×5 ft'], ['x^2', 'x^2', 'x^2'], ['2 x (x+1)', '2 x (x+1)', '2×x×(x+1)']]) if (read(t) !== a || read(t, P.normalizeExpr.ofX) !== x || read(t, (s) => P.normalizeExpr.typed(s, false, ['x'])) !== t.replace(/\s*([×*+])\s*/g, '$1')) wrong.MG3.push(lang + '\t' + t + '\t' + read(t) + '\t' + read(t, P.normalizeExpr.ofX));
}
let bad = 0;
for (const id of Object.keys(wrong)) { bad += wrong[id].length; console.log((wrong[id].length ? 'FAIL ' : 'PASS ') + id + '  wrong: ' + wrong[id].length); wrong[id].slice(0, 15).forEach((x) => console.log('    ' + x)); }
console.log(asked + ' texts');
process.exit(bad || asked < 1000 ? 1 : 0);
