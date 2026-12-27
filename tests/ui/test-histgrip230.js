// QCalc 2.3.0 (D-173, D-174, the owner of 12-24 17:58, 18:08, 18:11, 19:57 and 20:00): where to touch to scroll the history, also with a thick finger: an upright drum at its right edge.
//   HG01 no drum while everything fits; with more, one along the whole height at the right edge, in the padding (over no answer); its mark at the end
//   HG02 a finger 5, 20 and 40 px from the edge, and a thick one 60 px from it, turns it: the history goes the way of the finger, 1.6 times its way when it is slow, more when it is
//        fast; to its beginning and to its end; the drum takes its full color meanwhile and covers no answer, its ridges turn
//   HG03 a finger 80 px and more from the edge scrolls as before
//   HG04 a tap (with 6 px of a finger that rolls) on an answer under the 44 px puts it in; a long touch there opens the menu of the line
//   HG05 back more than a screen: the keys fold when the finger is lifted, not before
//   HG06 the number of a line: a button to see, 48 x 48 px to touch in a line of one row; a tap at its border puts #n in
//   HG07 the history has another color than the keys and the field (light, dark); its small text at 4.5:1 at least
//   HG08 while lines are chosen the drum ends above the bar with the sum; the line chosen is seen
//   HG09 let go in motion it runs on and comes to rest; a touch stops it and puts nothing in
//   HG10 on the screen Convert, on a small phone, it is as high as the history
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-histgrip230.js [url]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877);
const LINES = ['1980 × 3', '5940 + 10%', '6534 ÷ 4', '√(2) + 1', '12.5 × 8', '365 × 24', '1200 × 0.85', '3 km to mi', '48000 ÷ 12', '2^10', '150 × 6', '99 × 7', '7^2', '80 × 12', '15 × 15', '1000 ÷ 8'];
(async () => {
  const C = counter(), b = await chromium.launch();
  const start = async (o, lines) => {
    const H = await open(b, BASE, C, Object.assign({ lang: 'ja', w: 360, h: 780, store: { keymode: 'func' } }, o)), P = H.page, D = await H.ctx.newCDPSession(P);
    for (const e of lines) await H.calc(e);
    await sleep(300);
    const T = async (type, x, y, wide, at) => { await D.send('Input.dispatchTouchEvent', { type, ...(at ? { timestamp: at } : {}), touchPoints: type === 'touchEnd' ? [] : [{ x, y, radiusX: wide || 14, radiusY: wide || 16 }] }); await sleep(16); };
    const st = () => P.evaluate(() => { const h = document.getElementById('history'), g = document.querySelector('.grip'), r = g.getBoundingClientRect(), q = h.getBoundingClientRect(); return { top: h.scrollTop, max: h.scrollHeight - h.clientHeight, g: g.hidden ? null : { l: r.left, t: r.top, w: r.width, h: r.height }, box: { t: q.top, b: q.bottom, r: q.right }, held: g.classList.contains('held'), mark: g.children[1].getBoundingClientRect().bottom, turned: g.children[0].style.backgroundPositionY, v: document.getElementById('expr').value, sheet: !!document.querySelector('#sheet.open'), fold: !document.getElementById('grid').offsetParent }; });
    return { H, P, T, st, drag: async (x, y, to, n = 12, end = true) => { await T('touchStart', x, y); for (let i = 1; i <= n; i++) await T('touchMove', x, y + ((to - y) * i) / n); const m = await st(); if (end) { await T('touchEnd'); await sleep(500); } return m; } };
  };
  // HG01
  let q = await start({}, LINES.slice(0, 2)); let s = await q.st(); const none = s.g; await q.H.ctx.close();
  q = await start({}, LINES); s = await q.st();
  C.check('HG01', 'the drum only with more than fits, along the whole height, in the padding, its mark at the end', none === null && !!s.g && s.g.l >= s.box.r - 14.5 && Math.abs(s.g.h - (s.box.b - s.box.t)) < 1 && Math.abs(s.mark - s.box.b) < 1.5, { none, s });
  // HG02
  const went = [], end = () => q.P.evaluate(() => { const h = document.getElementById('history'); h.scrollTop = h.scrollHeight; });
  for (const [d, wide] of [[5, 0], [20, 0], [40, 0], [60, 36]]) {
    await end(); await sleep(200); s = await q.st(); const x = s.box.r - d; let y = s.box.t + 60;
    await q.T('touchStart', x, y, wide); await q.T('touchMove', x, y + 24, wide); await q.T('touchMove', x, y + 25, wide); y += 25; // (the browser keeps the first 15 px to itself: a tap may roll)
    const a = await q.st();
    for (let i = 1; i <= 20; i++) { await q.T('touchMove', x, y + i * 2, wide); await sleep(40); }
    const slow = await q.st(); y += 40;
    for (let i = 1; i <= 4; i++) await q.T('touchMove', x, y + i * 20, wide);
    const fast = await q.st(); await sleep(150); await q.T('touchEnd'); await sleep(400);
    went.push({ d, start: Math.round(a.max - a.top), slow: Math.round((a.top - slow.top) / 4) / 10, fast: Math.round((slow.top - fast.top) / 8) / 10, held: slow.held && slow.g.l >= slow.box.r - 14.5, turned: slow.turned !== a.turned, mark: slow.mark < a.mark, after: (await q.st()).held });
    if ((await q.st()).fold) { await q.P.evaluate(() => { const k = document.getElementById('kb-bar'); if (k && k.offsetParent) k.click(); }); await sleep(300); }
  }
  C.check('HG02', 'turned from 5, 20 and 40 px off the edge, and by a thick finger 60 px off', went.every((w) => w.start < 4 && w.slow >= 1.5 && w.slow <= 2 && w.fast >= 2.2 && w.held && w.turned && w.mark && !w.after), went);
  // HG03
  const other = [];
  for (const x of [80, 180]) {
    await end(); await sleep(200); s = await q.st();
    const y = s.box.t + 40, m = await q.drag(s.box.r - x, y, y + 60, 10, false); await q.T('touchEnd'); await sleep(700);
    other.push({ x, held: m.held, back: Math.round(s.max - m.top) });
    if ((await q.st()).fold) { await q.P.evaluate(() => { const k = document.getElementById('kb-bar'); if (k && k.offsetParent) k.click(); }); await sleep(300); }
  }
  C.check('HG03', 'beside it the history scrolls with the finger as before', other.every((w) => !w.held && w.back > 20 && w.back < 75), other);
  // HG04
  await q.P.evaluate(() => { const h = document.getElementById('history'); h.scrollTop = h.scrollHeight; Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === 'AC').click(); }); await sleep(300);
  const find = () => q.P.evaluate(() => { const g = document.querySelector('.grip').getBoundingClientRect(), it = Array.from(document.querySelectorAll('#history .h-item.h-one')).map((i) => i.querySelector('.h-res')).filter((r) => { const c = r.getBoundingClientRect(); return (c.top + c.bottom) / 2 > g.top && (c.top + c.bottom) / 2 < g.bottom - 4; }).pop(), c = it.getBoundingClientRect(); return { x: c.right - 8, y: (c.top + c.bottom) / 2, t: it.textContent.trim(), edge: innerWidth - c.right + 8 }; });
  const hit = await find(); await q.T('touchStart', hit.x, hit.y); await q.T('touchMove', hit.x + 2, hit.y + 6); await q.T('touchEnd'); await sleep(400); const put = (await q.st()).v, on = await find(); // (the lines have moved: the chips under the last one go with the first key)
  await q.T('touchStart', on.x, on.y); await sleep(800); await q.T('touchEnd'); await sleep(300); const menu = (await q.st()).sheet; await q.P.evaluate(() => window.qalcBack()); await sleep(300);
  C.check('HG04', 'a tap and a long touch on an answer beside the grip', hit.edge < 44 && put !== '' && hit.t.replace(/[=\s\u00a0]/g, '').startsWith(put.replace(/\s/g, '').slice(0, 2)) && menu, { hit, put, menu });
  // HG05
  await end(); await sleep(300); s = await q.st();
  await q.T('touchStart', s.box.r - 12, s.box.t + 20); for (let i = 1; i <= 16; i++) await q.T('touchMove', s.box.r - 12, s.box.t + 20 + i * 11);
  const during = await q.st(); await sleep(150); await q.T('touchEnd'); await sleep(700); const then = await q.st();
  C.check('HG05', 'the keys fold when the finger is lifted', !during.fold && during.max - during.top > 250 && then.fold && Math.abs(then.top - during.top) < 3, { during: [during.fold, during.top], then: [then.fold, then.top] });
  // HG09 (the keys folded: a place twice as high)
  const was = (await q.st()).v; await end(); await sleep(300); s = await q.st();
  // (where it stood when it was let go is noted in the page: asked for before the finger is lifted, a slow computer took more than the 80 ms after which it counts as held still)
  await q.P.evaluate(() => document.addEventListener('touchend', () => { window.__let = document.getElementById('history').scrollTop; }, { capture: true, passive: true }));
  // (and each touch says its own time, 16 ms apart: the speed of the finger is not the speed of the computer)
  const toss = async () => { const t = Date.now() / 1000, X = s.box.r - 20, Y = s.box.t + 100; await q.T('touchStart', X, Y, 0, t); for (let i = 1; i <= 5; i++) await q.T('touchMove', X, Y + i * 8, 0, t + i * 0.016); await q.T('touchEnd', 0, 0, 0, t + 0.096); return { top: await q.P.evaluate(() => window.__let) }; };
  const t0 = await toss(); await sleep(1700); const t1 = await q.st(); await end(); await sleep(300);
  await toss(); await sleep(60); const row = await q.P.evaluate(() => { const r = Array.from(document.querySelectorAll('#history .h-item.h-one .h-res')).map((x) => x.getBoundingClientRect()).filter((r) => r.top > 150)[1]; return [r.left + r.width / 2, r.top + r.height / 2]; });
  await q.T('touchStart', row[0], row[1]); const s1 = await q.st(); await q.T('touchEnd'); await sleep(500); const s2 = await q.st();
  C.check('HG09', 'let go in motion it runs on; a touch stops it and puts nothing in', t0.top - t1.top > 40 && !t1.held && Math.abs(s2.top - s1.top) < 2 && !s2.held && s2.v === was && !s2.sheet, { ran: t0.top - t1.top, stopped: [s1.top, s2.top], v: [was, s2.v] });
  // HG08
  await q.P.evaluate(() => { const h = document.getElementById('history'); h.scrollTop = h.scrollHeight; }); await sleep(300);
  const p8 = await q.P.evaluate(() => { const r = Array.from(document.querySelectorAll('#history .h-item.h-one .h-res')).pop().getBoundingClientRect(); return [r.left + 5, r.top + r.height / 2]; });
  await q.T('touchStart', p8[0], p8[1]); await sleep(800); await q.T('touchEnd'); await sleep(700);
  await q.P.evaluate(() => Array.from(document.querySelectorAll('#sheet button, #sheet [role="button"], #sheet .menu-item')).find((x) => /^選ぶ/.test(x.textContent.trim())).click()); await sleep(700);
  const s8 = await q.P.evaluate(() => { const bar = document.querySelector('.hselbar').getBoundingClientRect(), g = document.querySelector('.grip').getBoundingClientRect(), one = document.querySelector('.h-item.sel'); return { bar: bar.top, g: [g.top, g.bottom], one: one && getComputedStyle(one).backgroundColor, h: getComputedStyle(document.getElementById('history')).backgroundColor }; });
  C.check('HG08', 'choosing lines: the grip ends above the bar', s8.g[1] - s8.g[0] >= 64 && s8.g[1] <= s8.bar + 1 && s8.one && s8.one !== s8.h, s8);
  await q.H.ctx.close();
  // HG06, HG07
  const tone = [];
  for (const dark of [false, true]) {
    q = await start({ dark }, LINES.slice(0, 4));
    await q.P.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === 'AC').click()); await sleep(150); await q.P.evaluate(() => { document.getElementById('history').scrollTop = 0; }); await sleep(400);
    const no = await q.P.evaluate(() => { const n = document.querySelector('#history .h-item.h-one .h-no'), r = n.getBoundingClientRect(), t = getComputedStyle(n, '::before'), c = getComputedStyle(n); return { x: r.left, y: r.top, w: r.width, h: r.height, tw: r.width - 2 - parseFloat(t.left) - parseFloat(t.right), th: r.height - 2 - parseFloat(t.top) - parseFloat(t.bottom), line: c.borderTopWidth, t: n.textContent }; });
    await q.T('touchStart', no.x + no.w + 7, no.y - 8); await q.T('touchEnd'); await sleep(300);
    if (!dark) C.check('HG06', 'the number of a line is a button', no.w >= 36 && no.tw >= 46 && no.th >= 46 && no.line === '1px' && (await q.st()).v.trim() === no.t, { no, v: (await q.st()).v });
    tone.push(await q.P.evaluate(() => { // (as it is drawn: a canvas turns any color into figures)
      const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = (c) => { x.clearRect(0, 0, 1, 1); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return Array.from(x.getImageData(0, 0, 1, 1).data); }, lum = (c) => { const f = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }, ratio = (a, c) => { const [p, r] = [lum(a), lum(c)].sort((m, n) => n - m); return (p + 0.05) / (r + 0.05); }, of = (s, k) => rgb(getComputedStyle(document.querySelector(s))[k]);
      const h = of('#history', 'backgroundColor'); return { h, keys: of('body', 'backgroundColor'), entry: of('.entry', 'backgroundColor'), small: Math.round(ratio(of('.h-expr', 'color'), h) * 100) / 100, no: Math.round(ratio(of('.h-no', 'color'), of('.h-no', 'backgroundColor')) * 100) / 100 };
    }));
    await q.H.ctx.close();
  }
  C.check('HG07', 'a color of its own, readable', tone.every((t) => String(t.h) !== String(t.keys) && String(t.h) !== String(t.entry) && t.small >= 4.5 && t.no >= 4.5), tone);
  // (GP-1, 2.3.2: the pane of Conversion watches the size of the history too, and had taken the place of the drum, which was 24 px short on a small phone)
  { const V = await open(b, BASE, C, { w: 320, h: 640, lang: 'ja', store: { keymode: 'conv' } }), p = V.page, two = () => p.evaluate(() => { const g = document.querySelector('.grip').getBoundingClientRect(), h = document.getElementById('history').getBoundingClientRect(); return [g.top, g.height, h.top, h.height].map(Math.round); });
    await p.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 60000 }); await sleep(900); const at = await two();
    await p.setViewportSize({ width: 320, height: 680 }); await sleep(900); const then = await two();
    C.check('HG10', 'on the screen Convert it is as high as the history, also when that changes', at[1] > 96 && [at, then].every((x) => x[0] === x[2] && x[1] === x[3]) && then[3] > at[3], [at, then]); await V.ctx.close(); }
  C.check('HG--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
