// (2.2.1, NG-62) The user's own functions and variables with Giac, and Giac's infinity without a sign, on the page. Until then: integrate(f(x), 1, 2)
// with f(x) := x! + x was 3/2 f, integrate(q e^(-x), 0, ∞) with q := √2 was 'q', sum(k^n, 0, ∞, n) with k := -3 (it diverges) 1/(1 − 'k'),
// limit(1/x, 0) and sum(-3^n, 0, ∞, n) +∞; nothing was said. A server with Giac (GIAC_BASE; tests/ci/invariants.sh starts one), else 未実施 (SKIP).
//   GW01 functions: with a letter of another name, one of another function, two arguments, with a variable of the user's in it
//   GW02 variables: √2, −3, 1/2; GW06 the variable of the integral has a value of its own (x := 5)
//   GW03 f(x) := x! + x: no letter f in an answer (and no ∫ left undone before the decimal, NG-131)
//   GW04 degrees: a sin in f is found: no answer for radians
//   GW05 infinities: −∞, +∞, no value; the two sides of a limit
// Run: BASE=http://127.0.0.1:PORT/ GIAC_BASE=http://127.0.0.1:PORT2/ node tests/ui/test-giacown221.js
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('the server with Giac, GIAC_BASE');
const { chromium, counter, open } = require('./lib-invariants.js');
const C = counter('GW'), IDS = ['GW01', 'GW02', 'GW03', 'GW04', 'GW05', 'GW06'];
const flat = (r) => (r.result === null || r.result === undefined ? null : String(r.result).split(' ≈ ')[0].replace(/[\s'’]/g, ''));

(async () => {
  const browser = await chromium.launch();
  try {
    if (!process.env.GIAC_BASE) for (const id of IDS) C.skip(id, 'the user\'s own with Giac', 'no server with Giac (GIAC_BASE): 未実施');
    else {
      const run = async (id, name, settings, defs, rows) => {
        const H = await open(browser, process.env.GIAC_BASE.replace(/\/?$/, '/'), C, { settings }), got = [];
        for (const d of defs) { const r = await H.calc(d); if (r.added !== 1) got.push([d, 'not defined', r]); }
        for (const [e, want, said] of rows) { const r = await H.calc(e), a = flat(r); if (a !== want || (said && !String(r.msg).includes(said))) got.push([e, a, r.msg, want]); }
        C.check(id, name, got.length === 0, got);
        await H.ctx.close();
      };
      await run('GW01', 'functions of the user\'s own', {}, ['a(t) := t² + 1', 'b(x) := a(x) + a(2x)', 'd(x, y) := x - 2y', 'c := 2', 'p(x) := c x² + y', 'r(x) := sin(x)'], [
        ['laplace(a(t), t, s)', '1/s+2/s³'], ['laplace(b(t), t, s)', '2/s+10/s³'], ['integrate(b(x) e^(-x), 0, ∞)', '12'], ['laplace(d(t, t²), t, s)', '1/s²−4/s³'],
        ['integrate(p(y) e^(-y), 0, ∞, y)', '5'], ['laplace(p(t), t, s)', 'y/s+4/s³'], ['laplace(r(t), t, s)', '1/(s²+1)'], ['eigenvalues([a(1), 1; 1, 2])', '[13]']]);
      await run('GW02', 'variables of the user\'s own', {}, ['q := sqrt(2)', 'k := -3', 'h := 1/2'], [
        ['integrate(q e^(-x), 0, ∞)', '√(2)'], ['laplace(q t, t, s)', '√(2)/s²'], ['integrate(e^(-k x), 0, ∞)', '+∞'], ['sum(k^n, 0, ∞, n)', null], ['sum(h^x, 0, ∞)', '2'], ['integrate(x^(-h), 0, 1)', '2']]);
      await run('GW06', 'the variable of the integral has a value', {}, ['x := 5'], [['integrate(e^(-x), 0, ∞, x)', '1'], ['laplace(x t, t, s)', '5/s²'], ['integrate(1/x, -1, 1, x)', null]]);
      await run('GW03', 'f(x) := x! + x', {}, ['f(x) := x! + x'], [['integrate(f(x), 1, 2)', '2.88528138214665'], ['integrate(f(t), t)', null], ['f(3)', '9']]);
      await run('GW04', 'degrees', { angle: 'deg' }, ['r(x) := sin(x)', 'h(x) := r(x)'], [['laplace(r(t), t, s)', null], ['laplace(h(t), t, s)', null]]);
      await run('GW05', 'infinities', {}, [], [['limit(1/x, 0)', null, '−∞'], ['limit(1/(x-2), 2)', null, '+∞'], ['limit(1/x², 0)', '+∞'], ['limit(1/x, 0, x, -1)', '−∞'], ['sum(-3^n, 0, ∞, n)', '−∞'],
        ['sum(3^n, 0, ∞, n)', '+∞'], ['sum((-3)^n, 0, ∞, n)', null], ['sum(1/n, 1, ∞, n)', '+∞'], ['product(n, 1, ∞, n)', '+∞']]);
    }
  } catch (e) {
    C.check('GW-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
