// (2.2.1, CA-1 to CA-8 of handoff/reviews/qcalc-impl-all.md, the owner's decision of 12-22 10:15) What the page answers with Giac means what
// was typed, as the calculation engine reads it (cas.js reads the expression into a tree; tests/cas-text/engines.cjs compares the two
// engines), and a transform of Giac that is not its integral is not shown. A server with Giac (GIAC_BASE), else 未実施 (SKIP).
//   GT01 laplace(5!!*t, t, s) = 15/s² (was 6.69E198/s²)          GT02 laplace(t/2pi, t, s) = 1/(2πs²) (was π/(2s²))
//   GT03 laplace(round(-2.5)*t, t, s) = −3/s² (was −2/s²)        GT04 laplace(1.23456789012345678901*t, t, s): the digits of the setting (was 12, as a fraction)
//   GT05 solve(x! = 6, x): never an inequality (was x < 6 or x > 6)
//   GT06 laplace(√t, t, s), laplace(1/(t^2+1), t, s): Giac's wrong answers (0, …) not shown, the message of the check
//   GT08 2laplace(t, t, s) = 2/s² (was units multiplied)
//   GT09 no variable written, y, k or t: π²/12, π²/6, π²/6, π/2, √π (were ln(y + 1)/y, +∞, +∞, +∞)
//   GT10 y := 3: sum(1/(y*z^2), 1, ∞) is no sum over y; sum(y*z^2, 1, 5) = 165
//   GT07 (controls) laplace(t, t, s), laplace(sin(t), t, s), eigenvalues of 3 × 3 decimals, partfrac: answered as before
// Run: BASE=http://127.0.0.1:PORT/ GIAC_BASE=http://127.0.0.1:PORT2/ node tests/ui/test-giactext221.js
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('the server with Giac, GIAC_BASE');
const { chromium, counter, open } = require('./lib-invariants.js');
const C = counter('GT');
(async () => {
  const browser = await chromium.launch();
  try {
    if (!process.env.GIAC_BASE) {
      for (let i = 1; i <= 10; i++) C.skip('GT' + String(i).padStart(2, '0'), 'what Giac is asked', 'no server with Giac (GIAC_BASE): 未実施');
    } else {
      const H = await open(browser, process.env.GIAC_BASE, C, {});
      const flat = (r) => String(r.result || '').replace(/[\s×']/g, '').replace(/,/g, '.');
      const one = async (id, e, what, ok) => { const r = await H.calc(e); C.check(id, e + ': ' + what, ok(flat(r), r), r); };
      await one('GT01', 'laplace(5!!*t, t, s)', '15/s²', (t) => /^15\/s²/.test(t));
      await one('GT02', 'laplace(t/2pi, t, s)', '1/(2πs²)', (t) => /^1\/\(2πs²\)|^1\/\(2s²π\)/.test(t));
      await one('GT03', 'laplace(round(-2.5)*t, t, s)', '−3/s²', (t) => /^[−-]3\/s²/.test(t));
      await one('GT04', 'laplace(1.23456789012345678901*t, t, s)', '1.23456789012346/s²', (t) => /^≈?1\.23456789012346\/s²/.test(t));
      await one('GT05', 'solve(x! = 6, x)', 'no inequality', (t, r) => !/[<>]/.test(t) && (r.added === 0 ? !!r.msg : /3/.test(t)));
      for (const [k, e] of [['a', 'laplace(sqrt(t), t, s)'], ['b', 'laplace(1/(t^2+1), t, s)']]) await one('GT06' + k, e, 'not shown, the message of the check', (t, r) => r.added === 0 && String(r.msg).trim() === H.L('t.could-not-calculate-the.475df4'));
      await one('GT08', '2laplace(t, t, s)', '2/s²', (t) => /^2\/s²/.test(t));
      // ((GT-a of handoff/reviews/qcalc-impl2-221e.md) no variable written, another letter than x: x was taken, and in the check too)
      for (const [k, e, re] of [['a', 'integrate(ln(1+y)/y, 0, 1)', /^π²\/12/], ['b', 'sum(1/y^2, 1, ∞)', /^π²\/6/], ['c', 'sum(1/\\k^2, 1, ∞)', /^π²\/6/], ['d', 'integrate(sin(y)/y, 0, ∞)', /^π\/2/],
        ['e', 'integrate(e^(-\\t^2), -∞, ∞)', /^√\(?π/]]) await one('GT09' + k, e, String(re), (t) => re.test(t));
      // (y has a value: for the engine the variable is z, or none. Until then +∞ and π²/6 as if y were free)
      await one('GT10a', 'y := 3', '3', (t) => /^3/.test(t));
      await one('GT10b', 'sum(1/(y*z^2), 1, ∞)', 'not +∞ over y', (t) => !/∞\s*$/.test(t.split('|')[0].trim()) || /[Σz]/.test(t));
      await one('GT10c', 'sum(y*z^2, 1, 5)', '165', (t) => /^165/.test(t));
      await one('GT07a', 'laplace(t, t, s)', '1/s²', (t) => /^1\/s²/.test(t));
      await one('GT07b', 'laplace(sin(t), t, s)', '1/(s²+1)', (t) => /^1\/\(s²\+1\)/.test(t));
      await one('GT07c', 'eigenvalues([[1.5, 2, 0], [2, 3.1, 1], [0, 1, 2]])', 'three values', (t) => /4\.7133/.test(t) && /1\.9088/.test(t));
      await one('GT07d', 'partfrac(1/(x^2-1), x)', 'two fractions', (t) => /^1\/\(2x[−-]2\)[−-]1\/\(2x\+2\)/.test(t));
      await H.ctx.close();
    }
  } catch (e) {
    C.check('GT-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally { await browser.close(); C.done(); }
})();
