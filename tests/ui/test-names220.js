// QCalc 2.2.0, the review of 12-20 (handoff/reviews/coordinator-20261220-2.2.0/review.md, H1 and M1): the names with Greek letters.
//   NM01 (H1) a Greek letter joined to "_" is part of a name, as in 2.1.1: ε_0, μ_0, μ_B, λ_C, σ_t, m_μ, sin2θ_W, 1/(4π ε_0), ε_0 μ_0 and
//        x_α give the same answer, the same reading of the engine and the same message as the page and the engine of 2.1.1 (the second
//        server: release/2.1.1, its own app/assets and libqalcengine.so); none said as an unknown
//   NM02 (M1) the name field of "Your variables and functions" is not read as symbols: β saved as a name with the value 5 (not \β, which
//        the engine refused: "characters that cannot be used"), the list shows β, then β + 1 = 6 in the field (the letter is the user's
//        variable); x_α = 5 typed in the field and =, then x_α + 1 = 6. (The review's example was α: α γ ρ σ τ φ are the engine's built-in
//        constants and refused as names by the engine itself, as in 2.1.1: measured 12-20.) The variables are deleted on the server after
//        (the dev server keeps them in its DEV_HOME for the other tests)
//   NM03 (R-1 of the reviewer's second review, 12-20) the same names typed without "_": ε0, μ0, mμ, λC, λCμ, σt, sin2θW, σ0, 1/(4π ε0),
//        μ0 × 2 A/(2π × 1 m) (400 nT), 1/√(ε0 μ0), 2ε0: the same answers, readings and messages as 2.1.1 (it sent them as typed); ε + 1 is
//        still said as an unknown. Before the fix: \ε0 = ε × 0, 0 A/m
//   NM--  no page errors
// Before the change (feature/symbols-d054 c75a1ba5) NM01 and NM02 failed: ε_0 was sent as \ε_0, an unknown named "ε_0"; the name was
// sent as \β and not saved.
// Usage: node test-names220.js <url of 2.2.0> <url of 2.1.1>
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const BASE211 = process.argv[3] || 'http://127.0.0.1:8788/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// a command to the engine of the dev server (tests/server/dev_server.py): to delete the variables this test saved
const engine = (base, body) => fetch(base + 'engine', { method: 'POST', body: JSON.stringify(body) }).then((r) => r.json()).catch(() => null);
const clean = async () => { for (const name of ['β', 'x_α']) await engine(BASE, { id: 1, cmd: 'delete_def', kind: 'variable', name }); };
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok || detail === undefined ? '' : '  | ' + JSON.stringify(detail).slice(0, 1500))); }

async function open(browser, base, tag) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => {
    try {
      if (sessionStorage.getItem('nm')) return; sessionStorage.setItem('nm', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify('en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, it_sym: 'math' }));
    } catch (e) { }
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(tag + ': ' + e.message));
  await page.goto(base + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(500);
  const shown = () => page.evaluate(() => ['preview', 'parsed', 'msg'].map((id) => document.getElementById(id).textContent).join('|'));
  const H = { ctx, page };
  H.type = async (v) => {
    const before = await shown();
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
    for (let i = 0; i < 40 && (await shown()) === before; i++) await sleep(150);
    await sleep(700);
    return page.evaluate(() => ({ pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), parsed: document.getElementById('parsed').textContent,
      msg: document.getElementById('msg').textContent }));
  };
  return H;
}

(async () => {
  const browser = await chromium.launch();
  // NM01
  const EXPRS = ['ε_0', 'μ_0', 'μ_B', 'λ_C', 'σ_t', 'm_μ', 'sin2θ_W', '1/(4π ε_0)', 'ε_0 μ_0', 'x_α + 1'];
  const A = await open(browser, BASE, '2.2.0'), B = await open(browser, BASE211, '2.1.1');
  const rows = [];
  for (const e of EXPRS) rows.push([e, await A.type(e), await B.type(e)]);
  await A.ctx.close(); await B.ctx.close();
  // (x_α + 1 has no answer in either: the engine reads an unknown x_α as x × _ × α; the constants each have one)
  const differ = rows.filter(([e, a, b]) => a.pv !== b.pv || a.parsed !== b.parsed || a.msg !== b.msg || /unknown/i.test(a.msg) || (!a.pv && !/^x_α/.test(e)));
  check('NM01', 'ε_0, μ_0, μ_B, λ_C, σ_t, m_μ, sin2θ_W …: the same answers, readings and messages as 2.1.1', differ.length === 0 && rows.length === EXPRS.length, differ);
  // NM03
  const EXPRS3 = ['ε0', 'μ0', 'mμ', 'λC', 'λCμ', 'σt', 'sin2θW', 'σ0', '1/(4π ε0)', 'μ0 × 2 A/(2π × 1 m)', '1/√(ε0 μ0)', '2ε0'];
  const A3 = await open(browser, BASE, '2.2.0'), B3 = await open(browser, BASE211, '2.1.1');
  const rows3 = [];
  for (const e of EXPRS3) rows3.push([e, await A3.type(e), await B3.type(e)]);
  const eps = await A3.type('ε + 1');
  await A3.ctx.close(); await B3.ctx.close();
  const differ3 = rows3.filter(([e, a, b]) => a.pv !== b.pv || a.parsed !== b.parsed || a.msg !== b.msg || !a.pv);
  check('NM03', 'ε0, μ0, mμ, λC, σt, sin2θW, σ0 … typed without "_": the same answers, readings and messages as 2.1.1; ε + 1 still an unknown',
    differ3.length === 0 && rows3.length === EXPRS3.length && /400 nT/.test(rows3[9][1].pv) && /ε/.test(eps.msg), { differ3, eps });
  // NM02
  await clean();
  const C = await open(browser, BASE, '2.2.0 defs');
  const { page } = C;
  await page.evaluate(() => document.getElementById('varsbtn').click()); await sleep(1200);
  await page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), ins = p.querySelectorAll('.form-row input');
    const set = (x, v) => { x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); };
    set(ins[0], 'β'); set(ins[1], '5');
    Array.from(p.querySelectorAll('button')).find((b) => /Save variable/.test(b.textContent)).click();
  });
  await sleep(2500);
  const names = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .dv-list .dv-name')).map((n) => n.textContent));
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .panel-bar button, .panel.open .back')).find((x) => /Back|Close|←|‹/.test(x.textContent + (x.getAttribute('aria-label') || ''))); if (b) b.click(); else history.back(); });
  await sleep(1000);
  const s2 = await C.type('β + 1');
  // (the review's case too: x_α = 5 typed in the field, =, then x_α + 1 = 6)
  await C.type('x_α = 5'); await C.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  const s3 = await C.type('x_α + 1');
  await C.ctx.close();
  await clean();
  check('NM02', 'β saved as a name (value 5): listed as β, β + 1 = 6; x_α = 5 in the field, then x_α + 1 = 6', names.includes('β') && !names.some((n) => /\\/.test(n)) && /= 6$/.test(s2.pv) && !/unknown/i.test(s2.msg) &&
    /= 6$/.test(s3.pv), { names, s2, s3 });
  check('NM--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
