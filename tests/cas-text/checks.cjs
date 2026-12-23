// (2.2.1, NG-418 to NG-420) An answer of Giac that is not the answer is not shown: the checks of cas.js (checks) with the app's Giac and engine, without the page.
// RIGHT: Giac's own answer now, none may be called contradicted, and it is verified. WRONG: a wrong answer in its place, contradicted. Until then a limit, a sum to
// ∞, an eigenvector, an expression of several (1 + 2∫ …), a solution in a list and an equation with a letter were not looked at, an antiderivative right for some x
// only was shown, and a definite integral was compared with Giac's own antiderivative (∫₁² ³√x·sinh x dx).
//   CC01 RIGHT      CC02 WRONG      CC03 slow or without a value: never contradicted
//   CC04 (--n) wrong answers made from right ones of random integrals, limits and sums: all contradicted
// Usage, from the root: node tests/cas-text/checks.cjs --giac "<command>" --engine "<command>" [--cas app/assets/cas.js] [--n 40] [--seed 1]
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), cp = require('node:child_process'), rl = require('node:readline'), os = require('node:os'), path = require('node:path');
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const win = {};
vm.runInNewContext(fs.readFileSync('app/assets/qalc-core.js', 'utf8'), { window: win });
vm.runInNewContext(fs.readFileSync(opt('cas', 'app/assets/cas.js'), 'utf8'), { window: win, QalcCore: win.QalcCore, BigInt });
const Q = win.QalcCore, C = win.QCAS;
// one program, its requests one after the other; a new one when it ended or said "restart"
function program(cmd) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'cas-checks-')), argv = cmd.split(' ').map((x) => (fs.existsSync(x) ? path.resolve(x) : x));
  let c = null, wait = null, id = 0, last = Promise.resolve();
  const start = () => {
    const p = c = cp.spawn(argv[0], argv.slice(1), { stdio: ['pipe', 'pipe', 'ignore'], cwd: home, env: Object.assign({}, process.env, { HOME: home, XDG_DATA_HOME: home + '/d', XDG_CONFIG_HOME: home + '/c' }) });
    p.stdin.on('error', () => { /* (ended: said below) */ });
    p.on('exit', () => { p.gone = true; if (c === p && wait) { const w = wait; wait = null; w.done({ ok: false, error: 'ended' }); } });
    rl.createInterface({ input: p.stdout }).on('line', (l) => { let j; try { j = JSON.parse(l); } catch (e) { return; } if (j.event || !wait || j.id !== wait.id) return; if (j.restart) p.gone = true; const w = wait; wait = null; w.done(j); });
  };
  const ask = (o) => (last = last.then(() => new Promise((done) => { if (!c || c.gone) start(); wait = { id: ++id, done }; c.stdin.write(JSON.stringify(Object.assign({ id }, o)) + '\n'); })));
  return { ask, end: () => { if (c) c.kill(); fs.rmSync(home, { recursive: true, force: true }); } };
}
const E = program(opt('engine')), G = program(opt('giac'));
const OPTS = { angle: 'rad', approx: 'auto', precision: 15, max_decimals: -1, base: 10, fraction: 'auto', notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false, structuring: 'simplify' };
const forEngine = (e) => { const t = Q.tree.parse(e), s = t.k === 'other' || t.k === 'refused' ? null : Q.write.forEngine(t); return typeof s === 'string' ? s : e; };
const calc = async (expr, more, opts) => {
  const r = await E.ask({ cmd: 'calc', expr: forEngine(expr), opts: Object.assign({}, OPTS, opts, more), timeout: 8000, preview: true, store: false });
  if (r && typeof r.result === 'string') r.result = Q.answer.answerForm(Q.write.namesTyped(r.result));
  return r;
};
const giac = async (e) => { const r = await G.ask({ cmd: 'eval', expr: e, timeout: 8000 }); return r && r.ok && r.result !== undefined ? String(r.result).trim() : null; };
const K = C.checks({ calc, giac });
const answer = async (e) => { const g = C.toGiac(e), r = g && await giac(g), b = r ? C.fromGiac(r) : { none: 'nothing' }; return { g: r, x: b.none ? null : b.expr, none: b.none }; };
const RIGHT = `integrate(x^2 sin(x))|integrate(\\a*x^2)|integrate(e^(\\a x) sin(\\b x))|integrate(x^\\n)|integrate(\\t^2, undefined, undefined, \\t)|integrate(1/(x^3+1))|integrate(e^x sqrt(x^2+1)+x e^x/sqrt(x^2+1))|integrate(ln(x)^2)|integrate(1/(x sqrt(x^2-1)))|integrate(ln(x-20))
1+2integrate(x^2 e^x)|integrate(x)+integrate(e^x)|3+2*limit(sin(x)/x, 0)+integrate(x^2, 0, 1)
integrate(e^(-x^2), 0, ∞)|integrate(e^(-\\a x^2), 0, ∞)|integrate(x^3/(e^x-1), 0, ∞)|integrate(ln(x)/(x^2+4), 0, ∞)|integrate(1/sqrt(x), 0, 1)|integrate(\\t^2, 0, 2, \\t)|integrate(1/(x^2+1), -∞, ∞)|integrate(x^2, 1, 0)|integrate(integrate(x y, 0, 1, x), 0, 1, y)
limit(sin(x)/x, 0)|limit(sin(\\a x)/x, 0)|limit((1+1/x)^x, ∞)|limit((1-cos(x))/x^2, 0)|limit(1/x, 0, x, 1)|limit(1/x, 0, x, -1)|limit(e^(1/x), 0, x, -1)|limit(x-ln(3e^x+1), ∞)|limit(arctan(x), -∞)|limit((x^2-4)/(x-2), 2)|limit(x ln(x), 0, x, 1)
sum(1/x^2, 1, ∞)|sum(1/x!, 0, ∞)|sum(1/(x^2+1), 0, ∞)|sum(\\k^2, 1, \\n, \\k)|sum((1/2)^x, 0, ∞)
eigenvectors([2 1; 1 3])|eigenvalues([2 1; 1 3])|partfrac(1/(x^2-1))|partfrac(\\a/(x^2-1), x)
solve(x^2=\\a)|solve(sin(x)=1/2)|dsolve(diff(y,x)=x/y)|dsolve(diff(y,x)=x y^3)|dsolve(diff(y,x)+2y=x)|dsolve(diff(y,x,2)+\\a^2 y=0)|laplace(sin(t), t, s)`.split(/[|\n]/);
// [the expression, a wrong answer (as the page has it, and Giac's text of it when it is another one)]
const WRONG = [['integrate(x^2 sin(x))', '2*cos(x)+2*x*sin(x)+x^2*cos(x)'], ['integrate(\\a*x^2)', "'a'*x^3/2", 'a*x^3/2'], ['integrate(e^(\\a x) sin(\\b x))', "exp('a'*x)*cos('b'*x)", 'exp(a*x)*cos(b*x)'],
  ['integrate(x/abs(x))', 'x'], ['integrate(sqrt(x^2))', 'x^2/2'], ['integrate(1/x)', 'ln(x)+x/10^6'], ['integrate(ln(x-20))', '(x-20)*ln(x-20)'], // (right for x > 0 only; nearly right; real only far out)
  ['1+2integrate(x^2 e^x)', null], // (what Giac says of the part: taken below)
  ['integrate(e^(-x^2), 0, ∞)', 'sqrt(pi)/3'], ['integrate(1/x^2, -1, 1)', '-2'], ['integrate(1/(x-1/2), 0, 1)', '0'], ['integrate(x^3/(e^x-1), 0, ∞)', 'pi^4/14'], ['integrate(e^(-\\a x^2), 0, ∞)', "sqrt(pi)/'a'", 'sqrt(pi)/a'], ['integrate(1/(x^2+1), 1, ∞)', '∞', '+infinity'],
  ['limit(sin(x)/x, 0)', '0'], ['limit((1+1/x)^x, ∞)', '1'], ['limit((1-cos(x))/x^2, 0)', '1/3'], ['limit(1/x, 0, x, 1)', '−∞', '-infinity'], ['limit(1/x, 0, x, 1)', '5'], ['limit((x^2-4)/(x-2), 2)', '∞', '+infinity'], ['limit(abs(x)/x, 0)', '1'], ['limit(sin(\\a x)/x, 0)', "2*'a'", '2*a'],
  ['sum(1/x^2, 1, ∞)', 'pi^2/7'], ['sum(1/x!, 0, ∞)', '3'], ['sum(1/x^2, 1, ∞)', '∞', '+infinity'], ['sum(\\k^2, 1, \\n, \\k)', "'n'^3/3", 'n^3/3'],
  ['eigenvectors([2 1; 1 3])', '[[1,1],[0,1]]'], ['eigenvalues([2 1; 1 3])', '[1,4]'], ['partfrac(1/(x^2-1))', '1/(x-1)-1/(x+1)'], ['partfrac(\\a/(x^2-1), x)', "'a'/(x-1)-'a'/(x+1)", 'a/(x-1)-a/(x+1)'],
  ['solve(x^2=\\a)', "['a',-'a']", 'list[a,-a]'], ['solve(x^2=4)', '[2,-3]'], ['dsolve(diff(y,x)=x/y)', "[√(x^2-2*'C₁'),x+1]"], ['dsolve(diff(y,x)=x/y)', "[√(2*x^2-2*'C₁'),-√(2*x^2-2*'C₁')]"], ['dsolve(diff(y,x)+2y=x)', "'C₁'*exp(-2*x)+x"], ['dsolve(diff(y,x)=x y^3)', '1/√(x^2+1)']];
