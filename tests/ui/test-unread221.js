// QCalc 2.2.1 (D-140, NG-83 to NG-85): what cannot be read is said, and does not go to the engine as it is typed.
//   UR01 while more may be typed (5 +, max(5, , 2 × ( , 3 ÷ ): the answer up to there, pale, and no word (D-144); = keeps it, and says what was ignored (reworded, D-205). 1.5 + sin( is stopped by = (LO-1).
//        Nothing but signs (−, 2.2.0's too): no answer, no word
//   UR02 7 ×× 3, max(5,), 8+%, (=70)!, 1.2.3, ⌊2.5): said in the preview and after =, no answer, no line in the history (2.3.1, D-195 (1): max(5,), a place still empty, is said only after =)
//   UR03 ½, 2½, 5‱, 5_000, 1…5, .* have their answers
//   UR04 a ")" too many: worked out, and the reading line has the bracket that was put in (5+3)×2 as (5 + 3) × 2
//   UR05 the answer −γ of digamma(1), and one with ℑ, used by ans and #n: the constant and the function, not letters (NG-113, NG-117)
//   UR--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-unread221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('UR');
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad', natural: false } }), page = H.page;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const lines = () => page.evaluate(() => (localStorage.getItem('qalc.history') || '').length);
    const shown = () => page.evaluate(() => ({ pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim(), parsed: document.getElementById('parsed').textContent.trim(), msg: document.getElementById('msg').textContent.trim() }));
    const type = async (v) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await wait(900); return shown(); };
    const enter = async () => { const n = await lines(); await page.keyboard.press('Enter'); await wait(1200); return Object.assign(await shown(), { kept: (await lines()) !== n }); };
    const a = [], b = [], c = [], d = [];
    await type('1 + 1'); await enter(); await wait(4000); // (the lists of names, read once after the first line, before the times below: 1.6 s on a slow PC)
    for (const [t, v] of [['5 +', 5], ['max(5,', 5], ['2 × (', 2], ['3 ÷', 3]]) { const p = await type(t), pale = await page.evaluate(() => document.getElementById('preview').classList.contains('pending')), e = await enter(); if (p.pv !== '= ' + v || !pale || p.msg || !e.kept || !/was ignored: worked out as/.test(e.msg)) a.push([t, p, pale, e]); }
    // (a function without its value is no answer since 2.3.2, LO-1: 9 square root was 9, 5 sin 5)
    { const p = await type('1.5 + sin('), e = await enter(); if (p.msg || e.kept || !/A value is missing/.test(e.msg)) a.push(['1.5 + sin(', p, e]); }
    { const p = await type('−'); if (p.pv || p.msg) a.push(['−', p]); }
    C.check('UR01', 'more may come: the answer up to there, pale, without a word; = says what was left out', !a.length, a);
    for (const [t, w] of [['7××3', /missing at “××”/], ['max(5,)', /missing at “,\)”/], ['8+%', /missing at “\+%”/], ['(=70)!', /missing at “\(=”/], ['1.2.3', /“1\.2\.3” cannot be read/], ['⌊2.5)', /cannot be read/]]) { const p = await type(t), e = await enter(), still = t === 'max(5,)'; if (p.pv || (still ? p.msg : !w.test(p.msg)) || e.kept || !w.test(e.msg)) b.push([t, p, e]); }
    C.check('UR02', 'no value: said, not worked out', !b.length, b);
    for (const [t, w] of [['4 × ½', /= 2$/], ['2½', /2\.5$/], ['5‱', /0\.0005$/], ['5_000 + 1', /5[,  ]?001$/], ['total(1…5)', /= 15$/], ['total([1 2] .* [3 4])', /= 11$/], ['5 km to', /5 km$/], ['2+3=', /= 5$/]]) { const p = await type(t); if (!w.test(p.pv)) c.push([t, p]); }
    C.check('UR03', 'the rare forms have their answers', !c.length, c);
    for (const [t, pv, read] of [['5+3)×2', /= 16$/, /^\(5 \+ 3\) × 2$/], ['5)4', /= 20$/, /^\(?5\)? × 4$/]]) { const p = await type(t); if (!pv.test(p.pv) || !read.test(p.parsed)) d.push([t, p]); }
    C.check('UR04', 'the bracket put in is shown in the reading line', !d.length, d);
    const e = [];
    await type('digamma(1)'); await enter();
    { const p = await type('ans × 3'); if (!/1\.7316469/.test(p.pv.replace(/\s/g, ''))) e.push(['ans × 3', p]); }
    await type('im(e^(i×π/5)) × x'); await enter();
    { const t = 'ans where x = 1', p = await type(t); if (!/0\.5877852/.test(p.pv.replace(/\s/g, ''))) e.push([t, p]); }
    C.check('UR05', 'an answer with γ or ℑ is used as it was meant', !e.length, e);
  } catch (e) { C.check('UR..', String((e && e.stack) || e).slice(0, 500), false); }
  C.check('UR--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
