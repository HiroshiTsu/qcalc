// I2 "independent of the display", the history to the statistics (2.2.1 stage 4, K1; stage 0's test-i2-display.js has it under "not
// here yet"): lines of the history selected › ⋯ › "See them in the statistics" give the statistics the same values with the display A
// (precision 12, decimal point ".", fractions) and B (precision 4, decimal comma ",", decimals). With the app's engine and its page.
//   I2-07 1/7 and √2 worked out, and a tool's line of 1649 shown "≈ 1600" (as I2-05): the cells of the table read as decimals are the
//         same with A and B, the line of 1649 gives 1649, and 1/7 has more digits than either answer shown (0.142857142857, 0.1429)
// Before stage 4 (ffe593b8) it fails: the statistics took the answer shown (0.142857142857 and 0.1429; 1600).
// Run: BASE=http://127.0.0.1:8877/ node tests/ui/test-i2-stats.js   (NODE_PATH with playwright)
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('I2');
const SETS = {
  A: { numfmt: 'dot', settings: { precision: 12, fraction: 'fraction' } },
  B: { numfmt: 'comma', settings: { precision: 4, fraction: 'decimal' } }
};
const T0 = Date.UTC(2026, 11, 21, 7, 0, 0);
const ROUNDED = { expr: 'percent: 10 % of 16490', result: '1600', approx: true, base: 10, angle: 'rad', msgs: [], t: T0, noans: true, input: '1649', shownRound: true, n: 1 };
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);

async function toStats(set, browser) {
  const H = await open(browser, BASE, C, Object.assign({ w: 411, h: 891, store: { history: [ROUNDED], histno: 1 } }, SETS[set]));
  try {
    const shown = [(await H.calc('1/7')).result, (await H.calc('sqrt(2)')).result];
    const page = H.page;
    const pick = (re) => page.evaluate((re) => { const x = Array.from(document.querySelectorAll('#sheet button, .sheet button')).find((q) => new RegExp(re).test(q.textContent)); if (x) x.click(); return !!x; }, re);
    await page.evaluate(() => document.getElementById('btn-hist').click()); await sleep(800);
    await pick('Select lines'); await sleep(800);
    for (const i of [0, 1, 2]) { await page.locator('#history .h-item').nth(i).tap({ position: { x: 60, y: 12 } }); await sleep(400); }
    await page.evaluate(() => document.querySelector('.hs-more').click()); await sleep(800);
    await page.evaluate(() => { const x = Array.from(document.querySelectorAll('button')).find((q) => q.offsetParent && /See them in the statistics/.test(q.textContent)); if (x) x.click(); });
    for (let i = 0; i < 40; i++) { await sleep(300); const s = JSON.parse(J(await page.evaluate(() => localStorage.getItem('qalc.stats'))) || 'null'); if (s && s.rows && s.rows.length >= 3) break; }
    const st = JSON.parse(J(await page.evaluate(() => localStorage.getItem('qalc.stats'))) || 'null');
    // (the cells read as decimals: the decimal sign of the display taken out)
    const cells = st && st.rows ? st.rows.map((r) => String(r[0]).replace(/[\s\u202f]/g, '').replace(/−/g, '-').replace(set === 'B' ? ',' : /^$/, '.')) : null;
    return { shown, cells };
  } finally { await H.ctx.close(); }
}

(async () => {
  const browser = await chromium.launch();
  try {
    const a = await toStats('A', browser), b = await toStats('B', browser);
    const ok = !!a.cells && !!b.cells && a.cells.length === 3 && b.cells.length === 3 && a.cells.every((c, i) => c === b.cells[i])
      && a.cells.includes('1649') && a.cells.some((c) => /^0\.142857142857142/.test(c)) && a.cells.some((c) => /^1\.414213562373095/.test(c));
    C.check('I2-07', 'the lines 1649 (shown 1600), 1/7 and √2 to the statistics: the same values with the display A and B, the value of each line', ok, { A: a, B: b });
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    C.done();
  }
})();
