// QCalc 2.3.2 (fix/more-6n-232): the unit an answer is shown in (US-1), and a price for an amount times an amount (PA-1), on the page (every unit of the list: tests/reading/unit-shown.cjs).
//   US01 what is worked out stays in the unit that was typed: 1500 kcal × 7 10500 kcal (it was 10500000 cal_th), 1200 W × 3 h 3.6 kWh (12.96 MJ), 1 qt × 3 3 qt; ans and a name of the user's too
//   US02 the answer that is shown, typed again, is the same value
//   US03 money for something: 25円/kWh ×2 is in kWh and not in €/GJ, $20 × 8 hours in hours
//   PA01 in the ten languages, a price for an amount × an amount of the same kind is money
//   PA02 what has two readings is asked about: 3キロ, 1小時1200元 (元 alone is the TWD in the Chinese of Taiwan, BR-1), グラム200円, an integral with one limit; the text stays
//   US-- no page errors
// Usage: node tests/ui/test-unitshown232.js <url>
const { chromium, counter, open } = require('./lib-invariants.js');
const ARGS = require('../lib/testrun.cjs');
const BASE = ARGS.base(8787), C = counter('US'), check = C.check, flat = (t) => String(t || '').replace(/[\s\u2009\u202f\u00a0]+/g, ' ').trim();
const PRICE = { en: ['1 hour $20 × 8 hours', '1 kg $5 × 3 kg'], ja: ['1時間1000円 × 8時間', '100グラム200円 × 350グラム', 'キロ500円 × 3キロ', '100円 × 3個'], ko: ['1시간 10000원 × 8시간', '500원 × 3개'], 'zh-TW': ['1公斤500台幣 × 3公斤'], de: ['1 Stunde 50 Euro × 8 Stunden'], es: ['el kilo a 5 euros × 3 kilos'], fr: ['le kilo à 5 euros × 3 kilos'], it: ['al chilo 5 euro × 3 chili'], 'pt-BR': ['o quilo 5 reais × 3 quilos'], id: ['sejam 50000 rupiah × 8 jam'] };
const TWO = { ja: ['3キロ', '100元', 'グラム200円', '∫(x^2, 1)', '1時間1200円'], 'zh-TW': ['1小時1200元', '3公斤500元'], en: ['integrate(x^2, 0)', '1 kg 5 dollars + 2 kg 3 dollars'] };
(async () => {
  const browser = await chromium.launch();
  for (const lang of Object.keys(PRICE)) {
    const H = await open(browser, BASE, C, { lang, numfmt: 'dot', w: 411, h: 926 }), { page } = H, bad = [], two = [];
    if (lang === 'en') {
      const L = [['1500 kcal × 7', '10500 kcal'], ['1200 W × 3 h', '3.6 kW·h'], ['1 qt × 3', '3 qt'], ['8 h × 5', '40 h'], ['30 cm × 20 cm × 10 cm', '6000 cm³'], ['50 N m + 20 N m', '70 N·m'], ['5 μCi × 3', '15 μCi'], ['2000 mAh × 3.7 V', '7.4 W·h'], ['500 mg / 5 mL', '100 mg/mL'], ['512 MiB × 2', '1024 MiB'], ['500 kcal', '2.092 MJ'], ['5 kcal to J', '20920 J']], w = [], again = [];
      for (const [t, want] of L) { const s = flat((await H.calc(t)).result), b = flat((await H.calc(s + ' to base')).result), a = flat((await H.calc('(' + t.replace(/ to .*/, '') + ') to base')).result); if (s !== want) w.push([t, s, want]); if (!a || a !== b) again.push([t, s, a, b]); }
      await H.calc('a := 5 cup'); await H.calc('250 kcal × 2'); const own = [flat((await H.calc('ans + 100 kcal')).result), flat((await H.calc('a × 2')).result)];
      check('US01', 'worked out in the unit that was typed', !w.length && own[0] === '600 kcal' && own[1] === '10 cups', [w.slice(0, 4), own]);
      check('US02', 'the answer typed again is the same value', !again.length, again.slice(0, 4));
      const m = []; for (const [t, re] of [['25 JPY/kWh × 2', /(?<!€)\/\(kW·h\)$/], ['$20 × 8 hours', /h·[$¥€]|[$¥€]·h/], ['$5/lb × 3 lb', /^[$¥€]/]]) { const s = flat((await H.calc(t)).result); if (!re.test(s) || (/JPY/.test(t) && /€/.test(s))) m.push([t, s]); }
      check('US03', 'money for something, by the units that were typed', !m.length, m);
    }
    for (const t of PRICE[lang]) { const r = await H.calc(t), s = flat(r.result); if (!/^[^\d\s]{1,3} ?[\d.]+$|^[\d.]+ ?(?:[A-Z]{3}|\p{Sc})$/u.test(s)) bad.push([t, s, r.msg || r.error]); }
    check('PA01', lang + ': a price for an amount × an amount is money', !bad.length, bad);
    for (const t of TWO[lang] || []) { const r = await H.calc(t), left = await page.evaluate(() => document.querySelector('#expr').value); if (r.result || !String(r.msg || r.error || '').length || left.replace(/¥/g, '円') !== t) two.push([t, r.result, r.msg || r.error, left]); }
    if (TWO[lang]) check('PA02', lang + ': two readings are asked about', !two.length, two);
    await page.close();
  }
  check('US--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 3));
  await browser.close(); console.log(C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran ' + String(e && e.message).slice(0, 300)); process.exit(1); });
