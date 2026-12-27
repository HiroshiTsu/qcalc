// (2.1.0, fix/interior-pole, the owner's decision of 12-13 15:31; B-9: interior_pole) A definite integral with no value found, whose
// integrand has a pole inside the interval: "The integral diverges (x = c is a pole inside the interval)", in the 10 languages
//   IP01 ∫₀¹ 1/(x − 1/3) dx (Giac: undef), ∫₀¹ 1/(x − 1/2) dx (Giac's principal value 0, which its check contradicts), ∫₋₁¹ 1/x dx,
//        ∫₋₁² 1/x³ dx, ∫₀^π tan x dx (x = π/2), ∫₁⁰ 1/(x − 1/3) dx (the interval the other way): the message with the point (until then
//        "the integral could not be found" or "the answer found did not pass its check")
//   IP02 not a pole, as before: ∫₋₁¹ sin x / x dx = 2·Si(1) (removable), ∫₀² 1/√|x − 1| dx = 4 and ∫₋₁¹ ln|x| dx = −2 (finite integrals),
//        ∫₋₁¹ 1/x² dx = +∞ (its value), ∫₀¹ 1/(x − 2) dx (the pole outside)
//   IP03 the message in Japanese, German and Korean
//   IP04 the calculation notes: the same message
//   IP--  no page errors
// Usage: node tests/ui/test-interiorpole210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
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
    let b = null;
    if (q.method() === 'POST') { try { b = JSON.parse(q.postData() || ''); if (b && b.expr) asked.push(b.expr); } catch (e) { } }
    if (b && b.expr && o.fake && o.fake[0].test(b.expr)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: b.id, ok: true, result: o.fake[1], ms: 1 }) });
    return route.continue();
  });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('ip')) return; sessionStorage.setItem('ip', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings || {})));
      if (o.notes) localStorage.setItem('qalc.notes', JSON.stringify({ memos: [{ id: 1, title: 'Memo 1', lines: o.notes }], cur: 1 }));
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
  const POLE = /^The integral diverges \(x = (.+) is a pole inside the interval\)$/;
  let P = await open(browser);
  // IP01
  const p = [];
  for (const e of ['integrate(1/(x-1/3), 0, 1)', 'integrate(1/(x-1/2), 0, 1)', 'integrate(1/x, -1, 1)', 'integrate(1/x^3, -1, 2)', 'integrate(tan(x), 0, pi)', 'integrate(1/(x-1/3), 1, 0)']) p.push(await P.calc(e));
  const at = p.map((r) => ((POLE.exec(r.msg || '') || [])[1] || null));
  check('IP01', 'poles: ' + p.map((r) => r.line || r.msg).join(' | '), JSON.stringify(at) === JSON.stringify(['1/3', '1/2', '0', '0', 'π / 2', '1/3']) && p.every((r) => r.line === null), p);
  // IP02
  const q = [];
  for (const e of ['integrate(sin(x)/x, -1, 1)', 'integrate(1/sqrt(abs(x-1)), 0, 2)', 'integrate(ln(abs(x)), -1, 1)', 'integrate(1/x^2, -1, 1)', 'integrate(1/(x-2), 0, 1)']) q.push(await P.calc(e));
  check('IP02', 'not poles: ' + q.map((r) => r.line || r.msg).join(' | '),
    /^2 × Si\(1\) ≈ 1\.8921661407343/.test(q[0].line || '') && q[1].line === '4' && q[2].line === '−2' && q[3].line === '+∞' && /≈ −0\.693147180559945$/.test(q[4].line || '') && q.every((r) => !POLE.test(r.msg || '')), q);
  await P.ctx.close();
  // IP03
  const say = {};
  for (const lang of ['ja', 'de', 'ko']) { P = await open(browser, { lang }); say[lang] = (await P.calc('integrate(1/(x-1/3), 0, 1)')).msg; await P.ctx.close(); }
  check('IP03', 'ja: ' + say.ja + ' | de: ' + say.de + ' | ko: ' + say.ko,
    say.ja === '積分は発散します（x = 1/3 が区間の中の極です）' && say.de === 'Das Integral divergiert (x = 1/3 ist ein Pol im Intervall)' && say.ko === '적분이 발산합니다(구간 안의 극: x = 1/3)', say);
  // IP04 the calculation notes (opened as a finger does, from Tools)
  P = await open(browser, { notes: ['integrate(1/(x-1/3), 0, 1)'] });
  await P.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click()); await sleep(900);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes|計算メモ/.test(b.textContent)).click());
  let N = null;
  for (let i = 0; i < 200; i++) {
    await sleep(300);
    const r = await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => ({ text: l.querySelector('input').value, res: (l.querySelector('.note-res') || {}).textContent || '' })));
    if (r.length && r.every((x) => !x.text.trim() || x.res)) { N = r; break; }
  }
  await P.ctx.close();
  check('IP04', 'the calculation notes: ' + JSON.stringify(N), !!N && /The integral diverges \(x = 1\/3 is a pole inside the interval\)/.test(N[0].res), N);
  check('IP--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
