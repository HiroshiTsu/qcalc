// QCalc 2.3.0 (fix/last-tests-230): the last faults that the tests of the whole found, with the app's own engine (tests/server/dev_server.py).
//   LT01  v = 36 km/h to m/s gives v 10 m/s, and v × 2 s is 20 m; d = 5 km to m is 5000 m, not false; v = v0 + a t where … (NG-167)
//   LT02  −4 in base 16 is −0x4: typed with "to hex", and with the setting (NG-168)
//   LT03  two quick taps somewhere, and later a click without a finger (a keyboard, TalkBack) on the steps of another line: they open (NG-169)
//   LT04  atan(2) in degrees is 63.43…: #1 × 2, ans, an integral kept with arctan are the same numbers after the unit is changed     LT05  the memory too (NG-172)
//   LT06  M+ of d = 5 km to m is 5000 m, not 1 (yes); of x⁵ + x = 5 its solution; #n × 3 of two solutions is a list of two numbers (NG-167, NG-171)
//   LT07  lines of degrees chosen while the unit is radians: the sum of what they show (NG-172)
//   LT--  no page errors
// Run: node tests/ui/test-last230.js http://127.0.0.1:PORT/
'use strict';
const lib = require('./lib-review210.js'), C = lib.counter(), BASE = process.argv[2] || process.env.BASE || 'http://127.0.0.1:8877/', { sleep } = lib;
(async () => {
  const b = await lib.chromium.launch();
  const lines = (p) => p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((h) => h.result); });
  const calc = async (H, l) => { const out = []; for (const t of l) { const n = (await lines(H.page)).length; await H.page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = ''; }); await H.page.keyboard.insertText(t); await H.page.keyboard.press('Enter'); for (let i = 0; i < 80 && (await lines(H.page)).length === n; i++) await sleep(100); out.push((await lines(H.page))[n]); } return out; };
  try {
    let H = await lib.open(b, BASE, C, { lang: 'en', numfmt: 'dot' });
    const a = await calc(H, ['d = 5 km to m', 'v = 36 km/h to m/s', '2 s × v', 'w = v0 + a t where v0 = 3 m/s, a = 2 m/s², t = 4 s', '1 s × w', 'x = 5 km to m', 'q = 2x where x = 3']);
    C.check('LT01', 'a value given with "to" or "where" is the value of its name', a.join(' | ') === '5000 m | 10 m/s | 20 m | 11 m/s | 11 m | x = 5000 m | 6', a);
    const h = await calc(H, ['(-4) to hex', '(-255) to hex', '(-0.5) to hex', '(-0.0) to hex']); await H.ctx.close();
    H = await lib.open(b, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: { base: 16, auto_rates: false } } });
    const s = await calc(H, ['2-3', '0-255']); await H.ctx.close();
    C.check('LT02', 'the minus in base 16', h.join(' | ') === '−0x4 | −0xFF | −0x0.8 | 0x0' && s.join(' | ') === '−0x1 | −0xFF', [h, s]);
    H = await lib.open(b, BASE, C, { lang: 'en', numfmt: 'dot' }); const p = H.page;
    await calc(H, ['1/3+1/4']); await p.evaluate(() => window.qalcBack()); await sleep(500);
    const steps = () => p.evaluate(() => { const l = Array.from(document.querySelectorAll('.h-steps [data-step="steps"]')).filter((x) => x.offsetParent), e = l[l.length - 1]; if (e) e.click(); return !!e; }), open = () => p.evaluate(() => !!document.querySelector('#sheet.open'));
    const t1 = await steps(); await sleep(500); const o1 = await open(); await p.evaluate(() => window.qalcBack()); await sleep(500);
    const k = await p.evaluate(() => { const r = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '7').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await p.touchscreen.tap(k[0], k[1]); await sleep(60); await p.touchscreen.tap(k[0], k[1]); await sleep(1500); await p.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(600);
    const t2 = await steps(); await sleep(500); const o2 = await open();
    C.check('LT03', 'the steps open after two quick taps elsewhere', t1 && o1 && t2 && o2, [t1, o1, t2, o2]); await H.ctx.close();
    H = await lib.open(b, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: { angle: 'deg', memkeys: true, auto_rates: false } } });
    const q = H.page, unit = async (k) => { await q.evaluate(() => document.getElementById('chip-angle').click()); await sleep(400); await q.evaluate((u) => document.querySelector('#sheet [data-key="angle:' + u + '"]').click(), k); await sleep(600); };
    const press = async (text, key) => { await q.evaluate(([t, k]) => { const x = document.getElementById('expr'); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(document.querySelectorAll('#memrow button')).find((e) => e.textContent.trim() === k).click(); }, [text, key]); await sleep(1500); };
    const mem = () => q.evaluate(() => JSON.parse((localStorage.getItem('qalc.memory') || '""').replace(/^[^"]*/, '')));
    const deg = await calc(H, ['atan(2)', '∫(1/(1+x^2), 0, 2)', 'cauchydist(-6.27, -0.84, 3.57, 1)', 'sin(20)']); await press('atan(2)', 'M+'); const m1 = await mem(); await unit('rad'); const m2 = await mem();
    const r = await calc(H, ['ans × 1', '#1 × 2', '#2 × 2', '#3 × 2', '#4 × 2']); await unit('gra'); const g = await calc(H, ['#1 × 2', '#7 × 1']); const m3 = await mem(); await unit('deg'); const back = await calc(H, ['#1 × 2']), m4 = await mem();
    const v = (l) => l.map((t) => Number((/[≈=] ([−-]?\d[\d.]*)$/.exec(t) || ['', t])[1].replace('−', '-')).toFixed(6)).join(' '), rad = (Math.atan(2) * 180 / Math.PI).toFixed(6), two = (Math.atan(2) * 360 / Math.PI).toFixed(6);
    C.check('LT04', 'an answer kept in degrees is the same number in radians and in gradians (NG-172)', v(deg) === rad + ' 1.107149 0.185129 0.342020' && v(r) === '0.342020 ' + two + ' 2.214297 0.370258 0.684040' && v(g) === two + ' 2.214297' && v(back) === two, [deg, r, g, back]);
    C.check('LT05', 'the memory too, and back as it was', m1 === 'arctan(2)' && m2 === '(arctan(2) × 180 / π)' && m3 === '(arctan(2) × 9 / 10)' && m4 === m1, [m1, m2, m3, m4]);
    // (the lines of degrees used while the unit is radians: chosen for their sum, and one of them worked out again in its own unit)
    await calc(H, ['#1 × 2']); const nd = (await lines(q)).length; await unit('rad'); await q.evaluate(() => window.qalcBack()); await sleep(400);
    const it = (n) => 'Array.from(document.querySelectorAll(".h-item")).find((x) => x._h && x._h.n === ' + n + ')';
    await q.evaluate('(() => { const m = ' + it(1) + '.querySelector(".h-more"); m.scrollIntoView({ block: "center" }); m.click(); })()'); await sleep(800);
    await q.evaluate(() => { const o = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /^Select/.test(x.textContent.trim())); if (o) o.click(); }); await sleep(800);
    await q.evaluate('(() => { const m = ' + it(nd) + '; m.scrollIntoView({ block: "center" }); m.querySelector(".h-expr").click(); })()'); await sleep(2500);
    const sum = await q.evaluate(() => { const b = document.querySelector('.hselbar'); return b && !b.hidden ? b.textContent.replace(/[^\x20-\x7e]+/g, ' ').trim() : 'no bar'; });
    C.check('LT07', 'two lines of degrees chosen while the unit is radians: their sum is that of what they show, 190.3048…', /190.304.?8/.test(sum) && /95.152.?4/.test(sum), sum);
    for (let i = 0; i < 3; i++) { await q.evaluate(() => window.qalcBack()); await sleep(300); }
    await press('', 'MC'); await press('d = 5 km to m', 'M+'); const md = await mem(); await press('', 'MC'); await press('x^5+x=5', 'M+'); const mx = await mem(); const sol = await calc(H, ['x*e^(3-x)=x^3']), n = (await lines(q)).length, use = await calc(H, ['#' + n + ' × 3']); await H.ctx.close();
    C.check('LT06', 'the value of a definition with "to" and the solution of an equation go into the memory and into the next line (NG-167, NG-171)', md === '5000 m' && /^1\.29915279219022/.test(mx) && sol[0] === 'x ≈ 1.81159008298246 or x = 0' && /^\[5\.4347702489\d* {2}0\]$/.test(use[0]), [md, mx, sol, use]);
  } catch (e) { C.check('LT..', String((e && e.stack) || e).slice(0, 400), false); }
  C.check('LT--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
