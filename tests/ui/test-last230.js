// QCalc 2.3.0 (fix/last-tests-230): the last faults that the tests of the whole found, with the app's own engine (tests/server/dev_server.py).
//   LT01  v = 36 km/h to m/s gives v 10 m/s, and v × 2 s is 20 m; d = 5 km to m is 5000 m, not false; v = v0 + a t where … (NG-167)
//   LT02  −4 in base 16 is −0x4: typed with "to hex", and with the setting (NG-168)
//   LT03  two quick taps somewhere, and later a click without a finger (a keyboard, TalkBack) on the steps of another line: they open (NG-169)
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
  } catch (e) { C.check('LT..', String((e && e.stack) || e).slice(0, 400), false); }
  C.check('LT--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
