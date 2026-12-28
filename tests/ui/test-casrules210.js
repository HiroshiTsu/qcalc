// (2.1.0, feature/cas-rules; PoC-11, D-024, D-028; R-9 of the review of 12-13) Definite integrals Giac leaves as they are, worked out by general rules
// with their conditions (cas.js RULES): the answer shown as Giac's (h.cas.rule, h.cas.check), checked against Giac's numerical integral;
// integrals whose conditions do not hold get no answer. Answers of Giac are changed by the test where said (page.route on __dev/giac).
//   CR01 D09 ∫₀¹ ln(1+x)/x dx = π²/12 (term by term, the alternating ζ(2)), a line of Giac, verified, from a rule
//   CR02 D12 ∫₀^(π/2) ln(sin x) dx = −π·ln 2/2 (Beta's derivative), and with the variable t
//   CR03 Li₂: ∫₀¹ ln(1 + x/2)/x dx = −Li(2, −1/2); ∫₀² ln(1+x)/x dx (z = 2 > 1: the inversion) = π²/6 + Li(2, −1/2) + ln²2/2
//   CR04 the Beta rule and the scale: ∫₀^(π/2) sin⁴x·ln(sin x) dx = 7π/64 − 3π·ln 2/16; ∫₀^(π/4) ln(sin 2x) dx = −π·ln 2/4
//   CR05 the conditions not met, no answer ("the integral could not be found"): ln(1 − 2x)/x on [0, 1] (the logarithm of a negative
//        number), ln(sin x) on [0, π/4] (not a quarter period); ln(1+x)/(x − ½) (a pole inside, ln(3/2)/(x − ½) near it: the integral
//        diverges): ((2.1.0, fix/cas-wrong) "The integral diverges (x = 1/2 is a pole inside the interval)", D-031 and B-10 H07: the pole is
//        looked for before Giac and its rules are asked; until then "the integral could not be found")
//   CR06 a rule's answer Giac's numerical integral does not confirm (made 0.9 here): not shown ("did not pass its check")
//   CR07 a Giac without the rules (the request of their definitions fails): D09 as before, no answer, nothing wrong shown
//   CR08 Japanese: D12 shown; no page errors
// Usage: node tests/ui/test-casrules210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
const NOPASS = /Could not calculate: the answer found did not pass its check/, NOTFOUND = /Could not calculate: the integral could not be found/;

