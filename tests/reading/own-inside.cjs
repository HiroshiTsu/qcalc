// A function of the user's with an integral, a sum, a limit, a derivative in it, called with a number, an unknown and a sum of two: the same as its expression typed with the value there
// (2.3.0, NG-725, NG-728, NG-739: f(2) of ∫ x² dx was ∫ 2² dx = 4x + C, f(x) of integrate(x^2, x) was +∞, f(2) of ∫₀¹ x² dx was 4, each without a word). The engine works both out.
//   node tests/reading/own-inside.cjs [--all] [--read]      --read: the texts read and written only, without the engine (cover.cjs)
// Exit code 0: each pair is the same number, and all were asked.
'use strict';
const path = require('node:path');
const { engineOf, Engine } = require('./engine.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const ROOT = path.join(__dirname, '../..'), ALL = process.argv.includes('--all'), READ = process.argv.includes('--read');
// [the parameter, the expression, what it is with v in its place (v: the value in brackets; u: a variable of its own, u has no other meaning there)]
const BODIES = [
  ['p', 'integrate(p x, x, 0, 1)', 'v/2'], ['p', 'integrate(p x, 0, p)', '(v)^3/2'], ['x', 'integrate(x^2, 0, x)', '(v)^3/3'], ['x', 'integrate(x^2, 0, 1)', '1/3'], ['x', 'x + integrate(x, 0, 2)', 'v + 2'],
  ['x', 'integrate(x^2)', '(v)^3/3 + k'], ['x', 'integrate(x^2, x)', '(v)^3/3 + k'], ['x', '1 + 2 integrate(cos(x), undefined, undefined, x)', '1 + 2 sin(v) + 2*k'], ['x', '∫x² dx', '(v)^3/3 + k'], ['t', '∫t² dt', '(v)^3/3 + k'], ['p', '∫p x dx', 'v x^2/2 + k'],
  ['x', 'diff(x^3)', '3 (v)^2'], ['x', 'diff(x^3, x)', '3 (v)^2'], ['x', 'diff(x^3, x, 2)', '6 v'], ['p', 'diff(p x^2, x)', '2 v x'], ['x', 'diff(x^3, x, 1, 5)', '75'], ['t', 'diff(3t^2, t) + t', '7 v'],
  ['p', 'sum(p k, k, 1, 3)', '6 v'], ['n', 'sum(k^2, k, 1, 4) n', '30 v'], ['x', 'sum(x, x, 1, 3)', '6'], ['p', 'product(p + k, k, 1, 2)', '(v + 1) (v + 2)'], ['x', 'sum(k x, k, 1, 2) + x', '4 v'],
  ['x', 'limit(x^2, 3)', '9'], ['p', 'limit(p x, x, 2)', '2 v'], ['p', 'limit(sin(p x)/x, x, 0)', 'v'], ['p', 'integrate(sum(p k, k, 1, 2) x, x, 0, 1)', '3 v/2']
];
const VALUES = ['2', 'y', 'x', '(y + 1)', '0.5'], AT = ' where x = 1.3 and y = 1.7';
(async () => {
  let F = null;
  const p = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm, core: QalcCore };'), opts = { precision: 15, angle: 'rad', approx: 'approx', fraction: 'decimal' };
  p.core.symbols.useDefined(null, (f) => !!F && (f === 'ff' || f === 'gg'), (f) => (f === 'ff' ? F : f === 'gg' ? { sig: 'gg(q)', expr: 'ff(q) + q' } : null));
  const at = engineOf(ROOT);
  let E = null;
  if (!READ) { if (!at.there) { console.log('no engine here: not run'); process.exit(process.env.CI ? 1 : 0); } E = new Engine(at); await E.send({ cmd: 'init' }); }
  // (k: the constant of an integral, C in an answer: 0 in both, taken off as what is left at it)
  const answer = async (t) => {
    const f = p.engineForm(p.normalizeExpr(t));
    if (f.error) return { no: f.error };
    if (READ) return { v: 0, sent: f.expr };
    const r = await E.ask({ cmd: 'calc', expr: f.expr, opts, timeout: 5000 });
    return { shown: String((r && r.result) || '').split(/ [≈=] /).pop().replace(/−/g, '-'), sent: f.expr };
  };
  const number = async (a) => { if (a.no) return NaN; if (READ) return 0; const t = a.shown.replace(/(\d)?(?<![\p{L}])C(?![\p{L}])/gu, (m, d) => (d ? d + '*0' : '0')).replace(/\s*×\s*/g, '*'); const r = await E.ask({ cmd: 'calc', expr: '(' + t.replace(/([\d.)])\s*(?=[xy](?![\p{L}]))/gu, '$1*') + ')' + AT, opts, timeout: 5000 }), s = String((r && r.result) || '').split(/ [≈=] /).pop().replace(/−/g, '-'); return /^-?\d+(?:\.\d+)?(?:E[+-]?\d+)?$/.test(s) ? Number(s) : NaN; };
  let compared = 0; const bad = [];
  for (const [par, expr, is] of BODIES) for (const v of VALUES) for (const by of ['ff', 'gg']) {
    F = { sig: 'ff(' + par + ')', expr };
    const called = by + '(' + v + ')', want = '(' + is.replace(/(?<![\p{L}])v(?![\p{L}])/gu, '(' + v + ')').replace(/(?<![\p{L}])k(?![\p{L}])/gu, '0') + ')' + (by === 'gg' ? ' + (' + v + ')' : '');
    const a = await answer(called), x = await number(a), b = await answer(want), y = await number(b);
    compared++;
    if (!(Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(y)))) bad.push('ff(' + par + ') := ' + expr + '   ' + called + ': ' + (a.no || a.shown || a.sent) + '   sent: ' + a.sent + '   typed: ' + (b.no || b.shown) + '   ' + x + ', ' + y);
    if (ALL) console.log('ff(' + par + ') := ' + expr + '   ' + called + '   ' + (a.no || a.shown || a.sent));
  }
  for (const l of bad) console.log('WRONG  ' + l);
  console.log(JSON.stringify({ compared, wrong: bad.length }));
  process.exit(bad.length || compared !== BODIES.length * VALUES.length * 2 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
