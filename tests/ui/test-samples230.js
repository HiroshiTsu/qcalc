// QCalc 2.3.0 (feature/samples-230, the owner's yes of 12-24): the graphs from work and daily life and the four to look at, with the app's engine.
//   SM01 the five of 2D: the card marked, no message, the words and the line with the answer; the answer the same as worked out here another way (month by
//        month, by counting the pieces, day by day), and each curve drawn where that says (a pixel of the line near the point)
//   SM02 a slider moved: the line follows; a price below the cost: said, no number
//   SM03 the three of 3D: the words under the graph, no message; another sample: they go, and one card is marked
//   SM04 other formulas typed, and a graph from a line of the history: no card marked, no words (a lesson's card stayed marked until then)
//   SM05 in degrees, in gradians and with a decimal comma (German): the same curves
//   SM06 the four to look at (butterfly, flower, mountains, heart): drawn, no message
//   SM07 the words of the 10 languages: none wider than the screen at 320 px, no {0} left
//   SM-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-samples230.js [SM01 …]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), only = process.argv.slice(2).filter((x) => /^SM/.test(x)), want = (id) => !only.length || only.includes(id);
const C = counter('SM');
// worked out another way than the page does
const saving = (a, r, years) => { let s = 0; for (let m = 0; m < Math.round(12 * years); m++) s = s * (1 + r / 1200) + a; return s; };
const pay = (a, r, n) => { let lo = 0, hi = a; for (let k = 0; k < 200; k++) { const p = (lo + hi) / 2; let left = a; for (let m = 0; m < 12 * n; m++) left = left * (1 + r / 1200) - p; if (left > 0) lo = p; else hi = p; } return lo; };
const left = (a, r, n, years) => { const p = pay(a, r, n); let l = a; for (let m = 0; m < Math.round(12 * years); m++) l = l * (1 + r / 1200) - p; return Math.max(0, l); };
const pieces = (a, b, c) => { let k = 0; while (c * k < a + b * k) k++; return k; };
const stop = (t, kmh, grip) => { const v = kmh / 3.6; let d = v * t, u = v; const h = 1e-4; while (u > 0) { d += u * h; u -= 9.8 * grip * h; } return d; };
// the hours of light of a day, counted: the sun above the horizon at 20,000 moments of the day
const light = (q, day) => { const D = 0.409 * Math.sin(2 * Math.PI * (day - 81) / 365), f = q * Math.PI / 180; let n = 0; for (let k = 0; k < 20000; k++) if (Math.sin(f) * Math.sin(D) + Math.cos(f) * Math.cos(D) * Math.cos(2 * Math.PI * k / 20000) > 0) n++; return 24 * n / 20000; };
(async () => {
  const browser = await chromium.launch(), S = (angle, o) => open(browser, BASE, C, Object.assign({ h: 915, store: Object.assign({ settings: { natural: false, auto_rates: false, numfmt: (o || {}).numfmt || 'dot', angle } }, (o || {}).more) }, o));
  const plot = async (H, mode) => {
    await H.page.evaluate(() => document.querySelector('#drawer button[data-menu="plot"]').click()); await sleep(1500);
    if (mode === '3') { await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.seg button')[1].click()); await sleep(3000); }
  };
  // the card number i of the row number r of the mode shown, then what is shown
  const see = (H) => H.page.evaluate(() => {
    const P = Array.from(document.querySelectorAll('.panel.open')).pop(), vis = (x) => x && x.offsetParent, t = (s) => Array.from(P.querySelectorAll(s)).filter(vis).map((x) => x.textContent.trim()).filter(Boolean).join(' | ');
    const rows = Array.from(P.querySelectorAll('.graph-cards')).filter(vis)[0];
    return { on: Array.from(rows.querySelectorAll('.sample.on')).map((x) => x.textContent), rows: Array.from(rows.querySelectorAll('.samples')).map((r) => Array.from(r.children).map((b) => b.textContent)), note: t('.lesson-note') || t('.lesson-box'), info: t('.lesson-info'),
      how: t('.lesson-how'), box: (Array.from(P.querySelectorAll('textarea')).filter(vis)[0] || {}).value, legend: t('.legend'), msg: Array.from(P.querySelectorAll('.plot-mode .form-hint, .panel-body > div > .form-hint')).filter((x) => vis(x) && !x.classList.contains('tools-note')).map((x) => x.textContent.trim()).filter((x) => x).slice(0, -1).join(' | ') };
  });
  const tap = async (H, r, i, ms) => {
    await H.page.evaluate(([r, i]) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), g = Array.from(P.querySelectorAll('.graph-cards')).filter((x) => x.offsetParent)[0]; g.querySelectorAll('.samples')[r].children[i].click(); }, [r, i]);
    await sleep(ms || 4500); return see(H);
  };
  // whether a line is drawn at the point (x, y): a coloured pixel within 4 px of it on the canvas (its colours are not grey)
  const at = (H, pts) => H.page.evaluate((pts) => {
    const c = Array.from(document.querySelectorAll('.panel.open .plot-wrap canvas')).filter((x) => x.offsetParent)[0], R = c.getBoundingClientRect(), g = c.getContext('2d'), k = c.width / R.width;
    return pts.map(([x, y]) => {
      const p = window.QalcLearn.plotPx(x, y); if (!p) return 'no graph';
      const px = Math.round((p[0] - R.left) * k), py = Math.round((p[1] - R.top) * k), w = Math.round(4 * k);
      if (px < 0 || py < 0 || px >= c.width || py >= c.height) return 'outside';
      const d = g.getImageData(px - w, py - w, 2 * w + 1, 2 * w + 1).data;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 100 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 70) return true;
      return false;
    });
  }, pts);
  const num = (t) => (t.replace(/−/g, '-').replace(/(\d),(?=\d{3})/g, '$1').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const near = (a, b, rel) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) <= Math.max(rel * Math.abs(b[i]), 1e-9));
  const slide = async (H, l, v) => { await H.page.evaluate(([l, v]) => { const s = Array.from(document.querySelectorAll('.panel.open .sl-row')).find((x) => x.offsetParent && x.querySelector('.sl-name').textContent === l).querySelector('input[type="range"]'); s.value = v; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); }, [l, v]); await sleep(3500); return see(H); };
  const curves = { 0: [[10, saving(300, 4, 10)], [25, saving(300, 4, 25)], [20, 72000]], 1: [[150, 750], [50, 400], [150, 600]], 2: [[10, left(200000, 4, 30, 10)], [20, left(200000, 4, 30, 20)], [15, 100000]], 3: [[60, stop(1, 60, 0.4)], [100, stop(1, 100, 0.7)], [90, 25]], 4: [[172, light(35, 172)], [30, light(35, 30)], [300, light(35, 300)], [200, 12]] };
  if (want('SM01') || want('SM02')) {
    const H = await S('rad');
    try {
      await plot(H, '2');
      const expect = { 0: [300, 4, 30, saving(300, 4, 30), 108000, saving(300, 4, 30) - 108000], 1: [pieces(300, 2, 5), 500], 2: [pay(200000, 4, 30), pay(200000, 4, 30) * 360 - 200000], 3: [60, stop(1, 60, 0.7), stop(1, 60, 0.4), 100, stop(1, 100, 0.7), stop(1, 100, 0.4)], 4: [35, light(35, 172), light(35, 355)] };
      const rel = { 0: 1e-5, 1: 0, 2: 1e-3, 3: 0.02, 4: 0.006 };
      for (let i = 0; i < 5 && want('SM01'); i++) {
        const a = await tap(H, 0, i), n = num(a.info), px = await at(H, curves[i]);
        C.check('SM01.' + i, a.rows[0][i], a.on.length === 1 && a.on[0] === a.rows[0][i] && a.note.length > 30 && !a.msg && !a.how && near(n, expect[i], rel[i]) && px.every((x) => x === true), { info: a.info, expect: expect[i], px, msg: a.msg, on: a.on });
      }
      if (want('SM02')) {
        await tap(H, 0, 0); const a = await slide(H, 'r', '6'), i = a.info;
        await tap(H, 0, 1); const b = await slide(H, 'c', '1.5'), d = await slide(H, 'c', '4');
        C.check('SM02', 'sliders moved', near(num(i), [300, 6, 30, saving(300, 6, 30), 108000, saving(300, 6, 30) - 108000], 1e-5) && num(b.info).length === 0 && /not above/.test(b.info) && near(num(d.info), [150, 600], 0), { i, b: b.info, d: d.info });
      }
    } catch (e) { C.check('SM01', String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  if (want('SM04')) {
    const H = await S('rad');
    try {
      await plot(H, '2');
      const l = await tap(H, 2, 0), a = await tap(H, 0, 1);
      await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), t = Array.from(P.querySelectorAll('textarea')).filter((x) => x.offsetParent)[0]; t.value = 'x^2 + 1'; t.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(P.querySelectorAll('.plot-range button')).filter((x) => x.offsetParent)[0].click(); }); await sleep(3000);
      const b = await see(H);
      await tap(H, 2, 0); await H.calc('x^2 - 3x'); // the menu of the line: "Draw a graph"
      await H.page.evaluate(async () => {
        const l = Array.from(document.querySelectorAll('#history .h-item .h-more')).pop(), at = { bubbles: true, pointerId: 8, clientX: 10, clientY: 10 };
        l.dispatchEvent(new PointerEvent('pointerdown', at)); l.dispatchEvent(new PointerEvent('pointerup', at)); l.click(); await new Promise((r) => setTimeout(r, 700));
        const b = Array.from(document.querySelectorAll('#sheet button')).find((x) => /Draw a graph/.test(x.textContent)); if (!b) throw new Error('no "Draw a graph": ' + Array.from(document.querySelectorAll('#sheet button')).map((x) => x.textContent).join(', ')); b.click();
      }); await sleep(4500);
      const c = await see(H);
      C.check('SM04', 'a lesson, a card, a formula typed, a line of the history', l.on.length === 1 && l.how.length > 0 && a.on.length === 1 && a.how === '' && b.on.length === 0 && !b.note && /x/.test(c.box) && c.box !== b.box && c.on.length === 0 && !c.note, { l: l.on, a: a.on, how: a.how, b: b.on, bn: b.note, c: c.on, box: c.box });
    } catch (e) { C.check('SM04', String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  if (want('SM03') || want('SM06')) {
    const H = await S('rad');
    try {
      await plot(H, '2');
      for (const i of [0, 1]) { const a = await tap(H, 1, i, 5000), px = await at(H, i ? [[2, 0], [0, 2]] : [[0, Math.E - 2], [0, 2 - 1 / Math.E]]); C.check('SM06.' + i, a.rows[1][i], a.on[0] === a.rows[1][i] && !a.msg && !a.note && px.every((x) => x === true), { msg: a.msg, px }); }
      await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.seg button')[1].click()); await sleep(4000);
      const got = [];
      for (let i = 0; i < 3; i++) { const a = await tap(H, 0, i, 9000); got.push(a); C.check('SM03.' + i, a.rows[0][i], a.on.length === 1 && a.on[0] === a.rows[0][i] && a.note.length > 40 && !a.msg, { note: a.note, msg: a.msg, on: a.on }); }
      for (const i of [0, 1]) { const a = await tap(H, 1, i, 12000); C.check('SM06.' + (2 + i), a.rows[1][i], a.on.length === 1 && a.on[0] === a.rows[1][i] && !a.note && !a.msg, { on: a.on, note: a.note, msg: a.msg }); }
    } catch (e) { C.check('SM03', String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  if (want('SM05')) for (const [angle, o] of [['deg', {}], ['gra', {}], ['deg', { lang: 'de', numfmt: 'comma' }]]) {
    const H = await S(angle, o);
    try {
      await plot(H, '2'); const out = [];
      for (let i = 0; i < 5; i++) { const a = await tap(H, 0, i); out.push([a.rows[0][i], a.msg, a.info, await at(H, curves[i])]); }
      C.check('SM05', angle + ' ' + (o.lang || 'en'), out.every((x) => !x[1] && x[2] && x[3].every((y) => y === true)), out);
    } catch (e) { C.check('SM05', String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  if (want('SM07')) for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
    const H = await S('rad', { lang, w: 320, h: 640 });
    try {
      await plot(H, '2'); const out = [];
      for (let i = 0; i < 5; i++) { const a = await tap(H, 0, i, 3500), w = await H.wide(); out.push({ t: a.rows[0][i], note: a.note, info: a.info, msg: a.msg, wide: w.sw > w.W }); }
      C.check('SM07', lang, out.every((x) => x.t && x.note && x.info && !x.msg && !x.wide && !/[{}]|NaN|undefined|—|\de\+/.test(x.note + x.info)) && (lang === 'en' || !/a month|pieces|longest day/.test(out.map((x) => x.info).join())), out.map((x) => x.info));
    } catch (e) { C.check('SM07', lang + ' ' + String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  C.check('SM--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close(); C.done();
})();
