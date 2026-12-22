// QCalc 2.2.1 (fix/memo-undo-221; NT-1, QCalc実装3): calculation notes, "Undo" of a line moved above a line it uses (shown for 7 seconds).
// Until then it put the lines of that memo into the memo shown now, whichever it was, over its lines, and over what was typed since.
//   MU01 a line moved, then Undo: the lines as they were
//   MU02 a line moved in memo 1, memo 2 chosen, then Undo: memo 2 keeps its lines (and memo 1 its own); said that the lines were changed
//   MU03 a line moved, another line typed in, then Undo: what was typed stays; said
//   MU-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-memoundo221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('MU');
const J = (t) => (t.charCodeAt(0) === 1 ? JSON.parse(t.slice(t.indexOf('\u0001', 2) + 1)) : JSON.parse(t));
const ONE = ['100', '#1 × 2', '5'], TWO = ['7', '8', '9'], SAID = 't.the-lines-were-changed.e09fdc';
(async () => {
  const browser = await chromium.launch();
  try {
    const start = async () => {
      const H = await open(browser, BASE, C, { store: { notes: { memos: [{ id: 1, title: 'One', lines: ONE }, { id: 2, title: 'Two', lines: TWO }], cur: 1 } } });
      await H.tool('memo'); await sleep(1500);
      // line 2 (#1 × 2) moved up, above line 1
      await H.page.evaluate(() => { document.querySelectorAll('.panel.open .note-no')[1].click(); }); await sleep(500);
      await H.page.evaluate((t) => { Array.from(document.querySelectorAll('#sheet.open button')).find((b) => b.textContent.trim() === t).click(); }, H.L('t.move-up.b4f57c')); await sleep(500); // text-ok: the text by its id, in the language of the page
      return H;
    };
    const lines = async (H) => { const k = J(await H.page.evaluate(() => localStorage.getItem('qalc.notes'))); return (k.t || k).memos.map((m) => m.lines); }; // (k.t: kept with the number format, core/src/persist.ts)
    const undo = async (H) => { const ok = await H.page.evaluate(() => { const b = document.querySelector('#toast button'); if (b) b.click(); return !!b; }); await sleep(500); return ok; };
    const said = (H) => H.page.evaluate(() => document.getElementById('toast').textContent);
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

    let H = await start(), moved = await lines(H), ok = await undo(H), got = await lines(H);
    C.check('MU01', 'a line moved, then Undo: as it was', ok && !same(moved[0], ONE) && same(got, [ONE, TWO]), { ok, moved, got });
    await H.ctx.close();

    H = await start(); moved = await lines(H);
    await H.page.evaluate(() => { const s = document.querySelector('.panel.open .note-pick select'); s.value = '2'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await sleep(400);
    ok = await undo(H); got = await lines(H);
    C.check('MU02', 'another memo chosen, then Undo: both keep their lines', ok && same(got, [moved[0], TWO]) && (await said(H)) === H.L(SAID), { ok, moved, got, said: await said(H) });
    await H.ctx.close();

    H = await start(); moved = await lines(H);
    await H.page.evaluate(() => { const x = document.querySelectorAll('.panel.open .note-line input')[2]; x.value = '55'; x.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(400);
    ok = await undo(H); got = await lines(H);
    C.check('MU03', 'a line typed in, then Undo: what was typed stays', ok && same(got, [[moved[0][0], moved[0][1], '55'], TWO]) && (await said(H)) === H.L(SAID), { ok, moved, got, said: await said(H) });
    await H.ctx.close();
  } catch (e) { C.check('MU..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('MU--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
