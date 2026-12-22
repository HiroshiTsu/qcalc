// (2.2.1, fix/next-value-221, QCalc実装3) what #n gives when the settings show an exact decimal rounded, with the app's engine. The sweep of the
// settings (test-sweep2-221.js) has the tools and a line used at once; here what it does not do:
//   NV01  0 decimal places, 255.5: #1 × 1000 in the preview, before "=": 255500 (until then ≈ 260000)
//   NV02  the same line after the app is started again
//   NV03  a line of a line: #1 × 3 (766.5), then (#2 − 766) × 100: 50
//   NV04  the value really approximate keeps its ±: a numerical integral with 5 digits, #n × 10^10 is still ≈
//   NV06  base 16: 12.3^2, #n − 151.29: 0
//   NV07  0 decimal places, a formula of one's own y = k × 1.5 with k = 2.345: 3.5175, not 4 (OF-1)
//   NV08  "As a decimal" under 1/8, with ",": the line kept is 0.125 (until then "0,125": the vector 0, 125), and #n of it (KS-1)
//   NV09  "As a decimal" under 3/8 with 0 decimal places: #n of it is 3/8, not 0
//   NV--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-nextvalue221.js
const { chromium, counter, open, inPage } = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('NV');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = async (settings) => { const H = await open(browser, BASE, C, { settings: Object.assign({ numfmt: 'dot' }, settings) }); await H.page.evaluate(inPage); return H; };
    const line = (H, t) => H.page.evaluate(async (t) => { const r = await window.__sw.line(t); return !r ? { none: true } : { n: r.h.n, result: r.h.result, approx: !!r.h.approx, asked: r.asked }; }, t);
    const asked = (H, t) => H.page.evaluate((t) => window.__sw.asked(t), t);
    let H = await page({ max_decimals: 0 });
    const a = await line(H, '255.5');
    await H.page.waitForTimeout(700);
    const pre = await asked(H, '#' + a.n + ' × 1000');
    C.check('NV01', '255.5 with 0 decimal places: #1 × 1000 in the preview is of 255.5', a.result === '256' && pre === '(255.5) × 1000', { a, pre });
    const b = await line(H, '#' + a.n + ' × 3'), c = await line(H, '(#' + b.n + ' − 766) × 100');
    C.check('NV03', 'a line of a line: (#2 − 766) × 100 is 50', c.result === '50' && !c.approx, { b, c });
    await H.page.waitForTimeout(500);
    await H.page.reload();
    await H.page.waitForFunction(() => document.querySelectorAll('.h-item').length > 0);
    await H.page.evaluate(inPage);
    const d = await line(H, '#' + a.n + ' × 1000');
    C.check('NV02', 'the same after the app is started again', d.result === '255500' && !d.approx, d);
    await H.ctx.close();
    H = await page({ max_decimals: 2, precision: 5, approx: 'approx' });
    const e = await line(H, 'integrate(sin(sin(x)),0,1)'), f = await line(H, '#' + e.n + ' × 10^10');
    C.check('NV04', 'a value really approximate keeps its ±', e.approx && f.approx && /±/.test(f.asked || ''), { e, f });
    await H.ctx.close();
    H = await page({ base: 16 });
    const g = await line(H, '12.3^2'), h = await line(H, '#' + g.n + ' − 151.29');
    C.check('NV06', 'base 16: 12.3^2, then − 151.29, is 0', /^(0x)?0$/.test(h.result) && !h.approx, { g, h });
    await H.ctx.close();
    H = await page({ max_decimals: 0 });
    const own = await H.page.evaluate(async () => {
      const S = window.__sw;
      await S.tool('physics');
      S.set(S.top().querySelector('.phys-sel'), 'own:new'); await S.wait(100);
      S.set(S.top().querySelector('.phys-own input, .phys-own textarea') || Array.from(S.top().querySelectorAll('input')).filter(S.seen)[0], 'y = k*1.5'); await S.wait(300);
      const f = Array.from(S.top().querySelectorAll('.phys-field input')).filter(S.seen)[0];
      if (f) S.set(f, '2.345');
      await S.settle(() => { const r = S.read(); return r.rows.length || r.msg ? r : Math.random(); }, 12000);
      return { shown: S.read().rows, kept: (await S.keepRows())[0] };
    });
    const ow = own.kept && own.kept[1];
    C.check('NV07', "a formula of one's own with 0 decimal places: 3.5175", !!ow && /^3\.5175/.test(String(ow.result).replace(/\u202f/g, '')), own);
    await H.ctx.close();
    for (const [id, st, one, text] of [['NV08', { numfmt: 'comma', fraction: 'fraction' }, '1/8', /^0\.125$/], ['NV09', { max_decimals: 0, fraction: 'fraction' }, '3/8', /^0$/]]) {
      H = await page(st);
      const k = await line(H, one);
      const kept = await H.page.evaluate(async () => {
        const S = window.__sw; await S.wait(300);
        const b = document.querySelector('.step-chip[data-step="dec"]');
        if (!b) return { steps: Array.from(document.querySelectorAll('.step-chip')).map((x) => x.dataset.step) };
        const n0 = S.lines().length; b.click();
        for (let i = 0; i < 80 && S.lines().length === n0; i++) await S.wait(50);
        return S.lines().pop();
      });
      const nx = kept.n ? await line(H, '#' + kept.n + ' × 1000') : null;
      C.check(id, 'As a decimal with ' + JSON.stringify(st) + ': the line and #n of it', text.test(kept.result) && !!nx && (id === 'NV08' ? /^125$/ : /^375$/).test(nx.result), { k, kept, nx });
      await H.ctx.close();
    }
  } catch (e) { C.check('NV..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('NV--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
