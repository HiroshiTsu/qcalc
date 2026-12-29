// QCalc 2.0.0 (the review of 12-07 14:46, items 9–12): the place where the next expression is typed (natural display on)
//   CA01 (9) the row of the next steps under the last answer: there right after =, put away while the next expression is typed, back when
//        the field is emptied
//   CA02 (10, 11) "2+3": the field under the notation out of sight (it says the same), the answer right under the notation, the entry 90 px
//        high at most at 360 × 780 (was 126); "1/7" and "2^10": the field shown, 13 px or more, its height its lines (no 48 px for one line)
//   CA03 (12) a notation wider than its place: "…" on the left while the end is in sight, on the right when the caret is at the start
//   CA04 the keys do not move while typing (their top the same with the field empty, after =, and typing); the history has the room:
//        at 360 × 780 the box of the history less the row of the next steps is 250 px or more while typing (was 151)
//   CA05 typing still works with the field out of sight: keys type into it, the answer follows, a tap on the notation moves the caret
//   CA06 320 × 640, 411 × 891, 780 × 360, text 200 %, German, dark: nothing wider than the screen (☰ and 🕘 of the bar inside it, 2.2.1),
//        the keys still, no page errors
//   CA07 (found with the photos of the manual) after = the line kept is let go with the field emptied (🕘 opened): the row of the next
//        steps is there (it stayed away until something was typed)
// Usage: node test-calcarea200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const page0 = async (o) => {
    const H = await open(browser, BASE, C, Object.assign({ w: 360, h: 780, pro: true, lang: 'ja', settings: { natural: true } }, o || {}));
    const page = H.page;
    H.typ = async (v) => { await page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(900); };
    H.key = async (t) => { await page.evaluate((t) => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === t).click(), t); await sleep(500); };
    H.eq = async () => { await H.key('='); await sleep(1100); };
    H.m = () => page.evaluate(() => {
      const r = (e) => (e ? e.getBoundingClientRect() : null), st = document.querySelector('#history .h-steps'), ex = document.getElementById('expr'), mv = document.getElementById('mathview'), pv = document.getElementById('preview');
      const sh = st && getComputedStyle(st).display !== 'none' ? r(st).height + parseFloat(getComputedStyle(st).marginTop) + parseFloat(getComputedStyle(st).marginBottom) : 0;
      return { steps: !!st && getComputedStyle(st).display !== 'none', room: Math.round(r(document.getElementById('history')).height - sh), entry: Math.round(r(document.querySelector('.entry')).height),
        keys: Math.round(r(document.getElementById('keypad')).top), same: document.querySelector('.entry').classList.contains('nat-same'), exprVis: getComputedStyle(ex).opacity !== '0' && r(ex).height > 2,
        exprFs: parseFloat(getComputedStyle(ex).fontSize), exprH: Math.round(r(ex).height), gap: mv.hidden ? null : Math.round(r(pv).top - r(mv).bottom), pre: pv.textContent.replace(/[\s   ]+/g, ' ').trim(),
        ml: !document.querySelector('.mv-l').hidden, mr: !document.querySelector('.mv-r').hidden,
        // ((2.2.1, CA06) and ☰ and 🕘 of the bar inside the screen: the bar hides what is wider than it, so scrollWidth did not see 🕘 cut at 320 px
        wide: document.documentElement.scrollWidth > innerWidth + 1 || ['btn-menu', 'btn-hist'].some((id) => { const b = r(document.getElementById(id)); return !!b && (b.right > innerWidth + 1 || b.left < -1); }) };
    });
    return H;
  };
  let H = await page0();
  const k0 = (await H.m()).keys;
  await H.typ('12345/7'); await H.eq();
  const a = await H.m();
  await H.typ('2+3');
  const b = await H.m();
  await H.typ('');
  const c = await H.m();
  check('CA01', 'the next steps: after = shown, typing put away, empty shown again', a.steps && !b.steps && c.steps, [a.steps, b.steps, c.steps]);
  await H.typ('2+3');
  const d = await H.m();
  await H.typ('1/7');
  const e = await H.m();
  await H.typ('2^10');
  const f = await H.m();
  check('CA02', '2+3: field out of sight, answer under the notation, entry ≤ 90 px; 1/7, 2^10: field shown ≥ 13 px, no 48 px box', d.same && !d.exprVis && d.gap !== null && d.gap <= 8 && d.entry <= 90 && /= 5/.test(d.pre)
    && !e.same && e.exprVis && e.exprFs >= 13 && e.exprH < 40 && !f.same && f.exprVis && f.exprFs >= 13, [d, e, f]);
  const long = '123456789×987654321+sqrt(2)/3+sin(30)×cos(60)+1/7+22/7−355/113';
  await H.typ(long);
  const g = await H.m();
  await H.page.evaluate(() => { const x = document.getElementById('expr'); x.setSelectionRange(0, 0); document.dispatchEvent(new Event('selectionchange')); }); await sleep(600);
  const g2 = await H.m();
  check('CA03', 'a long notation: … on the cut side (left at the end, right at the start)', g.ml && !g.mr && g2.mr && !g2.ml, [g.ml, g.mr, g2.ml, g2.mr]);
  check('CA04', 'the keys still; the room of the history while typing ≥ 250 px at 360 × 780', [a, b, c, d, e, f, g].every((x) => x.keys === k0) && d.room >= 250, [k0, d.room, [a, b, c, d, e, f, g].map((x) => x.keys)]);
  await H.typ('');
  await H.key('2'); await H.key('+'); await H.key('3'); await H.key('×'); await H.key('4'); await sleep(600);
  const h = await H.m(), v1 = await H.page.evaluate(() => document.getElementById('expr').value);
  // a tap on the notation at the left of the "+" puts the caret after the 2
  const tap = await H.page.evaluate(() => { const el = Array.from(document.querySelectorAll('#mathview [data-qi]')).find((x) => x.textContent === '2'); if (!el) return null; const r = el.getBoundingClientRect(); return [r.right - 2, r.top + r.height / 2]; });
  if (tap) { await H.page.mouse.click(tap[0], tap[1]); await sleep(500); }
  const pos = await H.page.evaluate(() => document.getElementById('expr').selectionStart);
  check('CA05', 'typing with the field out of sight: keys type, the answer follows, a tap on the notation moves the caret', h.same && /2\s*\+\s*3\s*[×*]\s*4/.test(v1) && /= 14/.test(h.pre) && pos === 1, [h, v1, tap, pos]);
  await H.ctx.close();
  // CA07
  H = await page0();
  await H.typ('12345/7'); await H.eq(); await H.typ('2+3'); await H.eq();
  const i1 = await H.m();
  await H.page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(900);
  const i2 = await H.m(), i2e = await H.page.evaluate(() => [document.getElementById('expr').value, document.body.classList.contains('typing-next')]);
  check('CA07', 'after =, the field emptied as 🕘 opens: the next steps still there', i1.steps && i2.steps && i2e[0] === '' && !i2e[1], [i1.steps, i2.steps, i2e]);
  await H.ctx.close();
  const res = [];
  for (const o of [{ w: 320, h: 640 }, { w: 411, h: 891 }, { w: 780, h: 360 }, { big: true }, { lang: 'de' }, { dark: true }, { w: 320, h: 640, lang: 'de', big: true }]) {
    H = await page0(o);
    const k1 = (await H.m()).keys;
    await H.typ('12345/7'); await H.eq();
    const x1 = await H.m();
    await H.typ('2+3');
    const x2 = await H.m();
    await H.typ(long);
    const x3 = await H.m();
    res.push([JSON.stringify(o), [x1, x2, x3].every((x) => x.keys === k1 && !x.wide) && !x2.steps && x1.steps, x2.room, x2.entry]);
    await H.ctx.close();
  }
  check('CA06', 'other sizes, text 200 %, German, dark: nothing wider, keys still, steps put away; no page errors', res.every((x) => x[1]) && C.errors.length === 0, [res, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
