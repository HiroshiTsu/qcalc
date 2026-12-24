// QCalc 2.3.0 (stage/2.3.0-d): test-lowscreen221 (NG-150) on the screens of 2.3.0: Simple, Functions, Convert, and "Paste" offered under the line.
//   LN01 the screen low (each height of LOW) and back: the field, the history and the keys are where they were before, to the pixel
//   LN02 at every height the field is in sight (in Convert the box that the keys type into): a line of it at least, inside its area and the screen
//   LN03 a height reached from above and from below looks the same
//   LN04 a low screen again and again: the place of the field as high the last time as the first
//   LN05 "Paste", where it was offered at the full height, is offered again after the low screens
//   LN-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-lowscreen230.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { keyMode } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('LN');
const FULL = 926, LOW = [609, 520, 470, 430];
const SCREENS = ['easy', 'func', 'conv', 'paste easy', 'paste func'];
const LETTERS = { normal: {}, large: { text_size: 'xlarge' } };
const TEXTS = [['empty', ''], ['typed', '85'], ['notation', '(85)/(56)+sqrt(2)'], ['after =', '85+1', '='], ['note', '5+']];
const CLIP = '(3+4)×12.5 and a text of some length, so that the button is as wide as it gets';
(async () => {
  const browser = await chromium.launch();
  const bad = { back: [], sight: [], way: [], again: [], clip: [] };
  let n = 0;
  try {
    for (const screen of SCREENS) for (const [letters, sl] of Object.entries(LETTERS)) {
      const H = await open(browser, BASE, C, { w: 411, h: FULL, lang: 'ja', settings: Object.assign({ natural: true }, sl), store: { tbopen: true, keymode: /easy/.test(screen) ? 'easy' : 'func' } });
      const page = H.page, conv = screen === 'conv', paste = /^paste/.test(screen);
      if (conv) { await keyMode(page, 'conv'); await page.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 60000 }); await sleep(900); }
      const at = () => page.evaluate(() => {
        const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.height)]; };
        const pane = document.getElementById('convpane'), inConv = !!pane && !!pane.offsetParent;
        const e = inConv ? pane : document.querySelector('.entry'), ex = inConv ? pane.querySelector('.cp-row .on input, .cp-row.on input') || pane.querySelector('.cp-row input') : document.getElementById('expr'), mv = document.getElementById('mathview'), ml = document.getElementById('mlfield');
        const f = [ml, ex, mv].filter((x) => x && x.offsetParent && x.getBoundingClientRect().height > 2).map((x) => { const b = x.getBoundingClientRect(), a = e.getBoundingClientRect(); return Math.min(b.bottom, a.bottom, innerHeight) - Math.max(b.top, a.top, 0); });
        return { entry: r(e), hist: r(document.getElementById('history')), keys: r(document.getElementById('keypad')), sight: Math.round(Math.max(0, ...f)), cls: e.className, clip: !!document.querySelector('#clipbtn:not([hidden])') };
      });
      // (still: read again until three readings are the same; the answer under the line comes when it is worked out)
      const still = async () => { let a = '', k = 0, m = null; for (let i = 0; i < 40 && k < 3; i++) { m = await at(); const t = JSON.stringify(m); k = t === a ? k + 1 : 0; a = t; await sleep(250); } return m; };
      const size = async (h) => { await page.setViewportSize({ width: 411, height: h }); await sleep(220); };
      const same = (a, b) => ['entry', 'hist', 'keys'].every((k) => Math.abs(a[k][0] - b[k][0]) <= 1 && Math.abs(a[k][1] - b[k][1]) <= 1);
      for (const [text, v, key] of paste ? [['offered', '']] : TEXTS) {
        await page.evaluate((v) => { const p = document.getElementById('convpane'), x = p && p.offsetParent ? p.querySelector('.cp-row input') : document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
        await sleep(700);
        if (paste) { await page.evaluate((t) => { window.__clip = { stamp: Date.now(), text: t }; window.qalcClip(); }, CLIP); await sleep(500); }
        if (key) { await page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === k).click(), key); await sleep(1500); } // text-ok: a key
        const who = screen + ' / ' + letters + ' / ' + text, was = await still(), down = {};
        n++;
        for (const h of LOW) {
          await size(h); down[h] = await at();
          if (down[h].sight < 20) bad.sight.push([who, h, down[h]]);
        }
        for (const h of LOW.slice().reverse()) { await size(h); const up = await at(); if (!same(up, down[h])) bad.way.push([who, h, down[h], up]); }
        await size(FULL); const back = await still();
        if (!same(back, was)) bad.back.push([who, was, back]);
        if (paste && !(was.clip && back.clip)) bad.clip.push([who, was.clip, back.clip]);
        if (text === 'typed' || paste) {
          const first = down[470];
          for (let i = 0; i < 6; i++) { await size(470); await size(FULL); }
          await size(470); const last = await at(); if (!same(last, first)) bad.again.push([who, first, last]);
          await size(FULL);
        }
      }
      await H.ctx.close();
    }
    C.check('LN01', 'low and back: everything where it was (' + n + ' states)', n === 34 && !bad.back.length, bad.back.slice(0, 4).concat([bad.back.length]));
    C.check('LN02', 'the expression in sight at every height (' + n * LOW.length + ')', n === 34 && !bad.sight.length, bad.sight.slice(0, 4).concat([bad.sight.length]));
    C.check('LN03', 'a height looks the same from above and from below', n === 34 && !bad.way.length, bad.way.slice(0, 4).concat([bad.way.length]));
    C.check('LN04', 'the keyboard opened again and again: as high the last time as the first', n === 34 && !bad.again.length, bad.again.slice(0, 4));
    C.check('LN05', '"Paste" offered before and after', n === 34 && !bad.clip.length, bad.clip.slice(0, 4));
  } catch (e) { C.check('LN..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('LN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
