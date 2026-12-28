// QCalc 2.2.0, ChatGPT's review (handoff/reviews/chatgpt-20261220-2.2.0/review.md): the items of QCalc実装2 that need the page and the
// engine (the others are in tests/refactor/qrf-symbols.cjs, in CI). Each case failed before its fix.
//   Q36 ¬ and comparisons in the calculation field: the preview and = give the same answer by the same way: ¬0 = −1, ¬1 = −2, ¬(10) = −11,
//       ¬5 = −6 (the inversion of the bits, D-059 ②), ¬(π>2) = 0 and ¬(1>2) = 1 (not), by the engine; ¬p and 1∧0 by the tool of logic
//   Q46 (QRF-46, R-2, K-3) 5 nCr 2 = 10 with "5 nCr 2: worked out as comb(5, 2)" under it; 2^5 nCr 2 and x1 nCr 2 are not worked out:
//       "… write comb(n, r)", no line in the history; ∜1E4 = 10 and log₂ 1E3 ≈ 9.966 (the whole number with its exponent)
//   Q48 (QRF-48) the keys of the page of symbols type as the number format: with the decimal comma, the key of the decimal mark (pinned:
//       My symbols) shown "," types "," (1,5 = 1,5), the key of combinations types comb(; ); with the decimal point "." (1.5). Before: "."
//       typed and refused ("type 1,5")
//   Q48b (the same for the chips under the field) "combinations" typed with the decimal comma: its chip ₙCᵣ types comb(; )
//   Q50 (QRF-50) typed with the keyboard: 5 "a<=b" and 5 'a->b' stay as typed in the note; 2<=3 becomes 2≤3 outside; 5!=120 stays
//   Q--  no page errors
// Usage: node test-qrf220.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok || detail === undefined ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 860 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('qrf')) return; sessionStorage.setItem('qrf', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); if (o.settings) localStorage.setItem('qalc.settings', JSON.stringify(o.settings));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push((o.lang || 'en') + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  const P = { ctx, page };
  P.type = (s) => page.evaluate((s) => { const e = document.getElementById('expr'); e.focus(); e.value = s; e.setSelectionRange(s.length, s.length); e.dispatchEvent(new Event('input', { bubbles: true })); }, s);
  P.pv = () => page.evaluate(() => document.getElementById('preview').textContent.replace(/[\s\u202f\u00a0]+/g, ' ').trim());
  P.last = () => page.evaluate(() => { const h = JSON.parse((localStorage.getItem('qalc.history') || '[]').replace(/^\u0001[^\u0001]*\u0001/, '') || '[]'); return h[h.length - 1] || null; });
  P.commit = async () => { await page.focus('#expr'); await page.keyboard.press('Enter'); };
  return P;
}

