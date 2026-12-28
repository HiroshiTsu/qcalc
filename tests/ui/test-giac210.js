// (2.1.0, feature/cas-giac, D-018 to D-020) Giac, the symbolic calculations, in the page: what the engine (libqalculate) cannot work out or
// cannot be asked goes to Giac, and Giac's answer is worked out by the engine with the digits of now and kept as ans; the line says
// "Calculated with Giac". The test server runs Giac (tests/server/dev_server.py with DEV_GIAC, the x86-64 build of build-giac.sh).
//   GC01 integrate(sin(x)/x, 0, ∞) (D04): the preview says that = asks Giac; = π/2 ≈ 1.5707963…, "Calculated with Giac" under its line and
//        at once under the answer kept in the field
//   GC02 integrate(1/(1+x^4), 0, ∞) (D08): π/(2√2) ≈ 1.1107207…
//   GC03 eigenvalues([[2,1],[1,2]]) (M03): [1 3] (in increasing order); eigenvectors [1 −1; 1 1]
//   GC04 laplace(sin(t)) = 1/(s² + 1) and ilaplace(1/(s+1)) = e^(−t): s and t as letters (not the second and the tonne)
//   GC05 partfrac(1/(x^2−1)): two fractions; sum(1/k^2, 1, ∞, k) = π²/6 (until 2.1.0: "An infinite sum cannot be worked out");
//        sum(k^2, k, 1, n) = n³/3 + n²/2 + n/6
//   GC06 ans after a line of Giac: ans × 2 = π ≈ 3.14159… (as after π/2 typed: the engine keeps the decimal with "Automatic")
//   GC07 limit(sin(1/x), 0): "the limit does not exist"; integrate(x^x): "the integral could not be found" (Giac has none either)
//   GC08 what the engine works out stays the engine's: 1 + 1 = 2, integrate(x^2, 0, 1) = 1/3, limit(sin(x)/x, 0) = 1, no line of Giac;
//        1/0 says "divides by zero" (D-020)
//   GC09 200,000 digits (QCalc Pro): the answer of integrate(sin(x)/x, 0, ∞) has the same 200,000 digits as π/2 worked out by the engine
//   GC10 without Giac (a build without it): eigenvalues(…) gives no line and says that it needs Giac; integrate(sin(x)/x, 0, ∞) says that
//        the integral could not be found (as before)
//   GC11 Japanese: 「Giac で計算」, the preview's words and the version in the list in Japanese
//   GC12 the list "Technologies in use" (D-021): the row of Giac, available before it was used, in use after; not available without it
//   GC13 integrate(sin(x)/x, x, 0, ∞) (the variable second, DI03 of test-defint210.js): π/2 with Giac, as GC01
//   GC14 an integral to ∞ that the engine works out exactly, with the same value as Giac's: the engine's answer stays as before, no line of
//        Giac (integrate(sin(x)×e^(−x), 0, ∞) = 1/2 = 0.5, integrate(e^(−x^2), −∞, ∞) = √π ≈ 1.77…; refcheck F24, F03)
//   GC15 a differential equation of the second order (D-018; the engine leaves it as it is): dsolve(diff(y, x, 2) = −y) = C₁ cos x + C₂ sin x,
//        dsolve(diff(y, x, 2) − 3diff(y, x) + 2y = 0) = C₁ e^(2x) + C₂ eˣ; one of the first order stays the engine's (dsolve(diff(y, x) = y) = eˣ × C)
//   GC--  no page errors
// Usage: node tests/ui/test-giac210.js http://127.0.0.1:8787/   (the server with DEV_GIAC)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en', settings: {}, giac: true }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    if (!o.giac) {
      let dev;
      Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => { dev = v; delete v.giacSend; delete v.giacPresent; delete v.giacCancel; } });
    }
    try {
      if (sessionStorage.getItem('gc')) return; sessionStorage.setItem('gc', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, auto_rates: false }, o.settings)));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1000);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const type = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  // the preview (its answer or its words) once it has settled, then =: the new line (its answer and whether Giac worked it out), or the message
  const calc = async (e, wait) => {
    const n0 = (await hist()).length;
    await type(e);
    let pre = '', last = '', same = 0;
    for (let i = 0; i < 60; i++) {
      await sleep(200);
      pre = await page.evaluate(() => (document.getElementById('preview').innerText.trim() + ' | ' + ((document.getElementById('msg') || {}).textContent || '')).trim());
      // ((the review of 12-13, LOW-6) an empty preview is not settled until 4 s: the hint "Press = to calculate it with Giac" comes
      // 0.8 s after the typing, and on a slow machine (the engine and Giac under qemu) the empty preview was the same four times, so
      // = was pressed before it came (GC11 failed twice))
      const empty = pre.replace(/[\s|]/g, '') === '';
      same = pre === last && !/Calculating|計算中/.test(pre) && (!empty || i >= 20) ? same + 1 : 0; last = pre;
      if (same >= 4) break;
    }
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < (wait || 240); i++) {
      await sleep(250);
      const h = await hist();
      const msg = await page.evaluate(() => { const m = document.getElementById('msg'); return m && /error/.test(m.className) ? m.textContent : ''; });
      if (h.length > n0) {
        await sleep(400);
        const shown = await page.evaluate(() => { const it = document.querySelectorAll('#history .h-item'); const x = it[it.length - 1]; return x ? { giac: !!x.querySelector('.h-cas'), cas: (x.querySelector('.h-cas') || {}).textContent || '' } : {}; });
        const line = h[h.length - 1];
        // (kept: the words under the answer kept in the field, where "Calculated with Giac" shows at once)
        const kept = await page.evaluate(() => ((document.getElementById('msg') || {}).textContent || '').trim());
        return { line: String(line.result), giac: shown.giac, casText: shown.cas, cas: line.cas || null, pre, msg: '', kept };
      }
      if (msg && i > 8) return { line: null, msg, pre };
    }
    return { line: null, msg: 'no answer', pre };
  };
  return { ctx, page, calc, type, hist };
}
const digits = (s) => String(s).split(/ ≈ /).pop().replace(/[^0-9.]/g, '');

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  const HINT = /Press = to calculate it with Giac/;
  let r = await P.calc('integrate(sin(x)/x, 0, ∞)');
  check('GC01', '∫₀^∞ sin x / x: preview "' + r.pre.slice(0, 70) + '"; = ' + r.line + (r.giac ? ' (' + r.casText + ')' : ''), HINT.test(r.pre) && /^π\s*\/\s*2 ≈ 1\.5707963/.test(String(r.line)) && r.giac && r.casText === 'Calculated with Giac' && /Calculated with Giac/.test(r.kept), r);
  r = await P.calc('integrate(1/(1+x^4), 0, ∞)');
  check('GC02', '∫₀^∞ 1/(1 + x⁴) = ' + r.line, /≈ 1\.1107207/.test(String(r.line)) && /π/.test(String(r.line)) && r.giac, r);
  r = await P.calc('integrate(sin(x)/x, x, 0, ∞)');
  check('GC13', '∫ with the variable second = ' + r.line, /^π\s*\/\s*2 ≈ 1\.5707963/.test(String(r.line)) && r.giac, r);
  r = await P.calc('integrate(sin(x)×e^(−x), 0, ∞)');
  const g14 = await P.calc('integrate(e^(−x^2), −∞, ∞)');
  check('GC14', 'the engine\'s own exact answer stays: ' + r.line + '; ' + g14.line, /^1\/2 = 0\.5$/.test(String(r.line)) && !r.giac && !/Giac/.test(r.kept) && /^√\(?π\)? ≈ 1\.7724538/.test(String(g14.line)) && !g14.giac, { r, g14 });
  r = await P.calc('dsolve(diff(y, x, 2) = −y)');
  const o2 = await P.calc('dsolve(diff(y, x, 2) − 3diff(y, x) + 2y = 0)'), o1 = await P.calc('dsolve(diff(y, x) = y)');
  check('GC15', 'y″ = −y: ' + r.line + '; y″ − 3y′ + 2y = 0: ' + o2.line + '; y′ = y (the engine): ' + o1.line,
    /cos\(x\)/.test(String(r.line)) && /sin\(x\)/.test(String(r.line)) && /C₁/.test(String(r.line)) && /C₂/.test(String(r.line)) && r.giac
    && /e\^\(2x\)/.test(String(o2.line)) && /e\^x/.test(String(o2.line)) && /C₂/.test(String(o2.line)) && o2.giac && /^e\^x × C( ≈|$)/.test(String(o1.line)) && !o1.giac, { r, o2, o1 });
  r = await P.calc('eigenvalues([[2,1],[1,2]])');
  const ev = await P.calc('eigenvectors([[2,1],[1,2]])');
  check('GC03', 'eigenvalues = ' + r.line + ', eigenvectors = ' + ev.line, /^\[1\s+3\]$/.test(String(r.line)) && r.giac && /^\[1\s+−1;\s*1\s+1\]$/.test(String(ev.line)) && ev.giac, { r, ev });
  r = await P.calc('laplace(sin(t))');
  const il = await P.calc('ilaplace(1/(s+1))');
  check('GC04', 'laplace(sin t) = ' + r.line + ', ilaplace(1/(s + 1)) = ' + il.line, /^1\s*\/\s*\('s'²\s*\+\s*1\)$/.test(String(r.line)) && r.giac && /^(1\s*\/\s*e\^'t'|e\^\(?−'t'\)?)$/.test(String(il.line)) && il.giac, { r, il });
  r = await P.calc('partfrac(1/(x^2-1))');
  const s1 = await P.calc('sum(1/k^2, 1, ∞, k)');
  const s2 = await P.calc('sum(k^2, k, 1, n)');
  check('GC05', 'partfrac = ' + r.line + '; Σ 1/k² = ' + s1.line + '; Σ k² to n = ' + s2.line,
    /2x\s*[−-]\s*2|x\s*[−-]\s*1/.test(String(r.line)) && /2x\s*\+\s*2|x\s*\+\s*1/.test(String(r.line)) && r.giac && /^π²\s*\/\s*6 ≈ 1\.6449340668/.test(String(s1.line)) && s1.giac && /'n'³\s*\/\s*3\s*\+\s*'n'²\s*\/\s*2\s*\+\s*'n'\s*\/\s*6/.test(String(s2.line)) && s2.giac, { r, s1, s2 });
  await P.calc('integrate(sin(x)/x, 0, ∞)');
  r = await P.calc('ans*2');
  check('GC06', 'ans after a line of Giac (π/2): ans × 2 = ' + r.line, /^(π( ≈ 3\.14159265358979)?|3\.14159265358979)$/.test(String(r.line)) && !r.giac, r);
  r = await P.calc('limit(sin(1/x), 0)');
  const ix = await P.calc('integrate(x^x)');
  check('GC07', 'lim sin(1/x): ' + (r.line || r.msg) + '; ∫ xˣ: ' + (ix.line || ix.msg), r.line === null && /limit does not exist/.test(r.msg) && ix.line === null && /integral could not be found/.test(ix.msg), { r, ix });
  const a = await P.calc('1+1'), b = await P.calc('integrate(x^2, 0, 1)'), c = await P.calc('limit(sin(x)/x, 0)'), d = await P.calc('1/0');
  check('GC08', 'the engine\'s own: 1 + 1 = ' + a.line + ', ∫₀¹ x² = ' + b.line + ', lim sin x / x = ' + c.line + ', 1/0: ' + (d.line || d.msg),
    a.line === '2' && !a.giac && /^1\/3/.test(String(b.line)) && !b.giac && c.line === '1' && !c.giac && ![a, b, c].some((x) => /Giac/.test(x.kept)) && d.line === null && /divides by zero/.test(d.msg), { a, b, c, d });
  await P.ctx.close();
  // GC09
  P = await open(browser, { settings: { precision: 200000, time_limit: 120 } });
  const g9 = await P.calc('integrate(sin(x)/x, 0, ∞)', 1200);
  const p9 = await P.calc('pi/2', 1200);
  check('GC09', '200,000 digits: ∫₀^∞ sin x / x has ' + (digits(g9.line).length - 2) + ' decimals, the same as π/2 of the engine: ' + (digits(g9.line) === digits(p9.line)),
    g9.giac && digits(g9.line).length > 199990 && digits(g9.line) === digits(p9.line), { tail: digits(g9.line).slice(-12), pi2: digits(p9.line).slice(-12) });
  await P.ctx.close();
  // GC10
  P = await open(browser, { giac: false });
  r = await P.calc('eigenvalues([[2,1],[1,2]])');
  const i10 = await P.calc('integrate(sin(x)/x, 0, ∞)');
  check('GC10', 'without Giac: eigenvalues: ' + (r.line || r.msg) + '; ∫₀^∞ sin x / x: ' + (i10.line || i10.msg), r.line === null && /is not a function|needs Giac/.test(r.msg) && i10.line === null && /integral could not be found/.test(i10.msg), { r, i10 });
  await P.ctx.close();
  // GC12
  const giacRow = async (P) => {
    await P.page.evaluate(() => window.qalcOpen('calc')); await sleep(300);
    await P.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await P.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
    await P.page.evaluate(() => document.querySelector('.panel.open .tech-row-link').click());
    await P.page.waitForFunction(() => { const ps = document.querySelectorAll('.panel.open'); const b = ps[ps.length - 1].querySelector('.panel-body'); return b && b.dataset.tech; }, null, { timeout: 20000 });
    return P.page.evaluate(() => { const r = document.querySelector('.panel.open .tech-row[data-id="giac"]'); return r ? { state: r.dataset.state, ver: r.querySelector('.tech-ver').textContent, why: r.querySelector('.tech-why').textContent } : null; });
  };
  P = await open(browser);
  const before = await giacRow(P);
  await P.page.evaluate(() => window.qalcOpen('calc'));
  await P.calc('eigenvalues([[2,1],[1,2]])');
  const after = await giacRow(P);
  await P.ctx.close();
  P = await open(browser, { giac: false });
  const none = await giacRow(P);
  await P.ctx.close();
  check('GC12', 'the list: Giac ' + (before && before.state) + ' → after an answer ' + (after && after.state) + ' (' + (after && after.ver) + '); without it ' + (none && none.state),
    !!before && before.state === 'ok' && !!after && after.state === 'use' && /^Giac \(GeoGebra mirror, commit e6a23b06\)$/.test(after.ver) && !!none && none.state === 'no', { before, after, none });
  // GC11
  P = await open(browser, { lang: 'ja' });
  r = await P.calc('eigenvalues([[2,1],[1,2]])');
  const jrow = await giacRow(P);
  check('GC11', '日本語：' + r.casText + '（＝ の後の答えの下：' + r.kept + '）、予告「' + r.pre.slice(0, 40) + '」、一覧の版「' + (jrow && jrow.ver) + '」',
    r.casText === 'Giac で計算' && /Giac で計算/.test(r.kept) && /Giac（記号計算）を使って計算します/.test(r.pre) && !!jrow && jrow.ver === 'Giac（GeoGebra の写し、コミット e6a23b06）', { r, jrow });
  await P.ctx.close();
  check('GC--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
