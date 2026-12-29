// T2b of appendix C of handoff/plan/refactor-prevention-221.md (the owner's decision of 12-22: case (a) in 2.2.1). The engine reads a word it
// does not know as the known names in it (bqub is bq × ub, ansub is ans × ub: libqalculate 5.13.2, Calculator-parse.cc), which the page's
// lexer cannot read alone; the page asks the engine once when a line is kept (the command "uses") and works the lines out again with it.
// The page's own engine (dev_server):
//   EU01 ub := 10, bq := 3, bqub + 0 (30), 7, ansub + bq (73), bq + 1 (4); line 2 edited to bq := 5, "Also the lines below":
//        bqub + 0 is worked out again: 50
//   EU02 ansub + bq: 75, with the ans of its own line (7: the line above it), not the engine's ans of now (the newest line, bq + 1: 4
//        then 6; 45 or 65)
//   EU03 (a control, passes before and after) bq + 1 = 6
//   EU04 a line kept has the engine's answer with it (uses: bq and ub for bqub + 0; ans 1 for ansub + bq)
// Until the fix the page read bqub as a name of its own (bqub + 0 stayed 30) and ansub as no ans (ansub + bq, worked out again for bq,
// took the engine's ans of now).
// ((2.2.1, T2b-1 to T2b-5 of QCalc実装2's review handoff/reviews/qcalc-impl2-221b.md, the owner's decision of 12-22: all in 2.2.1)
//   EU05 5, ansπ, 7, 100; line 1 edited to 6, "Also the lines below": ansπ is 6π, and then ans + 0 is 100 (the newest line). Until the
//        fix 6: the engine's ans was left at the ans given for ansπ (T2b-1)
//   EU06 a line with no answer of the engine (an old history: the lines read back with no uses): bq edited, bqub + 0 is asked then and
//        worked out again (50). Until the fix it stayed 30, with no question about the lines below (T2b-2)
//   EU07 a question about a line that failed (no reply: timeout) is asked again later: the line then has the engine's answer. Until the
//        fix it had uses: false for good (T2b-4)
//   EU08 the question is asked with the line's settings (opts), as its calculation (T2b-5)
//   EU09 a line whose question has not been answered yet when a line above it is edited: asked then, and worked out again (71). Until
//        the fix read by the core alone (51) (T2b-3)
//   (T2b-6, the reviewer 12-22 09:14) an old history (ub := 10, bq := 3, bqub + 0, no uses), line 2 edited to bq := 5; while = waits for
//   the engine's answer about the line below:
//   EU11 99+1 typed in the field: it stays there, no question comes, the lines stay 3 and 30, and bq is still 3 in the engine
//   EU12 Cancel: no question about the lines below, the lines and bq stay
//   EU13 line 1 deleted: nothing changed (3, 30), the line is still edited with bq := 5 in the field, and = again then works (5, 50)
//   Until the fix the text typed was emptied (EU11), the question came after Cancel and its answer edited the line (EU12), and a line
//   above deleted meanwhile was not looked at (EU13)
//   EU14 (OV-1, found reading applyHistEdit again) bq := 3, bq + 1, bq + 2; line 1 edited to bq := 5 with the lines below; while line 3 is
//        worked out again (a slow answer) it is touched: its edit waits for that answer (2.3.0, NG-376), and 100 + 1 stays 101. Until OV-1
//        it went back to bq + 2 = 7
//   EU10 a line edited into ansπ: its ans is the line above it (6π, so 6π²), not the engine's ans of now; ans + 0 stays the newest line
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-engineuses221.js
const ARGS = require('../lib/testrun.cjs');
const { bare } = require('../lib/sent.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('EU');
// a line edited in place: its expression tapped, the field changed, =, and "Also the lines below" when it is asked (false: not asked)
async function edit(H, n, text) {
  const e = (await H.page.evaluateHandle((n) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n); return it && it.querySelector('.h-expr'); }, n)).asElement();
  await e.scrollIntoViewIfNeeded(); await e.click(); await sleep(800);
  await H.page.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, text);
  await sleep(1200);
  await H.page.evaluate(() => document.querySelector('#grid .key.eq').click()); // (the key = by its class, not its label)
  let asked = false;
  for (let i = 0; i < 20 && !asked; i++) { await sleep(300); asked = !!(await H.sheetKey('all')); }
  return asked;
}
// the kept lines once ok(lines) (or 20 s)
async function settle(H, ok) { let l = []; for (let i = 0; i < 40; i++) { await sleep(500); l = await H.lines(); if (ok(l) && i > 4) break; } return l; }
// until every line has the engine's answer (or 20 s: an engine under qemu)
async function answered(H, n) { let l = []; for (let i = 0; i < 80; i++) { await sleep(250); l = await H.lines(); if (l.length === n && l.every((h) => h.uses !== undefined)) break; } return l; }
// the questions "uses" sent by the page: held back (window.__holdUses), or answered with the bridge's own "no reply" (window.__failUses)
const watchUses = (H) => H.page.evaluate(() => {
  const d = window.QalcDev, send = d.send.bind(d);
  window.__held = []; window.__holdUses = false; window.__failUses = 0;
  window.__release = () => { const l = window.__held; window.__held = []; for (const x of l) send(x); };
  d.send = (line) => {
    let o = null;
    try { o = JSON.parse(line); } catch (e) { }
    if (o && o.cmd === 'uses' && window.__holdUses) { window.__held.push(line); return undefined; }
    if (o && o.cmd === 'uses' && window.__failUses > 0) {
      window.__failUses--;
      setTimeout(() => window.QalcBridge.receiveText(JSON.stringify({ id: o.id, ok: false, code: 'timeout', error: 'No reply from the calculation engine' })), 50);
      return undefined;
    }
    return send(line);
  };
});
const sorted = (o) => JSON.stringify(o && typeof o === 'object' ? Object.keys(o).sort().reduce((a, k) => { a[k] = o[k]; return a; }, {}) : o);

