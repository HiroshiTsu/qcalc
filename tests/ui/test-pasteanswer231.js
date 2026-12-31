// QCalc (feature/next-money-45, AS-1): an answer of QCalc copied in its two forms, "27/32 = 0.84375", and pasted back is its exact one. As it stands it is a comparison (= true), "7/12 ≈ …" was refused.
//   PA01 "Copy result" and paste, worked out: the same value (what was typed as it stands, 27/32, is answered by its decimal alone) (ja, de)     PA02 what is no such answer goes in as it is     PA03 into the middle of an expression     PA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-pasteanswer231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch();
  for (const lang of ['ja', 'de']) {
    const comma = lang === 'de', d = (t) => (comma ? t.replace(/\./g, ',') : t), H = await open(b, BASE, C, { lang, numfmt: comma ? 'comma' : 'dot' }), p = H.page;
    await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__c = t; return Promise.resolve(); } } }));
    const field = () => p.evaluate(() => document.getElementById('expr').value), set = (t, at) => p.evaluate(([t, at]) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(at === undefined ? t.length : at, at === undefined ? t.length : at); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [t, at]);
    // (a paste: the page's own, or the browser's when the page leaves it)
    const paste = (t) => p.evaluate((t) => { const e = document.getElementById('expr'), D = new DataTransfer(); D.setData('text/plain', t); if (e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: D, bubbles: true, cancelable: true }))) { const a = e.selectionStart; e.setRangeText(t, a, e.selectionEnd, 'end'); e.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste' })); } }, t);
    const eq = async () => { const n = await p.evaluate(() => document.querySelectorAll('#history > .h-item').length); await sleep(250); await p.keyboard.press('Enter'); for (let i = 0; i < 80 && await p.evaluate(() => document.querySelectorAll('#history > .h-item').length) <= n; i++) await sleep(100); await sleep(300); return p.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item')).pop()._h.result); };
    const copied = () => p.evaluate(async () => { window.__c = null; Array.from(document.querySelectorAll('#history > .h-item')).pop().querySelector('.h-more').click(); await new Promise((r) => setTimeout(r, 450)); document.querySelector('#sheet.open [data-key="copy-res"]').click(); await new Promise((r) => setTimeout(r, 400)); return window.__c; });
    const bad = []; // (2.5.0, K-5: -34e-3 is typed as a decimal, and its answer is the decimal alone)
    for (const [t, two] of [['54/64', true], ['91/64', true], ['1/3 + 1/4', true], ['-34e-3', false], ['5/2 m + 1/8 m', false], ['sqrt(8)', false], ['1/7', false]]) { await set(d(t)); const was = await eq(), c = await copied(); await set(''); await paste(c); const got = await field(), now = await eq(); const last = (x) => String(x).split(/[=≈]/).pop().trim(); if (last(now) !== last(was) || (two && (!/[=≈]/.test(c) || /[=≈]/.test(got)))) bad.push([t, c, got, was, now]); }
    C.check('PA01', lang + ': copied, pasted and worked out: the same', !bad.length, bad);
    const kept = []; for (const t of ['x = 5', '1/2 = ' + d('0.6'), '3 + 4 = 7', d('2.5') + ' km']) { await set(''); await paste(t); const g = await field(); if (g.replace(/\s/g, '') !== t.replace(/\s/g, '')) kept.push([t, g]); }
    C.check('PA02', lang + ': another text goes in as it is', !kept.length, kept);
    await set('2 × (', 5); await paste('27/32 = ' + d('0.84375')); const mid = await field();
    C.check('PA03', lang + ': into an expression', mid.replace(/\s/g, '').startsWith('2×(27/32') && !mid.includes('='), mid);
    await H.ctx.close();
  }
  C.check('PA--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
