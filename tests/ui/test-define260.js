// QCalc 2.6.0 (fix/define-260): a line f(x) = …, with the engine and real presses:
//   DF01 a definition that is refused (an unknown name, a line that is not there, a value missing) leaves the field as it was typed, and ↶ goes on from it; = after it is mended defines f
//   DF02 a line of the history changed to g(x) = x^3: the line is g(x) := x^3, in place, and g is there
//   DF03 f(x) = 5 with no f yet: f is 5 whatever x is; how it was read is said under the answer, and "Undo" once takes it back; in the textbook input and in Japanese too
//   DF04 f(x) = 6 after it is asked (solved, or given again); with an f of x f(x) = 5 is solved for x, with no question; what stays an equation: sin(x) = 1, xln(x) = 2, log3(x) = 2, km(x) = 10
//   DF05 f(x) := 1/3 answers 1/3, not a date   DF06 a line that defines a function is no value: #1 + 1, ans + 1 and + after its = say so
//   DF07 the value to all its digits (f(x) = 1/3 to 60, 10⁻⁹⁰, 19,000 digits); too long (200,000) is said and stays as typed; a decimal comma   DF--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-define260.js [--do 1,2,…]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8878), DO = ARGS.opt('do', '1,2,3,4,5,6,7').split(','), C = counter('DF');
(async () => {
  const b = await chromium.launch(), part = async (n, name, run) => { if (!DO.includes(n)) return; try { const [ok, d] = await run(); C.check('DF' + n.padStart(2, '0'), name, ok, d); } catch (e) { C.check('DF' + n.padStart(2, '0'), name, false, String(e.stack).slice(0, 700)); } };
  const page = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740 }, o)); await sleep(700); return H; };
  const lines = async (H) => ((await H.kept(['history'])).history || []).sort((a, c) => a.n - c.n).map((h) => [h.n, h.expr, h.result]);
  const now = (H) => H.page.evaluate(() => { const e = document.getElementById('expr'), m = document.getElementById('msg'), t = document.getElementById('toast'), k = t.querySelector('button'); return { v: e.value, error: m.className.includes('error'), msg: m.textContent, toast: t.classList.contains('show') ? t.textContent : '', undo: !!k, answer: document.getElementById('preview').textContent, sheet: Array.from(document.querySelectorAll('#sheet.open [data-key]')).map((x) => x.dataset.key) }; });
  // = on e in the field (or the cell of the line being edited): until a line more, an error, or a question
  const eq = async (H, e) => {
    const cell = await H.page.evaluate(() => !!document.querySelector('.h-live-e')), f = H.page.locator(cell ? '.h-live-e' : '#expr'), was = JSON.stringify(await lines(H));
    if (e.length > 5000) await f.evaluate((x, v) => { x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new Event('input', { bubbles: true })); }, e); else await f.fill(e);
    await sleep(300); await f.press('Enter');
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
  const undo = async (H) => { await H.page.evaluate(() => document.querySelector('#toast button').click()); await sleep(1200); };
  await part('3', 'f(x) = 5 gives f one value', async () => {
    const l = {};
    for (const [w, o] of Object.entries({ plain: { settings: { natural: false } }, textbook: { settings: { natural: true, textbook: true } }, ja: { lang: 'ja' } })) {
      const H = await page(o), a = await eq(H, 'f(x) = 5'), ls = await lines(H), b2 = await eq(H, 'f(3) + 1'), v = (await lines(H)).pop()[2];
      const c = await eq(H, 'g(x, y) = 7 m'), d = await eq(H, 'g(1, 2)'), w2 = (await lines(H)).pop()[2]; const e = await eq(H, 'h(t) = 2'); await undo(H); const u = await now(H), f = await eq(H, 'h(1)');
      l[w] = { a: [a.v, a.answer, a.msg, a.undo], first: ls[0][1], v, g: [c.v, c.msg, w2], e: e.v, after: u.msg, gone: f.error || !/= 2$/.test(f.answer), b2: b2.msg, d: d.error }; await H.ctx.close();
    }
    const ok = (x, said) => x.a[0] === 'f(x) := 5' && /^=\s5$/.test(x.a[1]) && said.test(x.a[2]) && x.a[3] && x.first === 'f(x) := 5' && x.v === '6' && x.g[0] === 'g(x, y) := 7 m' && /^7\sm$/.test(x.g[2]) && x.after === '' && x.gone && !x.b2;
    return [ok(l.plain, /^Read as a definition, not as an equation: f\(x\) is always 5$/) && ok(l.textbook, /^Read as a definition/) && ok(l.ja, /^関数の定義として読みました。f\(x\) はいつも 5 です$/), l];
  });
  await part('4', 'an f already there, and what is an equation', async () => {
    const H = await page({}), l = []; await eq(H, 'f(x) = 5'); l.push((await eq(H, 'f(x) = 6')).sheet); await H.page.locator('#sheet.open [data-key="define"]').tap(); await sleep(1800); l.push((await now(H)).msg); await eq(H, 'f(1)'); l.push((await lines(H)).pop()[2]);
    await eq(H, 'g(x) := x^2 + 1'); const s = await eq(H, 'g(x) = 5'); l.push(s.sheet, s.v, (await lines(H)).pop()[2]);
    const q = {}; for (const t of ['sin(x) = 1', 'xln(x) = 2', 'log3(x) = 2', 'km(x) = 10']) { const r = await eq(H, t); q[t] = [r.v, (await lines(H)).pop()[2]]; } await H.ctx.close();
    return [l[0].join() === 'solve,define,cancel' && l[1] === '' && l[2] === '6' && !l[3].length && l[4] === 'g(x) = 5' && /x = 2 or x = −2/.test(l[5]) && Object.entries(q).every(([t, r]) => r[0] === t && /^x /.test(r[1])) && q['log3(x) = 2'][1] === 'x = 9', { l, q }];
  });
  await part('5', 'the value as it was typed, no date', async () => {
    const H = await page({ settings: { natural: false } }), l = {}; for (const t of ['f(x) := 1/3', 'f(x) := 12/5', 'f(x) := 1e-30', 'f(x) := 2 + 3', 'f(x) := x^2']) { const r = await eq(H, t); l[t] = r.answer; } const d = (await eq(H, '2030-01-01 + 1 day')).answer; await H.ctx.close();
    return [/1 over 3$/.test(l['f(x) := 1/3']) && /12 over 5$/.test(l['f(x) := 12/5']) && !/2030|"/.test(Object.values(l).join()) && /2 ?\+ ?3/.test(l['f(x) := 2 + 3']) && /2030-01-02/.test(d), { l, d }];
  });
  await part('6', 'a function is no value', async () => {
    const H = await page({}), l = []; await eq(H, 'f(x) := x^2'); for (const t of ['#1 + 1', 'ans + 1']) { const r = await eq(H, t); l.push([r.error, r.msg]); } await eq(H, 'f(x) = x^3'); await H.page.locator('#sheet.open [data-key="define"]').tap(); await sleep(1800);
    await H.page.keyboard.press('+'); await H.page.keyboard.type('1'); await sleep(1200); const k = await now(H); l.push([k.v, k.msg]); await eq(H, '7'); const n = (await lines(H)).pop()[0]; await eq(H, '#' + n + ' + ans'); l.push((await lines(H)).pop()[2]); await H.ctx.close();
    return [l[0][0] && l[1][0] && /#1 defines a function, not a value. Type f\(3\), for example/.test(l[0][1]) && l[0][1] === l[1][1] && /defines a function/.test(l[2][1]) && l[3] === '14', l];
  });
  await part('7', 'every digit, and a decimal comma', async () => {
    const l = {}, H = await page({ settings: { natural: false, precision: 60 } }), P = H.page, D = '1234567890'.repeat(1900);
    await eq(H, 'f(x) = 1/3'); await eq(H, 'f(2) × 3 − 1'); l.third = (await lines(H)).pop()[2]; await eq(H, 'g(x) = 1e-90'); await eq(H, 'g(1) × 1e90'); l.small = (await lines(H)).pop()[2];
    await eq(H, 'h(x) = ' + D); await eq(H, 'h(1) − ' + D); l.long = (await lines(H)).pop()[2]; await eq(H, 'k(x) := x + ' + D); await eq(H, 'k(1) mod 1000007 − mod(' + D + ' + 1, 1000007)'); l.x = (await lines(H)).pop()[2]; const T = 'p(x) = ' + '7'.repeat(200000), t = await eq(H, T); l.tooLong = [t.error, t.msg, t.v === T]; await H.ctx.close();
    const G = await page({ lang: 'de', settings: { natural: false, numfmt: 'comma' } }), a = await eq(G, 'f(x) = 1,5'); await eq(G, 'f(2) × 2'); l.comma = [a.v, a.answer, a.msg, (await lines(G)).pop()[2]]; await G.ctx.close();
    return [l.third === '0' && l.small === '1' && l.long === '0' && l.x === '0' && l.tooLong[0] && /20,000/.test(l.tooLong[1]) && l.tooLong[2] && l.comma[0] === 'f(x) := 1,5' && /1,5$/.test(l.comma[1]) && /f\(x\) ist immer 1,5$/.test(l.comma[2]) && l.comma[3] === '3', l];
  });
  C.check('DF--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
