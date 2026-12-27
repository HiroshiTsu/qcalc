// (2.1.0, fix/approx-setting, the owner's decision of 12-13 15:31) The setting "Always approximate" is approx: 'approx'. The page
// compared it with 'always' (a value it never has) where Giac's answers are written out, and sent approx: 'always' to the engine in its
// checks (the engine knows 'exact', 'approx' and 'dual': 'always' was automatic)
//   AS01 "Always approximate": Giac's answer as its decimal only (∫₀^∞ 1/(x⁴ + 1) dx ≈ 1.11…; until then π/(2√2) ≈ 1.11…, while the
//        engine's own answers are decimals only with this setting: ∫₀¹ x⁷·ln(1 + x) dx); a Giac answer with a letter: ilaplace(1/(s + 1))
//        as the engine writes it with this setting (0.3678…^t), as the engine's own (diff(e^(−t), t))
//   AS02 "Automatic" as before: π / (2 × √(2)) ≈ 1.11…, 1 / e^t, Giac's exact answer beside the engine's decimal (533/6720 ≈ 0.0793…)
//   AS03 "Always exact" as before: π / (2 × √(2))
//   AS04 the checks (approx: 'approx' to the engine now) as before: ∫ 1/(1 + e^x) dx, eigenvalues([[2,1],[1,2]]), ∫₀^∞ sin x / x dx and
//        533/6720 verified; a Giac answer the check contradicts is still not shown (∫₀¹ 1/(x − 1/2) dx: its principal value 0; ((2.1.0,
//        fix/cas-wrong) "The integral diverges (x = 1/2 is a pole inside the interval)": the pole is looked for before Giac, D-031, B-10 H07)
//   AS--  no page errors
// Usage: node tests/ui/test-approxsetting210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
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
      if (sessionStorage.getItem("as")) return; sessionStorage.setItem("as", "1"); localStorage.clear();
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
  const E1 = 'integrate(1/(x^4+1), 0, inf)', E7 = 'integrate(x^7*ln(1+x), 0, 1)', EL = 'ilaplace(1/(s+1), s, t)', ED = 'diff(e^(-t), t)';
  // AS01
  let P = await open(browser, { settings: { approx: 'approx' } });
  const a1 = await P.calc(E1), a7 = await P.calc(E7), aL = await P.calc(EL), aD = await P.calc(ED);
  await P.ctx.close();
  check('AS01', '"Always approximate": ' + a1.line + ' (Giac ' + a1.giac + '); x⁷ ' + a7.line + '; ilaplace ' + aL.line + ' (Giac ' + aL.giac + '); diff ' + aD.line,
    /^1\.1107207345395\d*$/.test(a1.line || '') && a1.giac && /^0\.0793154761904\d*$/.test(a7.line || '') && !a7.giac &&
    /^0\.367879441171442\^/.test(aL.line || '') && aL.giac && /0\.367879441171442\^/.test(aD.line || '') && !/e\^/.test(aD.line || ''), [a1, a7, aL, aD]);
  // AS02
  P = await open(browser);
  const b1 = await P.calc(E1), b7 = await P.calc(E7), bL = await P.calc(EL);
  check('AS02', '"Automatic": ' + b1.line + '; x⁷ ' + b7.line + '; ilaplace ' + bL.line,
    b1.line === 'π / (2 × √(2)) ≈ 1.11072073453959' && b1.giac && b7.line === '533/6720 ≈ 0.0793154761904762' && b7.giac && /^1 \/ e\^'?t'?$/.test(bL.line || '') && bL.giac, [b1, b7, bL]);
  // AS04 (the same page)
  const c1 = await P.calc('integrate(1/(1+exp(x)))'), c2 = await P.calc('eigenvalues([[2,1],[1,2]])'), c3 = await P.calc('integrate(sin(x)/x, 0, inf)'), c4 = await P.calc('integrate(1/(x-1/2), 0, 1)');
  await P.ctx.close();
  // AS03
  P = await open(browser, { settings: { approx: 'exact' } });
  const e1 = await P.calc(E1);
  await P.ctx.close();
  check('AS03', '"Always exact": ' + e1.line, e1.line === 'π / (2 × √(2))' && e1.giac, e1);
  check('AS04', 'the checks: ' + [c1, c2, c3].map((r) => r.line + ' (' + r.check + ')').join('; ') + '; ∫₀¹ 1/(x − 1/2) dx: ' + (c4.line || c4.msg) + '; ' + b7.check,
    c1.check === 'verified' && c2.check === 'verified' && /^\[1  3\]$/.test(c2.line || '') && c3.check === 'verified' && /^π \/ 2/.test(c3.line || '') && b7.check === 'verified' &&
    c4.line === null && /did not pass its check|could not be found|The integral diverges \(x = 1\/2 is a pole inside the interval\)/.test(c4.msg || ''), [c1, c2, c3, c4]);
  check('AS--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
