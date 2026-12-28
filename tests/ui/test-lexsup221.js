// R2 of QCalc実装2's review of 12-22 (the owner's decision: fixed in 2.2.1, fix/lex-superscript-221): a line that uses a variable or ans
// with a superscript (bq² + 1, ans² + 0) is worked out again when the line it depends on is edited. The page's own engine (dev_server):
//   LS01 bq := 3, bq² + 1, bq + 1, ans² + 0; line 1 edited to bq := 5 and "Also the lines below": bq² + 1 = 26 and ans² + 0 = 36
//   LS02 (a control, passes before and after) bq + 1 = 6
// Until the fix the page read "bq²" as a name of its own and "ans²" as no ans: only bq + 1 was offered ("Also the line below"), bq² + 1
// stayed 10 and ans² + 0 stayed 16.
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-lexsup221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('LS');

(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, {});
    for (const e of ['bq := 3', 'bq² + 1', 'bq + 1', 'ans² + 0']) await H.calc(e);
    const before = (await H.lines()).map((h) => h.result);
    // the line edited in place: its expression tapped, the field changed, =, then the lines below worked out again (the sheet's key "all")
    const e1 = (await H.page.evaluateHandle(() => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === 1); return it && it.querySelector('.h-expr'); })).asElement();
    await e1.scrollIntoViewIfNeeded(); await e1.click(); await sleep(800);
    await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = 'bq := 5'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(1200);
    await H.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); // text-ok: the key "=" reads the same in every language
    let asked = false;
    for (let i = 0; i < 20 && !asked; i++) { await sleep(300); asked = !!(await H.sheetKey('all')); }
    let after = [];
    for (let i = 0; i < 40; i++) { await sleep(500); after = (await H.lines()).map((h) => h.result); if (after[0] === '5' && after[2] === '6' && i > 6) break; }
    C.check('LS01', 'bq := 3 edited to bq := 5, the lines below worked out again: bq² + 1 = 26, ans² + 0 = 36', after[1] === '26' && after[3] === '36', { before, after, asked });
    C.check('LS02', 'a control: bq + 1 = 6', after[2] === '6', { after });
    await H.ctx.close();
  } catch (e) {
    C.check('LS-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
