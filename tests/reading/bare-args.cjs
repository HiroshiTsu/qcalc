// (2.2.1, NG-235) The values after a comma of a function without brackets, gcd 12, 18, for every function of the engine that takes two or more, against the answers of 2.2.0
// (bare-args.json: made once by --make with the tree of 2.2.0, whose engine read the text itself), and against the same function with its brackets.
//   node tests/reading/bare-args.cjs                          the readings alone (no engine)
//   READ_ENGINE=… node tests/reading/bare-args.cjs --engine    the answers too
//   node --experimental-strip-types tests/reading/bare-args.cjs --make <the tree of 2.2.0>
// (min 12, 5 was a row in 2.2.0, twelve minutes and 5: the function since 2.3.1, D-181)
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { pageVm } = require('../lib/page-vm.cjs');
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '..', '..'), FILE = path.join(__dirname, 'bare-args.json'), arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? '' : process.argv[i + 1] || 'yes'; };
// (what a function is given where 12, 18, 5 is nothing for it)
const GIVEN = { sum: 'x^2, 1, 5', product: 'x, 1, 5', integrate: 'x^2, 0, 1', integral: 'x^2, 0, 1', romberg: 'x^2, 0, 1', diff: 'x^3, x', derivative: 'x^3, x', limit: 'sin(x)/x, 0', solve: 'x^2=4, x', dsolve: 'diff(y,x)=y, 1',
  extremum: 'x^2, x', newtonsolve: 'x^2=2, 1', secantsolve: 'x^2=2, 1, 2', if: '1 < 2, 3, 4', atom: 'Fe, weight', planet: 'Mars, mass', percentile: '[1, 2, 3, 4], 25', sort: '[3, 1, 2], 1', rank: '[3, 1, 2], 1', trimmean: '[1, 2, 3, 9], 25',
  winsormean: '[1, 2, 3, 9], 25', quartile: '[1, 2, 3, 9], 1', decile: '[1, 2, 3, 9], 1', dot: '[1, 2], [3, 4]', cross: '[1, 2, 3], [4, 5, 6]', cov: '[1, 2, 3], [1, 2, 4]', covar: '[1, 2, 3], [1, 2, 4]', pearson: '[1, 2, 3], [1, 2, 4]', cor: '[1, 2, 3], [1, 2, 4]',
  correl: '[1, 2, 3], [1, 2, 4]', spearman: '[1, 2, 3], [1, 2, 4]', weighmean: '[1, 2, 3], [1, 2, 4]', element: '[1, 2, 3], 2', row: '[1, 2; 3, 4], 2', column: '[1, 2; 3, 4], 2', date: '2024, 1, 2', ymd: '2024, 1, 2', hex: '12, 1', bin: '101, 1', oct: '17, 1', base: '12, 16',
  coeff: 'x^2, 2, x', multiples: '3, 12, 18', betainc: '0.5, 2, 3', gammainc: '2, 3', lambertw: '1, 0', zeta: '3, 2', round: '2.345, 1', powmod: '2, 10, 7', power_mod: '2, 10, 7', multisolve: '[x+y=3, x-y=1], [x, y]' };
// (another answer each time, or none at all: a command, a text, a plot)
const SKIP = /^(?:rand\w*|montecarlo|function|stack|mergevectors|process|processm|for|foreach|while|select|find|csum|replace|addTime|nextlunarphase|weekday|datetime|float\w*|qFormat|qError|genvector|geodistance|gpsdistance|time|rem|identity)$/;
const flat = (r) => (!r || !r.ok ? null : (r.messages || []).some((m) => m.type === 'error') ? null : String(r.result).replace(/\s+/g, ' '));
const said = (r) => ((r && r.messages) || []).map((m) => m.text).filter((t) => !/ambiguous\. Please use ln|incomplete and unreliable/.test(t));
const ask = async (E, P, t) => { const no = P.formatProblem(t); if (no) return { no: String(no) }; const expr = P.expandHistRefs(P.normalizeExpr(t), 1).expr; return { expr, r: await E.ask({ cmd: 'calc', expr, opts: Object.assign({}, OPTS, { precision: 12 }), timeout: 8000, max_chars: 2000 }) }; };

