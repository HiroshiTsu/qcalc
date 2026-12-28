// (2.1.0, fix/cas-wrong, ChatGPT's review and the reviewer's of 12-13 16:06) Three wrong answers of the paths to Giac:
//   CW01 the rules took only the first integral of an expression: integrate(ln(1+x)/x, 0, 1) + sin(y) was π²/12 (+ sin(y) lost); with
//        + 1, 2 ×, + 5 there was no answer. Now each integral of the expression is worked out by the rules and the rest kept: + 1 →
//        π²/12 + 1, 2 × → π²/6, two integrals → π²/6 (checked by Giac's numerical value); + sin(y): no answer (a letter: not checked)
//   CW02 an interval the other way: integrate(1/x, 1, −1) was Giac's "0", which passed its check (the pole at 0 was looked for between 1
//        and −1 in that order). Now its check contradicts it: not shown. As before: ∫₂⁰ x² dx = −8/3, ∫₋₁¹ 1/x² dx = +∞
//   CW03 the angle in degrees (or gradians): Giac works in radians. integrate(ln(sin(x)), 0, pi/2) was Giac's −π·ln 2/2 (the integral
//        for x in radians), laplace(sin(t)) 1/(s² + 1). Now an expression with sin, cos, arctan … is not given to Giac, nor is an answer of
//        Giac's with one shown: "the symbolic calculations work in radians" when the engine has no answer either; in radians as before.
//        (Not checked here: ∫₀^∞ 1/(1 + x²) dx in degrees is the engine's own "90", before and after: the engine's arctan in degrees,
//        reported on 12-13; ∫₀² 1/(1 + x²) dx "arctan(2) ≈ 63.43…" the same)
//   CW04 the message in Japanese and German
//   CW--  no page errors
// Usage: node tests/ui/test-caswrong210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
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
      if (sessionStorage.getItem('cw')) return; sessionStorage.setItem('cw', '1'); localStorage.clear();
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
  const ANGLE = /^Could not calculate: the symbolic calculations \(Giac\) work in radians; set the angle to radians$/;
  let P = await open(browser);
  // CW01
  const a = [];
  for (const e of ['integrate(ln(1+x)/x,0,1)+sin(y)', 'integrate(ln(1+x)/x,0,1)+1', '2*integrate(ln(1+x)/x,0,1)', 'integrate(ln(1+x)/x,0,1)+integrate(ln(1+x)/x,0,1)', 'integrate(ln(1+x)/x,0,1)']) a.push(await P.calc(e));
  check('CW01', 'the rest of the expression kept: ' + a.map((r) => r.line || r.msg).join(' | '),
    a[0].line === null && a[1].line === 'π² / 12 + 1 ≈ 1.82246703342411' && a[1].check === 'verified' && a[2].line === 'π² / 6 ≈ 1.64493406684823' && a[2].check === 'verified' &&
    a[3].line === 'π² / 6 ≈ 1.64493406684823' && a[4].line === 'π² / 12 ≈ 0.822467033424113', a);
  // CW02
  const b = [];
  for (const e of ['integrate(1/x,1,-1)', 'integrate(1/x,-1,1)', 'integrate(x^2,2,0)', 'integrate(1/x^2,-1,1)']) b.push(await P.calc(e));
  check('CW02', 'the other way: ' + b.map((r) => r.line || r.msg).join(' | '), b[0].line === null && b[1].line === null && b[2].line === '−8/3 ≈ −2.66666666666667' && b[3].line === '+∞', b);
  // CW03 (radians: as before)
  const r1 = await P.calc('integrate(ln(sin(x)),0,pi/2)'), r2 = await P.calc('laplace(sin(t), t, s)');
  await P.ctx.close();
  P = await open(browser, { settings: { angle: 'deg' } });
  const d1 = await P.calc('integrate(ln(sin(x)),0,pi/2)'), d2 = await P.calc('laplace(sin(t), t, s)');
  await P.ctx.close();
  P = await open(browser, { settings: { angle: 'gra' } });
  const g1 = await P.calc('laplace(cos(t), t, s)');
  await P.ctx.close();
  check('CW03', 'radians: ' + r1.line + ' | ' + r2.line + '; degrees: ' + [d1, d2].map((r) => r.line || r.msg).join(' | ') + '; gradians: ' + (g1.line || g1.msg),
    /^−\(π × ln\(2\)\) \/ 2/.test(r1.line || '') && r1.giac && /^1 \/ \('?s'?² \+ 1\)$/.test(r2.line || '') && r2.giac &&
    !/π × ln\(2\)/.test(d1.line || '') && !d1.giac && d2.line === null && ANGLE.test(d2.msg || '') && g1.line === null && ANGLE.test(g1.msg || ''), [r1, r2, d1, d2, g1]);
  // CW04
  const say = {};
  for (const lang of ['ja', 'de']) { P = await open(browser, { lang, settings: { angle: 'deg' } }); say[lang] = (await P.calc('laplace(sin(t), t, s)')).msg; await P.ctx.close(); }
  check('CW04', 'ja: ' + say.ja + ' | de: ' + say.de, say.ja === '計算できませんでした（記号計算（Giac）はラジアンで計算します。角度をラジアンにしてください）' &&
    say.de === 'Nicht berechenbar: Das symbolische Rechnen (Giac) rechnet im Bogenmaß; den Winkel auf Bogenmaß stellen', say);
  check('CW--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
