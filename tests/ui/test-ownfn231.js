// QCalc 2.3.1 (OF-1): a function of one's own that has the name of a function in another language (sen, tg, ctg …), made before the app knew these names, is still the one that is called.
//   OF01 sen(x) := x + 1: sen(3), sen²(3), 2sen(3) and in the body of another function; tg 3; gone again, sen(0) is the sine
//   OF-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-ownfn231.js [--langs en,ja]
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv.find((a) => /^http/.test(a)) || 'http://127.0.0.1:8877/', k = process.argv.indexOf('--langs'), C = counter();
(async () => {
  const browser = await chromium.launch();
  for (const lang of k > 0 ? process.argv[k + 1].split(',') : ['es', 'en']) {
    const H = await open(browser, BASE, C, { lang }), bad = [];
    for (const [t, want] of [['sen(0)', '0'], ['sen(x) := x + 1', null], ['sen(3)', '4'], ['sen²(3)', '16'], ['2sen(3)', '8'], ['w(x) := sen(x)·2', null], ['w(3)', '8'], ['tg(x) := x + 1', null], ['tg(3)', '4'], ['tg 3', '4'], ['tg²(3)', '16'], ['arcsen(1) − π/2', '0']]) {
      const r = await H.calc(t); if (want !== null && r.result !== want) bad.push([t, want, r]);
    }
    C.check('OF01', lang + ' sen and tg of one\'s own', !bad.length, bad);
    await H.ctx.close();
  }
  C.check('OF--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await browser.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
