// (2.1.0, feature/mathlive, B-4 PoC-1, D-014) The textbook input: MathLive's math-field above the field (the setting "Textbook input",
// off at first), typed with QCalc's keys; the field under it shows what is worked out (core/src/texread.ts reads the math-field).
//   ML01 off at first: no math-field, MathLive not read; Settings has the row unticked; "Technologies in use": "Textbook input" available,
//        turned off in Settings
//   ML02 ticked in Settings: the math-field above the field (MathLive read once), the natural display hidden; the row "in use"
//   ML03 keys 2 × 3: the math-field 2 × 3, the field 2×3, the preview 6
//   ML04 hold ÷ (a fraction), 1 ▶ 4 ▶ + √ 2 =: the field 2×3 (1/4)+√(2), the line with √2 + 3/2 ≈ 2.914
//   ML05 after =: × 2 goes on from the answer (ans×2); AC empties the math-field and the field
//   ML06 = with a box still empty: "Fill in the empty boxes first", no line
//   ML07 ⌫ ◀ ▶ in the math-field: 1 2 3 ◀ ⌫ → 13, ▶ 4 → 134
//   ML08 the keys sin, π, x², xʸ: sin(π) + 2² + 2^3 = 12
//   ML30 the key ×10ⁿ: 1.5E3 + 2E−1 = 1500.2 (NG-516)
//   ML09 an answer of the history touched: put in the math-field (and the field)
//   ML10 a letter of the x key held (t, an unknown \t): drawn t, the field \t; ∫₀³ t² dt typed = 9 (t is not the tonne)
//   ML11 German (decimal comma): 2,5 + 1 → the field 2,5+1, the answer 3,5
//   ML12 the words for a screen reader: the field's description (aria-describedby) "the square root of 2 plus 3 over 2"; the math-field
//        itself hidden from it (the field is read)
//   ML13 a physical keyboard in the math-field: 1/2 → +1/3 typed → the field 1/2+1/3, the preview 5/6
//   ML14 100 °F to °C put in: drawn (not until 2.2.0), the field keeps it as it is, = works it out
//   ML15 unticked: the math-field gone, the natural display back
//   ML16 Japanese: the row of Settings and the message of ML06 in Japanese
//   ML--  no page errors, no file of MathLive missing
// Usage: node tests/ui/test-mathlive210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [], missing = [], loads = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }

