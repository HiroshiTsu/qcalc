// D-130 (the owner, 12-22; 2.2.1, fix/reading-bars-221) on the page:
//   BR01  |x| right after a root or the name of a function: √|-16| = 4, ln|-1| = 0, ∛|-27| = 3, log₂|-8| = 3, 2|-3|+1 = 7 (they were −16, −∞ …)
//   BR02  |-8|! = 40320 (the ! was left out); 5|3 stays "or", 7; none with a notice of a sign left out
//   BR03  eigenvalues([2 1; 1 3]), the matrix as the grid of cells writes it, is worked out as [[2,1],[1,3]] is (Giac was not asked, and the
//         notice named "v" alone); one it cannot be asked for is named whole
//   BR04  (NG-1 to NG-3) a factorial of a value that is not whole: min(0.5, 2)!, (1/2)!, sin(1)!, 0.5 !, and of a function of the user's; it is never "too large"
//   BR05  (SL-8) tr([1, 2; 3, 4]) gives no answer and no line in the history (tr is the engine's unit "turn"; it was a matrix of turns)
//   BR06  2||-3|-5| = 4, |2|-3|| = 6 (they were 1 and refused); |-2|-3|-4| can be read in two ways: said, with the two to type
//   BR07  (NG-11, 12, 13, 15) integrate(2x; x), gcd (12; 8) + 1 (they were −∞ and 1), 3²2log₂ 8, cosec^2 1 (stopped by a notice of a space), (3)mod 2
//   BR07  (NG-17 to NG-19) 1 000% mod 7 = 3, normdist(2, 2%, 2) = 0.12220, the derivative of x! and of the user's h(x) := x!, g(x) := 100 - x of 5%
// Run: BASE=http://127.0.0.1:PORT/ GIAC_BASE=http://127.0.0.1:PORT2/ node tests/ui/test-bars221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877), GIAC = process.env.GIAC_BASE;
const C = counter('BR');

(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, {});
    const ask = async (list) => { const got = []; for (const [e, want] of list) { const r = await H.calc(e); got.push({ e, want, result: r.result, msg: r.msg }); } return got; };
    const right = (got) => got.every((g) => g.result === g.want && !/ignored|left out|無視|抜/.test(g.msg || ''));
    const a = await ask([['√|-16|', '4'], ['ln|-1|', '0'], ['∛|-27|', '3'], ['log₂|-8|', '3'], ['2|-3|+1', '7'], ['||-3|-5|', '2']]);
    C.check('BR01', '|x| after a root or a name is its operand', right(a), a);
    const b = await ask([['|-8|!', '40320'], ['5|3', '7']]);
    C.check('BR02', '|-8|! is 40320, and 5|3 the operator "or"', right(b), b);
    await H.calc('h(x) := x + 1');
    const HALF = /^0\.8862269/, f = [['min(0.5, 2)!', HALF], ['(1/2)!', /√\(?π\)?.*2|0\.8862269/], ['0.5 !', HALF], ['sin(1)!', /0\.94304865/], ['h(0.5)!', /1\.329340/], ['h(3)!', /^24$/], ['min(3, 4)!', /^6$/]], gotF = [];
    for (const [e, want] of f) { const r = await H.calc(e); gotF.push({ e, ok: want.test(String(r.result)), result: r.result, msg: r.msg }); }
    C.check('BR04', 'a factorial of a value that is not whole, whatever makes it', gotF.every((g) => g.ok), gotF.filter((g) => !g.ok));
    const last = await H.calc('2+3'), t = await H.calc('tr([1, 2; 3, 4])');
    C.check('BR05', 'tr(…) gives no answer', last.result === '5' && !t.result && /tr/.test(t.msg || ''), t);
    const c6 = await ask([['2||-3|-5|', '4'], ['|2|-3||', '6'], ['|2|x|+1| where x = -3', '7'], ['|-1|+2|-3|', '7'], ['|2|-3|+1|', '7'], ['|2 |5.13|| 3', '30.78'], ['2||2|| - 2%', '98/25 = 3.92'], ['2 ||2|| - 2', '2'], ['||2|| ||2| - 2|', '0'], ['||[3, 4]||', '5']]), d = [];
    for (const e of ['|-2|-3|-4|', '|x|y|z|']) { const r = await H.calc(e); if (r.result || !/(?:two ways: type|auf zwei Arten lesen:|読み方が 2 つあります。) ?.*abs\(.* .*abs\(/.test(JSON.stringify(r) + await H.page.evaluate(() => document.body.innerText))) d.push({ e, r }); }
    C.check('BR06', 'one absolute value in another; bars that pair in two ways are not worked out, and the two to type are said', right(c6) && !d.length, { c6, d });
    const m7 = await ask([['integrate(2x; x)', 'x² + C'], ['gcd (12; 8) + 1', '5'], ['lcm (4; 6) + 1', '13'], ['3²2log₂ 8', '54'], ['(3)mod 2', '1'], ['3!mod 4', '2'], ['(7)rem 5', '2']]), c = await H.calc('cosec^2 1');
    C.check('BR07', '";" between the values, a number after a power, mod right after brackets, cosec^2 1', right(m7) && /1\.41228/.test(String(c.result)), { m7, c });
    await H.calc('f(x) := x!'); await H.calc('g(x) := 100 - x'); await H.calc('p(a, b) := a! b');
    const D = [['1 000% mod 7', /^3$/], ['1 389%^2', /192\.932 ?1/], ['normdist(2, 2%, 2)', /0\.122195/], ['diff(x!, x, 1, 2)', /1\.845568/], ['diff(f(x), x, 1, 2)', /1\.845568/], ['diff(p(x, 3), x, 1, 2)', /5\.5367/], ['f(3)', /^6$/], ['g(5%)', /99\.95/]], gotD = [];
    for (const [e, want] of D) { const r = await H.calc(e); gotD.push({ e, ok: want.test(String(r.result)), result: r.result, msg: r.msg }); }
    C.check('BR07', 'a number with groups and %, a percentage as a value, the derivative of a factorial', gotD.every((g) => g.ok), gotD.filter((g) => !g.ok));
    await H.ctx.close();
    if (!GIAC) C.skip('BR03', 'eigenvalues of a matrix with ";"', 'no server with Giac (GIAC_BASE): 未実施');
    else {
      const K = await open(browser, GIAC, C, {}), one = await K.calc('eigenvalues([[2,1],[1,3]])'), two = await K.calc('eigenvalues([2 1; 1 3])'), three = await K.calc('eigenvalues([2, 1; 1, 3])'), no = await K.calc('eigenvalues([2 1; 1 3 km])');
      C.check('BR03', 'eigenvalues([2 1; 1 3]) as with [[2,1],[1,3]]; one that cannot be is named whole', !!one.result && two.result === one.result && three.result === one.result && !no.result && /eigenvalues/.test(no.msg || ''), { one, two, three, no });
      await K.ctx.close();
    }
  } catch (e) {
    C.check('BR-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
