// (2.2.1, fix/pendulum-angle-221, PH-1) the physics tool with the app's engine: the exact period of the pendulum (1 m, 60°) is the same in the three
// settings of the angle. Until then 2.007 s in degrees and in gradians. The value is 4√(L/g)·K(sin²30°) = 2.1539727922602 s
//   PD01 T, L and g in radians, degrees and gradians
//   PD--  no page errors
// Usage: node test-pendulum221.js <url>
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + '  | ' + JSON.stringify(detail)); }
(async () => {
  const browser = await chromium.launch(), got = {};
  for (const angle of ['rad', 'deg', 'gra']) {
    const page = await (await browser.newContext({ locale: 'en-US' })).newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript((a) => { const p = (k, v) => localStorage.setItem('qalc.' + k, JSON.stringify(v)); p('lang', 'en'); p('moved112', true); p('news', '9.99'); p('defaults115', true); p('angle221', true); p('settings', { angle: a }); }, angle);
    await page.goto(BASE);
    await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
    await page.waitForFunction(() => !!window.QalcPhysics, null, { timeout: 60000 }); // (in app-2.js, which is read after the first screen since 2.3.2)
    got[angle] = await page.evaluate(async () => {
      const Q = window.QalcPhysics, F = Q.list().find((x) => x[0] === 'pendulumL'), out = [];
      for (const [k, v] of [['T', { L: '1', g: '9.8', th0: '60' }], ['L', { T: '2.2', g: '9.8', th0: '60' }], ['g', { T: '2.2', L: '1', th0: '60' }]]) { const r = await Q.solve(F, k, v); out.push(r.msg || r.pr.shown); }
      return out;
    });
    await page.close();
  }
  check('PD01', 'the pendulum in the three settings', /^2\.15397279226/.test(got.rad[0]) && JSON.stringify(got.deg) === JSON.stringify(got.rad) && JSON.stringify(got.gra) === JSON.stringify(got.rad), got);
  check('PD--', 'no page errors', !errors.length, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed || passed !== 2 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
