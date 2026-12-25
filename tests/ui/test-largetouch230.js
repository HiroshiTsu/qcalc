// (2.3.0, NG-857, NG-858) With the large letters of the phone the panels are drawn larger (--pfs, up to 1.15 times), and a finger is counted in the pixels of the
// screen: the ruler is one CSS pixel a pixel at any size of the letters, and its points stand under the finger; a tap on a drawing of CAD and on a 3D graph takes the
// point that is under it; the list of the views of the 3D graph is whole in the graph. At letters 100, 130 and 200 %, the drawn place worked out here from what is seen.
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-largetouch230.js
const lib = require('./lib-review210.js'), { screens, home, still } = require('./lib-ui-screens.js');
const { chromium, sleep, counter } = lib;
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter();
(async () => {
  const browser = await chromium.launch();
  for (const fs of [1, 1.3, 2]) {
    const H = await lib.open(browser, BASE, C, { w: 411, h: 891, lang: 'en', numfmt: 'dot', store: { 'dev.fontscale': fs, 'it.ruler': { ppm: 6, mode: 'ruler', unit: 'mm' } } }), P = H.page, at = 'letters ' + fs * 100 + ' %';
    const go = async (id, tools) => { await home(P); for (const s of screens(tools || [])) if (s.id === id) { await s.run(H); await still(P); } };
    try {
      const pfs = await P.evaluate(() => Number(getComputedStyle(document.documentElement).getPropertyValue('--pfs')) || 1);
      C.check('LT00', at + ': the panels drawn larger', Math.abs(pfs - Math.min(1.15, fs)) < 0.001, pfs);
      // the ruler
      await go('tool-ruler', ['ruler']); await P.evaluate(() => document.querySelector('.it-ruler-m').scrollIntoView({ block: 'center' })); await sleep(300);
      const dots = () => P.evaluate(() => { const s = document.querySelector('.it-ruler-m'), b = s.getBoundingClientRect(); return { w: b.width, of: Number(s.getAttribute('width')), right: b.right <= innerWidth + 1, at: Array.from(s.querySelectorAll('.it-ruler-hit')).map((c) => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }), said: document.querySelector('.it-ruler-v').textContent }; });
      const d0 = await dots(); C.check('LT01', at + ': the ruler, a pixel a pixel, on the screen', Math.abs(d0.w - d0.of) < 0.6 && d0.right, [d0.w, d0.of]);
      const to = [d0.at[0][0] + 200, d0.at[0][1]]; await P.mouse.move(...d0.at[1]); await P.mouse.down(); await P.mouse.move(to[0], to[1] + 3, { steps: 4 }); await P.mouse.move(...to); await P.mouse.up(); await sleep(200);
      const d1 = await dots(), ppm = await P.evaluate(() => { const t = localStorage.getItem('qalc.it.ruler') || '{}'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).ppm; });
      C.check('LT02', at + ': the point under the finger, and the length from it (200 px)', Math.hypot(d1.at[1][0] - to[0], d1.at[1][1] - to[1]) < 1.5 && Math.abs(parseFloat(d1.said) - 200 / (6 * pfs)) < 0.11, [d1.at[1], to, d1.said, ppm]);
      // CAD: two centres of holes of the plate, 90 and 50 mm apart, tapped where they are drawn
      await home(P); await P.evaluate(() => window.QalcCad.open({ sample: 'plate' })); await sleep(2500);
      await P.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.cad-mode[data-m="dist"]'); if (!b.classList.contains('on')) b.click(); window.QCAD._.state.view.cv.scrollIntoView({ block: 'center' }); }); await sleep(400);
      for (const p of [[15, 15], [105, 65]]) { const s = await P.evaluate((p) => { const V = window.QCAD._.state.view, r = V.cv.getBoundingClientRect(), q = V.toScreen(p), z = r.width / V.cv.clientWidth; return [r.left + q[0] * z, r.top + q[1] * z]; }, p); await P.mouse.click(s[0] + 3, s[1] - 2); await sleep(300); }
      const res = await P.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.cad-mres .geo-val')).map((x) => x.textContent)); C.check('LT03', at + ': CAD, the holes that were tapped', res[1] === '= 90 mm' && res[2] === '= 50 mm', res);
      // the 3D graph: the point marked is the one tapped (its ring in the picture is under the finger: x and y of the tap from two taps 60 px apart, the same steps at every size)
      await go('graph-3d'); await sleep(1200);
      const pick = async (fx, fy) => { const c = await P.evaluate(() => { const c = Array.from(document.querySelectorAll('.plot-wrap canvas')).filter((x) => x.offsetParent && x.offsetWidth > 100).pop(); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }); await P.mouse.click(c[0] + c[2] * fx, c[1] + c[3] * fy); await sleep(400); return P.evaluate(() => { const t = Array.from(document.querySelectorAll('.panel.open *')).filter((e) => e.offsetParent).map((e) => e.children.length ? '' : e.textContent).find((x) => /x = .*y = .*z = /.test(x)) || ''; return (t.match(/[xyz] = [−-]?[\d.]+/g) || []).map((x) => Number(x.slice(4).replace('−', '-'))); }); };
      H.pick = [await pick(0.5, 0.52), await pick(0.62, 0.55)]; if (fs === 1) C.pick0 = H.pick;
      C.check('LT04', at + ': the 3D graph, the point tapped', H.pick.every((q, i) => q.length === 3 && Math.hypot(q[0] - C.pick0[i][0], q[1] - C.pick0[i][1]) < 0.9), [H.pick, C.pick0]);
      // the views
      await go('graph-3d-views'); const m = await P.evaluate(() => { const m = document.querySelector('.view3d-menu').getBoundingClientRect(), w = document.querySelector('.view3d-menu').closest('.plot-wrap').getBoundingClientRect(); return [m.left - w.left, w.right - m.right, m.top - w.top, w.bottom - m.bottom].map(Math.round); });
      C.check('LT05', at + ': the list of the views in the graph', m.every((x) => x >= 0), m);
    } catch (e) { C.check('LT..', at + ' ' + String((e && e.stack) || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  C.check('LT--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
