// QCalc 2.1.0 (fix/unit-history; ChatGPT's fifth review of 12-13, R5-12 as D-038 decides it) A unit price kept in the history keeps the
// value before it was rounded for showing (100/3, not 33.3); what the tool shows is the same. A value whose purpose is a rounding (a
// price with tax) keeps that result. On the page with the engine (the history and #n are the engine's).
//   UH01 (R5-12) 100 yen for 3 and 200 for 7: the row "A の単価（1 個）" shows 33.3 as before; kept from its sheet, the line keeps 100/3
//        (its input) and says ≈ 33.3 (the rounded value is not equal to it); #n × 3 is 100 (it was 99.9: (33.3)*3)
//   UH02 (R5-12) 298 yen for 500 g: 59.6 per 100 g is exact: the line = 59.6, #n × 5 = 298
//   UH03 (R5-12) the average cost of 1000 × 100 and 900 × 200 (933.33 shown), kept with the button under it: #n × 300 = 280000 (it was
//        279999)
//   UH04 (R5-12) a price with tax, rounded as its purpose (1,500, 10 % off, tax 8 %: 1,458): kept as that result (the line "1 458円" as
//        before), #n = 1458 (in Japanese it was refused: "1458円", the yen not a unit of the engine; in English it was 1458)
//   UH--  no page errors
// Usage: node tests/ui/test-unithist210.js http://127.0.0.1:8787/   (a server with the engine)
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  const hist = () => H.page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'));
  // a row of the tool tapped, "履歴に残す" in its sheet (or the button under the first row): the line kept
  const keep = async (name, button) => {
    const n0 = (await hist()).length;
    await H.page.evaluate(async ([name, button]) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const P = Array.from(document.querySelectorAll('.panel.open')).pop();
      if (button) { Array.from(P.querySelectorAll('.tool-acts button')).find((b) => b.textContent === '履歴に残す').click(); return; }
      Array.from(P.querySelectorAll('.tool-out .geo-row')).find((r) => r.textContent.startsWith(name)).click(); await wait(500);
      Array.from(document.querySelectorAll('#sheet button')).find((b) => b.textContent === '履歴に残す').click();
    }, [name, button]);
    // (until the line is there: it is worked out again before it is kept, 2.3.1)
    let h = await hist(); for (let i = 0; i < 40 && h.length <= n0; i++) { await sleep(100); h = await hist(); }
    return h.length > n0 ? h[h.length - 1] : null;
  };
  const line = (h) => h && { n: h.n, expr: h.expr, result: h.result, approx: !!h.approx, input: h.input || null };
  // UH01
  await H.tool('unitprice');
  const r1 = await H.fill({ p1: '100', q1: '3', p2: '200', q2: '7' });
  const shownA = (r1.rows.find((q) => /^A の単価/.test(q.name)) || {}).value;
  const k1 = line(await keep('A の単価'));
  const c1 = k1 ? await H.calc('#' + k1.n + '×3') : {};
  check('UH01', '(R5-12) 100 for 3: the row 33.3 as before; the line keeps 100/3 and says ≈ 33.3; #n × 3 = 100',
    shownA === '33.3' && !!k1 && k1.input === '100/3' && k1.approx && k1.result === '33.3' && c1.result === '100', { shownA, k1, c1: c1.result });
  // UH02
  await H.tool('unitprice');
  let r2 = await H.fill({ p1: '298', q1: '500 g', p2: '498', q2: '1 kg' });
  for (let i = 0; i < 40 && !(r2.rows[1] && /g/.test(r2.rows[1].name)); i++) { await sleep(250); r2 = await H.read(); }
  const k2 = line(await keep('A の単価'));
  const c2 = k2 ? await H.calc('#' + k2.n + '×5') : {};
  check('UH02', '(R5-12) 298 for 500 g: = 59.6 (exact), #n × 5 = 298', !!k2 && !k2.approx && k2.result === '59.6' && c2.result === '298', { k2, c2: c2.result });
  // UH03
  await H.tool('avgcost');
  await H.fill({ mode: 'avg', buys: '1000 100\n900 200', fees: '' });
  const k3 = line(await keep('', true));
  const c3 = k3 ? await H.calc('#' + k3.n + '×300') : {};
  check('UH03', '(R5-12) the average cost 933.33 kept: #n × 300 = 280000', !!k3 && k3.approx && c3.result === '280000', { k3, c3: c3.result });
  // UH04
  await H.tool('price');
  await H.fill({ price: '1500', off: '10', tax: '8' });
  const k4 = line(await keep('', true));
  const c4 = k4 ? await H.calc('#' + k4.n) : {};
  check('UH04', '(R5-12) a price with tax (1,458) kept as its result, the line with 円 as before: #n = 1458', !!k4 && /^1\D?458円$/.test(k4.result) && !k4.approx && (!k4.input || k4.input === '1458') && c4.result === '1458', { k4, c4 });
  check('UH--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
