// QCalc 2.3.0 (fix/tool-values-230): the values of the shapes and of the measured volumes on the screen, with the app's engine.
//   TS01 (NG-742) an ellipse of 100 × 1: the perimeter 400.11, kept with all its digits (400.10983297…); 3 × 2 as before, by the sum; with units and in German
//   TS02 (NG-742) an ellipsoid of 39.96 × 418.7 × 380.6 m: 1031550 m² (1030000 before)
//   TS03 (NG-746) an exact value that the screen rounds has "≈" (1.901 × 2.189), one it does not round "=" (4 × 3; 0.5 × 0.5)
//   TS04 (NG-746) the same in the volume from measured values
//   TS-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-toolvalues230.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('TS');
(async () => {
  const browser = await chromium.launch();
  for (const [lang, locale, flat, solids] of [['en', 'en-US', ['Ellipse', 'Rectangle'], 'Ellipsoid'], ['de', 'de-DE', ['Ellipse', 'Rechteck'], 'Ellipsoid']]) {
    const secs = { mode: 'sec', unit: 'in', a: '10', b: '10', grid: [['1', '1'], ['1', '1']], rows: [['0', '50.5'], ['2.5', '3336'], ['3', '123.456']].map((r) => r.map((x) => (lang === 'de' ? x.replace('.', ',') : x))) };
    const H = await open(browser, BASE, C, { lang, locale, numfmt: 'auto', store: { sections: secs } }), p = H.page;
    const F = (x) => (lang === 'de' ? String(x).replace('.', ',') : String(x)), same = (t) => (lang === 'de' ? t.replace(',', '.') : t);
    const vals = async (sizes) => {
      await p.evaluate((z) => { const i = Array.from(document.querySelectorAll('.panel.open .geo-sizes input')).filter((x) => x.offsetParent); z.forEach((v, k) => { i[k].value = v; i[k].dispatchEvent(new InputEvent('input', { bubbles: true })); }); }, sizes.map(F));
      let t = '', n = 0;
      for (let i = 0; i < 80 && n < 4; i++) { await sleep(300); const u = await p.evaluate(() => JSON.stringify(Array.from(document.querySelectorAll('.panel.open .geo-out .geo-row')).filter((x) => x.offsetParent).map((x) => x.dataset.value || ''))); n = u === t ? n + 1 : 0; t = u; }
      return JSON.parse(t).map(same);
    };
    const pick = async (name) => { await p.evaluate((name) => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), find = () => Array.from(q.querySelectorAll('.geo-chip')).find((x) => x.offsetParent && x.textContent.trim() === name); let c = find(); if (!c) { const m = q.querySelector('.geo-more'); if (m) m.click(); c = find(); } c.click(); }, name); await sleep(500); }; // text-ok: the name of the shape
    try {
      await H.tool('flat'); await sleep(1200); await pick(flat[0]);
      let v = await vals(['100', '1']); C.check('TS01', lang + ' 100 × 1', v[1] === '≈ 400.11', v);
      v = await vals(['100 cm', '1 cm']); C.check('TS01', lang + ' 100 cm × 1 cm', /^≈ (?:400\.11 cm|4\.0011 m)$/.test(v[1]), v);
      v = await vals(['3', '2']); C.check('TS01', lang + ' 3 × 2, by the sum', v[1] === '≈ 15.8654', v);
      await pick(flat[1]);
      v = await vals(['1.901', '2.189']); C.check('TS03', lang + ' 1.901 × 2.189', v[0] === '≈ 4.16129' && v[1] === '= 8.18', v);
      v = await vals(['0.5', '0.5']); C.check('TS03', lang + ' 0.5 × 0.5', /^= (?:0\.25|1\/4 = 0\.25)$/.test(v[0]) && v[1] === '= 2', v);
      await H.back(); await H.tool('solids'); await sleep(1200); await pick(solids);
      v = await vals(['39.96 m', '418.7 m', '380.6 m']); C.check('TS02', lang + ' a flat ellipsoid', /^≈ (?:1031550 m²|1\.03155 km²)$/.test(v[1]), v);
      await H.back(); await H.tool('sections'); await sleep(2500);
      const s = same((await p.evaluate(() => document.querySelector('.panel.open .geo-out .geo-val').innerText)).replace(/\s+/g, ' ')).replace(/,/g, '.');
      C.check('TS04', lang + ' measured: ≈ where it is rounded', /^≈ 5097\.99 in³ ≈ 0\.0835411 m³ ≈ 83\.5411 L$/.test(s), s);
    } catch (e) { C.check('TS..', lang + ' ' + String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  C.check('TS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
