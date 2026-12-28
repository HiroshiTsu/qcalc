// (2.1.0, fix/unknown-function, M03 of the Giac PoC) A name before "(" that is not a function, nor one unit or variable: libqalculate reads
// it as units, prefixes and letters multiplied (eigenvalues(…) = e × i grams × e × n attolitres …, foo(3) = 3 femtobyte·byte), often
// without an error of its own, and the page made a line of that answer, with only a note under it. Now there is no answer and the note
// says that the name is not a function. A name that is one unit or variable (kg(3) = 3 kg, pi(2) = 2π) is answered as before, with the
// note; the functions as before.
//   UF01 eigenvalues([[2,1],[1,2]]): no line; the note "eigenvalues" is not a function (the engine gives an error here too)
//   UF02 foo(3): no line, no answer in the preview; the note (the engine gives no error: 3 fB·B)
//   UF03 eig(2), sni(30): the same
//   UF04 kg(3) = 3 kg and pi(2) ≈ 6.28: answered, with the note, as before
//   UF05 sin(2), asin(0.5) and a function of the user (f(x) := x^2 + 1, f(3) = 10): answered, no note
//   UF06 Japanese: the note in Japanese, no line
//   UF--  no page errors
// The engine's own path: on a test server with Giac (DEV_GIAC) Giac is hidden from the page; eigenvalues(…) with Giac: GC03 of
// test-giac210.js.
// Usage: node tests/ui/test-unknownfn210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 600) : '')); }

async function open(browser, lang) {
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, locale: 'en-US' });
  await ctx.addInitScript((lang) => {
    // ((2.1.0, feature/cas-giac) the engine's own path: Giac hidden from the page when the server has it (DEV_GIAC), as GC10 of
    // test-giac210.js; the same expressions with Giac are in test-giac210.js)
    let dev;
    Object.defineProperty(window, 'QalcDev', { configurable: true, get: () => dev, set: (v) => { dev = v; delete v.giacSend; delete v.giacPresent; delete v.giacCancel; } });
    try {
      if (sessionStorage.getItem('uf')) return; sessionStorage.setItem('uf', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1000);
  const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
  const type = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  // the preview while typed, then "=": a new line of the history (its answer), or the message under the field
  const calc = async (e) => {
    const n0 = (await hist()).length;
    await type(e);
    let preview = '';
    for (let i = 0; i < 40; i++) {
      await sleep(150);
      preview = await page.evaluate(() => document.getElementById('preview').innerText.trim());
      const msg = await page.evaluate(() => (document.getElementById('msg') || {}).textContent || '');
      if (i > 6 && (preview || msg) && !/Calculating|計算中/.test(preview)) break;
    }
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let i = 0; i < 60; i++) {
      await sleep(250);
      const h = await hist();
      const msg = await page.evaluate(() => (document.getElementById('msg') || {}).textContent || '');
      if (h.length > n0) return { line: String(h[h.length - 1].result), msg, preview };
      if (msg && i > 6) return { line: null, msg, preview };
    }
    return { line: null, msg: await page.evaluate(() => (document.getElementById('msg') || {}).textContent || ''), preview };
  };
  return { ctx, page, calc, type };
}

(async () => {
  const browser = await chromium.launch();
  const P = await open(browser, 'en');
  const NOTE = (n) => new RegExp('"' + n + '" is not a function');
  let r = await P.calc('eigenvalues([[2,1],[1,2]])');
  check('UF01', 'eigenvalues([[2,1],[1,2]]): ' + (r.line || r.msg), r.line === null && NOTE('eigenvalues').test(r.msg), r);
  await P.type('');
  r = await P.calc('foo(3)');
  check('UF02', 'foo(3): ' + (r.line || r.msg) + ' (preview: ' + JSON.stringify(r.preview) + ')', r.line === null && NOTE('foo').test(r.msg) && !/B|10/.test(r.preview), r);
  await P.type('');
  const a = await P.calc('eig(2)');
  await P.type('');
  const b = await P.calc('sni(30)');
  check('UF03', 'eig(2): ' + (a.line || a.msg) + '; sni(30): ' + (b.line || b.msg), a.line === null && NOTE('eig').test(a.msg) && b.line === null && NOTE('sni').test(b.msg), { a, b });
  await P.type('');
  const c = await P.calc('kg(3)');
  const d = await P.calc('pi(2)');
  check('UF04', 'kg(3) = ' + c.line + ', pi(2) = ' + d.line + ' (with the note)', /^3 kg$/.test(String(c.line)) && /6\.28/.test(String(d.line)) && NOTE('kg').test(c.msg) && NOTE('pi').test(d.msg), { c, d });
  const e = await P.calc('sin(2)');
  const f = await P.calc('asin(0.5)');
  await P.calc('f(x) := x^2 + 1');
  const g = await P.calc('f(3)');
  check('UF05', 'sin(2) = ' + e.line + ', asin(0.5) = ' + f.line + ', f(3) = ' + g.line, /0\.909/.test(String(e.line)) && /0\.523|π\s*\/\s*6/.test(String(f.line)) && /^10$/.test(String(g.line)) && !/not a function/.test(e.msg + f.msg + g.msg), { e, f, g });
  await P.ctx.close();
  const J = await open(browser, 'ja');
  r = await J.calc('foo(3)');
  check('UF06', 'Japanese, foo(3): ' + (r.line || r.msg), r.line === null && /「foo」という関数はありません/.test(r.msg), r);
  await J.ctx.close();
  check('UF--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
