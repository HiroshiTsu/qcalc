// (2.3.1, D-197) The last two of the review: how 1½ of the textbook input is read, and the unit of a speed squared. In 10 languages where a text is shown.
//   LT01 the textbook input: 1 and ½ side by side are times, 0.5, and one line says so, with what to type for 1½, also after = and in the line kept (until 2.3.0: 0.5 with nothing said); 1 × ½ and 1 (½) in brackets have no such line
//   LT02 a formula copied with its fraction, 1\frac{1}{2}, pasted into the field: the same line
//   LT03 (5 m/s)² is 25 m²/s², 4186 J/(kg °C) × 5 K 20.93 kJ/kg, and "to Gy" is in Gy; the lines kept, and ans × 2 after them
// Run: node tests/ui/test-last3-231.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8787);
const C = counter('LT'), LANGS = ['en', 'ja', 'de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW'];
const look = (p) => p.evaluate(() => ({ v: document.getElementById('expr').value, pre: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), note: document.getElementById('msg').textContent, wide: document.documentElement.scrollWidth - innerWidth }));
const put = async (p, t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(1300); return look(p); };
(async () => {
  const b = await chromium.launch();
  try {
    for (const lang of LANGS) {
      const H = await open(b, BASE, C, { lang, w: 360, h: 740, settings: { textbook: true, natural: true } }), p = H.page;
      await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 20000 });
      const tex = async (t) => { await p.evaluate((t) => { const f = document.getElementById('mlfield'); f.executeCommand('deleteAll'); f.executeCommand(['insert', t]); f.dispatchEvent(new Event('input')); }, t); await sleep(1300); return look(p); };
      const one = await tex('1\\frac{1}{2}'), km = lang === 'en' ? await tex('2\\frac{3}{4}+1') : null, kept = await (async () => { await tex('1\\frac{1}{2}'); await enter(p, { press: () => p.evaluate(() => [...document.querySelectorAll('#grid .key')].find((x) => x.textContent.trim() === '=' && x.offsetParent).click()), after: 700 }); const h = ((await H.kept(['history'])).history || []).slice(-1)[0] || {}; return { shown: (await look(p)).note, line: h.msgs || [], result: h.result }; })(), times = await tex('1\\cdot\\frac{1}{2}'), own = await tex('1\\left(\\frac{1}{2}\\right)'); // text-ok: the = of the keys
      C.check('LT01', lang + ' ' + one.note, /0[.,]5/.test(one.pre) && /1 × 1\/2/.test(one.note) && /1 \+ 1\/2/.test(one.note) && one.wide <= 0 && !times.note && !own.note && /1 × 1\/2/.test(kept.shown) && kept.line.some((m) => /1 × 1\/2/.test(String(m.text || m))) && (!km || /\(2 \+ 3\/4\)/.test(km.note)), { one, km, kept, times: times.note, own });
      await H.ctx.close();
    }
    const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { textbook: false } }), p = H.page;
    await H.ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
    const copied = await put(p, '1\\frac{1}{2}'), typed = await put(p, '1(1/2)');
    C.check('LT02', 'copied, and typed with its brackets', /1 × 1\/2/.test(copied.note) && !typed.note, { copied, typed });
    const got = []; for (const [t, w] of [['(5 m/s)^2', '25 m²/s²'], ['ans*2', '50 m²/s²'], ['4186 J/(kg °C) * 5 K', '20.93 kJ/kg'], ['(5 m/s)^2 to Gy', '25 Gy'], ['ans*2', '50 Gy']]) {
      await put(p, t); await enter(p, { press: () => p.keyboard.press('Enter'), after: 700 });
      const h = ((await H.kept(['history'])).history || []).slice(-1)[0] || {}; got.push([t, h.result, w]);
    }
    C.check('LT03', 'the unit of what is no dose', got.every(([, r, w]) => String(r).split(/ [=≈] /).pop().replace(/\s/g, ' ') === w), got);
    await H.ctx.close();
  } catch (e) { C.check('LT..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('LT--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
