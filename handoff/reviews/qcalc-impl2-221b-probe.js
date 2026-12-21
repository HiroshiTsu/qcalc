// (QCalc実装2's review of 12-22, handoff/reviews/qcalc-impl2-221b.md) probes of T2b, not a test of CI. Copy it to tests/ui/ and run
// against a test server of the tree: BASE=http://127.0.0.1:PORT/ WHICH=S1,S2,S3,S4 node tests/ui/qcalc-impl2-221b-probe.js
//   S1 a line edited right after the line below it was made (its uses not asked yet); S2 a line of an old history (no uses);
//   S3 and S4 the engine's ans after a line with a hidden ans (ansub, ansπ) was worked out again
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE;
const C = counter('PR');
const which = process.env.WHICH || 'S1,S2,S3';
async function edit(H, n, text) {
  const e = (await H.page.evaluateHandle((n) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n); return it && it.querySelector('.h-expr'); }, n)).asElement();
  await e.scrollIntoViewIfNeeded(); await e.click(); await sleep(500);
  await H.page.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, text);
  await sleep(600);
  await H.page.evaluate(() => document.querySelector('#grid .key.eq').click());
  let asked = false;
  for (let i = 0; i < 20 && !asked; i++) { await sleep(300); asked = !!(await H.sheetKey('all')); }
  return asked;
}
async function settle(H, ok) { let l = []; for (let i = 0; i < 60; i++) { await sleep(500); l = await H.lines(); if (ok(l) && i > 6) break; } return l; }
(async () => {
  const browser = await chromium.launch();
  try {
    if (which.includes('S1')) { // edited before the engine was asked (the 1 s after the save)
      const H = await open(browser, BASE, C, {});
      for (const e of ['ub := 10', 'bq := 3', 'bqub + 0']) await H.calc(e);
      const at = (await H.lines()).map((h) => h.uses);
      const asked = await edit(H, 2, 'bq := 5');
      const l = await settle(H, (l) => l[1] && l[1].result === '5');
      C.check('S1', 'bqub + 0 worked out again when bq is edited right after the line was made: 50', l[2] && l[2].result === '50', { usesAtEdit: at, asked, after: l.map((h) => [h.expr, h.result, h.uses]) });
      await H.ctx.close();
    }
    if (which.includes('S3')) { // the engine's ans after a line with a hidden ans was worked out again
      const H = await open(browser, BASE, C, {});
      for (const e of ['ub := 10', 'bq := 3', '7', 'ansub + bq', '100']) await H.calc(e);
      for (let i = 0; i < 80; i++) { await sleep(250); const k = await H.lines(); if (k.length === 5 && k.every((h) => h.uses !== undefined)) break; }
      const asked = await edit(H, 2, 'bq := 5');
      const l = await settle(H, (l) => l[3] && l[3].result === '75');
      const r = await H.calc('ans + 0');
      C.check('S3', 'after ansub + bq was worked out again (75), ans is still the newest line: ans + 0 = 100', String(r.result) === '100', { asked, lines: l.map((h) => [h.expr, h.result]), ans: r.result });
      await H.ctx.close();
    }
    if (which.includes('S4')) { // the same with ansπ (ans × π), the line of its ans edited
      const H = await open(browser, BASE, C, {});
      for (const e of ['5', 'ansπ', '100']) await H.calc(e);
      for (let i = 0; i < 80; i++) { await sleep(250); const k = await H.lines(); if (k.length === 3 && k.every((h) => h.uses !== undefined)) break; }
      const asked = await edit(H, 1, '6');
      const l = await settle(H, (l) => l[0] && l[0].result === '6');
      const r = await H.calc('ans + 0');
      C.check('S4', 'after ansπ was worked out again, ans is still the newest line: ans + 0 = 100', String(r.result) === '100', { asked, lines: l.map((h) => [h.expr, h.result, h.uses]), ans: r.result });
      await H.ctx.close();
    }
    if (which.includes('S2')) { // lines of before this start (no uses): an old history read
      const H = await open(browser, BASE, C, {});
      for (const e of ['ub := 10', 'bq := 3', 'bqub + 0']) await H.calc(e);
      await sleep(4000);
      await H.page.evaluate(() => { const t = localStorage.getItem('qalc.history'); const pre = t.charCodeAt(0) === 1 ? t.slice(0, t.indexOf('\u0001', 2) + 1) : ''; const l = JSON.parse(pre ? t.slice(pre.length) : t); l.forEach((h) => delete h.uses); localStorage.setItem('qalc.history', pre + JSON.stringify(l)); });
      await H.page.reload(); await sleep(8000);
      const at = (await H.lines()).map((h) => h.uses);
      const asked = await edit(H, 2, 'bq := 5');
      const l = await settle(H, (l) => l[1] && l[1].result === '5');
      C.check('S2', 'a line of an old history (no uses): bqub + 0 worked out again when bq is edited: 50', l[2] && l[2].result === '50', { usesAfterStart: at, asked, after: l.map((h) => [h.expr, h.result, h.uses]) });
      await H.ctx.close();
    }
  } finally { await browser.close(); }
  C.done ? C.done() : null;
})();
