// QCalc 2.1.0 (fix/int-fields; ChatGPT's fifth review of 12-13, R5-07 and J5-05 as D-038 adopts it) The boxes of a count in the tools
// of money and trading (people, shares, a trading unit, days), on the page (the tools are JavaScript: no engine in their answers).
//   IF01 (R5-07) a fraction near 0 is not a whole number: "0.0000000001" shares in the average cost (a buy "100 0.0000000001" was
//        "0 shares"), the cost of carry (with 36,500 at 1 % for 1 day it was 10,000,000,000 a share), the profit and loss, the margin,
//        the trading unit of the position size; "100.0000000001" shares held: refused with the box marked
//   IF02 (R5-07) a whole number only as typed: "100.00000000000001" shares (17 digits, the same double as 100) refused
//   IF03 (R5-07) whole numbers as before: 100, 100.0, 1,000, 100株, 1万 shares; the buys "1000 100 / 900 200" (300 shares); 3 people;
//        the shares of a foreign stock may be a fraction (0.5, odd lots)
//   IF04 (J5-05) a % or 割 in a box of a count is refused with its own message: people "3割" (it was 30 people, 1,000 → 100 each) and
//        "30%"; shares "3割"; the trading unit "1割"; days "3割" (the cost of carry, the date tool); the shares of a foreign stock "3割";
//        a buy "1000 3割" (the line refused)
//   IF05 (J5-05) the boxes where 割 and % belong as before: a discount "3割" (1,000 → 700), a fee "0.1%"
//   IF06 (J5-05) the message in English and German
//   IF--  no page errors
// Usage: node tests/ui/test-intfields210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  const at = async (tool, vals) => { await H.tool(tool); return H.fill(vals); };
  const refused = (r, k) => !!r.msg && (!k || r.bad.includes(k)) && !r.rows.some((q) => q.value);
  const pnl = (n, more) => at('pnl', Object.assign({ buy: '1000', sell: '1200', n, feeBuy: '', feeSell: '', account: 'taxed', tax: '20.315' }, more || {}));
  const tiny = '0.0000000001';
  // IF01
  const f1 = {
    avg: await at('avgcost', { mode: 'avg', buys: '100 ' + tiny, fees: '' }),
    carry: await at('carry', { kind: 'interest', amount: '36500', rate: '1', days: '1', basis: '365', n: tiny }),
    pnl: await pnl(tiny),
    margin: await at('margin', { cash: '1000000', coll: '', side: 'long', entry: '1000', n: tiny, now: '900', cost: '', th: '20' }),
    lot: await at('possize', { capital: '3000000', risk: '1', entry: '1000', stop: '950', tp: '', lot: tiny }),
    held: await at('avgcost', { mode: 'target', n0: '100.0000000001', a0: '1000', goal: '900', find: 'n', p: '800', lot: '' })
  };
  const brief = (o) => Object.fromEntries(Object.entries(o).map(([k, r]) => [k, r.msg || (r.rows.find((q) => q.value) || {}).value || '']));
  check('IF01', '(R5-07) 0.0000000001 shares (average, carry, P&L, margin), a trading unit of 0.0000000001, 100.0000000001 shares held: refused',
    refused(f1.avg, 'buys') && refused(f1.carry, 'n') && refused(f1.pnl, 'n') && refused(f1.margin, 'n') && refused(f1.lot, 'lot') && refused(f1.held, 'n0'), brief(f1));
  // IF02
  const f2 = await pnl('100.00000000000001');
  check('IF02', '(R5-07) 100.00000000000001 shares (the double of 100) refused', refused(f2, 'n'), brief({ f2 }));
  // IF03
  const f3 = {};
  for (const n of ['100', '100.0', '1,000', '100株', '1万']) f3[n] = await pnl(n);
  const buys = await at('avgcost', { mode: 'avg', buys: '1000 100\n900 200', fees: '' });
  const split3 = await at('split', { total: '10000', n: '3', unit: '100' });
  const fxHalf = await at('fxstock', { cur: 'USD', price: '150', n: '0.5', rate: '150', bought: '', boughtRate: '' });
  const ok = (r) => !r.msg && r.rows.some((q) => q.value);
  check('IF03', '(R5-07) 100, 100.0, 1,000, 100株, 1万 shares; the buys 300 shares; 3 people; 0.5 shares of a foreign stock: as before',
    Object.values(f3).every(ok) && ok(buys) && buys.rows.some((q) => /300/.test(q.value)) && ok(split3) && ok(fxHalf),
    Object.assign(brief(f3), { buys: brief({ buys }).buys, split: brief({ split3 }).split3, fx: brief({ fxHalf }).fxHalf }));
  // IF04
  const count = /は .+ のような数で書いてください（% や「割」は使えません）/;
  const f4 = {
    people: await at('split', { total: '3000', n: '3割', unit: '1' }),
    people30: await at('split', { total: '3000', n: '30%', unit: '1' }),
    shares: await pnl('3割'),
    lot: await at('possize', { capital: '3000000', risk: '1', entry: '1000', stop: '950', tp: '', lot: '1割' }),
    carryDays: await at('carry', { kind: 'interest', amount: '36500', rate: '1', days: '3割', basis: '365', n: '' }),
    dateDays: await at('date', { mode: 'after', d1: '2026-12-13', n: '3割' }),
    fx: await at('fxstock', { cur: 'USD', price: '150', n: '3割', rate: '150', bought: '', boughtRate: '' })
  };
  const line = await at('avgcost', { mode: 'avg', buys: '1000 3割', fees: '' });
  check('IF04', '(J5-05) people 3割 and 30%, shares 3割, a trading unit 1割, days 3割 (carry, date), a foreign stock\'s shares 3割: refused with the message of a count; a buy "1000 3割" refused',
    refused(f4.people, 'n') && refused(f4.people30, 'n') && refused(f4.shares, 'n') && refused(f4.lot, 'lot') && refused(f4.carryDays, 'days') && refused(f4.dateDays, 'n') && refused(f4.fx, 'n') &&
    Object.values(f4).every((r) => count.test(r.msg)) && /^人数は 3 のような/.test(f4.people.msg) && /^日数は/.test(f4.dateDays.msg) && refused(line, 'buys'),
    Object.assign(brief(f4), { line: line.msg }));
  // IF05
  const disc = await at('price', { price: '1000', off: '3割', tax: '0' });
  const fee = await pnl('100', { feeSell: '0.1%' });
  check('IF05', '(J5-05) a discount 3割 (1,000 → 700) and a fee 0.1% as before', ok(disc) && disc.rows.some((q) => /^700/.test(q.value)) && ok(fee), { disc: brief({ disc }).disc, fee: brief({ fee }).fee });
  await H.ctx.close();
  // IF06
  const words = {};
  for (const [lang, locale] of [['en', 'en-US'], ['de', 'de-DE']]) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    await L.tool('split');
    words[lang] = (await L.fill({ total: '3000', n: '30%' })).msg;
    await L.ctx.close();
  }
  check('IF06', '(J5-05) English "People: a count such as 3, not a percentage", German "Personen: eine Anzahl wie 3, kein Prozentsatz"',
    words.en === 'People: a count such as 3, not a percentage' && words.de === 'Personen: eine Anzahl wie 3, kein Prozentsatz', words);
  check('IF--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
