// QCalc 2.3.0 (fix/low-keys-230, NG-847 and NG-848, D-170): a very low screen (a split screen, a small phone), the keys below the field. What stays, in this order: a line of the
// field, the figures and =, a line of the history.
//   LK01  every key on the screen, 36 px high or more, on each page of keys, in Simple and Conversion, RPN, Bits, letters 100 % and 200 %
//   LK02  the field (Conversion: its box) in sight
//   LK03  the names to choose, all of the row in sight and tapped, over the tabs; the tabs are back after it
//   LK04  the row of x , ans is folded, and there with ⌨, every key on the screen then too
//   LK05  the screen high again: the keys as before
//   LK--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-lowkeys230.js [--shots <folder>]
const { chromium } = require('playwright');
const lib = require('./lib-review210.js');
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', at = process.argv.indexOf('--shots'), SHOTS = at > 0 ? process.argv[at + 1] : '';
const C = lib.counter('LK'), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SIZES = [[411, 430], [411, 470], [411, 520], [360, 430], [320, 500], [320, 480]];
(async () => {
  const browser = await chromium.launch(), bad = { LK01: [], LK02: [], LK03: [], LK04: [], LK05: [] }; let n = 0;
  const look = () => {
    const pane = document.getElementById('convpane'), conv = !!pane && !!pane.offsetParent, e = conv ? pane : document.querySelector('.entry'), a = e.getBoundingClientRect();
    const f = (conv ? [pane.querySelector('.cp-row.on input') || pane.querySelector('.cp-row input')] : [document.getElementById('mathview'), document.getElementById('expr')]).filter((x) => x && x.offsetParent && x.getBoundingClientRect().height > 2).map((x) => { const b = x.getBoundingClientRect(); return Math.round(Math.min(b.bottom, a.bottom, innerHeight) - Math.max(b.top, a.top, 0)); });
    const keys = Array.from(document.querySelectorAll('#keypad .key')).filter((k) => k.offsetParent && !k.classList.contains('sym-blank')).map((k) => k.getBoundingClientRect());
    return { sight: Math.max(0, ...f), out: Math.round(Math.max(...keys.map((k) => k.bottom)) - innerHeight), small: Math.round(Math.min(...Array.from(document.querySelectorAll('#grid .key')).map((k) => k.getBoundingClientRect().height))), row: !!document.getElementById('toolbar').offsetParent, all: Math.round(document.getElementById('keypad').offsetHeight) };
  };
  try {
    for (const big of [1, 2]) for (const [mode, set] of [['func', {}], ['func', { natural: true }], ['easy', {}], ['conv', {}], ['func', { rpn: true }], ['func', { programmer: true }]]) {
      const H = await lib.open(browser, BASE, C, { w: 411, h: 926, lang: 'ja', store: { keymode: mode, 'dev.fontscale': big, settings: Object.assign({ natural: false, auto_rates: false, numfmt: 'dot' }, set) } }), P = H.page;
      if (mode === 'conv') await P.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 60000 });
      const tabs = mode === 'func' ? await P.evaluate(() => Array.from(document.querySelectorAll('#pages .ptab')).filter((t) => t.offsetParent).map((t) => t.id)) : [''];
      const first = await P.evaluate(look);
      for (const [w, h] of SIZES) {
        await P.setViewportSize({ width: w, height: h }); await sleep(400);
        for (const tab of tabs) {
          if (tab) { await P.evaluate((t) => document.getElementById(t).click(), tab); await sleep(250); }
          const who = [mode, JSON.stringify(set), tab, w + 'x' + h, big * 100 + '%'].join(' '), r = await P.evaluate(look); n++;
          if (r.out > 0 || r.small < 36) bad.LK01.push([who, r]);
          if (r.sight < 20) bad.LK02.push([who, r]);
        }
        if (tabs[0]) await P.evaluate((t) => document.getElementById(t).click(), tabs[0]);
        if (SHOTS) await P.screenshot({ path: SHOTS + '/' + [mode, Object.keys(set)[0] || '', w, h, big].join('-') + '.png' });
      }
      if (mode === 'func') {
        await P.setViewportSize({ width: 411, height: 470 }); await sleep(400);
        const was = await P.evaluate(look); await P.evaluate(() => { const t = document.getElementById('tb-toggle'); const o = { bubbles: true, pointerId: 1, isPrimary: true, button: 0 }; t.dispatchEvent(new PointerEvent('pointerdown', o)); t.dispatchEvent(new PointerEvent('pointerup', o)); }); await sleep(500);
        const open = await P.evaluate(look); if (was.row || !open.row || open.out > 0) bad.LK04.push([JSON.stringify(set), big, was, open]);
        await P.evaluate(() => { const t = document.getElementById('tb-toggle'); const o = { bubbles: true, pointerId: 1, isPrimary: true, button: 0 }; t.dispatchEvent(new PointerEvent('pointerdown', o)); t.dispatchEvent(new PointerEvent('pointerup', o)); }); await sleep(400);
      }
      if (mode === 'func' && !set.rpn && !set.programmer) for (const h of [540, 500, 470, 430]) {
        await P.setViewportSize({ width: 320, height: h }); await sleep(300);
        await P.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = '12345+67890+sin'; x.setSelectionRange(15, 15); x.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(900);
        const s = await P.evaluate(() => { const s = document.getElementById('suggest'), a = s.getBoundingClientRect(), g = document.getElementById('grid').getBoundingClientRect(), b = s.querySelector('.sug'), r = b && b.getBoundingClientRect(), t = r && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { shown: !s.hidden, top: Math.round(a.top), bottom: Math.round(a.bottom), grid: Math.round(g.top), hit: !!t && b.contains(t), field: Math.round(document.querySelector('.entry').getBoundingClientRect().bottom) }; });
        const r = await P.evaluate(look);
        if (!s.shown || !s.hit || s.bottom > s.grid + 1 || r.sight < 20 || r.out > 0) bad.LK03.push([h, big, s, r]);
        if (SHOTS) await P.screenshot({ path: SHOTS + '/names-' + (set.natural ? 'n' : 'l') + h + '-' + big + '.png' });
        await P.evaluate(() => document.querySelector('#suggest .sug').click()); await sleep(500);
        const after = await P.evaluate(() => { const t = document.querySelector('#pages .ptab'), r = t.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return [document.getElementById('suggest').hidden, t.contains(e), document.getElementById('expr').value]; });
        if (!after[0] || !after[1] || !/sin/.test(after[2])) bad.LK03.push([h, big, 'after', after]);
      }
      await P.setViewportSize({ width: 411, height: 926 }); await sleep(500); const last = await P.evaluate(look);
      if (last.all !== first.all || last.small !== first.small || last.row !== first.row) bad.LK05.push([mode, set, big, first, last]);
      await H.ctx.close();
    }
  } catch (e) { C.check('LK..', String((e && e.stack) || e).slice(0, 500), false); }
  for (const [k, what] of [['LK01', 'every key on the screen, 36 px or more (' + n + ' screens)'], ['LK02', 'the field in sight'], ['LK03', 'the names to choose in sight, the tabs back'], ['LK04', 'the row of x , ans folded, and there with ⌨'], ['LK05', 'high again: the keys as before']]) C.check(k, what, !bad[k].length, [bad[k].length].concat(bad[k].slice(0, 3)));
  C.check('LK--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
