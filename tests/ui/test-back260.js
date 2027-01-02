// (2.6.0, feature/history-260, D-272) the way back in the history: H1 to H3 and the sum touched.
//   B11 H1: the edit of #1 left by touching #2: one tap brings back the line, what was typed, its selection and the steps of ↶; what was being typed below before is there after Cancel   B12 also after = in #2; not after #1 was replaced; ✕ takes it away; the line deleted: a new line
//   B21 H2: #2 of the field out of date: one tap shows that line among 300 and one brings back the place and the field as it was; ans too; a good line: nothing   B31 H3: after Select of the lines found, one tap for the same search; gone with the wide history and with other words
//   B41 the sum touched puts it in, also of a number kept from a tool; units that do not match: the reason and the sum of each part (SCREENS 12), nothing put in   B51 10 languages, 320 px and 360 px with letters of 200 %: nothing wider than the screen, buttons of 48 px
// Run: node tests/ui/test-back260.js http://127.0.0.1:PORT/   (SHOTS=folder: with pictures)
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877), SHOTS = process.env.SHOTS || '';
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('B2');
const now = Date.now(), STALE = [{ type: 'warning', text: 'A line above was edited: this answer may be out of date', stale: true }];
const row = (n, expr, result, more) => Object.assign({ n, expr, result, input: result, t: now - 36e5 + n, base: 10, angle: 'rad', msgs: [] }, more);
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];
(async () => {
  const b = await chromium.launch();
  const start = async (list, o = {}) => {
    const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, tz: 'Asia/Tokyo', store: { histno: list.length, history: list, hedittip: true } }, o)), p = H.page;
    await sleep(400);
    const T = { H, p,
      type: (t, a, z) => p.evaluate(([t, a, z]) => { const e = document.getElementById('expr'); e.value = t; e.setSelectionRange(a === null ? t.length : a, z === null ? t.length : z); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [t, a === undefined ? null : a, z === undefined ? null : z]),
      line: (n) => p.locator('#history .h-item').nth(n - 1),
      see: () => p.evaluate(() => { const r = document.getElementById('hist-back'), e = document.getElementById('expr'), E = document.getElementById('hist-edit'); return { row: r.hidden ? '' : r.querySelector('.hedit-t').textContent, go: r.hidden ? '' : r.querySelector('.hfrom-edit').textContent, v: e.value, s: e.selectionStart, e: e.selectionEnd, edit: E.hidden ? '' : E.querySelector('.hedit-t').textContent }; }),
      // touched: the expression of line n, until it is the one edited
      // (again when it was missed: on a low screen with large letters the history has room for one line, and is still moving when it is touched)
      edit: async (n) => { for (let k = 0; ; k++) { await T.line(n).locator('.h-expr').tap(); try { await p.waitForFunction((n) => { const E = document.getElementById('hist-edit'); return !E.hidden && E.querySelector('.hedit-t').textContent === '#' + n; }, n, { timeout: 3000 }); break; } catch (e) { if (k === 4) throw e; } } await sleep(300); },
      put: async () => { await p.locator('.hedit-put').tap(); await p.waitForFunction(() => document.getElementById('hist-edit').hidden, null, { timeout: 20000 }); await sleep(400); },
      go: async () => { await p.locator('#hist-back .hfrom-edit').tap(); await sleep(500); },
      pic: async (name) => { if (SHOTS) await p.screenshot({ path: SHOTS + '/' + name + '.png' }); } };
    return T;
  };
  try {
    // ---- H1
    const L = [row(1, '11+22', '33'), row(2, '12+34', '46'), row(3, '5*6', '30')];
    let t = await start(L); await t.type('12345'); await t.edit(1); await t.type('11+229', 2, 4); await sleep(300);
    await t.edit(2); const a = await t.see(); await t.pic('h1');
    await t.go(); const a2 = await t.see(); await t.p.evaluate(() => QC.steps.step(true)); await sleep(200); const a3 = await t.see();
    await t.p.locator('.hedit-cancel').tap(); await sleep(400); const a4 = await t.see();
    C.check('B11', 'the edit left comes back with one tap', a.edit === '#2' && a.v === '12+34' && a.row === 'Draft of #1: 11+229' && a.go === 'Back' && a2.edit === '#1' && a2.v === '11+229' && a2.s === 2 && a2.e === 4 && !a2.row && a3.edit === '#1' && a3.v === '11+22' && a4.v === '12345' && !a4.edit && !a4.row, [a, a2, a3, a4]);
    await t.H.ctx.close();
    t = await start(L); const leave = async () => { await t.edit(1); await t.type('11+229'); await sleep(200); await t.edit(2); };
    await leave(); await t.type('12+35'); await t.put(); const c1 = await t.see(); await t.go(); const c2 = await t.see();
    await t.put(); const c3 = await t.see(), kept = await t.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).slice(0, 2).map((x) => x._h.result));
    await t.edit(1); await t.type('1+1'); await t.edit(2); const c4 = await t.see(); await t.p.locator('#hist-back .hedit-x').tap(); await sleep(300); const c5 = await t.see();
    C.check('B12', 'after = in the other line; not when its line was replaced; ✕', c1.row === 'Draft of #1: 11+229' && !c1.edit && c2.edit === '#1' && c2.v === '11+229' && !c3.row && kept.join() === '240,47' && c4.row === 'Draft of #1: 1+1' && !c5.row && c5.edit === '#2' && c5.v === '12+35', [c1, c2, c3, kept, c4, c5]);
    await t.H.ctx.close();
    t = await start(L); await leave(); await t.p.evaluate(() => window.qalcBack()); await sleep(300); await t.line(1).locator('.h-more').tap(); await sleep(500); await t.p.evaluate(() => document.querySelector('#sheet.open [data-key="del"], #sheet.open [data-key="delete"]').click()); await sleep(700);
    await t.type('7'); const d1 = await t.see(); await t.go(); const d2 = await t.see();
    C.check('B12', 'its line deleted: what was typed is a new line', d1.go === 'New line' && d2.v === '11+229' && !d2.edit && !d2.row, [d1, d2]); await t.H.ctx.close();
    // ---- H2
    const many = Array.from({ length: 300 }, (_, i) => (i === 1 ? row(2, '#1+1', '3', { msgs: STALE }) : row(i + 1, String(i) + '+1', String(i + 1)))); many[299] = row(300, '2+3', '5', { msgs: STALE });
    t = await start(many); await t.type('7+#3'); await sleep(200); const e0 = await t.see(); await t.type('#2+1', 1); await sleep(300); const e1 = await t.see(); await t.pic('h2');
    const seen = () => t.p.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item')).find((x) => x._h.n === 2), b = document.getElementById('history').getBoundingClientRect(), r = it ? it.getBoundingClientRect() : { top: -1e9, bottom: -1e9 }; return r.top >= b.top - 1 && r.bottom <= b.bottom + 1; });
    const end = () => t.p.evaluate(() => { const h = document.getElementById('history'); return Math.round(h.scrollHeight - h.scrollTop - h.clientHeight); });
    const s0 = [await seen(), await end()]; await t.go(); await sleep(500); const e2 = await t.see(), s1 = await seen(); await t.pic('h2-line'); await t.go(); const e3 = await t.see(), s2 = [await seen(), await end()];
    await t.type('ans*2'); await sleep(200); const e4 = await t.see(); await t.p.locator('#hist-back .hedit-x').tap(); await t.type('ans*21'); await sleep(200); const e5 = await t.see(); await t.type(''); await t.type('ans'); await sleep(200); const e6 = await t.see();
    C.check('B21', 'the line out of date shown, and back', !e0.row && e1.row === '⚠ #2 (3) may be out of date' && e1.go === 'Show the line' && !s0[0] && s1 && e2.go === 'Back' && e3.go === 'Show the line' && !s2[0] && Math.abs(s2[1] - s0[1]) <= 24 && [e2, e3].every((x) => x.v === '#2+1' && x.s === 1) && /#300 \(5\)/.test(e4.row) && !e5.row && !!e6.row, [e0, e1, s0, e2, s1, e3, s2, e4, e5, e6]);
    await t.H.ctx.close();
    // ---- H3
    const R = [row(1, '800+50', '850', { note: 'rent' }), row(2, '3*4', '12'), row(3, '900+50', '950', { note: 'rent' })];
    t = await start(R); const again = () => t.p.evaluate(() => { const e = document.querySelector('.hs-again'); return { on: !e.hidden && e.offsetWidth > 0, text: e.textContent, q: document.querySelector('.hs-input').value, lines: Array.from(document.querySelectorAll('#history .h-item')).filter((x) => !x.hidden).length, h: e.offsetHeight }; });
    await t.p.evaluate(() => QC.wide.open()); await sleep(300); await t.p.locator('.hs-input').fill('rent'); await sleep(200); await t.p.locator('.hs-sel').tap(); await sleep(900); const f0 = await t.p.evaluate(() => document.querySelector('.hs-info').textContent);
    await t.p.locator('.hs-btns .primary').tap(); await sleep(300); const f1 = await again(); await t.pic('h3'); await t.p.locator('.hs-again').tap(); await sleep(300); const f2 = await again();
    await t.p.locator('.hs-sel').tap(); await sleep(500); await t.p.locator('.hs-btns .primary').tap(); await sleep(200); await t.p.locator('.hs-input').fill('9'); await sleep(200); const f3 = await again(); await t.p.locator('.hs-sel').tap(); await sleep(300); await t.p.locator('.hs-btns .primary').tap(); await sleep(200);
    await t.p.evaluate(() => { QC.wide.close(); }); await sleep(200); await t.p.evaluate(() => { QC.wide.open(); }); await sleep(300); const f4 = await again();
    C.check('B31', 'the search of before with one tap', /1,?800/.test(f0) && f1.on && f1.text === 'Back to the search “rent”' && f1.lines === 3 && f1.h >= 48 && !f2.on && f2.q === 'rent' && f2.lines === 2 && !f3.on && !f4.on && f4.lines === 3, [f0, f1, f2, f3, f4]); await t.H.ctx.close();
    // ---- the sum
    const pick = async (list, o) => { t = await start(list, o); await t.line(1).locator('.h-more').tap(); await sleep(400); await t.p.evaluate(() => document.querySelector('#sheet.open [data-key="select"]').click()); await sleep(400); for (let k = 2; k <= list.length; k++) { await t.line(k).tap(); await sleep(250); } await sleep(1000); };
    const tool = { n: 3, tool: 'mc', icon: '🎲', tin: 'n', expr: '', result: 'about 3.5', input: '3.5', noans: true, state: null, t: now, base: 10, angle: 'rad', msgs: [] };
    await pick([row(1, '1+1', '2'), row(2, '2*5', '10'), tool]); await t.pic('sum'); const g0 = await t.p.evaluate(() => document.querySelector('.hs-total').textContent); await t.p.locator('.hs-total').tap(); await sleep(1200); const g1 = await t.see(), g2 = await t.p.evaluate(() => document.getElementById('preview').textContent); await t.H.ctx.close();
    await pick([row(1, '5 km', '5 km', { units: 'm', prec: 15 }), row(2, '3 kg', '3 kg', { units: 'kg', prec: 15 })]); const g3 = await t.p.evaluate(() => [!!document.querySelector('.hs-total'), document.querySelector('.hs-info').textContent, document.getElementById('expr').value]); await t.H.ctx.close();
    C.check('B41', 'the sum touched is put in; its reason where it cannot', /15\.5/.test(g0) && g1.v === '#1 + #2 + #3' && /15\.5/.test(g2) && /do not match.*Sum= 5 km.*Sum= 3 kg/.test(g3[1].replace(/\s+/g, ' ')) && !g3[2], [g0, g1, g2, g3]);
    // ---- the languages
    const m = [], W = [row(1, '11+22', '33'), row(2, '#1+1', '30', { msgs: STALE }), row(3, '5*6', '30', { note: 'x' })];
    for (const lang of LANGS) for (const o of [{ w: 320, h: 640 }, { w: 360, h: 780, big: 2 }]) {
      t = await start(W, Object.assign({ lang }, o));
      const fit = (sel) => t.p.evaluate((sel) => { const r = document.querySelector(sel), q = r.getBoundingClientRect(), k = Array.from(r.querySelectorAll('button')).concat(r.matches('button') ? [r] : []).map((x) => x.getBoundingClientRect()); return { ok: q.width > 0 && q.left >= 0 && q.right <= innerWidth + 1 && r.scrollWidth <= r.clientWidth + 1 && k.every((x) => x.height >= 47 && x.width >= 47 && x.right <= innerWidth + 1) && document.documentElement.scrollWidth <= innerWidth, high: Math.round(q.height), text: r.textContent, keys: k.map((x) => [Math.round(x.width), Math.round(x.height)]) }; }, sel);
      const name = lang + '-' + o.w + (o.big ? '-200' : '');
      await t.edit(1); await t.type('11+229'); await t.edit(2); const x1 = await fit('#hist-back'); await t.pic('draft-' + name); await t.p.locator('#hist-back .hedit-x').tap();
      await t.p.locator('.hedit-cancel').tap(); await sleep(200); await t.type('#2*3'); await sleep(300); const x2 = await fit('#hist-back'); await t.pic('old-' + name); await t.type('');
      await t.p.evaluate(() => QC.wide.open()); await sleep(200); await t.p.locator('.hs-input').fill('3'); await sleep(200); await t.p.locator('.hs-sel').tap(); await sleep(500); await t.p.locator('.hs-btns .primary').tap(); await sleep(300); const x3 = await fit('.hs-again'); await t.pic('again-' + name);
      m.push([name, x1.ok && x2.ok && x3.ok, x1, x2, x3]); await t.H.ctx.close();
    }
    C.check('B51', '10 languages at 320 px and with letters of 200 %', m.every((x) => x[1]), m.filter((x) => !x[1]));
  } catch (e) { C.check('B99', 'the test ran to its end', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('B98', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