async function open(browser, o) {
  o = Object.assign({ lang: 'en', numeric: null, noRules: false }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  const asked = [];
  await ctx.route('**/__dev/giac?sid=**', async (route) => {
    const q = route.request();
    if (q.method() !== 'POST') return route.continue();
    let body = null;
    try { body = JSON.parse(q.postData() || ''); } catch (e) { body = null; }
    if (body && body.expr) asked.push(body.expr);
    if (body && body.expr && o.numeric && o.numeric[0].test(body.expr)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: body.id, ok: true, result: o.numeric[1], ms: 1 }) });
    if (body && body.expr && o.noRules && /^qr_hasint\(/.test(body.expr)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: body.id, ok: false, error: 'stopped', code: 'crash' }) });
    return route.continue();
  });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('cr')) return; sessionStorage.setItem('cr', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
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
  // = for e: its own new line ({ line, check, rule }) or the message under the field once the page is idle
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(400);
    await key('=');
    let out = null, still = 0;
    for (let i = 0; i < 450; i++) {
      await sleep(200);
      const h = (await hist()).slice(n0), mine = h.find((l) => norm(l.input) === norm(e) || norm(l.expr) === norm(e));
      if (mine) { out = { line: String(mine.result), check: mine.cas ? mine.cas.check : null, rule: !!(mine.cas && mine.cas.rule), giac: !!mine.cas, lines: h.length }; break; }
      const st = await page.evaluate(() => { const m = document.getElementById('msg'); return { msg: m && /error/.test(m.className) ? m.textContent : '', busy: /Calculating|計算中/.test((document.getElementById('preview') || {}).textContent || '') }; });
      still = st.msg && !st.busy ? still + 1 : 0;
      if (still >= 10) { out = { line: null, msg: st.msg, lines: h.length }; break; }
    }
    await key('AC'); await sleep(300);
    return out || { line: null, msg: 'no answer' };
  };
  return { ctx, page, calc, asked };
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  const d09 = await P.calc('integrate(ln(1+x)/x, 0, 1)');
  check('CR01', 'D09: ' + d09.line + ' (' + d09.check + (d09.rule ? ', rule' : '') + ')', /^π² \/ 12 ≈ 0\.8224670334/.test(d09.line) && d09.giac && d09.rule && d09.check === 'verified', d09);
  const d12 = await P.calc('integrate(ln(sin(x)), 0, pi/2)'), d12t = await P.calc('integrate(ln(sin(t)), 0, pi/2, t)');
  check('CR02', 'D12: ' + d12.line + ' (' + d12.check + '); with t: ' + d12t.line, /^−\(π × ln\(2\)\) \/ 2 ≈ −1\.088793045/.test(d12.line) && d12.rule && d12.check === 'verified' && d12t.line === d12.line && d12t.rule, [d12, d12t]);
  const li = await P.calc('integrate(ln(1+(1/2)*x)/x, 0, 1)'), inv = await P.calc('integrate(ln(1+x)/x, 0, 2)');
  check('CR03', 'Li₂: ' + li.line + '; z = 2: ' + inv.line, /^−Li\(2, −1\/2\) ≈ 0\.4484142069/.test(li.line) && li.rule && li.check === 'verified' &&
    /Li\(2, −1\/2\)/.test(inv.line) && /ln\(2\)²/.test(inv.line) && /≈ 1\.4367463668/.test(inv.line) && inv.rule && inv.check === 'verified', [li, inv]);
  const b4 = await P.calc('integrate(sin(x)^4*ln(sin(x)), 0, pi/2)'), sc = await P.calc('integrate(ln(sin(2*x)), 0, pi/4)');
  check('CR04', 'Beta: ' + b4.line + '; scale: ' + sc.line, /^\(7\/64\) × π − \(3\/16\) × π × ln\(2\) ≈ −0\.0646856954/.test(b4.line) && b4.rule && b4.check === 'verified' &&
    /^−\(π × ln\(2\)\) \/ 4 ≈ −0\.5443965225/.test(sc.line) && sc.rule && sc.check === 'verified', [b4, sc]);
  const n1 = await P.calc('integrate(ln(1-2*x)/x, 0, 1)'), n2 = await P.calc('integrate(ln(sin(x)), 0, pi/4)'), n3 = await P.calc('integrate(ln(1+x)/(x-1/2), 0, 1)');
  check('CR05', 'conditions not met, no answer: ' + [n1, n2, n3].map((r) => r.line || r.msg).join(' / '), [n1, n2].every((r) => r.line === null && NOTFOUND.test(r.msg) && r.lines === 0) &&
    n3.line === null && n3.msg === 'The integral diverges (x = 1/2 is a pole inside the interval)' && n3.lines === 0, [n1, n2, n3]);
  const asked = P.asked.slice();
  await P.ctx.close();
  // CR06
  P = await open(browser, { numeric: [/^evalf\(integrate\(ln\(1\+x\)\/x,x,0,1\)\)$/, '0.9'] });
  const w = await P.calc('integrate(ln(1+x)/x, 0, 1)');
  check('CR06', 'Giac\'s numerical integral made 0.9: ' + (w.msg || w.line), w.line === null && NOPASS.test(w.msg) && w.lines === 0, w);
  await P.ctx.close();
  // CR07
  P = await open(browser, { noRules: true });
  const nr = await P.calc('integrate(ln(1+x)/x, 0, 1)');
  check('CR07', 'a Giac without the rules: ' + (nr.msg || nr.line), nr.line === null && NOTFOUND.test(nr.msg) && nr.lines === 0, nr);
  await P.ctx.close();
  // CR08
  P = await open(browser, { lang: 'ja' });
  const j = await P.calc('integrate(ln(sin(x)), 0, pi/2)');
  check('CR08', '日本語：' + (j.line || j.msg) + '; no page errors (' + errors.length + '); the rules defined before each call (' + asked.filter((e) => /^qr_hasint\(/.test(e)).length + ' times)',
    /^−\(π × ln\(2\)\) \/ 2/.test(j.line || '') && j.rule && !errors.length && asked.filter((e) => /^qr_hasint\(/.test(e)).length >= 6, [j, errors]);
  await P.ctx.close();
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
