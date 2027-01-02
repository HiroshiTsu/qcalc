// (2.6.0, handoff/next-260/LEFT.md) L10, L11, L13 of the input.
//   LT10 ÷ held after 0xF 12 (0xF12 to the engine): all of it is the upper part
//   LT11 inside brackets on a low screen ("Next box" shown) a line of the history (48 px) is in sight, in the three ways of input
//   LT13 the textbook input: an answer tapped goes in at the caret, not at the end
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-left5-260.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), taps = require('./lib-taps240.js');
const BASE = ARGS.base(8765), C = counter('LT');
(async () => {
  const b = await chromium.launch();
  const start = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740, lang: 'ja' }, o)); await sleep(500); return [H, H.page, taps(H)]; };
  const val = (P) => P.evaluate(() => document.querySelector('#expr').value);
  {
    const [H, P, T] = await start({ settings: { natural: false } });
    await P.locator('#expr').fill('0xF 12'); await sleep(300);
    const [x, y] = await T.place('÷'), cdp = await P.context().newCDPSession(P);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(650); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(400);
    const v = await val(P); C.check('LT10', 'a number of base 16 with its groups over ÷', v.startsWith('(0xF 12)/('), v); await H.ctx.close();
  }
  const low = [];
  for (const [w, h] of [[320, 568], [360, 560], [411, 600]]) for (const settings of [{ natural: false }, { natural: true }, { natural: true, textbook: true }]) {
    const [H, P, T] = await start({ w, h, settings });
    await H.calc('2+3'); await H.calc('7*8'); await T.key('AC'); await T.key('√'); await T.keys('12345+345'.split(''));
    const high = () => P.evaluate(() => document.querySelector('#history').clientHeight);
    let n = 0; for (let i = 0; i < 20; i++) { await sleep(200); n = await high(); if (n >= 48 && i > 4) break; } // (the answer above the keys comes a little later)
    low.push([w, h, settings.textbook ? 'textbook' : settings.natural ? 'natural' : 'plain', n]); await H.ctx.close();
  }
  C.check('LT11', 'a line of the history inside brackets', low.every((x) => x[3] >= 48), low);
  {
    const [H, P, T] = await start({ settings: { natural: true, textbook: true } });
    await H.calc('50+5'); await sleep(500); await T.key('AC'); await T.keys(['1', '2', '+', '3']); await T.key('◀'); await T.key('7'); await sleep(300);
    const was = await val(P), q = await P.evaluate(() => { const l = Array.from(document.querySelectorAll('.h-item *')).filter((x) => x.offsetParent && /^\W*55$/.test((x.textContent || '').trim())).pop(), r = l.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); // text-ok: a number
    await P.touchscreen.tap(q[0], q[1]); await sleep(800); const now = await val(P);
    C.check('LT13', 'an answer goes in at the caret', was === '12+73' && /^12\+7.{0,2}55.{0,2}3$/.test(now), [was, now]); await H.ctx.close();
  }
  C.check('LT--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
