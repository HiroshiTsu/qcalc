// (2.3.1, LB-1, LB-2) A line of the history that defines something, edited: what it defines from then on, in the lines below and in new ones.
//   DE01 f(x) := a x (a the user's, also the name of a unit) edited to a x + 100: f(3) below and typed again is 106 (6 until then, with no word)
//   DE02 the same for a sum in it (sum(k², k, 1, n) edited to k³: 36, not 14) and for a function used by another one
//   DE03 k := 2 edited to m := 3: 5 m below is 15, as a new line is (it stayed 5 m)
//   DE04 Undo of the edit, and Cancel in the question about the lines below: f(3) is 6 again, below and typed again
//   DE05 a saved variable given another value by an edited line has it also after QCalc is closed and opened (until then the old one came back)
//   DE06 ans + #1 with #1 = π is 9.42477796076938, with no "ans" in the answer; what goes on from it, and #n after line 1 is edited, is right
//   (LB-3 to LB-5: a line worked out again has the names as they were at that line, and every line that goes on from the one edited is one of them)
//   DE07 a name defined again below: price := 100, n := 3, price × n, price := 200, price × n, and n edited to 4: 400 and 800 (800 and 800 until then); price is 200 after it. The line
//        of the first price edited to a sum: with 100 (it was 200); with #n and ans in the lines, a function defined again, dates, and the metre as a name
//   DE08 a := a + 1: the first line edited to 50, a is 51 (it was 52), and that line itself edited to a + 2: 7 (it was 8)
//   DE09 a name used through a definition above: f(x) := a x, a := 5, f(3), and a edited to 6: f(3) is 18 (it stayed 15, with no question)
//   DE10 QCalc closed and opened before the edit: a := 100, n := 3, a × n, and n edited to 4: 400 ("4 a" until then, four ares); "price" as well (not worked out until then)
//   DE11 the line of price := 200 deleted before the edit: the line above it is with 100, and price stays what it was; Undo of the edit: all as before
//   DE12 "Work it out with other digits" of a line whose name has another value now: its own value; and the preview of that line edited says nothing that = does not
//   DE14 the engine started again with the screen as it was (Stop, out of time): h := 5, h × 2 edited to h × 3 is 15, not three hours, and h is there after it
//   DE13 (LB-6) n := 15, f(x) := n x + 12, n := f(n): 237 (the engine stopped until then, and all names were gone), also n = f(2)
// Run: node tests/ui/test-defedit231.js http://127.0.0.1:PORT/
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const C = counter('DE');
(async () => {
  const b = await chromium.launch();
  const start = async () => {
    const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { angle: 'rad' } }), p = H.page;
    const lines = async () => ((await H.kept(['history'])).history || []).map((x) => [x.n, x.expr, x.result, !!x.approx]);
    // (typed and Enter: the answer of the line kept, when the history has one more and it stays so)
    const put = async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(400); await p.keyboard.press('Enter'); };
    const line = async (t) => { const n = (await lines()).length; await put(t); for (let i = 0; i < 80; i++) { await sleep(150); const l = await lines(); if (l.length > n) { await sleep(700); return l[l.length - 1][2]; } } return ''; };
    const sheet = () => p.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).map((x) => x.textContent.trim()));
    const tap = (re) => p.evaluate((re) => { const x = Array.from(document.querySelectorAll('#sheet.open button, #toast button')).find((e) => new RegExp(re).test(e.textContent.trim())); if (x) x.click(); return !!x; }, re); // text-ok: the buttons in English, the language of this test
    // line n edited; choice: what is pressed when the lines below are asked about
    const edit = async (n, t, choice = '^Also the') => {
      await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent.replace(/\D/g, '') === String(n)).querySelector('.h-expr').click(), n); // text-ok: the number of a line
      await p.waitForFunction(() => document.querySelector('.h-item.editing'), null, { timeout: 15000 }); await sleep(300);
      await put(t); let asked = false;
      for (let i = 0; i < 100; i++) { await sleep(150); if ((await sheet()).length) { asked = await tap(choice); break; } if (!(await p.evaluate(() => document.querySelector('.h-item.editing')))) break; }
      await sleep(300); await p.waitForFunction(() => /Edited|Nothing changed/.test(document.getElementById('toast').textContent), null, { timeout: 30000 }).catch(() => { }); await sleep(400); // text-ok: the toast in English, the language of this test
      return asked;
    };
    const again = async () => { await p.evaluate(async () => { window.qalcPause(); await new Promise((r) => setTimeout(r, 500)); await fetch('__dev/engine-end?sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' }); }); await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(900); };
    return { H, p, lines, line, edit, tap, sheet, again };
  };
  const last = (r) => String(r).split(/ [=≈] /).pop().trim();
  try {
    let q = await start();
    for (const t of ['a := 2', 'f(x) := a x', 'f(3)', 'g(x) := f(x) + 1', 'g(3)']) await q.line(t);
    const asked = await q.edit(2, 'f(x) := a x + 100'), below = (await q.lines()).map((x) => x[2]), f3 = await q.line('f(3)'), g3 = await q.line('g(3)');
    C.check('DE01', 'below, and typed again', asked && below[2] === '106' && below[4] === '107' && f3 === '106' && g3 === '107', { asked, below, f3, g3 });
    await q.H.ctx.close(); q = await start();
    for (const t of ['s(n) := sum(k², k, 1, n)', 's(3)', 's(3) × 2']) await q.line(t);
    await q.edit(1, 's(n) := sum(k³, k, 1, n)'); const s = (await q.lines()).map((x) => x[2]), s3 = await q.line('s(3)');
    C.check('DE02', 'a sum in it', s[1] === '36' && s[2] === '72' && s3 === '36', { s, s3 });
    await q.H.ctx.close(); q = await start();
    for (const t of ['k := 2', '5 m']) await q.line(t);
    await q.edit(1, 'm := 3'); const m = (await q.lines()).map((x) => x[2]), m5 = await q.line('5 m');
    C.check('DE03', 'another name', m[1] === '15' && m5 === '15', { m, m5 });
    await q.H.ctx.close(); q = await start();
    for (const t of ['a := 2', 'f(x) := a x', 'f(3)']) await q.line(t);
    await q.edit(2, 'f(x) := a x + 100'); const on = (await q.lines())[2][2], undo = await q.tap('^Undo'); await sleep(2500);
    const back = (await q.lines()).map((x) => x[1] + ' ' + x[2]), f1 = await q.line('f(3)');
    await q.edit(2, 'f(x) := a x + 7', '^Cancel'); const no = (await q.lines()).map((x) => x[1] + ' ' + x[2]);
    await q.p.evaluate(() => window.qalcBack()); await sleep(600); const f2 = await q.line('f(4)');
    C.check('DE04', 'Undo, Cancel', on === '106' && undo && /a x "/.test(back[1]) && back[2] === 'f(3) 6' && f1 === '6' && /a x "/.test(no[1]) && no[2] === 'f(3) 6' && f2 === '8', { on, undo, back, f1, no, f2 });
    await q.H.ctx.close(); q = await start();
    await q.line('rate := 5');
    await q.p.evaluate(() => document.getElementById('varsbtn').click()); await q.p.waitForFunction(() => document.querySelector('.panel.open .dv-row[data-name="rate"]'), null, { timeout: 20000 }); await sleep(900);
    await q.p.evaluate(() => document.querySelector('.panel.open .dv-row[data-name="rate"] .dv-more').click()); await sleep(700); await q.p.evaluate(() => document.querySelector('#sheet button[data-key="keep"]').click()); await sleep(1500);
    await q.p.evaluate(() => { for (let i = 0; i < 9 && window.qalcBack(); i++); }); await sleep(600);
    await q.edit(1, 'rate := 8'); const r1 = await q.line('rate × 2'); await q.again(); const r2 = await q.line('rate × 2');
    C.check('DE05', 'a saved one', r1 === '16' && r2 === '16', { r1, r2 });
    await q.H.ctx.close(); q = await start();
    const o = {}; await q.line('π'); await q.line('2π'); for (const t of ['ans + #1', '#3 × 2', 'ans / #1', 'ans + (1/3)', '√(ans + #1)']) o[t] = await q.line(t);
    const all = await q.lines(); await q.edit(1, '2π'); const re = (await q.lines()).map((x) => x[2]);
    C.check('DE06', 'no ans in an answer', o['ans + #1'] === '9.42477796076938' && last(o['#3 × 2']) === '18.8495559215388' && last(o['ans / #1']) === '6' && all[2][3] && all.concat(await q.lines()).every((x) => !/ans/.test(x[2])) && last(re[2]) === '12.5663706143592' && last(re[3]) === '25.1327412287183', { o, re, all });
    await q.H.ctx.close();
    const ends = async (list, n, to, more) => { q = await start(); for (const t of list) await q.line(t); await q.edit(n, to); const l = (await q.lines()).map((x) => last(x[2])), a = []; for (const t of more || []) a.push(last(await q.line(t))); await q.H.ctx.close(); return l.concat('|', a).join(' '); };
    const price = ['price := 100', 'n := 3', 'price × n', 'price := 200', 'price × n'], D = [];
    await q.H.ctx.close();
    for (const [l, n, to, more, w] of [[price, 2, 'n := 4', ['price'], '100 4 400 200 800 | 200'], [price, 3, 'price + n', ['price × n'], '100 3 103 200 600 | 600'], [price, 4, 'price := 300', [], '100 3 300 300 900 |'],
      [['p := 10', 'p × 2', '#2 + p', 'p := 20', 'ans + p', '#3 + p'], 1, 'p := 11', ['p'], '11 22 33 20 40 53 | 20'], [['h(x) := x + 1', 'r := 2', 'h(r)', 'h(x) := x + 100', 'h(r)'], 2, 'r := 3', ['h(1)'], '"\\x+1" 3 4 "\\x+100" 103 | 101'],
      [['m := 3', '5 m', 'm := 4', '5 m'], 2, '6 m', ['5 m', '5 km'], '3 18 4 20 | 20 5 km'], [['d := 2026-12-25', 'd + 7 days', 'd := 2027-01-01'], 2, 'd + 8 days', ['d + 1 day'], '"2026-12-25" "2027-01-02" "2027-01-01" | "2027-01-02"']]) { const g = await ends(l, n, to, more); D.push([g, w]); }
    C.check('DE07', 'a name defined again below', D.every(([g, w]) => g === w), D);
    const s1 = await ends(['a := 5', 'a := a + 1', 'a × 2'], 1, 'a := 50', ['a']), s2 = await ends(['a := 5', 'a := a + 1', 'a × 2'], 2, 'a := a + 2', ['a']);
    C.check('DE08', 'a := a + 1', s1 === '50 51 102 | 51' && s2 === '5 7 14 | 7', { s1, s2 });
    const v1 = await ends(['f(x) := a x', 'a := 5', 'f(3)'], 2, 'a := 6', ['f(3)']), v2 = await ends(['q := 5', 'r := q × 2', 'q := 9', 'r'], 3, 'q := 10', ['r']);
    C.check('DE09', 'through a definition above', v1 === '"a*\\x" 6 18 | 18' && v2 === '5 10 10 20 | 20', { v1, v2 });
    const Z = {}; for (const nm of ['a', 'price']) { q = await start(); for (const t of [nm + ' := 100', 'n := 3', nm + ' × n']) await q.line(t); await q.again(); await q.edit(2, 'n := 4'); Z[nm] = (await q.lines()).map((x) => last(x[2])).join(' ') + ' | ' + last(await q.line(nm + ' + n')); await q.H.ctx.close(); }
    C.check('DE10', 'after QCalc was closed', Z.a === '100 4 400 | 104' && Z.price === '100 4 400 | 104', Z);
    q = await start(); for (const t of ['price := 100', 'n := 3', 'price × n', 'price := 200']) await q.line(t);
    await q.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).pop().querySelector('.h-more').click()); await sleep(700); await q.tap('^Delete'); await sleep(900);
    const gone = (await q.lines()).length; await q.edit(2, 'n := 4'); const e1 = (await q.lines()).map((x) => last(x[2])).join(' '); await q.tap('^Undo'); await sleep(2500); const e2 = (await q.lines()).map((x) => last(x[2])).join(' '), e3 = await q.line('price + n');
    C.check('DE11', 'a line deleted, Undo', gone === 3 && e1 === '100 4 400' && e2 === '100 3 300' && e3 === '203', { gone, e1, e2, e3 });
    await q.H.ctx.close(); q = await start(); for (const t of ['w := 2', '√w', 'w := 3']) await q.line(t);
    await q.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item'))[1].querySelector('.h-more').click()); await sleep(700); await q.tap('^Work it out with other'); await sleep(900); await q.tap('^30'); await sleep(2500);
    const dig = await q.p.evaluate(() => (document.querySelector('#sheet.open') || document.body).textContent.replace(/[\s\u200b\u202f]/g, '')); await q.p.evaluate(() => { for (let i = 0; i < 5 && window.qalcBack(); i++); }); await sleep(500);
    await q.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item'))[1].querySelector('.h-expr').click()); await sleep(600);
    await q.p.evaluate(() => { const e = document.getElementById('expr'); e.focus(); e.value = 'w × 10'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(1800);
    const seen = await q.p.evaluate(() => (document.querySelector('.h-item.editing') || {}).textContent || ''), w3 = await (async () => { await q.p.evaluate(() => { for (let i = 0; i < 3 && window.qalcBack(); i++); }); await sleep(600); return q.line('w + 0'); })();
    C.check('DE12', 'other digits, and the preview', /1\.41421356237309504880168872/.test(dig) && !/=\s*30(?!\d)/.test(seen) && w3 === '3', { dig: dig.slice(0, 160), seen: seen.slice(0, 160), w3 });
    await q.H.ctx.close();
    q = await start(); const w = []; for (const t of ['n := 15', 'f(x) := n x + 12', 'n := f(n)', 'n', 'n = f(2)', 'f(1)']) w.push(last(await q.line(t)));
    C.check('DE13', 'a function of the name itself', w.slice(2).join() === '237,237,486,498', w);
    await q.H.ctx.close();
    q = await start(); for (const t of ['h := 5', 'v(x) := h x', 'h × 2', 'v(2)']) await q.line(t);
    const end = () => q.p.evaluate(() => fetch('__dev/engine-end?sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' })); await end(); await sleep(900);
    await q.edit(3, 'h × 3'); const x1 = last((await q.lines())[2][2]), x2 = await q.line('h + 1'); await end(); await sleep(900); await q.edit(1, 'h := 6'); const x3 = (await q.lines()).map((x) => last(x[2])).join(' '), x4 = await q.line('v(1)');
    C.check('DE14', 'the engine started again', x1 === '15' && x2 === '6' && x3 === '6 "h*\\x" 18 12 7' && x4 === '6', { x1, x2, x3, x4 });
    await q.H.ctx.close();
  } catch (e) { C.check('DE..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('DE--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
