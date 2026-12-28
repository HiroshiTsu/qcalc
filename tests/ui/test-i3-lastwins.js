// I3 "the last operation wins" (stage 0 of handoff/plan/refactor-prevention-221.md §4, QCalc実装2, 12-21): operations made one after
// the other while the engine is slow end in the state they end in when each waits for the one before it. The test server runs the
// engine through tests/server/slow_engine.py, which holds back for SLOW_MS (4 s) the reply of every request with the name i3slow in it
// (defined as 0 first: the answers are the same); what is asked after it waits too.
//   I3-01 M+ of 1 + i3slow, then at once M+ of 2: M = 3          I3-02 M+ of 5 + i3slow, then at once MC: no memory
//   I3-03 "Zeros and extrema" of sin(x) + i3slow, then at once x^2 + 1 drawn: no zero or extremum of sin(x) on the graph of x^2 + 1
//   I3-04 sin(x) + i3slow drawn, then at once x^2 drawn: the graph and its legend are those of x^2
//   I3-05 (2.2.1, stage 2) the tangent of sin(x) + i3slow at x = 1, then at once x^2 + 1 drawn: no tangent of sin(x) added (WW-1 too)
//   I3-06 then the tangent of x^2 + 1 at x = 1 with nothing drawn in the meantime: still added (y = 2x)
//   I3-07 (2.2.1, stage 2) = on 1 + i3slow, then 789, then 1 + i3slow typed again while it waits: the field stays as typed, not kept as its line
//   I3-08 the control: = on 2 + i3slow, then 789 while it waits: 789 stays
//   I3-09 RPN: ENTER on 1 + i3slow, then 789, then 1 + i3slow again while it waits: 1 on the stack, the field as typed
// Before the fixes: 2fffed86 fails I3-01 and I3-02 (CW-2); 780b83fe fails I3-03 (WW-1, left for the next version).
// Not here yet (未実施): the edit of a history line confirmed (A9), the line of an IT tool confirmed (CW-3), the measure tool.
// Run: (the test server with DEV_QEMU=$PWD/tests/server/slow_engine.py) BASE=http://127.0.0.1:8816/ node tests/ui/test-i3-lastwins.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8816);
const C = counter('I3');
const type = (H, t) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
const key = (H, label) => H.page.evaluate((l) => { const k = Array.from(document.querySelectorAll('#grid .key, #memrow .key, #memrow button')).find((b) => b.textContent.trim() === l); if (!k) return false; k.click(); return true; }, label);
// (kept as the store writes it: \u0001g<version>\u0001 and the JSON)
const memory = (H) => H.page.evaluate(() => { let t = localStorage.getItem('qalc.memory') || ''; if (t.charCodeAt(0) === 1) t = t.slice(t.indexOf('\u0001', 2) + 1); try { return t ? JSON.parse(t) : ''; } catch (e) { return t; } });
// every request answered (the engine's list of definitions comes after all of them)
const settle = async (H) => { await H.defs(); await sleep(1500); };

