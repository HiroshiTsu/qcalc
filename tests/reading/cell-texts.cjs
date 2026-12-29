// What stands in a cell of a list, a row or a matrix, and between the values of a function (2.3.0, after NG-558: [9:00, 17:30] was two rows of whole numbers, without a word):
// a time, a percentage, ±, a unit, a fraction, digits in groups, a power … alone, beside one other and beside two, in every kind of bracket and in the functions of lists.
//   node tests/reading/against-old.cjs DIR --texts cells
//   node tests/reading/cell-texts.cjs [--every 5] [--seed 1]   each beside the same with every cell in brackets of its own: the same value (or refused, and said)
'use strict';
const { eachOf } = require('../lib/part.cjs');
const CELLS = {
  time: ['1:30', '9:00', '1:30:15', '-1:30', '1:30 + 1', '2 × 1:30'],
  percent: ['10%', '5 + 10%', '-10%', '10% + 5', '2.5%', '5‰', '10%²'],
  spread: ['5±0.2', '5 ± 0.2', '5±4%', '1/2±0.1', '-5±0.2'],
  unit: ['3 m', '30 cm', '3 m/s', '3 m²', '30°', '5 ft 3 in', '2 h 30 min', '5′3″', '20 °C', '3m', '5 kg', '3 km + 5 m', '$5', '5k'],
  fraction: ['½', '2½', '1/2', '2 1/2', '-1/2', '1/2 + 1/3', '3/4²', '1÷2'],
  digits: ['1,234', '1,234.5', '1 234', '1 234.5', '1,234,567', '12 345', '1\u202f234', '1.5', '.5', '5.', '2e3', '1.5E-3', '0x1F'],
  sign: ['-3', '- 3', '+3', '−3', '3 - 1', '3 -1', '3 +1', '3-1', '-3²', '--3'],
  value: ['3!', '√4', '√4 + 1', '2²', '2^-1', '2 × 3', '2 3', '2(3)', '|-3|', 'sin 30°', 'ln 2', 'ln(2)', 'max(1, 4)', '2pi', '2π', 'π/2', 'e', 'i', '3 + 4i', '3i', '5 mod 3', 'mod(7, 4)', '(1 + 2)', '[1, 2]', '1…3', '5 nCr 2', '3 > 2', 'x', '2x']
};
// (A: the cell, 7 and 4: what stands beside it;)
const HOLDERS = {
  one: ['[A]', '{A}', '[A] × 2', 'total([A])', 'mean([A])', 'max([A])', 'mean(A)', 'max(A)', 'min(A)', '[A]ᵀ', '[[A]]'],
  two: ['[A, 7]', '[7, A]', '[A; 7]', '[A 7]', '[7 A]', '{A, 7}', '(A, 7)', 'A, 7', 'A; 7', '7, A', '[A, A]', '[A A]', '[A, 7] × 2', '2[A, 7]', '-[A, 7]', '[A, 7]ᵀ', '[A, 7]/2', '[A, 7] + [1, 1]', '[[A], [7]]', '[[A, 7]]', '[ A , 7 ]', '[A,7]',
    'mean(A, 7)', 'mean([A, 7])', 'mean(7, A)', 'mean A, 7', 'total(A, 7)', 'total([A, 7])', 'max(A, 7)', 'min(7, A)', 'max([A, 7])', 'median(A, 7)', 'stdev(A, 7)', 'norm([A, 7])', 'sort([A, 7])', '[A, 7] dot [1, 2]', 'cross([A, 7, 1], [1, 0, 0])', 'element([A, 7], 1)', 'elements([A, 7], 2)', 'rows([A, 7])', 'columns([A; 7])', '{A, 7} ∪ {1}', 'hypot(A, 7)'],
  three: ['[A, 7, 4]', '[7, A, 4]', '[7 4 A]', '[A; 7; 4]', '{7, A, 4}', '(7, 4, A)', '7, A, 4', 'mean(A, 7, 4)', 'mean([7, A, 4])', 'median(7, A, 4)', 'max(7, 4, A)', 'total([7, 4, A])', 'mean([A, A, 7])', '[A, 7; 4, 2]', '[7, A; 4, 2]', '[7 4; 2 A]', '[A 7; 4 2]', '[[A, 7], [4, 2]]', 'det([A, 7; 4, 2])', 'det([7 A; 4 2])', '[A, 7; 4, 2]^-1', '[A, 7; 4, 2] × [1; 1]', 'transpose([A, 7; 4, 2])']
};
function* texts(only) {
  for (const [kind, cells] of Object.entries(CELLS)) if (!only || only.test(kind)) for (const cell of cells) for (const [n, holders] of Object.entries(HOLDERS)) for (const h of holders) yield { t: h.replace(/A/g, () => cell), cell, holder: h, kind, n, br: h.replace(/A/g, () => '(' + cell + ')') };
}
// A value other than 2.2.0's is right here when it is the one with each cell in brackets, where nothing can be read across the cells; and these, looked at (12-24). The reasons
// of against-why.cjs are not enough for a cell: "h:min is a time" excused [9:00, 17:30] = 9 8 7 …
const LOOKED = [
  [/^mean [^(]/, 'a function without its brackets takes both values: mean ½, 7 is 3.75 (2.2.0: a row, or the row 1 to 30 of a time)'],
  [/^max\(\[5 ft 3 in\]\)$/, '5 ft is the larger of 5 ft and 3 in, and 3 times it is 15 ft: the 5 yd of 2.2.0, in the unit that was typed (US-1)'],
  [/^\[\[[^\],]* [^\],]*\], \[7\]\]$/, 'a row in brackets is read as it is alone: [3 -1] is 3 and −1, [5 ft 3 in] 5 ft and 3 in (alone so in 2.2.0 too)'],
  [/∪/, 'the union is one row, in order; 1,234 are two of it'], [/^\[1,234\.5 7; 4 2\]$/, '2.2.0 joined 4 and 2'], [/^\[\[1, 2\],? \[1, 2\]\]$/, 'two rows, as [[1, 2], [1, 2]]']
];
const looked = (t) => { const l = LOOKED.find(([re]) => re.test(t)); return l ? l[1] : ''; };
module.exports = { CELLS, HOLDERS, texts, looked };
if (require.main === module) (async () => {
  const path = require('node:path'), { engineOf, Engine } = require('./engine.cjs'), { pages } = require('./tree-doors.cjs'), ROOT = path.join(__dirname, '../..'), argv = process.argv;
  const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : Number(argv[i + 1]); }, EVERY = opt('every', 5), SEED = opt('seed', 1); // num-ok: index
  const P = pages(ROOT).dot, E = new Engine(engineOf(ROOT)), count = { compared: 0, refused: 0, noValue: 0, looked: 0, wrong: 0 }, bad = []; await E.send({ cmd: 'init' });
  const value = async (t) => { t = P.normalizeJa(t); const no = P.formatProblem(t); if (no) return { no }; const e = P.engineForm(P.normalizeExpr(t)); if (e.error) return { no: e.error }; const r = await E.ask({ cmd: 'calc', expr: e.expr, opts: P.optsFor(e.expr), store: false, timeout: 4000 }); return r && r.ok && !r.timeout ? { v: String(r.result) } : {}; };
  for (const q of texts()) {
    if (!eachOf(q.t, EVERY, SEED) || !q.br) continue;
    // (decided: a space or a "," in a cell parts it, [7 4 3 -1], [1 234, 7], max(1,234, 7); a time alone in its row is a range, D-138)
    if (looked(q.t) || /[ ,\u202f]/.test(q.cell.replace(/\([^()]*\)|\[[^[\]]*\]/g, '')) || (q.kind === 'time' && q.n === 'one')) { count.looked++; continue; }
    const a = await value(q.t); if (a.no) { count.refused++; continue; }
    const b = await value(q.br); if (b.v === undefined) { count.noValue++; continue; }
    count.compared++; if (a.v !== b.v) { count.wrong++; bad.push(q.t + '   ' + a.v + '   ' + q.br + '   ' + b.v); }
  }
  for (const l of bad.slice(0, 40)) console.log(l);
  console.log(JSON.stringify(count)); process.exit(bad.length ? 1 : 0);
})();
