// (EN-1) English as it is said, against the same written in signs: square feet and ft^2 in every place, 2 and 1/2 cups and (2+1/2) cups, 1/2 a cup, in feet and inches, 3 x 4 and 3 × 4. Until 2.3.1 many of
// them were worked out by the letter, without a word: 1 acre in square feet was 903,260,160 in⁵ (inch × square(ft)), 2 and 1/2 cups 1 (the logical and), 3 x 4 12x. Every unit of length by all its names, every amount with
// every other; what the engine is sent is the same, or both are refused. Node only, no engine.
//   node tests/reading/english-ways.cjs [ROOT]
'use strict';
const path = require('node:path'), { pageVm } = require('../lib/page-vm.cjs'), ROOT = path.resolve(process.argv[2] || path.join(__dirname, '../..'));
const L = 'm meter meters metre metres cm centimeter centimeters mm km kilometer kilometers ft foot feet in inch inches yd yard yards mi mile miles'.split(' ');
const U = 'cup cups mile miles hour hours inch inches foot feet pound pounds liter liters gallon gallons yard yards minute minutes day days kilo kilos kilogram kilograms acre acres teaspoon tablespoon tsp tbsp ounce ounces meter meters'.split(' ');
const BOTH = [['feet', 'inches', '180 cm'], ['ft', 'in', '180 cm'], ['foot', 'inch', '1.8 m'], ['pounds', 'ounces', '5 kg'], ['lb', 'oz', '5000 g'], ['lbs', 'oz', '5 kg'], ['hours', 'minutes', '100 min'], ['hrs', 'mins', '1.75 h'], ['h', 'min', '3.5 h'], ['minutes', 'seconds', '100 s'], ['min', 's', '2.5 min'], ['days', 'hours', '50 h'], ['yards', 'feet', '10 m'], ['miles', 'yards', '5 km'], ['weeks', 'days', '30 days'], ['stone', 'pounds', '70 kg']];
const A = ['3', '2.5', '10 ft', '5 cm', '$5', '(1 + 2)', '√16', '2 kg', '3^2', '5 m²', '12 ft', '100', '5!', '50%', '3/4'];
const bad = [], sum = { asked: 0, read: 0 };
for (const [loc, nf, lang] of [['en-US', 'dot', 'en'], ['ja-JP', 'dot', 'ja']]) {
  const P = pageVm(path.join(ROOT, 'app/assets'), loc, nf, lang, [], 'window.qa = { normalizeExpr, engineForm, formatProblem, core: QalcCore };');
  const sent = (t) => { if (P.formatProblem(t)) return 'refused'; const g = P.engineForm(P.normalizeExpr(t)); return g.error ? 'refused' : g.expr.replace(/\s+/g, ''); };
  const same = (t, u) => { sum.asked++; const a = sent(t), b = sent(u); if (a !== b) bad.push(lang + '  ' + t + '  ' + a + ', and ' + u + '  ' + b); else if (a !== 'refused') sum.read++; };
  for (const u of L) for (const [w, p] of [['square', 2], ['sq', 2], ['sq.', 2], ['cubic', 3], ['cu', 3], ['cu.', 3]]) {
    const s = w + ' ' + u, x = u + '^' + p, from = p === 2 ? '1 acre' : '5 gal';
    for (const f of ['5 S', '5 S × 3', '5 S + 2 S', from + ' to S', from + ' in S', '100 S in F', '100 S to F', '$5 per S', '$5/S × 100 S', '12.5 S', '(5 S)/2']) same(f.replace(/S/g, () => s).replace('F', p === 2 ? 'm^2' : 'L'), f.replace(/S/g, () => x).replace('F', p === 2 ? 'm^2' : 'L'));
  }
  for (const u of U) for (const [n, a, b] of [[2, 1, 2], [1, 3, 4], [10, 2, 3]]) {
    same(`${n} and ${a}/${b} ${u}`, `(${n}+${a}/${b}) ${u}`); same(`${n} and ${a}/${b} ${u} × 2`, `(${n}+${a}/${b}) ${u} × 2`); same(`${n} and ${a}/${b}`, `(${n}+${a}/${b})`);
    same(`${a}/${b} ${/^[aeio]|^hour/.test(u) ? 'an' : 'a'} ${u}`, `(${a}/${b}) ${u}`);
  }
  for (const [a, b, x] of BOTH) for (const to of ['to', 'in']) for (const j of [' and ', ' & ', ', ', ' ', ', and ']) same(`${x} ${to} ${a}${j}${b}`, `${x} to +${a}`);
  for (const a of A) for (const b of A) { same(`${a} x ${b}`, `${a} × ${b}`); same(`${a} x ${b} x 2`, `${a} × ${b} × 2`); same(`${a} x ${b} + 1 x 2`, `${a} × ${b} + 1 × 2`); }
}
for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
console.log(JSON.stringify(Object.assign(sum, { wrong: bad.length }))); process.exit(bad.length || sum.read < 2000 ? 1 : 0);
