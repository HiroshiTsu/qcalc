// ((2.3.2, feature/next-42) values that are seen and were not read aloud: TB-8 the answers in the table of the calculation notes, TB-9 the power of ten in the
// details of an answer, TB-10 the tape of the Turing machine, TB-11 what is chosen, TB-12 the place in the list of Tools,
// TB-13 the signs over the field. In ja, es and en.
// use: BASE=http://127.0.0.1:8898/ node tests/ui/test-aria42.js [ja,es,en]
const { open, sleep, counter } = require('./lib-invariants'), { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8898/', LANGS = (/^http/.test(process.argv[2] || '') ? '' : process.argv[2] || '').split(',').filter(Boolean);
let ok = 0; const bad = [];
const is = (n, y, got) => { if (y) ok++; else { bad.push(n); console.log('  NG', n, got === undefined ? '' : JSON.stringify(got).slice(0, 300)); } };
(async () => {
  const b = await chromium.launch(), C = counter('A');
  for (const lang of LANGS.length ? LANGS : ['ja', 'es', 'en']) {
    const H = await open(b, BASE, C, { lang, numfmt: lang === 'es' ? 'comma' : 'dot', w: 411, h: 891, pro: true, settings: { natural: false } }), p = H.page, dec = lang === 'es' ? ',' : '.';
    // ---- TB-8: the table of the notes with a formula column, its totals; then a value changed
    await H.tool('memo'); await sleep(2500);
    await p.evaluate(() => { const P = [...document.querySelectorAll('.panel.open')].pop(), t = P.querySelector('[data-mode=table]') || P.querySelectorAll('.note-mode button')[1]; t.click(); }); await sleep(1500);
    const cells = () => p.evaluate(() => { const P = [...document.querySelectorAll('.panel.open')].pop(); return [...P.querySelectorAll('.note-fx')].filter((x) => x.getClientRects().length).map((x) => [x.textContent.trim(), x.getAttribute('aria-label')]); });
    await p.waitForFunction(() => [...document.querySelectorAll('.panel.open .note-tot')].some((x) => /\d/.test(x.textContent)), null, { timeout: 60000 }).catch(() => { }); await sleep(800); // text-ok: a digit in every language
    let c = await cells(); const shown = c.filter((x) => /\d/.test(x[0])); is(lang + ' the table has answers', shown.length >= 3, c);
    is(lang + ' every answer of the table is in its name', shown.length && shown.every((x) => x[1].endsWith(x[0])), shown.filter((x) => !x[1].endsWith(x[0])));
    is(lang + ' and where it is', shown.every((x) => x[1].length > x[0].length + 3), shown);
    await p.evaluate(() => { const P = [...document.querySelectorAll('.panel.open')].pop(), i = [...P.querySelectorAll('.note-tbl tbody input')].find((x) => /^\d+$/.test(x.value)); i.value = '7'; i.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(2500);
    const d = await cells(); is(lang + ' the new answer after a change, once', d.some((x, i) => c[i] && x[0] !== c[i][0]) && d.filter((x) => /\d/.test(x[0])).every((x) => x[1].endsWith(x[0]) && x[1].split(x[0]).length === 2), d);
    await H.back(); await sleep(300);
    // ---- TB-9
    await H.calc('12345' + dec + '678 × 9'); await sleep(500); await p.evaluate(() => [...document.querySelectorAll('#history .h-item')].pop().querySelector('.h-more').click()); await sleep(700); await p.evaluate(() => document.querySelector('#sheet [data-key=details]').click()); await sleep(5000);
    const rows = await p.evaluate(() => [...document.querySelectorAll('.dt-row')].map((x) => [x.textContent, x.getAttribute('aria-label') || '']));
    const e = rows.find((x) => /×\s10/.test(x[0])); is(lang + ' the scientific notation in words', !!e && !/E\d/.test(e[1]) && e[1].includes('1' + dec + '11') && /10.*5/.test(e[1]), rows);
    is(lang + ' (the other rows have a name with a value)', rows.length >= 3 && rows.filter((x) => x[1]).every((x) => x[1].length > 4), rows);
    await H.back(); await sleep(300);
    // ---- TB-10
    await p.evaluate(() => window.QalcLearn.it('turing')); await sleep(1800);
    const tape = () => p.evaluate(() => [...document.querySelectorAll('.panel.open .it-tm-tape')].pop().getAttribute('aria-label'));
    const t0 = await tape(); is(lang + ' the tape and its head', / 1: 1$/.test(t0) && t0.includes('1 0 1 1'), t0);
    await p.evaluate(() => { const P = [...document.querySelectorAll('.panel.open')].pop(); const k = [...P.querySelectorAll('.it-block button')].filter((x) => x.getClientRects().length); const i = k.findIndex((x) => x.textContent.trim() === '▶'); k[i].click(); }); await sleep(700); // text-ok: a sign
    const t1 = await tape(); is(lang + ' after one step', / 2: 0$/.test(t1), t1);
    await H.back(); await sleep(300);
    // ---- TB-11: what is chosen is said, not only drawn in a colour
    const on = (sel) => p.evaluate((sel) => [...document.querySelectorAll(sel)].filter((x) => x.getClientRects().length).map((x) => [x.classList.contains('on'), x.getAttribute('aria-pressed') || x.getAttribute('aria-current') || '']), sel);
    const same = (l) => l.length > 1 && l.filter((x) => x[0]).length === 1 && l.every((x) => (x[1] === 'true') === x[0]);
    await p.evaluate(() => localStorage.setItem('qalc.lists.tab', JSON.stringify('functions'))); await H.menu('lists'); await sleep(2500); let k = await on('.panel.open .cats button'); is(lang + ' the categories of the list', same(k), k.slice(0, 5));
    await p.evaluate(() => document.querySelectorAll('.panel.open .cats button')[2].click()); await sleep(800); k = await on('.panel.open .cats button'); is(lang + ' another category', same(k) && k[2][0], k.slice(0, 5)); await H.back(); await sleep(300);
    await p.evaluate(() => document.getElementById('mode-btn').click()); await sleep(900); k = await on('#sheet.open button'); is(lang + ' the kind of keys', same(k), k); await p.evaluate(() => document.querySelector('#sheet [data-key=cancel]').click()); await sleep(400);
    // ---- TB-12 (feature/next-45): a tool closed: back to its row in the list, which was drawn again meanwhile; TB-13: the band of signs over the field
    await H.menu('tools'); await sleep(900);
    for (const id of ['percent', 'sets']) { await p.evaluate((id) => { const l = document.querySelectorAll('.panel.open .tool-row[data-tool="' + id + '"]'), r = l[l.length - 1]; r.focus(); r.click(); }, id); await sleep(1700); await p.evaluate(() => window.qalcBack()); await sleep(700);
      const f = await p.evaluate(() => (document.activeElement.dataset || {}).tool || document.activeElement.className); is(lang + ' back at the row of ' + id, f === id, f); }
    await H.back(); await sleep(600);
    for (const [e, n] of [['{1,2} ∪ {2,3}', 9], ['p ∧ ¬q', 7]]) { await p.evaluate((e) => { const x = document.getElementById('expr'); x.value = e; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(900);
      const l = await p.evaluate(() => [...document.querySelectorAll('.it-band .it-band-b:not(.it-band-open)')].map((x) => x.getAttribute('aria-label') || x.textContent)); is(lang + ' the signs of the band for ' + e, l.length === n && l.every((t) => /\p{L}/u.test(t)), l); }
    await H.ctx.close();
  }
  await b.close(); is('no error of the page', !C.errors.length, C.errors.slice(0, 3));
  console.log(`test-aria42: ${ok} OK, ${bad.length} NG`); process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.log('NG', e); process.exit(1); });
