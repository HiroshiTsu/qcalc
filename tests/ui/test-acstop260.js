// QCalc 2.6.0 (feature/ac-stop-260): a long calculation is stopped with AC, with the engine and real presses:
//   AS01 = : AC while "Calculating…" is there: "The calculation was stopped" within 0.5 s, the expression stays, no line comes later; AC once more empties the field
//   AS02 the next calculation works at once, with ans and the names made with := (variables, a function that uses another, a name of a unit), which the new engine did not have
//   AS03 what was pressed while it was worked out is let go   AS04 AC right after = of a quick one empties the field, and the line is there, as before; of a long one: AC again stops it
//   AS05 the preview: AC empties the field with no word, and the next answer is there at once
//   AS06 the table of values: stopped in the middle, no row is asked for any more, and no row says "no real value"; then it is made whole again
//   AS07 a graph: AC of its keys; the formula stays, nothing is drawn later; "Draw" draws again   AS08 with no keys in sight: a tap on "Calculating… 2 s (tap here to stop)"
//   AS09 a tool that says nothing while it works, with no AC: a toast with "Stop"; it goes by itself when the answer is there
//   AS12 AC, 8 + 1 =: a new calculation, with no second AC (the textbook input too); AC and + goes on from what stayed
//   AS10 an engine that the phone ended meanwhile: the names are there   AS11 in the 10 languages, and Esc of a keyboard   AS--  no page errors
//   AS13 Stop while the lines below an edit are worked out again: they keep their answers, with the note, and the names are there
//   AS14 a tool that is stopped says that, and not that what was typed is wrong ("Ts: a time (6 min)" of 6 min)
//   AS15 the first = after the start waits behind the lists of the functions: with AC its line is there all the same, and what is typed next is new
//   AS16 a graph that was closed while it was worked out: nothing says "Calculating…" on the next screen, the next = is there at once (it waited until the graph was done), and the graph is
//        drawn when it is opened again; a graph that nothing else had to wait for is done by then
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-acstop260.js [--do 1,2,…]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const S = require('./lib-ui-screens.js'), { startLines } = require('./lib-histline.js');
const BASE = ARGS.base(8878), DO = ARGS.opt('do', '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16').split(','), C = counter('AS');
const SLOW = 'sum(1/x^3, 1, 9000000)', LINE = 'sum(1/n^x, 1, 30000, n)';
(async () => {
  const b = await chromium.launch(), part = async (n, name, run) => { if (!DO.includes(n)) return; try { const [ok, d] = await run(); C.check('AS' + n.padStart(2, '0'), name, ok, d); } catch (e) { C.check('AS' + n.padStart(2, '0'), name, false, String(e.stack).slice(0, 500)); } };
  const page = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, pro: 'all', settings: { natural: false } }, o)); await sleep(700);
    // (what goes to the engine, and how often it is ended)
    await H.page.evaluate(() => { const D = window.QalcDev, s = D.send, c = D.cancel; window.SENT = []; D.send = (l) => { window.SENT.push(JSON.parse(l)); return s.call(D, l); }; D.cancel = () => { window.SENT.push('stop'); return c.call(D); }; });
    return H; };
  const lines = async (H) => ((await H.kept(['history'])).history || []).sort((a, c) => a.n - c.n).map((h) => h.expr + ' = ' + String(h.result).slice(0, 40));
  const now = (H) => H.page.evaluate(() => { const t = document.getElementById('toast'), q = (i) => document.getElementById(i); return { v: q('expr').value, p: q('preview').textContent, msg: q('msg').textContent, toast: t.classList.contains('show') ? t.textContent : '' }; });
  const until = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return Date.now() - t; await sleep(10); } return -1; };
  const fill = async (H, e, ms) => { await H.page.locator('#expr').fill(e); await sleep(ms === undefined ? 300 : ms); };
  // = : until a line more, or a message
  const eq = async (H, e) => { const was = (await lines(H)).length; await fill(H, e); await H.page.locator('#expr').press('Enter'); const ms = await until(async () => (await lines(H)).length > was || (await now(H)).msg, 15000); return { ms, last: (await lines(H)).pop(), msg: (await now(H)).msg }; };
  // the key on top with this text, pressed as a finger does
  const key = async (H, text) => { const k = H.page.locator('.key').filter({ hasText: new RegExp('^' + text + '$'), visible: true }).last(); await k.click({ timeout: 5000 }); };
  const begin = async (H, e) => { await fill(H, e, 2300); await H.page.locator('#expr').press('Enter'); await sleep(1300); }; // (its preview over first: 1.5 s)
  // (the engine made slow: what it is asked is held back)
  const slowed = (H) => H.page.evaluate(() => { const D = window.QalcDev, s = D.send, c = D.cancel, B = window.QalcBridge; window.HELD = []; D.send = (l) => { if (window.HELD && /"cmd":"calc"/.test(l)) window.HELD.push(l); else s.call(D, l); };
    D.cancel = () => { const l = window.HELD && window.HELD.shift(); if (!l) { c.call(D); return; } setTimeout(() => B.receiveText(JSON.stringify({ id: JSON.parse(l).id, ok: false, code: 'cancelled', error: 'The calculation was stopped' })), 20); };
    window.GO = () => { const h = window.HELD; window.HELD = null; for (const l of h) s.call(D, l); window.HELD = []; }; });
  const SAID = 'The calculation was stopped';
  await part('1', '= and AC', async () => {
    const H = await page({}); await eq(H, '5'); await begin(H, SLOW); const during = await now(H), t0 = Date.now(); await key(H, 'AC');
    await until(async () => (await now(H)).msg === SAID, 5000); const ms = (await now(H)).msg === SAID ? Date.now() - t0 : -1, then = await now(H); await sleep(3000);
    const ls = await lines(H), later = await now(H); await key(H, 'AC'); await sleep(200); const empty = await now(H); await H.ctx.close();
    return [/^Calculating/.test(during.p) && ms >= 0 && ms <= 500 && then.v === SLOW && ls.join() === '5 = 5' && later.v === SLOW && later.msg === SAID && !later.p && empty.v === '', { ms, during: during.p, then, ls, later, empty: empty.v }];
  });
  await part('2', 'the next calculation, with ans and the names', async () => {
    const H = await page({}); for (const e of ['a := 7', 'f(x) := x^2', 'g(t) := f(t) + a', 'm := 1/3', 's := 5 cm', '20']) await eq(H, e);
    await eq(H, 'g(1)'); await eq(H, '20'); await begin(H, SLOW); await key(H, 'AC'); await until(async () => (await now(H)).msg === SAID, 5000);
    const r = await eq(H, 'g(3) + ans'), m = await eq(H, 'm × 3'), s = await eq(H, 's × 2'), a = await eq(H, '5 a');
    const kept = await H.page.evaluate(() => window.SENT.filter((q) => q.expr && / := /.test(q.expr) && q.timeout === 3000).length); await H.ctx.close();
    return [r.last === 'g(3) + ans = 36' && r.ms < 4000 && m.last === 'm × 3 = 1' && /= 10 cm$/.test(s.last) && a.last === '5 a = 35' && kept === 5, { r, m, s, a, kept }];
  });
  await part('3', 'the keys pressed meanwhile', async () => {
    const H = await page({}); await begin(H, SLOW); await key(H, '7'); await key(H, '8'); await key(H, 'AC'); const ms = await until(async () => (await now(H)).msg === SAID, 5000); await sleep(800); const then = await now(H); await H.ctx.close();
    return [ms >= 0 && ms <= 500 && then.v === SLOW, { ms, then }];
  });
  await part('4', 'AC right after =', async () => {
    const H = await page({}); await fill(H, '2 + 2', 400); await H.page.locator('#expr').press('Enter'); await sleep(60); await key(H, 'AC'); await sleep(900); const quick = [await now(H), await lines(H)];
    await fill(H, SLOW, 2300); await H.page.locator('#expr').press('Enter'); await sleep(40); await key(H, 'AC'); await sleep(250); const early = await now(H); await sleep(900); await key(H, 'AC');
    const ms = await until(async () => (await now(H)).msg === SAID, 5000); await sleep(1500); const ls = await lines(H); await H.ctx.close();
    return [quick[0].v === '' && !quick[0].msg && quick[1].join() === '2 + 2 = 4' && early.v === '' && ms >= 0 && ms <= 500 && ls.length === 1, { quick, early, ms, ls }];
  });
  await part('12', 'AC, and then a new calculation', async () => {
    const out = [];
    for (const natural of [false, true]) {
      const H = await page({ settings: { natural } }), type = async (l) => { for (const k of l) await key(H, k); };
      const slow = async () => { if (natural) { await H.page.evaluate((e) => { const x = document.getElementById('expr'); x.value = e; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, SLOW); await sleep(2300); await key(H, '='); await sleep(1300); } else await begin(H, SLOW); };
      await slow(); await type(['AC', '8', '\\+', '1']); await sleep(400); const one = (await now(H)).v.replace(/\s/g, ''); await key(H, '='); await sleep(900);
      await slow(); await type(['AC', '\\+', '1']); await sleep(300); const two = (await now(H)).v.replace(/\s/g, ''); await slow(); await key(H, 'AC'); await sleep(300); const stays = (await now(H)).v.replace(/\s/g, '');
      out.push({ natural, one, two, stays, ls: await lines(H) }); await H.ctx.close();
    }
    return [out.every((o) => o.one === '8+1' && o.two.endsWith(')+1') && /^sum\(1\/x/.test(o.stays) && o.ls.length === 1 && / = 9$/.test(o.ls[0])), out];
  });
  await part('5', 'the preview', async () => {
    const H = await page({}); await eq(H, 'a := 7'); await sleep(4000); await fill(H, SLOW, 800); await key(H, 'AC'); await sleep(50); const then = await now(H), stopped = await H.page.evaluate(() => window.SENT.includes('stop')); await H.page.locator('#expr').fill('a + 1');
    const ms = await until(async () => /=.8$/.test((await now(H)).p), 5000), end = await now(H), sent = await H.page.evaluate(() => window.SENT.slice(-6).map((q) => q.expr || q.cmd || q)); await H.ctx.close();
    return [then.v === '' && !then.msg && !then.toast.includes('stopped') && stopped && ms >= 0 && ms < 1500, { then, stopped, ms, end, sent }];
  });
  const asked = (H) => H.page.evaluate(() => window.SENT.filter((q) => /^(calc|plot|plot3d)$/.test(q.cmd)).length);
  const panel = (H) => H.page.evaluate(() => (Array.from(document.querySelectorAll('.panel.open')).pop() || { innerText: '' }).innerText.replace(/\s+/g, ' '));
  await part('6', 'the table of values', async () => {
    const H = await page({}); await eq(H, 'x^2 + 1'); await S.tap(H.page, '.h-steps [data-step="vtable"]', -1, true); await H.page.waitForFunction(() => /11 rows/.test((document.querySelector('.vt-status') || {}).textContent || ''), null, { timeout: 20000 });
    const f = H.page.locator('.vt-fields textarea, .vt-fields input').first(); await f.click(); await f.fill('totient(10^30 + x)'); await sleep(2200); await key(H, 'AC'); await sleep(400);
    const t = () => H.page.evaluate(() => ({ status: document.querySelector('.vt-status').textContent, rows: Array.from(document.querySelectorAll('.vt-wrap tbody tr')).map((r) => r.innerText.replace(/\s+/g, ' ')), f: document.querySelector('.vt-fields textarea, .vt-fields input').value }));
    const then = await t(), n = await asked(H); await sleep(2500); const more = (await asked(H)) - n, later = await t();
    await f.fill('x^2'); await H.page.waitForFunction(() => /11 rows/.test(document.querySelector('.vt-status').textContent), null, { timeout: 20000 }); const again = await t(); await H.ctx.close();
    return [then.status === SAID && more === 0 && later.status === SAID && !later.rows.some((r) => /—|…/.test(r)) && then.f === 'totient(10^30 + x)' && again.rows.length === 11, { then, more, later, again: again.rows.length }];
  });
  const graph = async (H) => { await fill(H, LINE, 300); await H.page.locator('#plotbtn').click(); await sleep(2600); };
  await part('7', 'a graph, AC of its keys', async () => {
    const H = await page({}); await fill(H, LINE, 300); await H.page.locator('#plotbtn').click(); await sleep(500); const f = H.page.locator('.panel.open textarea').first(); await f.click(); await sleep(900); await key(H, 'AC'); await sleep(300);
    const then = [await f.inputValue(), await panel(H), (await now(H)).toast], n = await asked(H); await sleep(2500); const later = await panel(H), more = (await asked(H)) - n;
    await f.fill('x^2'); await key(H, 'Draw'); const ok = await until(async () => /x\^2|x²/.test(await H.page.evaluate(() => (document.querySelector('.panel.open .plot-legend, .panel.open .legend') || { textContent: '' }).textContent)), 8000), end = await panel(H); await H.ctx.close();
    return [then[0] === LINE && then[1].includes(SAID) && then[2] === SAID && later.includes(SAID) && more === 0 && !end.includes(SAID) && !/Calculating/.test(end), { f: then[0], toast: then[2], in: then[1].includes(SAID), later: later.includes(SAID), more, ok, end: end.slice(0, 200) }];
  });
  await part('8', 'a graph, with no keys in sight', async () => {
    const H = await page({}); await graph(H); const n = H.page.locator('.panel.open [data-stop]').filter({ visible: true }).first(), words = await n.textContent(); await n.click(); const ms = await until(async () => (await panel(H)).includes(SAID), 3000); // text-ok: the words of the button, compared, not looked for
    await sleep(1500); const later = await panel(H); await H.ctx.close();
    return [/^Calculating… \d+ s \(tap here to stop\)$/.test(words) && ms >= 0 && ms <= 500 && later.includes(SAID), { words, ms, later: later.slice(0, 200) }];
  });
  await part('9', 'a tool that says nothing while it works', async () => {
    const H = await page({ settings: { natural: false, auto_rates: false } }); await S.tool(H.page, 'ntheory'); await sleep(4500); // (its lists are read first)
    await slowed(H);
    const f = H.page.locator('.panel.open input[type=text], .panel.open textarea, .panel.open input:not([type])').filter({ visible: true }).first(); await f.fill('123 × 456 + 1'); await sleep(2400);
    const t1 = (await now(H)).toast; await H.page.evaluate(() => window.GO()); await sleep(900); const gone = (await now(H)).toast;
    await f.fill('123 × 456 + 2'); await sleep(2400); const t2 = (await now(H)).toast; await H.page.locator('#toast button').click(); await sleep(400); const said = (await now(H)).toast, held = await H.page.evaluate(() => window.HELD.length), v = await f.inputValue(); await H.ctx.close();
    return [t1 === 'Calculating…Stop' && gone === '' && t2 === t1 && said === SAID && held === 0 && v === '123 × 456 + 2', { t1, gone, t2, said, held, v }];
  });
  await part('10', 'an engine that the phone ended meanwhile', async () => {
    const H = await page({}); for (const e of ['a := 7', 'f(x) := x^2 + a', '6']) await eq(H, e);
    await H.page.evaluate(() => fetch('__dev/engine-end?kept=1&sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' })); await sleep(600);
    const r = await eq(H, 'f(3) + ans'), two = await eq(H, 'ans2 + 0'), l = (await lines(H)).length; await H.ctx.close();
    return [r.last === 'f(3) + ans = 22' && two.last === 'ans2 + 0 = 6' && l === 5, { r, two, l }];
  });
  await part('11', 'the 10 languages, and Esc', async () => {
    const bad = [], seen = new Set();
    for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
      const H = await page({ lang }); await eq(H, '5'); /* (the lists of the functions read) */ await begin(H, SLOW); const p = (await now(H)).p; await H.page.keyboard.press('Escape'); const ms = await until(async () => (await now(H)).msg, 3000), then = await now(H);
      if (ms < 0 || ms > 500 || then.v.replace(/\s/g, '').length !== SLOW.replace(/\s/g, '').length || !/\d/.test(p) || (lang !== 'en' && then.msg === SAID)) bad.push([lang, ms, p, then]);
      seen.add(then.msg); await H.ctx.close();
    }
    return [!bad.length && seen.size === 10, { bad, seen: Array.from(seen) }];
  });
  await part('13', 'Stop, while the lines below an edit are worked out again', async () => {
    const L = await startLines(b, BASE, C); for (const t of ['3', 'k := 5', 'sum(1/x^3, 1, 1000 × #1)', '#3 + k', 'k × 2']) await L.line(t);
    const was = await L.lines(), edited = L.edit(1, '9000'); await until(async () => (await now(L.H)).toast.includes('Working out the lines below again'), 15000); await sleep(1200); const t0 = Date.now(); await L.tap('^Stop$'); await until(async () => !(await now(L.H)).toast.includes('Working out the lines below again'), 15000); const ms = Date.now() - t0, said = (await now(L.H)).toast; await edited;
    const is = await L.lines(), stale = ((await L.H.kept(['history'])).history || []).map((h) => (h.msgs || []).some((m) => m.stale)), k = await L.line('k + 1'); await L.H.ctx.close();
    return [is[0][2] === '9000' && is[2][2] === was[2][2] && is[3][2] === was[3][2] && stale[2] && k === '6' && ms < 5000, { is, stale, k, ms, said }];
  });
  await part('14', 'a tool that is stopped says that, not that what was typed is wrong', async () => {
    const H = await page({ settings: { natural: false, auto_rates: false } }); await S.tool(H.page, 'sysperf'); await sleep(2500); await slowed(H);
    const f = H.page.locator('.panel.open input').nth(1); await f.fill('7/h'); await sleep(2400); await H.page.locator('#toast button').click(); await sleep(500);
    const t = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText), v = await f.inputValue(); await H.ctx.close();
    return [t.includes(SAID) && !/Ts: a time|Not understood/.test(t) && v === '7/h', { v, t: t.replace(/\s+/g, ' ').slice(300, 700) }];
  });
  await part('15', 'the first = after the start, behind the lists of the functions', async () => {
    const H = await page({}); await H.page.evaluate(() => { const D = window.QalcDev, s = D.send; window.LATE = []; D.send = (l) => { if (window.LATE && (window.LATE.length || /"cmd":"catalog"/.test(l))) { if (!window.LATE.length) setTimeout(() => { const q = window.LATE; window.LATE = null; for (const x of q) s.call(D, x); }, 2500); window.LATE.push(l); } else s.call(D, l); }; });
    await fill(H, '8×5', 700); await H.page.locator('#expr').press('Enter'); await sleep(1100); const held = await H.page.evaluate(() => window.LATE && window.LATE.length); await key(H, 'AC'); await until(async () => (await lines(H)).length > 0, 8000); const ls = await lines(H), msg = (await now(H)).msg; await sleep(300); await key(H, '2'); await sleep(200); const then = await now(H); await H.ctx.close();
    return [held > 0 && !msg && ls.join() === '8×5 = 40' && then.v === '2', { held, msg, then, ls }];
  });
  await part('16', 'a graph left while it is worked out', async () => {
    const H = await page({}), p = H.page, back = () => p.locator('.panel.open .icon-btn').first().click(), drawn = async () => { const t = await panel(H); return /to/.test(t) && !/Calculating/.test(t); };
    await eq(H, '1 + 1'); await graph(H); await back(); await sleep(900); const said = await now(H), at = Date.now();
    const r = await eq(H, '2 + 3'), ms = Date.now() - at, stops = (await p.evaluate(() => window.SENT)).filter((x) => x === 'stop').length;
    await fill(H, 'x^2', 300); await p.locator('#plotbtn').click(); const again = await until(drawn, 15000), text = await panel(H); await back(); await sleep(700);
    // (and one that nothing waits for: not stopped)
    await fill(H, 'sum(1/n^x, 1, 3000, n)', 300); const n0 = (await p.evaluate(() => window.SENT)).length; await p.locator('#plotbtn').click(); await sleep(300); await back(); await sleep(6000);
    const quiet = (await p.evaluate((k) => window.SENT.slice(k), n0)).filter((x) => x === 'stop').length, l = await lines(H); await H.ctx.close();
    return [!/Calculating/.test(said.toast + said.p) && r.ms >= 0 && ms < 3500 && stops === 1 && l.length === 2 && l[1] === '2 + 3 = 5' && again >= 0 && !text.includes(SAID) && quiet === 0, { said, ms, r, stops, again, quiet, text: text.slice(0, 160), l }];
  });
  C.check('AS--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
