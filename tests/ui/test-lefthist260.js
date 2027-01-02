// (2.6.0, fix/left-hist-260, D-277) what was known and left in the history and the graphs (handoff/next-260/LEFT.md L20 to L26; L21, L22, L23 and L24 were put right before: widehist240 WH11, WH13, WH12 and gone232).
//   L26 a line of a file of before 2.4, whose c was the user's own: when #1 above it is edited it is not worked out again with the speed of light, and says so; with the engine's c, and with units in another form, as before
//   L20 the x of a maximum, a zero and an intersection: as many digits as tell it from the points beside it (1000000.25)
// Run: node tests/ui/test-lefthist260.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('L2'), now = Date.now();
const row = (n, expr, result, more) => Object.assign({ n, expr, result, input: result, t: now - 36e5 + n, base: 10, angle: 'rad', msgs: [] }, more);
(async () => {
  const b = await chromium.launch();
  try {
    // ---- L26
    const out = [];
    for (const [lang, list, want] of [
      ['ja', [row(1, '2', '2'), row(2, '#1*c', '20'), row(3, '#2+1', '21')], [/^20$/, /cの元の値が分かりません（今計算すると599.584916km\/ms）/, /^21$/, /#2が計算し直せないため/]],
      ['en', [row(1, '2', '2'), row(2, '#1*c', '599584916 m/s'), row(3, '#1+1', '3')], [/^899\.377374km\/ms$/, /^$/, /^4$/, /^$/]],
      ['en', [row(1, '2', '2'), row(2, '#1 km + 300 m', '2300 m'), row(3, '#1*h', '120 min')], [/^3\.3km$/, /^$/, /^3h$/, /^$/]]]) {
      const H = await open(b, BASE, C, { w: 360, h: 780, lang, locale: lang === 'ja' ? 'ja-JP' : 'en-US', tz: 'Asia/Tokyo', store: { histno: list.length, history: list, hedittip: true } }), p = H.page; await sleep(500);
      await p.locator('#history .h-item').first().locator('.h-expr').tap(); await p.waitForFunction(() => !document.getElementById('hist-edit').hidden); await sleep(300);
      await p.evaluate(() => { const e = document.getElementById('expr'); e.value = '3'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(500);
      await p.evaluate(() => { document.querySelector('.hedit-put').click(); }); await p.waitForSelector('#sheet.open [data-key="all"]', { timeout: 20000 }); await p.evaluate(() => document.querySelector('#sheet.open [data-key="all"]').click()); await sleep(4000);
      const got = await p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).slice(1).flatMap((x) => [x._h.result, x._h.msgs.map((m) => m.text).join(' | ')])); // (as they are kept)
      const g = got.map((x) => String(x).replace(/[\s\u202f]/g, '')); out.push([list[1].expr, g.length === 4 && g.every((x, i) => want[i].test(x)), g]); await H.ctx.close();
    }
    C.check('L26', 'a line whose own c is not known is not worked out with another', out.every((x) => x[1]), out);
    // ---- L20
    {
      const H = await open(b, BASE, C, { w: 360, h: 780, lang: 'en', tz: 'Asia/Tokyo' }), p = H.page, got = []; await sleep(500);
      for (const [e, x0, x1] of [['5-(x-1000000.25)^2', '999998', '1000002'], ['1-(x-2.5)^2', '-10', '10']]) {
        await p.evaluate((e) => { for (let i = 0; i < 4 && document.querySelector('.panel.open'); i++) window.qalcBack(); const f = document.getElementById('expr'); f.value = e; f.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(900);
        await p.evaluate(() => Array.from(document.querySelectorAll('button')).find((x) => /plot|graph/i.test(x.id + x.className) && x.offsetParent).click()); await sleep(1500);
        await p.evaluate(([a, c]) => { for (const [n, v] of [['Graph: x from', a], ['Graph: x to', c]]) { const x = document.querySelector('.panel.open input[aria-label="' + n + '"]'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); } Array.from(document.querySelectorAll('.panel.open .btn.primary')).find((x) => x.offsetParent).click(); }, [x0, x1]); await sleep(2000);
        const box = (re) => p.evaluate((s) => { const x = Array.from(document.querySelectorAll('.panel.open .area-toggle')).find((x) => new RegExp(s).test(x.textContent)); if (x.getAttribute('aria-expanded') !== 'true') x.click(); }, re); // text-ok: the buttons of the graph
        await box('^Calculus'); await sleep(600); await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((x) => x.offsetParent && /^Zeros/.test(x.textContent)).click()); await sleep(4000); // text-ok: the button
        await box('^Area'); await sleep(1500); got.push(await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .area-chip, .panel.open .area-lbl')).filter((x) => x.offsetParent).map((x) => x.textContent).join(' | ')));
      }
      C.check('L20', 'the place of a maximum, a zero and a crossing far from 0', /max \(1000000\.25, 5\)/.test(got[0]) && (got[0].match(/999998\.0139/g) || []).length === 2 && /zero x = 1\.5 \| zero x = 3\.5 \| max \(5\/2, 1\) \| Crossing points: 1\.5, 3\.5/.test(got[1]), got); await H.ctx.close();
    }
    // ---- lines of a file (no unit known) beside an approximate one
    {
      const list = [row(1, '27.8 m/s', '27.8 m/s'), row(2, '2^200', '1.60693804425899E60', { approx: true, input: '2^200' }), row(3, '2 m/s', '2 m/s')], H = await open(b, BASE, C, { w: 360, h: 780, lang: 'en', tz: 'Asia/Tokyo', store: { histno: 3, history: list } }), p = H.page; await sleep(500);
      await p.locator('#history .h-item').first().locator('.h-more').tap(); await sleep(400); await p.evaluate(() => document.querySelector('#sheet.open [data-key="select"]').click()); await sleep(300); for (const k of [1, 2]) { await p.locator('#history .h-item').nth(k).tap(); await sleep(200); } await sleep(3000);
      const t = await p.evaluate(() => document.querySelector('.hs-info').textContent.replace(/[\s\u202f\u2009\u00a0]+/g, ' ')); C.check('L2A', 'lines of a file: their units are asked', /do not match/.test(t) && /Sum(=|≈) 29\.8 m\/s/.test(t), t); await H.ctx.close();
    }
  } catch (e) { C.check('L299', 'the test ran to its end', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('L298', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
