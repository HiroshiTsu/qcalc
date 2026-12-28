// QCalc 2.2.0 (fix/about-translation, M2 of review/coordinator-220): the paragraph of "About this app" (its English is two strings
// joined with +) lost its translations in the 8 languages (refactor/i18n-orphans took them out as orphans: the ratchet did not join
// the strings). Each language shows the paragraph in its own words again.
//   AB01–AB08 de, es, fr, it, pt-BR, id, ko, zh-TW: the card of the engine in About is the translation of i18n-<lang>.js (its first
//             words), not the English "All calculations are done by"
//   AB09 English and Japanese as before
//   AB-- no page errors
// Usage: node tests/ui/test-about220.js http://127.0.0.1:8787/      exit code 0 only when every item passed
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const fs = require('fs');
const path = require('path');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const ASSETS = path.join(__dirname, '..', '..', 'app', 'assets');
// the translation of the paragraph in a language file: the value of its key, the paragraph's ID ((2.2.0, D-060【１】) the IDs of the
// sentences: 't.all-calculations-are-done-by.3ff0c4'), or until then its English
function translated(lang) {
  const w = {};
  Function('window', fs.readFileSync(path.join(ASSETS, 'i18n-' + lang + '.js'), 'utf8'))(w);
  const t = w.QCALC_I18N[lang]().texts, k = Object.keys(t).find((x) => x.indexOf('t.all-calculations-are-done-by.') === 0 || x.indexOf('All calculations are done by <b>libqalculate</b>') === 0);
  return k ? t[k] : null;
}
async function aboutCard(H) {
  return H.page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    document.getElementById('btn-menu').click(); await wait(500);
    Array.from(document.querySelectorAll('#drawer button')).find((b) => /ⓘ/.test(b.textContent)).click(); await wait(900);
    const P = Array.from(document.querySelectorAll('.panel.open')).pop();
    const c = Array.from(P.querySelectorAll('.card')).find((x) => /<b>libqalculate<\/b>/.test(x.innerHTML)); // (the paragraph: libqalculate in bold)
    return c ? c.textContent.replace(/\s+/g, ' ').trim() : '';
  });
}
(async () => {
  const browser = await chromium.launch();
  try {
    const L = [['de', 'de-DE', 'comma'], ['es', 'es-ES', 'comma'], ['fr', 'fr-FR', 'space'], ['it', 'it-IT', 'comma'], ['pt-BR', 'pt-BR', 'comma'], ['id', 'id-ID', 'comma'], ['ko', 'ko-KR', 'dot'], ['zh-TW', 'zh-TW', 'dot']];
    let n = 0;
    for (const [lang, locale, numfmt] of L) {
      n++;
      const want = translated(lang), first = want ? want.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 30) : null;
      const H = await open(browser, BASE, C, { lang, locale, numfmt });
      const got = await aboutCard(H);
      check('AB0' + n, lang + ': "' + got.slice(0, 60) + '…"', !!first && got.indexOf(first) === 0 && got.indexOf('All calculations are done by') < 0, { first, got: got.slice(0, 120) });
      await H.ctx.close();
    }
    const out = [];
    for (const [lang, locale] of [['en', 'en-US'], ['ja', 'ja-JP']]) {
      const H = await open(browser, BASE, C, { lang, locale });
      out.push(await aboutCard(H));
      await H.ctx.close();
    }
    check('AB09', 'en and ja: "' + out[0].slice(0, 40) + '…", "' + out[1].slice(0, 30) + '…"', out[0].indexOf('All calculations are done by libqalculate') === 0 && out[1].indexOf('計算はすべて') === 0, out);
  } catch (e) { check('AB??', 'the test ran', false, String(e && e.stack || e).slice(0, 400)); }
  check('AB--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done && C.done();
  process.exitCode = C.failed === 0 && C.passed === 10 ? 0 : 1;
  console.log(JSON.stringify({ passed: C.passed, failed: C.failed }));
})();
