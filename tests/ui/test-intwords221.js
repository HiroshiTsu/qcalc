// QCalc 2.2.1 (fix/int-words-221; ST-2, the owner's decision of 12-22): the words under the steps of an integral when the angle is not in radians.
// Until then they were those of a derivative ("Derivatives are worked out in radians …") and nothing said why the steps' answer (2) is not the
// answer of the line (0.0861).
//   IW01 degrees, ∫ sin(x) from 0 to π and ∫ sin(x): the words of the integral, with the unit set, and not those of the derivative; gradians: the same
//        with gradians
//   IW02 degrees, the derivative of sin(x): its own words, as before
//   IW03 radians, and an integral with no angle in degrees: neither
//   IW04 the words in each of the 10 languages, with no English left
//   IW-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-intwords221.js
const { chromium, sleep, counter, open, textOf } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('IW');
const INT = 't.integrals-are-worked-out.4e7887', DIFF = 't.derivatives-are-worked-out.d654d2', UNIT = { deg: 't.degrees.a63788', gra: 't.gradians.252ace' };
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'ko', 'zh-TW', 'it', 'pt-BR', 'id'];
(async () => {
  const browser = await chromium.launch();
  const under = async (H, e) => {
    const n0 = (await H.lines()).length;
    await H.page.evaluate((e) => { const x = document.getElementById('expr'); x.focus(); x.value = e; x.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click(); }, e); // text-ok: the key "=" reads the same in every language
    for (let i = 0; i < 40 && (await H.lines()).length === n0; i++) await sleep(150);
    await H.page.waitForFunction(() => document.querySelector('.step-chip[data-step="steps"]'), null, { timeout: 20000 });
    await sleep(800);
    await H.page.evaluate(() => Array.from(document.querySelectorAll('.step-chip[data-step="steps"]')).pop().click());
    await H.page.waitForFunction(() => { const b = document.querySelector('#sheet.open .st-all'); return b && !b.disabled; }, null, { timeout: 60000 });
    const t = await H.page.evaluate(() => document.getElementById('sheet').textContent);
    await H.page.evaluate(() => window.qalcBack()); await sleep(500);
    return t;
  };
  const fill = (t, v) => t.replace('{0}', v).trim();
  try {
    const got = {};
    for (const angle of ['deg', 'gra', 'rad']) {
      const H = await open(browser, BASE, C, { settings: { angle } });
      const it = angle === 'rad' ? '-' : fill(H.L(INT), H.L(UNIT[angle])), d = H.L(DIFF).trim();
      const has = async (e) => { const t = await under(H, e); return [!!it && t.includes(it), t.includes(d), /Integrals are/.test(t)]; };
      got[angle] = { def: await has('integrate(sin(x), 0, pi)'), indef: await has('integrate(sin(x))'), diff: await has('diff(sin(x))'), none: await has('integrate(x^2, 0, 1)') };
      await H.ctx.close();
    }
    const is = (a, x) => JSON.stringify(a) === JSON.stringify(x);
    C.check('IW01', 'an integral in degrees and gradians: the words of the integral, with the unit set', ['deg', 'gra'].every((a) => is(got[a].def, [true, false, true]) && is(got[a].indef, [true, false, true])), got);
    C.check('IW02', 'a derivative in degrees: its own words', is(got.deg.diff, [false, true, false]), got.deg.diff);
    C.check('IW03', 'radians, and an integral with no angle: neither', Object.values(got.rad).every((x) => !x[1] && !x[2]) && is(got.deg.none, [false, false, false]), got.rad);
    const words = {}, bad = [];
    for (const lang of LANGS) {
      words[lang] = fill(textOf(INT, lang), textOf(UNIT.deg, lang));
      const H = await open(browser, BASE, C, { lang, settings: { angle: 'deg' } });
      const t = await under(H, 'integrate(sin(x), 0, pi)');
      if (!words[lang] || !t.includes(words[lang]) || (lang !== 'en' && words[lang] === words.en)) bad.push([lang, t.slice(-300)]);
      await H.ctx.close();
    }
    C.check('IW04', 'the 10 languages', bad.length === 0 && new Set(Object.values(words)).size === 10, bad.length ? bad : words);
  } catch (e) { C.check('IW..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('IW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
