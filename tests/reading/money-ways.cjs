// A money written in five ways, $5, 5 $, 5$, 5 USD, 5 dollars, in the same expression: one value (2.3.2, VO-6, VO-8). $100 ÷ $20/h was 5/h and 100 $ ÷ 20 $/h 5 h; $12/3 kg was 4 $·kg; 6 km/2 h ÷ $3 went into what was
// before it. The expressions are made at random of amounts of money, prices, quantities and numbers with ÷ / × * + −, and what the tree writes for the engine is worked out here with a size for each unit. No engine.
//   node tests/reading/money-ways.cjs [--n 12000] [--seed 1]      Exit 0 only when all are the same and enough were compared
// (left out: a number, a stroke without spaces and money, 3/8 USD: three eighths of it, as 3/8 km; 3/$8 is by the 8 $)
'use strict';
const path = require('node:path'), ROOT = process.env.QCALC || path.join(__dirname, '../..'), { pageVm } = require('../lib/page-vm.cjs');
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : Number(process.argv[i + 1]); }, N = opt('n', 12000);
const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, formatProblem, core: QalcCore };', {}), C = P.core;
let s = opt('seed', 1) * 7919 + 77; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, pick = (l) => l[Math.floor(rnd() * l.length)];
const WAYS = [(n) => '$' + n, (n) => n + ' $', (n) => n + '$', (n) => n + ' USD', (n) => n + ' dollars'], SIZE = { kg: 2.3, h: 3.7, km: 5.9, L: 7.1 }, MONEY = 1.37;
const js = (e) => e.replace(/\^/g, '**').replace(/dollars?|USD|\$/g, 'D').replace(/\b(kg|h|km|L)\b/g, (m) => 'U.' + m);
const value = (t) => { if (P.formatProblem(t)) return null; const n = C.tree.parse(P.normalizeExpr(t)); if (n.k === 'refused' || n.k === 'other') return null; try { return Function('U', 'D', 'return ' + js(String(C.write.forEngine(n))))(SIZE, MONEY); } catch (e) { return NaN; } };
let compared = 0, refused = 0; const bad = new Map();
for (let i = 0; i < N; i++) {
  const l = Array.from({ length: pick([2, 3, 3, 4]) }, () => { const n = pick([2, 3, 4, 5, 8, 10, 20]), r = rnd(); return r < 0.5 ? ['money', n] : r < 0.62 ? ['price', n, pick(Object.keys(SIZE))] : r < 0.85 ? ['of', n, pick(Object.keys(SIZE))] : ['number', n]; });
  const ops = l.slice(1).map(() => pick([' ÷ ', '/', ' / ', ' × ', ' * ', '×', ' + ', ' − ']));
  if (!l.some((x) => /^[mp]/.test(x[0])) || l.some((x, j) => j && x[0] !== 'number' && l[j - 1][0] === 'number' && ops[j - 1] === '/')) continue;
  const text = (way) => l.map((x, j) => (j ? ops[j - 1] : '') + (x[0] === 'money' ? way(x[1]) : x[0] === 'price' ? way(x[1]) + '/' + x[2] : x[0] === 'of' ? x[1] + ' ' + x[2] : x[1])).join('');
  const all = WAYS.map((w) => [text(w), value(text(w))]), given = all.filter((x) => x[1] !== null);
  if (!given.length) { refused++; continue; }
  compared++;
  if (given.length !== all.length || given.some((x) => !(Math.abs(x[1] - given[0][1]) <= 1e-9 * Math.max(Math.abs(x[1]), Math.abs(given[0][1]))))) bad.set(all[3][0], all.map((x) => x[0] + ' = ' + x[1]).join(' | '));
}
for (const [, t] of [...bad].sort((a, b) => a[0].length - b[0].length).slice(0, 12)) console.log('OTHER  ' + t);
console.log(JSON.stringify({ compared, refused, other: bad.size }));
process.exit(bad.size || compared < N / 2 ? 1 : 0);
