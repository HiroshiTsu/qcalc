// QCalc 2.2.1 (fix/copy-expr-221; CE-1, the owner's decision of 12-22): "Copy expression" copies the expression as it is on the screen, in the
// number format, as "Copy" of the lines selected does. Until then with a decimal comma it copied the engine's form: 1.5 + 2, max(1.5, 2).
//   CE01 "," and " ": the menu of a line, and "View in full" of a line: 1,5 + 2 and max(1,5; 2), the same as the expression of the lines selected
//   CE02 what was copied, put back into the field, has the same answer
//   CE03 with ".": as before
//   CE-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-copyexpr221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('CE');
(async () => {
  const browser = await chromium.launch();
  try {
    const out = {};
    for (const nf of ['comma', 'space', 'dot']) {
      const H = await open(browser, BASE, C, { settings: { numfmt: nf } }), c = nf !== 'dot';
      await H.page.evaluate(() => { window.__copied = []; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); } } }); });
      const copied = () => H.page.evaluate(() => window.__copied.splice(0).pop());
      const calc = async (e) => { const n0 = (await H.lines()).length; await H.page.evaluate((e) => { const x = document.getElementById('expr'); x.focus(); x.value = e; x.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click(); }, e); for (let i = 0; i < 40 && (await H.lines()).length === n0; i++) await sleep(150); await sleep(400); return (await H.lines()).pop().result; }; // text-ok: the key "=" reads the same in every language
const put = async (text) => { const ok = await H.page.evaluate((text) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.expr === text), b = it && it.querySelector('.h-more'); if (!b) return false; for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, isPrimary: true })); b.click(); return true; }, text); await sleep(700); return ok; };
      const press = (id) => H.page.evaluate((t) => { const b = Array.from(document.querySelectorAll('#sheet.open button, .panel.open button')).filter((x) => x.textContent.trim() === t && x.offsetParent).pop(); if (!b) return false; b.click(); return true; }, H.L(id)); // text-ok: the text by its id, in the language of the page
      out[nf] = [];
      for (const e of c ? ['1,5 + 2', 'max(1,5; 2)'] : ['1.5 + 2', 'max(1.5, 2)']) {
        const res = await calc(e), kept = (await H.lines()).pop().expr;
        await calc('7');
        await put(kept);
        await press('t.copy-expression.e3f322'); await sleep(300); const menu = await copied();
        await put(kept);
        await press('t.view-whole.2005f8'); await sleep(900); await press('t.copy-expression.e3f322'); await sleep(300); const whole = await copied();
        await H.back();
        const again = await calc(String(menu));
        out[nf].push({ e, menu, whole, same: again === res });
      }
      await H.ctx.close();
    }
    C.check('CE01', 'with a decimal comma: as on the screen, in the menu and in View in full', ['comma', 'space'].every((n) => out[n].every((x) => x.menu === x.e && x.whole === x.e)), out);
    C.check('CE02', 'put back: the same answer', Object.values(out).every((l) => l.every((x) => x.same)), out);
    C.check('CE03', 'with ".": as before', out.dot.every((x) => x.menu === x.e && x.whole === x.e), out.dot);
  } catch (e) { C.check('CE..', String(e && e.stack || e).slice(0, 700), false); }
  C.check('CE--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
