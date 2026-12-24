// QCalc 2.2.1 (fix/field-221, NG-150; the owner's phone, 2026-12-24 09:58): the screen made low and high again, as the phone's keyboard does.
// Until then the place of the expression, cut once for a low screen (fitEntry, CA06), was never let go: a strip of 13 px with no field in it.
//   LS01 the screen low (each height of LOW) and back: the field, the history and the keys are where they were before, to the pixel
//   LS02 at every height the field (or the notation that stands for it) is in sight: a line of it at least, inside its area and the screen
//   LS03 a height reached from above and from below looks the same (what is shown depends on the screen, not on the way there)
//   LS04 a low screen again and again (the keyboard opened 6 times): the place of the expression as high the last time as the first
//   LS-- no page errors
// Every one with: normal and extra large letters (with the top row of keys open, as on that phone), the line empty, typed, in the notation, after = and
// with a note under it; the natural display, one line, and the textbook input.
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-lowscreen221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('LS');
const FULL = 926, LOW = [609, 520, 470, 430];
const INPUTS = { natural: { natural: true }, line: { natural: false }, textbook: { natural: true, textbook: true } };
const LETTERS = { normal: {}, large: { text_size: 'xlarge' } };
const TEXTS = [['empty', ''], ['typed', '85'], ['notation', '(85)/(56)+sqrt(2)'], ['after =', '85+1', '='], ['note', '5+']];
(async () => {
  const browser = await chromium.launch();
  const bad = { back: [], sight: [], way: [], again: [] };
  let n = 0;
  try {
    for (const [input, si] of Object.entries(INPUTS)) for (const [letters, sl] of Object.entries(LETTERS)) {
      const H = await open(browser, BASE, C, { w: 411, h: FULL, lang: 'ja', settings: Object.assign({}, si, sl), store: { tbopen: true } });
      const page = H.page;
      const at = () => page.evaluate(() => {
        const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.height)]; };
        const e = document.querySelector('.entry'), ex = document.getElementById('expr'), mv = document.getElementById('mathview'), ml = document.getElementById('mlfield');
        const f = [ml, ex, mv].filter((x) => x && x.offsetParent && x.getBoundingClientRect().height > 2).map((x) => { const b = x.getBoundingClientRect(), a = e.getBoundingClientRect(); return Math.min(b.bottom, a.bottom, innerHeight) - Math.max(b.top, a.top, 0); });
        return { entry: r(e), hist: r(document.getElementById('history')), keys: r(document.getElementById('keypad')), sight: Math.round(Math.max(0, ...f)), cls: e.className };
      });
      // (still: read again until three readings are the same; the answer under the line comes when it is worked out)
      const still = async () => { let a = '', k = 0, m = null; for (let i = 0; i < 40 && k < 3; i++) { m = await at(); const t = JSON.stringify(m); k = t === a ? k + 1 : 0; a = t; await sleep(250); } return m; };
      const size = async (h) => { await page.setViewportSize({ width: 411, height: h }); await sleep(220); };
      const same = (a, b) => ['entry', 'hist', 'keys'].every((k) => Math.abs(a[k][0] - b[k][0]) <= 1 && Math.abs(a[k][1] - b[k][1]) <= 1);
      for (const [text, v, key] of TEXTS) {
        await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
        await sleep(700);
        if (key) { await page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === k).click(), key); await sleep(1500); } // text-ok: a key
        const who = input + ' / ' + letters + ' / ' + text, was = await still(), down = {};
        n++;
        for (const h of LOW) {
          await size(h); down[h] = await at();
          if (down[h].sight < 20) bad.sight.push([who, h, down[h]]);
        }
        for (const h of LOW.slice().reverse()) { await size(h); const up = await at(); if (!same(up, down[h])) bad.way.push([who, h, down[h], up]); }
        await size(FULL); const back = await still();
        if (!same(back, was)) bad.back.push([who, was, back]);
        if (text === 'typed') {
          const first = down[470];
          for (let i = 0; i < 6; i++) { await size(470); await size(FULL); }
          await size(470); const last = await at(); if (!same(last, first)) bad.again.push([who, first, last]);
          await size(FULL);
        }
      }
      await H.ctx.close();
    }
    C.check('LS01', 'low and back: everything where it was (' + n + ' states)', n === 30 && !bad.back.length, bad.back.slice(0, 4).concat([bad.back.length]));
    C.check('LS02', 'the expression in sight at every height (' + n * LOW.length + ')', n === 30 && !bad.sight.length, bad.sight.slice(0, 4).concat([bad.sight.length]));
    C.check('LS03', 'a height looks the same from above and from below', n === 30 && !bad.way.length, bad.way.slice(0, 4).concat([bad.way.length]));
    C.check('LS04', 'the keyboard opened again and again: as high the last time as the first', n === 30 && !bad.again.length, bad.again.slice(0, 4));
  } catch (e) { C.check('LS..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('LS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
