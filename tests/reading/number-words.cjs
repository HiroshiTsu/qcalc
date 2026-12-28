// (DW-2) A number as it is written, with the words of each language beside it. racine carrée de 1 500, 1 500の平方根: the words took "1" or "500" of it, √(1) × 500 = 500, without a word (2.3.0 did not know
// the words). Every word of every table and the plain signs, in the forms they are typed in:
//   1 500, 1 500,5, 12 000 000 (a space or a no-break space between the groups): the same expression as with 1500, 1500,5, 12000000
//   1,500,000 where the sign is the comma, 1.500.000 where it is the point: refused with a word as they are alone (√1.5 × .000 was 0)
//   2 1/4: refused, as it is alone, which says 2 + 1/4 (raíz cuadrada de 2 1/4 was √(2) × 1/4 = 0.35, DW-4)
//   node tests/reading/number-words.cjs [ROOT]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pageVm } = require('../lib/page-vm.cjs'), ROOT = path.resolve(process.argv.slice(2).filter((x) => x[0] !== '-')[0] || path.join(__dirname, '../..')), A = path.join(ROOT, 'app/assets');
const LOC = { es: 'es-ES', 'pt-BR': 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', id: 'id-ID', en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const FORMS = ['W N', 'N W', 'NW', 'N W × 2', '15% W N', '2 + W N', 'N W 3', 'WN', '7WN + 3'], bad = [], sum = { languages: 0, groups: 0, mixed: 0, refused: 0 };
const WORDS = ['times', 'plus', 'euros', '足す', 'かける', '円', 'の平方根', 'の半分', '%'];
for (const lang of Object.keys(LOC)) {
  const w = {}, f = path.join(A, 'words-' + lang + '.js'); if (fs.existsSync(f)) new Function('window', fs.readFileSync(f, 'utf8'))(w);
  const L = w.QCALC_WORDS && w.QCALC_WORDS[lang], words = new Set(WORDS);
  if (L && L.units) for (const k of ['ops', 'lead', 'post', 'units']) for (const p of L[k].split('|')) for (const x of p.slice(0, p.lastIndexOf('=')).split(',')) if (x) words.add(x);
  if (words.size < 10 && lang !== 'en') { bad.push(lang + ': no words'); continue; }
  sum.languages++;
  for (const nf of ['auto', 'comma', 'space']) {
    const P = pageVm(A, LOC[lang], nf, lang, [], 'window.qa = { normalizeExpr, formatProblem, core: QalcCore };');
    if (L && L.units && P.core.localwords) P.core.localwords.useWords(L);
    const comma = !P.formatProblem('1,5 + 1') && P.normalizeExpr('1,5 + 1').includes('1.5'), dec = comma ? ',5' : '.5';
    // (the reading: refused, by the page or by the tree, or the expression; the groups of a number that stands without words joined, as the tree joins them)
    const read = (t) => { if (P.formatProblem(t)) return 'refused'; let e; try { e = P.normalizeExpr(t); } catch (x) { return 'refused'; } return P.core.tree.parse(e).k === 'refused' ? 'refused' : e.replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1'); };
    for (const x of words) for (const F of FORMS) {
      if ((F === 'NW' && /^\d/.test(x)) || (/WN/.test(F) && !/[^\x00-\u02ff]$/.test(x))) continue; // (ルート1 500, 7割る1 500: the words that stand right before a number; 坪1 500.5, a unit before its number, may be refused)
      const of = (n) => F.replace('W', () => x).replace('N', () => n);
      for (const [n, plain] of [['1 500', '1500'], ['1\u00a0500', '1500'], ['1 500' + dec, '1500' + dec], ['12 000 000', '12000000']]) {
        const got = read(of(n)), want = read(of(plain)); sum.groups++;
        if (got !== want && !(got === 'refused' && /WN/.test(F))) bad.push(lang + ' ' + nf + '  ' + of(n) + '  ' + got + '   with ' + plain + ': ' + want);
      }
      for (const n of ['2 1/4', '10 3 / 4', '1 500 1/2']) { const t = of(n), got = read(t); sum.mixed++; if (got !== 'refused') bad.push(lang + ' ' + nf + '  ' + t + '  ' + got); }
      for (const n of comma ? ['1,500,000', '1,5,3'] : ['1.500.000', '1.5.3']) { const got = read(of(n)); sum.refused++; if (got !== 'refused') bad.push(lang + ' ' + nf + '  ' + of(n) + '  ' + got); }
    }
  }
}
for (const b of bad.slice(0, 40)) console.log('WRONG  ' + b);
console.log(JSON.stringify(Object.assign(sum, { wrong: bad.length }))); process.exit(bad.length || sum.languages !== 10 ? 1 : 0);
