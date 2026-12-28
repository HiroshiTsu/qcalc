// (2.2.1, NG-417, the owner's decision of 12-23) An answer the engine has as a decimal is not held back while Giac looks for its exact form: the line is
// recorded with the decimal after about 1 s, and the exact form is put beside it when it is found ("1/1260 ≈ 0.000793…", the same decimal). Until then "="
// waited for Giac up to 8 s (since Giac e6a23b06 it searches where the one before gave up at once). What was worked out from the decimal, the text typed
// meanwhile, #n, ans and the lines after it do not change. Giac's requests are held back on the page (hold: ms), so that it is slow here too.
//   GL01 the decimal first, then "exact ≈ the same decimal", in the field and in the history; #1 and ans before and after it: the same digits
//   GL02 an expression typed meanwhile: the text and the caret stay, and the line above gets its exact form
//   GL03 #1 × 2 = before it comes: the line it was taken from keeps the decimal, the new line and ans too
//   GL04 2 + 3 = before it comes: ans is 5 after it, ans2 the integral; the line gets its exact form
//   GL05 another integral = before it comes: that one is answered, its own exact form comes to its own line only
//   GL06 the line deleted, and the line edited, before it comes: nothing comes back, the edited line keeps its new answer
//   GL07 no answer at all: "Calculating… N s" is shown while Giac looks for it, and a tap stops it
//   GL08 Giac quick (not held back): one answer, as before, in one step
//   GL09 a line edited into an integral: its decimal first, then the exact form in the same line
// Run: BASE=http://127.0.0.1:PORT/ GIAC_BASE=http://127.0.0.1:PORT2/ node tests/ui/test-giaclate221.js
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('the server with Giac, GIAC_BASE');
const { chromium, counter, open, sleep } = require('./lib-invariants.js');
const C = counter('GL'), IDS = ['GL01', 'GL02', 'GL03', 'GL04', 'GL05', 'GL06', 'GL07', 'GL08', 'GL09'];
const A = 'integrate(x^4 (1-x)^5, 0, 1)', DEC = '0.000793650793650794', EXACT = '1/1260 ≈ ' + DEC, B = 'integrate(sin(x)/(x+1), 0, 1)', B_DEC = '0.284226985512411', B_EXACT = /^\(Ci\(1\).* ≈ 0\.284226985512411$/;
const is = (r, want) => (want instanceof RegExp ? want.test(String(r)) : r === want);

(async () => {
  const browser = await chromium.launch();
  try {
    if (!process.env.GIAC_BASE) for (const id of IDS) C.skip(id, 'the exact form after the decimal', 'no server with Giac (GIAC_BASE): 未実施');
    else {
      const start = async (hold) => {
        const H = await open(browser, process.env.GIAC_BASE.replace(/\/?$/, '/'), C, { settings: {} });
        await H.page.evaluate((hold) => { const D = window.QalcDev, send = D.giacSend.bind(D); window.__hold = hold; D.giacSend = (line) => (window.__hold ? setTimeout(() => send(line), window.__hold) : send(line)); }, hold);
        H.hist = () => H.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
        H.type = (v) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
        H.key = (k) => H.page.evaluate((k) => Array.from(document.querySelectorAll('#grid .key')).find((b) => b.textContent.trim() === k).click(), k); // text-ok: the labels = and AC, the same in every language
        H.until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < (ms || 40000);) { if (await f()) return true; await sleep(60); } return false; };
        // the line n: its result once it is there (ms: how long it took), and once it is want
        H.eq = async (e, n) => { await H.type(e); await sleep(350); const t = Date.now(); await H.key('='); await H.until(async () => (await H.hist()).length >= n); return { r: ((await H.hist())[n - 1] || {}).result, ms: Date.now() - t }; };
        H.gets = (n, want) => H.until(async () => is(((await H.hist())[n - 1] || {}).result, want));
        H.field = () => H.page.evaluate(() => { const x = document.getElementById('expr'); return [x.value, x.selectionStart, x.selectionEnd]; });
        H.edit = async () => { await H.key('AC'); await sleep(400); await H.page.locator('#history .h-item .h-expr').first().click(); await H.page.waitForFunction(() => document.querySelector('.h-item.editing'), null, { timeout: 20000 }); await sleep(400); };
        H.shown = () => H.page.evaluate(() => document.getElementById('preview').textContent.replace(/[\s\u00a0\u202f\u2009\u200b]+/g, '').replace(/(\d),(\d)/g, '$1.$2'));
        return H;
      };
      {
        const H = await start(1500), a = await H.eq(A, 1), f0 = await H.shown(), came = await H.gets(1, EXACT);
        await sleep(400);
        const f1 = await H.shown(), h = (await H.hist())[0];
        const r1 = await H.eq('#1 × 10^10', 2), r2 = await H.eq('ans2 × 10^10', 3);
        C.check('GL01', 'the decimal at once, then the exact form with the same decimal', a.r === DEC && a.ms < 4000 && /0\.000793650793650794/.test(f0) && !/1260/.test(f0) && came && /1260/.test(f1) && /0\.000793650793650794/.test(f1) && h.cas.check === 'verified'
          && /7936507\.93650793|7936507\.93650794/.test(r1.r) && r1.r === r2.r, { a, f0, f1, h, r1, r2 });
        await H.ctx.close();
      }
      {
        const H = await start(1500), a = await H.eq(A, 1);
        await H.type('12+34'); await H.page.evaluate(() => document.getElementById('expr').setSelectionRange(2, 2));
        const came = await H.gets(1, EXACT); await sleep(400);
        const f = await H.field(), row = await H.page.evaluate(() => document.querySelector('#history .h-item').textContent.replace(/\s+/g, ''));
        await H.key('='); await H.until(async () => (await H.hist()).length === 2); const h = await H.hist();
        C.check('GL02', 'an expression typed meanwhile stays, with its caret', a.r === DEC && came && f[0] === '12+34' && f[1] === 2 && f[2] === 2 && /1260/.test(row) && h[1].result === '46', { a, came, f, row, h: h.map((x) => x.result) });
        await H.ctx.close();
      }
      {
        const H = await start(1500), a = await H.eq(B, 1), b = await H.eq('#1 × 2', 2);
        await sleep(9000);
        const h = await H.hist(), c = await H.eq('ans + 0', 3);
        C.check('GL03', 'a line gone on from the decimal: neither changes', a.r === B_DEC && h[0].result === B_DEC && h[1].result === b.r && /^0\.56845397102482/.test(b.r) && String(c.r).split(' ≈ ').pop() === b.r, { a, b, c, h: h.map((x) => x.result) });
        await H.ctx.close();
      }
      {
        const H = await start(1500), a = await H.eq(A, 1), b = await H.eq('2+3', 2), came = await H.gets(1, EXACT);
        await sleep(400);
        const c = await H.eq('ans + 1', 3), d = await H.eq('ans3 × 10^10', 4);
        C.check('GL04', 'another line meanwhile: ans is that line', a.r === DEC && b.r === '5' && came && c.r === '6' && /^7936507\.9365079[34]/.test(String(d.r).split(' ≈ ').pop()), { a, b, came, c, d });
        await H.ctx.close();
      }
      {
        const H = await start(1500), a = await H.eq(A, 1), b = await H.eq(B, 2), came = await H.gets(2, B_EXACT);
        await sleep(3000);
        const h = await H.hist(), c = await H.eq('ans × 2', 3);
        C.check('GL05', 'another integral meanwhile: each line its own answer', a.r === DEC && b.r === B_DEC && came && h.length === 2 && h[0].result === DEC && /0\.568453971024822$/.test(c.r), { a, b, came, c, h: h.map((x) => x.result) });
        await H.ctx.close();
      }
      {
        const H = await start(1500), a = await H.eq(A, 1);
        await H.edit();
        await H.type('7 × 6'); await sleep(300); await H.key('='); const ok = await H.gets(1, '42');
        await sleep(9000);
        const h = await H.hist(), c = await H.eq('ans + 1', 2);
        C.check('GL06', 'a line edited meanwhile keeps its new answer', a.r === DEC && ok && h.length === 1 && h[0].result === '42' && !h[0].cas && c.r === '43', { a, ok, c, h });
        await H.ctx.close();
      }
      {
        const H = await start(6000);
        await H.type('integrate(x^x*sin(x)*ln(x), x)'); await sleep(350); await H.key('=');
        const seen = await H.until(async () => /\D[2-9]\D/.test(await H.shown()), 15000), t = Date.now(), at = await H.shown();
        await H.page.evaluate(() => document.getElementById('preview').click());
        const stopped = await H.until(async () => !!(await H.page.evaluate(() => document.getElementById('msg').textContent.trim() && !document.getElementById('preview').textContent.trim())), 9000), ms = Date.now() - t;
        await H.page.evaluate(() => { window.__hold = 0; });
        const c = await H.eq('1+1', 1);
        C.check('GL07', 'no answer: the seconds are shown and a tap stops it', seen && stopped && c.r === '2' && (await H.hist()).length === 1, { seen, at, stopped, ms, c });
        await H.ctx.close();
      }
      {
        const H = await start(0), a = await H.eq(A, 1);
        C.check('GL08', 'Giac quick: one answer in one step', a.r === EXACT, a);
        await H.ctx.close();
      }
      {
        const H = await start(1500), a = await H.eq('1+1', 1);
        await H.edit();
        await H.type(A); await sleep(300); const t = Date.now(); await H.key('=');
        const first = await H.gets(1, DEC), ms = Date.now() - t, then = await H.gets(1, EXACT), h = await H.hist(), c = await H.eq('ans × 1260', 2);
        C.check('GL09', 'a line edited into an integral: the decimal, then the exact form', first && ms < 5000 && then && h.length === 1 && c.r === '1', { a, first, ms, then, c, h: h.map((x) => [x.expr, x.result]) });
        await H.ctx.close();
      }
    }
  } catch (e) {
    C.check('GL-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
