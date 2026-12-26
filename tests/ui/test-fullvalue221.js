// (2.2.1, fix/full-value-221, QCalc実装3, D-130) an answer of the graphs, the shapes, the solids, the sections or the statistics kept in the history: the text as
// shown, and #n of it the whole value, with the app's engine. (Until then the digits shown: 0.282743 m² for 9π/100 m²)
//   FV01  a circle of the radius 0.3 m, its area     FV02  the first example of the sections, Simpson's rule     FV03  the weight of a profile
//   FV04  the average of 1, 2.5 and 4.7               FV05  the area under e^x from 0 to 0.5 on the graph (e^0.5 − 1)
//   FV06  that line turned around the x axis, its volume, in 2D     FV07  the same row under "Volume and surface" in 3D (View in 3D)
//   FV08  a formula of physics (a speed, a pendulum, a specific heat): #n is the whole value, the text with its significant figures
//   FV09  the graph drawn from 0 to 1/3, its area and its solid with no range typed there: to 1/3, not 0.333333 (GR-22)
//   FV10  a value shown as a whole number rounded in its tens, 4912670 m² (NG-5)
//   FV--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fullvalue221.js
const { chromium, counter, open, inPage } = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('FV');
const num = (t) => Number((/-?\d+(?:\.\d+)?/.exec(String(t).split('≈').pop().replace(/−/g, '-').replace(/[\u202f\u2009]/g, '')) || [])[0]);

