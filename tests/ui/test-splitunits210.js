// (2.1.0, fix/split-exact-units, B-10 R6-14: ChatGPT's sixth review of 12-14, J5-01 tried further) Splitting a bill exactly: the total
// is a whole number of the smallest unit of the money (0.01 dollar, 1 yen) only when its decimal as typed is one; it was told from the
// Number with a margin that grew with the amount, and 5000.005 and 10000.005 dollars gave rows "exactly" that added up to 5,000.01 and
// 10,000.00. On the page (the tool is JavaScript).
//   SU01 (R6-14) dollars (en-US), 3 people: 1000.005, 5000.005, 10000.005: no exact row; 5000.01: "1,666.67 × 3 people", "adds up to
//        5,000.01"
//   SU02 (R6-14) euros with a decimal comma (de-DE): 5.000,005 no exact row; 5.000,01: "1.666,67 × 3 Personen"; 5000,010 (a 0 at the end)
//        is 5.000,01 too
//   SU03 (R6-14) 12345678901234567.89 dollars for 3 (more digits than a Number holds): the shares add up to the total as typed ("adds up
//        to 12,345,678,901,234,567.89")
//   SU04 (R6-14) yen (ja-JP): 10,000 for 3 "3,334円 × 1 人、3,333円 × 2 人"; 10000.5 no exact row; 1万 for 4 "2,500円 × 4 人"
//   SU--  no page errors
// Usage: node tests/ui/test-splitunits210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const exact = (r) => { const e = (r.rows || []).find((q) => /^ぴったり|^Exact|^Genau/.test(q.name)); return e ? { value: e.value.replace(/ /g, ' '), small: e.small } : null; };
(async () => {
  const browser = await chromium.launch();
  {
    const L = await open(browser, BASE, C, { lang: 'en', locale: 'en-US', numfmt: 'auto' });
    await L.tool('split');
    const got = {};
    for (const t of ['1000.005', '5000.005', '10000.005', '5000.01']) { const r = await L.fill({ total: t, n: '3' }); got[t] = exact(r); got[t + ' rows'] = r.rows.length; }
    check('SU01', 'dollars for 3: ' + JSON.stringify(got), got['1000.005'] === null && got['5000.005'] === null && got['10000.005'] === null && got['5000.005 rows'] === 3
      && !!got['5000.01'] && got['5000.01'].value === '1,666.67 × 3 people' && got['5000.01'].small === 'adds up to 5,000.01', got);
    const r3 = exact(await L.fill({ total: '12345678901234567.89', n: '3' }));
    check('SU03', '12345678901234567.89 for 3: ' + JSON.stringify(r3), !!r3 && r3.small === 'adds up to 12,345,678,901,234,567.89' && r3.value === '4,115,226,300,411,522.63 × 3 people', r3);
    await L.ctx.close();
  }
  {
    const L = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', numfmt: 'auto' });
    await L.tool('split');
    const got = {};
    for (const t of ['5.000,005', '5.000,01', '5000,010']) got[t] = exact(await L.fill({ total: t, n: '3' }));
    check('SU02', 'euros with a decimal comma: ' + JSON.stringify(got), got['5.000,005'] === null && !!got['5.000,01'] && got['5.000,01'].value === '1.666,67 × 3 Personen' && !!got['5000,010'] && got['5000,010'].value === '1.666,67 × 3 Personen', got);
    await L.ctx.close();
  }
  {
    const L = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
    await L.tool('split');
    const a = exact(await L.fill({ total: '10000', n: '3', unit: '100' })), b = exact(await L.fill({ total: '10000.5', n: '3', unit: '100' })), c = exact(await L.fill({ total: '1万', n: '4', unit: '100' }));
    check('SU04', 'yen: ' + JSON.stringify([a, b, c]), !!a && a.value === '3,334円 × 1 人、3,333円 × 2 人' && b === null && !!c && c.value === '2,500円 × 4 人', [a, b, c]);
    await L.ctx.close();
  }
  check('SU--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exit(2); });
