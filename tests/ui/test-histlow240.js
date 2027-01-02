// (2.4.0, the small faults left of the history) HL01, HL02: the note of a line is in the language of now, also the reason in it (it stayed in the language it was made in). HL03: a line of
// 2.3 whose c the user had defined is not the speed of light once QCalc was closed; one that is, is worked out again. HL04: a line of a history file whose a := 5 is not in the file is not
// two ares. HL05: the letters of the user are in the file, own:a:b. HL06 to HL08: with 5 digits set, #n of 5.123456±0.000001 has its ± (it was 5.1235, and × 3 15.37 ± 0.00015), also after an edit.
// Run: node tests/ui/test-histlow240.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs'), fs = require('fs');
const { enter } = require('./lib-enter.js');
const { chromium, counter, open, sleep } = require('./lib-invariants.js');
const BASE = ARGS.base(8787), C = counter('HL');
(async () => {
  const b = await chromium.launch(), t = Date.now() - 1e8;
  const row = (n, expr, result, uses) => ({ n, expr, result, input: result, base: 10, angle: 'rad', prec: 15, read: 9, msgs: [], t: t + n * 60000, uses: uses && { names: uses, ans: [] } });
  const start = async (lines, more) => {
    const H = await open(b, BASE, C, Object.assign({ lang: 'en', w: 411, h: 926, settings: { angle: 'rad' } }, more)), p = H.page;
    if (lines) { await p.evaluate((l) => { localStorage.setItem('qalc.history', JSON.stringify(l)); localStorage.setItem('qalc.histno', String(l.length)); }, lines); await again(p); }
    return { H, p };
  };
  const again = async (p) => { await p.reload(); await p.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(1500); };
  const lines = async (H) => (await H.kept(['history'])).history || [];
  const put = async (p, e) => { await p.evaluate((e) => { const x = document.getElementById('expr'); x.focus(); x.value = e; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(400); await enter(p, { after: 700 }); };
  const edit = async (p, n, e) => { await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent === '#' + n).querySelector('.h-expr').click(), n); await p.waitForSelector('.h-item.editing'); await put(p, e); await p.click('#sheet.open button[data-key="all"]'); await sleep(3500); }; // text-ok: the number of a line
  const notes = (p) => p.evaluate(() => Array.from(document.querySelectorAll('#history .h-msg')).map((x) => x.textContent).join('|')); // text-ok: the notes in the language asked for
  try {
    const { H, p } = await start([row(1, '2', '2', []), row(2, 'c*#1', '6', ['c']), row(3, 'c*#1', '599584916 m/s', ['c', 'speed_of_light'])]);
    await edit(p, 1, '4'); const l = await lines(H);
    C.check('HL03', 'the c of the user stays as it was, that of light is worked out again', l[1].result === '6' && /No line above this one sets c/.test(l[1].msgs[0].text) && /km\/μs|m\/s/.test(l[2].result) && !l[2].msgs.length, l.map((x) => [x.expr, x.result, x.msgs])); // text-ok: English, the language of this page
    const say = {}; for (const g of ['de', 'ja']) { await p.evaluate((g) => localStorage.setItem('qalc.lang', JSON.stringify(g)), g); await again(p); say[g] = await notes(p); }
    C.check('HL01', 'the note in German', say.de === 'Nicht neu berechnet: Keine Zeile über dieser legt c noch fest', say); C.check('HL02', 'and in Japanese', say.ja === '計算し直せませんでした：c を決めた行が、この行より上の履歴にありません', say); await H.ctx.close();
  } catch (e) { C.check('HL01', 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  try {
    const { H, p } = await start(null), pick = async (re) => { await p.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(500); await p.click('#sheet.open button[data-key="' + re + '"]'); };
    for (const e of ['b := 1', 'a := 5', 'a*b']) await put(p, e);
    await p.waitForFunction(() => /"own"/.test(localStorage.getItem('qalc.history')), null, { timeout: 15000 }).catch(() => { });
    const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }), pick('export')]), csv = fs.readFileSync(await dl.path(), 'utf8'); await H.ctx.close();
    C.check('HL05', 'the file says whose a and b are', /"own:a:b"/.test(csv), csv.slice(-300));
    const N = await start(null), [fc] = await Promise.all([N.p.waitForEvent('filechooser', { timeout: 20000 }), (async () => { await N.p.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(500); await N.p.click('#sheet.open button[data-key="import"]'); })()]);
    await fc.setFiles({ name: 'h.csv', mimeType: 'text/csv', buffer: Buffer.from(csv.split('\r\n').filter((x) => !/"a := 5"/.test(x)).join('\r\n'), 'utf8') }); await sleep(3000);
    await edit(N.p, 1, 'b := 2'); const l = await lines(N.H), k = l.find((x) => /^a\s*[*×]\s*b$/.test(x.expr)) || {};
    C.check('HL04', 'a × b of the file with no a: its answer stays, and is said', k.result === '5' && /No line above this one sets a/.test(await notes(N.p)), l.map((x) => [x.n, x.expr, x.result, x.msgs])); await N.H.ctx.close(); // text-ok: English, the language of this page
  } catch (e) { C.check('HL04', 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  try {
    const { H, p } = await start(null, { settings: { angle: 'rad', precision: 5 } });
    for (const e of ['5.123456±0.000001', '#1 × 3', 'ans + 0', '√(2)']) await put(p, e);
    let l = await lines(H); C.check('HL06', 'shown with 5 digits, kept with its ±', l[0].result === '5.1235' && l[0].input === '5.123456±0.000001' && l[1].result === '15.37' && l[1].input === '15.370368±0.000003' && l[2].input === l[1].input, l.map((x) => [x.expr, x.result, x.input]));
    C.check('HL07', 'an answer with no ± of its own has none', !/±/.test(l[3].input), l[3].input);
    await edit(p, 1, '6.123456±0.000001'); l = await lines(H);
    C.check('HL08', 'and after an edit', l[0].input === '6.123456±0.000001' && l[1].input === '18.370368±0.000003' && l[2].input === l[1].input, l.map((x) => [x.expr, x.result, x.input])); await H.ctx.close();
  } catch (e) { C.check('HL06', 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  C.check('HL--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