(async () => {
  const browser = await chromium.launch();
  try {
    {
      const H = await open(browser, BASE, C, { settings: { memkeys: true } });
      await H.calc('i3slow := 0');
      await type(H, '1 + i3slow'); await sleep(300); await key(H, 'M+');
      await type(H, '2'); await sleep(300); await key(H, 'M+');
      await settle(H);
      const m1 = await memory(H);
      C.check('I3-01', 'M+ of 1 + i3slow, then at once M+ of 2: M = 3', String(m1).replace(/\s/g, '') === '3', { memory: m1 });
      await key(H, 'MC'); await settle(H);
      await type(H, '5 + i3slow'); await sleep(300); await key(H, 'M+');
      await sleep(300); await key(H, 'MC');
      await settle(H);
      const m2 = await memory(H);
      C.check('I3-02', 'M+ of 5 + i3slow, then at once MC: no memory', !m2 || m2 === '0', { memory: m2 });
      await H.ctx.close();
    }
    {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'x^2', 'plot.mode': '2d' } });
      await H.calc('i3slow := 0');
      await H.graph('2D');
      await H.draw('sin(x) + i3slow', ['-10', '10'], 14000);
      await H.act('calculus'); await sleep(500);
      await H.act('zeros'); await sleep(300);
      await H.draw('x^2 + 1', null, 1000);
      // (until "Zeros and extrema" has said its last: no "Calculating…" for 10 s running, 3 minutes at most)
      for (let i = 0, quiet = 0; i < 180 && quiet < 10; i++) { await sleep(1000); const busy = await H.page.evaluate((w) => ((Array.from(document.querySelectorAll('.panel.open')).pop() || document.body).textContent).includes(w), H.L('t.calculating.c57377').replace(/\s*…$/, '')); quiet = busy ? 0 : quiet + 1; }
      await settle(H);
      const r = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { chips: Array.from(p.querySelectorAll('.area-cross')).map((x) => x.textContent).join(' | '), legend: Array.from(p.querySelectorAll('.legend span')).filter((x) => x.offsetParent).map((x) => x.textContent) }; });
      C.check('I3-03', '"Zeros and extrema" of sin(x) + i3slow, then at once x^2 + 1 drawn: nothing of sin(x) on it', !/π|zero x = 0/.test(r.chips) && r.legend.join() === 'x^2 + 1', r);
      await H.draw('sin(x) + i3slow', null, 500);
      await H.draw('x^2', null, 500);
      await settle(H); await sleep(3000);
      const l = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.legend span')).filter((x) => x.offsetParent).map((x) => x.textContent); });
      C.check('I3-04', 'sin(x) + i3slow drawn, then at once x^2: the graph of x^2', l.join() === 'x^2', { legend: l });
      // ((2.2.1, stage 2, K3: QCalc実装) the tangent of WW-1: asked for sin(x) + i3slow, then x^2 + 1 drawn at once: no tangent of sin(x)
      // put into the box and drawn with x^2 + 1 (until the fix it was added as a second line when its answers came)
      await H.draw('sin(x) + i3slow', null, 14000);
      const asked = await H.page.evaluate(() => {
        const p = Array.from(document.querySelectorAll('.panel.open')).pop();
        const row = Array.from(p.querySelectorAll('.area-box [data-row="tangent"]')).find((r) => r.offsetParent);
        if (!row) return false;
        const inp = row.querySelector('input'); inp.value = '1'; inp.dispatchEvent(new InputEvent('input', { bubbles: true }));
        row.querySelector('button.btn.primary').click();
        return true;
      });
      await sleep(300);
      await H.draw('x^2 + 1', null, 1000);
      await sleep(25000); await settle(H); await sleep(3000);
      const t5 = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { box: p.querySelector('.plot-mode textarea') ? Array.from(p.querySelectorAll('.plot-mode textarea')).filter((x) => x.offsetParent).map((x) => x.value).join(' | ') : '', legend: Array.from(p.querySelectorAll('.legend span')).filter((x) => x.offsetParent).map((x) => x.textContent) }; });
      C.check('I3-05', 'the tangent of sin(x) + i3slow at x = 1 asked, then at once x^2 + 1 drawn: no tangent of sin(x) on it', asked && t5.legend.join() === 'x^2 + 1' && !/\n/.test(t5.box), Object.assign({ asked }, t5));
      // (and with nothing drawn in the meantime the tangent is still added: of x^2 + 1 at x = 1, y = 2x)
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const row = Array.from(p.querySelectorAll('.area-box [data-row="tangent"]')).find((r) => r.offsetParent); row.querySelector('button.btn.primary').click(); });
      await sleep(8000); await settle(H);
      const t6 = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.legend span')).filter((x) => x.offsetParent).map((x) => x.textContent); });
      C.check('I3-06', 'the tangent of x^2 + 1 at x = 1 with nothing drawn in the meantime: added (y = 2x)', t6.length === 2 && t6[0] === 'x^2 + 1' && /^2 ?(×|·|\*)? ?x$/.test(t6[1]), { legend: t6 });
      await H.ctx.close();
    }
    {
      // ((2.2.1, stage 2, K3, appendix A §5: QCalc実装) the field's own operations while = or ENTER waits: what is typed after it stays, also
      // the same text typed again (1 + i3slow, then 789, then 1 + i3slow: until then = took the field for its own line again, as its text
      // was the same)
      const H = await open(browser, BASE, C, {});
      await H.calc('i3slow := 0');
      const state = () => H.page.evaluate(() => ({ field: document.getElementById('expr').value, kept: !!document.querySelector('.entry.kept'), lines: Array.from(document.querySelectorAll('#history .h-item .h-expr')).map((x) => x.textContent).slice(-3) }));
      await type(H, '1 + i3slow'); await sleep(300); await key(H, '=');
      await sleep(400); await type(H, '789'); await sleep(300); await type(H, '1 + i3slow');
      await settle(H); await sleep(2000);
      const s7 = await state(); // (2.3.0, NG-660: the keys of a person wait for the =; the same text put in at once meanwhile is that of the line, which may be kept with its answer)
      C.check('I3-07', '= on 1 + i3slow, then 789, then 1 + i3slow again while it waits: the field stays as typed, one line', s7.field === '1 + i3slow' && s7.lines.filter((x) => x === '1 + i3slow').length === 1, s7);
      await type(H, ''); await settle(H);
      await type(H, '2 + i3slow'); await sleep(300); await key(H, '=');
      await sleep(400); await type(H, '789');
      await settle(H); await sleep(2000);
      const s8 = await state();
      C.check('I3-08', '= on 2 + i3slow, then 789 while it waits: 789 stays (the control)', s8.field === '789' && !s8.kept, s8);
      await H.ctx.close();
    }
    {
      const H = await open(browser, BASE, C, { settings: { rpn: true } });
      // (no = in RPN: the name defined by ENTER, its 0 put on the stack)
      await type(H, 'i3slow := 0'); await sleep(300); await key(H, 'ENTER'); await settle(H);
      await type(H, '1 + i3slow'); await sleep(300); await key(H, 'ENTER');
      await sleep(400); await type(H, '789'); await sleep(300); await type(H, '1 + i3slow');
      await settle(H); await sleep(2000);
      const s9 = await H.page.evaluate(() => ({ field: document.getElementById('expr').value, stack: Array.from(document.querySelectorAll('#rpnstack .rpn-row .rpn-v')).map((x) => x.textContent.trim()) }));
      C.check('I3-09', 'RPN: ENTER on 1 + i3slow, then 789, then 1 + i3slow again while it waits: 1 on the stack, the field as typed', s9.field === '1 + i3slow' && s9.stack[s9.stack.length - 1] === '1', s9);
      await H.ctx.close();
    }
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    C.done();
  }
})();
