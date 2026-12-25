// QCalc 2.3.0, fix/next-230: what 2.2.1 left (NG-234, NG-323, NG-544, NG-545, NG-712).
//   NX01 (NG-234) a value with a ± of its own used by the next lines: #n, ans, the sum, a name, a function: the answer has its ±
//   NX02 (control) how far an approximate decimal is right stays out of the answer: exp(ln(1.13)) × 3 = 3.39; a := #1, a × 3; and no digit left is said
//   NX03 (NG-234) M+ and MR of 4.5±2.3 m, and M+ to it
//   NX05 (NG-544) a := ans is the answer it was    NX06 (NG-712) 1/3 "a.b"
//   NX07 (NG-545) with a decimal comma, [1, s] and [5 m, 3 x] of the other format keep their elements
//   NX08 (NG-323) lines of 2.2.0, one above edited: the line whose reading changed says so, one whose value changed with it does not; the line itself worked out again too
//   NX-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-next230.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('NX');
(async () => {
  const browser = await chromium.launch(), BASIC = { natural: false, auto_rates: false, numfmt: 'dot' };
  const page = (settings, store) => open(browser, BASE, C, { store: Object.assign({ settings: Object.assign({}, BASIC, settings) }, store || {}) });
  const kept = (H, k) => H.page.evaluate((k) => { window.qalcPause(); const t = localStorage.getItem(k) || 'null'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); }, 'qalc.' + k);
  const run = async (H, list) => { const out = []; for (const e of list) { const a = await H.calc(e); await sleep(300); out.push(a.result || '✗ ' + a.msg); } return out; };
  const type = (H, v) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const until = async (f, ms) => { for (let i = 0; i < (ms || 20000) / 250; i++) { const v = await f(); if (v) return v; await sleep(250); } return null; };
  try {
    let H = await page(), r = await run(H, ['4.5±2.3 m', '#1*3', 'ans*2', '#1+#2', 'a:=4.5±2.3', 'a*3', 'f(x):=x*(2±0.1)', 'f(3)']);
    C.check('NX01', 'a ± of its own', r[1] === '13.5±6.9 m' && r[2] === '27±14 m' && r[3] === '18.0±7.3 m' && r[5] === '13.5±6.9' && r[7] === '6.00±0.30', r); await H.ctx.close();
    H = await page(); r = await run(H, ['exp(ln(1.13))', '#1*3', 'a:=#1', 'a*3', '#1*10^30 mod 7', '2.0±0.1', '#5*#1']);
    C.check('NX02', 'digits that are right', r[1] === '3.39' && r[3] === '3.39' && r[4][0] === '✗' && /^2\.26±0\.11$/.test(r[6]), r); await H.ctx.close();
    H = await page({ memkeys: true });
    const mem = (s) => H.page.evaluate((s) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((x) => x.textContent.trim() === s); for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, isPrimary: true })); b.click(); }, s); // text-ok: the signs of the keys, the same in every language
    const shown = () => H.page.evaluate(() => document.getElementById('mem-val').textContent);
    await run(H, ['4.5±2.3 m']); await mem('MC'); await type(H, '#1'); await sleep(400); await mem('M+'); const m1 = await until(async () => { const t = await shown(); return /4\.5/.test(t) && t; });
    await type(H, '1 m'); await sleep(400); await mem('M+'); const m2 = await until(async () => { const t = await shown(); return /5\.5/.test(t) && t; });
    await type(H, ''); await mem('MR'); await sleep(400); const mr = await H.page.evaluate(() => document.getElementById('expr').value); r = await run(H, [mr + '*2']);
    C.check('NX03', 'the memory', /^M = 4\.5±2\.3/.test(m1 || '') && /^M = 5\.5±2\.3/.test(m2 || '') && /5\.5±2\.3/.test(mr) && !/uncertainty/.test(mr) && r[0] === '11.0±4.6 m', { m1, m2, mr, r }); await H.ctx.close();
    H = await page(); r = await run(H, ['5', 'a:=ans', '7', 'a*3', 'g(x):=x*ans', '100', 'g(2)']);
    C.check('NX05', 'a := ans', r[3] === '15' && r[6] === '30', r); await H.ctx.close();
    H = await page(); r = await run(H, ['1/3 "a.b"', '1/3 "ab"']);
    C.check('NX06', 'a text with a point', /^"a\.b" \/ 3|1\/3/.test(r[0]) && !/0\.33/.test(r[0].split(' ≈ ')[0]), r); await H.ctx.close();
    const line = (n, expr, result, more) => Object.assign({ n, expr, result, input: result, approx: false, cmp: false, base: 10, angle: 'rad', msgs: [], t: 1766000000000 + n, prec: 15 }, more);
    H = await page({ numfmt: 'comma' }, { history: [line(1, '[1, s]', '[1  (1 s)]'), line(2, '[5 m, 3 x]', '[(5 m)  3x]')] }); await sleep(1200);
    const rows = await H.page.evaluate(async () => { const out = []; for (const e of Array.from(document.querySelectorAll('#history .h-item .h-expr'))) out.push(e.textContent); return out; });
    const row = await H.page.$('#history .h-item .h-expr'); await row.click(); await sleep(900);
    const field = await H.page.evaluate(() => document.getElementById('expr').value); await H.page.keyboard.press('Escape'); await sleep(300); await type(H, ''); r = await run(H, [field]);
    C.check('NX07', 'a row of a matrix, decimal comma', /1.*s/.test(field) && /\[1\s+(?:\(1 s\)|1 s|s)\]/.test(r[0]), { rows, field, r }); await H.ctx.close();
    H = await page({}, { history: [line(1, '3', '3'), line(2, '3²!', '9'), line(3, '#1²!', '9'), line(4, '#1*2', '6')] }); await sleep(1200);
    const edit = async (k, v) => {
      const e = (await H.page.$$('#history .h-item .h-expr'))[k]; await e.scrollIntoViewIfNeeded(); await e.click(); await sleep(900); if (v) { await type(H, v); await sleep(300); }
      await H.page.evaluate(() => document.querySelector('#grid .key.eq').click());
      const b = await until(() => H.page.evaluate(() => { const x = document.querySelector('#sheet.open button[data-key="all"]'); if (x) x.click(); return !!x; }), k ? 1500 : 8000); await sleep(3500); return !!b;
    };
    await edit(0, '4'); const h1 = await kept(H, 'history'); await edit(1); const h2 = await kept(H, 'history');
    const said = (h) => (h.msgs || []).map((m) => m.text).filter((t) => /9 .*362.?880/.test(t)).join('|');
    C.check('NX08', 'the reading that changed', h1[2].result === '20922789888000' && said(h1[2]) && h1[3].result === '8' && !said(h1[3]) && !said(h1[0]) && h2[1].result === '362880' && said(h2[1]), h2.map((h) => [h.expr, h.result, h.read, said(h)]));
    await H.ctx.close();
  } catch (e) { C.check('NX..', 'the test ran', false, String(e && e.stack).slice(0, 400)); }
  await browser.close(); C.done();
})();
