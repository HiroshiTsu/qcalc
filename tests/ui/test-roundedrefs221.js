// QCalc 2.2.1, fix/rounded-refs-221 (NG-97): an approximate answer whose digits end in zeros (exp(ln(1.13)) ≈ 1.13, known to 15 digits) was taken as
// 1.13 ± 0.005 by the next calculation: #1 + 9.49 × 2 was ≈ 20.1, not 20.11, with nothing said. Every way a kept answer goes into another one:
//   RR01 #n: + 9.49 × 2, × 10^12, + ans; a whole number (1200000 with "Always approximate"); 5 digits; what is shown has no zeros at its end
//   RR02 a line 2.2.0 kept (its value without the zeros): the same, at the first =
//   RR03 M+ and MR    RR04 RPN, the line of the value gone    RR05 the sum of the lines selected uses it as #n: #1 + #2
//   RR06 the line edited in place, then used
//   RR07 (control) an answer the engine knows to fewer digits keeps its width: ∫₀¹ √(sin x³) dx = 0.390241861864, × 3 with no digit more
//   RR08 the digits of the setting raised after it (#1 worked out again with 40)
//   RR13 (NG-126) #1 + 1 of 1.63186960841805 is kept as 2.631869608418 (rounded from 2.63186960841805): no zeros are put after it. Until then it was
//        2.63186960841800, and with 40 digits it was not worked out again (that is PB01 of test-prec200.js)
//   RR-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-roundedrefs221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('RR');
(async () => {
  const browser = await chromium.launch(), BASIC = { natural: false, auto_rates: false, numfmt: 'dot' };
  const page = (settings, store) => open(browser, BASE, C, { store: Object.assign({ settings: Object.assign({}, BASIC, settings) }, store || {}) });
  const kept = (H, k) => H.page.evaluate((k) => { window.qalcPause(); const t = localStorage.getItem(k) || 'null'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); }, k);
  const run = async (H, list) => { const out = []; for (const e of list) { const a = await H.calc(e); await sleep(300); out.push(a.result || '✗ ' + a.msg); } return out; };
  const line = (n, expr, result) => ({ n, expr, result, input: result, approx: true, cmp: false, base: 10, angle: 'rad', msgs: [], t: 1766000000000 + n, prec: 15 });
  const INT = 'integrate(sqrt(sin(x^3)),0,1)';
  try {
    let H = await page(), r = await run(H, ['exp(ln(1.13))', '#1+9.49*2', '#2*1', 'ans+#1', '#1*10^12', '#1']);
    const shown = await H.page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item .h-res'), (x) => { const c = x.cloneNode(true); c.querySelectorAll('.sr-only,.katex-mathml').forEach((q) => q.remove()); return c.textContent; })); await H.ctx.close();
    H = await page({ approx: 'approx' }); const w = await run(H, ['exp(ln(1200000))', '#1+0.4']); await H.ctx.close();
    H = await page({ precision: 5 }); const five = await run(H, ['exp(ln(1.13))', '#1+9.49*2']); await H.ctx.close();
    C.check('RR01', '#n of ≈ 1.13', r.join('|') === '1.13|20.11|20.11|21.24|1130000000000|1.13' && w.join('|') === '1200000|1200000.4' && five.join('|') === '1.13|20.11' && !shown.some((t) => /\.\d*0(?!\d)/.test(t)), { r, w, five, shown });
    H = await page({}, { history: [line(1, 'exp(ln(1.13))', '1.13'), line(2, INT, '0.390241861864')] }); await sleep(1500);
    r = await run(H, ['#1+9.49*2', '#2*3']); await H.ctx.close();
    C.check('RR02', 'a line kept by 2.2.0', r.join('|') === '20.11|1.17072558559', r);
    H = await page({ memkeys: true }); await run(H, ['1+1']);
    const mem = (k) => H.page.evaluate((s) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((x) => x.textContent.trim() === s); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); b.click(); }, k); // text-ok: a key of the calculator (M+, +, ENTER), the same in every language
    const type = (v) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
    await mem('MC'); await type('exp(ln(1.13))'); await sleep(400); await mem('M+'); for (let i = 0; i < 60 && !(await kept(H, 'qalc.memory')); i++) await sleep(250);
    const m = await kept(H, 'qalc.memory'); await type(''); await mem('MR'); await sleep(400); const mr = await H.page.evaluate(() => document.getElementById('expr').value);
    r = await run(H, [mr + '+9.49*2']); await H.ctx.close();
    C.check('RR03', 'M+ and MR', /^1\.13±5E[−-]15$/.test(m) && /^20\.11/.test(r[0]) && !/^20\.1(?!1)/.test(r[0]), { m, mr, r });
    const rpn = async (H, keys) => { for (const k of keys) { if (/^[\d.]+$|\(/.test(k)) await H.page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, k); else await H.page.evaluate((s) => Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === s).click(), k); await sleep(k === 'ENTER' || /^[+×]$/.test(k) ? 2500 : 300); } }; // text-ok: a key of the calculator (M+, +, ENTER), the same in every language
    H = await page({ rpn: true }); await rpn(H, ['exp(ln(1.13))', 'ENTER']); const st = await kept(H, 'qalc.rpn'); await H.ctx.close();
    H = await page({ rpn: true }, { rpn: st, history: [] }); await sleep(800); await rpn(H, ['18.98', 'ENTER', '+']); const st2 = await kept(H, 'qalc.rpn'), h4 = (await kept(H, 'qalc.history')) || []; await H.ctx.close();
    C.check('RR04', 'RPN, the line gone', st.stack.length === 1 && st2.stack.length === 1 && st2.stack[0].v === '20.11' && !/0000/.test((h4[0] || {}).expr || ''), { st, st2, h4: h4.map((h) => [h.expr, h.result, h.unc]) });
    H = await page(); r = await run(H, ['exp(ln(1.13))', 'exp(ln(2.5))', '#1+#2', '#1*#2']); await H.ctx.close();
    C.check('RR05', 'two of them', r.slice(2).join('|') === '3.63|2.825', r);
    H = await page(); await run(H, ['exp(ln(2.5))', '1+1']);
    const row = await H.page.$('#history .h-item .h-expr'); await row.scrollIntoViewIfNeeded(); await row.click(); await sleep(900);
    const ed = await H.page.evaluate(() => (document.querySelector('#hist-edit') || {}).textContent || ''); await type('exp(ln(1.13))'); await sleep(400);
    await H.page.evaluate(() => document.querySelector('#grid .key.eq').click()); await sleep(3000);
    r = await run(H, ['#1+9.49*2']); const h6 = await kept(H, 'qalc.history'); await H.ctx.close();
    C.check('RR06', 'a line edited in place', h6.length === 3 && h6[0].expr === 'exp(ln(1.13))' && r[0] === '20.11', { ed, r, h6: h6.map((h) => [h.expr, h.result, h.input]) });
    H = await page(); await H.calc(INT); for (let i = 0; i < 60 && !((await kept(H, 'qalc.history')) || []).length; i++) await sleep(500);
    r = [(await kept(H, 'qalc.history'))[0].result].concat(await run(H, ['#1*3', '#1+0'])); await H.ctx.close();
    C.check('RR07', 'fewer digits known: its width stays', r[0] === '0.390241861864' && r[1] === '1.17072558559' && r[2].length <= 14, r);
    H = await page({ precision: 40 }, { history: [line(1, 'exp(ln(1.13))', '1.13')] }); await sleep(800); r = await run(H, ['#1+9.49*2', '#1*1/3']); await H.ctx.close();
    C.check('RR08', 'more digits asked for later', r[0] === '20.11' && /^0\.37(?:6){36,}7?$/.test(r[1].split(' ≈ ').pop()), r);
    H = await page({}, { history: [line(1, 'integrate(e^(sin(x)),0,1)', '1.63186960841805'), line(2, '#1 + 1', '2.631869608418')] }); await sleep(800);
    r = await run(H, ['#2*2']); await sleep(1500); const h13 = await kept(H, 'qalc.history'); await H.ctx.close();
    C.check('RR13', 'a decimal rounded before its last digits gets no zeros', r[0].startsWith('5.2637392168') && h13[1].input === '2.631869608418', { r, h13: h13.map((h) => [h.expr, h.input]) });
  } catch (e) { C.check('RR..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('RR--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
