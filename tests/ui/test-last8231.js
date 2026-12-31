// QCalc 2.3.1 (fix/last-8-231): the converter with text at 200 %, on narrow screens and lying, while the notice of old rates is there.
//   LE01 every key on the screen, the two boxes and the button between them too     LE02 the rest of the part is reached by scrolling it: "Update now" is seen whole
//   LE03 a value cut by its box ends in "…"     LE04 with ordinary text at 320 px nothing gave way: the whole notice is seen
//   LE05 a value that can be whole in its box is whole, with no "…": 140468,2368 at 360 px ended in "…", 1 px too long     LE-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-last8231.js [languages]
const ARGS = require('../lib/testrun.cjs');
const lib = require('./lib-review210.js'), { chromium, sleep, keyMode, counter } = lib;
const BASE = ARGS.base(8877), C = counter('LE'), only = ARGS.langs('');
(async () => {
  const b = await chromium.launch(), nc = b.newContext.bind(b);
  b.newContext = async (o) => { const c = await nc(o); await c.clock.setSystemTime(new Date('2027-12-01T03:00:00Z')); return c; }; // (the rates that come with the app are old then, of whatever version they are)
  for (const lang of only.length ? only : ['de', 'ja', 'fr']) for (const [w, h, big] of [[320, 640, true], [360, 740, true], [780, 360, true], [640, 320, false], [320, 640, false]]) {
    const H = await lib.open(b, BASE, C, { lang, w, h, big }), p = H.page, at = lang + ' ' + w + '×' + h + (big ? ' 200 %' : '');
    await keyMode(p, 'conv'); await p.waitForFunction(() => document.querySelectorAll('#convpane .cp-row option').length > 2, null, { timeout: 40000 });
    await p.evaluate(() => { const c = document.querySelector('#convpane [data-kind="Currency"]'); if (c) c.click(); else { const s = document.querySelector('#convpane .conv-kinds select'); s.value = 'Currency'; s.dispatchEvent(new Event('change', { bubbles: true })); } });
    await p.waitForFunction(() => document.querySelector('#convpane .geo-msg').textContent.length > 20, null, { timeout: 20000 }).catch(() => {});
    await p.evaluate(() => { const x = document.querySelector('#convpane .cp-row input'); x.value = '12345678901234567'; x.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(1500);
    const s = await p.evaluate(() => {
      const seen = (e) => { const r = e.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2, t = r.bottom <= innerHeight + 1 && r.top >= 0 ? document.elementFromPoint(x, y) : null; return !!t && (t === e || e.contains(t)); };
      const c = document.getElementById('convpane'), all = [...document.querySelectorAll('#grid .key'), ...c.querySelectorAll('.cp-row input, .cp-row .cur-btn, .conv-swap')].filter((e) => e.offsetParent), v = c.querySelectorAll('.cp-row input')[1];
      const o = { n: all.length, hid: all.filter((e) => !seen(e)).map((e) => e.textContent || e.className || e.value), msg: c.querySelector('.geo-msg').textContent.length, whole: c.scrollHeight <= c.clientHeight + 1, cut: v.scrollWidth > v.clientWidth + 1, dots: getComputedStyle(v).textOverflow, v: v.value };
      const a = c.querySelector('.conv-rates a'); if (a) { c.scrollTop = c.scrollHeight; o.now = seen(a); } return o;
    });
    C.check('LE01', at + ': the keys and the boxes', s.msg > 20 && s.n > 20 && !s.hid.length, s);
    C.check('LE02', at + ': "Update now"', s.now === true, s);
    if (big) C.check('LE03', at + ': a value longer than its box says so', s.cut && s.dots === 'ellipsis', s);
    if (!big && w === 320) C.check('LE04', at + ': the notice, whole or reached by scrolling (2.5.0, D-240: the band with "Hide" above the keys has 36 px of it)', s.whole || s.now, s);
    await H.ctx.close();
  }
  for (const w of [320, 340, 360, 375, 393, 412]) {
    const H = await lib.open(b, BASE, C, { lang: 'de', w, h: 740 }), p = H.page;
    await keyMode(p, 'conv'); await p.waitForFunction(() => document.querySelectorAll('#convpane .cp-row option').length > 2, null, { timeout: 40000 });
    const bad = [], got = [];
    for (const v of ['1234', '12345.6', '123456', '1234567', '9876543', '12345678']) {
      await p.evaluate((v) => { const x = document.querySelector('#convpane .cp-row input'); x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); }, v); await sleep(700);
      for (const x of await p.evaluate(() => [...document.querySelectorAll('#convpane .cp-row input')].map((f) => { const n = getComputedStyle(f); return { v: f.value, px: parseFloat(n.fontSize), dots: n.textOverflow === 'ellipsis', over: f.scrollWidth - f.clientWidth }; }))) { got.push(x.v + ' ' + x.px); if (x.over > 0 && (!x.dots || x.px > 12 || x.v.length <= 11)) bad.push(x); }
    }
    C.check('LE05', 'de ' + w + ': whole when it can be', !bad.length && got.length === 12, [bad, got]);
    await H.ctx.close();
  }
  C.check('LE--', 'no page errors', !C.errors.length, C.errors.slice(0, 4)); await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String((e && e.stack) || e).slice(0, 900)); process.exit(1); });
