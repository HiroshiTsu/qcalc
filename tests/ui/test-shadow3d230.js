// QCalc 2.3.0 (fix/shadow-230, NG-153 and NG-154, from the owner's phone 2026-12-24 12:19): the 3D graph turned upside down, and the solid between a surface and z = 0.
//   SD01  sin(x) cos(y) turned upside down: a shadow on the face that is the lower one on the screen (the top of the box), as large as upright
//   SD02  see-through: the shadow as strong as the surface is not see-through (20 % < 60 % < whole), upright and upside down
//   SD03  the box seen from below, not turned over: no shadow on its ceiling
//   SD04  while it is turned, the shadow is the one kept (not worked out for each frame)
//   SD05  "Volume and surface": a shadow of the solid on the lower face, upside down too
//   SD06  no white dots where the surface goes through z = 0 (NG-154): white pixels with the solid on both sides of them
//   SD--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-shadow3d230.js [--shots <folder>]
const { chromium } = require('playwright');
const lib = require('./lib-review210.js');
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', at = process.argv.indexOf('--shots'), SHOTS = at > 0 ? process.argv[at + 1] : '';
const C = lib.counter('SD'), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  try {
    const open = async (see, vol) => {
      const H = await lib.open(browser, BASE, C, { w: 411, h: 926, lang: 'en', numfmt: 'dot', store: { 'plot3d.see': { on: see > 0, a: see || 0.35, box: true, off: {} }, 'plot3d.exprs': 'sin(x) cos(y)' } }), P = H.page;
      await P.evaluate(() => document.querySelector('#drawer button[data-menu="plot"]').click()); await sleep(1500);
      await P.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.seg button')[1].click());
      await P.waitForFunction(() => Array.from(document.querySelectorAll('.panel.open canvas')).some((c) => c.dataset.surf && JSON.parse(c.dataset.surf).shown > 0), null, { timeout: 60000 }); await sleep(2500);
      if (vol) { await P.evaluate(() => Array.from(document.querySelectorAll('.panel.open .vol-toggle')).find((x) => x.offsetParent).click()); await sleep(4000); }
      const box = await P.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.surf); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
      const read = () => P.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.surf); return { floor: JSON.parse(c.dataset.surf).floor, vol: c.dataset.vol ? JSON.parse(c.dataset.vol) : null }; });
      // turned about the level line by a finger that goes down (share of the height); mid: what is drawn on the way
      const turn = async (share, mid) => { const x = box[0] + box[2] * 0.4, y0 = box[1] + box[3] * (share > 0 ? 0.15 : 0.85); await P.mouse.move(x, y0); await P.mouse.down(); let m = null; for (let i = 1; i <= 12; i++) { await P.mouse.move(x, y0 + box[3] * share * i / 12); await sleep(40); if (mid && i === mid) m = await read(); } await sleep(200); await P.mouse.up(); await sleep(1100); return m; };
      const shot = async (n) => { if (SHOTS) await P.screenshot({ path: SHOTS + '/' + n + '.png', clip: { x: box[0], y: box[1], width: box[2], height: box[3] } }); };
      const dots = () => P.evaluate(() => {
        const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.surf), w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data;
        const white = (x, y) => { const k = 4 * (y * w + x); return d[k] > 225 && d[k + 1] > 215 && d[k + 2] > 215; }, red = (x, y) => { const k = 4 * (y * w + x); return d[k] - d[k + 1] > 45; };
        let n = 0; for (let y = 4; y < h - 4; y++) for (let x = 4; x < w - 4; x++) if (white(x, y) && red(x, y - 3) && red(x, y + 3)) n++; return n; });
      return Object.assign(H, { turn, read, shot, dots });
    };
    const top = {};
    for (const see of [0, 0.6, 0.2]) {
      const H = await open(see), a = await H.read(); await H.shot('see' + see + '-upright');
      const m = see ? null : await H.turn(0.12, 8); if (!see) { C.check('SD04', 'the shadow kept while it is turned', !!(m && m.floor && m.floor.kept), m && m.floor); await H.turn(-0.12); }
      await H.turn(0.7); const b = await H.read(); await H.shot('see' + see + '-upside-down');
      top[see] = [a.floor && a.floor.top, b.floor && b.floor.top];
      if (!see) C.check('SD01', 'upside down: a shadow on the lower face', !!(b.floor && b.floor.up === 1 && b.floor.px > a.floor.px * 0.7 && b.floor.fade > 0.9), [a.floor, b.floor]);
      if (!see) { await H.turn(-0.7); await H.turn(-0.25); const l = await H.read(); await H.shot('from-below'); C.check('SD03', 'seen from below, not turned over: none on the ceiling', !l.floor || !l.floor.px || l.floor.alpha < 0.05, l.floor); }
      await H.ctx.close();
    }
    C.check('SD02', 'as strong as it is not see-through', [0, 1].every((i) => Math.abs(top[0.2][i] / top[0][i] - 0.2) < 0.04 && Math.abs(top[0.6][i] / top[0][i] - 0.6) < 0.04), top);
    const V = await open(0.2, true), v0 = await V.read(), n0 = await V.dots(); await V.shot('solid-upright');
    await V.turn(0.7); const v1 = await V.read(), n1 = await V.dots(); await V.shot('solid-upside-down');
    C.check('SD05', 'the solid has its shadow upside down', v0.vol.shadowFade > 0.9 && v1.vol.shadowFade > 0.9 && v1.vol.shadow > 0, [v0.vol, v1.vol]);
    C.check('SD06', 'no white dots along z = 0', n0 < 60 && n1 < 60, [n0, n1]);
    await V.ctx.close();
  } catch (e) { C.check('SD..', String((e && e.stack) || e).slice(0, 500), false); }
  C.check('SD--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
