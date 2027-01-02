// (2.6.0, fix/screens-hist-260) what the review of the screens found in the history, the CAD and AR tools and the graphs (handoff/next-260/SCREENS.md 12, 02, 08, 39).
//   S12 lines of units that do not match: the reason, and the sum and the average of each part, touched as the whole is; lines of one kind as before
//   S02 another CAD file chosen: nothing of the one before can be touched while it is read; it comes back when the new one cannot be read. AR: values of before are called so, and under another mode too
//   S08 x² from −10 to 10: no part of the line under the round buttons, the grips of the area whole and beside them, not under; a line that does not go there keeps the whole width; the numbers of z whole on a narrow screen
//   S39 Details: the form at the top of the sheet is not there again below (2²⁰⁰, 2²⁰⁰ m, $20,000); another form still is (3E8 m/s, 1/7000)
// Run: node tests/ui/test-screenshist260.js http://127.0.0.1:PORT/   (SHOTS=folder: with pictures)
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877), SHOTS = process.env.SHOTS || '';
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('S0');
(async () => {
  const b = await chromium.launch();
  const start = async (o = {}) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, tz: 'Asia/Tokyo' }, o)); await sleep(400); return H; };
  const pic = async (p, name) => { if (SHOTS) await p.screenshot({ path: SHOTS + '/' + name + '.png' }); };
  const openTool = async (p, id) => { await p.evaluate(async (id) => { window.qalcOpen('tools'); for (let i = 0; i < 40; i++) { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) { r.click(); return; } await new Promise((r) => setTimeout(r, 200)); } throw new Error('no tool ' + id); }, id); await sleep(1500); };
  try {
    // ---- 12
    const out = [];
    for (const [lines, want, put] of [
      [['27.8 m/s', '2^200', '111111'], [/do not match/, /^Sum= 27\.8 m\/s$/, /^Sum≈? ?=? ?1[.,\d\s\u202f]*.*10.*60.*Average/], '#1'],
      [['5 km', '3 kg', '300 m'], [/do not match/, /^Sum= 5\.3 kmAverage= 2\.65 km$/, /^Sum= 3 kg$/], '#1 + #3'],
      [['100 EUR', '5', '7'], [/do not match/, /^Sum= €100/, /^Sum= 12Average= 6$/], '#1'],
      [['3 h', '20 min'], [/^Sum=.*3 h/], '#1 + #2'], [['2', '5 N*m', '3 J'], [/do not match/, /^Sum= 2$/, /^Sum= 8 /], '#1']]) {
      const H = await start(), p = H.page;
      for (const x of lines) await H.calc(x);
      await p.locator('#history .h-item').first().locator('.h-more').tap(); await sleep(400); await p.evaluate(() => document.querySelector('#sheet.open [data-key="select"]').click()); await sleep(400);
      for (let k = 1; k < lines.length; k++) { await p.locator('#history .h-item').nth(k).tap(); await sleep(200); }
      await p.waitForFunction((n) => document.querySelectorAll('.hs-total').length >= n, want.length > 1 ? want.length - 1 : 1, { timeout: 15000 }).catch(() => { }); await sleep(800);
      const see = await p.evaluate(() => ({ why: (document.querySelector('.hs-info .form-hint') || { textContent: '' }).textContent, parts: Array.from(document.querySelectorAll('.hs-part')).map((x) => x.textContent), all: Array.from(document.querySelectorAll('.hs-info > .hs-row')).map((x) => x.textContent).join(''), over: document.querySelector('.hselbar').scrollWidth - document.querySelector('.hselbar').clientWidth }));
      await pic(p, 'sum-' + lines.length + '-' + lines[0].replace(/\W+/g, '')); await p.locator('.hs-total').first().tap(); await sleep(700); const v = await p.evaluate(() => document.getElementById('expr').value);
      const clean = (x) => x.replace(/[\s\u202f\u2009\u00a0]+/g, ' '); see.parts = see.parts.map(clean); see.all = clean(see.all);
      const got = want.length > 1 ? [see.why].concat(see.parts) : [see.all];
      out.push([lines, got.length === want.length && got.every((x, i) => want[i].test(x)) && v === put && see.over <= 1, got, v, see.over]); await H.ctx.close();
    }
    C.check('S12', 'units that do not match: each part by itself', out.every((x) => x[1]), out);
    // ---- 02
    {
      const H = await start({ h: 1400, settings: { pro_test: true } }), p = H.page;
      const see = () => p.evaluate(() => { const P = document.querySelector('.panel .cad-info').closest('.panel'), on = (x) => !!x && x.getClientRects().length > 0; return { info: P.querySelector('.cad-info').textContent, rows: Array.from(P.querySelectorAll('.cad-area button')).filter((x) => on(x) && /\d/.test(x.textContent)).length, area: on(P.querySelector('.cad-area')), msg: P.querySelector('.cad-msg').textContent }; });  // text-ok: what is seen
      await openTool(p, 'cad'); await p.evaluate(() => { document.querySelector('.cad-sample[data-s="step"]').click(); QCAD._.state.left = -1; });
      await p.waitForFunction(() => window.QCAD && QCAD._.state.doc, null, { timeout: 60000 }); await sleep(900);
      const a = await see(); await p.evaluate(() => { Array.from(document.querySelectorAll('.cad-sample[data-s="part"]')).pop().click(); QCAD._.state.left = -2; }); const b1 = await see();
      await p.waitForFunction(() => /part/.test(document.querySelector('.cad-info').textContent), null, { timeout: 30000 }); await sleep(600); const c = await see();
      await p.evaluate(() => { QCAD.progress('Reading… 1 of 9 MB'); }); const d = await see(); await p.evaluate(() => { QCAD.load('x.stl', new Uint8Array(200)); }); await sleep(1500); const e = await see();
      C.check('S02', 'the values of the file before are not there while the next one is read', a.rows > 3 && /step/.test(a.info) && !b1.rows && !b1.area && /Reading/.test(b1.info) && !/step/.test(b1.info) && c.rows > 2 && c.area && !d.rows && !d.area && e.area && e.rows === c.rows && e.info === c.info && !!e.msg, [a, b1, c, d, e]);
      await H.ctx.close();
    }
    {
      const H = await start({ h: 1400, lang: 'ja', locale: 'ja-JP' }), p = H.page; await openTool(p, 'ar');
      const title = () => p.evaluate(() => (document.querySelector('.ar-rtitle') || { textContent: '' }).textContent), mode = (m) => p.evaluate((m) => document.querySelector('.ar-mode[data-m="' + m + '"]').click(), m);
      await p.evaluate(async () => { await window.QalcAR.result({ mode: 'dist', len: 1.234, hor: 1.2, ver: 0.3 }); }); await sleep(300); const a = await title(); await mode('box'); const b1 = await title(); await mode('dist'); const c = await title();
      await p.evaluate(() => window.qalcBack()); await sleep(400); await openTool(p, 'ar'); const d = await title();
      C.check('S02', 'AR: a value of before is called so', a === 'AR で測った値：2 点の距離' && b1 === '前に AR で測った値：2 点の距離' && c === a && d === b1, [a, b1, c, d]); await H.ctx.close();
    }
    // ---- 08
    {
      const H = await start(), p = H.page;
      await p.evaluate(() => { window.__arcs = []; window.__texts = []; const C2 = CanvasRenderingContext2D.prototype, a = C2.arc, f = C2.fillText; C2.arc = function (x, y, r, ...o) { if (r === 9) window.__arcs.push([x, y]); return a.call(this, x, y, r, ...o); }; C2.fillText = function (t, x, y, ...o) { if (this.textAlign === 'right') window.__texts.push([t, x - this.measureText(t).width]); return f.call(this, t, x, y, ...o); }; });
      const graph = async (e, x) => { await p.evaluate(([e, x]) => { for (let i = 0; i < 4 && document.querySelector('.panel.open'); i++) window.qalcBack(); const f = document.getElementById('expr'); f.value = e; f.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [e, x]); await sleep(900); await p.evaluate(() => document.getElementById('plot-btn') ? document.getElementById('plot-btn').click() : Array.from(document.querySelectorAll('button')).find((x) => /plot|graph/i.test(x.id + x.className) && x.offsetParent).click()); await sleep(2500); };
      const view = () => p.evaluate(() => { const c = document.querySelector('.panel.open canvas'), g = document.querySelector('.panel.open .plot-ctl'), r = c.getBoundingClientRect(), q = g.getBoundingClientRect(); const d = c.getContext('2d'), k = c.width / r.width, x0 = Math.round((q.left - r.left) * k), h = Math.round((q.bottom - r.top) * k), im = d.getImageData(x0, 0, c.width - x0, h).data; let blue = 0; for (let i = 0; i < im.length; i += 4) if (im[i + 2] > 180 && im[i] < 90) blue++; return { blue, w: r.width, left: q.left - r.left, bottom: q.bottom - r.top, h: r.height }; });
      await graph('x^2'); const a = await view(); await pic(p, 'graph-x2');
      await p.evaluate(() => { window.__arcs.length = 0; Array.from(document.querySelectorAll('.panel.open .area-toggle')).find((x) => /^Area and/.test(x.textContent)).click(); }); await sleep(1500); // text-ok: the button of the area
      for (const [n, v] of [['from x =', '-10'], ['to x =', '10']]) { await p.evaluate(([n, v]) => { const x = document.querySelector('.panel.open input[aria-label="' + n + '"]'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, [n, v]); await sleep(1200); }
      await pic(p, 'graph-area'); const arcs = await p.evaluate(() => window.__arcs.slice(-2)); const whole = arcs.every(([x, y]) => x >= 10.5 && x <= a.w - 10.5 && y <= a.h - 10.5 && (x < a.left - 10 || y > a.bottom + 10));
      await graph('sin(x)/9-5*x^0'); await pic(p, 'graph-low'); await graph('1/(1+x^2)'); const c = await view();
      await p.evaluate(() => { Array.from(document.querySelectorAll('.panel.open .seg button')).find((x) => /^3D/.test(x.textContent)).click(); const e = Array.from(document.querySelectorAll('.panel.open textarea')).find((x) => x.offsetParent); e.value = 'sin(x)*cos(y)/2'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); window.__texts.length = 0; Array.from(document.querySelectorAll('.panel.open .btn.primary')).find((x) => x.offsetParent).click(); }); await sleep(3500); // text-ok: the switch 3D
      const z = await p.evaluate(() => window.__texts.filter((x) => /^[−-]/.test(x[0]))); await pic(p, 'graph-3d');
      C.check('S08', 'the line, the grips and the numbers of z are whole', !a.blue && arcs.length === 2 && whole && z.length > 0 && z.every((x) => x[1] >= 0), [a, arcs, whole, c, z.slice(0, 4)]); await H.ctx.close();
    }
    // ---- 39
    {
      const H = await start(), p = H.page, m = [];
      for (const [e, want] of [['2^200', ''], ['2^200 m', ''], ['20000 USD', 'sci'], ['3E8 m/s', 'sci,unit'], ['1/7000', 'exact,sci'], ['12345678.9', 'exact,mixed,sci']]) {
        await H.calc(e); await p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item .h-more')).pop().click()); await sleep(400); await p.evaluate(() => document.querySelector('#sheet.open [data-key="details"]').click());
        await p.waitForFunction(() => !Array.from(document.querySelectorAll('#sheet .dt-val')).some((x) => x.textContent === 'Calculating…'), null, { timeout: 30000 }); await sleep(300); // text-ok: not worked out yet
        const got = await p.evaluate(() => Array.from(new Set(Array.from(document.querySelectorAll('#sheet .dt-row')).map((r) => r.dataset.row))).join()); m.push([e, got === want, got]); await p.evaluate(() => window.qalcBack()); await sleep(250);
      }
      C.check('S39', 'the answer at the top is not there twice', m.every((x) => x[1]), m); await H.ctx.close();
    }
    {
      const H = await start(), p = H.page; let slow = 0; await p.route('**/__dev/send*', async (r) => { if (slow) await sleep(slow); await r.continue().catch(() => { }); });
      const type = (t) => p.evaluate((t) => { const e = document.getElementById('expr'); e.value = t; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t), whole = () => p.evaluate(() => (document.querySelector('.panel.open .wv-res') || { textContent: '' }).textContent);
      await type('5 km'); await p.waitForFunction(() => !document.getElementById('unitline').hidden, null, { timeout: 15000 }); await sleep(300); slow = 1100; await type('7 km'); const held = await p.evaluate(() => document.getElementById('unitline').inert); await p.evaluate(() => document.getElementById('wholebtn').click()); await sleep(500); const at = await whole(); await sleep(2600); const then = await whole(); slow = 0; await sleep(1200); const free = await p.evaluate(() => !document.getElementById('unitline').inert);
      C.check('S02', 'View in full waits for the answer of what is typed', held && !/5/.test(at) && /7 km/.test(then.replace(/\s/g, ' ')) && free, [held, at, then, free]); await H.ctx.close();
    }
  } catch (e) { C.check('S99', 'the test ran to its end', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('S98', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
