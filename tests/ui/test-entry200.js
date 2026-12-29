// QCalc 2.0.0 (the review of 12-07 15:52, items 13–17): the place where an expression is typed (natural display on)
//   EN01 (13) 3/4+1/6 = at 320 × 640 and 360 × 780: the answer kept after = shows all of 11/12 and ≈ 0.9166… (nothing cut: its box as high
//        as its content), the history giving the room (56 px kept); on a screen too low for it, one line of text instead
//   EN02 (14) "1.5+2.25/" while typing (German, decimal comma: "1,5+2,25/"): no warning about the operator, the answer pale; after =: said
//   EN03 (15) "2+3*": under the answer after = "「*」を無視して 2 + 3 として計算しました" at 14 px or more, and on the line of the history (⚠);
//        "2+*3", a value missing in the middle, is no longer worked out as 2 + 3 but refused, with where (2.2.1, D-140), and no line is made
//   EN04 (16) a long expression with the caret moved to its start (360 px, German): the notation shows its start, "…" on the right
//   EN05 (17) 320 × 640, sin(: the hint of the arguments in one line, the history keeps 60 px or more; ▾ opens it; the keys above the tabs
//        take a touch 48 px high (as wide as their cells: 8 keys in 320 px); no page errors
// Usage: node test-entry200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const page0 = async (o) => {
    const H = await open(browser, BASE, C, Object.assign({ w: 360, h: 780, pro: true, lang: 'ja', settings: { natural: true } }, o || {}));
    H.typ = async (v, pos) => { await H.page.evaluate(([v, pos]) => { const x = document.getElementById('expr'); x.focus(); x.value = v; const p = pos === undefined || pos === null ? v.length : pos; x.setSelectionRange(p, p); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [v, pos]); await sleep(900); };
    H.eq = async () => { await H.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1500); for (let i = 0; i < 40 && await H.page.evaluate(() => /計算中|Calculating/.test(document.getElementById('preview').textContent)); i++) await sleep(200); };
    H.st = () => H.page.evaluate(() => { const p = document.getElementById('preview'), m = document.getElementById('msg'), ig = m.querySelector('.ignored'); return { pre: p.textContent.replace(/[\s   ​]+/g, ' ').trim(), pcls: p.className, h: Math.round(p.getBoundingClientRect().height), sh: p.scrollHeight, msg: m.textContent, ign: ig ? ig.textContent : '', igFs: ig ? parseFloat(getComputedStyle(ig).fontSize) : 0, hist: Math.round(document.getElementById('history').getBoundingClientRect().height), op: getComputedStyle(p).opacity }; });
    return H;
  };
  const r1 = [];
  for (const [w, h] of [[320, 640], [360, 780], [320, 520]]) {
    const H = await page0({ w, h });
    await H.typ('3/4+1/6'); await H.eq(); await sleep(300);
    const s = await H.st();
    r1.push([w + '×' + h, s.pcls, s.h, s.sh, s.hist, s.pre.slice(0, 40)]);
    await H.ctx.close();
  }
  const ok1 = (x) => (/kept-math/.test(x[1]) && x[3] <= x[2] + 1 && x[4] >= 55) || (!/kept-math/.test(x[1]) && /^= 11\/12 ≈ 0\.9166/.test(x[5]));
  check('EN01', '11/12 kept after = whole (or one line of text where there is no room), never cut', r1.every(ok1) && /kept-math/.test(r1[0][1]) && /kept-math/.test(r1[1][1]), r1);
  let H = await page0({ lang: 'de', locale: 'de-DE' });
  await H.typ('1,5+2,25/');
  const a = await H.st();
  await H.eq();
  const b = await H.st();
  check('EN02', 'ending with an operator: no warning while typing, the answer pale; after =: said', a.msg === '' && /pending/.test(a.pcls) && Number(a.op) < 0.9 && /3,75/.test(a.pre) && !!b.ign, [a, b]);
  await H.ctx.close();
  H = await page0();
  await H.typ('2+*3');
  const c = await H.st();
  await H.eq();
  const c2 = await H.st(), n0 = await H.page.evaluate(() => document.querySelectorAll('#history .h-item').length);
  await H.typ('2+3*');
  await H.eq();
  const d = await H.st();
  await H.typ('');
  const hm = await H.page.evaluate(() => Array.from(document.querySelectorAll('#history .h-ignored')).map((x) => [x.textContent, parseFloat(getComputedStyle(x).fontSize)]));
  const WANT = '⚠ 「*」を無視して 2 + 3 として計算しました';
  check('EN03', '2+3*: said under the answer (≥ 14 px) after =, and on the line of the history; 2+*3 refused, with where', /「\+\*」/.test(c.msg) && c.pre === '' && /「\+\*」/.test(c2.msg) && n0 === 0 && d.ign === WANT && d.igFs >= 14 && hm.length === 1 && hm[0][0] === WANT && hm[0][1] >= 13, [c, c2, n0, d, hm]);
  await H.ctx.close();
  H = await page0({ lang: 'de', locale: 'de-DE' });
  await H.typ('integrate(x^2;0;3)+sqrt(2)/3−ln(5)*12345,678+7', 3);
  const e = await H.page.evaluate(() => { const m = document.getElementById('mathview'); return { sl: m.scrollLeft, sw: m.scrollWidth, cw: m.clientWidth, r: !document.querySelector('.mv-r').hidden, l: !document.querySelector('.mv-l').hidden }; });
  await H.typ('integrate(x^2;0;3)+sqrt(2)/3−ln(5)*12345,678+7');
  const e2 = await H.page.evaluate(() => { const m = document.getElementById('mathview'); return { sl: m.scrollLeft, sw: m.scrollWidth, cw: m.clientWidth, l: !document.querySelector('.mv-l').hidden }; });
  check('EN04', 'the caret at the start: the start in sight, … on the right; at the end: the end, … on the left', e.sw > e.cw && e.sl < 5 && e.r && !e.l && e2.sl > 50 && e2.l, [e, e2]);
  await H.ctx.close();
  H = await page0({ w: 320, h: 640 });
  await H.typ('sin(');
  const f = await H.page.evaluate(() => ({ ah: Math.round(document.getElementById('arghint').getBoundingClientRect().height), small: document.getElementById('arghint').classList.contains('ah-small'), hist: Math.round(document.getElementById('history').getBoundingClientRect().height) }));
  await H.page.evaluate(() => document.querySelector('.ah-more').click()); await sleep(400);
  const f2 = await H.page.evaluate(() => ({ desc: !!document.querySelector('#arghint .ah-desc'), exp: document.querySelector('.ah-more').getAttribute('aria-expanded') }));
  const tb = await H.page.evaluate(() => Array.from(document.querySelectorAll('.toolbar .key')).map((k) => { const b = k.getBoundingClientRect(); let y0 = 1e9, y1 = -1; const x = b.left + b.width / 2; for (let y = b.top - 15; y <= b.bottom + 15; y++) { const e = document.elementFromPoint(x, y); if (e && (e === k || k.contains(e))) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); } } return y1 - y0 + 1; }));
  check('EN05', '320 × 640: the hint one line, the history ≥ 60 px, ▾ opens it; the keys above the tabs take 48 px high; no page errors', f.small && f.ah <= 40 && f.hist >= 60 && f2.desc && f2.exp === 'true' && tb.length === 8 && tb.every((x) => x >= 48) && C.errors.length === 0, [f, f2, tb, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