async function open(browser, o) {
  o = Object.assign({ lang: 'en', settings: {} }, o || {});
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, locale: 'en-US' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('ml')) return; sessionStorage.setItem('ml', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: true, auto_rates: false }, o.settings)));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => { if (/mathlive|mltex/.test(r.url())) missing.push(r.url().split('/assets/').pop()); });
  page.on('response', (r) => { if (/mathlive|mltex/.test(r.url())) { if (r.status() >= 400) missing.push(r.status() + ' ' + r.url().split('/').slice(-2).join('/')); else loads.push(r.url().split('/').slice(-2).join('/')); } });
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(800);
  // a key by its label (the page of keys it is on opened first); hold: touched and held (÷ makes a fraction, x the letters)
  const key = async (label, hold) => {
    const ok = await page.evaluate(([label, hold]) => {
      const find = () => Array.from(document.querySelectorAll('#grid .key, #toolbar .key')).find((k) => (k.getAttribute('aria-label') === label || k.textContent.trim() === label) && k.offsetParent);
      let k = find();
      if (!k) { for (const t of document.querySelectorAll('.tabs [role=tab], #tabs button, .ptab')) { t.click(); k = find(); if (k) break; } }
      if (!k) return false;
      if (hold) { k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return 'hold'; }
      k.click(); return true;
    }, [label, hold]);
    if (ok === 'hold') { await sleep(600); await page.evaluate((label) => { const k = Array.from(document.querySelectorAll('#grid .key, #toolbar .key')).find((k) => (k.getAttribute('aria-label') === label || k.textContent.trim() === label) && k.offsetParent); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }, label); }
    await sleep(150);
    return ok;
  };
  const keys = async (...ls) => { for (const l of ls) await key(l); };
  const state = () => page.evaluate(() => {
    const mf = document.getElementById('mlfield'), ex = document.getElementById('expr');
    return { latex: mf ? mf.getValue('latex') : null, expr: ex.value, pre: document.getElementById('preview').innerText.replace(/\s+/g, ' ').trim().slice(0, 120),
      msg: document.getElementById('msg').textContent, words: (document.getElementById('mlwords') || {}).textContent || '', entry: document.querySelector('.entry').className,
      mv: !!(document.getElementById('mathview') && document.getElementById('mathview').offsetParent && !document.getElementById('mathview').hidden),
      above: mf ? mf.getBoundingClientRect().bottom <= ex.getBoundingClientRect().top + 1 : null, mfShown: !!(mf && mf.offsetParent) };
  });
  const hist = () => page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => ({ expr: (x.querySelector('.h-expr') || {}).textContent || '', res: (x.querySelector('.h-res') || {}).textContent || '' })));
  // = and the line it makes (the answer is kept in the field; the line is the last of the history)
  const eq = async () => { const n0 = (await hist()).length; await key('='); for (let i = 0; i < 50 && (await hist()).length === n0; i++) await sleep(200); await sleep(500); return (await hist()).pop(); };
  return { ctx, page, key, keys, state, hist, eq };
}
// Settings: the row of the textbook input (its text and its box), ticked or unticked when tick is given
async function settingsBox(page, tick) {
  await page.evaluate(() => window.qalcOpen('calc')); await sleep(300);
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((b) => (b.querySelector('.ico') || {}).textContent === '⚙').click()); await sleep(900);
  const r = await page.evaluate((tick) => {
    const box = Array.from(document.querySelectorAll('.panel.open input[type=checkbox]')).find((c) => /MathLive/.test((c.closest('label, .row, .st-row, div') || {}).textContent || ''));
    if (!box) return null;
    const row = (box.closest('label, .row, .st-row, div') || {}).textContent.replace(/\s+/g, ' ').trim();
    const was = box.checked;
    if (tick !== undefined && box.checked !== tick) box.click();
    return { row, was, now: box.checked };
  }, tick);
  await sleep(1500);
  return r;
}
async function techRow(page) {
  await page.evaluate(() => { const r = document.querySelector('.panel.open .tech-row-link'); if (r) r.click(); });
  await page.waitForFunction(() => { const ps = document.querySelectorAll('.panel.open'); const b = ps[ps.length - 1] && ps[ps.length - 1].querySelector('.panel-body'); return b && b.dataset.tech; }, null, { timeout: 20000 });
  const r = await page.evaluate(() => { const ps = document.querySelectorAll('.panel.open'), p = ps[ps.length - 1]; const r = p.querySelector('.tech-row[data-id="mathlive"]'); return r ? { state: r.dataset.state, name: r.querySelector('.tech-name').textContent, ver: (r.querySelector('.tech-ver') || {}).textContent || '', why: (r.querySelector('.tech-why') || {}).textContent || '' } : null; });
  for (let i = 0; i < 3; i++) { await page.evaluate(() => window.qalcBack && window.qalcBack()); await sleep(300); }
  await page.evaluate(() => window.qalcOpen('calc')); await sleep(400);
  return r;
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  // ML01
  let s = await P.state();
  const loaded0 = loads.slice();
  let sb = await settingsBox(P.page);
  let tr = await techRow(P.page);
  check('ML01', 'off at first: no math-field, MathLive not read, the row unticked, the technology turned off', s.latex === null && !loaded0.length && sb && sb.was === false && tr && tr.state === 'ok' && /MathLive 0\.112\.1/.test(tr.ver) && /Turned off in Settings/.test(tr.why), { s, loaded0, sb, tr });
  // ML02 (one script since S5 of plan/one-parser-221: mltex.js is not loaded)
  sb = await settingsBox(P.page, true);
  await P.page.waitForFunction(() => document.getElementById('mlfield') && document.getElementById('mlfield').shadowRoot, null, { timeout: 30000 }).catch(() => { });
  await sleep(500);
  tr = await techRow(P.page);
  s = await P.state();
  const mlLoads = loads.filter((u) => /mathlive\.min\.js|mltex\.js/.test(u));
  check('ML02', 'ticked: the math-field above the field, MathLive read once, the natural display hidden, in use', sb && sb.now && s.mfShown && s.above && /textbook/.test(s.entry) && !s.mv && mlLoads.length === 1 && tr && tr.state === 'use', { sb, s, mlLoads, tr });
  // ML03
  await P.keys('2', '×', '3'); await sleep(600);
  s = await P.state();
  check('ML03', 'keys 2 × 3', s.latex === '2\\times3' && s.expr === '2×3' && /\b6\b/.test(s.pre), s);
  // ML04
  // (since 2.5.0 the number before the caret goes into the fraction: 2×3, ÷ held, is 2×(3/□); before, it was 3 × 1/4, said under the field)
  await P.key('÷', true); await sleep(300);
  const took = (await P.state()).latex;
  await P.keys('4', '▶', '+', '√', '2'); await sleep(600);
  s = await P.state();
  let line = await P.eq();
  check('ML04', 'a fraction of the number before it, and a root: ' + JSON.stringify(s.expr) + ' = ' + (line && line.res), /^2\\times\\frac\{?3\}?\{\\placeholder\{\}\}$/.test(took) && s.latex === '2\\times\\frac34+\\sqrt2' && s.expr === '2×(3/4)+√(2)' && line && /equals the square root of 2 plus 3 over 2/.test(line.res) && /2\.914/.test(line.res), { took, s, line });
  // ML05
  await P.keys('×', '2'); await sleep(500);
  const s5 = await P.state();
  await P.key('AC'); await sleep(300);
  s = await P.state();
  check('ML05', 'after =: × 2 goes on from the answer; AC empties both', /\\mathrm\{ans\}\\times2/.test(s5.latex) && s5.expr === 'ans×2' && s.latex === '' && s.expr === '', { s5, s });
  // ML06
  const n6 = (await P.hist()).length;
  await P.key('÷', true); await P.key('='); await sleep(1200);
  s = await P.state();
  check('ML06', '= with an empty box: said, no line', /Fill in the empty boxes first/.test(s.msg) && (await P.hist()).length === n6, s);
  await P.key('AC');
  // ML07
  await P.keys('1', '2', '3', '◀', '⌫'); await sleep(300);
  const s7 = await P.state();
  await P.keys('▶', '4'); await sleep(300);
  s = await P.state();
  check('ML07', '⌫ ◀ ▶ in the math-field', s7.expr === '13' && s.expr === '134' && s.latex === '134', { s7, s });
  await P.key('AC');
  // ML08
  await P.keys('sin', 'π', '▶', '+', '2', 'x²', '+', '2', 'xʸ', '3'); await sleep(300);
  s = await P.state();
  line = await P.eq();
  check('ML08', 'sin, π, x², xʸ: ' + JSON.stringify(s.expr) + ' = ' + (line && line.res), s.expr === 'sin(π)+2^2+2^3' && line && /^\s*=?\s*12\s*$/.test(line.res.replace(/#\d+.*/, '')), { s, line });
  await P.key('AC');
  // ML30 (NG-516: the key ×10ⁿ was a letter E here: 1.5E3 was 0)
  await P.keys('1', '.', '5', '×10ⁿ'); await sleep(500); const sE = await P.state();
  await P.keys('3', '+', '2', '×10ⁿ', '−', '1'); await sleep(500); s = await P.state(); line = await P.eq();
  check('ML30', 'the key ×10ⁿ: ' + JSON.stringify(s.expr) + ' = ' + (line && line.res), !/\b0\b/.test(sE.pre || '') && line && /1,?500\.2/.test(line.res), { sE, s, line });
  await P.key('AC');
  // ML31 (2.5.0: after a point the key ×10ⁿ did nothing, and 90. ×10ⁿ 3 was 90.3)
  await P.keys('9', '0', '.', '×10ⁿ', '3'); await sleep(500); s = await P.state(); line = await P.eq();
  check('ML31', 'the key ×10ⁿ after a point: ' + JSON.stringify(s.expr) + ' = ' + (line && line.res), /^90\.?E3$/.test(s.expr) && line && /90,?000/.test(line.res), { s, line });
  await P.key('AC');
  // ML09
  await P.page.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item')).find((x) => /2\.914/.test(x.textContent)); const r = it.querySelector('.h-res'); const b = r.getBoundingClientRect(); const ev = (t) => r.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 5, clientY: b.top + 5, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); r.click(); });
  await sleep(1200);
  s = await P.state();
  check('ML09', 'an answer of the history touched: put in', s.latex && /sqrt|frac|2\.914/.test(s.latex) && s.expr.length > 0, s);
  await P.key('AC');
  // ML10
  await P.key('x', true); await sleep(300);
  await P.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#varpop .key, .var-pop .key, [class*=var] .key')).find((k) => k.textContent === 't' && k.offsetParent); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); b.click(); });
  await sleep(400);
  const s10 = await P.state();
  await P.key('AC');
  await P.page.evaluate(() => window.qalcTextbookSet({ latex: '\\int_0^3t^2\\,\\mathrm{d}t' }));
  await sleep(500);
  const s10b = await P.state();
  line = await P.eq();
  check('ML10', 'an unknown t: drawn t, the field \\t; ∫₀³ t² dt = ' + (line && line.res), s10.latex === '\\mathit{t}' && s10.expr === '\\t' && s10b.expr === 'integrate(\\t^2, 0, 3, \\t)' && line && /^\s*=?\s*9\s*$/.test(line.res.replace(/#\d+.*/, '')) && !/tonne|Ton/i.test(s10b.msg), { s10, s10b, line });
  await P.key('AC');
  // ML12
  await P.key('√'); await P.keys('2', '▶', '+', '3'); await P.key('÷'); await P.key('2'); await sleep(600);
  s = await P.state();
  const aria = await P.page.evaluate(() => ({ desc: document.getElementById('expr').getAttribute('aria-describedby'), hidden: document.getElementById('mlfield').getAttribute('aria-hidden') }));
  check('ML12', 'the words: ' + JSON.stringify(s.words), s.words === 'the square root of 2 plus 3 over 2' && aria.desc === 'mlwords' && aria.hidden === 'true', { s, aria });
  await P.key('AC');
  // ML13
  await P.page.evaluate(() => document.getElementById('mlfield').focus());
  // (/ makes a fraction and goes on in its denominator, as in MathLive: → leaves it)
  await P.page.keyboard.type('1/2', { delay: 40 }); await P.page.keyboard.press('ArrowRight'); await P.page.keyboard.type('+1/3', { delay: 40 }); await sleep(700);
  s = await P.state();
  check('ML13', 'a physical keyboard: ' + JSON.stringify(s.latex) + ' → ' + JSON.stringify(s.expr), /\\frac\{?1\}?\{?2\}? ?\+ ?\\frac\{?1\}?\{?3\}?/.test(s.latex) && s.expr === '1/2+1/3' && /5\s*\/\s*6|0\.833/.test(s.pre), s);
  await P.key('AC');
  // ML14
  await P.page.evaluate(() => { const x = document.getElementById('expr'); x.value = '100 °F to °C'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
  await sleep(600);
  const s14 = await P.state();
  line = await P.eq();
  check('ML14', 'a unit put in: the field keeps it, = works it out (' + (line && line.res) + ')', s14.expr === '100 °F to °C' && /°F/.test(s14.latex) && line && /37\.77/.test(line.res), { s14, line });
  await P.key('AC');
  // ML15
  sb = await settingsBox(P.page, false);
  await sleep(600);
  s = await P.state();
  check('ML15', 'unticked: the math-field gone, the natural display back', sb && sb.now === false && s.latex === null && !/textbook/.test(s.entry), { sb, s });
  await P.ctx.close();
  // ML11
  P = await open(browser, { lang: 'de', settings: { textbook: true, numfmt: 'comma' } });
  await P.page.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 }).catch(() => { });
  await sleep(400);
  const dec = await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).map((k) => k.textContent.trim()).find((t) => t === ',' || t === '.'));
  await P.keys('2', dec, '5', '+', '1'); await sleep(600);
  s = await P.state();
  line = await P.eq();
  check('ML11', 'German, a decimal comma: ' + JSON.stringify(s.expr) + ' = ' + (line && line.res), dec === ',' && /2\{,\}5\+1/.test(s.latex) && s.expr === '2,5+1' && line && /3,5/.test(line.res), { dec, s, line });
  await P.ctx.close();
  // ML16
  P = await open(browser, { lang: 'ja', settings: { textbook: true } });
  await P.page.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 }).catch(() => { });
  await P.key('÷', true); await P.key('='); await sleep(1000);
  s = await P.state();
  await P.key('AC');
  sb = await settingsBox(P.page);
  check('ML16', 'Japanese: the row of Settings and the message', sb && /教科書入力（MathLive）/.test(sb.row) && sb.was === true && /空の箱を先に埋めてください/.test(s.msg), { sb, msg: s.msg });
  await P.ctx.close();
  check('ML--', 'no page errors, no file of MathLive missing', !errors.length && !missing.length, { errors, missing });
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
