// QCalc 2.3.2 (fix/more-6o-232, EN-1, EN-2): English as it is said, on the page (every unit by all its names: tests/reading/english-ways.cjs, in-ways.cjs). Until 2.3.1 these were worked out by the letter, without a word.
//   EN01 2 and 1/2 cups 2.5 cups (it was 1), 1 acre in square feet 43560 ft² (903260160 in⁵), 180 cm in feet and inches, 3 x 4 12 (12x), 5 teaspoons in ml, 60 miles in 2 hours, how many feet in a mile
//   EN02 2 hours 30, 5 feet 6 are asked about; 3 for 2 is not worked out; the text stays
//   EN03 what is meant by the letter is as it was: x + 3 x 4 13x, 1 and 5 the logical and, 5 kg in cm
//   EN04 a name of the user's is that: with x = 5, 3 x 4 is 60
//   EN-- no page errors
// Usage: node tests/ui/test-english232.js <url>
const { chromium, counter, open } = require('./lib-invariants.js');
const ARGS = require('../lib/testrun.cjs');
const BASE = ARGS.base(8787), C = counter('EN'), check = C.check, flat = (t) => String(t || '').replace(/[\s\u2009\u202f\u00a0]+/g, ' ').trim();
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C, { lang: 'en', numfmt: 'dot', w: 411, h: 926 }), { page } = H;
  const all = async (l) => { const bad = []; for (const [t, want] of l) { const s = flat((await H.calc(t)).result); if (want instanceof RegExp ? !want.test(s) : s !== want) bad.push([t, s, String(want)]); } return bad; };
  const a = await all([['2 and 1/2 cups', '2.5 cups'], ['1 and 3/4 inch in mm', '44.45 mm'], ['1/2 a cup', '0.5 cup'], ['1 acre in square feet', '43560 ft²'], ['5 cubic feet in liters', /^141\.58423296 L$/], ['180 cm in feet and inches', /^5 ft \+ 10\.866/], ['3 x 4', '12'], ['10 ft x 12 ft', '120 ft²'], ['5 teaspoons in ml', '25 mL'],
    ['8 ounces in ml', '236.5882365 mL'], ['60 rpm in hz', '1 Hz'], ['60 miles in 2 hours', '30 mi/h'], ['how many feet in a mile', '5280 ft'], ['how many seconds in a day', '86400 s'], ['20 c to f', '68 °F'], ['round 3.14159 to 2 decimals', '3.14'], ['$1200 a month for a year', /^[¥$€]/], ['1 light year in km', /^9460730472580\.8 km$/]]);
  check('EN01', 'what English says is worked out', !a.length, a);
  const b = []; for (const t of ['2 hours 30', '5 feet 6', '1 hour 15', '3 for 2', '2 for $5']) { const r = await H.calc(t), left = await page.evaluate(() => document.querySelector('#expr').value); if (r.result || !String(r.msg || r.error || '') || left !== t) b.push([t, r.result, r.msg || r.error, left]); }
  check('EN02', 'two readings are asked about, a word that is no value is said', !b.length, b);
  const c = await all([['x + 3 x 4', '13x'], ['1 and 5', '1'], ['5 kg in cm', '1.27 g·m²'], ['square root of 16', '4'], ['5 squared', '25']]);
  check('EN03', 'the rest is as it was', !c.length, c);
  await H.calc('x := 5'); const d = await all([['3 x 4', '60']]); check('EN04', 'with x = 5, 3 x 4 is 60', !d.length, d);
  check('EN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 3));
  await browser.close(); console.log(C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran ' + String(e && e.message).slice(0, 300)); process.exit(1); });