(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, {});
    for (const e of ['ub := 10', 'bq := 3', 'bqub + 0', '7', 'ansub + bq', 'bq + 1']) await H.calc(e);
    // (the engine asked what the lines use, 1 s after they were kept: up to 20 s for an engine under qemu)
    let kept = [];
    for (let i = 0; i < 80; i++) { await sleep(250); kept = await H.lines(); if (kept.length === 6 && kept.every((h) => h.uses !== undefined)) break; }
    const before = kept.map((h) => h.result);
    // the line edited in place: its expression tapped, the field changed, =, then the lines below worked out again (the sheet's key "all")
    const e2 = (await H.page.evaluateHandle(() => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 2); return it && it.querySelector('.h-expr'); })).asElement();
    await e2.scrollIntoViewIfNeeded(); await e2.click(); await sleep(800);
    await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = 'bq := 5'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(1200);
    await H.page.evaluate(() => document.querySelector('#grid .key.eq').click()); // (the key = by its class, not its label)
    let asked = false;
    for (let i = 0; i < 20 && !asked; i++) { await sleep(300); asked = !!(await H.sheetKey('all')); }
    let after = [];
    for (let i = 0; i < 40; i++) { await sleep(500); after = (await H.lines()).map((h) => h.result); if (after[1] === '5' && after[5] === '6' && i > 6) break; }
    C.check('EU01', 'bq := 3 edited to bq := 5, the lines below worked out again: bqub + 0 = 50', after[2] === '50', { before, after, asked });
    C.check('EU02', 'ansub + bq = 75: the ans of its own line (7), not the engine\'s ans of now', after[4] === '75', { before, after });
    C.check('EU03', 'a control: bq + 1 = 6', after[5] === '6', { after });
    const u = (h) => (h && h.uses) || {};
    C.check('EU04', 'a kept line has the engine\'s answer: bqub + 0 uses bq and ub, ansub + bq ans 1', ['bq', 'ub'].every((n) => (u(kept[2]).names || []).indexOf(n) >= 0)
      && (u(kept[4]).ans || []).indexOf(1) >= 0, { uses: kept.map((h) => h.uses) });
    // (T2b-5) the question about bqub + 0 with the settings its calculation had (sent as (bq*ub)+0 since the one parser takes the names apart itself: core/src/write.ts)
    // (2.3.1: ub, the microbarn, and bq, a becquerel in small letters, have a name of their own in the engine, ub__v)
    const its = (a) => /^bq(?:__v)?\*?ub(?:__v)?\+0$/.test(bare(a.expr)), asks = await H.asks(), q = asks.find((a) => a.cmd === 'uses' && its(a)), c = asks.find((a) => a.cmd === 'calc' && its(a) && !a.preview);
    C.check('EU08', 'the question about a line has its settings (opts), as its calculation', !!(q && c && q.opts && sorted(q.opts) === sorted(c.opts)), { uses: q, calc: c && c.opts, sent: q && c ? 0 : asks.map((a) => a.cmd + ' ' + a.expr).filter((t) => /ub/.test(t)) });
    await H.ctx.close();

    // (T2b-1, and the line edited into a hidden ans)
    const A = await open(browser, BASE, C, {});
    for (const e of ['5', 'ansπ', '7', '100']) await A.calc(e);
    await answered(A, 4);
    const askedA = await edit(A, 1, '6');
    const la = await settle(A, (l) => l[1] && /^6π/.test(l[1].result));
    const r5 = await A.calc('ans + 0');
    C.check('EU05', '5, ansπ, 7, 100; line 1 edited to 6: ansπ is 6π, and ans + 0 is then 100, the newest line', !!(la[1] && /^6π/.test(la[1].result)) && String(r5.result) === '100', { asked: askedA, lines: la.map((h) => [h.expr, h.result]), ans: r5.result });
    await edit(A, 3, 'ansπ');
    const l10 = await settle(A, (l) => l[2] && l[2].expr === 'ansπ');
    const r10 = await A.calc('ans + 0');
    C.check('EU10', 'line 3 edited into ansπ: its ans is line 2 (6π), so 6π² ≈ 59.2176; ans + 0 is still the newest line (100)', !!(l10[2] && /59\.2176/.test(l10[2].result)) && String(r10.result) === '100', { lines: l10.map((h) => [h.expr, h.result]), ans: r10.result });
    await A.ctx.close();

    // (T2b-2, T2b-3, T2b-4) the lines of an old history (read back with no uses), a question not answered yet, a question that failed
    const B = await open(browser, BASE, C, {});
    for (const e of ['ub := 10', 'bq := 3', 'bqub + 0']) await B.calc(e);
    await answered(B, 3);
    await B.page.evaluate(() => { const t = localStorage.getItem('qalc.history'), pre = t.charCodeAt(0) === 1 ? t.slice(0, t.indexOf('\u0001', 2) + 1) : '', l = JSON.parse(t.slice(pre.length)); l.forEach((h) => delete h.uses); localStorage.setItem('qalc.history', pre + JSON.stringify(l)); });
    await B.page.reload();
    await sleep(6000);
    await watchUses(B);
    const old = (await B.lines()).map((h) => h.uses);
    const asked6 = await edit(B, 2, 'bq := 5');
    const l6 = await settle(B, (l) => l[2] && l[2].result === '50');
    C.check('EU06', 'lines read back with no answer of the engine: bq := 5, bqub + 0 asked then and worked out again (50)', !!(l6[2] && l6[2].result === '50'), { before: old, asked: asked6, lines: l6.map((h) => [h.expr, h.result, h.uses]) });
    await B.page.evaluate(() => { window.__holdUses = true; });
    await B.calc('bqub + 1');
    await sleep(2500); // (its question is sent 1 s after the save, and held back)
    await B.page.evaluate(() => { window.__holdUses = false; });
    const held = await B.page.evaluate(() => window.__held.length);
    const asked9 = await edit(B, 2, 'bq := 7');
    const l9 = await settle(B, (l) => l[3] && l[3].result === '71');
    C.check('EU09', 'bqub + 1 not answered yet when bq is edited to 7: asked then and worked out again (71; bqub + 0 70)', held > 0 && !!(l9[3] && l9[3].result === '71' && l9[2].result === '70'), { held, asked: asked9, lines: l9.map((h) => [h.expr, h.result, h.uses]) });
    await B.page.evaluate(() => window.__release());
    await sleep(1500);
    await B.page.evaluate(() => { window.__failUses = 1; });
    await B.calc('ubbq + 2');
    await sleep(3000); // (its question failed: no reply)
    const failed = (await B.lines())[4];
    await B.calc('1'); // (a line more: the history saved, and the lines with no answer asked again 1 s later)
    const l7 = await settle(B, (l) => l[4] && l[4].uses && typeof l[4].uses === 'object');
    const u7 = (l7[4] && l7[4].uses) || {};
    C.check('EU07', 'a question that failed (no reply) is asked again: ubbq + 2 then has the engine\'s answer (ub and bq)', ['ub', 'bq'].every((n) => (u7.names || []).indexOf(n) >= 0), { afterFail: failed && failed.uses, lines: l7.map((h) => [h.expr, h.uses]) });
    await B.ctx.close();

    // (T2b-6) what happens while = waits for the engine's answer about a line below
    for (const [id, what] of [['EU11', 'typed'], ['EU12', 'cancel'], ['EU13', 'deleted']]) {
      const D = await open(browser, BASE, C, {});
      for (const e of ['ub := 10', 'bq := 3', 'bqub + 0']) await D.calc(e);
      await answered(D, 3);
      await D.page.evaluate(() => { const t = localStorage.getItem('qalc.history'), pre = t.charCodeAt(0) === 1 ? t.slice(0, t.indexOf('\u0001', 2) + 1) : '', l = JSON.parse(t.slice(pre.length)); l.forEach((h) => delete h.uses); localStorage.setItem('qalc.history', pre + JSON.stringify(l)); });
      await D.page.reload();
      await sleep(6000);
      await watchUses(D);
      await D.page.evaluate(() => { window.__holdUses = true; });
      const line = (await D.page.evaluateHandle(() => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 2); return it && it.querySelector('.h-expr'); })).asElement();
      await line.scrollIntoViewIfNeeded(); await line.click(); await sleep(800);
      const type = (t) => D.page.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
      await type('bq := 5'); await sleep(1200);
      await D.page.evaluate(() => document.querySelector('#grid .key.eq').click());
      let held = 0;
      for (let i = 0; i < 60 && !held; i++) { await sleep(250); held = await D.page.evaluate(() => window.__held.length); }
      if (what === 'typed') await type('99+1');
      if (what === 'cancel') await D.page.evaluate(() => document.querySelector('#hist-edit .hedit-cancel').click());
      if (what === 'deleted') {
        const more = (await D.page.evaluateHandle(() => Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 1).querySelector('.h-more'))).asElement();
        await more.scrollIntoViewIfNeeded(); await more.click();
        let del = false;
        for (let i = 0; i < 30 && !del; i++) { await sleep(200); del = !!(await D.sheetKey('del')); }
        if (!del) throw new Error('no Delete in the menu of line 1');
        await sleep(600);
      }
      await D.page.evaluate(() => { window.__holdUses = false; window.__release(); });
      await sleep(4000);
      const see = await D.page.evaluate(() => ({ field: document.getElementById('expr').value, asked: !!document.querySelector('#sheet.open button[data-key="all"]'), editing: !document.getElementById('hist-edit').hidden }));
      if (see.asked) { await D.sheetKey('all'); await sleep(4000); } // (answered, as the user would: until the fix the line was then edited)
      const field = await D.page.evaluate(() => document.getElementById('expr').value);
      const rows = (await D.lines()).map((h) => [h.n, h.expr, h.result]);
      const kept = JSON.stringify(rows.slice(-2)) === JSON.stringify([[2, 'bq := 3', '3'], [3, 'bqub + 0', '30']]);
      const out = { held, see, field, rows };
      if (what === 'deleted') {
        if (kept) { await D.page.evaluate(() => document.querySelector('#grid .key.eq').click()); for (let i = 0; i < 20; i++) { await sleep(300); if (await D.sheetKey('all')) break; } }
        const l = kept ? await settle(D, (l) => l.length === 2) : [];
        out.again = l.map((h) => [h.expr, h.result]);
        // (ub was defined by the line deleted: the engine still has it)
        C.check(id, 'line 1 deleted while = waits: nothing changed, still editing with bq := 5; = again: 5 and 50', held > 0 && kept && !see.asked && see.editing && see.field === 'bq := 5' && JSON.stringify(out.again) === JSON.stringify([['bq := 5', '5'], ['bqub + 0', '50']]), out);
      } else {
        if (what === 'typed' && see.editing) { await D.page.evaluate(() => document.querySelector('#hist-edit .hedit-cancel').click()); await sleep(500); } // (still editing: stopped, so that bq + 0 is a new line)
        out.bq = (await D.calc('bq + 0')).result;
        C.check(id, what === 'typed' ? '99+1 typed while = waits stays in the field; the lines and bq as they were' : 'Cancel while = waits: no question after it; the lines and bq as they were',
          held > 0 && kept && !see.asked && String(out.bq) === '3' && (what === 'typed' ? field === '99+1' : !see.editing), out);
      }
      await D.ctx.close();
    }

    const O = await open(browser, BASE, C, {});
    for (const e of ['bq := 3', 'bq + 1', 'bq + 2']) await O.calc(e);
    await answered(O, 3);
    // the calculation of line 3 held back (as a slow one: Giac)
    await O.page.evaluate(() => {
      const d = window.QalcDev, send = d.send.bind(d);
      window.__slow = [];
      window.__go = () => { const l = window.__slow; window.__slow = null; for (const x of l) send(x); };
      d.send = (line) => { const o = JSON.parse(line); if (window.__slow && o.cmd === 'calc' && !o.preview && /bq ?\+ ?2/.test(o.expr)) { window.__slow.push(line); return undefined; } return send(line); };
    });
    const asked14 = await edit(O, 1, 'bq := 5');
    let slow = 0;
    for (let i = 0; i < 60 && !slow; i++) { await sleep(250); slow = await O.page.evaluate(() => window.__slow.length); }
    // (2.3.0, NG-376: a line touched while another is worked out is edited when that is done: nothing can come late over it; until then it was edited at once)
    await O.page.evaluate(() => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 3); it.querySelector('.h-expr').click(); });
    await sleep(1500);
    const early = await O.page.evaluate(() => !document.getElementById('hist-edit').hidden);
    await O.page.evaluate(() => window.__go());
    const editing = () => O.page.evaluate(() => !document.getElementById('hist-edit').hidden && document.getElementById('expr').value === 'bq + 2');
    let opened = false;
    for (let i = 0; i < 60 && !opened; i++) { await sleep(250); opened = await editing(); }
    await O.page.evaluate(() => { const x = document.getElementById('expr'); x.value = '100 + 1'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(1200);
    await O.page.evaluate(() => document.querySelector('#grid .key.eq').click()); // (the key = by its class, not its label)
    const l14 = (await settle(O, (l) => l[2] && l[2].result === '101')).map((h) => [h.expr, h.result]);
    C.check('EU14', 'line 3 touched while it was worked out again: its edit begins when that is done; 100 + 1 stays 101', slow > 0 && !early && opened
      && JSON.stringify(l14) === JSON.stringify([['bq := 5', '5'], ['bq + 1', '6'], ['100 + 1', '101']]), { asked14, slow, early, opened, l14 });
    await O.ctx.close();
  } catch (e) {
    C.check('EU-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
