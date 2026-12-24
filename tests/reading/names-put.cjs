// Values put in for names in a text of one's own, by the places its tree has them (NG-836, NG-843): the calculation notes (x = 3, then xy, ax + 1, 2sin 2θ) and the formula of one's own of the tools
// (Q = sin 2a). Until 2.3.0 the notes took a name only where it was a word by itself, and both put (0.5) behind the 2 of sin 2θ: sin(2) × 0.5, without a word.
//   node tests/reading/names-put.cjs [--all]
// Each is held to its value worked out by JavaScript, or to the same text sent as it is. Exit code 0: all are right.
'use strict';
const path = require('node:path');
const { engineOf, Engine } = require('./engine.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const ROOT = path.join(__dirname, '../..'), ALL = process.argv.includes('--all'), { sin, cos, log, exp, sqrt, PI, E } = Math;
const V = { x: 3, y: 4, a: 2, θ: 0.5, m: 7, v: 5, rate: 1.5, R1: 6, 家賃: 80 }, { x, y, a, θ, m, v, rate, R1, 家賃: r } = V;
const TEXTS = [['xy', x * y], ['ax + 1', a * x + 1], ['2sinθ', 2 * sin(θ)], ['sin 2θ', sin(2 * θ)], ['sin2θ', sin(2 * θ)], ['y sin2θ', y * sin(2 * θ)], ['sin ax', sin(a * x)], ['cos πθ', cos(PI * θ)], ['xy²', x * y * y], ['1/xy', 1 / (x * y)], ['√xy', sqrt(x * y)], ['lnx', log(x)], ['xlny', x * log(y)],
  ['xsinθ', x * sin(θ)], ['2^ax', a * a * x], ['2^(ax)', 2 ** (a * x)], ['axy', a * x * y], ['a x', a * x], ['3ax²+2ay', 3 * a * x * x + 2 * a * y], ['exp(ax)', exp(a * x)], ['2e^x', 2 * exp(x)], ['aπ', a * PI], ['πx²', PI * x * x], ['x²y', x * x * y], ['aθ', a * θ], ['-xy', -x * y], ['a(x+1)', a * (x + 1)],
  ['ax(y+1)', a * x * (y + 1)], ['(x+y)(a+1)', (x + y) * (a + 1)], ['mv²/2', m * v * v / 2], ['mv', m * v], ['2mv', 2 * m * v], ['|x−y|', y - x], ['|xy|', x * y], ['max(x, y)', y], ['sum(k x, k, 1, 3)', 6 * x], ['integrate(a t, t, 0, x)', a * x * x / 2], ['rate x', rate * x], ['rate × R1', rate * R1], ['2R1²', 2 * R1 * R1],
  ['家賃 × 12', r * 12], ['家賃 + x', r + x], ['x!', 6], ['xy%', x * y / 100], ['ax^2+bx where b = 1', a * x * x + x], ['x^y^a', x ** (y ** a)], ['ea', E * a], ['5 kg to g', 5000, 1], ['5 mm to m', 0.005, 1], ['2 mm/s to mm/s', 2, 1], ['5 km to m', 5000, 1], ['x mm to m', 0.003, 1], ['2 × 5 mm + x mm to m', 0.013, 1]];
(async () => {
  const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm, noteExpand, formulaOf: Bridge.formulaOf };'), En = new Engine(engineOf(ROOT)), opts = { precision: 15, angle: 'rad', approx: 'approx', units: 'optimal' };
  await En.send({ cmd: 'init' });
  const value = async (t) => { const f = P.engineForm(t); if (f.error) return [NaN, f.error]; const q = await En.ask({ cmd: 'calc', expr: f.expr, opts, timeout: 5000 }), s = String((q && q.result) || '').replace(/−/g, '-').replace(/ × 10\^(-?\d+)/, 'e$1'); const n = s.split(/[≈=]/).pop().trim(); return [parseFloat(n), s + '   ' + f.expr]; };
  let right = 0; const bad = [];
  const hold = async (door, t, sent, want) => { const [n, s] = await value(sent); if (Math.abs(n - want) <= 1e-9 * Math.max(1, Math.abs(want))) right++; else bad.push(door + '   ' + t + '   right ' + want + '   got ' + s); if (ALL) console.log(door + '   ' + t + '   ' + s); };
  const text = Object.fromEntries(Object.entries(V).map(([k, n]) => [k, String(n)]));
  let asked = 0;
  for (const [t, want, only] of TEXTS) {
    asked++; await hold('notes', t, P.noteExpand(P.normalizeExpr(t), text, null).expr, want);
    if (only || /家/.test(t) || / where /.test(t)) continue; // (the names of the tools' formula are of Latin and Greek letters; a name in it is a word: ax is a quantity ax)
    if (/(?<![\p{L}])(?:xy|ax|axy|ay|mv|ea|xsinθ|xlny|aθ|lnx)(?![\p{L}])/u.test(t)) continue;
    asked++; await hold('formula', t, ownPutOf(P, t, text), want);
  }
  for (const l of bad) console.log('WRONG  ' + l);
  console.log(JSON.stringify({ right, wrong: bad.length }));
  process.exit(bad.length || right !== asked ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
// (the formula of one's own: Z = t asked for Z; its other side)
function ownPutOf(P, t, text) { const q = P.formulaOf('Z=' + t, 'Z', Object.fromEntries(Object.entries(text).filter(([k]) => /^[\w]+$|^θ$/.test(k)).map(([k, n]) => [k, '(' + n + ')']))); return /^solve\(\(x\) = \((.*)\), x\)$/s.exec(q)[1]; }