const SLOW = ['limit(1/ln(x), 0, x, 1)', 'limit(ln(ln(x)), ∞)', 'limit(ln(x)^5/x, ∞)', 'limit(arctan(x)/ln(x), ∞)', 'integrate(floor(3x), 1/4, 1)', 'integrate(abs(sin(2x)-1/2), 0, pi)', 'sum(1/x^(3/2), 1, ∞)', 'integrate(1/x, 1, ∞)', 'integrate(1/ln(x), 2, 3)'];

let bad = 0;
const check = (id, ok, what, got) => { console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + what + (ok ? '' : '  ← ' + JSON.stringify(got).slice(0, 2500))); if (!ok) bad++; };
const verdict = async (e, x, g) => { try { return await K.check(e, x, g, OPTS); } catch (err) { return 'threw: ' + err.message; } };
(async () => {
  const r = [], w = [], s = [];
  for (const e of RIGHT) { const a = await answer(e); r.push([e, a.x, a.x === null ? a.none : await verdict(e, a.x, a.g)]); }
  check('CC01', r.every((q) => q[2] === 'verified'), RIGHT.length + ' right answers of Giac verified', r.filter((q) => q[2] !== 'verified'));
  for (const [e, x, g] of WRONG) if (x !== null) w.push([e, x, await verdict(e, x, g || x)]);
  // (one wrong part of an expression of several: Giac's answer of that part changed)
  const K2 = C.checks({ calc, giac: async (t) => (/^integrate\(/.test(t) ? '2*x*exp(x)+2*exp(x)+x^2*exp(x)' : giac(t)) });
  w.push(['1+2integrate(x^2 e^x)', '(a wrong part)', await K2.check('1+2integrate(x^2 e^x)', '1+2*(2*x*exp(x)+2*exp(x)+x^2*exp(x))', '', OPTS)]);
  // (a definite integral whose antiderivative of Giac's is wrong in the same way as the answer)
  const K3 = C.checks({ calc, giac: async (t) => (/^integrate\([^,]*,x\)$/.test(t) ? 'x^3' : giac(t)) });
  w.push(['integrate(x^2, 0, 1)', '1 (F = x³)', await K3.check('integrate(x^2, 0, 1)', '1', '1', OPTS)]);
  check('CC02', w.every((q) => q[2] === 'contradicted'), w.length + ' wrong answers contradicted', w.filter((q) => q[2] !== 'contradicted'));
  for (const e of SLOW) { const a = await answer(e); if (a.x !== null) s.push([e, a.x, await verdict(e, a.x, a.g)]); }
  check('CC03', s.length >= 5 && s.every((q) => q[2] === 'unknown' || q[2] === 'verified'), s.length + ' slow ones not contradicted', s);
  let seed = parseInt(opt('seed', '1'), 10) >>> 0;
  const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)], n = () => pick(['2', '3', '4', '5', '7']), f = () => pick(['x^N', 'e^(N x)', 'sin(N x)', 'cos(x/N)', 'ln(x+N)', '1/(x+N)', '1/(x^2+N)', 'sqrt(x+N)', 'arctan(N x)', 'x e^(-x/N)', '(x+1)/(x^2+N)']).replace('N', n);
  const N = parseInt(opt('n', '40'), 10), wrong = [], gone = [];
  let good = 0;
  for (let i = 0; i < N; i++) {
    const g = f() + pick(['+', '-']) + f(), e = pick(['integrate(F)', 'integrate(F, 0, 1)', 'integrate((F) e^(-x), 0, ∞)', 'limit((F)/(x^2+1), 1)', 'sum(1/(x^2+N), 1, ∞)']).replace('F', () => g).replace('N', n), a = await answer(e);
    if (a.x === null) continue;
    const v = await verdict(e, a.x, a.g), ind = /^integrate\((?!.*, )/.test(e);
    if (v === 'contradicted') gone.push([e, a.x]);
    if (v !== 'verified' || /^-?0$/.test(a.x)) continue;
    good++;
    for (const [x, t] of ind ? [['(' + a.x + ')*1.01', '(' + a.g + ')*1.01'], ['(' + a.x + ')+x/9', a.g + '+x/9']] : [['(' + a.x + ')*1.01+1/50', '0'], ['-(' + a.x + ')-1/3', '0']]) { const u = await verdict(e, x, t); if (u !== 'contradicted') wrong.push([e, x, u]); }
  }
  check('CC04', !wrong.length && !gone.length && good >= N / 3, 'random: ' + N + ', right and verified ' + good + ', their wrong ones all contradicted', { wrong: wrong.slice(0, 12), gone });
  process.exitCode = bad ? 1 : 0;
  E.end(); G.end();
})();
