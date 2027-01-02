// (2.6.0, D-272, T-4) The lines of the calculation notes whose expression does not fit beside the result.
//   NL01 no expression is cut: it fits its box, or is written out in full under or in the place of it
//   NL02 a line that fits is one row with its result beside it, as before; one a little too long too when its result is short
//   NL03 a long one has its result under it, and the whole width
//   NL04 typed longer and shorter: the row follows; the text, #n and the copy stay what was typed
//   NL05 the phone turned: the rows are measured again
//   NL06 a tap on the text written out puts the caret in its box
// Usage: node tests/ui/test-noteline260.js http://127.0.0.1:8787/
'use strict';
const { chromium } = require('playwright');
const BASE = process.argv[2] || process.env.BASE || 'http://127.0.0.1:8787/', sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const check = (id, what, ok, more) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok || more === undefined ? '' : '  ' + JSON.stringify(more))); };
const LINES = ['a = 85000', 'rent = 85000 + 1250', '(1200 + 3400 + 560) × 1.08 + 250 + 12', '(1250 × 3 + 980 × 2 + 4500 × 1.5 + 12000 / 4 + 360 × 12) × 1.1 − 2500 + 3980 × 0.7 + 1111', '#3 / 6', '1/0 + (1200 + 3400 + 560) × 1.08 + 777'];
(async () => {
  const browser = await chromium.launch(), errors = [];
  const open = async (w, h, scale, lang) => {
    const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }), p = await c.newPage();
    p.on('pageerror', (e) => errors.push(e.message));
    await p.addInitScript(([lines, scale, lang]) => { if (localStorage.getItem('qalc.lang') === null) for (const [k, v] of Object.entries({ 'dev.fontscale': scale, lang, moved112: true, news: '9.99', defaults115: true, settings: { natural: false, auto_rates: false, numfmt: 'dot' }, notes: { cur: 1, memos: [{ id: 1, title: 'T', lines }] } })) localStorage.setItem('qalc.' + k, JSON.stringify(v)); }, [LINES, scale, lang]);
    await p.goto(BASE + '?pro=all'); await p.waitForFunction(() => window.__qalcReady || document.querySelector('#expr'), null, { timeout: 60000 }); await sleep(1500);
    await p.locator('#btn-menu').tap(); await p.locator('button', { hasText: lang === 'ja' ? /^.{0,3}道具$/ : /^.{0,3}(Tools|Werkzeuge)$/ }).first().tap(); await sleep(500);
    await p.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open button')).find((x) => x.offsetHeight && /📝/.test(x.textContent)); b.click(); });
    await p.waitForFunction((n) => { const r = Array.from(document.querySelectorAll('.note-line')); return r.length >= n && r.slice(0, n).every((x) => x.querySelector('.note-res').textContent); }, LINES.length, { timeout: 60000 });
    await sleep(300);
    return p;
  };
  const look = (p) => p.evaluate(() => Array.from(document.querySelectorAll('.note-line')).map((r) => {
    const i = r.querySelector('input'), a = r.querySelector('.note-all') || document.createElement('i'), s = r.querySelector('.note-res'), I = i.getBoundingClientRect(), R = s.getBoundingClientRect(), A = a.getBoundingClientRect(), c = document.createElement('canvas').getContext('2d'), cs = getComputedStyle(i);
    c.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    return { t: i.value, fits: c.measureText(i.value).width <= I.width - 22 + 0.5, full: A.height > 0 && a.textContent === i.value && a.scrollWidth <= a.clientWidth + 1 && A.bottom <= r.getBoundingClientRect().bottom + 1, two: R.top >= I.bottom - 1, out: R.right > innerWidth || I.right > innerWidth, resCut: s.scrollWidth > s.clientWidth + 1 };
  }));
  try {
    const cut = [];
    let first = null;
    for (const [w, h, scale, lang] of [[360, 780, 1, 'en'], [360, 780, 2, 'en'], [320, 640, 1, 'de'], [780, 360, 1, 'ja']]) {
      const p = await open(w, h, scale, lang), L = await look(p); if (!first) first = L;
      for (const x of L) if (!(x.fits || x.full) || x.out || x.resCut) cut.push([w, scale, lang, x]);
      await p.context().close();
    }
    check('NL01', 'every expression is seen whole, and nothing is out of the screen', !cut.length, cut);
    check('NL02', 'the short ones have their result beside them', [0, 1, 4].every((i) => !first[i].two && first[i].fits), first);
    check('NL03', 'the long ones have it under them', [2, 3, 5].every((i) => first[i].two), first);
    const p = await open(360, 780, 1, 'en'), row = p.locator('.note-line').nth(0), inp = row.locator('input');
    await inp.fill('a = 85000 + 1250 + 1250 + 1250 + 1250 + 1250 + 1250 + 1250'); await sleep(1500);
    const long = (await look(p))[0]; await inp.fill('a = 85000'); await sleep(1500); const short = (await look(p))[0];
    const kept = await p.evaluate(() => JSON.parse(localStorage.getItem('qalc.notes').replace(/^[^{]*/, '')).t.memos[0].lines);
    check('NL04', 'typed longer, then shorter', long.two && long.full && !short.two && short.fits && JSON.stringify(kept.slice(0, LINES.length)) === JSON.stringify(LINES), { long, short, kept });
    await p.evaluate(() => document.activeElement.blur()); await p.setViewportSize({ width: 780, height: 360 }); await sleep(600); const wide = await look(p);
    await p.setViewportSize({ width: 360, height: 780 }); await sleep(600); const back = await look(p);
    check('NL05', 'turned and back', !wide[2].two && back[2].two && [...wide, ...back].every((x) => x.fits || x.full), { wide, back });
    const b = await p.locator('.note-line').nth(3).locator('.note-in').boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height - 12); await sleep(500);
    check('NL06', 'a tap on the last line of the text', await p.evaluate(() => document.activeElement === document.querySelectorAll('.note-line input')[3]));
    check('NL--', 'no page errors', !errors.length, errors);
  } catch (e) { fail++; console.log('FAIL NL99  ' + e.message.slice(0, 400)); }
  await browser.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
