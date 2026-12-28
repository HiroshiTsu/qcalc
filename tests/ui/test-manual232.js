// QCalc 2.3.2 (fix/manual-232): what the manual says of 2.3.2 and only the page can answer (the rest is typed into the engine by tests/reading/manual-answers.cjs and app-says.cjs).
// In each of the ten languages, in its own form of numbers:
//   MN01 an answer "per" keeps the units typed: 7.2 L / (100 km), 12.5 MB/s; 90 m in h is 1.5 h; 20 C in F is 68 °F
//   MN02 no real value: root(-16, 4) is not a line of the history, and the message has what to type instead; that works
//   MN03 10% 200, 5 km 300, 2 m 30 s, 5€50, 2 hours 15 dollars: asked about, with both ways to type it; the ways the manual names are in the message
//   MN04 the card of 2.3.2: its link opens the section of 2.3.2 of the manual
//   MN05 "About this app" has the time this start took
//   MN-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-manual232.js [address]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.argv.slice(2).find((x) => /^http/.test(x)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter();
const LANGS = (process.env.LANGS || 'en,ja,de,es,fr,it,pt-BR,id,ko,zh-TW').split(','), COMMA = ['es', 'pt-BR', 'de', 'fr', 'it', 'id'];
const flat = (t) => String(t).replace(/[\s\u202f\u2009\u00a0]/g, '').replace(/−/g, '-');
(async () => {
  const b = await chromium.launch(), bad = { MN01: [], MN02: [], MN03: [], MN04: [], MN05: [] };
  for (const lang of LANGS) {
    const comma = COMMA.includes(lang), numfmt = comma ? 'comma' : 'dot', H = await open(b, BASE, C, { lang, numfmt }), own = (t) => (comma ? t.replace(/, /g, '; ').replace(/(\d)\.(?=\d)/g, '$1,') : t);
    for (const [e, is] of [['6 L/100 km × 1.2', '7.2 L / (100 km)'], ['100 MB / 8 s', '12.5 MB/s'], ['90 m in h', '1.5 h'], ['20 C in F', '68 °F']]) { const r = await H.calc(own(e)); if (r.added !== 1 || !flat(r.shown).includes(flat(own(is)))) bad.MN01.push([lang, e, r.shown, r.msg]); }
    const no = await H.calc(own('root(-16, 4)')), then = await H.calc('(-16)^(1/4)');
    if (no.added || !flat(no.msg).includes('(-16)^(1/4)') || then.added !== 1) bad.MN02.push([lang, no, then.shown]);
    for (const [e, ...ways] of [['10% 200', '10% × 200', '10 mod 200'], ['5 km 300', '5 km 300 m', '5 km × 300'], ['2 m 30 s', '2 min 30 s', '2 m × 30 s'], ['5€50', '5.50 €', '5 € × 50'], ['2 hours 15 dollars', '×', '/(2']]) { const r = await H.calc(e); if (r.added || !ways.every((w) => flat(r.msg).includes(flat(w)) || flat(r.msg).includes(flat(own(w))))) bad.MN03.push([lang, e, r]); }
    await H.page.evaluate(() => document.querySelector('[data-menu=about]').click()); await sleep(500);
    const start = await H.page.evaluate(() => (document.querySelector('.start-times') || { textContent: '' }).textContent);
    if ((start.match(/\d+/g) || []).length < 5) bad.MN05.push([lang, start]);
    await H.ctx.close();
    const N = await open(b, BASE, C, { lang, numfmt, store: { news: '2.3.1', history: [{ expr: '1/3', result: '1/3 ≈ 0.333333333333333', n: 1, approx: true, base: 10, angle: 'rad', msgs: [] }] } }); await sleep(800);
    const link = await N.page.evaluate(() => { const c = document.querySelector('#history .news-card'), l = c && Array.from(c.querySelectorAll('button, a')).find((x) => /›\s*$/.test(x.textContent) && /2\.3\.2/.test(x.textContent)); if (!l) return c ? c.textContent.slice(0, 300) : 'no card'; l.click(); return ''; });
    await sleep(1500);
    const at = await N.page.evaluate(() => { const s = document.querySelector('.manual-doc section[data-sec="new-2-3-2"]'); return { there: !!s, top: s ? Math.round(s.getBoundingClientRect().top) : null }; });
    if (link || !at.there || Math.abs(at.top) > 400) bad.MN04.push([lang, link, at]);
    await N.ctx.close();
  }
  for (const [id, what] of [['MN01', 'an answer keeps the units typed'], ['MN02', 'no real value: why, and what to type instead'], ['MN03', 'two readings: both ways'], ['MN04', 'the card opens the section of 2.3.2'], ['MN05', 'the time this start took']]) C.check(id, what + ', in ten languages', !bad[id].length, bad[id].slice(0, 6));
  C.check('MN--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
