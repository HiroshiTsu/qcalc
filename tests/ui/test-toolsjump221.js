// (2.2.1, IM-01, QCalc実装5) The groups of Tools in one row at the top of the list.
//   TJ01 every group with tools has its button, in the order of the list, 48 px high and with its name (en, de at 320 px)
//   TJ02 a tap on each: its heading just under the row, the button marked, the row still in sight; nothing wider than the screen
//   TJ03 a word searched: the row away with the lists; the word taken out: back
//   TJ04 the last tool of the last group opened with 3 taps from the calculator's menu and no more than 4 screens to scroll (8 before)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const lib = require('./lib-review210.js');
const { sleep } = lib;
const BASE = ARGS.base(8787);
(async () => {
  const C = lib.counter(), browser = await chromium.launch();
  for (const o of [{ lang: 'en', w: 360, h: 740 }, { lang: 'de', w: 320, h: 640, numfmt: 'comma' }]) {
    const H = await lib.open(browser, BASE, C, o), p = H.page, at = ' (' + o.lang + ' ' + o.w + ')';
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.evaluate(() => window.qalcOpen('tools')); await sleep(600);
    const a = await p.evaluate(() => { const B = Array.from(document.querySelectorAll('.tool-jump button')); return { names: B.map((b) => b.textContent), h: Math.min(...B.map((b) => b.getBoundingClientRect().height)), heads: Array.from(document.querySelectorAll('.tool-lists .section-title')).map((x) => x.textContent) }; });
    C.check('TJ01', 'a button for each group' + at, a.names.length === 9 && a.names.every((n, i) => n && n === a.heads.filter((x) => a.names.includes(x))[i]) && a.h >= 48, a);
    const bad = [];
    for (const n of a.names) {
      await p.evaluate((n) => Array.from(document.querySelectorAll('.tool-jump button')).find((b) => b.textContent === n).click(), n); await sleep(250);
      const r = await p.evaluate((n) => { const J = document.querySelector('.tool-jump'), B = J.closest('.panel-body'), h = Array.from(document.querySelectorAll('.tool-lists .section-title')).find((x) => x.textContent === n).getBoundingClientRect(), j = J.getBoundingClientRect(), on = J.querySelector('.on'); return { gap: Math.round(h.top - j.bottom), inSight: j.top >= B.getBoundingClientRect().top - 13, end: B.scrollTop + B.clientHeight >= B.scrollHeight - 2, on: on && on.textContent, wide: B.scrollWidth - B.clientWidth, start: B.scrollTop < 60 }; }, n);
      if (r.on !== n || r.gap < -2 || (r.gap > 30 && !r.end && !r.start) || !r.inSight || r.wide > 0) bad.push([n, r]);
    }
    C.check('TJ02', 'a tap on each group goes to it' + at, !bad.length, bad);
    const word = (w) => p.evaluate(async (w) => { const x = document.querySelector('.panel.open input.search'); x.value = w; x.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 200)); return [document.querySelector('.tool-jump').hidden, document.querySelector('.tool-lists').hidden]; }, w);
    const s1 = await word('loan'), s2 = await word('');
    C.check('TJ03', 'the row away while a word is searched' + at, s1.every(Boolean) && !s2.some(Boolean), [s1, s2]);
    const t = await p.evaluate(async () => { const B = document.querySelector('.panel.open .panel-body'), all = (B.scrollHeight - B.clientHeight) / B.clientHeight; document.querySelector('.tool-jump [data-group="it"]').click(); await new Promise((r) => setTimeout(r, 250)); return { before: Math.round(all * 10) / 10, after: Math.round((B.scrollHeight - B.clientHeight - B.scrollTop) / B.clientHeight * 10) / 10 }; });
    C.check('TJ04', 'screens to scroll to the last tool' + at, t.after < t.before / 2 + 0.5, t);
    await H.ctx.close();
  }
  C.check('TJ99', 'no errors of the page', !C.errors.length, C.errors);
  await browser.close();
  C.done();
})();
