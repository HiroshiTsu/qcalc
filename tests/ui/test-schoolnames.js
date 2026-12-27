// QCalc, after 2.3.1 (feature/next-12, items 12 and 13 of QUEUE-231): the functions of the lower school by their names in other languages, and the times of two places.
//   SN01 mcd(12, 8), MCM(4; 6), ggT, kgV, raíz(9), máx(3, 4) … are worked out in every language of the app, choose(5, 2) too (the page asked the engine for "choose")
//   SN02 raíz(8, 3) and mcd(12) are said to be no functions; 5 mcm stays the unit
//   SN03 now to CST: both ways to write it, and each of them works
//   SN04 mcd(x, y) := x + 2y of one's own: mcd(12, 8) is 28
//   SN-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-schoolnames.js [--langs en,ja]
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv.find((a) => /^http/.test(a)) || 'http://127.0.0.1:8877/', k = process.argv.indexOf('--langs'), C = counter();
(async () => {
  const browser = await chromium.launch();
  for (const lang of k > 0 ? process.argv[k + 1].split(',') : ['en', 'es', 'fr', 'de']) {
    const H = await open(browser, BASE, C, { lang }), said = {}, bad = [];
    for (const [t, want] of [['mcd(12, 8)', '4'], ['MCM(4; 6)', '12'], ['pgcd(12, 18)', '6'], ['ppcm(4, 6)', '12'], ['ggT(12, 8)', '4'], ['kgV(4, 6)', '12'], ['mdc(12, 8)', '4'], ['mmc(4, 6)', '12'], ['FPB(12, 8)', '4'], ['KPK(4, 6)', '12'], ['raíz(9)', '3'], ['Wurzel(16)', '4'], ['máx(3, 4)', '4'], ['choose(5, 2)', '10']]) { const r = await H.calc(t); if (r.result !== want) bad.push([t, r]); }
    C.check('SN01', lang + ' the names of the school', !bad.length, bad);
    for (const t of ['raíz(8, 3)', 'mcd(12)', 'now to CST']) said[t] = await H.calc(t);
    const unit = await H.calc('5 mcm');
    C.check('SN02', lang + ' a root of two values, a divisor of one, the unit', said['raíz(8, 3)'].added === 0 && /raíz/.test(said['raíz(8, 3)'].msg) && said['mcd(12)'].added === 0 && /mm²/.test(unit.result), [said, unit]);
    const cst = said['now to CST'], a = await H.calc('now to utc-6'), b = await H.calc('now to utc+8');
    C.check('SN03', lang + ' now to CST', cst.added === 0 && /utc-6.*utc\+8/.test(cst.msg) && /-06:00/.test(a.result) && /\+08:00/.test(b.result), [cst, a, b]);
    await H.calc('mcd(x, y) := x + 2y'); const own = await H.calc('mcd(12, 8)');
    C.check('SN04', lang + ' mcd of one\'s own is called', own.result === '28', own);
    await H.ctx.close();
  }
  C.check('SN--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await browser.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