async function make(old) {
  const F = await import('../../core/src/functions.ts'), E = new Engine(engineOf(old, true)), P = pages(old).dot, out = { values: {}, rows: {}, brackets: {} };
  await E.send({ cmd: 'init' });
  const names = [...new Set([...F.OTHER_NAMES, ...F.BARE_NAMES, ...F.CALL_NAMES])].sort(), extra = fs.readFileSync(path.join(__dirname, 'bare-args.txt'), 'utf8').split('\n').filter((l) => l && l[0] !== '#');
  for (const f of names) {
    if (SKIP.test(f)) continue;
    const taking = F.takingOf(f), args = taking && GIVEN[f] ? [GIVEN[f]] : ['12, 5'].concat(taking && taking.most > 2 ? ['12, 18, 5'] : []);
    for (const a of args) {
      const t = f + ' ' + a, x = await ask(E, P, t), v = x.no || said(x.r).length ? null : flat(x.r);
      if (!taking) { if (v !== null) out.rows[t] = v; continue; }
      out.brackets[t] = f + '(' + a + ')';
      if (v !== null) out.values[t] = v;
    }
  }
  for (const t of extra) { const x = await ask(E, P, t), v = x.no || said(x.r).length ? null : flat(x.r); if (v !== null) out.values[t] = v; }
  fs.writeFileSync(FILE, JSON.stringify(out, null, 1) + '\n');
  console.log({ values: Object.keys(out.values).length, rows: Object.keys(out.rows).length, brackets: Object.keys(out.brackets).length });
  process.exit(0);
}
async function check() {
  const T = JSON.parse(fs.readFileSync(FILE, 'utf8')), P = pages(ROOT).dot, bad = [], sent = (t) => { const no = P.formatProblem(t); return no ? 'REFUSED ' + no : P.expandHistRefs(P.normalizeExpr(t), 1).expr; };
  let n = 0;
  const ok = (t, what, yes) => { n++; if (!yes) bad.push(t + '  ' + what); };
  for (const [t, b] of Object.entries(T.brackets)) ok(t, 'is not ' + b + ': ' + sent(t) + ' / ' + sent(b), sent(t) === sent(b));
  for (const [t, v] of Object.entries(T.rows)) ok(t, 'was a row in 2.2.0, ' + v + ': ' + sent(t), !sent(t).includes(t.split(' ')[0] + '(' + t.slice(t.indexOf(' ') + 1) + ')'));
  // the same tree for all: the drawing, what Giac is asked, the field with a decimal comma, the graph of what is typed, the f(x) of the tools
  const D = pages(ROOT).comma, W = { window: {} }; vm.createContext(W);
  for (const f of ['qalc-core.js', 'mathview.js', 'cas.js']) { vm.runInContext(fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'), W); W.QalcCore = W.window.QalcCore; }
  const G = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { graphRoute };', {}).graphRoute, C = W.QalcCore;
  const said1 = (f) => { try { const r = f(); return typeof r === 'string' ? r : JSON.stringify(r); } catch (e) { return 'refused'; } }, toComma = (t) => t.replace(/,/g, ';').replace(/\./g, ',');
  let drawn = 0, giac = 0, graphs = 0;
  for (const [t, b] of Object.entries(T.brackets)) {
    if (/["']/.test(t)) continue;
    const two = (what, f) => { const x = said1(() => f(t)), y = said1(() => f(b)); ok(t, what + ': ' + x + ' / ' + y, x === y); return x; };
    if (two('is drawn otherwise', (x) => W.window.QMath.toTeX(x)) !== 'null') drawn++;
    if (two('goes to Giac otherwise', (x) => W.window.QCAS.toGiac(x)) !== 'null') giac++;
    two('is another f(x) of a tool', (x) => { const r = C.fx.readOf(x, ['x']); return r && 'tree' in r ? r.src : 'refused'; });
    if (!t.includes('[')) ok(t, 'is read otherwise with a decimal comma', D.engineForm(D.normalizeExpr(toComma(t))).expr === P.engineForm(P.normalizeExpr(t)).expr);
    const n = C.tree.parse(t); if (n.k === 'call') ok(t, 'written for the field is read otherwise: ' + C.typed.typedText(n), sent(C.typed.typedText(n)) === sent(t));
  }
  for (const [t, b] of [['log x, 2', 'log(x, 2)'], ['x^2, log x, 2', 'x^2, log(x, 2)'], ['y = max x, 3', 'max(x, 3)'], ['root x, 3', 'root(x, 3)'], ['log(x), x^2', 'log(x), x^2']]) { const g = G(t); graphs++; ok(t, 'is another graph: ' + JSON.stringify(g), !!g && g.exprs.join() === b); }
  ok('the doors', 'were not asked: ' + [drawn, giac, graphs], drawn > 300 && giac >= 20 && graphs === 5);
  // where it cannot be decided: refused, with two ways, each of which is read
  const { refusedWays } = await waysOf();
  for (const t of refusedWays) { const no = P.formatProblem(t), w = /: type (.+) or (.+)$/.exec(String(no)); ok(t, 'is not refused with two ways: ' + (no || sent(t)), !!w); if (w) for (const x of [w[1], w[2]]) ok(t, 'the way ' + x + ' is not read: ' + P.formatProblem(x), !P.formatProblem(x)); }
  if (arg('--engine')) {
    const E = new Engine(engineOf(ROOT)); await E.send({ cmd: 'init' });
    for (const [t, v] of Object.entries(Object.assign({}, T.values, T.rows))) { const x = await ask(E, P, t); if (x.no) { ok(t, 'was ' + v + ': ' + x.no, !!(await waysOf()).refused.has(t)); continue; } const now = flat(x.r), y = KNOWN[t]; ok(t, 'was ' + v + ' in 2.2.0: ' + now, now === v || same(now, v) || (y !== undefined && y[0] === now)); }
    E.p.kill();
  }
  bad.forEach((b) => console.log('FAIL ' + b.slice(0, 260)));
  console.log(n + ' looked at, ' + bad.length + ' failed');
  process.exit(bad.length || n < 500 ? 1 : 0);
}
// the same number or row of numbers, written another way ([cbrt(12)  5] ≈ [2.289…  5])
function same(a, b) {
  const nums = (t) => { const l = String(t).split(/ [≈=] /).pop(), N = /−?\d+(?:\.\d+)?(?:E−?\d+)?/g; return [l.replace(N, '#'), (l.match(N) || []).map((x) => Number(x.replace(/−/g, '-')))]; }, [x, l] = nums(a), [y, m] = nums(b);
  return x === y && l.length === m.length && l.every((v, i) => Math.abs(v - m[i]) <= 1e-9 * Math.max(1e-300, Math.abs(m[i])));
}
// other than in 2.2.0: the answer now, and why
const KNOWN = {
  'integrate x+1, x': ['x² / 2 + x + C', 'the integral over x, as integrate(x + 1, x); −∞ was wrong'],
  'max 3 , 5': ['5', 'the space before the comma changes nothing (it was a row, and gcd 12 , 18 was 6)'],
  'bmi 12, 5': ['12/25 = 0.48', 'as bmi(12, 5): the engine gave a wrong unit, mm²/g'],
  'fresnels 12, 5': ['[0.47347456492 5]', 'the engine works it out now'], 'fresnelc 12, 5': ['[0.499941369352 5]', 'the engine works it out now'],
  'arcsec 12, 5': ['[arccos(1/12) 5] ≈ [1.48736624018 5]', 'the function, not the unit (NG-202)'], 'arcsech 12, 5': ['[arcosh(1/12) 5] ≈ [1.48736624018i 5]', 'the function'],
  'characters 12, 5': ["['1' '2' 5]", 'a row in a row is one row'], 'divisors 12, 5': ['[1 2 3 4 6 12 5]', 'a row in a row is one row'], 'primes 12, 5': ['[2 3 5 7 11 5]', 'a row in a row is one row']
};
async function waysOf() { const L = fs.readFileSync(path.join(__dirname, 'bare-args.txt'), 'utf8').split('\n'), at = L.indexOf('# refused'), refusedWays = L.slice(at + 1).filter((l) => l && l[0] !== '#'); return { refusedWays, refused: new Set(refusedWays) }; }
(arg('--make') ? make(arg('--make')) : check()).catch((e) => { console.error(e); process.exit(2); });
