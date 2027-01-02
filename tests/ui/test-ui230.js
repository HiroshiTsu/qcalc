// The improvements of the screens of 2.3.0 (D-122, handoff/reviews/ui-top-apps-1222.md): with the app's engine (tests/server/dev_server.py)
//   U401 a phone as it is at first: one chip at the top with the angle and the digits (D-169); 48 px to touch
//   U402 what is not as at first shows its chip: 16 as the base, 30 digits, always approximate; after a start too
//   U403 a chip tapped through its values does not go away under the finger; after the next start it does
//   U301 the list of functions: the name in the language first and bold, the English one after it (every function has one since docs/function-names-230); in Japanese the Japanese alone since 2.6.0 (the owner's review of the screens, SCREENS.md 32: fix/screens-words-260)
//   U302 found by that name, the function itself first
//   U201 a text copied in another app: "Paste" over the empty field, 48 px, nothing moved, and the text not read before the tap
//   U202 a tap puts it into the field (1,234.5 as pasted; full-width; a value from a list asked about); not offered again
//   U203 not while something is typed, after 10 minutes, or without a text; words with no number are not put in, and it says so
// Usage: node tests/ui/test-ui230.js [<url>]
const ARGS = require('../lib/testrun.cjs');
const NEXT_ANGLE = require('./next-angle.js');
const { chromium } = require('playwright');
const { open, counter, sleep, keyMode } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter('U');
const chips = (p) => p.evaluate(() => Array.from(document.querySelectorAll('.bar .chip')).filter((x) => x.offsetParent).map((x) => x.id.replace('chip-', '') + ':' + x.textContent));

