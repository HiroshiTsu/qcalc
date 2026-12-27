// (2.3.1, LB-1, LB-2) A line of the history that defines something, edited: what it defines from then on, in the lines below and in new ones.
//   DE01 f(x) := a x (a the user's, also the name of a unit) edited to a x + 100: f(3) below and typed again is 106 (6 until then, with no word)
//   DE02 the same for a sum in it (sum(k², k, 1, n) edited to k³: 36, not 14) and for a function used by another one
//   DE03 k := 2 edited to m := 3: 5 m below is 15, as a new line is (it stayed 5 m)
//   DE04 Undo of the edit, and Cancel in the question about the lines below: f(3) is 6 again, below and typed again
//   DE05 a saved variable given another value by an edited line has it also after QCalc is closed and opened (until then the old one came back)
//   DE06 ans + #1 with #1 = π is 9.42477796076938, with no "ans" in the answer; what goes on from it, and #n after line 1 is edited, is right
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
    const tap = (re) => p.evaluate((re) => { const x = Array.from(document.querySelectorAll('#sheet.open button, #toast button')).find((e) => new RegExp(re).test(e.textContent.trim())); if (x) x.click(); return !!x; }, re);
    // line n edited; choice: what is pressed when the lines below are asked about
    const edit = async (n, t, choice = '^Also the') => {
      await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent.replace(/\D/g, '') === String(n)).querySelector('.h-expr').click(), n);
      await p.waitForFunction(() => document.querySelector('.h-item.editing'), null, { timeout: 15000 }); await sleep(300);
      await put(t); let asked = false;
      for (let i = 0; i < 100; i++) { await sleep(150); if ((await sheet()).length) { asked = await tap(choice); break; } if (!(await p.evaluate(() => document.querySelector('.h-item.editing')))) break; }
      await sleep(300); await p.waitForFunction(() => /Edited|Nothing changed/.test(document.getElementById('toast').textContent), null, { timeout: 30000 }).catch(() => { }); await sleep(400);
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
  } catch (e) { C.check('DE..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('DE--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
