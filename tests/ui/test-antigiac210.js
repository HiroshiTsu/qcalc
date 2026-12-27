// (2.1.0, fix/anti-giac, the owner's decision of 12-13 15:31; B-9: I07) An antiderivative the engine gives with i or with decimals in it
// (∫√(1 − x²) dx = 0.5 × √(1 − x²) × x − 0.5i × ln(ix + √(1 − x²)) + C, arcsin as a complex logarithm): Giac's instead, when it has
// neither and its derivative is the integrand (B-7's check, verified); else the engine's stays
//   AG01 ∫√(1 − x²) dx: Giac's (x·√(1 − x²) + arcsin x)/2 + C, "Calculated with Giac", verified (until then the engine's with i)
//   AG02 the engine's own exact antiderivatives as before, Giac not asked: ∫ x²·sin x dx, ∫ 1/cos x dx
//   AG03 decimals typed (∫ 0.5·√(1 − x²) dx) or i typed (∫ √(1 − x²) + i dx): the engine's answer as before, Giac not asked
//   AG04 Giac's antiderivative that its check contradicts (here made wrong on purpose: arcsin(x)/2) is not shown: the engine's stays
//   AG05 the calculation notes: the same as = (withGiac)
//   AG--  no page errors
// Usage: node tests/ui/test-antigiac210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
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
      if (sessionStorage.getItem('ag')) return; sessionStorage.setItem('ag', '1'); localStorage.clear();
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
  const SQ = 'integrate(sqrt(1-x^2))';
  let P = await open(browser);
  // AG01
  const a = await P.calc(SQ);
  check('AG01', '∫√(1 − x²) dx: ' + a.line + ' (Giac ' + a.giac + ', ' + a.check + ')',
    /arcsin\(x\)/.test(a.line || '') && /√\(1 − x²\)/.test(a.line) && /\+ C$/.test(a.line) && !/(^|[^a-z])i([^a-z]|$)|\d\.\d/.test(a.line) && a.giac && a.check === 'verified', a);
  // AG02
  const b1 = await P.calc('integrate(x^2*sin(x))'), b2 = await P.calc('integrate(1/cos(x))');
  check('AG02', 'the engine\'s own: ' + b1.line + ' | ' + b2.line, b1.line === '2 × sin(x) × x + (2 − x²) × cos(x) + C' && !b1.giac && b1.asked === 0 && b2.line === 'ln(|1 + sin(x)| / |cos(x)|) + C' && !b2.giac && b2.asked === 0, [b1, b2]);
  // AG03
  const c1 = await P.calc('integrate(0.5*sqrt(1-x^2))'), c2 = await P.calc('integrate(sqrt(1-x^2)+i)');
  check('AG03', 'decimals typed: ' + c1.line + ' | i typed: ' + c2.line, !!c1.line && !c1.giac && c1.asked === 0 && !!c2.line && !c2.giac && c2.asked === 0, [c1, c2]);
  await P.ctx.close();
  // AG04
  P = await open(browser, { fake: [/^integrate\(sqrt\(1-\(?x\^2\)?\),x\)$/, 'asin(x)/2'] }); // ((2.2.1, CA-1) or 1-(x^2): the text for Giac has every parenthesis)
  const d = await P.calc(SQ);
  await P.ctx.close();
  check('AG04', 'Giac\'s contradicted: ' + d.line + ' (Giac ' + d.giac + ', asked ' + d.asked + ')', /0\.5i × ln/.test(d.line || '') && !d.giac && d.asked >= 1, d);
  // AG05 the calculation notes (opened as a finger does, from Tools)
  P = await open(browser, { notes: [SQ] });
  await P.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click()); await sleep(900);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes|計算メモ/.test(b.textContent)).click());
  let N = null;
  for (let i = 0; i < 200; i++) {
    await sleep(300);
    const r = await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => ({ text: l.querySelector('input').value, res: (l.querySelector('.note-res') || {}).textContent || '', cas: (l.querySelector('.note-cas') || {}).textContent || '' })));
    if (r.length && r.every((x) => !x.text.trim() || x.res)) { N = r; break; }
  }
  await P.ctx.close();
  check('AG05', 'the calculation notes: ' + JSON.stringify(N), !!N && /arcsin\(x\)/.test(N[0].res) && N[0].cas === 'Calculated with Giac', N);
  check('AG--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
