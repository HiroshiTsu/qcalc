// (2.1.0, fix/cas-wrong, B-10 H09 and M01: ChatGPT's review of 12-13) The translation for Giac and an exception while = works it out
//   CI01 H09: no other expression than the one typed goes to Giac: laplace(1 2*t, t, s) ("1 2" was sent as 12: 12/s²), sum(x, 1, n, x, 22)
//        (22 dropped: n(n + 1)/2), laplace(t, 5, s) (as laplace(t, t, s)), limit(x, 0, x, 7) (7 dropped): no answer of Giac's for them
//        (the engine's answer or message stands)
//   CI02 as before: laplace(12*t, t, s) = 12/s², sum(x, 1, n, x) = n(n + 1)/2, limit(2·|x|/x, 0, x, 1) = 2 (a side ±1), 2x·3 products
//        (implicit products with spaces: integrate(2 x, 0, 1) = 1), the decimal comma of German (integrate(1,5 x; 0; 1) = 0,75)
//   CI03 M01: partfrac(., x) (an exception in the translation until then, and every = after it said "still working out"): a message,
//        and 2 + 3 × 4 = 14 right after it
//   CI04 M01: an exception when the request is sent (made on purpose): the message, and 2 + 3 × 4 = 14 after it
//   CI05 A10: laplace(√pi·t, t, s) = √π/s² (√pi was read √p · i: i·√p/s²), as laplace(√(pi)·t, t, s)
//   CI06 A11: a line worked out in radians, diff(x²·sin(30), x), edited in place with the angle set to degrees now: its exact form is that of
//        radians (2 × sin(30) × x ≈ −1.976…·x), as its decimal (it was "x ≈ −1.976…·x": the exact form asked again in degrees)
//   CI--  no page errors (CI04's own exception aside)
// Usage: node tests/ui/test-casinput210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const NEXT_ANGLE = require('./next-angle.js');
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
      if (sessionStorage.getItem('ci')) return; sessionStorage.setItem('ci', '1'); localStorage.clear();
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
  let P = await open(browser);
  // CI01
  const a = [];
  for (const e of ['laplace(1 2*t,t,s)', 'sum(x,1,n,x,22)', 'laplace(t,5,s)', 'limit(x,0,x,7)']) { const r = await P.calc(e); a.push({ e, line: r.line, msg: r.msg, giac: r.giac }); }
  check('CI01', 'not sent as another expression: ' + a.map((r) => r.e + ' → ' + (r.line || r.msg)).join(' | '),
    a.every((r) => !r.giac) && a[0].line !== '12 / \'s\'²' && !/^\('?n'?² \+ 'n'\) \/ 2$|n'² \/ 2 \+/.test(a[1].line || ''), a);
  // CI02
  const b = [];
  for (const e of ['laplace(12*t,t,s)', 'sum(x,1,n,x)', 'limit(2*abs(x)/x, 0, x, 1)', 'integrate(2 x, 0, 1)']) { const r = await P.calc(e); b.push({ e, line: r.line, msg: r.msg, giac: r.giac }); }
  // CI03
  const p1 = await P.calc('partfrac(.,x)'), p2 = await P.calc('2+3*4');
  await P.ctx.close();
  P = await open(browser, { lang: 'de', settings: { numfmt: 'comma' } });
  // (German with the decimal comma: the line keeps the expression as the engine reads it, so its answer is read from the newest lines)
  const deLines = [];
  for (const e of ['integrate(1,5*x; 0; 1)', '1,5+1']) {
    await P.page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(400);
    await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === '=').click());
    await sleep(2500);
    await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === 'AC').click());
    await sleep(300);
  }
  const hd = await P.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((l) => String(l.result)); });
  const de = { line: hd[0] || null }, de2 = { line: hd[1] || null };
  await P.ctx.close();
  check('CI02', 'as before: ' + b.map((r) => r.e + ' = ' + (r.line || r.msg)).join(' | ') + ' | de: ' + (de.line || de.msg) + ', ' + (de2.line || de2.msg),
    /^12 \/ '?s'?²$/.test(b[0].line || '') && /n/.test(b[1].line || '') && b[2].line === '2' && b[3].line === '1' && /^0[.,]75$|^3\/4 = 0[.,]75$/.test(de.line || '') && /^2[.,]5$/.test(de2.line || ''), [b, de, de2]); // (the line keeps the engine's form; it is shown with the comma)
  check('CI03', 'partfrac(., x): ' + (p1.line || p1.msg) + '; then 2 + 3 × 4 = ' + p2.line, p2.line === '14', [p1, p2]);
  // CI04
  P = await open(browser);
  await P.page.evaluate(() => { const g = window.QalcDev || window.QalcNative || {}; const k = typeof g.send === 'function' ? 'send' : null; if (k) { const f = g[k]; let once = true; g[k] = function () { const a = String(arguments[0] || ''); if (once && /"cmd":"calc"/.test(a) && /9\+9/.test(a) && /"store":true/.test(a)) { once = false; throw new Error('test: the request could not be sent'); } return f.apply(this, arguments); }; window.__ciHook = k; } });
  const hook = await P.page.evaluate(() => window.__ciHook || null);
  const c1 = await P.calc('9+9'), c2 = await P.calc('2+3*4');
  await P.ctx.close();
  check('CI04', 'an exception when sent (' + hook + '): ' + (c1.line || c1.msg) + '; then 2 + 3 × 4 = ' + c2.line, !!hook && c2.line === '14', [hook, c1, c2]);
  // CI05
  P = await open(browser);
  const r1 = await P.calc('laplace(√pi*t,t,s)'), r2 = await P.calc('laplace(√(pi)*t,t,s)');
  check('CI05', '√pi: ' + (r1.line || r1.msg) + ' | √(pi): ' + (r2.line || r2.msg), r1.line === r2.line && /√\(π\)/.test(r1.line || '') && !/'?p'?/.test((r1.line || '').replace(/π/g, '')), [r1, r2]);
  // CI06
  const D = 'diff(x^2*sin(30),x)';
  const d0 = await P.calc(D);
  await P.page.evaluate(NEXT_ANGLE); await sleep(600);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === 'AC').click()); await sleep(500);
  const ex = await P.page.$$('.h-expr'); await ex[ex.length - 1].click(); await sleep(500);
  await P.page.evaluate((v) => { const e = document.getElementById('expr'); e.value = v; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, D + ' ');
  await sleep(300);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
  await sleep(4000);
  const h = await P.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return a.map((l) => ({ r: String(l.result), angle: l.angle || null })); });
  const angleNow = await P.page.evaluate(() => (document.querySelector('#chip-angle .chip-unit') || {}).textContent || '');
  await P.ctx.close();
  const last = h[h.length - 1] || {};
  check('CI06', 'radians: ' + d0.line + '; edited in ' + angleNow + ': ' + last.r, /^2 × sin\(30\) × x ≈ −1\.97606324818572/.test(d0.line || '') && /^2 × sin\(30\) × x ≈ −1\.97606324818572/.test(last.r || '') && /DEG|度/.test(angleNow), [d0, h, angleNow]);
  const own = errors.filter((m) => !/test: the request could not be sent/.test(m));
  check('CI--', 'no page errors', own.length === 0, own);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
