// QCalc 2.6.0 (fix/left-calc-260, handoff/next-260/LEFT.md): what was known and not mended yet, with the engine:
//   LF01 1E100000 m: #1 × 3 is worked out, as ans × 3 is; exactly where the line has only numbers and units; a name in it: its decimal
//   LF02 x = 5 says nothing of a unit; c := 5 and m := 3 say what the name is no more, once; in Japanese and German too
//   LF03 x = 5 ft to cm is 152.4 cm from then on, also below an edit, saved in Lists and by a rate of exchange; 255 to hex stays 255
//   LF04 x² = 4 to % and x > 1/8 to % in per cent; #n of the line is the number
//   LF05 2^kWh2, sin(5 kg), (5 m)!: the unit is why; e^(i 30°) is a number
//   LF06 5 m is five metres with m, meter and meters all the user's   LF07 with 5 digits set, a value typed with ± keeps all of it for #n
//   LF--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-leftcalc260.js [--do 1,2,…]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8878), DO = ARGS.opt('do', '1,2,3,4,5,6,7').split(','), C = counter('LF');
(async () => {
  const b = await chromium.launch(), part = async (n, name, run) => { if (!DO.includes(n)) return; try { const [ok, d] = await run(); C.check('LF' + n.padStart(2, '0'), name, ok, d); } catch (e) { C.check('LF' + n.padStart(2, '0'), name, false, String(e.stack).slice(0, 500)); } };
  const page = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, settings: { natural: false } }, o)); await sleep(700); return H; };
  const lines = async (H) => ((await H.kept(['history'])).history || []).sort((a, c) => a.n - c.n);
  const now = (H) => H.page.evaluate(() => { const q = (i) => document.getElementById(i); return { p: q('preview').textContent, msg: q('msg').textContent }; });
  // = on e: what the line answers, or what is said under the field
  const eq = async (H, e) => {
    const was = (await lines(H)).length; await H.page.locator('#expr').fill(e); await sleep(250); await H.page.locator('#expr').press('Enter');
    for (let i = 0; i < 100; i++) { await sleep(100); if ((await lines(H)).length > was || (await H.page.evaluate(() => document.getElementById('msg').className.includes('error')))) break; }
    await sleep(500); const l = await lines(H), s = await now(H); return l.length > was ? { is: String(l[l.length - 1].result), msg: s.msg, seen: s.p } : { is: '', msg: s.msg };
  };
  const all = async (H, rows) => { const bad = []; for (const [e, want, said] of rows) { const r = await eq(H, e); if ((want instanceof RegExp ? !want.test(r.is) : want !== undefined && r.is !== want) || (said instanceof RegExp ? !said.test(r.msg) : said !== undefined && r.msg !== said)) bad.push([e, r, String(want), String(said)]); } return bad; };
  await part('1', 'a big answer with a unit', async () => {
    const H = await page({}), bad = await all(H, [['1E100000 m', '1E100000 m'], ['#1 × 3', '3E100000 m'], ['ans × 3', '9E100000 m'], ['#1 / 10^99999', '10 m'], ['3^200000 m', /^1\.78214867681232E95424 m$/], ['#5 / 3^199999 m', '3'], ['m := 7', '7'], ['#5 / 3^199999', '3 m'], ['a := 3', '3'], ['a^200000 kg', /E95427 g$/], ['#10 × 2', /^3\.564297353625\d*E95427 g$/]]);
    const seen = (await eq(H, '1E100000 kg')).seen; await H.ctx.close(); return [!bad.length && seen.startsWith('='), { bad, seen }];
  });
  await part('2', 'what a name is no more', async () => {
    const H = await page({}), bad = await all(H, [['x = 5', '5', ''], ['n := 2', '2', ''], ['a := 4', '4', ''], ['rate := 3', '3', ''], ['c := 5', '5', 'c is 5 until you delete it, not the speed of light'], ['c := 6', '6', ''], ['m := 3', '3', 'm is 3 until you delete it, not the unit meter'], ['G = 9.8', '9.8', /gravitational constant/], ['km := 2', '2', /not the unit kilometer$/]]);
    await H.ctx.close();
    for (const [lang, c, m] of [['ja', 'c は、削除するまで「光の速さ」ではなく 5 になります', 'm は、削除するまで単位の「メートル」ではなく 3 になります'], ['de', 'c ist 5, bis du es löschst, nicht die Lichtgeschwindigkeit', 'm ist 3, bis du es löschst, nicht die Einheit Meter']]) { const P = await page({ lang }); bad.push(...await all(P, [['x = 5', '5', ''], ['c := 5', '5', c], ['m := 3', '3', m]])); await P.ctx.close(); }
    return [!bad.length, bad];
  });
  await part('3', 'the unit that a name was given', async () => {
    const H = await page({}), bad = await all(H, [['x = 5 ft to cm', '152.4 cm'], ['x × 2', '3.048 m'], ['x', '1.524 m'], ['q := 90 km/h to m/s', '25 m/s'], ['q × 2', '50 m/s'], ['w := 10 kg to lb', /lb/], ['w × 2', /^44 lb/], ['v := 255 to hex', '0xFF'], ['v + 1', '256'], ['usd := 1000 JPY to USD', /^\$/], ['usd × 2', /^\$/], ['x = 2 m', '2 m'], ['x × 2', '4 m']]);
    await H.ctx.close(); return [!bad.length, bad];
  });
  await part('4', 'solutions in per cent', async () => {
    const H = await page({}), bad = await all(H, [['x^2 = 4 to %', 'x = 200% or x = −200%'], ['#1 × 3', '[6  −6]'], ['x > 1/8 to %', 'x > 12.5%'], ['x^2 = 4 to hex', 'x = 0x2 or x = −0x2'], ['x^2 = 4 m^2 to cm', 'x = 200 cm or x = −200 cm'], ['1/8 to %', /12\.5%/]]);
    const e = (await lines(H))[0].expr; await H.ctx.close(); return [!bad.length && /to %$/.test(e), { bad, e }];
  });
  await part('5', 'why there is no answer', async () => {
    const H = await page({}), no = (w) => new RegExp('^Could not calculate: .*' + w), bad = await all(H, [['2^kWh2', '', no('exponent has a unit \\(kWh2\\)')], ['2^(3 m)', '', no('exponent has a unit \\(3 m\\)')], ['sin(5 kg)', '', no('sin needs a plain number, and 5 kg has a unit')], ['(5 m)!', '', no('! needs')], ['2^100000000000', '', no('too large')],
      ['2^3 m', '8 m', ''], ['atan(3 m/4 m)', /0\.6435/], ['sin(30°)', /0\.5/], ['x^m', 'x^m'], ['e^(i 30°)', /^0\.866025403784439 \+ 0\.5i$/], ['e^(30°)', /^1\.68809/],
      ['w := 5 kg', '5 kg'], ['2^w', '', no('exponent has a unit \\(w = 5 kg\\)')], ['e^w', '', no('exponent has a unit')], ['sin(w)', '', no('w = 5 kg has a unit')], ['6 m', '6 m'], ['2^ans', '', no('exponent has a unit \\(ans = 6 m\\)')], ['2^(w/w)', '2']]);
    await H.ctx.close(); return [!bad.length, bad];
  });
  await part('6', 'five metres', async () => {
    const H = await page({}), bad = await all(H, [['5 m', '5 m'], ['m := 3'], ['meter := 4'], ['meters := 6'], ['#1 × 2', '10 m'], ['metre := 7'], ['metres := 8'], ['#1 × 2', '10 m'], ['5 m × 1', '15']]); await H.ctx.close(); return [!bad.length, bad];
  });
  await part('7', 'all of a value with ±, 5 digits set', async () => {
    const H = await page({ settings: { natural: false, precision: 5 } }), bad = await all(H, [['5.123456±0.000001', '5.1235'], ['#1 × 3 − 15.37', /^0\.000368/]]); await H.ctx.close(); return [!bad.length, bad];
  });
  C.check('LF--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
