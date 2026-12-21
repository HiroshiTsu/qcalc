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
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-engineuses221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const C = counter('EU');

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
    await H.ctx.close();
  } catch (e) {
    C.check('EU-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
