// (2.1.0, fix/variable-exact, the owner's decision of 12-13 15:31; B-9: N02-08〜17, I02, I08, I13) An answer with a variable that the
// engine gave only with decimals in it ("Automatic" does not put a large exact form in front): its exact form asked again with "Always
// exact" and put beside it, "exact ≈ decimal" (an antiderivative: its exact form only, as before)
//   VE01 diff(e^(2x)·sin(9x), x, 2) = 36e^(2x) × cos(9x) − 77e^(2x) × sin(9x) ≈ 36 × 7.389…^x × cos(9x) − …  (until then the decimals only)
//   VE02 antiderivatives: ∫ x³·e^(−x) dx = −(x^3 + 3x^2 + 6x + 6) / e^x + C, ∫ 1/(x⁴ + 1) dx and ∫ 1/(x³ + 1) dx with √2, √3 (until then
//        0.7071… × arctan(1.4142…x + 1) …)
//   VE03 as before: diff(e^(2x)·sin(2x), x, 2) = 8e^(2x) × cos(2x) ≈ …; a decimal typed (e^(2.5x)): decimals; "Always approximate":
//        decimals; a number (∫₀¹ x⁷·ln(1 + x) dx: Giac's exact answer beside it, D-028)
//   VE04 an exact form with a number of 13 digits or more is not put beside it: diff(e^(2x)·sin(9x), x, 14) (85⁷ ≈ 3.2·10¹³)
//   VE05 the preview under the field the same as =
//   VE--  no page errors
// Usage: node tests/ui/test-variableexact210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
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
      if (sessionStorage.getItem('ve')) return; sessionStorage.setItem('ve', '1'); localStorage.clear();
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
      if (mine) { out = { line: String(mine.result), giac: !!mine.cas, check: mine.cas ? mine.cas.check : null, asked: asked.length - a0 }; break; }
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
  const D9 = 'diff(exp(2*x)*sin(9*x), x, 2)';
  let P = await open(browser);
  // VE01
  const d9 = await P.calc(D9);
  check('VE01', 'diff: ' + d9.line, d9.line === '36e^(2x) × cos(9x) − 77e^(2x) × sin(9x) ≈ 36 × 7.38905609893065^x × cos(9x) − 77 × 7.38905609893065^x × sin(9x)' && !d9.giac, d9);
  // VE02
  const i13 = await P.calc('integrate(x^3*exp(-x))'), i02 = await P.calc('integrate(1/(x^4+1))'), i08 = await P.calc('integrate(1/(x^3+1))');
  check('VE02', 'antiderivatives: ' + [i13, i02, i08].map((r) => r.line).join(' | '),
    i13.line === '−(x^3 + 3x^2 + 6x + 6) / e^x + C' && /^\(2 × arctan\(√\(2\) × x \+ 1\)/.test(i02.line || '') && /\+ C$/.test(i02.line || '') && !/\d\.\d/.test(i02.line || '') &&
    /√\(3\)/.test(i08.line || '') && /\+ C$/.test(i08.line || '') && !/\d\.\d/.test(i08.line || '') && ![i13, i02, i08].some((r) => r.giac), [i13, i02, i08]);
  // VE03
  const d2 = await P.calc('diff(exp(2*x)*sin(2*x), x, 2)'), dd = await P.calc('diff(exp(2.5*x)*sin(9*x), x, 2)'), n7 = await P.calc('integrate(x^7*ln(1+x), 0, 1)');
  // VE04
  const d14 = await P.calc('diff(exp(2*x)*sin(9*x), x, 14)');
  // VE05
  const pv = await P.preview(D9);
  await P.ctx.close();
  P = await open(browser, { settings: { approx: 'approx' } });
  const al = await P.calc(D9);
  await P.ctx.close();
  check('VE03', 'as before: ' + d2.line + ' | a decimal typed: ' + dd.line + ' | "Always approximate": ' + al.line + ' | ' + n7.line,
    d2.line === '8e^(2x) × cos(2x) ≈ 8 × 7.38905609893065^x × cos(2x)' && !/ ≈ /.test(dd.line || '') && /\d\.\d/.test(dd.line || '') && al.line === '36 × 7.38905609893065^x × cos(9x) − 77 × 7.38905609893065^x × sin(9x)' &&
    n7.line === '533/6720 ≈ 0.0793154761904762' && n7.giac, [d2, dd, al, n7]);
  check('VE04', '14th derivative: ' + d14.line, !!d14.line && !/ ≈ /.test(d14.line) && /\d\.\d/.test(d14.line), d14);
  const flat = (q) => String(q || '').replace(/\s/g, '');
  check('VE05', 'the preview: "' + pv + '"', /36e\^\(2x\)|36e2x/.test(flat(pv)) && /≈/.test(pv), pv);
  check('VE--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
