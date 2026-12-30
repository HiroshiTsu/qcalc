// QCalc 2.4.0 (fix/input-240): the field used once through, with fingers and the clipboard, as a person does (SOUDAN-240, "input").
//   IP01 one number copied elsewhere (1,234.5  ¥1,234  1’234.5  1.234,50 €) pasted is that number, in the format of now; 1,2,3 stays values. Until then [1 234.5]
//   IP02 a cell copied in a spreadsheet ends with a line break: pasted after 5 × it stays in the field, nothing is worked out before = (it was a line of the history at once)
//   IP03 = and the app started again: the field is empty and + goes on from the answer; it held 1+1 as being typed, and 5 made it 1+15
//   IP04 the app started again while an expression is typed: the caret where it was, in a box □ too; it was at the end
//   IP05 a sign of two halves (😀) is named whole in the message
//   IP06 3 h a min is 180 min (AN-3): the unit was lost, 180
//   IP07 two values side by side in a row, one of them 1E9, stay two (G-1): mean([1E9 2]) was 1,000,000,002
//   IP08 x is a letter in all of an expression (G-2): diff(2 x 3, x) was 0, the integral 6x, solve without an answer; 2 x 3 alone is 6
//   IP09 the key of the decimal comma tapped twice (1,,5) is said to miss a value; it was [1 0,5] and a line of the history
//   IP-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-input240.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch();
  const at = (p) => p.evaluate(() => { const x = document.getElementById('expr'); return [x.value, x.selectionStart, document.querySelectorAll('#history .h-item').length, document.querySelector('.entry').classList.contains('kept')]; });
  const key = async (p, t) => { await p.evaluate((t) => Array.from(document.querySelectorAll('#grid .key, .key')).find((k) => k.offsetParent && k.textContent.trim() === t).click(), t); await sleep(120); };
  const put = async (p, t, n) => { await p.evaluate(([t, n]) => { const x = document.getElementById('expr'); x.focus(); x.value = t; x.setSelectionRange(n, n); x.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText' })); x.setSelectionRange(n, n); }, [t, n]); await sleep(150); };
  const again = async (p) => { await p.evaluate(() => window.qalcPause()); await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(600); };
  for (const [lang, numfmt, rows] of [['ja', 'dot', [['1,234.5', '1234.5'], ['¥1,234', '¥1234'], ['1’234.5', '1234.5'], ['1.234,50 €', '1234.50 €'], ['1,2,3', '1,2,3'], ['3.5', '3.5']]], ['de', 'comma', [['$1,234.56', '$1234,56'], ['1.234,5', '1.234,5'], ['1,234', '1,234']]]]) {
    const H = await open(b, BASE, C, { lang, numfmt, w: 360, h: 740 }), p = H.page, bad = [];
    await H.ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
    const paste = async (t) => { await p.evaluate(async (t) => { document.getElementById('expr').focus(); await navigator.clipboard.writeText(t); }, t); await p.keyboard.press('Control+V'); await sleep(400); };
    for (const [t, want] of rows) { await put(p, '', 0); await paste(t); const [v] = await at(p); if (v !== want) bad.push([t, v, want]); }
    C.check('IP01', lang + ': one number pasted', !bad.length, bad);
    if (lang === 'ja') {
      await put(p, '5*', 2); await paste('1234\r\n'); await sleep(900); const c = await at(p);
      C.check('IP02', 'a cell pasted after 5*', c[0] === '5*1234' && c[2] === 0 && !c[3], c);
      await put(p, '', 0); for (const k of ['1', '+', '1']) await key(p, k);
      await sleep(900); await key(p, '='); await p.waitForFunction(() => document.querySelector('.entry').classList.contains('kept'), null, { timeout: 30000 }); await sleep(800); await again(p);
      const k0 = await at(p); await key(p, '+'); const k1 = await at(p);
      C.check('IP03', 'after = and a start', k0[0] === '' && k1[0] === 'ans+', [k0, k1]);
      const four = [];
      for (const [t, n] of [['123+4596×7', 7], ['(5)/(□)', 2], ['12+3', 4]]) { await put(p, t, n); await again(p); const z = await at(p); if (z[0] !== t || z[1] !== n) four.push([t, n, z]); }
      C.check('IP04', 'the caret after a start', !four.length, four);
      const five = []; for (const t of ['5😀', '😀5']) { await put(p, t, t.length); await sleep(700); const m = await p.evaluate(() => document.getElementById('msg').textContent); if (!m.includes('😀')) five.push([t, m]); }
      C.check('IP05', 'the sign that is not read, whole', !five.length, five);
      const rows2 = [['IP07', 'mean([1E9 2])', /500,?000,?001/], ['IP07', '[1E9 2]', /1,?000,?000,?000[ ,;]+2/], ['IP08', 'diff(2 x 3, x)', /^= 6$/], ['IP08', 'integrate(2 x 3, x)', /^=\s*3\s*x(?:²|\^2|2)/], ['IP08', 'solve(2 x 3 = 12, x)', /= 2$/], ['IP08', 'sum(2 x 3, x, 1, 5)', /^= 90$/], ['IP08', '2 x 3', /^= 6$/], ['IP08', '5 cm x 3 cm', /15 cm(?:²|\^2)/]];
      for (const [id, t, want] of rows2) { const z = await H.calc(t); C.check(id, t, want.test(z.shown), z.shown); }
      const r = await H.calc('3 h a min'); C.check('IP06', '3 h a min', /^= 180 min$/.test(r.shown), r);
    }
    if (lang === 'de') { const all = []; for (const t of ['1,,5', '3×1,,5+2']) { await put(p, t, t.length); await key(p, '='); await sleep(900); const z = await at(p), m = await p.evaluate(() => document.getElementById('msg').textContent); if (z[2] !== 0 || z[3] || !m.includes(',,')) all.push([t, z, m]); }
      C.check('IP09', 'the comma twice', !all.length, all); }
    await H.ctx.close();
  }
  C.check('IP--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
