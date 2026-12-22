// D-130 (the owner, 12-22; 2.2.1, fix/reading-bars-221) on the page:
//   BR01  |x| right after a root or the name of a function: √|-16| = 4, ln|-1| = 0, ∛|-27| = 3, log₂|-8| = 3, 2|-3|+1 = 7 (they were −16, −∞ …)
//   BR02  |-8|! = 40320 (the ! was left out); 5|3 stays "or", 7; none with a notice of a sign left out
//   BR03  eigenvalues([2 1; 1 3]), the matrix as the grid of cells writes it, is worked out as [[2,1],[1,3]] is (Giac was not asked, and the
//         notice named "v" alone); one it cannot be asked for is named whole
//   BR04  2||-3|-5| = 4, |2|-3|| = 6 (they were 1 and refused); |-2|-3|-4| can be read in two ways: said, with the two to type
// Run: BASE=http://127.0.0.1:PORT/ GIAC_BASE=http://127.0.0.1:PORT2/ node tests/ui/test-bars221.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', GIAC = process.env.GIAC_BASE;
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
    const c = await ask([['2||-3|-5|', '4'], ['|2|-3||', '6'], ['|2|x|+1| where x = -3', '7'], ['|-1|+2|-3|', '7'], ['|2|-3|+1|', '7']]), d = [];
    for (const e of ['|-2|-3|-4|', '|x|y|z|']) { const r = await H.calc(e); if (r.result || !/two ways: type .*abs\(.* or .*abs\(/.test(JSON.stringify(r) + await H.page.evaluate(() => document.body.innerText))) d.push({ e, r }); }
    C.check('BR04', 'one absolute value in another; bars that pair in two ways are not worked out, and the two to type are said', right(c) && !d.length, { c, d });
    await H.ctx.close();
    if (!GIAC) C.skip('BR03', 'eigenvalues of a matrix with ";"', 'no server with Giac (GIAC_BASE): 未実施');
    else {
      const K = await open(browser, GIAC, C, {}), one = await K.calc('eigenvalues([[2,1],[1,3]])'), two = await K.calc('eigenvalues([2 1; 1 3])'), three = await K.calc('eigenvalues([2, 1; 1, 3])'), no = await K.calc('eigenvalues([2 1; 1 3%])');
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
