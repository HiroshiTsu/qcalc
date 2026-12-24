// A value given inside brackets, (∫₀ᵐ m x dx where m = 2) + 1: the letter is put in everywhere but where it is the variable of the function (NG-841). It was left where the function had it and
// its limit too, without a word: 0.5 m³ + 1, for 5. Each expression, in each letter, is held to the same with the number typed there.
//   node tests/reading/where-inside.cjs [--all]
// Exit code 0: every answer is a number and the same, and all were asked.
'use strict';
const path = require('node:path');
const { engineOf, Engine } = require('./engine.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const ROOT = path.join(__dirname, '../..'), ALL = process.argv.includes('--all');
// v: the letter that is given a value; V: the same letter as the variable of the function, which stays
const TEXTS = ['integrate(v x, x, 0, v)', 'integrate(v x, 0, v, x)', 'integrate(v x, 0, v)', 'integrate(v x, 0, 3)', 'integrate(v x, x, v, 5)', 'integrate(x^v, x, 0, v)', 'integrate(sin(v x), x, 0, v)', 'integrate(x, 0, v)', 'integrate(v k, k, 0, v)',
  'sum(v k, k, 1, v)', 'sum(v k, 1, v, k)', 'sum(k^v, k, v, 5)', 'sum(k, k, 1, v)', 'sum(V, 1, v)', 'sum(V, V, 1, v)', 'sum(x^k, k, 0, v)', 'product(v k, k, 1, v)', 'product(V, V, 1, v)', 'limit(v x, x, v)', 'limit(v x, v)', 'limit(sin(v x)/x, x, 0)', 'limit(sin(V)/V, v)', 'limit(v^2 k, k, v)',
  'diff(v x^2, x, 1, v)', 'diff(v x^2, x)', 'diff(v x^2)', 'diff(v x^3, x, 2, v)', 'solve(v x = 3, x)', 'solve(v x = 3)', 'extremum(x^2 - v x, x)', 'newtonsolve(x^2 = v, 1, x)', 'max(integrate(v x, x, 0, v), v)', 'integrate(sum(v x k, k, 1, v), x, 0, v)'];
const LETTERS = ['a', 'm', 'n', 'y', 'c', 't', 'g', 'b'], VALUE = '2';
(async () => {
  const p = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm };'), E = new Engine(engineOf(ROOT)), opts = { precision: 15, angle: 'rad', approx: 'approx' };
  await E.send({ cmd: 'init' });
  const answer = async (t) => {
    const f = p.engineForm(p.normalizeExpr(t));
    if (f.error) return { no: f.error };
    const r = await E.ask({ cmd: 'calc', expr: f.expr, opts, timeout: 5000 }), s = String((r && r.result) || '').replace(/−/g, '-');
    const n = /^-?\d+(?:\.\d+)?$/.test(s) ? Number(s) : NaN;
    return { v: n, sent: f.expr, shown: s };
  };
  let right = 0; const bad = [];
  for (const T of TEXTS) for (const l of LETTERS) {
    const typed = T.replace(/(?<![a-z])[vV](?![a-z(])/g, l), put = T.replace(/(?<![a-z])v(?![a-z(])/g, '(' + VALUE + ')').replace(/V/g, 'k');
    // (what is left in x is taken at x = 1.3)
    const [a, b] = [await answer('((' + typed + ' where ' + l + ' = ' + VALUE + ') + 0) where x = 1.3'), await answer('((' + put + ') + 0) where x = 1.3')];
    if (Number.isFinite(a.v) && Math.abs(a.v - b.v) <= 1e-9 * Math.max(1, Math.abs(b.v))) right++; else bad.push([typed, a.no || a.shown + '   ' + a.sent, b.no || b.shown + '   ' + b.sent]);
    if (ALL) console.log(typed + '   ' + a.shown);
  }
  for (const [t, a, b] of bad) console.log('WRONG  (' + t + ' where …)   ' + a + '   typed: ' + b);
  console.log(JSON.stringify({ right, wrong: bad.length }));
  process.exit(bad.length || right !== TEXTS.length * LETTERS.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
