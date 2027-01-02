// QCalc 2.6.0 (fix/define-260): a line f(x) = …, with the engine and real presses:
//   DF01 a definition that is refused (an unknown name, a line that is not there, a value missing) leaves the field as it was typed, and ↶ goes on from it; = after it is mended defines f
//   DF02 a line of the history changed to g(x) = x^3: the line is g(x) := x^3, in place, and g is there   DF--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-define260.js [--do 1,2,…]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8878), DO = ARGS.opt('do', '1,2').split(','), C = counter('DF');
(async () => {
  const b = await chromium.launch(), part = async (n, name, run) => { if (!DO.includes(n)) return; try { const [ok, d] = await run(); C.check('DF' + n.padStart(2, '0'), name, ok, d); } catch (e) { C.check('DF' + n.padStart(2, '0'), name, false, String(e.stack).slice(0, 700)); } };
  const page = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740 }, o)); await sleep(700); return H; };
  const lines = async (H) => ((await H.kept(['history'])).history || []).sort((a, c) => a.n - c.n).map((h) => [h.n, h.expr, h.result]);
  const now = (H) => H.page.evaluate(() => { const e = document.getElementById('expr'), m = document.getElementById('msg'), t = document.getElementById('toast'), k = t.querySelector('button'); return { v: e.value, error: m.className.includes('error'), msg: m.textContent, toast: t.classList.contains('show') ? t.textContent : '', undo: !!k, answer: document.getElementById('preview').textContent, sheet: Array.from(document.querySelectorAll('#sheet.open [data-key]')).map((x) => x.dataset.key) }; });
  // = on e in the field (or the cell of the line being edited): until a line more, an error, or a question
  const eq = async (H, e) => {
    const cell = await H.page.evaluate(() => !!document.querySelector('.h-live-e')), f = H.page.locator(cell ? '.h-live-e' : '#expr'), was = JSON.stringify(await lines(H));
    await f.fill(e); await sleep(300); await f.press('Enter');
    for (let i = 0; i < 40; i++) { await sleep(200); const s = await now(H); if (s.error || s.sheet.length || JSON.stringify(await lines(H)) !== was) break; }
    await sleep(500); return now(H);
  };
  await part('1', 'what is refused stays as it was typed', async () => {
    const H = await page({}), l = {};
    for (const t of ['f(x) = x + k', 'f(x) = x + #7', 'f(x) = x +']) { const s = await eq(H, t); l[t] = [s.v, s.error]; }
    const none = (await lines(H)).length; await H.page.locator('#expr').fill('f(x) = x + k'); await H.page.locator('#expr').press('Enter'); await sleep(1500);
    await H.page.locator('#expr').press('End'); await H.page.keyboard.type('m'); await sleep(200); const on = (await now(H)).v; await H.page.locator('#undo').tap(); await sleep(300); const back = (await now(H)).v;
    const done = await eq(H, 'f(x) = x + 2'), f3 = await eq(H, 'f(3)'); const ls = await lines(H); await H.ctx.close();
    return [Object.entries(l).every(([t, [v, e]]) => v === t && e) && none === 0 && on === 'f(x) = x + km' && back === 'f(x) = x + k' && done.v === 'f(x) := x + 2' && done.undo && ls.length === 2 && ls[0][1] === 'f(x) := x + 2' && ls[1][2] === '5', { l, none, on, back, done: done.v, ls, f3: f3.answer }];
  });
  await part('2', 'a line of the history changed to a definition', async () => {
    const H = await page({}); await eq(H, '1+1'); await eq(H, '2+2'); await H.page.locator('#expr').fill(''); await sleep(300);
    await H.page.locator('.h-item').first().locator('.h-expr').tap(); await sleep(700); await eq(H, 'g(x) = x^3'); const ls = await lines(H), g = await eq(H, 'g(2)'); await H.ctx.close();
    return [ls.length === 2 && ls[0].slice(0, 2).join() === '1,g(x) := x^3' && ls[1][2] === '4' && /8/.test(g.answer), { ls, g: g.answer }];
  });
  C.check('DF--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
