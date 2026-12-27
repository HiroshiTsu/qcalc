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
//   NV10  0 decimal places: a circle of the radius 0.3 m has the area 0.282743 m² (the digits of the tool), not 0, and #n of it (SH-1); ((NG-119) with its
//        width: 9π/100 rounded to 15 digits, and × 1000 is ≈; until 12-23 it was taken as exact)
//   NV11  the weight of a solid "887.814 kg (typical)": #n × 2 is 1776 kg (until then "typical" was read as units: ng²·m⁴) (SH-2)
//   NV12  0 decimal places: the area between x²/3 and the axis from 0 to 1 is 1/9, not 0 (SH-1)
//   NV13  200,000 digits, 2 decimal places shown: 10^-150000 + 1.25, then (#n − 1.25) × 10^150000 is 1 (HT-3; until then ≈ 000…: #n was 1.25 ± 0.005)
//   NV--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-nextvalue221.js
const { bare, sameSent } = require('../lib/sent.cjs');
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
    C.check('NV01', '255.5 with 0 decimal places: #1 × 1000 in the preview is of 255.5', a.result === '256' && sameSent(pre, '255.5*1000'), { a, pre });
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
      await S.settle(() => { const r = S.read(); return r.rows.length || r.msg ? r : S.notYet(); }, 12000);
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
    H = await page({ max_decimals: 0 });
    const shape = (id) => H.page.evaluate(async (id) => {
      const S = window.__sw;
      await S.tool(id); await S.wait(500);
      const has = (v) => Array.from(S.top().querySelectorAll('select')).find((q) => Array.from(q.options).some((o) => o.value === v));
      for (const x of Array.from(S.top().querySelectorAll('.geo-size input')).filter(S.seen)) S.set(x, '0.3');
      S.set(has('m'), 'm');
      if (id === 'solids') S.set(has('iron'), 'iron');
      await S.wait(600);
      await S.settle(() => { const r = S.read(); return r.rows.length ? r.rows : S.notYet(); }, 20000);
      return S.keepRows(id === 'solids' ? 3 : 1);
    }, id);
    const c1 = (await shape('flat'))[0][1], c2 = await line(H, '#' + c1.n + ' × 1000 to m^2');
    // ((2.3.1, F7-4) kept with 20 digits, not 15: the gate of the history asks for 20 at least, and #n has them)
    C.check('NV10', 'a circle of the radius 0.3 m with 0 decimal places', c1.result === '0.282743 m²' && /^0\.28274333882308139146±5E-21\*(?:m\^2|m²)\*1000/.test(bare(c2.asked)) && c2.approx, { c1, c2 });
    const w1 = (await shape('solids'))[2][1], w2 = await line(H, '#' + w1.n + ' × 2');
    C.check('NV11', 'the weight of a solid, twice', / kg/.test(w1.result) && /^1776(\.\d+)? kg$/.test(w2.result), { w1, w2 });
    await H.page.evaluate(() => window.__sw.back());
    await H.graph('2D'); await H.draw('x^2/3', ['0', '1'], 4500); await H.act('area');
    const ar = await H.page.evaluate(async () => { const S = window.__sw, o = () => S.top().querySelector('.area-out'); const t = await S.settle(() => (o() && /\d/.test(o().textContent) ? S.text(o()) : S.notYet()), 30000); return String(t); });
    C.check('NV12', 'the area under x²/3 from 0 to 1 with 0 decimal places', /\d/.test(ar) && !/≈\s*0(?![.\d])/.test(ar), ar);
    await H.ctx.close();
    H = await page({ precision: 200000, max_decimals: 2 });
    const big = await line(H, '10^-150000 + 1.25');
    await H.page.waitForFunction((n) => { const t = localStorage.getItem('qalc.history') || ''; return /"big":true/.test(t); }, big.n, { timeout: 60000 }).catch(() => null);
    const one = await line(H, '(#' + big.n + ' − 1.25) × 10^150000');
    C.check('NV13', 'every digit of a long decimal goes on', big.result === '1.25' && one.result === '1' && !one.approx, { big, one: Object.assign({}, one, { result: String(one.result).slice(0, 40) }) });
    await H.ctx.close();
  } catch (e) { C.check('NV..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('NV--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