(async () => {
  const b = await chromium.launch();
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en' }), p = H.page;
    const s = await chips(p), title = await p.evaluate(() => document.querySelector('.bar .title').offsetWidth > 20);
    C.check('U401', 'as at first: the angle only, and the name of the app has its place', s.length === 1 && s[0] === 'angle:RAD15 dig▾' && title, { s, title });
    await p.evaluate(NEXT_ANGLE); await sleep(300);
    const s2 = await chips(p);
    C.check('U401b', 'the angle changed: still the only one', s2.length === 1 && s2[0] !== s[0] && /15 dig/.test(s2[0]), s2);
    await H.ctx.close();
  }
  {
    // (D-165) DEG, then the value: two taps for each of the four; the list closes, Back closes it with nothing changed; the line kept after = is worked out again as with the chip of the digits
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: { settings: { angle: 'deg', auto_rates: false } } }), p = H.page;
    const list = () => p.evaluate(() => (document.querySelector('#sheet.open') ? Array.from(document.querySelectorAll('#sheet .quick-row')).map((r) => r.getAttribute('aria-label') + ' ' + r.children.length + ' ' + (r.querySelector('[aria-checked="true"]') || {}).textContent) : null));
    const set = () => p.evaluate(() => { const s = JSON.parse(String(localStorage.getItem('qalc.settings') || '{}').replace(/^[^{]*/, '')); return [s.angle, s.approx, s.base, s.precision]; });
    await p.click('#chip-angle'); await sleep(400); const l1 = await list(); await p.evaluate(() => window.qalcBack()); await sleep(300); const l2 = await list(), at = [];
    await p.evaluate(() => { const x = document.getElementById('expr'); x.value = '1/7'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(500); await p.evaluate(() => document.querySelector('#grid .key.eq').click()); await sleep(1500);
    for (const k of ['precision:30', 'approx:approx', 'base:16', 'angle:gra']) { await p.click('#chip-angle'); await sleep(350); await p.click('#sheet [data-key="' + k + '"]'); await sleep(900); at.push([k, await list(), (await set()).join(' '), (await chips(p)).join(' ')]); }
    const field = await p.evaluate(() => document.getElementById('expr').value);
    await p.click('#chip-angle'); await sleep(350); await p.click('#sheet [data-key="precision:other"]'); await sleep(400); const other = await p.evaluate(() => !!document.querySelector('#sheet.open input, .panel.open input, input.prompt, #sheet input'));
    C.check('U404', 'DEG opens the list; every value two taps away', !!l1 && l1.length === 4 && /3 DEG/.test(l1[0]) && /3 AUTO/.test(l1[1]) && /4 DEC/.test(l1[2]) && /7 15/.test(l1[3]) && l2 === null && at.every((x) => x[1] === null) && /30$/.test(at[0][2]) && /approx/.test(at[1][2]) && / 16 /.test(at[2][2]) && /^gra/.test(at[3][2]) && /DEG30 dig/.test(at[0][3]) && field === '1/7' && other, { l1, l2, at, field, other });
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: { settings: { base: 16, precision: 30, approx: 'approx', auto_rates: false } } }), p = H.page;
    const s = await chips(p);
    C.check('U402', 'what was changed shows after a start', s.length === 3 && /30 dig/.test(s[0]), s);
    for (let i = 0; i < 3; i++) { await p.click('#chip-base'); await sleep(250); }
    const s3 = await chips(p), base = s3.find((x) => /^base:/.test(x));
    C.check('U403', 'the base tapped to 10 again: its chip stays under the finger', base === 'base:DEC', s3);
    await sleep(800); await p.reload(); await sleep(2500);
    const s4 = await chips(p);
    C.check('U403b', 'after the next start it is not shown, the others are', s4.length === 2 && !s4.some((x) => /^base:/.test(x)), s4);
    await H.ctx.close();
  }
  // (D-169) in Simple and Convert the digits alone, and the list without the angles; the choice counts in Functions too
  for (const m of ['easy', 'conv']) {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'ja', store: { keymode: m, settings: { angle: 'deg', auto_rates: false } } }), p = H.page;
    const s = await chips(p), said = await p.evaluate(() => document.getElementById('chip-angle').getAttribute('aria-label'));
    await p.click('#chip-angle'); await sleep(400); const rows = await p.evaluate(() => Array.from(document.querySelectorAll('#sheet .quick-row')).map((x) => x.getAttribute('aria-label')));
    await p.click('#sheet [data-key="precision:50"]'); await sleep(900); const s2 = await chips(p); await keyMode(p, 'func'); const s3 = await chips(p);
    C.check('U405', m + ': the digits', s.join() === 'angle:15桁▾' && said === '有効桁数 15 桁' && rows.length === 3 && !rows.some((x) => /角度/.test(x)) && s2.join() === 'angle:50桁▾' && s3.join() === 'angle:DEG50桁▾', { s, said, rows, s2, s3 });
    await H.ctx.close();
  }
  for (const [lang, name, en, word, fn] of [['ja', '最大公約数', null, '最大公約数', 'gcd'], ['de', 'Größter gemeinsamer Teiler', 'Greatest Common Divisor', 'quadratwurzel', 'sqrt'], ['zh-TW', '最大公因數', 'Greatest Common Divisor', '平方根', 'sqrt'], ['en', 'Greatest Common Divisor', null, 'square root', 'sqrt']]) {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang, store: { 'lists.tab': 'functions' } }), p = H.page;
    await p.evaluate(async () => { document.getElementById('btn-menu').click(); await new Promise((r) => setTimeout(r, 400)); document.querySelector('#drawer [data-menu="lists"]').click(); });
    await p.waitForSelector('.panel.open .item', { timeout: 20000 });
    const rows = () => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .item')).map((x) => { const t = x.querySelector('.t'), j = t.querySelector('.ja'); return { fn: x.querySelector('.n').textContent.split('(')[0], first: t.firstChild.textContent.trim(), second: j ? j.textContent : null }; }));
    const all = await rows(), g = all.find((x) => x.fn === 'gcd'), a2 = all.find((x) => x.fn === 'accrintm');
    C.check('U301', lang, !!g && g.first === name && g.second === en && !!a2 && (lang === 'en' ? /^Accrued interest/.test(a2.first) && a2.second === null : !/^Accrued interest/.test(a2.first) && (lang === 'ja' ? a2.second === null : /^Accrued interest/.test(a2.second || ''))), { g, a2 });
    await p.fill('.panel.open input.search', word); await sleep(700);
    const f = await rows();
    C.check('U302', lang + ' ' + word, f.length > 0 && f[0].fn === fn, f.slice(0, 3));
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en' }), p = H.page;
    const copy = (text, ago) => p.evaluate(([text, ago]) => { window.__clip = { stamp: Date.now() - (ago || 0), text }; window.qalcClip(); }, [text, ago]);
    const st = () => p.evaluate(() => { const c = document.getElementById('clipbtn'), r = c.getBoundingClientRect(), k = document.getElementById('keypad').getBoundingClientRect(); return { on: !c.hidden, h: c.hidden ? 0 : Math.round(r.height - 2 * parseFloat(getComputedStyle(c, '::after').top)), top: Math.round(k.top), reads: (window.__clip || {}).reads || 0, v: document.getElementById('expr').value, toast: document.getElementById('toast').classList.contains('show') ? document.getElementById('toast').textContent : '', sheet: !!document.querySelector('#sheet.open') }; });
    const tap = async () => { await p.click('#clipbtn'); await sleep(500); return st(); };
    const s0 = await st(); await copy('1,234.5\n'); await sleep(200); const s1 = await st();
    C.check('U201', 'offered, not read', !s0.on && s1.on && s1.h >= 48 && s1.top === s0.top && s1.reads === 0, { s0, s1 });
    const s2 = await tap(); await p.evaluate(() => window.qalcClip()); const s2b = await st();
    await p.evaluate(() => { const e = document.getElementById('expr'); e.value = ''; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(300); const s2c = await st();
    C.check('U202', 'in the field, read once, not offered again', s2.v === '1234.5' && s2.reads === 1 && !s2.on && !s2b.on && !s2c.on, { s2, s2b, s2c });
    await copy('１２＋３'); const s3 = await tap();
    C.check('U202b', 'full-width', /^12\s*\+\s*3$/.test(s3.v), s3);
    await copy('7'); const s4 = await st();
    await p.evaluate(() => { const e = document.getElementById('expr'); e.value = ''; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(300); const s4b = await st();
    C.check('U203', 'not while something is typed; when it is deleted, yes', !s4.on && s4b.on, { s4, s4b });
    await copy('8'); await H.calc('2+3'); const s4c = await st();
    C.check('U203d', 'not over the line kept after =', !s4c.on && s4c.v !== '', s4c);
    await p.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === 'AC'); k.click(); }); await sleep(400);
    await copy('7', 11 * 60000); const s5 = await st(); await copy('', 0); const s5b = await st();
    C.check('U203b', 'not after 10 minutes, not without a text', !s5.on && !s5b.on, { s5, s5b });
    await copy('Hello there'); const s6 = await tap();
    C.check('U203c', 'no number: said, nothing put in', s6.v === '' && /no number/.test(s6.toast), s6);
    await copy('1200\n850\n-300'); const s7 = await tap();
    C.check('U202c', 'a list of values is asked about', s7.sheet && s7.v === '', s7);
    await H.ctx.close();
  }
  await b.close();
  C.check('U99', 'no errors of the page', !C.errors.length, C.errors);
  C.done ? C.done() : (process.exitCode = C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
