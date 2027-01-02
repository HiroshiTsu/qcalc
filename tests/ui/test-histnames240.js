// (2.4.0, G-3) The names of a line worked out again are those of the lines above it: a definition deleted since is not taken from a line below, nor read as a unit after QCalc was
// closed. Until then each of these gave another number with no word (2.3.0 too). HN11 to HN13: c := a × 3 is with the a of the place it is used at, as when it is typed.
// Run: node tests/ui/test-histnames240.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const BASE = ARGS.base(8787), C = counter('HN');
// [ID, what, the lines, those deleted, closed and opened?, the line edited, to, the line looked at, its answer, the name said to be gone ('': none), typed after it, its answer]
const CASES = [
  ['01', 'a := 5 deleted, a := 7 below', ['b := 1', 'a := 5', 'a*b', 'a := 7'], [2], 0, 1, 'b := 2', 3, '5', 'a', 'a + 0', '7'],
  ['02', 'both deleted', ['b := 1', 'a := 5', 'a*b', 'a := 7'], [2, 4], 0, 1, 'b := 2', 3, '5', 'a', 'a + 0', '7'],
  ['03', 'the only one deleted: the engine has it still', ['b := 1', 'a := 5', 'a*b'], [2], 0, 1, 'b := 2', 3, '10', '', 'a + 0', '5'],
  ['04', 'the same, QCalc closed: no two ares', ['b := 1', 'a := 5', 'a*b'], [2], 1, 1, 'b := 2', 3, '5', 'a', 'b + 0', '2'],
  ['05', 'm, not two metres', ['b := 1', 'm := 5', 'b × m', '2+2'], [2], 1, 1, 'b := 2', 3, '5', 'm', 'b + 0', '2'],
  ['06', 'a function', ['b := 1', 'f(x) := 5x', 'f(b)', 'f(x) := 7x'], [2], 0, 1, 'b := 2', 3, '5', 'f', 'f(1)', '7'],
  ['07', 'a name in a function', ['b := 1', 'a := 5', 'f(x) := a x', 'f(b)', 'a := 7'], [2], 0, 1, 'b := 2', 4, '5', 'a', 'f(1)', '7'],
  ['08', 'a := a + b with no a above', ['b := 1', 'a := 5', 'a := a + b', 'a := 7'], [2], 0, 1, 'b := 2', 3, '6', 'a', 'a + 0', '7'],
  ['09', 'the line itself edited', ['b := 1', 'a := 5', 'a*b', 'a := 7'], [2], 0, 3, 'a*b + 1', 3, '5', 'a!', 'a + 0', '7'],
  ['10', 'the nearest deleted, an older one above: that one', ['a := 3', 'b := 1', 'a := 5', 'a*b', 'a := 7'], [3], 0, 2, 'b := 2', 4, '6', '', 'a + 0', '7'],
  ['11', 'c of a := 10, as typed', ['a := 2', 'c := a × 3', 'c + 0', 'a := 10', 'c + 1', 'c := 0'], [], 0, 5, 'c + 2', 5, '32', '', 'a + c', '10'],
  ['12', 'the line below, as typed', ['a := 2', 'c := a × 3', 'd := 1', 'a := 10', 'c × d + a', 'c := 0'], [], 0, 3, 'd := 2', 5, '70', '', 'a + c', '10'],
  ['13', 'c of an a deleted, with another a above the line', ['a := 2', 'c := a × 3', 'd := 1', 'a := 10', 'c × d', 'c := 0'], [1], 0, 3, 'd := 2', 5, '60', '', 'a + c', '10'],
  ['15', 'R05: price := #1 above it, and #1 deleted', ['100', 'price := #1', '2', 'price * #3', 'price := 200'], [1], 0, 3, '3', 4, '200', '#1', 'price + 0', '200'],
  ['16', 'R05: the same through a function', ['100', 'f(x) := x × #1', '2', 'f(#3)', 'f(x) := 7x'], [1], 0, 3, '3', 4, '200', '#1', 'f(1)', '7'],
  ['17', 'R05: price of now is a line edited into another name: a new line has what #2 shows', ['100', 'price := #1', 'price := 200'], [1], 0, 3, 'cost := 200', 2, '100', '', 'price + 0', '100'],
  ['18', 'Q-2: the x of f(x) is its own, whatever x is below', ['k := 2', 'f(x) := k*x + 1', 'f(3)', 'x := 9'], [], 0, 1, 'k := 5', 3, '16', '', 'f(1) + x', '15'],
  ['19', 'Q-2: two arguments, one function in another, x := 9 deleted', ['k := 2', 'x := 9', 'g(x; y) := k*x + y', 'f(x) := g(x; 1)', 'f(3)', 'y := 4'], [2], 0, 1, 'k := 5', 5, '16', '', 'g(1; y)', '9'],
  ['20', 'Q-2: x above it edited: the function is not worked out with it, what uses x is', ['x := 9', 'f(x) := 2x', 'f(3) + x'], [], 0, 1, 'x := 1', 3, '7', '', 'f(1)', '2'],
  ['21', 'ES-1: x = 3 = 3 gives x no value: it and what is below go on from x := 7', ['x := 7', 'x = 3 = 3', 'x × 2'], [], 0, 1, 'x := 3', 3, '6', '', 'x + 0', '3'],
  ['22', '(2.5.0) x = 5 ft to cm gives x its value, as k = 5 m to cm: a line below with x goes on from it', ['x = 5 ft to cm', 'b := 2', 'b × x'], [], 0, 2, 'b := 3', 3, '4.572 m', '', 'b + 0', '3'], // (L03, 2.6.0: x is the 152.4 cm that its line says, and 3 × 152.4 cm is 4.572 m, as it is typed; until then 15 ft)
  ['23', 'ES-1: x = 3, 4 neither: the x of x := 7', ['x := 7', 'x = 3, 4', 'x × 2', 'x := 9'], [], 0, 3, 'x × 3', 3, '21', '', 'x + 0', '9'],
  ['24', 'ES-1: a definition edited into none: x is that of the line above it', ['x := 7', 'x := 8', 'x × 2'], [], 0, 2, 'x = 3, 4', 3, '14', '', 'x + 0', '7'],
  ['14', 'a name typed into a line above it is that of now', ['2+2', 'a := 5'], [], 0, 1, 'a*2', 1, '10', '', 'a + 0', '5']
];
(async () => {
  const b = await chromium.launch();
  for (const [id, what, L, del, closed, at, to, look, ans, gone, more, moreAns] of CASES) {
    const q = await startLines(b, BASE, C), p = q.p;
    try {
      for (const l of L) await q.line(l);
      if (closed) await p.waitForFunction((n) => { const t = localStorage.getItem('qalc.history') || '[]', h = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return h.length === n && h.every((x) => x.uses !== undefined); }, L.length, { timeout: 15000 });
      for (const n of del) {
        await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent === '#' + n).querySelector('.h-more').click(), n); // text-ok: the number of a line
        await p.waitForSelector('#sheet.open button[data-key="del"]'); await p.click('#sheet.open button[data-key="del"]'); await p.waitForSelector('#sheet:not(.open)', { state: 'attached' }); await p.waitForTimeout(1200);
      }
      if (closed) await q.again();
      const own = gone.endsWith('!'), nm = gone.replace('!', '');
      if (own) { // (refused as it is typed: nothing changes)
        await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent === '#' + n).querySelector('.h-expr').click(), at); await p.waitForSelector('.h-item.editing'); // text-ok: the number of a line
        await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, to); await p.waitForTimeout(500); await p.keyboard.press('Enter');
        const said = await p.waitForFunction(() => /No line above this one sets/.test(document.querySelector('.entry').textContent) && document.querySelector('.entry').textContent, null, { timeout: 8000 }).then((h) => h.jsonValue(), () => ''); // text-ok: the note in English, the language of this test
        C.check('HN' + id + 'a', what + ': said', said.includes(' ' + nm + ' '), said); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
      } else await q.edit(at, to);
      const line = (await q.lines()).find((x) => x[0] === look), said = await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent === '#' + n).textContent, look); // text-ok: the number of a line
      C.check('HN' + id, what + ' → #' + look + ' = ' + ans, !!line && line[2] === ans, line);
      if (!own) C.check('HN' + id + 'b', nm ? nm + ' is said to be gone' : 'nothing is said to be gone', nm ? said.includes(nm[0] === '#' ? nm + ': that line is no longer in the history' : 'No line above this one sets ' + nm) : !/No line above|Not worked out/.test(said), said); // text-ok: the note in English
      const r = await q.line(more); C.check('HN' + id + 'c', 'and a new line is of the newest ones: ' + more + ' = ' + moreAns, r === moreAns, r);
    } catch (e) { C.check('HN' + id, what + ': the test ran', false, String(e && e.stack || e).slice(0, 500)); }
    await q.H.ctx.close();
  }
  C.check('HN--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
