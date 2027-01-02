// QCalc (2.6.0, fix/eyes-home-260): what long examples showed on the calculator and the graph (D-275).
//   EH01 a function whose arguments have names as a_principal, r_two: its value (3627.30…, which was ¥281.76 × 1.0375^"c_y"); sum, where and solve with such a name
//   EH02 after =, ⤢ is beside the expression and not over the answer, also when the line before had ↶ and a number over the field
//   EH03 a long sum typed in the natural display: the notation has 90 px or more ("……" until then)
//   EH05 the answer kept after = is whole with the phone's letters at 200 % (≈ 447,815,029.56 was "≈ 447,815 …")   EH06 −123456789 to 123456789 whole in the boxes of a graph; the table of values in its room
//   EH07 three lines of the history with a typed number of 199,990 digits: open in seconds (a minute until then), ✎ has all of them
//   EH04 the box of the formulas of a graph is as high as its lines, up to eight   EH--  no page errors
// Run: node tests/ui/test-eyeshome260.js http://127.0.0.1:PORT/ [--do 1,2,…]
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), S = require('./lib-ui-screens.js'), ARGS = require('../lib/testrun.cjs');
const BASE = ARGS.base(8878), DO = ARGS.opt('do', '1,2,3,4,5,6,7').split(','), C = counter('EH');
(async () => {
  const b = await chromium.launch(), page = (o) => open(b, BASE, C, Object.assign({ w: 360, h: 780, lang: 'en', pro: 'all' }, o));
  const part = async (n, what, f) => { if (!DO.includes(n)) return; let r; try { r = await f(); } catch (e) { r = [false, String(e.stack || e).slice(0, 400)]; } C.check('EH0' + n, what, r[0], r[1]); };
  await part('1', 'arguments with long names', async () => {
    const H = await page({ settings: { natural: false } }), bad = [];
    for (const [t, want] of [['grow(a_principal, b_rate, c_years) := a_principal × (1 + b_rate)^c_years'], ['grow(1000, 0.0375, 35)', /^3627\.30177530587$/], ['p(p_one, r_two, n_three) := p_one + 10 r_two + 100 n_three'], ['p(1, 2, 3)', /^321$/], ['sum(k_one^2, k_one, 1, 5)', /^55$/],
      ['a_one + 2 where a_one = 5', /^7$/], ['solve(2 x_one = 5, x_one)', /2\.5$/], ['v(v_0, t_1) := v_0 t_1'], ['v(3, 4)', /^12$/]]) { const r = await H.calc(t); if (want ? !want.test(String(r && r.result)) : !r || r.error) bad.push([t, r && r.result, r && r.error]); }
    await H.ctx.close(); return [!bad.length, bad];
  });
  await part('2', '⤢ beside the expression, the answer free', async () => {
    const bad = [];
    for (const natural of [true, false]) {
      const H = await page({ settings: { natural } }), p = H.page;
      for (const t of ['2+3', '(250000 + 125000 + 98000) × 12 × 1.10', '123456789012 m / 47 h']) {
        await p.locator('#expr').fill(t); await sleep(600); await p.locator('#expr').press('Enter'); await p.waitForFunction(() => document.querySelector('.entry.kept'), null, { timeout: 15000 }); await sleep(700);
        const r = await p.evaluate(() => { const q = document.createRange(), R = (e) => { const x = e.getBoundingClientRect(); return [x.top, x.bottom].map(Math.round); }; q.selectNodeContents(document.getElementById('preview')); return { b: R(document.getElementById('wholebtn')), e: R(document.getElementById('expr')), a: R(q) }; });
        if (r.b[1] > r.a[0] || r.b[0] < r.e[0] - 2 || r.b[1] > r.e[1] + 2) bad.push([natural, t, r]);
      }
      await H.ctx.close();
    }
    return [!bad.length, bad];
  });
  await part('3', 'the notation of a long sum is seen', async () => {
    const H = await page({ settings: { natural: true } }), p = H.page, l = [];
    for (const t of ['(123456789012.34 + 98765432109.87) × 1.1 − 45678901234.56 ÷ 3 + 98765432109.87', '1234 + 5678', '987654321098 × 123456789012']) { await p.locator('#expr').fill(t); await sleep(1200); l.push(await p.evaluate(() => { const m = document.getElementById('mathview'); return m.hidden ? null : [m.clientWidth, m.scrollWidth]; })); }
    await H.ctx.close(); return [l.every((x) => x && (x[0] >= 90 || x[1] <= x[0] + 1)), l];
  });
  await part('4', 'the formulas of a graph', async () => {
    const out = [];
    for (const id of ['graph-2d', 'graph-3d']) {
      const H = await page({}), p = H.page; await S.screens([]).find((s) => s.id === id).run(H); await S.still(p);
      const f = p.locator('.panel.open textarea:visible').first(), at = () => f.evaluate((e) => [e.clientHeight, e.scrollHeight]); await f.focus(); const v = id === 'graph-2d' ? 'x' : 'x y';
      const r = []; for (const n of [1, 4, 12]) { await f.fill(Array(n).fill(v).join('\n')); await sleep(300); r.push(await at()); } out.push(r); await H.ctx.close();
    }
    return [out.every(([a, c, d]) => a[0] >= 50 && c[0] > a[0] + 30 && c[1] <= c[0] + 1 && d[0] < 230), out];
  });
  await part('5', 'the answer after = whole with large letters', async () => {
    const bad = [];
    for (const [lang, w, h, scale] of [['en', 360, 780, 2], ['de', 320, 568, 2], ['ja', 360, 780, 1]]) {
      const H = await page({ lang, w, h, numfmt: lang === 'de' ? 'comma' : 'dot', store: { 'dev.fontscale': scale }, settings: { natural: false, numfmt: lang === 'de' ? 'comma' : 'dot' } }), p = H.page;
      for (const t of ['123456789012 × 3 + 1/7', '123456789012 m / 47 h', 'x + y = 12345678 and x − y = 87654', '2 + 3', '200! / 7']) {
        await p.locator('#expr').fill(t); await sleep(500); await p.locator('#expr').press('Enter'); await p.waitForFunction(() => document.querySelector('.entry.kept'), null, { timeout: 15000 }); await sleep(900);
        const r = await p.evaluate(() => { const e = document.getElementById('preview'), l = e.querySelector('.r-line'); return { more: e.classList.contains('kept-more'), px: parseFloat(getComputedStyle(l).fontSize), wide: l.scrollWidth - l.clientWidth, t: e.textContent.slice(0, 40) }; });
        if (!t.includes('!') && (r.more || r.px < 16.9 || r.wide > 2)) bad.push([lang, w, t, r]); else if (t === '2 + 3' && r.px < 29 * Math.min(1.5, scale)) bad.push(['small', lang, t, r]);
      }
      await H.ctx.close();
    }
    return [!bad.length, bad];
  });
  await part('6', 'a range of nine digits, the table of values', async () => {
    const bad = [];
    for (const [lang, w, h] of [['en', 360, 780], ['de', 320, 568]]) {
      const H = await page({ lang, w, h, store: { 'dev.fontscale': 2 } }), p = H.page, go = async (id) => { await S.home(p); await S.screens([]).find((s) => s.id === id).run(H); await S.still(p); };
      await go('graph-2d'); const q = p.locator('.plot-range input:visible'); await q.nth(0).fill('-123456789'); await q.nth(1).fill('123456789'); await sleep(300);
      const r = await p.evaluate(() => { const row = Array.from(document.querySelectorAll('.plot-range')).find((x) => x.offsetParent), b = row.querySelector('.btn').getBoundingClientRect(); return { cut: Array.from(row.querySelectorAll('input')).filter((i) => i.offsetParent && i.scrollWidth > i.clientWidth + 1).length, right: Math.round(b.right), w: innerWidth }; });
      if (r.cut || r.right > r.w) bad.push([lang, w, r]);
      await go('value-table'); await p.locator('.vt-fields input').first().fill('(x^3 - 6 x^2 + 11 x - 6)/(x^2 + 1) × 123456789'); await p.waitForFunction(() => document.querySelectorAll('.vt-wrap tbody tr').length === 11, null, { timeout: 20000 }); await sleep(400);
      const t = await p.evaluate(() => { const x = document.querySelector('.vt-wrap'); return [x.scrollWidth, x.clientWidth]; }); if (t[0] > t[1] + 1) bad.push([lang, w, 'table', t]);
      await H.ctx.close();
    }
    return [!bad.length, bad];
  });
  await part('7', 'lines with typed numbers of 199,990 digits', async () => {
    const seven = '7'.repeat(199990), row = (expr, i) => ({ expr, result: expr.split(/[+×]/)[0], n: i + 1, approx: false, base: 10, angle: 'rad', msgs: [], prec: 200000, read: 1 }), t0 = Date.now();
    const H = await page({ store: { history: [seven + '+1', '0.' + '3'.repeat(100000) + '×3', '0.' + seven].map(row) } }), p = H.page, ms = Date.now() - t0;
    const shown = await p.evaluate(() => Array.from(document.querySelectorAll('.h-item .h-expr')).map((e) => e.textContent.length));
    // (each step: its time until the page draws again. 2.5.1: a minute and more for each)
    const step = (arg) => p.evaluate((arg) => new Promise((done) => { const t = performance.now(), l = Array.from(document.querySelectorAll(arg)).filter((e) => e.offsetParent); l[l.length - 1].click(); requestAnimationFrame(() => setTimeout(() => done(Math.round(performance.now() - t)), 0)); }), arg);
    const line = await step('.h-item .h-expr'); await sleep(800);
    const edit = await p.evaluate(() => document.getElementById('expr').value.replace(/[^7]/g, '').length), whole = await step('#wholebtn'); await sleep(800);
    const seen = await p.evaluate(() => (document.querySelector('.wv-expr') || { textContent: '' }).textContent.replace(/[^7]/g, '').length);
    await H.ctx.close(); return [ms < 20000 && line < 5000 && whole < 8000 && shown.length === 3 && shown.every((n) => n < 2100) && edit === 199990 && seen === 199990, { ms, line, whole, shown, edit, seen }];
  });
  C.check('EH--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})().catch((e) => { console.error(String(e.stack || e).slice(0, 1500)); process.exit(2); });
