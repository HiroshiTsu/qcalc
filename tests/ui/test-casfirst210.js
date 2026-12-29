// (2.1.0, feature/cas-rules, D-028) What the owner decided on 12-13 for the rules of PoC-11 (D-024):
//   CF01 a form the rules work out goes to Giac at once (casKind "rule"): ∫₀^(π/4) ln(sin 2x) dx = −π·ln 2/4 in a few seconds (it took 37 s:
//        the engine tried it for its whole time limit, 20 s, first), and the engine is not asked to work it out and keep it
//   CF02 such a form the rules do not take (∫₀^(π/4) ln(sin x) dx): Giac first, then the engine as before: "the integral could not be found"
//        (the same message as before); ln(1 + x)/x on [0, 2] and ln cos as before (rule answers)
//   CF03 the engine has only a decimal: Giac's exact answer beside it when they agree, "= exact ≈ decimal", a line of Giac, checked
//        (N13: ∫₀¹ x⁷·ln(1 + x) dx = 533/6720 ≈ 0.0793…, x⁹: 1627/25200, x¹¹: 18107/332640); the engine's own exact answers stay as they
//        were: x⁸ (the engine's exact form has a fraction of 5 digits: since D-029, feature/defint-exact, shown beside its decimal; until
//        then its decimal first, V2), e^(x²) (erfi), a sum of 60 terms (a fraction of 40 digits: its decimal)
//   CF04 the rest of R-9 through the page: ∫₀^(π/2) ln²(sin x) dx = π³/24 + π·ln²2/2, ∫₀^(π/2) ln(sin x)·ln(cos x) dx = π·ln²2/2 − π³/48,
//        ∫₀^(π/2) sin²x·ln²(sin x) dx, ∫₀¹ x^(√2 − 1)·ln(1 + x) dx (the weighted J_p: ψ); not met: ln³(sin x), ln²(sin x) on [0, π/4]: no answer
//   CF05 the setting "Always approximate": the engine's decimal only (no Giac); a decimal typed (0.5): no Giac
//   CF06 a line of the calculation notes worked out as =: N13-07 exact there too
//   CF--  no page errors
// Usage: node tests/ui/test-casfirst210.js http://127.0.0.1:8787/   (a test server with Giac: tests/server/dev_server.py with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { sameSent } = require('../lib/sent.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
const NOTFOUND = /Could not calculate: the integral could not be found/;

