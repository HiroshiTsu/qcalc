// QCalc 2.1.0 (fix/pnl-fee; ChatGPT's fifth review of 12-13, R5-08) The fees of the stock profit and loss tool, on the page (the tool is
// JavaScript: no engine in its answers).
//   PF01 (R5-08) a fee of 100 % or more of the trade is refused, the box marked: bought 100, sold 120, 1 share, tax 0 %, a fee when
//        selling of 100 % (the break-even price was empty: a division by 0) and 110 % (it was −1,000); a fee when buying of 100 %
//   PF02 (R5-08) the amount 100 and the shares 0.1 % and 99 % as before: break-even 200, 100.1, 10,000
//   PF03 (R5-08) a fee in 割 is a share of the trade, as 割 is in the other boxes of rates: "1割" when selling is 10 % (break-even
//        111.11), not the amount 10 (110); "10割" is 100 %, refused
//   PF04 (R5-08) the message in English and German
//   PF--  no page errors
// Usage: node tests/ui/test-pnlfee210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  await H.tool('pnl');
  const run = (feeSell, feeBuy) => H.fill({ buy: '100', sell: '120', n: '1', feeBuy: feeBuy || '', feeSell, account: 'taxed', tax: '0' });
  const be = (r) => (r.rows.find((q) => /損益ゼロの売値|Break-even|Gewinnschwelle/.test(q.name)) || {}).value;
  const refused = (r, k) => !!r.msg && r.bad.includes(k) && !r.rows.some((q) => q.value);
  const f1 = { s100: await run('100%'), s110: await run('110%'), b100: await run('', '100%') };
  const brief = (o) => Object.fromEntries(Object.entries(o).map(([k, r]) => [k, r.msg || be(r) || '']));
  check('PF01', '(R5-08) a fee when selling of 100 % and 110 %, when buying of 100 %: refused, the box marked',
    refused(f1.s100, 'feeSell') && refused(f1.s110, 'feeSell') && refused(f1.b100, 'feeBuy') && /100 % 未満/.test(f1.s100.msg), brief(f1));
  const f2 = { a100: await run('100'), p01: await run('0.1%'), p99: await run('99%') };
  check('PF02', '(R5-08) the amount 100, 0.1 % and 99 %: break-even 200, 100.1, 10,000 as before', be(f2.a100) === '200' && /^100\.1/.test(be(f2.p01) || '') && be(f2.p99) === '10,000', brief(f2));
  const f3 = { wari1: await run('1割'), wari10: await run('10割') };
  check('PF03', '(R5-08) a fee "1割" is 10 % (break-even 111.11), "10割" refused', /^111\.11/.test(be(f3.wari1) || '') && refused(f3.wari10, 'feeSell'), brief(f3));
  await H.ctx.close();
  const words = {};
  for (const [lang, locale] of [['en', 'en-US'], ['de', 'de-DE']]) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    await L.tool('pnl');
    words[lang] = (await L.fill({ buy: '100', sell: '120', n: '1', feeBuy: '', feeSell: '100%', account: 'taxed', tax: '0' })).msg;
    await L.ctx.close();
  }
  check('PF04', '(R5-08) English "A fee in % must be below 100 %", German "Eine Gebühr in % muss unter 100 % liegen"',
    words.en === 'A fee in % must be below 100 %' && words.de === 'Eine Gebühr in % muss unter 100 % liegen', words);
  check('PF--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
