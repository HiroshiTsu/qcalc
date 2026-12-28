// (2.2.1, NG-98) Differential equations of the first order: the engine first, Giac where it leaves one as it is. Each answer is put back into its equation: its derivative at two
// points is the right side there (worked out by the engine), and y(x0) = y0. Until then dsolve(eq, 2, 1), y(1) = 2, had no answer where the engine has none (Giac was not
// asked), and was drawn and read out "y(0) = 2". A server with Giac (GIAC_BASE; tests/ci/invariants.sh starts one), else 未実施 (SKIP).
//   DS01 y(x0) = y0, x0 not 0      DS02 y(0) = y0      DS03 the general solution, its constant 0.7
//   DS04 no solution (y′ = y/x, y(0) = 2): a message, no line      DS05 drawn and read out with y(1)
// Run: BASE=http://127.0.0.1:PORT/ GIAC_BASE=http://127.0.0.1:PORT2/ node tests/ui/test-dsolve221.js
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('the server with Giac, GIAC_BASE');
const { chromium, counter, open } = require('./lib-invariants.js');
const C = counter('DS'), IDS = ['DS01', 'DS02', 'DS03', 'DS04', 'DS05'];
// [the right side of y′ = …, y0, x0, the points looked at]
const AT = [['3 - y', '2', '1'], ['3 - y', '5', '1'], ['y/x', '2', '1', ['0.5', '3']], ['x/y', '2', '1'], ['x/y', '-2', '1'], ['-x/y', '3', '4', ['1', '2.5']], ['y/x + 1', '2', '1', ['0.5', '3']], ['y^2/x', '1', '2', ['1', '3']],
  ['y (1 - y)', '0.5', '2'], ['y (1 - y)', '2', '1', ['0.8', '3']], ['y^2', '1', '1', ['0.2', '1.5']], ['e^(x - y)', '1', '1'], ['x y', '2', '1'], ['1 + y^2', '0', '1', ['0.5', '1.7']], ['2y/x + x^2', '3', '1', ['0.5', '3']],
  ['-3y/x', '5', '2', ['1', '3']], ['y ln(x)', '2', '1', ['0.5', '3']], ['y/(x+1)', '3', '1']];
const ZERO = [['5 - y', '2'], ['0.2 (20 - y)', '90'], ['x/y', '2'], ['-2y + x', '1'], ['y tan(x)', '1', '0', ['0.3', '1.2']], ['cos(x) y', '1'], ['y (1 - y)', '0.5'], ['x/(y+1)', '1']];
const FREE = ['3 - y', 'y/x', 'x/y', 'y/x + 1', 'x + y', 'y^2/x', '2 x y^2', 'x y', '3 - 2y', 'sin(x) - y'];
const at = (s, v, p) => s.replace(new RegExp(v + '(?!p)', 'g'), '(' + p + ')'); // (exp: the only name with an x in these)

(async () => {
  const browser = await chromium.launch();
  try {
    if (!process.env.GIAC_BASE) for (const id of IDS) C.skip(id, 'a differential equation of the first order', 'no server with Giac (GIAC_BASE): 未実施');
    else {
      const H = await open(browser, process.env.GIAC_BASE.replace(/\/?$/, '/'), C, {});
      const answer = async (e) => { const r = await H.calc(e); return r.added === 1 && r.result ? String(r.result).split(' ≈ ')[0] : null; };
      const holds = async (e) => { const r = await H.calc(e); return String(r.result) === 'true' ? '' : e + ' → ' + r.result + ' ' + r.msg; };
      // (a list of solutions, ±√…: each of them)
      const each = (s) => (/^\[.*\]$/.test(s) ? s.slice(1, -1).split(/ {2,}/) : [s]);
      const back = async (rhs, y0, x0, pts, bad) => {
        const eq = 'dsolve(diff(y, x) = ' + rhs + (y0 === null ? '' : ', ' + y0 + (x0 === null ? '' : ', ' + x0)) + ')', got = await answer(eq);
        if (got === null || /dsolve|solve|□/.test(got)) { bad.push([eq, got]); return; }
        for (const one of each(got)) {
          const S = '(' + one.replace(/["“'‘]?C₁["”'’]?|(?<![\p{L}])C(?![\p{L}₀-₉])/gu, '(−0.7)') + ')', w = [];
          if (y0 !== null) w.push(await holds('abs(' + at(S, 'x', x0 || '0') + ' − (' + y0 + ')) < 10^(−9)'));
          for (const p of pts) w.push(await holds('abs(diff(' + S + ', x, 1, ' + p + ') − (' + at(at(rhs, 'x', p), 'y', at(S, 'x', p)) + ')) < 10^(−9)'));
          for (const x of w) if (x) bad.push([eq, got, x]);
        }
      };
      let bad = [];
      for (const [r, y0, x0, p] of AT) await back(r, y0, x0, p || ['0.37', '1.6'], bad);
      C.check('DS01', AT.length + ' equations with y(x0) = y0: each answer put back', bad.length === 0, bad);
      bad = [];
      for (const [r, y0, , p] of ZERO) await back(r, y0, null, p || ['0.37', '1.6'], bad);
      C.check('DS02', ZERO.length + ' equations with y(0) = y0', bad.length === 0, bad);
      bad = [];
      for (const r of FREE) await back(r, null, null, ['0.37', '0.9'], bad);
      C.check('DS03', FREE.length + ' general solutions', bad.length === 0, bad);
      const none = await H.calc('dsolve(diff(y, x) = y/x, 2, 0)');
      C.check('DS04', 'y′ = y/x with y(0) = 2 has no solution: a message, no line', none.added === 0 && !!none.msg, none);
      const drawn = await H.page.evaluate(() => { const t = (e) => window.QMath.toTeX ? String((window.QMath.toTeX(e) || {}).tex || window.QMath.toTeX(e)) : ''; return [t('dsolve(diff(y, x) = y, 2, 1)'), t('dsolve(diff(y, x) = y, 2)')]; });
      C.check('DS05', 'drawn y(1) = 2, and y(0) = 2 without the third argument', /y\(1\) = 2/.test(drawn[0]) && /y\(0\) = 2/.test(drawn[1]), drawn);
      await H.ctx.close();
    }
  } catch (e) {
    C.check('DS-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
