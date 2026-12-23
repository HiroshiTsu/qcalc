// QCalc 2.2.1 (fix/symdict-angle-221; SD-1, QCalc実装3, the owner's decision of 12-22): the dictionary of symbols in Learn, the examples that say
// "(in radians)" with the angle of the settings in degrees or gradians. Until then they were worked out in that unit: sin(π/6) (in radians)
// ≈ 0.0091, arg(i) (in radians) = 90; since 2.2.1 a new phone starts in degrees.
//   SA01 radians, degrees and gradians: the 12 examples (the limit of sin(x)/x since NG-502, D-146) have the answer of the dictionary's own data (0.5, 1.5707…)
//   SA02 each tapped: the field gets an expression whose answer in the unit of the settings is the same (sin(π/6 rad), arcsin(1) to rad); in
//        radians the expression as it is
//   SA03 an example with no angle said is as it was in degrees (sin(30°) = 0.5, sinh(1))
//   SA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-symangle221.js
const fs = require('fs');
const path = require('path');
const { chromium, sleep, counter, open, engine } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('SA');
const D = (() => { const window = {}; new Function('window', fs.readFileSync(path.join(__dirname, '..', '..', 'app', 'assets', 'symdict', 'en.js'), 'utf8'))(window); return window.QCSymDict.en.s; })();
const WANT = Object.entries(D).map(([id, v]) => [id, (v[3] || []).filter((e) => e[2] === 'rad')[0]]).filter((x) => x[1]).map(([id, e]) => ({ id, ex: e[0], v: Number(e[1]) }));
const { symbolById } = require('../../core/src/symbols.ts');
// a result of the engine (π / 2 ≈ 1.570796327, 1.570796327 rad, 1/2 = 0.5) as a number
const num = (t) => { const s = String(t).split(/[≈=]/).pop().replace(/[\s\u2009\u202f\u00a0,]|rad/g, '').replace('−', '-'); return s === '' ? NaN : Number(s); };
const near = (a, b) => Math.abs(a - b) < 1e-6;
(async () => {
  const browser = await chromium.launch();
  try {
    C.check('SA00', 'the dictionary has examples of angles', WANT.length === 12, WANT.map((w) => w.ex));
    for (const angle of ['rad', 'deg', 'gra']) {
      const H = await open(browser, BASE, C, { settings: { angle }, store: { learn: { lv: 'sym' } } });
      const card = async (id) => {
        await H.page.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 150)); } });
        await H.menu('learn'); await sleep(500);
        const at = await H.page.evaluate((name) => { const b = Array.from(document.querySelectorAll('.panel.open .sd-sym')).filter((x) => x.getAttribute('aria-label') === name); if (b[0]) b[0].click(); return b.length; }, symbolById(id).name.en);
        for (let i = 0; i < 20; i++) { await sleep(150); if (await H.page.evaluate(() => { const v = Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.lc-ex'); return v.length > 0 && Array.from(v).every((x) => x.dataset.res); })) break; }
        return at;
      };
      const rows = () => H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.lc-ex')).map((x) => ({ e: x.querySelector('.lc-ex-e').textContent, r: x.dataset.res, said: x.getAttribute('aria-label') })));
      const bad = [], put = [];
      for (const w of WANT) {
        await card(w.id);
        const r = await rows(), note = H.L('t.in-radians.49f82a'), k = r.findIndex((x) => x.e.endsWith(note));
        if (k < 0 || !near(num(r[k].r), w.v) || !String(r[k].said).includes(note.trim())) { bad.push([w.ex, r]); continue; }
        await H.page.evaluate((k) => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.lc-ex')[k].click(), k); await sleep(300);
        const text = await H.page.evaluate(() => document.getElementById('expr').value);
        const n0 = (await H.lines()).length;
        await H.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); // text-ok: the key "=" reads the same in every language
        let res = null; for (let i = 0; i < 20 && res === null; i++) { await sleep(150); const l = await H.lines(); if (l.length > n0) res = l.pop().result; }
        put.push([text, res, near(num(res), w.v)]);
      }
      C.check('SA01', angle + ': worked out in radians, as they say', bad.length === 0, bad.slice(0, 4));
      C.check('SA02', angle + ': the expression put into the field has the same answer', put.length === WANT.length && put.every((p) => p[2]) && (angle !== 'rad' || put.every((p) => !/rad/.test(p[0]))), put);
      if (angle === 'deg') {
        await card('degree'); const a = await rows(); await card('sinh'); const b = await rows();
        C.check('SA03', 'degrees: sin(30°) and sinh(1) as before', a.some((x) => /30°/.test(x.e) && near(num(x.r), 0.5)) && b.some((x) => near(num(x.r), 1.1752011936)), { a, b });
      }
      await H.ctx.close();
    }
  } catch (e) { C.check('SA..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('SA--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
