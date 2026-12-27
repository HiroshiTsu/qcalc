// QCalc 2.2.0 D-054 S1 (feature/symbols-d054, QCalc実装2; test-symbols220.js is QCalc実装's first part of the branch: the engine's answers to
// the forms of toEngine): the symbols as the page reads them, and the readings decided by the owner (D-058, 12-19
// 22:05; ¬ approved 12-19 22:1x). On integration/2.2.0 c0b1698c (before the change) RD01, RD02, RD04–RD09, RD11 and RD13 failed (10); RD03 (a definition
// β = 5), RD10 (the polar graph), RD12 (your own physics formula with μ) and SY-- pass there too: they check that what worked goes on
// working where normalizeExpr now gives \θ and \μ.
//   RD01 log(100) stays the natural logarithm (4.605…), said as such with log₁₀ and lg; the log key is log₁₀ and puts in log10(
//   RD02 α + α = 2α and α + β: letters (unknowns), said; fine_structure is the constant; 5 μs, 2 Ω as before (θ(1) and φ(10) were checked
//        here as the engine's functions, 1 and 4, until D-061 ①: RD14)
//   RD03 a Greek letter defined by the user: β = 5, then β + 1 = 6 (the letter is the user's, not made an unknown)
//   RD04 6÷2(1+2) = 1 with the engine's warning; 6÷2 (1+2) = 9, said (a space after the division written tight: from the left); with
//        spaces around ÷, 6 ÷ 2 (1 + 2) = 1 with the warning and not said as from the left; 1/2π and 1/2 π the same way
//   RD05 0^0 stays 0⁰ (not worked out, as before: then "0⁰ is not defined"), now with why (no set value; a⁰ = 1 for a ≠ 0; 1 by
//        agreement in the binomial theorem)
//   RD06 ≈ and ≒ stop a calculation with why; in quotes (a note) they do not
//   RD07 ¬(1 > 2) = 1 (not), said; ¬5 = −6 (the NOT of the bits, IN05), said
//   RD08 lb(8) = 3 with lb said as the logarithm to base 2; 5 lb to kg is the pound, without it; lg(1000) = 3
//   RD09 ₅C₂ = 10, log₂ 8 = 3, 2 ≦ 3 is true, ℯ^2 = e²
//   RD10 the polar graph r = 1 + cos(θ) draws (θ read as the x key types it, \θ); no message under the graph
//   RD12 Physics formulas, your own formula f = μ N: f from μ = 0.5 and N = 10 is 5; μ from f = 5 and N = 10 is 0.5 (the box of μ
//        puts its value where normalizeExpr wrote \μ)
//   RD13 a Greek letter as the variable of integrate, sum, limit and diff, in either order: integrate(θ^2, θ, 0, 3) = 9,
//        sum(σ, σ, 1, 4) = 10, limit(sin(θ)/θ, θ, 0) = 1, diff(θ^3, θ) = 3θ² (engineForm took \t, not \θ: failed on c0b1698c too)
//   RD14 D-061 ① (the owner, 12-20 05:3x): ζ(2) ≈ 1.6449 (zeta), ζ(2, 3) ≈ 0.3949 (Hurwitz), ψ(1) ≈ −0.5772 (digamma), β(2, 3) = 1/12 (beta),
//        each said as worked out as the function; θ(1) = θ, φ(10) = 10φ, σ(12) = 12σ, β(2) = 2β: letters times the bracket, said, θ and φ
//        with the function by name (heaviside, totient); heaviside(2) = 1 and totient(10) = 4 by name
//   RD11 10 languages: the notes of 0⁰, α and ¬ in the language (not the English text outside English); German at 360 px: nothing wider
//        than the screen, and no line of a note cut off (the area of the messages held 2 lines: the third was out of sight, 12-19)
//   SY--  no page errors
// Usage: node test-readings220.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1600) : '')); }
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('rd')) return; sessionStorage.setItem('rd', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, it_sym: 'math' }));
      if (o.plot) { localStorage.setItem('qalc.plot.exprs', JSON.stringify(o.plot)); localStorage.setItem('qalc.plot.mode', '"2d"'); }
      if (o.phys) localStorage.setItem('qalc.tool.physics', JSON.stringify({ id: 'own:new' }));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push((o.lang || 'en') + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  const shown = () => page.evaluate(() => ['preview', 'parsed', 'msg'].map((id) => document.getElementById(id).textContent).join('|'));
  // (each input waits until what is shown changes, at most 6 s, then a moment more: the first answers of a new page are slower)
  H.type = async (v) => {
    const before = await shown();
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
    for (let i = 0; i < 40 && (await shown()) === before; i++) await sleep(150);
    await sleep(600);
    return page.evaluate(() => ({ pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), n: document.getElementById('preview').textContent.replace(/[\s\u202f\u00a0]+/g, ''), parsed: document.getElementById('parsed').textContent,
      msg: document.getElementById('msg').textContent, err: document.getElementById('msg').classList.contains('error'),
      wide: document.getElementById('msg').scrollWidth > document.getElementById('msg').clientWidth + 1 || document.documentElement.scrollWidth > window.innerWidth + 1,
      cut: document.getElementById('msg').scrollHeight > document.getElementById('msg').clientHeight + 1 }));
  };
  H.eq = async () => { await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500); };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  const S = {};
  for (const e of ['log(100)', 'α + α', 'α + β', 'fine_structure', 'θ(1)', 'φ(10)', '5 μs', '2 Ω', '6÷2(1+2)', '6÷2 (1+2)', '6 ÷ 2 (1 + 2)', '1/2π', '1/2 π', '0^0', '1 + 0^0',
    '1/3 ≈ 0.333', '1/3 ≒ 0.333', '1/3 "≈ 0.333"', '¬(1 > 2)', '¬5', 'lb(8)', '5 lb to kg', 'lg(1000)', '₅C₂', 'log₂ 8', '2 ≦ 3', 'ℯ^2',
    'ζ(2)', 'ζ(2, 3)', 'ψ(1)', 'β(2, 3)', 'β(2)', 'σ(12)', 'heaviside(2)', 'totient(10)']) S[e] = await H.type(e);
  // RD01
  const logKey = await page.evaluate(async () => {
    const tab = document.getElementById('tab-fn');
    if (tab) tab.click();
    await new Promise((r) => setTimeout(r, 300));
    const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === 'log₁₀');
    if (!k) return null;
    const x = document.getElementById('expr'); x.value = ''; x.focus();
    k.click();
    return { label: k.textContent.trim(), put: x.value };
  });
  check('RD01', 'log(100) ≈ 4.605 (natural), said with log₁₀ and lg; the log key is log₁₀ and puts in log10(', /4\.6051701859/.test(S['log(100)'].n) && /natural logarithm/.test(S['log(100)'].msg) &&
    /log₁₀/.test(S['log(100)'].msg) && /\blg\b/.test(S['log(100)'].msg) && logKey && /^log10\(/.test(logKey.put), [S['log(100)'], logKey]);
  // RD02
  check('RD02', 'α + α = 2α, α + β letters, said; fine_structure the constant; 5 μs, 2 Ω as before',
    /2\s*α/.test(S['α + α'].pv) && !/0\.0145/.test(S['α + α'].n) && /α/.test(S['α + α'].msg) && /unknown/i.test(S['α + α'].msg) && /α\s*\+\s*β|β\s*\+\s*α/.test(S['α + β'].pv) && !S['α + β'].err &&
    /0\.00729735/.test(S.fine_structure.n) && /5 μs/.test(S['5 μs'].pv) && /2 Ω/.test(S['2 Ω'].pv),
    { a: S['α + α'], b: S['α + β'], f: S.fine_structure.pv, u: S['5 μs'].pv, o: S['2 Ω'].pv });
  // RD14 (D-061 ①)
  const fnSaid = (x, f) => new RegExp('worked out as ' + f + '\\(').test(x.msg) && !x.err;
  check('RD14', 'ζ ψ β worked out as zeta, digamma, beta, said; θ(1) φ(10) σ(12) β(2) letters times the bracket, said (heaviside, totient by name)',
    /1\.6449340668/.test(S['ζ(2)'].n) && fnSaid(S['ζ(2)'], 'zeta') && /0\.3949340668/.test(S['ζ(2, 3)'].n) && /−0\.5772156649/.test(S['ψ(1)'].n) && fnSaid(S['ψ(1)'], 'digamma') &&
    /0\.0833333333/.test(S['β(2, 3)'].n) && fnSaid(S['β(2, 3)'], 'beta') &&
    /=θ$/.test(S['θ(1)'].n) && /θ × \(1\)/.test(S['θ(1)'].msg) && /heaviside\(1\)/.test(S['θ(1)'].msg) && /=10φ$/.test(S['φ(10)'].n) && /totient\(10\)/.test(S['φ(10)'].msg) &&
    /=12σ$/.test(S['σ(12)'].n) && /σ × \(12\)/.test(S['σ(12)'].msg) && !/function/i.test(S['σ(12)'].msg) && /=2β$/.test(S['β(2)'].n) && /β × \(2\)/.test(S['β(2)'].msg) &&
    /= 1$/.test(S['heaviside(2)'].pv) && /= 4$/.test(S['totient(10)'].pv),
    ['ζ(2)', 'ζ(2, 3)', 'ψ(1)', 'β(2, 3)', 'θ(1)', 'φ(10)', 'σ(12)', 'β(2)', 'heaviside(2)', 'totient(10)'].map((e) => [e, S[e].pv, S[e].msg]));
  // RD03
  await H.type('β = 5'); await H.eq();
  const s3 = await H.type('β + 1');
  check('RD03', 'β = 5, then β + 1 = 6', /= 6$/.test(s3.pv) && !/unknown/i.test(s3.msg), s3);
  // RD04
  check('RD04', '6÷2(1+2) = 1 with the warning; 6÷2 (1+2) = 9 said; 1/2π ≈ 0.159, 1/2 π ≈ 1.571 said',
    /= 1$/.test(S['6÷2(1+2)'].pv) && /ambiguous/.test(S['6÷2(1+2)'].msg) && /= 9$/.test(S['6÷2 (1+2)'].pv) && /space/.test(S['6÷2 (1+2)'].msg) &&
    /= 1$/.test(S['6 ÷ 2 (1 + 2)'].pv) && /ambiguous/.test(S['6 ÷ 2 (1 + 2)'].msg) && !/from the left/.test(S['6 ÷ 2 (1 + 2)'].msg) &&
    /^1 \/ \(2 × (π|pi)\)$/.test(S['1/2π'].parsed) && /ambiguous/.test(S['1/2π'].msg) && /^\(1 \/ 2\) × (π|pi)$/.test(S['1/2 π'].parsed) && /space/.test(S['1/2 π'].msg),
    { a: S['6÷2(1+2)'], b: S['6÷2 (1+2)'], e: S['6 ÷ 2 (1 + 2)'], c: S['1/2π'], d: S['1/2 π'] });
  // RD05
  check('RD05', '0^0 stays 0⁰ with why; 1 + 0^0 too', /0⁰/.test(S['0^0'].parsed + S['0^0'].msg) && /no set value/.test(S['0^0'].msg) && /a ≠ 0/.test(S['0^0'].msg) && /binomial/.test(S['0^0'].msg) &&
    /no set value/.test(S['1 + 0^0'].msg), { a: S['0^0'], b: S['1 + 0^0'] });
  // RD06
  check('RD06', '≈ and ≒ stop with why; quoted, not', S['1/3 ≈ 0.333'].err && /≈/.test(S['1/3 ≈ 0.333'].msg) && /exact test/.test(S['1/3 ≈ 0.333'].msg) && S['1/3 ≒ 0.333'].err && /≒/.test(S['1/3 ≒ 0.333'].msg) &&
    !S['1/3 "≈ 0.333"'].err && /0\.333/.test(S['1/3 "≈ 0.333"'].n), { a: S['1/3 ≈ 0.333'], b: S['1/3 ≒ 0.333'], c: S['1/3 "≈ 0.333"'] });
  // RD07
  check('RD07', '¬(1 > 2) = 1 said as not; ¬5 = −6 said as the NOT of the bits', /= 1$/.test(S['¬(1 > 2)'].pv) && /not/.test(S['¬(1 > 2)'].msg) && /−6/.test(S['¬5'].pv) && /bits/.test(S['¬5'].msg),
    { a: S['¬(1 > 2)'], b: S['¬5'] });
  // RD08
  check('RD08', 'lb(8) = 3 said; 5 lb to kg the pound, not said; lg(1000) = 3', /= 3$/.test(S['lb(8)'].pv) && /base 2/.test(S['lb(8)'].msg) && /2\.26796185kg/.test(S['5 lb to kg'].n) &&
    !/base 2/.test(S['5 lb to kg'].msg) && /= 3$/.test(S['lg(1000)'].pv), { a: S['lb(8)'], b: S['5 lb to kg'], c: S['lg(1000)'] });
  // RD09
  check('RD09', '₅C₂ = 10, log₂ 8 = 3, 2 ≦ 3 true, ℯ^2 = e²', /= 10$/.test(S['₅C₂'].pv) && /= 3$/.test(S['log₂ 8'].pv) && /= (1|true)$/.test(S['2 ≦ 3'].pv) && /7\.38905609|e²/.test(S['ℯ^2'].n),
    { a: S['₅C₂'].pv, b: S['log₂ 8'].pv, c: S['2 ≦ 3'].pv, d: S['ℯ^2'].pv });
  // RD13 (=, the line of the history)
  const lineOf = async (v) => {
    const n0 = await page.evaluate(() => document.querySelectorAll('#history .h-item').length);
    await H.type(v); await H.eq();
    for (let i = 0; i < 100 && (await page.evaluate(() => document.querySelectorAll('#history .h-item').length)) === n0; i++) await sleep(200);
    return page.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item')).pop(); return ((it && it.querySelector('.h-res')) || {}).textContent.replace(/[\s\u202f\u00a0]+/g, ' ').trim() + ' | ' + document.getElementById('msg').textContent; });
  };
  const L13 = {};
  for (const v of ['integrate(θ^2, θ, 0, 3)', 'sum(σ, σ, 1, 4)', 'limit(sin(θ)/θ, θ, 0)', 'diff(θ^3, θ)']) L13[v] = await lineOf(v);
  check('RD13', 'a Greek letter as the variable: ∫ = 9, Σ = 10, lim = 1, d/dθ = 3θ²', /^= 9 /.test(L13['integrate(θ^2, θ, 0, 3)']) && /^= 10 /.test(L13['sum(σ, σ, 1, 4)']) &&
    /^= 1 /.test(L13['limit(sin(θ)/θ, θ, 0)']) && /^=\s?3θ(²|2)/.test(L13['diff(θ^3, θ)']), L13);
  await H.ctx.close();
  // RD10
  const G = await open(browser, { plot: 'r = 1 + cos(θ)' });
  await G.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(500);
  await G.page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => /^📈|Graph/.test(b.textContent.trim()) || /Graph/.test(b.textContent)).click()); await sleep(3500);
  const g = await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? { title: p.querySelector('.ptitle').textContent, msg: (p.querySelector('.form-hint') || {}).textContent || '', legend: (p.querySelector('.legend') || {}).textContent || '', ta: (p.querySelector('textarea') || {}).value } : null; });
  check('RD10', 'r = 1 + cos(θ) draws, no message', g && /Graph/.test(g.title) && /θ/.test(g.ta) && !g.msg.trim() && /r\s*=/.test(g.legend), g);
  await G.ctx.close();
  // RD12
  const Q = await open(browser, { phys: true });
  await Q.page.evaluate(() => window.qalcOpen('tools')); await sleep(800);
  await Q.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((b) => /Physics formulas/.test(b.textContent)).click()); await sleep(1200);
  const own = async (find, vals) => Q.page.evaluate(async ([find, vals]) => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const eq = p.querySelector('input[aria-label="Your formula"]');
    if (eq.value !== 'f = μ N') { eq.value = 'f = μ N'; eq.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(400); }
    Array.from(p.querySelectorAll('.phys-find button')).filter((b) => b.textContent === find).pop().click(); await wait(400);
    for (const [k, v] of Object.entries(vals)) {
      const box = Array.from(p.querySelectorAll('.phys-field')).find((l) => l.querySelector('.geo-lbl').textContent === k).querySelector('input');
      box.value = v; box.dispatchEvent(new InputEvent('input', { bubbles: true }));
    }
    for (let i = 0; i < 40 && !(p.querySelector('.geo-out-main') && !p.querySelector('.geo-out-main').closest('[hidden]')); i++) await wait(200);
    await wait(800);
    const m = Array.from(p.querySelectorAll('.geo-out-main')).pop();
    return { out: m ? m.dataset.value : '', text: m ? m.textContent : '', msg: (p.querySelector('.form-hint.msg, .tool-msg, .msg') || {}).textContent || '' };
  }, [find, vals]);
  const q1 = await own('f', { 'μ': '0.5', N: '10' }), q2 = await own('μ', { f: '5', N: '10' });
  check('RD12', 'your own formula f = μ N: f = 5, μ = 0.5', /^5$/.test(q1.out) && /(^|= )0\.5$/.test(q2.out), { q1, q2 });
  await Q.ctx.close();
  // RD11
  const en = { z: S['0^0'].msg, a: S['α + α'].msg, n: S['¬(1 > 2)'].msg };
  const rows = [];
  for (const lang of LANGS) {
    const L = await open(browser, { lang, w: lang === 'de' ? 360 : 412 });
    const z = await L.type('0^0'), a = await L.type('α + α'), n = await L.type('¬(1 > 2)'), d = await L.type('6÷2 (1+2)'), st = await L.type('1 ≈ 1');
    const th = await L.type('θ(1) + ζ(2) + σ(12)');
    rows.push([lang, z.msg, a.msg, n.msg, d.msg, st.msg + ' ' + th.msg, [z, a, n, d, st, th].some((x) => x.wide || x.cut), [z, a, n, d, st, th].map((x) => (x.wide ? 'w' : '') + (x.cut ? 'c' : '') || '-').join('')]);
    await L.ctx.close();
  }
  const ok11 = rows.every(([lang, z, a, n, d, st, wide, which]) => z && a && n && d && st && /0⁰/.test(z) && /α/.test(a) && /≈/.test(st) &&
    (lang === 'en' || (z !== en.z && a !== en.a && n !== en.n && !/no set value|unknowns|exact test|from the left|letter times|worked out as/.test(z + a + n + d + st))) && /heaviside\(1\)/.test(st) && /zeta\(2\)/.test(st) && !wide);
  check('RD11', 'the notes in 10 languages (German at 360 px: nothing wider than the screen, no line of a note cut off)', ok11, rows.map((r) => [r[0], r[7]]).concat(rows.filter((r) => r[6])));
  check('SY--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
