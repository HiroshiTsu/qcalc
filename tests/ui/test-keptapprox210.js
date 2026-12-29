// QCalc 2.1.0 (R5-12 in the three number formats; the reviewer's check at the merge of 12-14 (a)) A rounded row of a tool kept in the
// history says ≈ and keeps its input (the value before rounding) whatever the number format: the line keeps the result in the inner
// form ("1 233.3": groups as spaces, a decimal point), the row shows it in the format of the settings ("1,233.3", "33,3", "1 233,3").
// A price with tax kept with 円 gives #n its number in every format. In Japanese (the rows' names), three formats.
//   KA01 dot: 3,700 yen for 3: the row 1,233.3; kept: input 3700/3, ≈, the same digits; #n × 3 = 3,700
//   KA02 comma: 100 yen for 3: the row 33,3; kept: input 100/3, ≈; #n × 3 = 100
//   KA03 space: 3,700 yen for 3: the row "1 233,3" (a narrow space between the groups); kept: ≈, #n × 3 = 3 700
//   KA04 dot: the average cost of 2,000 × 100 and 2,001 × 200 (2,000.67 shown): kept ≈, #n × 300 = 600,200
//   KA05 dot: 5,000 yen for 2 (2,500, exact with a group): kept =, not ≈
//   KA06 comma: a price with tax, 15,000, 10 % off, tax 8 %: 14.580円; kept: #n = 14.580 (not 14,58)
//   KA07 dot: the same price: 14,580円; kept: #n = 14,580
//   KA--  no page errors
// Usage: node tests/ui/test-keptapprox210.js http://127.0.0.1:8787/   (a server with the engine)
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const digits = (s) => String(s || '').replace(/[^\d]/g, '');
(async () => {
  const browser = await chromium.launch();
  const page = async (numfmt) => {
    const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt });
    H.hist = () => H.page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'));
    // a row of the tool tapped, "履歴に残す" in its sheet (or the button under the first row): the line kept
    H.keep = async (name, button) => {
      const n0 = (await H.hist()).length;
      await H.page.evaluate(async ([name, button]) => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const P = Array.from(document.querySelectorAll('.panel.open')).pop();
        if (button) { Array.from(P.querySelectorAll('.tool-acts button')).find((b) => b.textContent === '履歴に残す').click(); return; }
        Array.from(P.querySelectorAll('.tool-out .geo-row')).find((r) => r.textContent.startsWith(name)).click(); await wait(500);
        Array.from(document.querySelectorAll('#sheet button')).find((b) => b.textContent === '履歴に残す').click();
      }, [name, button]);
      // (until the line is there: it is worked out again before it is kept, 2.3.1)
      let h = await H.hist(); for (let i = 0; i < 40 && h.length <= n0; i++) { await sleep(100); h = await H.hist(); }
      const l = h.length > n0 ? h[h.length - 1] : null;
      return l && { n: l.n, result: l.result, approx: !!l.approx, input: l.input || null };
    };
    H.unit = async (p1, q1) => {
      await H.tool('unitprice');
      const r = await H.fill({ p1, q1, p2: '200', q2: '7' });
      return (r.rows.find((q) => /^A の単価/.test(q.name)) || {}).value;
    };
    return H;
  };
  const D = await page('dot');
  // KA01
  const s1 = await D.unit('3700', '3');
  const k1 = await D.keep('A の単価');
  const c1 = k1 ? await D.calc('#' + k1.n + '×3') : {};
  check('KA01', 'dot: 3,700 for 3: the line keeps 3700/3 and says ≈ (the row 1,233.3, the same digits); #n × 3 = 3,700',
    !!k1 && k1.input === '3700/3' && k1.approx && digits(k1.result) === digits(s1) && digits(c1.result) === '3700', { s1, k1, c1: c1.result });
  // KA04
  await D.tool('avgcost');
  await D.fill({ mode: 'avg', buys: '2000 100\n2001 200', fees: '' });
  const k4 = await D.keep('', true);
  const c4 = k4 ? await D.calc('#' + k4.n + '×300') : {};
  check('KA04', 'dot: the average cost 2,000.67 kept: ≈, #n × 300 = 600,200', !!k4 && k4.approx && digits(c4.result) === '600200', { k4, c4: c4.result });
  // KA05
  const s5 = await D.unit('5000', '2');
  const k5 = await D.keep('A の単価');
  check('KA05', 'dot: 5,000 for 2 (2,500, exact): the line says =, not ≈', !!k5 && !k5.approx && k5.input === '5000/2', { s5, k5 });
  // KA07
  await D.tool('price');
  await D.fill({ price: '15000', off: '10', tax: '8' });
  const k7 = await D.keep('', true);
  const c7 = k7 ? await D.calc('#' + k7.n) : {};
  check('KA07', 'dot: a price with tax 14,580円 kept: #n = 14,580', !!k7 && !k7.approx && digits(c7.result) === '14580' && !/\./.test(c7.result || ''), { k7, c7: c7.result });
  await D.ctx.close();
  const M = await page('comma');
  // KA02
  const s2 = await M.unit('100', '3');
  const k2 = await M.keep('A の単価');
  const c2 = k2 ? await M.calc('#' + k2.n + '×3') : {};
  check('KA02', 'comma: 100 for 3: the line keeps 100/3 and says ≈ (the row 33,3); #n × 3 = 100',
    !!k2 && k2.input === '100/3' && k2.approx && digits(k2.result) === digits(s2) && c2.result === '100', { s2, k2, c2: c2.result });
  // KA06
  await M.tool('price');
  await M.fill({ price: '15000', off: '10', tax: '8' });
  const k6 = await M.keep('', true);
  const c6 = k6 ? await M.calc('#' + k6.n) : {};
  check('KA06', 'comma: a price with tax 14.580円 kept: #n = 14.580 (not 14,58)', !!k6 && !k6.approx && digits(c6.result) === '14580' && !/,/.test(c6.result || ''), { k6, c6: c6.result });
  await M.ctx.close();
  const S = await page('space');
  // KA03
  const s3 = await S.unit('3700', '3');
  const k3 = await S.keep('A の単価');
  const c3 = k3 ? await S.calc('#' + k3.n + '×3') : {};
  check('KA03', 'space: 3 700 for 3: the line says ≈ (the row "1 233,3"); #n × 3 = 3 700',
    !!k3 && k3.input === '3700/3' && k3.approx && digits(k3.result) === digits(s3) && digits(c3.result) === '3700', { s3, k3, c3: c3.result });
  check('KA--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
