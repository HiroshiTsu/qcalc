// QCalc 2.0.0 (the review of 12-07 14:38, item 8): the texts of a language in two files, i18n-<lang>.js read at the start and
// i18n-<lang>-tools.js read before the first tool of IT, CAD or AR opens (app.js toolTexts)
//   SP01 German: at the start only i18n-de.js; a tool of IT opened: i18n-de-tools.js too, the tool in German; English and Japanese read neither
//   SP02 every language: the two files load, no key in both, and every text the files of the tools use (T, TF, SetErr …) is in one of them
//   SP03 the tools file missing (404): the tool opens in English, nothing breaks
const ARGS = require('../lib/testrun.cjs');
const fs = require('fs'), path = require('path');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8860);
const ASSETS = process.env.DEV_ASSETS || path.join(__dirname, '../../app/assets');
const C = counter(), check = C.check;
const scripts = (page) => page.evaluate(() => Array.from(document.scripts).map((s) => (s.src || '').split('/').pop()).filter((x) => /^i18n-/.test(x)));
(async () => {
  const browser = await chromium.launch();
  // SP01
  const de = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang: 'de' });
  const s0 = await scripts(de.page);
  await de.page.evaluate(() => window.QalcLearn.it('regex')); await de.page.waitForSelector('.panel.open textarea'); await sleep(700);
  const s1 = await scripts(de.page), hint = await de.page.evaluate(() => (Array.from(document.querySelectorAll('.panel.open .form-hint')).pop() || {}).textContent || '');
  const other = {};
  for (const lang of ['en', 'ja']) { const H = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang }); await H.page.evaluate(() => window.QalcLearn.it('regex')); await H.page.waitForSelector('.panel.open textarea'); await sleep(500); other[lang] = await scripts(H.page); await H.ctx.close(); }
  check('SP01', 'German: i18n-de.js at the start, i18n-de-tools.js with the first tool (the tool in German); English and Japanese read neither',
    s0.join() === 'i18n-de.js' && s1.join() === 'i18n-de.js,i18n-de-tools.js' && /^Wie in Programmen/.test(hint) && !other.en.length && !other.ja.length, { s0, s1, hint: hint.slice(0, 60), other });
  // SP02
  const LIT = String.raw`(?:'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")`;
  const re = new RegExp(String.raw`(?<![\w$])(?:[A-Za-z_$][\w$]*\.)?(T|TF|SetErr|Err)\(\s*(` + LIT + String.raw`)\s*,\s*` + LIT, 'g');
  const used = new Set();
  for (const f of fs.readdirSync(ASSETS).filter((x) => /^(it(-[a-z0-9]+)?|cad|ar)\.js$/.test(x))) { const src = fs.readFileSync(path.join(ASSETS, f), 'utf8'); let m; while ((m = re.exec(src))) { try { used.add(Function('return ' + m[2])()); } catch (e) { /* (not a plain string) */ } } }
  // (texts with nothing to translate; (2.2.0, D-060【１】) the first string of a call is the ID of its sentence: their IDs too)
  const SKIP = [' ', '', '?', ': ', ' / '], skip = new Set(SKIP.concat(SKIP.map(require('../lib/i18n-catalog.cjs').idOf)));
  const rep = {};
  for (const l of ['de', 'es', 'fr', 'ko', 'zh-TW', 'it', 'pt-BR', 'id']) {
    const w = {}; Function('window', fs.readFileSync(path.join(ASSETS, 'i18n-' + l + '.js'), 'utf8'))(w);
    const w2 = {}; Function('window', fs.readFileSync(path.join(ASSETS, 'i18n-' + l + '-tools.js'), 'utf8'))(w2);
    const b = w.QCALC_I18N[l]().texts, t = w2.QCALC_I18N_TOOLS[l]();
    rep[l] = { base: Object.keys(b).length, tools: Object.keys(t).length, both: Object.keys(t).filter((k) => k in b).length, missing: Array.from(used).filter((k) => !skip.has(k) && !(k in b) && !(k in t)).slice(0, 5) };
  }
  check('SP02', 'every language: the two files load, no key in both, every text of the tools translated (' + used.size + ' texts)', Object.values(rep).every((r) => r.tools > 2000 && r.both === 0 && !r.missing.length), rep);
  // SP03
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
  await ctx.route('**/i18n-de-tools.js', (r) => r.fulfill({ status: 404, body: '' }));
  await ctx.addInitScript(() => { try { if (sessionStorage.getItem('s3')) return; sessionStorage.setItem('s3', '1'); localStorage.clear(); localStorage.setItem('qalc.lang', '"de"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); } catch (e) { } });
  const p3 = await ctx.newPage(), err3 = [];
  p3.on('pageerror', (e) => err3.push(e.message));
  await p3.goto(BASE + '?pro=all');
  await p3.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await p3.waitForFunction(() => !!window.QalcLearn); await p3.evaluate(() => window.QalcLearn.it('regex')); await p3.waitForSelector('.panel.open textarea'); await sleep(700);
  const hint3 = await p3.evaluate(() => (Array.from(document.querySelectorAll('.panel.open .form-hint')).pop() || {}).textContent || '');
  check('SP03', 'the tools file missing: the tool opens in English, no page error', /^As in programs/.test(hint3) && !err3.length, { hint3: hint3.slice(0, 60), err3 });
  check('SP--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
