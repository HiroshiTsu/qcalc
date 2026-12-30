// (2.5.0, feature/hist-250, D-244, the owner's choice of 12-30) the lines of the history: K-5 … K-7 and H4.
//   H51 K-5: an expression typed with a decimal or %: an answer that ends is its decimal alone, in the history and in the field (1980 + 8% = 2138.4)   H52 a fraction typed, a decimal without an end: both forms, as before
//   H53 copied: what is seen; kept, #n and the file: as before; "Details" has the fraction                                                              H54 "exact" or a fraction chosen in the settings: both forms, and in the other languages
// Run: node tests/ui/test-hist250.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('H5');
(async () => {
  const b = await chromium.launch();
  const start = async (o = {}) => {
    const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740, tz: 'Asia/Tokyo' }, o)), p = H.page;
    await p.evaluate(() => { window.__copied = []; navigator.clipboard.writeText = async (t) => { window.__copied.push(t); }; });
    const T = { H, p,
      type: async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); },
      field: () => p.evaluate(() => document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim()),
      // the expression worked out: the answer seen before =, in the field after it, and the line of the history as it is seen and as it is kept
      run: async (t) => {
        const n = await p.evaluate(() => document.querySelectorAll('#history .h-item').length); await T.type(t);
        await p.waitForFunction(() => /\d/.test(document.getElementById('preview').textContent), null, { timeout: 15000 }).catch(() => { }); await sleep(250); const before = await T.field();
        await p.keyboard.press('Enter'); await p.waitForFunction((n) => document.querySelectorAll('#history .h-item').length > n, n, { timeout: 20000 }); await sleep(250); const field = await T.field();
        const line = await p.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item')).pop(), h = it._h; return { seen: it.querySelector('.h-res').textContent.replace(/\s+/g, ' ').trim(), expr: it.querySelector('.h-expr').textContent, kept: h.result, typed: h.expr }; }); // text-ok: what is seen in a line
        await T.type(''); await sleep(150); return Object.assign({ before, field }, line);
      } };
    await sleep(300);
    return T;
  };
  const same = (r, t) => [r.before, r.field, r.seen].every((x) => x === t);
  try {
    // ---- K-5
    let t = await start();
    const d = []; for (const [x, want] of [['1980+8%', '= 2138.4'], ['1e-3*4', '= 0.004'], ['8%', '= 0.08'], ['1/8+8%', '= 0.135'], ['-1980*8%', '= −158.4'], ['2x=7%', 'x = 0.035'], ['30% off 4501', '= 3150.7']]) { const r = await t.run(x); d.push([x, same(r, want), r.before, r.field, r.seen]); }
    C.check('H51', 'a decimal or % typed: the decimal alone', d.every((x) => x[1]), d);
    const f = []; for (const [x, want] of [['1/3+1/4', /7 over 12≈ 0\.583/], ['8%/3', /2 over 75≈ 0\.026/], ['sqrt(8%)', /over 5≈ 0\.282/], ['7/8', /^= 0\.875$/]]) { const r = await t.run(x); f.push([x, want.test(r.seen), r.seen]); }
    C.check('H52', 'a fraction typed, a decimal without an end: as before', f.every((x) => x[1]), f);
    const k = await t.run('1980+8%'); const no = await t.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).pop()._h.n);
    const item = t.p.locator('#history .h-item').last(); await item.locator('.h-more').tap(); await sleep(500); await t.p.evaluate(() => { document.querySelector('#sheet.open [data-key="copy-res"]').click(); }); await sleep(500);
    const copied = await t.p.evaluate(() => window.__copied.slice(-1)[0]);
    await t.type('#' + no + '*10'); await sleep(900); const ref = await t.field(); await t.type('');
    await item.locator('.h-more').tap(); await sleep(500); await t.p.evaluate(() => document.querySelector('#sheet.open [data-key="details"]').click()); await sleep(2500);
    const details = await t.p.evaluate(() => document.querySelector('#sheet.open, .panel.open').textContent.replace(/\s+/g, ' ')); await t.p.evaluate(() => window.qalcBack());
    C.check('H53', 'copied as it is seen; kept, #n and Details as before', k.kept === '2138 + 2/5 = 2138.4' && copied === '2138.4' && ref === '= 21,384' && /10692 over 5/.test(details), [k.kept, copied, ref, details.slice(0, 400)]);
    await t.H.ctx.close();
    const s = []; for (const [o, want] of [[{ settings: { fraction: 'fraction' } }, null], [{ settings: { approx: 'exact' } }, null], [{ lang: 'de', locale: 'de-DE', settings: { numfmt: 'comma' } }, '= 2138,4'], [{ lang: 'ja', locale: 'ja-JP' }, '= 2138.4']]) { t = await start(o); const r = await t.run('1980+8%'); s.push([o, want ? same(r, want) : /5/.test(r.seen) && r.seen !== '= 2138.4', r.seen]); await t.H.ctx.close(); }
    C.check('H54', 'chosen in the settings, and other languages', s.every((x) => x[1]), s);
  } catch (e) { C.check('H5..', 'the test ran', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('H5--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
