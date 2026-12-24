// QCalc 2.3.0 (fix/conv-first-230, NG-741): the converter while its units are still being read (the first time it is opened: the engine sends them): what is typed takes the
// place of the 1 there, and is still there when the units have come. The list of units is held back 2.5 s here, so that it does not depend on how fast the machine is.
//   CF01 Conversion chosen at the top left: 5 typed at once is 5, then 5 km = 3.106856 mi     CF02 = pressed too: the line of 5 km in the history, one
//   CF03 the units kept from the last time stay (kg → lb), with what is typed early     CF04 the tool "Convert units", typed in early     CF05 nothing typed: the value kept, chosen
//   CF-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-convfirst230.js
const { chromium, counter, open, sleep } = require('./lib-invariants.js');
const { keyMode } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('CF');
(async () => {
  const browser = await chromium.launch();
  const start = async (conv) => {
    // (the question for the units, held back until the test lets it go: a fast computer had them before the field was touched, and nothing was typed early. The question, not what the POST
    // answers: the answers of the engine come by another way, tests/server/dev.js, and holding the POST back held nothing)
    const before = () => { const real = window.fetch; let go; const gone = new Promise((k) => { go = k; }); window.letUnitsGo = go; window.fetch = async (...a) => { const body = a[1] && String(a[1].body || ''); if (/"catalog"/.test(body) && /"kind":"units"/.test(body)) { window.__held = (window.__held || 0) + 1; await gone; } return real(...a); }; };
    const H = await open(browser, BASE, C, { settings: { angle: 'rad' }, lang: 'en', store: conv ? { conv } : {}, before }), p = H.page;
    H.tap = async (sel) => { const q = await p.evaluate((s) => { const e = s[0] === '#' ? document.querySelector(s) : Array.from(document.querySelectorAll('#grid .key')).find((x) => x.offsetParent && x.textContent.trim() === s), r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel); await p.touchscreen.tap(q[0], q[1]); await sleep(120); }; // text-ok: 5, 8, 9 and = read the same in every language
    H.is = () => p.evaluate(() => { const v = Array.from(document.querySelectorAll('#convpane input')), s = document.querySelectorAll('#convpane .cp-row select'), f = v[0]; return { a: f.value, b: v[1].value, ua: s[0].selectedOptions[0] && s[0].selectedOptions[0].text.split(' ')[0], ub: s[1].selectedOptions[0] && s[1].selectedOptions[0].text.split(' ')[0], all: f.selectionStart === 0 && f.selectionEnd === f.value.length, held: window.__held || 0 }; });
    H.done = async () => { await p.evaluate(() => window.letUnitsGo()); for (let i = 0; i < 80; i++) { await sleep(100); const s = await H.is(); if (s.ua && s.b) return s; } return H.is(); };
    H.lines = () => p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((h) => h.expr); });
    return H;
  };
  try {
    let H = await start();
    await keyMode(H.page, 'conv'); await H.tap('5');
    let early = await H.is(), late = await H.done();
    C.check('CF01', '5 typed before the units have come: 5, and 5 km = 3.106856 mi after', early.held >= 1 && !early.ua && early.a === '5' && late.a === '5' && late.ua === 'km' && late.ub === 'mi' && /^3[.,]106\s?856$/.test(late.b), { early, late });
    await H.ctx.close();
    H = await start();
    await keyMode(H.page, 'conv'); await H.tap('5'); await H.tap('=');
    late = await H.done(); await sleep(1500);
    const l = await H.lines();
    C.check('CF02', '= pressed before too: the one line', late.a === '5' && l.length === 1 && /^5 km to mi$/.test(l[0]), { late, l });
    await H.ctx.close();
    H = await start({ kind: 'Mass', a: 'kg', b: 'lb', va: '70' });
    await keyMode(H.page, 'conv'); const was = await H.is(); await H.tap('8');
    early = await H.is(); late = await H.done();
    C.check('CF03', 'the units of the last time, and the 8 typed early in the place of the 70 kept', was.a === '70' && early.a === '8' && late.a === '8' && late.ua === 'kg' && late.ub === 'lb' && /^17[.,]63/.test(late.b), { was, early, late });
    await H.ctx.close();
    H = await start();
    const tool = await H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms)); window.qalcOpen('convert'); await wait(300);
      const P = Array.from(document.querySelectorAll('.panel.open')).pop(), i = P.querySelector('.conv-row input'); i.value = '5'; i.dispatchEvent(new Event('input', { bubbles: true }));
      const e = i.value, n = P.querySelectorAll('.conv-row select')[0].options.length; let b = ''; window.letUnitsGo();
      for (let k = 0; k < 80 && !b; k++) { await wait(100); b = P.querySelectorAll('.conv-row input')[1].value; }
      return { early: e, units: n, late: i.value, b };
    });
    C.check('CF04', 'the tool', tool.units === 0 && tool.late === '5' && /^3[.,]106/.test(tool.b), tool);
    await H.ctx.close();
    H = await start({ kind: 'Mass', a: 'kg', b: 'lb', va: '70' });
    await keyMode(H.page, 'conv'); late = await H.done(); await H.tap('9'); const typed = await H.done();
    C.check('CF05', 'nothing typed early: the 70 kept is shown, chosen, and 9 takes its place', late.a === '70' && late.all && late.ua === 'kg' && typed.a === '9', { late, typed });
    await H.ctx.close();
  } catch (e) { C.check('CF..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('CF--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
