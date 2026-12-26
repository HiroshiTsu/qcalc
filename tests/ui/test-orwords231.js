// QCalc 2.3.1 (fix/similar-5b-231, the owner's list of 12-26): the or and and of an answer (x = 3 or x = 2) in the ten languages of the page.
//   OR01 seen: under the field after = and in the history; the words of the language, ∧ in Spanish (its y is a letter of the answer)
//   OR02 heard: the line said to a screen reader has them too
//   OR03 kept: the history has the engine's or and and, which QCalc reads in every language; #n gives the solutions (the copy, the file: tests/refactor/or-words-231.cjs)
//   OR05 an answer without them is as before
//   OR-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-orwords231.js [--langs en,ja]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', k = process.argv.indexOf('--langs');
const WORDS = { en: ['or', 'and', 'en-US'], ja: ['または', 'かつ', 'ja-JP'], de: ['oder', 'und', 'de-DE'], es: ['o', '∧', 'es-ES'], fr: ['ou', 'et', 'fr-FR'], it: ['oppure', 'e', 'it-IT'], 'pt-BR': ['ou', 'e', 'pt-BR'], id: ['atau', 'dan', 'id-ID'], ko: ['또는', '그리고', 'ko-KR'], 'zh-TW': ['或', '且', 'zh-TW'] };
const C = counter(), plain = (t) => String(t).replace(/[\u00a0\u202f\u2009]/g, ' ').trim();
(async () => {
  const browser = await chromium.launch();
  for (const lang of k > 0 ? process.argv[k + 1].split(',') : Object.keys(WORDS)) {
    const [or, and, locale] = WORDS[lang], H = await open(browser, BASE, C, { lang, locale }), p = H.page;
    const seen = async (e) => { await H.calc(e); await sleep(300); return p.evaluate(() => ({ now: document.getElementById('preview').innerText.trim(), said: document.getElementById('status').textContent, kept: JSON.parse(localStorage.getItem('qalc.history').replace(/^\u0001g\d+\u0001/, '')).pop() })); };
    const a = await seen('x^2=4'), b = await seen('x^2 != 4'), two = 'x = 2 ' + or + ' x = −2', both = 'x ≠ 2 ' + and + ' x ≠ −2';
    const c = await seen('5!'), d = await seen('#1 × 3'), rows = await p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item .h-res')).map((x) => x.innerText.trim()));
    C.check('OR01', lang + ' seen', plain(a.now) === two && plain(b.now) === both && plain(rows[0]) === two && plain(rows[1]) === both, [a.now, b.now, rows]);
    C.check('OR02', lang + ' heard', a.said.endsWith(two) && b.said.endsWith(both), [a.said, b.said]);
    C.check('OR03', lang + ' kept', a.kept.result === 'x = 2 or x = −2' && b.kept.result === 'x ≠ 2 and x ≠ −2' && /^\[6 {1,2}[−-]6\]$/.test(d.kept.result.replace(/[\u202f\u2009]/g, ' ')), [a.kept.result, b.kept.result, d.kept.result]);
    C.check('OR05', lang + ' others as before', plain(c.now) === '= 120', c.now);
    await H.ctx.close();
  }
  C.check('OR--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await browser.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
