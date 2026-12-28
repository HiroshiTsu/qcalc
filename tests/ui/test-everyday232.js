// QCalc 2.3.2 (fix/more-6p-232, SD-1, SD-2, EV-1): the questions of every day and the angles in words, on the page (all of them in ten languages: tests/reading/everyday-ways.cjs, angle-words.cjs).
//   ED01 sin30度, sin 30 degrees, sen 30 grados 0.5 in degrees and in radians (0.5°, −0.988° in 2.3.1), and no note on radians; 30度15分 30.25° (450 min·°)
//   ED02 sum of 1 to 100 5050 (101 in 2.3.1), 9:15 to 17:45 8 h 30 min (0.52), √4 million 2000 (2000000), what percent of 200 is 50, log base 2 of 8, dos tercios de 90, 50は200の何%, 180 cm en pies y pulgadas … (all were stopped)
//   ED03 $100 for 4 people, 1000円の消費税10% are asked about; sin(30) deg, sin 1/2 deg are not worked out; the text stays
//   ED-- no page errors
// Usage: node tests/ui/test-everyday232.js <url>
const { chromium, counter, open } = require('./lib-invariants.js');
const ARGS = require('../lib/testrun.cjs');
const BASE = ARGS.base(8787), C = counter('ED'), check = C.check, flat = (t) => String(t || '').replace(/[\s\u2009\u202f\u00a0]+/g, ' ').trim();
const ANGLES = { ja: [['sin30度', '1/2 = 0.5'], ['cos60度', '1/2 = 0.5'], ['tan45度 + 1', '2'], ['30度15分', '30.25°']], en: [['sin 30 degrees', '1/2 = 0.5'], ['2 sin 30 deg', '1']], es: [['sen 30 grados', '1/2 = 0.5']], ko: [['sin 30도', '1/2 = 0.5']], 'zh-TW': [['sin30度', '1/2 = 0.5']] };
const SAID = { en: [['what percent of 200 is 50', '25%'], ['log base 2 of 8', '3'], ['gcd of 12 and 18', '6'], ['50 out of 200', /0\.25$/], ['sum of 1 to 100', '5050'], ['9:15 to 17:45', '8 h + 30 min'], ['half of 3/4 cup in ml', '90 mL'], ['√4 million', '2000']], es: [['dos tercios de 90', '60'], ['cuántos metros son 5 kilómetros', '5000 m'], ['180 cm en pies y pulgadas', /^5 ft \+ 10\.866/]], ja: [['50は200の何%', '25%'], ['12と18の最大公約数', '6'], ['小さじ5をmlに', '25 mL'], ['5000円から20%オフ', /4000/]], de: [['zwei Drittel von 90', '60']], ko: [['200 중 50은 몇 %', '25%']], 'zh-TW': [['50是200的百分之幾', '25%']] };
const STOP = { en: ['$100 for 4 people', 'sin(30) deg', 'sin 1/2 deg'], ja: ['1000円の消費税10%'] };
(async () => {
  const browser = await chromium.launch();
  const all = async (D, settings) => { const bad = []; for (const [lang, l] of Object.entries(D)) { const H = await open(browser, BASE, C, Object.assign({ lang, numfmt: 'dot', w: 411, h: 926 }, settings ? { settings } : {})); for (const [t, want] of l) { const r = await H.calc(t), s = flat(r.result); if ((want instanceof RegExp ? !want.test(s) : s !== want) || (settings && /RAD/.test(String(r.msg)))) bad.push([lang, t, s, String(r.msg || r.error || '').slice(0, 80)]); } await H.ctx.close(); } return bad; };
  const a = (await all(ANGLES, { angle: 'deg' })).concat(await all(ANGLES, { angle: 'rad' })); check('ED01', 'the unit of an angle is of the angle, in degrees and in radians', !a.length, a);
  const b = await all(SAID); check('ED02', 'the questions of every day are worked out', !b.length, b);
  const c = []; for (const [lang, l] of Object.entries(STOP)) { const H = await open(browser, BASE, C, { lang, numfmt: 'dot', w: 411, h: 926 }); for (const t of l) { const r = await H.calc(t), left = await H.page.evaluate(() => document.querySelector('#expr').value); if (r.result || !String(r.msg || r.error || '') || left.replace('¥', '円') !== t) c.push([t, r, left]); } await H.ctx.close(); }
  check('ED03', 'two readings are asked about, what cannot be meant is not worked out', !c.length, c);
  check('ED--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 3));
  await browser.close(); console.log(C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran ' + String(e && e.message).slice(0, 300)); process.exit(1); });
