// QCalc 2.2.1 (fix/slider-typed-221, GR-5 and GR-16, the owner's decisions of 12-22), with the app's engine.
//   ST11 the value of a slider typed: 3.14159 (step 0.1) is drawn and shown as typed (3.1 until then); 1/3 as ≈ 0.33333333, drawn with all its digits
//   ST12 typed beyond the range: the range is widened to it, and it is used as typed (7.3 until then); an arrow key after it: a step, with the
//        step's digits; typed below the range too
//   ST13 the page opened again: the typed value is still there
//   ST14 A(s) of the cross sections over y = x, 0 … 1: 2s, 3s², s(4 − s), πs, √(s): ∫ = 1, 1, 5/3, π/2, 2/3 (2s refused until then)
//   ST-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-slidertyped221.js
const { bare } = require('../lib/sent.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('ST');
(async () => {
  const browser = await chromium.launch();
  let kept = null;
  const H = await open(browser, BASE, C, { settings: { angle: 'rad' } }), p = H.page;
  const drawn = async () => { const a = (await H.asks()).filter((r) => r.cmd === 'plot'); return a.length ? bare(a[a.length - 1].exprs[0]) : ''; // (3.14159*x)
  };
  const shown = () => p.evaluate(() => { const r = document.querySelector('.panel.open .sl-row'); return { v: r.querySelector('.sl-val').textContent, min: r.querySelector('input').min, max: r.querySelector('input').max }; });
  const type = async (t) => {
    await p.evaluate(() => document.querySelector('.panel.open .sl-val').click()); await sleep(700);
    await p.evaluate((t) => { const s = document.querySelector('#sheet.open'), i = s.querySelector('input, textarea'); i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); (s.querySelector('button.accent') || s.querySelector('button')).click(); }, t);
    await sleep(2500); return Object.assign(await shown(), { drawn: await drawn() });
  };
  try {
    await H.graph('2D'); await H.draw('a x', ['-3', '3'], 4500);
    const a = await type('3.14159'), b = await type('1/3');
    C.check('ST11', 'typed 3.14159 and 1/3', a.v === '3.14159' && a.drawn === '3.14159*x' && b.v === '≈ 0.33333333' && /^0\.33333333333333\d*\*x$/.test(b.drawn), { a, b });
    const c = await type('7.25');
    await p.evaluate(() => document.querySelector('.panel.open .sl-row input').focus()); await p.keyboard.press('ArrowLeft'); await sleep(2500);
    const d = Object.assign(await shown(), { drawn: await drawn() });
    const e = await type('-6.125');
    C.check('ST12', 'typed 7.25, a step back, then −6.125', c.v === '7.25' && c.max === '7.25' && c.drawn === '7.25*x' && /^7\.[12]$/.test(d.v) && d.drawn === d.v + '*x' && e.v === '−6.125' && e.min === '-6.125' && e.max === '7.25' && /^[-−]6\.125\*x$/.test(e.drawn), { c, d, e });
    await type('-2.71828'); kept = await H.kept(['plot.sliders', 'plot.exprs']);
  } catch (e) { C.check('ST..', String(e && e.stack || e).slice(0, 400), false); }
  await H.ctx.close();
  if (kept) {
    const K = await open(browser, BASE, C, { settings: { angle: 'rad' }, store: kept });
    try { await K.graph('2D'); await K.draw('a x', ['-3', '3'], 4500); const v = await K.page.evaluate(() => document.querySelector('.panel.open .sl-val').textContent); C.check('ST13', 'opened again', v === '−2.71828', v); } catch (e) { C.check('ST13', String(e).slice(0, 200), false); }
    await K.ctx.close();
  }
  const R = await open(browser, BASE, C, { settings: { angle: 'rad' }, store: { rev: { axis: 'x', kind: 'sec', shape: 'own', own: 's^2/2' } } });
  try {
    const p = R.page, own = [];
    await R.graph('2D'); await R.draw('x', ['0', '1'], 4500);
    await p.evaluate(() => document.querySelector('.panel.open .rev-toggle').click()); await sleep(4000);
    for (const t of ['2 s', '2s', '3s²', 's(4 − s)', 'πs', '√(s)']) {
      await p.evaluate((t) => { const l = Array.from(document.querySelectorAll('.panel.open label.plot-range')).find((x) => x.offsetParent && /A\(s\)/.test(x.textContent)), i = l.querySelector('input'); i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }, t); // text-ok: "A(s) =" is the same in every language
      let v = '', n = 0; for (let i = 0; i < 60 && n < 4; i++) { await sleep(400); const u = await p.evaluate(() => { const q = document.querySelector('.panel.open .rev-out .geo-row'); const m = document.querySelector('.panel.open .rev-box .area-out'); return q ? (q.querySelector('.r-ap') || q.querySelector('.geo-val')).textContent.replace(/[\s\u202f]/g, '') : 'msg ' + (m ? m.textContent : ''); }); n = u === v && !/…/.test(u) ? n + 1 : 0; v = u; }
      own.push([t, v]);
    }
    const want = [1, 1, 1, 5 / 3, Math.PI / 2, 2 / 3];
    C.check('ST14', 'A(s)', own.every(([, v], i) => Math.abs(Number(v.replace(/[^\d.]/g, '')) - want[i]) < 1e-5), own);
  } catch (e) { C.check('ST14', String(e && e.stack || e).slice(0, 400), false); }
  await R.ctx.close();
  C.check('ST--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
