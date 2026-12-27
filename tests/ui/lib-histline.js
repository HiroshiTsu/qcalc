// A page with an empty history, and what a test does with its lines (test-defedit231.js, test-histwalk231.js; not a test by itself): line(t) types t and Enter and gives the answer kept,
// edit(n, t) edits line n and presses "Also the lines below" (or choice), lines() the history as it is kept, again() QCalc closed and opened.
const { sleep, open } = require('./lib-invariants.js');
async function startLines(b, BASE, C) {
  const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { angle: 'rad' } }), p = H.page;
  const lines = async () => ((await H.kept(['history'])).history || []).map((x) => [x.n, x.expr, x.result, !!x.approx]);
  // (typed and Enter: the answer of the line kept, when the history has one more and it stays so)
  const put = async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(400); await p.keyboard.press('Enter'); };
  const line = async (t) => { const n = (await lines()).length; await put(t); for (let i = 0; i < 80; i++) { await sleep(150); const l = await lines(); if (l.length > n) { await sleep(700); return l[l.length - 1][2]; } } return ''; };
  const sheet = () => p.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).map((x) => x.textContent.trim()));
  const tap = (re) => p.evaluate((re) => { const x = Array.from(document.querySelectorAll('#sheet.open button, #toast button')).find((e) => new RegExp(re).test(e.textContent.trim())); if (x) x.click(); return !!x; }, re); // text-ok: the buttons in English, the language of this test
  // line n edited; choice: what is pressed when the lines below are asked about
  const edit = async (n, t, choice = '^Also the') => {
    await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent.replace(/\D/g, '') === String(n)).querySelector('.h-expr').click(), n); // text-ok: the number of a line
    await p.waitForFunction(() => document.querySelector('.h-item.editing'), null, { timeout: 15000 }); await sleep(300);
    await put(t); let asked = false;
    for (let i = 0; i < 100; i++) { await sleep(150); if ((await sheet()).length) { asked = await tap(choice); break; } if (!(await p.evaluate(() => document.querySelector('.h-item.editing')))) break; }
    await sleep(300); await p.waitForFunction(() => /Edited|Nothing changed/.test(document.getElementById('toast').textContent), null, { timeout: 30000 }).catch(() => { }); await sleep(400); // text-ok: the toast in English, the language of this test
    return asked;
  };
  const again = async () => { await p.evaluate(async () => { window.qalcPause(); await new Promise((r) => setTimeout(r, 500)); await fetch('__dev/engine-end?sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' }); }); await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(900); };
  return { H, p, lines, line, edit, tap, sheet, again };
}
module.exports = { startLines };
