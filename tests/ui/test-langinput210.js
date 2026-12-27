// QCalc 2.1.0 (fix/lang-input; ChatGPT's reviews of 12-13: A04 of the second, I-07 of the fourth) The input in each language.
//   LI01 (A04) a line #1 = 7, then max(#1;2) with the decimal comma (German) and the decimal comma with narrow spaces (French): 7, as
//        max(#1; 2) (it was refused: "#1 has “,” right after it"); with the decimal point max(#1,2) = 7; a decimal right after the
//        number of a line is still refused, said with the decimal sign typed: #1,5 (comma) and #1.5 (point)
//   LI02 (I-07) in each of the 10 languages, with the number format of its country: every tool of Tools made as a form of boxes (prices,
//        money, investing, dates and times, shapes …), every example chip and every chip of a box tapped as a person does: the same kind
//        of outcome as in English (an answer, a message, a box marked wrong) with as many rows, and no NaN, undefined or Infinity shown.
//        (A message in every language is the tool's answer to that combination; the ones of English are listed as notes. A chip of one
//        language only, as its rates of tax, has to give an answer)
//   LI03 (I-07) typed forms of the languages: full-width digits and the era in the date box (２０２６-１２-１３, 令和8年12月13日), a full-
//        width colon in the times (９：００), the word for today of another language
//   LI--  no page errors
// Usage: node tests/ui/test-langinput210.js http://127.0.0.1:8787/ [ja,en,…]
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const ONLY = ((l) => (l.length ? l : null))(ARGS.langs(''));
const C = counter(), check = C.check;
const LANGS = [['ja', 'ja-JP'], ['en', 'en-US'], ['de', 'de-DE'], ['es', 'es-ES'], ['fr', 'fr-FR'], ['it', 'it-IT'], ['id', 'id-ID'], ['pt-BR', 'pt-BR'], ['ko', 'ko-KR'], ['zh-TW', 'zh-TW']].filter((l) => !ONLY || ONLY.includes(l[0]));
const BAD = /NaN|undefined|Infinity/;
// (ONLY=LI02 runs only that part)
const PARTS = (process.env.ONLY || '').split(',').filter(Boolean), want = (id) => !PARTS.length || PARTS.includes(id);
(async () => {
  const browser = await chromium.launch();
  if (want('LI01')) {
  // LI01
  const refs = {};
  for (const [lang, locale, numfmt, sep, dec] of [['de', 'de-DE', 'comma', ';', ','], ['fr', 'fr-FR', 'space', ';', ','], ['en', 'en-US', 'dot', ',', '.']]) {
    const H = await open(browser, BASE, C, { lang, locale, numfmt });
    const one = await H.calc('7');
    refs[numfmt] = { one: one.result, tight: await H.calc('max(#' + 1 + sep + '2)'), spaced: await H.calc('max(#1' + sep + ' 2)'), decimal: await H.calc('#1' + dec + '5') };
    await H.ctx.close();
  }
  const seven = (r) => r.added === 1 && /^7$/.test(String(r.result).trim()) && !r.msg;
  check('LI01', '(A04) max(#1;2) = 7 with the decimal comma (German, French) and max(#1,2) with the point; #1,5 and #1.5 still refused, with the sign typed',
    Object.values(refs).every((r) => seven(r.tight) && seven(r.spaced) && r.decimal.added === 0 && !!r.decimal.msg) && /,/.test(refs.comma.decimal.msg) && /,/.test(refs.space.decimal.msg) && /\./.test(refs.dot.decimal.msg),
    refs);
  }
  if (want('LI02')) {
  // LI02: every tap kept by its place (tool, example, box, chip), whatever its text in the language; then each language against English:
  // the same kind of outcome (an answer, a message, a box marked) and as many rows. A message in every language is the tool's answer to
  // that combination (a stop too small for one unit of shares, …); one in some languages only is the text of a button not read. NaN,
  // undefined, Infinity: wrong in any language. The whole list in $OUT (default /tmp/langinput-li02.json)
  const taps = {}, seen = {}, bad = [];
  for (const [lang, locale] of LANGS) {
    const H = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    const ids = await H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      window.qalcOpen('tools'); await wait(700);
      return Array.from(document.querySelectorAll('.panel.open .tool-row')).map((r) => r.dataset.tool).filter((x, i, a) => a.indexOf(x) === i);
    });
    let tools = 0, n0 = 0;
    for (const id of ids) {
      await H.tool(id);
      const n = await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return P && P.querySelector('.tool-chips') ? { ex: P.querySelectorAll('.tool-chips button').length, mini: Array.from(P.querySelectorAll('.tool-mini-chips')).map((m) => [m.closest('[data-k]').dataset.k, m.querySelectorAll('button').length]) } : null; });
      if (!n) continue; // (not a form of boxes: the notes, the statistics, the converter, 3D …)
      tools++;
      const look = async (key, what) => {
        // (an answer drawn a moment later: the profile of a solid waits for the engine, up to 4 s, before it writes its rows; under qemu
        // with other tests running it came after 4 s. Up to 8 s for rows, a message or a box marked)
        let r = null;
        for (let k = 0; k < 16; k++) { await sleep(500); r = await H.read(); if (r.rows.length || r.msg || r.bad.length) break; }
        n0++;
        const shownText = JSON.stringify(r.rows) + JSON.stringify(r.table.slice(0, 40));
        const t = { lang, id, what, cls: r.bad.length ? 'bad' : r.msg ? 'msg' : r.rows.length ? 'ok' : 'empty', nrows: r.rows.length, msg: r.msg, bad: r.bad, rows: r.rows.slice(0, 3), boxes: r.boxes };
        (taps[key] = taps[key] || {})[lang] = t;
        if (BAD.test(shownText)) bad.push(Object.assign({ why: 'NaN, undefined or Infinity shown' }, t));
      };
      for (let i = 0; i < n.ex; i++) {
        const label = await H.page.evaluate((i) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), b = P.querySelectorAll('.tool-chips button')[i]; b.click(); return b.textContent; }, i);
        await look(id + '|' + i, 'example ' + label);
        // the chips of the boxes shown with this example (as "today" in the date box)
        for (const [k, m] of n.mini) for (let j = 0; j < m; j++) {
          const shown = await H.page.evaluate((k) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), row = P.querySelector('[data-k="' + k + '"]'); return !!row && !row.hidden && !(row.closest('details') && !row.closest('details').open); }, k);
          if (!shown) continue;
          const t = await H.chip(k, j);
          await look(id + '|' + i + '|' + k + '|' + j, 'example ' + label + ', chip ' + k + ' ' + t.chip);
        }
      }
    }
    seen[lang] = { tools, taps: n0 };
    await H.ctx.close();
  }
  const ref = LANGS.some((l) => l[0] === 'en') ? 'en' : LANGS[0][0];
  for (const [key, by] of Object.entries(taps)) {
    const e = by[ref];
    for (const [lang, t] of Object.entries(by)) {
      if (lang === ref) continue;
      if (!e) { if (t.cls !== 'ok') bad.push(Object.assign({ why: 'no such tap in ' + ref + ' (a chip of this language only), and not an answer' }, t)); continue; } // (the rates of tax of each country …)
      if (t.cls !== e.cls || t.nrows !== e.nrows) bad.push(Object.assign({ why: 'not as in ' + ref + ' (' + e.cls + ', ' + e.nrows + ' rows' + (e.msg ? ': ' + e.msg : '') + ')' }, t));
    }
    if (e && e.cls !== 'ok') bad.push(Object.assign({ why: 'note: not an answer in ' + ref + ' either', note: true }, e));
  }
  const real = bad.filter((b) => !b.note), notes = bad.filter((b) => b.note);
  require('fs').writeFileSync(process.env.OUT || '/tmp/langinput-li02.json', JSON.stringify({ seen, bad: real, notes }, null, 1));
  check('LI02', '(I-07) the examples and the chips of the boxes of every tool of boxes, in 10 languages: as in English, nothing wrong', !real.length && Object.values(seen).every((s) => s.tools >= 15), { seen, n: real.length, bad: real.slice(0, 6).map((b) => [b.lang, b.id, b.what, b.why, b.msg]), notes: notes.map((b) => [b.id, b.what, b.msg]) });
  }
  if (want('LI03')) {
  // LI03
  const J = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  await J.tool('date');
  const f1 = await J.fill({ mode: 'after', d1: '２０２６-１２-１３', n: '１０' }), f2 = await J.fill({ d1: '令和8年12月13日', n: '0' }), f3 = await J.fill({ d1: 'aujourd’hui', n: '0' });
  await J.tool('time');
  const f4 = await J.fill({ mode: 'add', t1: '９：００', op: 'plus', t2: '１：３０' });
  await J.ctx.close();
  check('LI03', '(I-07) full-width digits and the era in the date box, the word for today of French, a full-width colon in the times',
    !f1.msg && /^2026年12月23日/.test((f1.rows[0] || {}).value || '') && !f2.msg && /^2026年12月13日/.test((f2.rows[0] || {}).value || '') && !f3.msg && f3.rows.length === 1 && !f4.msg && /^10:30/.test((f4.rows[0] || {}).value || ''),
    { f1: [f1.msg, f1.rows.map((x) => x.value)], f2: [f2.msg, f2.rows.map((x) => x.value)], f3: [f3.msg, f3.rows.map((x) => x.value)], f4: [f4.msg, f4.rows.map((x) => x.value)] });
  }
  check('LI--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
