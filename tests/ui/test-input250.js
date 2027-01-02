// QCalc 2.5.0 (D-244, the group "input"), with real touches:
//   IN01 ÷ held after a number or brackets: it is the upper part, the caret in the lower; ▶ to the next box; ↶ once takes it back; the three ways of input   IN02 nothing before it: two boxes
//   IN03 f(x) = x² + 1 defines f, "Undo" beside it   IN04 with an f there: f(x) = 4 is solved, f(x) = x³ is asked; sin(x) = 1 an equation   IN05 the user's names first among the suggestions, with their values
//   IN06 the last number chosen with one tap and typed over; not its sign or unit; 1.2E5 one number   IN07 320 px, ten languages: the row of the button whole
//   IN08 x = 5 ft to cm gives x its value, as k = 5 m to cm   IN09 5' 3" x 2 is times 2   IN--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-input250.js [--do 1,3,…]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), taps = require('./lib-taps240.js');
const BASE = ARGS.base(8877), DO = ARGS.opt('do', '1,2,3,4,5,6,7,8,9,10,11').split(','), C = counter('IN');
(async () => {
  const b = await chromium.launch(), part = async (n, name, run) => { if (!DO.includes(n)) return; try { const [ok, d] = await run(); C.check('IN' + n.padStart(2, '0'), name, ok, d); } catch (e) { C.check('IN' + n.padStart(2, '0'), name, false, String(e.stack).slice(0, 700)); } };
  const page = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740 }, o)); await sleep(700); return H; };
  const hold = async (H, T) => { const [x, y] = await T.place('÷'), cdp = await H.page.context().newCDPSession(H.page); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(650); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(350); };
  const val = (H) => H.page.evaluate(() => document.getElementById('expr').value.replace(/[()]/g, ''));
  const sheet = (H) => H.page.evaluate(() => Array.from(document.querySelectorAll('#sheet.open [data-key]')).map((x) => x.dataset.key));
  const last = async (H) => { const l = ((await H.kept(['history'])).history || []).sort((a, c) => a.n - c.n).pop(); return l ? [l.expr, l.result] : null; };
  const eq = async (H, e) => { const n = async () => ((await H.kept(['history'])).history || []).length, was = await n(); await H.page.locator('#expr').fill(e); await sleep(250); await H.page.locator('#expr').press('Enter'); await sleep(1800); for (let i = 0; i < 12 && await n() === was && !(await sheet(H)).length && !await H.page.evaluate(() => document.getElementById('msg').className.includes('error')); i++) await sleep(500); }; // (a busy computer: until the line is there, a question is asked or something is said)
  const WAYS = { plain: { natural: false }, natural: { natural: true }, textbook: { natural: true, textbook: true } };
  await part('1', 'a fraction takes what is before it', async () => {
    const got = {};
    for (const [w, settings] of Object.entries(WAYS)) {
      const H = await page({ settings }), T = taps(H), l = got[w] = [];
      for (const [keys, ends] of [[['3', '+', '1', '2'], 0], [['2', '(', '1', '+', '2', ')'], 0]]) { await T.key('AC'); await T.keys(keys); await hold(H, T); l.push(await val(H)); await T.key('4'); l.push(await val(H)); }
      await T.key('AC'); await T.keys(['6', '×', '1', '2']); await hold(H, T); await T.tap('#undo', 350); l.push(await val(H));
      await H.ctx.close();
    }
    const want = ['3+12/□', '3+12/4', '21+2/□', '21+2/4', '6×12'];
    return [Object.values(got).every((l) => JSON.stringify(l.map((x) => x.replace(/\s/g, ''))) === JSON.stringify(want)), got];
  });
  // (ChatGPT's review of 12-30, R08, R10) IN10: a wrong line stays as typed, with its caret; keys hidden by hand stay hidden at the end of the history after another screen
  await part('10', 'a wrong line as typed; the keys hidden by hand stay hidden', async () => {
    const H = await page({}), p = H.page; await p.locator('#expr').fill('f(x)=x^'); await p.evaluate(() => document.getElementById('expr').setSelectionRange(2, 2)); await p.locator('#expr').press('Enter'); await sleep(1200);
    const r08 = await p.evaluate(() => { const e = document.getElementById('expr'); return [e.value, e.selectionStart, document.getElementById('msg').className.includes('error')]; });
    const r10 = await p.evaluate(async () => { const F = QC.fold, w = (n) => new Promise((q) => setTimeout(q, n)); F.set(true); const a = F.by; F.set(true); const io = F.io, was = io.screen; let on = 'easy'; F.io = Object.assign({}, io, { screen: () => on }); F.screen(); const b = F.by; F.set(true, 'scroll'); const c = F.by; on = was(); F.screen(); const d = F.by; F.scrolled(true, 0, 500); await w(100); const e = F.by; F.io = io; return [a, b, c, d, e]; });
    await H.ctx.close();
    return [JSON.stringify(r08) === '["f(x)=x^",2,true]' && r10.join() === 'hand,,scroll,hand,hand', { r08, r10 }];
  });
  // (R11) IN11: what was selected is selected after the page is opened again, and typed over
  await part('11', 'a selection kept over a new start', async () => { // 'IN11' (qalc.draftto of tests/refactor/old-kept-221.json: a draft of 2.4.0 has none, and its caret stands where it was, OK02 of test-oldkept240.js)
    const H = await page({}), p = H.page; await p.locator('#expr').fill('12+345678'); await sleep(300); await p.evaluate(() => { document.getElementById('expr').setSelectionRange(3, 9); window.qalcPause(); }); await sleep(300);
    const store = await H.kept(['draft', 'draftat', 'draftto']); await H.ctx.close(); const N = await page({ store }), s = await N.page.evaluate(() => { const e = document.getElementById('expr'); return [e.value, e.selectionStart, e.selectionEnd]; }); await N.ctx.close();
    return [JSON.stringify(s) === '["12+345678",3,9]', { s, store }];
  });
  await part('2', 'two boxes, and ▶ from one to the other', async () => {
    const got = {};
    for (const [w, settings] of Object.entries(WAYS)) { const H = await page({ settings }), T = taps(H); await T.key('AC'); await hold(H, T); await T.key('7'); await T.key('▶'); await T.key('4'); got[w] = await val(H); await H.ctx.close(); }
    return [Object.values(got).every((x) => x === '7/4'), got];
  });
  await part('3', 'f(x) = … defines f', async () => {
    const H = await page({}); await eq(H, 'f(x) = x^2 + 1'); const l = [await last(H), await H.page.evaluate(() => { const t = document.getElementById('toast'), k = t.querySelector('button'); return !!k && !t.hidden; }), await sheet(H)]; await eq(H, 'f(3)'); l.push(await last(H));
    await eq(H, 'g(x) = 2 x'); await H.page.evaluate(() => document.querySelector('#toast button').click()); await sleep(900); l.push(await H.defined('g')); await H.ctx.close();
    return [l[0][0] === 'f(x) := x^2 + 1' && l[1] && !l[2].length && l[3][1] === '10' && l[4] === false, l];
  });
  await part('4', 'with an f there already', async () => {
    const H = await page({}), l = []; await eq(H, 'f(x) = x^2 + 1'); await eq(H, 'f(x) = 5'); l.push(await sheet(H), await last(H)); await eq(H, 'f(x) = x^3'); l.push(await sheet(H)); await H.page.locator('#sheet.open [data-key="define"]').tap(); await sleep(1800); await eq(H, 'f(2)'); l.push(await last(H));
    await eq(H, 'f(x) = x + 6'); await H.page.locator('#sheet.open [data-key="solve"]').tap(); await sleep(2200); l.push(await last(H)); await eq(H, 'sin(x) = 1'); l.push(await sheet(H), await last(H)); await H.ctx.close();
    return [!l[0].length && /x = 2 or x = −2/.test(l[1][1]) && l[2].join() === 'solve,define,cancel' && l[3][1] === '8' && l[4][0] === 'f(x) = x + 6' && /x = 2/.test(l[4][1]) && !l[5].length && /π/.test(l[6][1]), l];
  });
  await part('5', 'the names of the user among the suggestions', async () => {
    const H = await page({}), p = H.page, l = {}; for (const e of ['price := 1250', 'process1 := 5 m', 'f(x) := x^2 + 1']) await eq(H, e);
    for (const t of ['pr', 'p', 'f', 'price', '5 km to p']) { await p.locator('#expr').fill(t); await sleep(1500); l[t] = await p.evaluate(() => Array.from(document.querySelectorAll('#suggest .sug')).filter((x) => x.offsetParent).slice(0, 3).map((x) => [x.querySelector('b').textContent, (x.querySelector('small') || {}).textContent])); }
    await p.locator('#expr').fill('2 pr'); await sleep(900); await p.locator('#suggest .sug').first().tap(); await sleep(300); const put = await p.evaluate(() => document.getElementById('expr').value); await H.ctx.close();
    return [l.pr[0].join() === 'price,= 1250' && l.pr[1].join() === 'process1,= 5 m' && l.p.length === 2 && l.f[0][0] === 'f()' && /x/.test(l.f[0][1]) && !l.price.some((x) => x[0] === 'price') && !l['5 km to p'].some((x) => x[0] === 'price') && put === '2 price', { l, put }];
  });
  await part('6', 'the last number', async () => {
    const got = {};
    for (const w of ['plain', 'textbook']) { const H = await page({ settings: WAYS[w] }), T = taps(H), on = () => H.page.evaluate(() => !document.getElementById('lastnum').hidden), l = got[w] = []; await T.key('AC'); await T.keys(['1', '2', '+', '3', '4']); l.push(await on()); await T.keys(['5', '6']); await sleep(200); l.push(await on()); await T.tap('#lastnum', 300); await T.key('9'); l.push(await val(H), await on()); await H.ctx.close(); }
    const H = await page({}), p = H.page, sel = {};
    for (const t of ['2 − −1234', '3 × 1.2E5', '2 + 500 km/h', '345678', '12 + 34']) { await p.locator('#expr').fill(t); await sleep(400); if (await p.evaluate(() => document.getElementById('lastnum').hidden)) { sel[t] = ''; continue; } await p.locator('#lastnum').tap(); await sleep(150); sel[t] = await p.evaluate(() => { const e = document.getElementById('expr'); return e.value.slice(e.selectionStart, e.selectionEnd); }); }
    await H.ctx.close();
    return [Object.values(got).every((l) => JSON.stringify(l) === '[false,true,"12+9",false]') && Object.values(sel).join('|') === '|1234|1.2E5|500|', { got, sel }];
  });
  await part('7', 'the row of the button', async () => {
    const bad = [];
    for (const [lang, w, big] of [...['en', 'ja', 'de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW'].map((l) => [l, 320]), ['de', 360, true]]) { const H = await page({ lang, w, h: 640, big }), p = H.page; await eq(H, 'k := 2'); await p.locator('#expr').fill('12 + 345678'); await sleep(900);
      const r = await p.evaluate(() => { const l = Array.from(document.querySelectorAll('.parsed-row > button, #wholebtn, .undo.step')).filter((x) => x.offsetParent && getComputedStyle(x).visibility !== 'hidden').map((x) => { const q = x.getBoundingClientRect(); return [x.id, q.left, q.right, x.scrollWidth > x.clientWidth + 8]; }).sort((a, c) => a[1] - c[1]); return [l, l.some((x, i) => (i && x[1] < l[i - 1][2] - 1) || x[1] < 0 || x[2] > innerWidth + 1), l.some((x) => x[0] === 'lastnum')]; });
      if (r[1] || !r[2]) bad.push([lang, w, r[0]]); await H.ctx.close(); }
    return [!bad.length, bad];
  });
  await part('8', 'a unit converted in a definition', async () => {
    const H = await page({}), l = []; for (const e of ['x = 5 ft to cm', 'x × 2', 'k = 5 m to cm', 'k × 2']) { await eq(H, e); l.push(await last(H)); } await H.ctx.close();
    // (L03, 2.6.0: 10 ft until then; 152.4 cm × 2 as it is typed is 3.048 m)
    return [/152\.4 cm/.test(l[0][1]) && /304\.8 cm|3\.048 m/.test(l[1][1]) && /1000 cm|10 m/.test(l[3][1]), l];
  });
  await part('9', "5' 3\" x 2", async () => { const H = await page({}), l = []; for (const e of ["5' 3\" x 2", '5\' 3" × 2', "5' x 2"]) { await eq(H, e); l.push((await last(H))[1]); } await H.ctx.close(); return [l[0] === l[1] && !/x/.test(l[0] + l[2]), l]; });
  C.check('IN--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