(async () => {
  const browser = await chromium.launch();
  // Q36
  const P = await open(browser);
  const want = { '¬0': /−1\b/, '¬1': /−2\b/, '¬(10)': /−11\b/, '¬5': /−6\b/, '¬(π>2)': /(^|\D)0\b|false/i, '¬(1>2)': /(^|\D)1\b|true/i, '¬p': /rows?|true|false/i, '1∧0': /0|false/i };
  const got = {};
  for (const [x, re] of Object.entries(want)) {
    await P.type(x);
    let pv = '';
    for (let i = 0; i < 30; i++) { await sleep(200); pv = await P.pv(); if (pv) break; }
    const n0 = (await P.page.evaluate(() => (localStorage.getItem('qalc.history') || '').length));
    await P.commit();
    let h = null;
    for (let i = 0; i < 40; i++) { await sleep(250); const n = await P.page.evaluate(() => (localStorage.getItem('qalc.history') || '').length); if (n !== n0) { h = await P.last(); break; } }
    const res = h ? String(h.result || '') : '', tool = h ? h.tool || '' : '';
    got[x] = { pv, res, tool, ok: re.test(pv) && re.test(res) };
  }
  await P.ctx.close();
  const viaTool = (x) => got[x].tool === 'logic';
  check('Q36', '¬ before numbers: the inversion of the bits; ¬(comparison): not; by the engine in the preview and with =; ¬p and 1∧0 by the tool of logic',
    Object.values(got).every((g) => g.ok) && ['¬0', '¬1', '¬(10)', '¬5', '¬(π>2)', '¬(1>2)'].every((x) => !viaTool(x)) && viaTool('¬p') && viaTool('1∧0'), got);
  // Q46
  const P46 = await open(browser);
  const g46 = {};
  for (const x of ['5 nCr 2', '2^5 nCr 2', 'x1 nCr 2', '∜1E4', 'log₂ 1E3']) {
    await P46.type(x); await sleep(1500);
    const n0 = await P46.page.evaluate(() => (localStorage.getItem('qalc.history') || '').length);
    const st = await P46.page.evaluate(() => ({ pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), msg: document.getElementById('msg').textContent }));
    await P46.commit(); await sleep(1800);
    const n1 = await P46.page.evaluate(() => (localStorage.getItem('qalc.history') || '').length);
    g46[x] = Object.assign(st, { kept: n1 !== n0 });
  }
  await P46.ctx.close();
  check('Q46', '5 nCr 2 = 10 said as comb(5, 2); 2^5 nCr 2 and x1 nCr 2 stopped with "write comb(n, r)", not kept; ∜1E4 = 10, log₂ 1E3 ≈ 9.966',
    /= 10$/.test(g46['5 nCr 2'].pv) && /comb\(5, 2\)/.test(g46['5 nCr 2'].msg) && g46['5 nCr 2'].kept && ['2^5 nCr 2', 'x1 nCr 2'].every((x) => /comb\(n, r\)/.test(g46[x].msg) && !g46[x].kept) &&
    /= 10$/.test(g46['∜1E4'].pv) && /9[.,]96/.test(g46['log₂ 1E3'].pv), g46);
  // Q48
  const g48 = {};
  for (const fmt of ['comma', 'dot']) {
    const Q = await open(browser, { settings: { natural: false, numfmt: fmt } });
    await Q.page.evaluate(() => { localStorage.setItem('qalc.sympins', JSON.stringify(['decimal-mark', 'combination'])); localStorage.setItem('qalc.symfield', JSON.stringify('mine')); });
    await Q.type('1');
    await Q.page.evaluate(() => document.getElementById('tab-sym').click()); await sleep(500);
    const keys = await Q.page.evaluate(() => Array.from(document.querySelectorAll('#grid .sym-key')).map((k) => k.textContent));
    await Q.page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .sym-key')).find((x) => x.textContent === ',' || x.textContent === '.'); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); k.click(); });
    await sleep(300);
    await Q.page.evaluate(() => { const e = document.getElementById('expr'); e.value += '5'; e.setSelectionRange(e.value.length, e.value.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(1500);
    const s = await Q.page.evaluate(() => ({ expr: document.getElementById('expr').value, pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), msg: document.getElementById('msg').textContent }));
    await Q.type('');
    await Q.page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .sym-key')).find((x) => /C/.test(x.textContent)); if (k) { k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); k.click(); } });
    await sleep(300);
    s.comb = await Q.page.evaluate(() => document.getElementById('expr').value);
    s.keys = keys;
    g48[fmt] = s;
    await Q.ctx.close();
  }
  check('Q48', 'the keys of symbols as the number format: "," with the decimal comma (1,5 = 1,5; comb(; )), "." with the point (1.5; comb(, ))',
    g48.comma.expr === '1,5' && /= 1,5$/.test(g48.comma.pv) && !g48.comma.msg && /comb\(; \)/.test(g48.comma.comb) && g48.dot.expr === '1.5' && /= 1\.5$/.test(g48.dot.pv) && /comb\(, \)/.test(g48.dot.comb), g48);
  // Q48b
  const Qb = await open(browser, { settings: { natural: false, numfmt: 'comma' } });
  await Qb.page.focus('#expr'); await Qb.page.keyboard.type('combinations', { delay: 20 });
  let chip = -1;
  for (let i = 0; i < 25 && chip < 0; i++) { await sleep(200); chip = await Qb.page.evaluate(() => Array.from(document.querySelectorAll('#suggest .sug')).findIndex((c) => /ₙCᵣ/.test(c.textContent))); }
  if (chip >= 0) await Qb.page.evaluate((i) => document.querySelectorAll('#suggest .sug')[i].click(), chip);
  await sleep(300);
  const b48 = await Qb.page.evaluate(() => document.getElementById('expr').value);
  await Qb.ctx.close();
  check('Q48b', 'with the decimal comma the chip ₙCᵣ types comb(; )', chip >= 0 && b48 === 'comb(; )', { chip, b48 });
  // Q50
  const Q50 = await open(browser);
  const typed = {};
  for (const x of ['5 "a<=b"', "5 'a->b'", '2<=3', '5!=120']) {
    await Q50.type(''); await Q50.page.focus('#expr'); await Q50.page.keyboard.type(x, { delay: 20 }); await sleep(300);
    typed[x] = await Q50.page.evaluate(() => document.getElementById('expr').value);
  }
  await Q50.ctx.close();
  check('Q50', 'typed: 5 "a<=b" and 5 \'a->b\' stay in the note; 2<=3 → 2≤3; 5!=120 stays', typed['5 "a<=b"'] === '5 "a<=b"' && typed["5 'a->b'"] === "5 'a->b'" && typed['2<=3'] === '2≤3' && typed['5!=120'] === '5!=120', typed);
  check('Q--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
