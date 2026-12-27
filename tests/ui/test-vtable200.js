// QCalc 2.0.0 (0-C, the review of 12-06): the table of values
//   VTB01 x^(10^9) from 1 to 3: x = 1 → 1; x = 2 is 4.6129…E301029995 (2.3.0, where the engine has the time; mpmath: 4.612976001169069…), or takes too long: "…" (said "時間がかかるため計算を中止しました"), not "—" (no real value); x = 3, which
//         the engine gives back as 3^1000000000 (the review of 12-06, 5): "…" (said "大きすぎて計算できません"); the status says how many of each
//   VTB02 x*y: "x だけの式にしてください", no rows (until then each row "—" or a value with y); sin(x)·e^x and 2x + 1 still make their tables
//   VTB--  no page errors
// Usage: node test-vtable200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), LANG = 'ja';
const J = true;
const T = (en, ja) => (J ? ja : en);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 900) : '')); }
async function open(browser, o) {
  o = o || {};
  const lang = o.lang || LANG;
  const ctx = await browser.newContext({ viewport: { width: o.w || 393, height: 873 }, hasTouch: true, isMobile: true, acceptDownloads: true, locale: lang === 'de' ? 'de-DE' : lang === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((l) => {
    window.__copied = [];
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); } } }); } catch (e) { }
    try {
      if (sessionStorage.getItem('vt')) return; sessionStorage.setItem('vt', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (o.pro ? '?pro=all' : '?pro=play'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  const H = { ctx, page };
  H.calc = async (e) => {
    await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500);
  };
  H.steps = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps .step-chip')).map((b) => b.textContent));
  H.step = async (re) => { await page.evaluate((src) => { const b = Array.from(document.querySelectorAll('#history .h-steps .step-chip')).find((x) => new RegExp(src).test(x.textContent)); b.click(); }, re.source); await sleep(400); };
  // the table: wait until it says "N rows" (or a message), then its rows
  H.table = async () => {
    await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!p) return false; const s = p.querySelector('.vt-status'), m = p.querySelector('.geo-msg'); return (s && /^\d+/.test(s.textContent) && !/\//.test(s.textContent)) || (m && m.textContent); }, null, { timeout: 60000 }).catch(() => {});
    await sleep(200);
    return page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      return { title: p.querySelector('.ptitle').textContent, f: p.querySelector('[data-k="f"] input').value, msg: p.querySelector('.geo-msg').textContent, status: p.querySelector('.vt-status').textContent,
        rows: Array.from(p.querySelectorAll('.vt-tbl tbody tr')).map((tr) => Array.from(tr.cells).map((c) => c.getAttribute('aria-label') || c.textContent)), btns: !p.querySelector('.vt-btns').hidden };
    });
  };
  H.set = async (k, v) => { await page.evaluate(([k, v]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('[data-k="' + k + '"] input'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }, [k, v]); await sleep(100); };
  H.btn = async (re) => { await page.evaluate((src) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.vt-btns button')).find((x) => new RegExp(src).test(x.textContent)); b.click(); }, re.source); await sleep(900); };
  return H;
}

(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, {});
  await H.calc('x^2');
  await H.step(/値の表/);
  await H.table();
  // VTB01
  await H.set('f', 'x^(10^9)'); await H.set('a', '1'); await H.set('b', '3'); await H.set('step', '1');
  await sleep(500);
  const t1 = await H.table();
  check('VTB01', 'x^(10^9), 1 to 3: 1, then "…" for 2 (時間がかかるため計算を中止しました) and for 3 (大きすぎて計算できません, not 3^1000000000); the status says so', t1.rows.length === 3 && t1.rows[0][1] === '1' && /^(時間がかかるため計算を中止しました|大きすぎて計算できません|≈ 4\.61297600116907?\d*E301029995)$/.test(t1.rows[1][1]) && t1.rows[2][1] === '大きすぎて計算できません'
    && /^3 行(（「…」の 1 行は、時間がかかるため計算を中止しました）)?（「…」の [12] 行は大きすぎて計算できません）$/.test(t1.status) && !t1.rows.some((r) => r[1] === '実数の値なし' || /\^/.test(r[1])), t1);
  const cells = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .vt-tbl tbody td.vt-slow')).map((c) => c.textContent));
  // VTB02
  await H.set('f', 'x*y'); await sleep(800);
  const t2 = await H.table();
  await H.set('f', 'sin(x)*e^x'); await H.set('a', '0'); await H.set('b', '2'); await sleep(800);
  const t3 = await H.table();
  await H.set('f', '2x + 1'); await sleep(800);
  const t4 = await H.table();
  check('VTB02', 'x*y: "x だけの式にしてください", no rows; sin(x)·e^x and 2x + 1: their tables', t2.msg === 'x だけの式にしてください' && t2.rows.length === 0 && !t3.msg && t3.rows.length === 3 && !t4.msg && t4.rows.length === 3 && t4.rows[2][1] === '5',
    { cells, t2: { msg: t2.msg, n: t2.rows.length }, t3: { msg: t3.msg, rows: t3.rows }, t4: { msg: t4.msg, rows: t4.rows } });
  await H.ctx.close();
  check('VTB--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
