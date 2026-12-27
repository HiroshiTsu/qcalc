// QCalc 2.3.1 (fix/histcheck-231, HC-1): Undo of an edited line gives the names their values of before too. The history looked as before, and price + 0.5 in a new line was 1.5, not 16.5: the line
// price := price × price has the same text before and after, so its definition was taken as the one the engine had (2.3.0 too).
//   HU01 a name that goes on from itself   HU02 a name made of #n and of ans   HU03 a function that uses such a name   HU04 the edit after the Undo   HU-- no page errors
// Run: node tests/ui/test-histundo231.js http://127.0.0.1:PORT/
const { chromium, counter } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const BASE = process.argv[2] || process.env.BASE || 'http://127.0.0.1:8787/', C = counter('HU');
(async () => {
  const b = await chromium.launch(), last = (r) => String(r).split(/ [=≈] /).pop().trim();
  const go = async (lines, n, t, ask) => { const q = await startLines(b, BASE, C); for (const l of lines) await q.line(l); const was = JSON.stringify((await q.lines()).map((x) => x.slice(0, 3))); await q.edit(n, t); const undo = await q.tap('^Undo'); await new Promise((r) => setTimeout(r, 2500)); const same = JSON.stringify((await q.lines()).map((x) => x.slice(0, 3))) === was, out = []; for (const e of ask) out.push(last(await q.line(e))); return { q, undo, same, out }; };
  try {
    let r = await go(['price := 4', 'price := price × price', 'price + 1'], 1, 'price := 1', ['price + 0.5']);
    C.check('HU01', 'price := price × price', r.undo && r.same && r.out[0] === '16.5', { undo: r.undo, same: r.same, out: r.out });
    await r.q.edit(3, 'price × 2'); const e = (await r.q.lines())[2][2];
    C.check('HU04', 'a line edited after the Undo', last(e) === '32', e); await r.q.H.ctx.close();
    r = await go(['4', 'n := #1 × 2', 'k := ans + 1', '7'], 1, '1', ['n + 0.5', 'k + 0.5']);
    C.check('HU02', 'n := #1 × 2, k := ans + 1', r.undo && r.same && r.out.join() === '8.5,9.5', { undo: r.undo, same: r.same, out: r.out }); await r.q.H.ctx.close();
    r = await go(['k := 4', 'f(x) := k x', 'k := k + 3', 'f(2)'], 1, 'k := 1', ['f(3) + 0.5', 'k + 0.25']);
    C.check('HU03', 'f(x) := k x, k := k + 3', r.undo && r.same && r.out.join() === '21.5,7.25', { undo: r.undo, same: r.same, out: r.out }); await r.q.H.ctx.close();
  } catch (e) { C.check('HU-ERR', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('HU--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
