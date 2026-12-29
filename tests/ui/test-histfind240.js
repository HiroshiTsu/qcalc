// (2.4.0, H-1, H-3) The search of the history finds a line as it is shown (1980 × 1.1, √2, sin30, #3), and an = pressed while it is open does not bring back the lines it left out. Until
// then those words found nothing, and = drew every line again under the words still in the box (2.3.0 too).
// Run: node tests/ui/test-histfind240.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const BASE = ARGS.base(8787), C = counter('HS');
(async () => {
  const b = await chromium.launch(), q = await startLines(b, BASE, C), p = q.p;
  for (const l of ['1980*1.1', 'sqrt(2)', 'sin(30°)', 'rent = 650', '#1 + 1', 'x^2+1', '1234567*2']) await q.line(l);
  await p.click('#btn-hist'); await p.waitForTimeout(300);
  if (await p.$('#hist-more:not([hidden])')) await p.click('#hist-more');
  if (await p.$('#sheet.open button[data-key="h-search"]')) await p.click('#sheet.open button[data-key="h-search"]');
  await p.waitForSelector('.hs-input', { state: 'visible' }); await p.waitForTimeout(200);
  const seen = () => p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).filter((x) => x.offsetParent).map((x) => x.querySelector('.h-no').textContent.slice(1)).join(' ')); // text-ok: the numbers of the lines
  const find = async (t) => { await p.fill('.hs-input', t); await p.waitForTimeout(150); return seen(); };
  for (const [id, t, want] of [['01', '1980 × 1.1', '1'], ['02', '1980×1.1', '1'], ['03', '1980*1.1', '1'], ['04', '√2', '2'], ['05', 'sqrt', '2'], ['06', 'sin30', '3'], ['07', '#1', '1 5'], ['08', 'x²', '6'], ['09', '2,469,134', '7'], ['10', '1980 ÷ 1.1', ''], ['11', 'RENT', '4']])
    { const got = await find(t); C.check('HS' + id, 'searched for ' + t + ' → ' + (want || 'none'), got === want, got); }
  // ((2.4.0, K-4) 🕘 opens the history over the whole screen, and = is not pressed there: a calculation that was still going on when it was opened is done while the words are in the box)
  await p.click('.wh-back:visible, .wh-low:visible'); await p.waitForTimeout(400);
  const slow = async (t, n) => {
    await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await p.waitForTimeout(300); await p.keyboard.press('Enter');
    await p.click('#btn-hist'); await p.waitForTimeout(150); await find('rent'); const before = await seen();
    await p.waitForFunction((n) => Array.from(document.querySelectorAll('#history .h-item')).some((x) => x.querySelector('.h-no').textContent === '#' + n), n, { timeout: 60000 }); await p.waitForTimeout(400); // text-ok: the number of a line
    return [before, await seen()];
  };
  const back = async () => { await p.click('.wh-back:visible, .wh-low:visible'); await p.waitForTimeout(400); };
  let got = await slow('sum(1/x^2, 1, 60000)', 8); C.check('HS12', 'a calculation done while the search is open: only what was looked for', got.join('|') === '4|4', got); await back();
  got = await slow('rent*sum(1/x^2, 1, 60000)', 9); C.check('HS13', 'a new line with the word is there', got.join('|') === '4|4 9', got);
  const said = await p.evaluate(() => [document.querySelector('.hs-input').value, document.querySelector('.hs-sel').textContent]); C.check('HS14', 'and the number of them', said[0] === 'rent' && /\(2\)/.test(said[1]), said); // text-ok: a number on the button
  C.check('HS--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
