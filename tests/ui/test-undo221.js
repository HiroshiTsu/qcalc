// QCalc 2.2.1 (refactor/undo-221, R14): every "Undo" of a message has the one form of core/src/undo.ts. The same questions to each place:
//   A Undo at once: what was there before     B something else done to it meanwhile: that stays, and it is said (or kept by the place itself)
//   C the app opened again: the change stays, whole, and no Undo of it is offered     D tapped twice: once     E pressed while a calculation goes on
// Usage: BASE=http://127.0.0.1:PORT/ node tests/ui/test-undo221.js [place …]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('UU'), ONLY = ARGS.words();
const CHANGED = 't.could-not-undo-something.ee89d4';
const J = (t) => { const k = t && (t.charCodeAt(0) === 1 ? JSON.parse(t.slice(t.indexOf('\u0001', 2) + 1)) : JSON.parse(t)); return k && k.t || k; };
const key = async (H, k) => J(await H.page.evaluate((k) => localStorage.getItem(k), k));
const defs = async (H) => { const d = await H.defs(); return (d.variables || []).map((v) => v.name + '=' + v.value).concat((d.functions || []).map((f) => f.name + '=' + f.expr.replace(/[()\s]/g, ''))).sort().join(' '); };
const lines = async (H) => (await H.lines()).map((h) => '#' + h.n + ' ' + h.expr + '=' + h.result).join(' | ');
const row = (H, name, act) => H.page.evaluate(async ([name, act]) => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); document.querySelector('.dv-row[data-name="' + name + '"] .dv-more').click(); await wait(400); document.querySelector('#sheet.open button[data-key="' + act + '"]').click(); await wait(400); }, [name, act]);
const answer = async (H, text) => { await H.page.evaluate(async (text) => { const i = document.querySelector('#sheet.open input, #sheet.open textarea'); i.value = text; i.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 100)); const b = document.querySelector('#sheet.open button.accent, #sheet.open button.primary') || document.querySelector('#sheet.open button'); b.click(); }, text); await sleep(900); };
const list = async (H) => { await H.page.evaluate(() => localStorage.setItem('qalc.lists.tab', JSON.stringify('defs'))); await H.menu('lists'); await sleep(900); };
const lineMenu = async (H, no, act) => {
  const at = await H.page.evaluate((no) => Array.from(document.querySelectorAll('#history .h-more')).findIndex((b) => new RegExp('#' + no + '(?!\\d)').test(b.parentElement.textContent)), no);
  await H.page.locator('#history .h-more').nth(at).tap();
  await H.page.locator('#sheet.open button[data-key="' + act + '"]').click({ timeout: 15000 });
};
const clear = (H) => H.page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); (document.querySelector('#hist-more') || document.querySelector('#btn-hist')).click(); await wait(400); document.querySelector('#sheet.open button[data-key="clear"]').click(); await wait(500); document.querySelector('#sheet.open button').click(); });
// each: before: what is there; change: with its Undo; state; meddle: something else done to it; kept: what the state then is (null: as the meddling left it)
const typeIn = async (H, sel, k, v) => { await H.page.evaluate(([sel, k, v]) => { const x = Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll(sel)[k]; x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); }, [sel, k, v]); await sleep(400); };
const PLACES = {
  'def-again': { state: defs, before: async (H) => { await H.calc('kk := 1'); }, change: async (H) => { await H.calc('kk := 2'); }, meddle: (H) => H.raw7() },
  'def-new': { state: defs, before: async () => {}, change: async (H) => { await H.calc('kk := 2'); } },
  'def-value': { state: defs, before: async (H) => { await H.calc('kk := 1'); await list(H); }, change: async (H) => { await row(H, 'kk', 'val'); await answer(H, '5'); }, meddle: (H) => H.raw7() },
  'def-name': { state: defs, before: async (H) => { await H.calc('kk := 1'); await list(H); }, change: async (H) => { await row(H, 'kk', 'ren'); await answer(H, 'kq'); }, meddle: (H) => H.raw7('kq') },
  'def-delete': { state: defs, before: async (H) => { await H.calc('kk := 1'); await list(H); }, change: async (H) => { await row(H, 'kk', 'del'); await sleep(600); }, meddle: (H) => H.raw7() },
  'line-edit': { state: lines, before: async (H) => { await H.calc('1+1'); await H.calc('#1 + 1'); await H.calc('5'); }, change: async (H) => { await lineMenu(H, 1, 'edit'); await H.page.waitForFunction(() => document.querySelector('.h-item.editing')); await H.page.fill('#expr', '3+3'); await sleep(300); await H.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await H.page.locator('#sheet.open button').first().click({ timeout: 8000 }); }, meddle: async (H) => { await H.calc('9+9'); }, kept: (b) => b + ' | #4 9+9=18' }, // text-ok: the = key
  'line-delete': { state: lines, before: async (H) => { await H.calc('1+1'); await H.calc('2+2'); await H.calc('3+3'); }, change: (H) => lineMenu(H, 2, 'del'), meddle: async (H) => { await H.calc('9+9'); }, kept: (b) => b + ' | #4 9+9=18' },
  'history-clear': { state: lines, before: async (H) => { await H.calc('1+1'); await H.calc('2+2'); }, change: clear, meddle: async (H) => { await H.calc('9+9'); }, kept: (b) => b + ' | #3 9+9=18' },
  'memo-move': { state: async (H) => JSON.stringify((await key(H, 'qalc.notes')).memos.map((m) => m.lines)), store: { notes: { memos: [{ id: 1, title: 'One', lines: ['100', '#1 × 2', '5'] }], cur: 1 } }, before: async (H) => { await H.tool('memo'); await sleep(1500); },
    change: async (H) => { await H.page.evaluate(() => { document.querySelectorAll('.panel.open .note-no')[1].click(); }); await sleep(500); await H.page.evaluate((t) => { Array.from(document.querySelectorAll('#sheet.open button')).find((b) => b.textContent.trim() === t).click(); }, H.L('t.move-up.b4f57c')); }, // text-ok: the text by its id, in the language of the page
    meddle: (H) => typeIn(H, '.note-line input', 2, '55'), changed: 't.the-lines-were-changed.e09fdc' },
  'table-clear': { state: async (H) => JSON.stringify((await key(H, 'qalc.stats')).rows), store: { stats: { cols: 1, rows: [['77', ''], ['88', '']] } }, before: async (H) => { await H.tool('stats'); await sleep(2500); }, change: (H) => H.page.evaluate((t) => { Array.from(document.querySelectorAll('.panel.open button')).find((b) => b.getAttribute('aria-label') === t).click(); }, H.L('t.clear-the-table.de65dd')) },
  'graph-kind': { state: (H) => H.page.evaluate(() => document.querySelector('.panel.open textarea').value), before: async (H) => { await H.graph('2d'); await typeIn(H, 'textarea', 0, 'x^3'); await sleep(300); }, change: (H) => H.page.evaluate(() => document.querySelectorAll('.panel.open .plot-kinds button')[3].click()), kept: false },
  'lines-added': { state: lines, before: async (H) => { await H.calc('1+1'); }, change: async (H) => { await H.readCsv('date,expression,result\n2026-12-20 10:00,5+5,10\n2026-12-20 10:01,6+6,12\n'); }, meddle: async (H) => { await H.calc('9+9'); }, kept: (b) => b + ' | #4 9+9=18' }
};
(async () => {
  const browser = await chromium.launch();
  const start = async (P) => {
    const H = await open(browser, BASE, C, P.store ? { store: P.store } : {});
    // (given another value by another way than the list: as a line of the engine)
    H.raw7 = async (n) => { await H.page.evaluate((n) => new Promise((done) => { const id = 'x' + Date.now(), B = window.QalcBridge, old = B.receiveText; B.receiveText = (l) => { if (JSON.parse(l).id === id) { B.receiveText = old; done(); } else old.call(B, l); }; (window.QalcNative || window.QalcDev).send(JSON.stringify({ id, cmd: 'define_var', name: n, value: '7', timeout: 5000 })); }), n || 'kk'); await sleep(200); };
    H.undo = async (times) => { const ok = await H.page.evaluate((times) => { const b = document.querySelector('#toast.show button'); if (!b) return false; for (let i = 0; i < times; i++) b.click(); return true; }, times || 1); await sleep(1200); return ok; };
    H.said = () => H.page.evaluate(() => document.getElementById('toast').textContent);
    await P.before(H); H.was = await P.state(H);
    // (the message of the change itself, not one of before)
    H.change = async () => { await H.page.evaluate(() => { document.getElementById('toast').textContent = ''; }); await P.change(H); await H.page.waitForFunction(() => document.querySelector('#toast.show button'), null, { timeout: 15000 }); await sleep(400); };
    return H;
  };
  for (const [name, P] of Object.entries(PLACES)) {
    if (ONLY.length && !ONLY.includes(name)) continue;
    try {
      let H = await start(P); await H.change(); const done = await P.state(H), ok = await H.undo(2), back = await P.state(H);
      C.check('UU-A', name + ': Undo (tapped twice): as it was', ok && done !== H.was && back === H.was, { was: H.was, done, back, said: await H.said() });
      await H.ctx.close();
      if (P.meddle) {
        H = await start(P); await H.change(); await P.meddle(H); const left = await P.state(H), ok2 = await H.undo(), got = await P.state(H), said = await H.said();
        C.check('UU-B', name + ': something else done meanwhile stays', ok2 && got === (P.kept ? P.kept(H.was) : left) && (!!P.kept || said === H.L(P.changed || CHANGED)), { was: H.was, left, got, said });
        await H.ctx.close();
      }
      H = await start(P); await H.change(); const c0 = await P.state(H);
      // (a slow calculation begun: Undo is pressed before its answer)
      await H.page.evaluate(() => { const e = document.getElementById('expr'); e.value = 'integrate(sin(x^3)/x, x, 1, 40) + 0.5'; e.dispatchEvent(new Event('input', { bubbles: true })); });
      const okE = await H.undo(); await sleep(2500); const e = await P.state(H);
      C.check('UU-E', name + ': Undo while a calculation goes on', okE && c0 !== H.was && e === H.was, { was: H.was, c0, e });
      await H.ctx.close();
      if (P.kept === false) continue; // (nothing of it is kept for the next start)
      H = await start(P); await H.change(); const c1 = await P.state(H); await H.page.reload(); await sleep(3500); const c2 = await P.state(H), offered = await H.page.evaluate(() => !!document.querySelector('#toast.show button'));
      C.check('UU-C', name + ': opened again: changed, whole, no Undo', c2 === c1 && !offered, { c1, c2, offered });
      await H.ctx.close();
    } catch (e) { C.check('UU..', name + ': ' + String(e && e.stack || e).slice(0, 400), false); }
  }
  C.check('UU--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
