// 2.3.1 (fix/cur-big-231, CU-3): the list "Choose a currency" with large text. Beside the flag and the code a long word of a name was broken in the middle
// (estad-ounid-ense, Angolani-scher: 320 px, text 200 %); the name goes under its code where its longest word does not fit.
//   CB01 es, de, fr, 320 × 640, text 200 %: no word broken that is no wider than the row, nothing over anything, nothing out of the row
//   CB02 the same rows with the text as it is: the name beside the code in every row (as before)
// Usage: node tests/ui/test-curbig231.js http://127.0.0.1:8791/
const lib = require('./lib-review210.js'), { sleep } = lib, C = lib.counter('CB'), BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const look = () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), broken = [], over = [], under = []; let n = 0; const g = document.createRange();
  for (const e of P.querySelectorAll('.cur-row')) { n++; const [b, nm] = [e.querySelector('b'), e.querySelector('.cur-name')], q = b.getBoundingClientRect(), r = nm.getBoundingClientRect(), t = nm.childNodes[0], room = e.clientWidth - 24;
    if (r.top >= q.bottom - 1) under.push(e.dataset.code); else if (r.left < q.right) over.push(e.dataset.code);
    if (e.scrollWidth > e.clientWidth + 1 || r.right > e.getBoundingClientRect().right) over.push(e.dataset.code + ' wide');
    for (const m of t.textContent.matchAll(/[\p{L}\p{M}]+/gu)) { g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); const w = Array.from(g.getClientRects()); if (new Set(w.map((x) => Math.round(x.top / 4))).size > 1 && w.reduce((s, x) => s + x.width, 0) < room) broken.push(e.dataset.code + ' ' + m[0]); } }
  return { n, broken, over, under: under.length }; };
(async () => {
  const b = await lib.chromium.launch();
  for (const [lang, locale] of [['es', 'es-PE'], ['de', 'de-DE'], ['fr', 'fr-FR']]) for (const big of [true, false]) {
    const H = await lib.open(b, BASE, C, { lang, locale, w: 320, h: 640, big });
    await H.tool('convert'); await H.page.waitForFunction(() => document.querySelectorAll('.panel.open .cur-btn').length > 1 && document.querySelector('.panel.open [data-kind=Currency]'), null, { timeout: 20000 });
    await H.page.evaluate(() => document.querySelector('.panel.open [data-kind=Currency]').click()); await sleep(600); await H.page.evaluate(() => document.querySelectorAll('.panel.open .cur-btn')[1].click()); await H.page.waitForSelector('.panel.open .cur-row'); await sleep(400);
    const r = await H.page.evaluate(look);
    if (big) C.check('CB01', lang + ', text 200 %: no word broken, nothing over or out', r.n >= 148 && !r.broken.length && !r.over.length && r.under > 0, r);
    else C.check('CB02', lang + ', the text as it is: every name beside its code', r.n >= 148 && !r.broken.length && !r.over.length && r.under === 0, r);
    await H.ctx.close();
  }
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', e.message); process.exit(1); });
