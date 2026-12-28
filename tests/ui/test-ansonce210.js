// (2.1.0, fix/cas-wrong, B-10 H08: ChatGPT's review of 12-13) One = that records one line keeps one ans. When Giac's answer took the place
// of the engine's (which the engine had kept as ans already), it was kept again: 7, then ∫₀¹ x⁴(1 − x)⁵ dx, and ans2 was 0.000793…
// (the engine's decimal of the same line), not 7. Now Giac's answer takes the place of the engine's (set_ans): one ans per line
//   AO01 7, ∫₀¹ x⁴(1 − x)⁵ dx (the engine's decimal, Giac's 1/1260 beside it, D-028): ans2 = 7, ans its value (the line's decimal)
//   AO02 the other paths to Giac: ∫₀^∞ 1/(x⁴ + 1) dx (the engine first, then Giac), laplace(sin(t)) (Giac only), ∫₀^(π/2) ln(sin x) dx (the
//        rules first), ∫√(1 − x²) dx (fix/anti-giac's "anti"): each after 7, ans2 = 7
//   AO03 3, 5, 7, ∫₀¹ x⁴(1 − x)⁵ dx: ans = 1/1260, ans2 = 7, ans3 = 5, ans4 = 3 (read at once: [ans, ans2, ans3, ans4])
//   AO04 no line, no ans: 5, 7, then ∫₀¹ 1/(x − 1/3) dx (no answer): ans = 7, ans2 = 5 (the engine's unstore: ans2 was 7)
//   AO05 the newest line edited in place (∫₀¹ x⁴(1 − x)⁵ dx to ∫₀¹ x⁴(1 − x)⁶ dx): ans = its answer, ans2 = 7 still
//   AO--  no page errors
// Usage: node tests/ui/test-ansonce210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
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
      if (sessionStorage.getItem('ao')) return; sessionStorage.setItem('ao', '1'); localStorage.clear();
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
  const I = 'integrate(x^4*(1-x)^5,0,1)';
  // ans … ans4 read at once (each = keeps its own answer as ans: reading them one by one would move them)
  // ((2.2.1, 12-23) only those there are: an ans that is not there is refused with the whole vector since fix/random-walk-221 (RW-1: "There is no answer
  // for “ans3” yet"; until then it stood as "undefined" in it); a refused one keeps no ans, so the ones after it are the same)
  const ansv = async (P) => { let r = null; for (const l of ['[ans, ans2, ans3, ans4]', '[ans, ans2, ans3]', '[ans, ans2]', '[ans]']) { r = await P.calc(l); if (r.line) break; } const t = String(r.line || '').split(/ [=≈] /)[0].trim(); return t.replace(/^\[|\]$/g, '').split(/\s{2,}/); };
  // AO01
  let P = await open(browser);
  await P.calc('7'); const a = await P.calc(I); const A = await ansv(P);
  await P.ctx.close();
  check('AO01', '7, ' + I + ' = ' + a.line + ' (Giac ' + a.giac + '): ans, ans2 = ' + A.slice(0, 2).join(', '), /^1\/1260 ≈ 0\.000793650793650794$/.test(a.line || '') && a.giac && /^1\/1260$|^0\.000793650793650794$/.test(A[0]) && A[1] === '7', [a, A]);
  // AO02
  const o = [];
  for (const e of ['integrate(1/(x^4+1), 0, inf)', 'laplace(sin(t), t, s)', 'integrate(ln(sin(x)),0,pi/2)', 'integrate(sqrt(1-x^2))']) {
    P = await open(browser); await P.calc('7'); const r = await P.calc(e); o.push({ e, line: r.line, giac: r.giac, ans: await ansv(P) }); await P.ctx.close();
  }
  check('AO02', 'the other paths: ' + o.map((q) => q.e + ' = ' + q.line + ', ans2 = ' + q.ans[1]).join(' | '), o.every((q) => q.giac && q.ans[1] === '7'), o);
  // AO03
  P = await open(browser);
  for (const e of ['3', '5', '7', I]) await P.calc(e);
  const N = await ansv(P);
  await P.ctx.close();
  check('AO03', '3, 5, 7, ' + I + ': ans … ans4 = ' + N.join(', '), /^1\/1260$|^0\.000793650793650794$/.test(N[0]) && N[1] === '7' && N[2] === '5' && N[3] === '3', N);
  // AO04
  P = await open(browser);
  await P.calc('5'); await P.calc('7'); const f1 = await P.calc('integrate(1/(x-1/3),0,1)'); const F = await ansv(P);
  await P.ctx.close();
  check('AO04', 'no line: ' + (f1.line || f1.msg) + '; ans, ans2 = ' + F.slice(0, 2).join(', '), f1.line === null && F[0] === '7' && F[1] === '5', [f1, F]);
  // AO05
  P = await open(browser);
  await P.calc('7'); await P.calc(I);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === 'AC').click()); await sleep(500);
  const ex = await P.page.$$('.h-expr'); await ex[ex.length - 1].click(); await sleep(500);
  await P.page.evaluate(() => { const e = document.getElementById('expr'); e.value = 'integrate(x^4*(1-x)^6,0,1)'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(300);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
  // ((2.2.0, 12-20: the reviewer saw this wait run out after AO04 under qemu, not seen again here in 5 runs) a wait that runs out is a
  // FAIL of AO05 with what the page shows (the field, the message, the lines, whether a line is being edited), not an exception that
  // stops the test without saying why
  let waited = null;
  try {
    await P.page.waitForFunction(() => { try { const t = localStorage.getItem('qalc.history') || '[]'; const h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length === 2 && /x\^4\*\(1-x\)\^6/.test(String(h[1].input || h[1].expr || '')); } catch (e) { return false; } }, null, { timeout: 90000 });
    waited = true;
  } catch (e) {
    waited = await P.page.evaluate(() => ({ expr: (document.getElementById('expr') || {}).value, msg: ((document.getElementById('msg') || {}).textContent || '').slice(0, 200),
      editing: !!document.querySelector('.h-item.editing, .hist-edit, [data-editing]'), lines: (localStorage.getItem('qalc.history') || '').slice(-400) })).catch((x) => String(x));
  }
  await sleep(1500);
  const E = waited === true ? await ansv(P) : [];
  await P.ctx.close();
  check('AO05', 'the newest line edited: ans, ans2 = ' + E.slice(0, 2).join(', '), waited === true && /^1\/2310$|^0\.000432900432900433$/.test(E[0]) && E[1] === '7', waited === true ? E : { waited });
  check('AO--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
