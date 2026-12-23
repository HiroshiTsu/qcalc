// QCalc 2.2.1 (fix/worse-6-221, NG-310): an operation of RPN pressed right after an expression is worked out with the exact value of that expression.
//   RX01 3 ENTER 2^0.5 × : 3 × √2 with every digit of the setting (it was worked out from the decimal shown, 12 or 13 digits); the same line as after a wait
//   RX02 the same with √ (one value), and with x used twice (2^0.5 ENTER, then #1 × #1 typed at once: 2, not 1.99999…)
//   RX03 plain numbers stay as they were (3 ENTER 4 ×: 12), and a value of the history
//   RX-- no page errors
// Run: node tests/ui/test-rpnexact221.js http://127.0.0.1:PORT/ (the app's engine)
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('RX');
(async () => {
  const browser = await chromium.launch();
  try {
    const run = async (steps) => {
      const H = await open(browser, BASE, C, { settings: { natural: false, auto_rates: false, numfmt: 'dot', rpn: true, angle: 'rad' } }), p = H.page;
      // (each step pressed as soon as the one before has its answer: no time for what the engine says after it)
      // (what the engine says after a reply comes 250 ms late, and everything after it stays behind it, as on a slow phone)
      await p.evaluate(() => {
        const B = window.QalcBridge, q = []; let on = false;
        const next = () => { const m = q.shift(); if (!m) { on = false; return; } on = true; setTimeout(() => { m[1](m[2]); next(); }, m[0] === 'receiveEvent' ? 250 : 0); };
        for (const k of ['receiveText', 'receiveEvent']) { const f = B[k].bind(B); B[k] = (t) => { q.push([k, f, t]); if (!on) next(); }; }
      });
      const out = await p.evaluate(async (steps) => {
        const x = document.getElementById('expr'), rows = () => Array.from(document.querySelectorAll('#rpnstack .rpn-row:not(.empty)'), (r) => (r.querySelector('.rpn-v') || {}).textContent.replace(/[\s\u202f\u2009]/g, ''));
        const free = async (was) => { for (let i = 0; i < 3000; i++) { await new Promise((r) => setTimeout(r, 4)); const now = rows().join('|'); if (now !== was && !(window.QalcBusy && window.QalcBusy())) return; } };
        for (const s of steps) {
          const was = rows().join('|'), type = /^type /.test(s);
          if (type) { x.value = s.slice(5); x.setSelectionRange(x.value.length, x.value.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); continue; }
          if (s === 'wait') { await new Promise((r) => setTimeout(r, 2500)); continue; }
          const b = Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === s); if (!b) return ['no key ' + s]; // text-ok: the signs of the keys
          b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); await free(was);
        }
        await new Promise((r) => setTimeout(r, 1500));
        return rows();
      }, steps);
      await H.ctx.close(); return out;
    };
    const digits = (t) => ((/≈?([\d.]+)$/.exec(String(t)) || [])[1] || '').replace('.', '').length;
    const at = await run(['type 3', 'ENTER', 'type 2^0.5', '×']), slow = await run(['type 3', 'ENTER', 'type 2^0.5', 'ENTER', 'wait', '×']);
    C.check('RX01', '3 × 2^0.5 at once, and after a wait', at.length === 1 && at[0] === slow[0] && /4\.2426406871192[89]/.test(at[0]) && digits(at[0]) >= 15, { at, slow });
    const root = await run(['type 2^0.5', '√']), rootSlow = await run(['type 2^0.5', 'ENTER', 'wait', '√']), sq = await run(['type 2^0.5', 'ENTER', 'type #1 × #1', 'ENTER']);
    C.check('RX02', '√ at once; #1 × #1 at once is 2', root[0] === rootSlow[0] && root[0] === '2^(1/4)' && sq[sq.length - 1] === '2', { root, rootSlow, sq });
    const plain = await run(['type 3', 'ENTER', 'type 4', '×', 'type 0.5', '+']);
    C.check('RX03', 'numbers', plain.length === 1 && plain[0] === '12.5', plain);
  } catch (e) { C.check('RX..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('RX--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
