// QCalc 2.2.1 (fix/gl-lost-221; GR-24 of handoff/reviews/qcalc-impl2-all.md): the 3D graph after its WebGL context was lost (Android takes it away
// from an app in the background when the memory is short).
//   GL01 the surface is drawn, by WebGL 2
//   GL02 the context lost and the graph turned: the surface is still drawn (nothing but the box until the app was started again, until then:
//        the new context's buffer was taken for the old one's, already made)
//   GL03 lost once more: the same; no error of WebGL in the context in use, and one new context for each lost
//   GL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-gllost221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('GL');
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { settings: {} }), p = H.page;
  try {
    await p.evaluate(() => { // (every WebGL context the page makes)
      const o = HTMLCanvasElement.prototype.getContext; window.__gl = [];
      HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = o.call(this, t, ...a); if (/webgl/.test(t) && c && !window.__gl.includes(c)) window.__gl.push(c); return c; };
    });
    // the pixels with a clear color (the surface; the box, the axes and the numbers are grey)
    const look = () => p.evaluate(() => {
      const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.offsetParent && x.width > 200), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 60) n++;
      const g = window.__gl[window.__gl.length - 1];
      return { colored: n, badge: (document.querySelector('.tech-badge') || {}).textContent, contexts: window.__gl.length, lost: !!g && g.isContextLost(), err: g ? g.getError() : -1 };
    });
    const turn = async () => {
      const b = await p.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.offsetParent && x.width > 200); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      await p.mouse.move(...b); await p.mouse.down(); await p.mouse.move(b[0] + 30, b[1] + 10, { steps: 5 }); await p.mouse.up(); await sleep(2500);
    };
    const lose = async () => { await p.evaluate(() => window.__gl[window.__gl.length - 1].getExtension('WEBGL_lose_context').loseContext()); await sleep(800); };
    await H.graph('3D'); await H.draw('sin(x) cos(y)', ['-3', '3', '-3', '3'], 9000);
    const a = await look();
    C.check('GL01', 'drawn by WebGL 2', a.colored > 5000 && /^WebGL 2/.test(a.badge), a);
    const good = (b, n) => b.colored > a.colored / 2 && !b.lost && b.err === 0 && b.contexts === n && /^WebGL 2/.test(b.badge);
    await lose(); await turn(); const b = await look();
    C.check('GL02', 'the context lost, the graph turned: still drawn', good(b, a.contexts + 1), b);
    await lose(); await turn(); const c = await look();
    C.check('GL03', 'lost once more', good(c, a.contexts + 2), c);
  } catch (e) { C.check('GL..', String(e && e.stack || e).slice(0, 400), false); }
  C.check('GL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await H.ctx.close(); await browser.close();
  C.done();
})();
