// QCalc 2.3.2 (fix/more-6g-231, EQ-1): the answer is not the question. root(−16, 4) = root(−16, 4) was a line of the history, with nothing said; √(−16) is 4i.
//   EC01 what is said, and no line; in the language of the page, with ";" where the decimal sign is a comma
//   EC02 what it says to type has the value
//   EC03 controls: the values of the same functions
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-echo231.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('EC');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [lang, numfmt, rows] of [
      ['en', 'dot', [['root(-16, 4)', 'Could not calculate: root(−16, 4) has no real value. (−16)^(1/4) gives the complex one'], ['erfinv(2)', 'Could not calculate: erfinv(2) is a point with no value'], ['arg(0)', 'Could not calculate: arg(0) is a point with no value'], ['bessely(3, 0)', 'Could not calculate: bessely(3, 0) is a point with no value'], ['binomial(-2, -3)', 'Could not calculate: no answer was found']]],
      ['ja', 'dot', [['root(-16, 4)', '計算できませんでした（root(−16, 4) に実数の値はありません。複素数の値は (−16)^(1/4) で求められます）']]],
      ['de', 'comma', [['root(-2,5; 4)', 'Konnte nicht berechnen: root(−2,5; 4) hat keinen reellen Wert. Den komplexen liefert (−2,5)^(1/4)']]]]) {
      const H = await open(browser, BASE, C, { lang, numfmt, angle: 'rad', w: 411, h: 891 });
      for (const [e, want] of rows) { const r = await H.calc(e); C.check('EC01 ' + lang, e, r.added === 0 && r.msg === want, r); }
      if (lang === 'en') for (const [id, e, want] of [['EC02', '(−16)^(1/4)', /1\.4142135623731\d* \+ 1\.4142135623731\d*i$/], ['EC03', 'root(16, 4)', /^2$/], ['EC03', 'root(-8, 3)', /^−2$/], ['EC03', '√(-16)', /^4i$/], ['EC03', 'erfinv(0.5)', /^0\.47693627620447$/], ['EC03', 'binomial(5, 2)', /^10$/], ['EC03', 'root(-16, 4)+x', /root\(−16, 4\)/]]) {
        const r = await H.calc(e); C.check(id, e, want.test(String(r.result)), r);
      }
      await H.ctx.close();
    }
  } catch (e) { C.check('EC..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('EC--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
