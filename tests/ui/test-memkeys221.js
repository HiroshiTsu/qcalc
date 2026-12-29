// QCalc 2.2.1 (fix/review7-memory): the memory keys with the app's own engine (tests/server/dev_server.py), from the reviewer's probes
// probe-memory-value.js and probe-memory-race.js (handoff/reviews/coordinator-20261221-whole on review/coordinator-221-whole).
//   MK01  2^0.3 M+: the memory is its exact value (not the 15 digits shown); MR, ^10, =: 8 (it was ≈ 8.00000000000024)   (CW-1)
//   MK02  1 M+ and 2 M+ in the same moment: M = 3 (it was 2)                                                               (CW-2)
//   MK03  5 M+ and MC in the same moment: the memory stays empty (it was M = 5)                                            (CW-2)
//   MK04  save(7, "zz") in the field, M+: the definition is not run (zz is not 7), the memory stays empty (CW-1 asked with preview)
//   MK06  3 km to m and M+: 3000 m; another in cm (NG-327)
//   MK07  x = 3 and =, 5 + 5 and =, x = 3 typed again and M+: 3 (it was 1: yes, x is 3) (NG-566)
//   MK08  an answer whose digits are lost (∫₀¹ x⁴⁰ eˣ dx) and M+: its value, not 0 ± 2048 (NG-566)
//   MK09  9 ± 1% and =, M+: 9 ± 0.09, not 9 ± 0.5 (NG-569)
//   MK--  no page errors
// Usage: node tests/ui/test-memkeys221.js http://127.0.0.1:8787/   (Playwright; exit 0 only when all pass)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 800) : ''));
}
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, locale: 'en-US' });
  await ctx.addInitScript(() => { try { if (sessionStorage.getItem('hp')) return; sessionStorage.setItem('hp', '1'); localStorage.clear();
    for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false',
      'qalc.settings': JSON.stringify({ natural: false, auto_rates: false, keep_eq: false, memkeys: true }) })) localStorage.setItem(k, v); } catch (e) {} });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 });
  await sleep(1500);
  const setExpr = (v) => page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const press = (sel) => page.evaluate((s) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((k) => k.textContent.trim() === s); if (b) { b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); b.click(); } return !!b; }, sel);
  const memText = () => page.evaluate(() => (document.getElementById('mem-val') || {}).textContent);
  const stored = () => page.evaluate(() => { const t = localStorage.getItem('qalc.memory') || ''; const m = /^\u0001[^\u0001]*\u0001(.*)$/s.exec(t); return JSON.parse(m ? m[1] : t || '""'); });
  // MK01
  await press('MC'); await sleep(500); await setExpr('2^0.3'); await sleep(300); await press('M+');
  for (let i = 0; i < 200 && /empty/.test(await memText()); i++) await sleep(300);
  const kept = await stored(), shown = await memText();
  await setExpr(''); await press('MR'); await sleep(500);
  const mr = await page.evaluate(() => document.getElementById('expr').value);
  await setExpr(mr + '^10'); await sleep(300);
  await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); k.click(); });
  for (let i = 0; i < 100 && !(await page.evaluate(() => (localStorage.getItem('qalc.history') || '').includes('^10'))); i++) await sleep(300);
  await sleep(800);
  const last = await page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); const h = a[a.length - 1]; return h && { expr: h.expr, result: h.result, approx: !!h.approx }; });
  check('MK01', '2^0.3 M+ keeps its exact value; MR^10 = 8', !/^1\.23/.test(kept) && !!last && last.result === '8' && !last.approx, { kept, shown, mr, last });
  // MK02, MK03
  const r = await page.evaluate(async () => {
    const x = document.getElementById('expr'), set = (v) => { x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); };
    const b = (s) => Array.from(document.querySelectorAll('#memrow .key')).find((k) => k.textContent.trim() === s);
    const tap = (s) => { const k = b(s); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); k.click(); };
    const settle = async () => { for (let i = 0; i < 60; i++) await new Promise((r) => setTimeout(r, 250)); };
    tap('MC'); set('1'); tap('M+'); set('2'); tap('M+'); await settle();
    const twoPlus = document.getElementById('mem-val').textContent;
    tap('MC'); set('5'); tap('M+'); tap('MC'); await settle();
    return { twoPlus, afterMC: document.getElementById('mem-val').textContent };
  });
  check('MK02', '1 M+ and 2 M+ at once: M = 3', r.twoPlus === 'M = 3', r);
  check('MK03', '5 M+ and MC at once: the memory stays empty', /empty/.test(r.afterMC), r);
  // MK04
  await press('MC'); await sleep(500); await setExpr('save(7, "zz")'); await sleep(300); await press('M+'); await sleep(4000);
  const memAfter = await memText();
  await setExpr('zz'); await sleep(300);
  await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); k.click(); });
  await sleep(4000);
  const zz = await page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); const h = a[a.length - 1]; return h && { expr: h.expr, result: h.result }; });
  const msg = await page.evaluate(() => (document.getElementById('msg') || {}).textContent || '');
  check('MK04', 'save(7, "zz") M+: not run (zz is not 7), the memory stays empty', /empty/.test(memAfter) && !(zz && zz.expr === 'zz' && /^7$/.test(String(zz.result))), { memAfter, zz, msg });
  // MK05: a value whose text begins and ends with a bracket keeps them both (the first and the last one were taken away: (1 + 2i) − (√3 × i) was 1 + 2i) − (√3 × i, NG-212)
  await press('MC'); await sleep(500); await setExpr('(3/2 + 8i) − (√3 + 2i)/2'); await sleep(300); await press('M+');
  for (let i = 0; i < 200 && /empty/.test(await memText()); i++) await sleep(300);
  const keptC = String(await stored()), balanced = [...keptC].reduce((d, c) => (d < 0 ? d : c === '(' ? d + 1 : c === ')' ? d - 1 : d), 0) === 0;
  await setExpr(''); await press('MR'); await sleep(500);
  await setExpr(await page.evaluate(() => document.getElementById('expr').value) + ' × 3'); await sleep(300);
  await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); k.click(); });
  await sleep(4000);
  const tripled = await page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; const a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); const h = a[a.length - 1]; return h && [h.expr, h.result, h.approx]; });
  check('MK05', '(3/2 + 8i) − (√3 + 2i)/2 M+: the brackets as they are, MR × 3 the same value', balanced && /^1\.901923788\d* \+ 21i$/.test(String(tripled && tripled[1])), { keptC, tripled });
  // MK06: an expression that ends with a conversion (NG-327): the value in the unit after "to", as in 2.2.0; it was "“to” cannot be read here", and nothing was added
  await press('MC'); await sleep(500); await setExpr('3 km to m'); await sleep(300); await press('M+');
  for (let i = 0; i < 30 && /empty/.test(await memText()); i++) await sleep(300);
  const inM = String(await stored());
  await setExpr('5 ft → cm'); await sleep(300); await press('M+'); await sleep(3000);
  const inCm = String(await stored());
  check('MK06', '3 km to m M+: 3000 m; 5 ft → cm M+: 300152.4 cm', /^3000 ?m$/.test(inM) && /^300152\.4 ?cm$/.test(inCm), { inM, inCm });
  // MK07, MK08, MK09 (2.2.2)
  const equals = async (v) => { await setExpr(v); await sleep(300); await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '='); k.click(); }); await sleep(4000); };
  const plus = async (v) => { await press('MC'); await sleep(500); if (v) await setExpr(v); await sleep(300); await press('M+'); for (let i = 0; i < 60 && /empty/.test(await memText()); i++) await sleep(300); return String(await stored()); };
  const lost = await plus('integrate(x^40 × e^x, 0, 1)');
  await setExpr(''); await press('MR'); await sleep(500); await equals(await page.evaluate(() => document.getElementById('expr').value) + ' × 1');
  const lostAns = await page.evaluate(() => Array.from(document.querySelectorAll('.h-res')).pop().textContent.replace(/\s/g, ''));
  check('MK08', '∫₀¹ x⁴⁰ eˣ dx M+: 0.06475689…', /0\.06475689/.test(lostAns), { lost: lost.slice(0, 80), lostAns });
  await equals('x = 3'); await equals('5 + 5');
  const three = await plus('x = 3');
  check('MK07', 'x = 3 M+, x is 3 already: the memory is 3', three === '3', { three });
  await equals('9 ± 1%');
  const wide = await plus('');
  check('MK09', '9 ± 1% = M+: 9 ± 0.09', /^(?:9(\.0+)?±0\.090?|uncertainty\(9(\.0+)?, 0\.090?, 0\))$/.test(wide), { wide });
  check('MK--', 'no page errors', errs.length === 0, errs);
  console.log(`\n${passed} passed, ${failed} failed`);
  await browser.close();
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
