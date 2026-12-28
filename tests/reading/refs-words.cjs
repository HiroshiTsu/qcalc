// (2.3.2, RF-1, RF-2) The answer before (ans) and a line of the history (#1) stand in a sentence of words where a number does: every word of the ten languages before and after it, against the same sentence with 7.
// square root of ans, #1 squared, ansの平方根 were stopped in English and Japanese though raíz de ans was read; ans in km was ans × an inch × km, without a word.
// The reading is compared, not the answer: what #1 stands for is put in by the page afterwards (tests/reading/names-put.cjs).      node tests/reading/refs-words.cjs [ROOT] [--all]
'use strict';
const fs = require('node:fs'), path = require('node:path'), R = path.resolve(process.argv.slice(2).find((x) => x[0] !== '-') || path.join(__dirname, '../..')), { pages } = require(path.join(R, 'tests/reading/tree-doors.cjs')), P = pages(R).dot;
const W = { en: { ops: 'plus=+|minus=−|times=×|divided by,over=÷|multiplied by=×', lead: 'square root of,the square root of=√(|cube root of=cbrt(|half of=(1/2)×|sine of=sin(|10% of,20% off,twenty percent of,two thirds of=of|what is=what', post: 'squared=^2|cubed=^3|percent=%|to the power of 3=^3' } };
for (const l of ['es', 'pt-BR', 'fr', 'de', 'it', 'id', 'ja', 'ko', 'zh-TW']) { const g = {}; new Function('window', fs.readFileSync(path.join(R, 'app/assets/words-' + l + '.js'), 'utf8'))(g); W[l] = g.QCALC_WORDS[l]; }
const T = (s) => (s || '').split('|').flatMap((p) => { const i = p.lastIndexOf('='); return p.slice(0, i).split(',').map((x) => [x.trim(), p.slice(i + 1)]); });
const read = (l, t) => { P.core.localwords.useWords(l === 'en' ? null : W[l]); const j = P.normalizeJa(t).trim(); if (P.formatProblem(j)) return ''; const f = P.engineForm(P.normalizeExpr(j)); return f.error ? '' : f.expr; };
const OWN = { ja: ['@の3割引', '@の平方根', '@の2倍', '@の3分の1', '10引く@の半分'], en: ['add @ and 5', '3 plus @ squared', 'square root of @ plus 1'] };
// (what "in" and "to" are after an answer whose unit is not seen: converted)
const TO = [['en', '@ in km', 'to km'], ['en', '@ in EUR', 'to EUR'], ['en', '@ in m^2', 'to m^2'], ['en', '(@) in cm', ') to cm'], ['es', '@ en km', 'to km'], ['es', '@ en metros cuadrados', 'to m^2'], ['de', '@ in Euro', 'to E'], ['fr', '@ en mètres', 'to m'], ['it', '@ in metri', 'to m'], ['pt-BR', '@ em metros', 'to m'], ['id', '@ ke meter', 'to m'], ['ja', '@をkmに', 'to km'], ['ko', '@를 km로', 'to km'], ['zh-TW', '@換成公里', 'to km'],
  ['en', '@ in', '*in'], ['en', '@ in + 3', '*in)+3']];
const bad = [], count = { asked: 0, read: 0 }, plain = (e) => e.replace(/USD/g, '$').replace(/EUR/g, '€').replace(/\*\(1\/2\)/g, '/2').replace(/[\s()]/g, '');
for (const l of Object.keys(W)) {
  const w = W[l], s = /^(?:ja|ko|zh-TW)$/.test(l) ? '' : ' ', F = [...(OWN[l] || [])];
  for (const [t, c] of T(w.ops)) if (/^[+−×÷]$/.test(c)) F.push('@' + s + t + s + '3', '12' + s + t + s + '@'); else if (c === 'of') F.push('10%' + s + t + s + '@'); else if (c === 'ofr') F.push('@' + t + '10%');
  for (const [t] of T(w.lead)) F.push(t + s + '@'); for (const [t] of T(w.post)) F.push('@' + s + t); for (const [t] of T(w.units)) if (!/^\p{Lu}?[\p{L}]$/u.test(t)) F.push('@' + s + t);
  for (const f of new Set(F)) { const want = read(l, f.replace('@', '7')); if (!/(?<![\d.])7(?![\d.E])/.test(want) || /pie$/.test(f)) continue; /* (7 cien is 700, 7 mil 7000; ans pie is ans × π × e, only 5 pie is a foot) */ for (const a of ['ans', '#1']) { count.asked++; const got = read(l, f.replace('@', a)); if (got) count.read++; if (!got || plain(got.replace(a, '7')) !== plain(want)) bad.push(`${l}  ${f.replace('@', a)}  ${got || 'refused'}   with 7: ${want}`); } }
}
for (const [l, f, want] of TO) for (const a of ['ans', '#1']) { count.asked++; const got = read(l, f.replace('@', a)); if (got) count.read++; if (!got.endsWith(want) && !(want.endsWith('E') && got.includes(want))) bad.push(`${l}  ${f.replace('@', a)}  ${got || 'refused'}   not … ${want}`); }
for (const b of process.argv.includes('--all') ? bad : bad.slice(0, 40)) console.log('WRONG  ' + b);
console.log(JSON.stringify({ ...count, wrong: bad.length })); process.exit(bad.length || count.asked < 1500 ? 1 : 0);