(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { numfmt: 'dot' }, store: { stats: { cols: 1, rows: [['1', ''], ['2.5', ''], ['4.7', '']], px: '', mode: 'data', model: 'linear', fmt: '.,' } } });
    const ready = () => H.page.evaluate(inPage);
    await ready();
    const twice = (l) => H.page.evaluate(async (n) => { const S = window.__sw; await S.back(); const r = await S.line('#' + n + ' × 2'); return r && { asked: r.asked, result: r.h.result }; }, l.n);
    const row = (pick) => H.page.evaluate(async (pick) => { const S = window.__sw, r = Array.from(S.top().querySelectorAll(pick[0])).filter(S.seen)[pick[1]]; return r ? S.keep(r) : null; }, pick);
    const tool = (id, set) => H.page.evaluate(async ([id, set]) => {
      const S = window.__sw; await S.tool(id); await S.wait(500);
      const sel = (v) => Array.from(S.top().querySelectorAll('select')).find((q) => Array.from(q.options).some((o) => o.value === v));
      if (set) { for (const x of Array.from(S.top().querySelectorAll('.geo-size input')).filter(S.seen)) S.set(x, set); S.set(sel('m'), 'm'); } else for (const c of S.top().querySelectorAll('.area-chip')) if (S.seen(c)) { c.click(); break; }
      await S.wait(600); await S.settle(() => { const r = S.read(); return r.rows.length ? r.rows : S.notYet(); }, 20000);
    }, [id, set]);
    const is = async (id, what, l, want, tol) => { const t = l && !l.none ? await twice(l) : null; C.check(id, what, !!t && Math.abs(num(t.result) - 2 * want) <= (tol || 1e-11) * Math.abs(want), { kept: l, twice: t, want: 2 * want }); };
    await tool('flat', '0.3'); await is('FV01', 'the area of a circle', await row(['.geo-row', 0]), Math.PI * 0.09);
    await tool('flat', '1250.5'); const big = await row(['.geo-row', 0]); await is('FV10', 'the area of a circle shown as a round whole number (NG-5)', big && /4912670 m²/.test(big.result) ? big : null, Math.PI * 1.2505 ** 2);
    await tool('sections'); const s = await row(['.geo-row', 1]); await is('FV02', "Simpson's rule: the text as shown", s && /21\.3333 m³/.test(s.result) ? s : null, 64 / 3);
    await tool('profile'); const w = await row(['.geo-row', 1]); await is('FV03', 'the weight of a profile', w && /^109\.497 g/.test(w.result) ? w : null, 34.854 * Math.PI);
    await H.page.evaluate(async () => { await window.__sw.tool('stats'); });
    const st = await H.page.evaluate(async () => { const S = window.__sw; const r = await S.settle(() => { const q = S.read(); return q.rows.length ? q.rows : S.notYet(); }, 20000); const all = Array.from(S.top().querySelectorAll('button.geo-row')).filter(S.seen); for (const b of all) { const v = S.text(b.querySelector('.geo-val')); if (/^≈? ?2\.73/.test(v)) return S.keep(b); } return { none: true, r, text: S.text(S.top()).slice(0, 400) }; });
    await is('FV04', 'the average of three values', st, 8.2 / 3);
    await H.page.evaluate(() => window.__sw.back());
    await H.graph('2D'); await H.draw('e^x', ['0', '0.5'], 4500); await H.act('area');
    await H.page.evaluate(async () => { const S = window.__sw; S.top().querySelectorAll('[data-range]').forEach((x, i) => S.set(x, ['0', '0.5'][i])); await S.wait(900); await S.settle(() => { const o = S.top().querySelector('.area-out'); return o && /\d/.test(o.textContent) ? S.text(o) : S.notYet(); }, 30000); });
    await is('FV05', 'the area on the graph', await row(['.area-out', 0]), Math.exp(0.5) - 1);
    // (the graph again: the sheet and the line of #n closed it)
    const turn = async () => {
      await H.page.evaluate(() => window.__sw.back());
      await H.graph('2D'); await H.draw('e^x', ['0', '0.5'], 4500); await H.act('area');
      await H.page.evaluate(async () => { const S = window.__sw; S.top().querySelectorAll('[data-range]').forEach((x, i) => S.set(x, ['0', '0.5'][i])); await S.wait(700); const o = () => S.top().querySelector('.rev-out .geo-val'); { const t = S.top().querySelector('.rev-toggle'); if (t.getAttribute('aria-expanded') !== 'true') t.click(); } /* (open or not: its answer is empty while it is worked out) */  await S.settle(() => (S.seen(o()) && /\d/.test(o().textContent) ? S.text(o()) : S.notYet()), 40000); });
    };
    const V = Math.PI * (Math.E - 1) / 2;
    await turn(); await is('FV06', 'the volume of the solid, in 2D', await row(['.rev-out .geo-row', 0]), V);
    await turn();
    const three = await H.page.evaluate(async (label) => {
      const S = window.__sw, find = () => Array.from(S.top().querySelectorAll('button')).filter((x) => S.seen(x) && S.text(x) === label)[0]; // text-ok: read by its id (H.L)
      let b = find(); for (let i = 0; i < 100 && !b; i++) { await S.wait(100); b = find(); }
      if (!b) return 'no View in 3D: ' + Array.from(S.top().querySelectorAll('.rev-box button, .btn')).filter(S.seen).map(S.text).join('|');
      b.click();
      for (let i = 0; i < 200 && !(S.top() && S.top().querySelector('.vol-toggle')); i++) await S.wait(50);
      await S.wait(2500); S.top().querySelector('.vol-toggle').click();
      await S.settle(() => { const o = S.top().querySelector('.solid-title ~ .geo-row .geo-val'); return o && S.seen(o) && /\d/.test(o.textContent) ? S.text(o) : S.notYet(); }, 40000);
      return '';
    }, H.L('t.view-in-3d.53967f'));
    await is('FV07', 'the same row in 3D' + (three ? ': ' + three : ''), three ? null : await row(['.solid-title ~ .geo-row', 0]), V);
    await H.page.evaluate(() => window.__sw.back());
    const ph = await H.page.evaluate(async () => {
      const S = window.__sw, out = [];
      await S.tool('physics');
      for (const id of ['fallv', 'pendulum', 'heat']) {
        S.set(S.top().querySelector('.phys-sel'), id); await S.wait(60);
        const b = S.top().querySelectorAll('.phys-find button'); b[id === 'heat' ? 2 : 0].click();
        S.top().querySelector('.phys-ex').click(); await S.wait(300);
        await S.settle(() => { const q = S.read(); return q.rows.length || q.msg ? q : S.notYet(); }, 12000);
        out.push((await S.keepRows(1))[0][1]);
      }
      return out;
    });
    const again = [];
    for (const l of ph) { const t = await H.page.evaluate(async (l) => { const S = window.__sw, e = l.expr.split(' to ')[0]; await S.back(); const r = await S.line('abs(#' + l.n + ' − (' + e + ')) ≤ 10^-12 × abs(' + e + ')'); return r && r.h.result; }, l); again.push([l.result, l.input, t]); }
    C.check('FV08', 'the physics formulas', again.length === 3 && again.every((x) => x[1] && /^(true|1)$/i.test(x[2])), again);
    await H.graph('2D'); await H.draw('e^x', ['0', '1/3'], 4500); await H.act('area');
    await H.page.evaluate(async () => { const S = window.__sw; await S.settle(() => { const o = S.top().querySelector('.area-out'); return o && /\d/.test(o.textContent) ? S.text(o) : S.notYet(); }, 30000); const o = () => S.top().querySelector('.rev-out .geo-val'); { const t = S.top().querySelector('.rev-toggle'); if (t.getAttribute('aria-expanded') !== 'true') t.click(); } /* (open or not: its answer is empty while it is worked out) */ await S.settle(() => (S.seen(o()) && /\d/.test(o().textContent) ? S.text(o()) : S.notYet()), 40000); });
    const third = await row(['.rev-out .geo-row', 0]);
    await is('FV09', 'the solid to 1/3', third && /1\/3/.test(third.expr) ? third : null, Math.PI * (Math.exp(2 / 3) - 1) / 2);
    await H.ctx.close();
  } catch (e) { C.check('FV..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('FV--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
