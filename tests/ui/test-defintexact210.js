// (2.1.0, feature/defint-exact, D-029) What the owner decided on 12-13 for the forms of a definite integral and a sum: the engine's own
// exact form beside its decimal ("exact ≈ decimal") also when it has a fraction of 5 digits or more (until then the decimal only: V2 of
// 1.16.0, plainerForms), as for Giac's exact answers (D-028); a form with a number of 13 digits or more stays only a decimal
//   DE01 N13 with an even m: ∫₀¹ x⁸·ln(1 + x) dx = (2/9)·ln 2 − 1879/22680 ≈ 0.0711843822761078 (until then 0.0711843822761078), x¹⁰, x¹²;
//        the engine's own answer, Giac not asked
//   DE02 sums as before: the engine itself gives only a decimal for Σ 1/n², 1 … 10 (1968329/1270080: not V2), Giac's exact answer beside
//        it (D-028, "1 + 698249/1270080 ≈ 1.54976773116654"); 1 … 60 (a fraction of 40 digits) only its decimal
//   DE03 the rest of V2 as before: 2^−20 its decimal (0.00000095367431640625), 1/12345, an integral with a decimal typed (0.5)
//   DE04 the preview under the field shows the same form; the setting "Always approximate" (approx: 'approx'): the decimal only
//   DE--  no page errors
// Usage: node tests/ui/test-defintexact210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en' }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  const asked = [];
  await ctx.route('**/__dev/giac?sid=**', async (route) => {
    const q = route.request();
    if (q.method() === 'POST') { try { const b = JSON.parse(q.postData() || ''); if (b && b.expr) asked.push(b.expr); } catch (e) { } }
    return route.continue();
  });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('de')) return; sessionStorage.setItem('de', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings || {})));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const key = (k) => page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k);
  const norm = (q) => String(q || '').replace(/\s/g, '');
  const type = async (e) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); };
  // the preview under the field once it settles
  const preview = async (e) => {
    await type(e);
    let last = '', same = 0;
    for (let i = 0; i < 100; i++) {
      await sleep(200);
      const t = await page.evaluate(() => (document.getElementById('preview') || {}).textContent || '');
      same = t && t === last && !/Calculating|計算中/.test(t) ? same + 1 : 0; last = t;
      if (same >= 5) break;
    }
    await key('AC'); await sleep(300);
    return last;
  };
  // = for e: its own new line ({ line, giac }) or the message under the field once the page is idle
  const calc = async (e) => {
    const n0 = (await hist()).length, a0 = asked.length;
    await type(e);
    await sleep(400);
    await key('=');
    let out = null, still = 0;
    for (let i = 0; i < 450; i++) {
      await sleep(200);
      const h = (await hist()).slice(n0), mine = h.find((l) => norm(l.input) === norm(e) || norm(l.expr) === norm(e));
      if (mine) { out = { line: String(mine.result), giac: !!mine.cas, asked: asked.length - a0 }; break; }
      const st = await page.evaluate(() => { const m = document.getElementById('msg'); return { msg: m && /error/.test(m.className) ? m.textContent : '', busy: /Calculating|計算中/.test((document.getElementById('preview') || {}).textContent || '') }; });
      still = st.msg && !st.busy ? still + 1 : 0;
      if (still >= 10) { out = { line: null, msg: st.msg }; break; }
    }
    await key('AC'); await sleep(300);
    return out || { line: null, msg: 'no answer' };
  };
  return { ctx, page, calc, preview, asked };
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  // DE01
  const m8 = await P.calc('integrate(x^8*ln(1+x), 0, 1)'), m10 = await P.calc('integrate(x^10*ln(1+x), 0, 1)'), m12 = await P.calc('integrate(x^12*ln(1+x), 0, 1)');
  check('DE01', 'N13, an even m: x⁸ ' + m8.line + ' (Giac ' + m8.giac + ', asked ' + m8.asked + '); x¹⁰ ' + m10.line + '; x¹² ' + m12.line,
    m8.line === '(2/9) × ln(2) − 1879/22680 ≈ 0.0711843822761078' && !m8.giac && m8.asked === 0 &&
    m10.line === '(2/11) × ln(2) − 20417/304920 ≈ 0.0590682135978072' && !m10.giac && m12.line === '(2/13) × ln(2) − 263111/4684680 ≈ 0.0504738927681643' && !m12.giac, [m8, m10, m12]);
  // DE02
  const s10 = await P.calc('sum(1/n^2, n, 1, 10)'), s60 = await P.calc('sum(1/n^2, n, 1, 60)');
  check('DE02', 'a sum: 1 … 10 ' + s10.line + '; 1 … 60 ' + s60.line,
    s10.line === '1 + 698249/1270080 ≈ 1.54976773116654' && s10.giac && s60.line === '1.62840551750837' && !s60.giac, [s10, s60]);
  // DE03
  const p20 = await P.calc('2^-20'), q5 = await P.calc('1/12345'), dec = await P.calc('integrate(x^8*ln(1+0.5*x), 0, 1)');
  check('DE03', 'V2 as before: 2^−20 ' + p20.line + '; 1/12345 ' + q5.line + '; a decimal typed: ' + dec.line,
    p20.line === '0.00000095367431640625' && /^0\.0000810044552450385/.test(q5.line || '') && !!dec.line && !/\//.test(dec.line), [p20, q5, dec]);
  // DE04
  const pv = await P.preview('integrate(x^8*ln(1+x), 0, 1)');
  await P.ctx.close();
  P = await open(browser, { settings: { approx: 'approx' } });
  const al = await P.calc('integrate(x^8*ln(1+x), 0, 1)');
  await P.ctx.close();
  check('DE04', 'the preview: "' + pv + '"; "Always approximate": ' + al.line,
    /1879over22680/.test(pv.replace(/\s/g, '')) && /≈0\.0711843822761078/.test(pv.replace(/\s/g, '')) && /^0\.071184382276/.test(al.line || '') && !/\//.test(al.line), [pv, al]);
  check('DE--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