async function open(browser, o) {
  o = Object.assign({ lang: 'en', numeric: null, noRules: false }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  const asked = [], sent = [];
  // (the engine's requests: what was asked to be worked out and kept, with when)
  await ctx.route('**/__dev/send?**', async (route) => {
    const q = route.request();
    try { const b = JSON.parse(q.postData() || ''); if (b && b.cmd === 'calc') sent.push({ expr: b.expr, store: !!b.store, preview: !!b.preview, at: Date.now() }); } catch (e) { }
    return route.continue();
  });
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
  // = for e: its own new line ({ line, check, rule }) or the message under the field once the page is idle
  const calc = async (e) => {
    const n0 = (await hist()).length, t0 = Date.now();
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
    await sleep(400);
    await key('=');
    let out = null, still = 0;
    for (let i = 0; i < 450; i++) {
      await sleep(200);
      const h = (await hist()).slice(n0), mine = h.find((l) => norm(l.input) === norm(e) || norm(l.expr) === norm(e));
      if (mine) { out = { line: String(mine.result), check: mine.cas ? mine.cas.check : null, rule: !!(mine.cas && mine.cas.rule), giac: !!mine.cas, lines: h.length, ms: Date.now() - t0, t0 }; break; }
      const st = await page.evaluate(() => { const m = document.getElementById('msg'); return { msg: m && /error/.test(m.className) ? m.textContent : '', busy: /Calculating|計算中/.test((document.getElementById('preview') || {}).textContent || '') }; });
      still = st.msg && !st.busy ? still + 1 : 0;
      if (still >= 10) { out = { line: null, msg: st.msg, lines: h.length, ms: Date.now() - t0 - 2000, t0 }; break; }
    }
    await key('AC'); await sleep(300);
    return out || { line: null, msg: 'no answer' };
  };
  return { ctx, page, calc, asked, sent };
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  // CF01
  const E1 = 'integrate(ln(sin(2*x)), 0, pi/4)';
  const a1 = await P.calc(E1);
  const kept1 = P.sent.filter((q) => q.store && sameSent(q.expr, E1) && q.at >= a1.t0);
  check('CF01', 'a form of the rules at once: ' + a1.line + ' (' + a1.check + (a1.rule ? ', rule' : '') + ') in ' + a1.ms + ' ms; the engine asked to work it out and keep it: ' + kept1.length + ' times',
    /^−\(π × ln\(2\)\) \/ 4 ≈ −0\.5443965225/.test(a1.line) && a1.rule && a1.check === 'verified' && a1.ms < 8000 && kept1.length === 0, [a1, kept1]);
  // CF02
  const E2 = 'integrate(ln(sin(x)), 0, pi/4)';
  const a2 = await P.calc(E2), b2 = await P.calc('integrate(ln(1+x)/x, 0, 2)'), c2 = await P.calc('integrate(ln(cos(x)), 0, pi/2)');
  const kept2 = P.sent.filter((q) => q.store && sameSent(q.expr, E2) && q.at >= a2.t0);
  check('CF02', 'no rule takes it: Giac first, then the engine (' + kept2.length + ' request): "' + (a2.msg || a2.line) + '"; z = 2: ' + b2.line + '; ln cos: ' + c2.line,
    a2.line === null && NOTFOUND.test(a2.msg) && kept2.length === 1 && /≈ 1\.4367463668/.test(b2.line || '') && b2.rule && /^−\(π × ln\(2\)\) \/ 2/.test(c2.line || '') && c2.rule, [a2, kept2.length, b2, c2]);
  // CF03
  const n7 = await P.calc('integrate(x^7*ln(1+x), 0, 1)'), n9 = await P.calc('integrate(x^9*ln(1+x), 0, 1)'), n11 = await P.calc('integrate(x^11*ln(1+x), 0, 1)');
  const n8 = await P.calc('integrate(x^8*ln(1+x), 0, 1)'), ex = await P.calc('integrate(e^(x^2), 0, 1)'), sm = await P.calc('sum(1/n^2, n, 1, 60)');
  check('CF03', 'the engine only a decimal: x⁷ ' + n7.line + ' (' + n7.check + '), x⁹ ' + n9.line + ', x¹¹ ' + n11.line + '; as before: x⁸ ' + n8.line + ', e^(x²) ' + ex.line + ', Σ ' + sm.line,
    n7.line === '533/6720 ≈ 0.0793154761904762' && n7.giac && n7.check === 'verified' && /^1627\/25200 ≈ 0\.06456349206/.test(n9.line) && n9.giac && /^18107\/332640 ≈ 0\.05443422318/.test(n11.line) && n11.giac &&
    n8.line === '(2/9) × ln(2) − 1879/22680 ≈ 0.0711843822761078' && !n8.giac && /erfi\(1\)/.test(ex.line) && !ex.giac && sm.line === '1.62840551750837' && !sm.giac, [n7, n9, n11, n8, ex, sm]);
  // CF04
  const q1 = await P.calc('integrate(ln(sin(x))^2, 0, pi/2)'), q2 = await P.calc('integrate(ln(sin(x))*ln(cos(x)), 0, pi/2)'), q3 = await P.calc('integrate(sin(x)^2*ln(sin(x))^2, 0, pi/2)'), q4 = await P.calc('integrate(x^(sqrt(2)-1)*ln(1+x), 0, 1)');
  const z1 = await P.calc('integrate(ln(sin(x))^3, 0, pi/2)'), z2 = await P.calc('integrate(ln(sin(x))^2, 0, pi/4)');
  check('CF04', 'R-9: ln² sin ' + q1.line + '; ln sin·ln cos ' + q2.line + '; sin²·ln² sin ' + q3.line + '; J_p ' + q4.line + '; not met: ' + [z1, z2].map((r) => r.line || r.msg).join(' / '),
    /≈ 2\.0466220244727/.test(q1.line || '') && q1.rule && q1.check === 'verified' && /≈ 0\.1087297319540/.test(q2.line || '') && q2.rule && q2.check === 'verified' &&
    /≈ 0\.0862154079617/.test(q3.line || '') && q3.rule && q3.check === 'verified' && /digamma/.test(q4.line || '') && /≈ 0\.3153888223864/.test(q4.line || '') && q4.giac && q4.check === 'verified' &&
    [z1, z2].every((r) => r.line === null && NOTFOUND.test(r.msg)), [q1, q2, q3, q4, z1, z2]);
  await P.ctx.close();
  // CF05
  P = await open(browser, { settings: { approx: 'approx' } }); // ((fix/approx-setting) the setting's value; 'always' was none)
  const al = await P.calc('integrate(x^7*ln(1+x), 0, 1)');
  await P.ctx.close();
  P = await open(browser);
  const dec = await P.calc('integrate(x^7*ln(1+0.5*x), 0, 1)');
  check('CF05', '"Always approximate": ' + al.line + ' (Giac ' + al.giac + '); a decimal typed: ' + dec.line + ' (Giac ' + dec.giac + ')',
    /^0\.0793154761904/.test(al.line || '') && !/\//.test(al.line) && !al.giac && !!dec.line && !/\//.test(dec.line) && !dec.giac, [al, dec]);
  await P.ctx.close();
  // CF06 the calculation notes (opened as a finger does, from Tools)
  P = await open(browser, { notes: ['integrate(x^7*ln(1+x), 0, 1)', 'integrate(ln(sin(2*x)), 0, pi/4)'] });
  await P.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /Tools|道具/.test(b.textContent)).click()); await sleep(900);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((b) => /Calculation notes|計算メモ/.test(b.textContent)).click());
  let N = null;
  for (let i = 0; i < 200; i++) {
    await sleep(300);
    const r = await P.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((l) => ({ text: l.querySelector('input').value, res: (l.querySelector('.note-res') || {}).textContent || '', cas: (l.querySelector('.note-cas') || {}).textContent || '' })));
    if (r.length && r.every((x) => !x.text.trim() || x.res)) { N = r; break; }
  }
  const plain = (t) => String(t || '').replace(/[\s\u202f\u2009]/g, '');
  check('CF06', 'the calculation notes: ' + JSON.stringify(N), !!N && /^=533\/6720≈0\.0793154761/.test(plain(N[0].res)) && N[0].cas === 'Calculated with Giac' && /^=−\(π×ln\(2\)\)\/4≈−0\.5443965/.test(plain(N[1].res)) && N[1].cas === 'Calculated with Giac', N);
  await P.ctx.close();
  check('CF--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
