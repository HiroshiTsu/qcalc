// (DW-1) A point between digits where the decimal sign is a comma, with the words of each language: 1.500 Euro × 2, 19% von 1.500, 1.500足す2. With the words of 2.3.1 it was read as 1.5, without a word
// (2.3.0 stopped: "type 1500"). Every word of every table and the sayings of numbers, in the forms they are typed in, with 1.500, 12.000 and 1.5, in the formats 1.234,5 and 1 234,5: none is given as
// another expression, and what is said is the decimal sign. The same texts with 1500, 1,5 and (in 1.234,5) 1.500.000 and 1.234,5 are read as before: as they are with no point.
// (DW-2) And 10 000 and 1 234,5, the groups of the format 1 234,5 (read in every format), with every word: what 10000 and 1234,5 are. racine carrée de 10 000 was √(10) × 000 = 0, without a word.
//   node tests/reading/dot-words.cjs [ROOT] [--said]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pageVm } = require('../lib/page-vm.cjs'), args = process.argv.slice(2).filter((x) => x[0] !== '-'), ROOT = path.resolve(args[0] || path.join(__dirname, '../..')), A = path.join(ROOT, 'app/assets');
const LOC = { es: 'es-ES', 'pt-BR': 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', id: 'id-ID', en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const FORMS = ['N W', 'N W × 2', 'W N', '15% W N', '2 W N', 'N W 3', 'N m W km', 'NW'], SAID = {
  en: ['N plus 2', 'N times 2', '15% off N', 'half of N', 'N meters to km', 'N dollars and 5 cents', 'the square root of N', '20 percent of N', 'N point 5', 'two times N'],
  ja: ['N足す2', 'Nかける2', 'N円の3割引', 'Nメートルをキロメートルに', 'N万円', 'N円', 'Nの2乗', 'Nの平方根', '100とNの和', '半分のN', 'N引く1', 'N分の1'] };
const bad = [], sum = { languages: 0, dotted: 0, read: 0 };
for (const lang of Object.keys(LOC)) {
  const w = {}, f = path.join(A, 'words-' + lang + '.js'); if (fs.existsSync(f)) new Function('window', fs.readFileSync(f, 'utf8'))(w);
  const L = w.QCALC_WORDS && w.QCALC_WORDS[lang], words = new Set();
  if (L && L.units) for (const k of ['ops', 'lead', 'post', 'units']) for (const p of L[k].split('|')) for (const x of p.slice(0, p.lastIndexOf('=')).split(',')) if (x) words.add(x);
  const texts = [...(SAID[lang] || [])]; for (const x of words) for (const t of FORMS) if (!(t === 'NW' && /^\d/.test(x))) texts.push(t.replace('W', () => x)); // (2乗 stands apart: 1.5002乗 is another number)
  if (texts.length < 10) { bad.push(lang + ': no words'); continue; }
  sum.languages++;
  for (const nf of ['comma', 'space']) {
    const P = pageVm(A, LOC[lang], nf, lang, [], 'window.qa = { normalizeExpr, formatProblem, givenExpr, engineForm, core: QalcCore };');
    if (L && L.units && P.core.localwords) P.core.localwords.useWords(L);
    const said = P.formatProblem('1.500 × 2').replace('1500', '#'), five = P.formatProblem('1.5 × 2').replace('1,5', '#');
    if (!said.includes('#') || !five.includes('#')) { bad.push(lang + ' ' + nf + ': the decimal sign is not said'); continue; }
    const sent = (x) => { if (P.formatProblem(x)) return 'refused'; const g = P.engineForm(P.normalizeExpr(x)); return g.error ? 'refused' : g.expr; };
    for (const t of texts) {
      for (const [n, as] of [['10 000', '10000'], ['1 234,5', '1234,5'], ['12 345 678', '12345678']]) {
        if (/N\d|\d ?N|N ?\d/.test(t.replace(/15% /, '')) && !/× 2$/.test(t)) continue; // (N 3: three numbers beside each other)
        const x = t.replace('N', () => n), y = t.replace('N', () => as), a = sent(x), b = sent(y); sum.grouped = (sum.grouped || 0) + 1; // (2 per 10000 is asked about in Indonesian; with its groups it is the per of the tree)
        if (a !== b && !(b === 'refused' && lang === 'id' && / per /.test(x))) bad.push(lang + ' ' + nf + '  ' + x + '  ' + a + ', not ' + b);
      }
      for (const [n, as, want] of [['1.500', '1500', said], ['12.000', '12000', said], ['1.5', '1,5', five]]) {
        const x = t.replace('N', () => n), g = P.givenExpr(x), p = P.formatProblem(x); sum.dotted++;
        if (g || p.replace(as, '#') !== want) bad.push(lang + ' ' + nf + '  ' + x + '  ' + (g ? 'read as ' + g : p.slice(0, 70)));
      }
      for (const [n, as] of [['1500', '1500'], ['1,5', '1.5']].concat(nf === 'comma' ? [['1.500.000', '1500000'], ['1.234,5', '1234.5']] : [])) {
        if (/N万/.test(t) || (n.length > 4 && /\p{L}N/u.test(t))) continue; // (15000; 半分の1.500.000 was not read before)
        const x = t.replace('N', () => n), g = P.givenExpr(x), p = P.formatProblem(x); sum.read++;
        if (p.replace(as.replace('.', ','), '#') === said || (g && n !== as && !g.replace(/\s/g, '').includes(as) && P.givenExpr(t.replace('N', () => '1500')).includes('1500'))) bad.push(lang + ' ' + nf + '  ' + x + '  is no more read: ' + (g || p.slice(0, 70)));
      }
    }
  }
}
for (const b of bad.slice(0, 40)) console.log('WRONG  ' + b);
console.log(JSON.stringify(Object.assign(sum, { wrong: bad.length }))); process.exit(bad.length || sum.languages !== 10 ? 1 : 0);
