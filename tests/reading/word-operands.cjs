// (DW-3) What a word takes, as an operand of each kind: Quadratwurzel aus 2½ was √(2)½, sinus de 5±1 sin(5)±1, 10^-3의 제곱근 10^-√(3), 3/4 Milliarden 3 ÷ 4000000000, without a word (2.3.0 did not know the words).
// Every word of every table that stands before a value or after it, with each value:
//   it is of the whole value (√(2½)), or of the part up to the next + − × / (√2+7 is √2 + 7, 2+7の平方根 2 + √7, as in signs), or it is refused; a value is never cut in two anywhere else
//   and a large number: a fraction of it (3/4 Milliarden, 3/4 millón) is 3/4 × 10^n, by a word for ÷ it divides as a whole (10 divisé par 2 millions)
//   3/4 typed without spaces is one value: raíz cuadrada de 3/4, 3/4 al cuadrado, 1/4の半分 (it was 1 ÷ (4 ÷ 2))
//   node tests/reading/word-operands.cjs [ROOT]
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pageVm } = require('../lib/page-vm.cjs'), ROOT = path.resolve(process.argv.slice(2).filter((x) => x[0] !== '-')[0] || path.join(__dirname, '../..')), A = path.join(ROOT, 'app/assets');
const LOC = { es: 'es-ES', 'pt-BR': 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', id: 'id-ID', ja: 'ja-JP', ko: 'ko-KR', 'zh-TW': 'zh-TW' }, bad = [], sum = { languages: 0, operands: 0, read: 0, large: 0 };
const X = ['1/4', '3/4', '1D5/2', '3/2D5', '10/4', '½', '2½', '1500', '-5', '2²', '2^2', '10^-3', '2^3^2', '5!', '30°', '50%', '1:30', '(1+3)', '√16', 'π', '2π', 'x', '1E3', '#1', 'ans', '2+7', '9-4', '2×8', '16/4', '5±1', '100±5%', '|-4|', 'sin(30)', '2 m²', '4 kg', '3 + 4i', '1 500'];
const LARGE = { es: [['millones', '10^6'], ['billones', '10^12']], 'pt-BR': [['milhões', '10^6'], ['bilhões', '10^9']], fr: [['millions', '10^6'], ['milliards', '10^9']], it: [['milioni', '10^6'], ['miliardi', '10^9']], de: [['Millionen', '10^6'], ['Milliarden', '10^9'], ['Billionen', '10^12']], id: [['juta', '10^6'], ['miliar', '10^9']] };
const BY = { es: 'entre', 'pt-BR': 'dividido por', fr: 'divisé par', it: 'diviso', de: 'geteilt durch', id: 'dibagi' };
for (const lang of Object.keys(LOC)) {
  const w = {}; new Function('window', fs.readFileSync(path.join(A, 'words-' + lang + '.js'), 'utf8'))(w);
  const L = w.QCALC_WORDS[lang], P = pageVm(A, LOC[lang], 'auto', lang, [], 'window.qa = { normalizeExpr, formatProblem, core: QalcCore };'), C = P.core; C.localwords.useWords(L); sum.languages++;
  const quarter = (e) => String(e || '').replace(/^0\.25 × /, '(1/4)× '); // (un cuarto de: 0.25 ×, phrases.ts)
  const read = (t) => { if (P.formatProblem(t)) return ''; try { return P.normalizeExpr(t); } catch (e) { return ''; } };
  // (the tree without its places and its brackets, which say nothing more once it is a tree)
  const bare = (n) => (n && n.k === 'group' ? bare(n.x) : Array.isArray(n) ? n.map(bare) : n && typeof n === 'object' ? Object.fromEntries(Object.entries(n).filter(([k]) => !/^(?:a|b|side|bare)$/.test(k)).map(([k, v]) => [k, v === '×' ? '' : bare(v)])) : n);
  const tree = (e) => { const q = C.tree.parse(e); return q.k === 'refused' ? '' : JSON.stringify(bare(q)); };
  for (const kind of ['lead', 'post']) for (const p of L[kind].split('|')) for (const word of p.slice(0, p.lastIndexOf('=')).split(',')) {
    const put = (x) => (kind === 'lead' ? word + ' ' + x : x + (/^[\x00-\x7f]/.test(word) ? ' ' : '') + word), F = read(put('7')).replace(/×\(1\/2\)$/, '/2'), f = (x) => F.replace(/\(7\)|7/, () => '(' + x + ')');
    if (!F.includes('7')) continue;
    for (const x0 of X) { const x = x0.replace('D', /^(?:ja|ko|zh-TW)$/.test(lang) ? '.' : ',');
      const alone = read(x), got = quarter(read(put(x))).replace(/×\(1\/2\)$/, '/2'), g = got && tree(got); sum.operands++; // (πの半分)
      if (!alone || !g || got.includes(word) || (/^%|パーセント|퍼센트/.test(word) && / m/.test(x))) continue; // (½ factorial, a word that was not read: refused by the engine)
      const cuts = [f(alone)]; // (the whole value)
      if (!/^\d[\d.,]*\/\d[\d.,]*$/.test(x)) cuts.push(F.replace(/\(7\)|7/, () => alone)); // (the sign itself beside it, 2π², -5²; not of a fraction: 3/4 al cuadrado is 9/16)
      if (kind === 'post' && alone[0] === '√') cuts.push('√' + f(alone.slice(1))); // (√16の立方根: the same value)
      if (!/^\d[\d.,]*\/\d[\d.,]*$/.test(x)) for (const m of alone.matchAll(/(?<![\^E(|] *)[+\-−×/](?!\d*[)|])/g)) { const a = alone.slice(0, m.index), b = alone.slice(m.index + 1); cuts.push(kind === 'lead' ? f(a) + m[0] + b : a + m[0] + f(b)); }
      sum.read++; if (!cuts.some((c) => tree(c) === g)) bad.push(lang + '  ' + put(x) + '  ' + got + '   not ' + cuts.join(' or '));
    }
  }
  for (const [word, n] of LARGE[lang] || []) for (const [t, want] of [['3/4 ' + word, '3/4×' + n], ['1/2 ' + word, '1/2×' + n], ['1,5/2 ' + word, '1.5/2×' + n], ['2½ ' + word, '2.5×' + n], ['3 ' + word, '3×' + n], ['10 ' + BY[lang] + ' 2 ' + word, '10/(2×' + n + ')'], ['3 ' + word + ' ' + BY[lang] + ' 4 ' + word, '3/4']]) {
    const e = read(t), v = (s) => { const r = s.replace(/½/g, '.5').replace(/ ?million/g, '*1e6').replace(/ ?billion/g, '*1e9').replace(/ ?trillion/g, '*1e12').replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**'); return /^[\d.e*/() E]+$/.test(r) ? Number(new Function('return ' + r)()) : NaN; }; // num-ok: a value of the test
    sum.large++; const a = v(e), b = v(want); if (!e || !(Math.abs(a / b - 1) < 1e-9)) bad.push(lang + '  ' + t + '  ' + (e || 'refused') + ' = ' + a + '   not ' + want);
  }
}
for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
console.log(JSON.stringify(Object.assign(sum, { wrong: bad.length }))); process.exit(bad.length || sum.languages !== 9 ? 1 : 0);
