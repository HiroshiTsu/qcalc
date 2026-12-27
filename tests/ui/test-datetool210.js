// QCalc 2.1.0 (fix/date-tool; ChatGPT's reviews of 12-13: R4-10 of the fourth, A09 of the second) The tool "Dates" on the page.
//   DT01 (R4-10) in each of the 10 languages (with the number format of its country), the chip of the date box ("today" in the language)
//        tapped, 0 days after: today's date, no message (fr "aujourd’hui", it "oggi", id "hari ini", pt-BR "hoje" were refused); 100
//        days after: the date 100 days on
//   DT02 (R4-10) the word for today in any of the languages typed in another one (English: aujourd'hui with either apostrophe, oggi,
//        hari ini, hoje, heute, 今日 …): today; a word that is not one: refused
//   DT03 (A09) a date out of the calendar's range is said, not NaN: 2026-12-13 + 100,000,000 days (was "NaN-NaN-NaN (undefined)"),
//        + 10²⁰, − 740,000; the edges 9999-12-31 + 0 and 0100-01-01 + 0 kept, + 1 and − 1 past them refused; + 10 days as before
//   DT03b the message of DT03 in German
//   DT04 (A09) a year of three digits written with four (0500-06-15), as the box reads it again; days between the two edges (3,615,899, as Python’s datetime counts)
//   DT--  no page errors; no NaN or undefined shown in any of the cases
// Usage: node tests/ui/test-datetool210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const LANGS = [['ja', 'ja-JP'], ['en', 'en-US'], ['de', 'de-DE'], ['es', 'es-ES'], ['fr', 'fr-FR'], ['it', 'it-IT'], ['id', 'id-ID'], ['pt-BR', 'pt-BR'], ['ko', 'ko-KR'], ['zh-TW', 'zh-TW']];
const shown = [];
const keep = (r) => { shown.push(JSON.stringify(r)); return r; };
(async () => {
  const browser = await chromium.launch();
  // today and 100 days on, as the page's clock says (the tool's own way of writing a date: 2026-12-13, or 2026年12月13日 in Japanese)
  const days = (page, n) => page.evaluate((n) => { const d = new Date(); d.setDate(d.getDate() + n); const z = (x) => String(x).padStart(2, '0'); return { iso: d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()), ja: d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日' }; }, n);
  // DT01
  const bad1 = [];
  let H0 = null;
  for (const [lang, locale] of LANGS) {
    const H = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    await H.tool('date');
    await H.fill({ mode: 'after', n: '0' });
    const r0 = keep(await H.chip('d1', 0));
    const r100 = keep(await H.fill({ n: '100' }));
    const t0 = await days(H.page, 0), t100 = await days(H.page, 100), want = (t) => (lang === 'ja' ? t.ja : t.iso);
    const ok = !r0.msg && r0.rows.length && r0.rows[0].value.startsWith(want(t0)) && r100.rows.length && r100.rows[0].value.startsWith(want(t100));
    if (!ok) bad1.push({ lang, chip: r0.chip, box: r0.boxes.d1, msg: r0.msg, got: r0.rows.map((x) => x.value), at100: r100.rows.map((x) => x.value) });
    if (lang === 'en') H0 = H; else await H.ctx.close();
  }
  check('DT01', '(R4-10) the chip “today” of the date box in 10 languages: 0 and 100 days after it are right', !bad1.length, { bad: bad1 });
  // DT02 (English)
  const H = H0, typed = {};
  await H.fill({ mode: 'after', n: '0' });
  for (const w of ['today', 'Today', 'heute', 'hoy', "aujourd'hui", 'aujourd’hui', 'oggi', 'hari ini', 'Hari Ini', 'hoje', '오늘', '今日', '今天', ' today ']) typed[w] = keep(await H.fill({ d1: w }));
  const none = keep(await H.fill({ d1: 'tomorrow' })), t0 = await days(H.page, 0);
  check('DT02', '(R4-10) the word for today of any language typed in English: today; "tomorrow" refused',
    Object.values(typed).every((r) => !r.msg && r.rows.length && r.rows[0].value.startsWith(t0.iso)) && !!none.msg && !none.rows.length,
    { notToday: Object.entries(typed).filter(([w, r]) => !(r.rows.length && r.rows[0].value.startsWith(t0.iso))).map(([w, r]) => [w, r.msg]), none: none.msg });
  // DT03
  const far = {};
  for (const [d1, n] of [['2026-12-13', '100000000'], ['2026-12-13', '100000000000000000000'], ['2026-12-13', '-740000'], ['9999-12-31', '1'], ['0100-01-01', '-1']]) far[d1 + ' ' + n] = keep(await H.fill({ mode: 'after', d1, n }));
  const near = { '2026-12-13 10': keep(await H.fill({ d1: '2026-12-13', n: '10' })), '9999-12-31 0': keep(await H.fill({ d1: '9999-12-31', n: '0' })), '0100-01-01 0': keep(await H.fill({ d1: '0100-01-01', n: '0' })) };
  check('DT03', '(A09) out of the years 100–9999: a message and no result (100,000,000 days, 10²⁰, −740,000, one day past each edge); the edges and +10 as before',
    Object.values(far).every((r) => r.msg && !r.rows.length && !/NaN|undefined/.test(r.msg)) && near['2026-12-13 10'].rows[0].value.startsWith('2026-12-23') &&
    near['9999-12-31 0'].rows[0].value.startsWith('9999-12-31') && near['0100-01-01 0'].rows[0].value.startsWith('0100-01-01'),
    { far: Object.fromEntries(Object.entries(far).map(([k, r]) => [k, [r.msg, r.rows.map((x) => x.value)]])), near: Object.fromEntries(Object.entries(near).map(([k, r]) => [k, r.rows.map((x) => x.value)])) });
  // (DT03 in German, with its decimal comma: the message in German)
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', numfmt: 'comma' });
  await G.tool('date');
  const de = keep(await G.fill({ mode: 'after', d1: '2026-12-13', n: '100000000' }));
  await G.ctx.close();
  check('DT03b', '(A09) German: the same message in German', /^Dieses Datum läge außerhalb der Jahre 100 bis 9999/.test(de.msg) && !de.rows.length, { msg: de.msg, rows: de.rows });
  // DT04
  const y3 = keep(await H.fill({ d1: '0500-06-15', n: '0' }));
  const back = keep(await H.fill({ d1: (y3.rows[0] ? y3.rows[0].value : '').split(' ')[0] }));
  const between = keep(await H.fill({ mode: 'between', d1: '0100-01-01', d2: '9999-12-31' }));
  check('DT04', '(A09) 0500-06-15 shown with four digits and read again; the days between 0100-01-01 and 9999-12-31',
    !!y3.rows[0] && /^0500-06-15/.test(y3.rows[0].value) && !back.msg && !!back.rows[0] && back.rows[0].value === y3.rows[0].value && !!between.rows[0] && /3,615,899/.test(between.rows[0].value),
    { y3: y3.rows.map((x) => x.value), back: [back.msg, back.rows.map((x) => x.value)], between: between.rows.map((x) => x.value) });
  await H.ctx.close();
  check('DT--', 'no page errors; no NaN or undefined shown', !C.errors.length && !shown.some((s) => /NaN|undefined/.test(s)), { errors: C.errors, nan: shown.filter((s) => /NaN|undefined/.test(s)).slice(0, 3) });
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
