// (2.3.0, NG-654, NG-655) The caret and the history while an expression is typed, on every size of screen.
//   CS01 the caret is in sight, whole: long and short expressions, the caret anywhere, the screen turned and made low and high, natural, one line and
//        textbook, wrapped at the edge, after 40 characters, never; moved with the keys and with Home, End and Shift+Home; words being composed
//   CS02 the box of a line of the history being edited: its caret, also right after = and after a turn
//   CS03 a phone 320 to 411 px wide and 560 px high or higher: at least a line of the history (48 px) while an expression is typed, its answer in sight
//   CS04 made high again, nothing of the low screen stays
//   CS-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-caretsight230.js [--say] [--only textbook]; ALL=1: every size, expression and key (25 minutes; without it the ones that failed before the fix)
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const E = require('./lib-entry222.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), SAY = process.argv.includes('--say');
const ALL = !!process.env.ALL, ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : '';
const C = counter('CS'), bad = { 1: [], 2: [], 3: [], 4: [] };
const LONG = '8(456+44)/(2)+cos(3×0π+1210)×123456789−sqrt(5)+3.1960sin(5)×(12+7)+987654321', TEXTS = [LONG, '(1/(1/(2+3)))/5+7', '123456789+987654321*sqrt(2)-sin(45)'].concat(ALL ? ['1/2+3', '12345678901234567890+2.5=4+12'] : []);
const SIZES = [[740, 360], [360, 640], [926, 411], [320, 568], [411, 926]].concat(ALL ? [[360, 560], [800, 1100], [320, 640]] : []);
let modes = 0, looked = 0, lines = 0, low = 0;
const put = (p, t, at) => p.evaluate(([t, at]) => { const e = document.getElementById('expr'); e.value = t; e.setSelectionRange(at, at); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [t, at]);
(async () => {
  const b = await chromium.launch();
  const look = async (p, k, what) => { const wrong = (z) => z.off || z.sight < 18 || z.caret; let z = await p.evaluate(E.look); looked++; if (wrong(z)) { await sleep(400); z = await p.evaluate(E.look); } if (wrong(z)) { // (once more: MathLive draws a moment later)
      bad[k].push([...what, z.how, z.sight, z.caret, z.win]); if (SAY) console.log('NG', JSON.stringify([...what, z.how, z.sight, z.caret, z.win])); } return z; };
  try {
    for (const [name, settings] of [['natural', { natural: true }], ['line', { natural: false }], ['line, 40', { natural: false, wrap: 'chars', wrap_chars: 40 }], ['line, never', { natural: false, wrap: 'none' }], ['natural, never', { natural: true, wrap: 'none' }], ['line, xlarge', { natural: false, text_size: 'xlarge' }], ['textbook', { natural: true, textbook: true }]].filter(([n]) => !ONLY || n === ONLY)) {
      modes++;
      const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings }), p = H.page, cdp = await H.ctx.newCDPSession(p);
      if (settings.textbook) await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 });
      await sleep(600); await H.calc('1/3+1/4');
      for (const [i, t] of TEXTS.entries()) {
        await p.setViewportSize({ width: 411, height: 926 }); await sleep(300);
        await put(p, t, t.length); await sleep(900);
        for (const [w, h] of SIZES) { await p.setViewportSize({ width: w, height: h }); await sleep(500); await look(p, 1, [name, i, 'turned to ' + w + 'x' + h]); }
        await p.setViewportSize({ width: 360, height: 640 }); await sleep(400);
        for (const k of ['Home', 'End', 'ArrowLeft', 'ArrowLeft', 'Shift+Home', 'End', 'ArrowUp', 'ArrowDown']) { await p.keyboard.press(k); await sleep(200); await look(p, 1, [name, i, k]); }
        if (!settings.textbook) for (const at of ALL ? [0, 3, Math.floor(t.length / 2), t.length - 2] : [Math.floor(t.length / 2)]) { await put(p, t, at); await sleep(300); for (const [w, h] of [[740, 360], [360, 640], [320, 568]]) { await p.setViewportSize({ width: w, height: h }); await sleep(450); await look(p, 1, [name, i, 'caret at ' + at + ', ' + w + 'x' + h]); } }
        await p.setViewportSize({ width: 360, height: 640 }); await p.keyboard.press('End'); await sleep(300);
        for (const x of ['１', '１２', '１２３']) { await cdp.send('Input.imeSetComposition', { text: x, selectionStart: x.length, selectionEnd: x.length }); await sleep(200); await look(p, 1, [name, i, 'composing ' + x]); }
        await cdp.send('Input.insertText', { text: '123' }); await sleep(400); await look(p, 1, [name, i, 'composed']);
      }
      // a line of the history edited
      await p.setViewportSize({ width: 411, height: 926 }); await sleep(300);
      for (const t of ['12+3', LONG, '2^3+4']) { await H.calc(t); }
      for (const n of ALL ? [0, 1, 2] : [1]) for (const [w, h] of [[360, 640], [320, 568], [740, 360], [411, 926]]) {
        await p.setViewportSize({ width: w, height: h }); await sleep(400);
        const ok = await p.evaluate((n) => { const l = [...document.querySelectorAll('#history .h-item:not(.h-kept)')].filter((x) => x.offsetParent), it = l[l.length - 1 - n]; if (!it) return false; it.scrollIntoView({ block: 'center' }); const e = it.querySelector('.h-expr'), r = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.x + 5, clientY: r.y + 5 }; e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); return true; }, n); await sleep(700);
        if (!ok) continue;
        lines++; const cell = await p.evaluate(() => { const c = document.querySelector('.h-cell'); if (c) c.focus(); return !!c; }); await sleep(500);
        if (cell) { await look(p, 2, [name, n, 'edited ' + w + 'x' + h]); await p.setViewportSize({ width: w === 360 ? 740 : 360, height: w === 360 ? 360 : 640 }); await sleep(600); await look(p, 2, [name, n, 'edited, turned from ' + w]); await p.keyboard.press('End'); await p.keyboard.type('+1'); await sleep(900); await look(p, 2, [name, n, 'typed in it']); await p.keyboard.press('Enter'); await sleep(1100); if (await p.evaluate(() => !!document.querySelector('.h-cell'))) await look(p, 2, [name, n, 'after =']); }
        await p.evaluate(() => { for (let i = 0; i < 3 && document.querySelector('.h-cell'); i++) window.qalcBack(); }); await sleep(300);
      }
      // the history while typing on a low screen
      for (const [w, h] of ALL ? [[320, 568], [360, 560], [320, 640], [411, 609]] : [[320, 568], [360, 560]]) for (const [i, t] of TEXTS.entries()) {
        await p.setViewportSize({ width: w, height: h }); await put(p, t, t.length); await sleep(1500);
        const m = await p.evaluate(() => { const e = document.querySelector('.entry').getBoundingClientRect(), v = document.getElementById('preview'), r = v.getBoundingClientRect(), k = document.getElementById('keypad').getBoundingClientRect(); return { hist: document.getElementById('history').clientHeight, said: v.textContent.trim().slice(0, 20), answer: Math.round(Math.min(r.bottom, e.bottom) - Math.max(r.top, e.top)), keys: Math.round(k.bottom - innerHeight), cls: document.querySelector('.entry').className }; }); low++;
        if (m.hist < 48 || (m.said && m.answer < 20) || m.keys > 1) { bad[3].push([name, w + 'x' + h, i, m]); if (SAY) console.log('NG low', JSON.stringify([name, w + 'x' + h, i, m])); }
        await look(p, 3, [name, 'low ' + w + 'x' + h, i]);
      }
      await p.setViewportSize({ width: 411, height: 926 }); await sleep(600); const cls = await p.evaluate(() => document.querySelector('.entry').className); if (/low-|capped/.test(cls)) bad[4].push([name, cls]);
      await H.ctx.close();
    }
  } catch (e) { C.check('CS..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('CS01', 'the caret in sight (' + looked + ' looks in all)', looked >= modes * 60 && !bad[1].length, bad[1]);
  C.check('CS02', lines + ' lines of the history edited', lines >= modes * 4 && !bad[2].length, bad[2]);
  C.check('CS03', low + ' expressions typed on low screens: a line of the history, the answer, the keys', low === modes * TEXTS.length * (ALL ? 4 : 2) && !bad[3].length, bad[3]);
  C.check('CS04', 'nothing of the low screen stays on a high one', !bad[4].length, bad[4]);
  C.check('CS--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
