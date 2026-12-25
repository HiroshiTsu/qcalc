// QCalc 2.2.2 (fix/messages-222, NG-149): no message of the engine is shown in English to a person who reads another language. The messages themselves are all looked at by
// tests/reading/engine-messages.cjs (from the source); here a few of them on the screen, through the real engine, under the field and in the history, in each language.
//   MS01  E alone, while it is typed     MS02  the lines of the history     MS03  English stays as the engine says it     MS--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-messages222.js
const { chromium, counter, open, inPage } = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('MS');
const LINES = ['bin("12")', 'root(2, 0)', 'float("111", "x")', 'atom(Xx, mass)', 'cross([1 2], [1 2])', 'x+1 where sin(x)', 'besselj(1.5, -2)', 'raid(9, 4, 4)', '5E'];
// the words of the engine's own sentences ("dimension(Vector 1)" and "sin(x rad)" are expressions)
const ENGLISH = /\b(?:was|ignored|with base|must be|that|Object|available|Unhandled|expression:|nonzero|integer|Unknown|level|in \w+\(\))\b/;
const ONE = { ja: '前と後ろに数を書きます', de: 'Vor und nach E steht eine Zahl', es: 'un número delante y otro detrás', fr: 'entre deux nombres', id: 'angka di depan', it: 'un numero prima e uno dopo', ko: '앞뒤에 수를', 'pt-BR': 'um número antes e outro depois', 'zh-TW': '前後都要有數字' };
(async () => {
  const browser = await chromium.launch();
  try {
    for (const lang of Object.keys(ONE).concat('en')) {
      const H = await open(browser, BASE, C, { settings: { angle: 'rad' }, lang }), p = H.page;
      await p.evaluate(inPage);
      const typed = await p.evaluate(async () => { const S = window.__sw, i = document.querySelector('#expr'); S.set(i, 'E'); return S.settle(() => document.querySelector('#msg').textContent || S.notYet(), 8000); });
      if (lang === 'en') C.check('MS03', 'English: E alone', typed === 'Character \'E\' was ignored in the number "E" with base 10.', typed);
      else C.check('MS01', lang + ': E alone', String(typed).includes(ONE[lang]) && !ENGLISH.test(typed), typed);
      if (lang === 'en') { await H.ctx.close(); continue; }
      const bad = [], said = [];
      for (const t of LINES) {
        const got = await p.evaluate(async (t) => { const S = window.__sw; const all = () => Array.from(document.querySelectorAll('.h-msg, #msg')).map((x) => x.textContent.trim()).filter(Boolean); const x = document.querySelector('#expr'); S.set(x, ''); await S.wait(200); const was = all().join(); S.set(x, t); await S.wait(300); S.key('='); return S.settle(() => { const m = all(); return m.length && m.join() !== was ? m : S.notYet(); }, 8000); }, t); // (most of these give no line: said under the field)
        if (!Array.isArray(got) || got.some((x) => ENGLISH.test(x.replace(/"[^"]*"/g, '')))) bad.push([t, got]); else said.push(got[got.length - 1]);
      }
      C.check('MS02', lang + ': ' + LINES.length + ' lines', !bad.length, bad.length ? bad : said);
      await H.ctx.close();
    }
  } catch (e) { C.check('MS..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('MS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
