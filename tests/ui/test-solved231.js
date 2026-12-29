// QCalc 2.3.1 (D-227, D-228): the answer of an equation as x = 3, x = 2, and three of the owner's list of 12-28. Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-solved231.js
//   SV1 solve(…) shows its letter with each solution, in the preview and the history of the 10 languages; what is kept is the engine's answer
//   SV2 #n, ans, a copy and the file CSV have the engine's answer; an inequality, 2 solve(…) and #1 + 1 stay as they were     SV3 320 px and text of 200 %: nothing past the edge
//   SV4 solve … in words, for t, and a system: all of it is solved     SV5 "Solve = 0" is in sight beside Details     SV6 = on the fraction key of the natural display, touched and held
//   SV7 the examples of the loan, the savings and the bill have the size of the region's money     SV-- no page errors
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright'), { open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = { errors: [] }, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const LOC = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const plain = (s) => String(s || '').replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/\s+/g, ' ').trim();
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const check = (id, ok, info) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (ok ? '' : ' | ' + JSON.stringify(info))); };
  const lines = (p) => p.evaluate(() => JSON.parse((localStorage.getItem('qalc.history') || '[]').replace(/^[^[]*/, '')));
  // (typed; the preview read; then =)
  const type = async (p, t) => {
    await p.evaluate(() => { const e = document.getElementById('expr'); e.focus(); e.value = ''; e.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    const was = (await lines(p)).length;
    await p.evaluate((t) => { const e = document.getElementById('expr'); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
    let seen = ''; for (let i = 0; i < 40 && !/[=≈<]/.test(seen); i++) { await sleep(100); seen = await p.evaluate(() => document.getElementById('preview').textContent); }
    await p.evaluate(() => document.querySelector('#keypad .key.eq').click());
    for (let i = 0; i < 60 && (await lines(p)).length === was; i++) await sleep(100);
    await sleep(250); const l = await lines(p);
    return { seen: plain(seen), kept: l.length > was ? l[was].result : '', line: plain(await p.evaluate(() => { const r = [...document.querySelectorAll('#history .h-item:not(.h-kept) .h-res')].pop(); return r ? r.textContent : ''; })), field: plain(await p.evaluate(() => document.getElementById('preview').textContent)) };
  };
  for (const lang of Object.keys(LOC)) {
    const comma = !/^(?:en|ja|ko|zh)/.test(lang), H = await open(b, BASE, C, { lang, locale: LOC[lang], numfmt: comma ? 'comma' : 'dot', w: 320, h: 640 }), p = H.page, sep = lang === 'ja' ? '、' : comma ? '; ' : ', ';
    let r = await type(p, 'solve(x² − 5x + 6 = 0)');
    check('SV1 ' + lang, r.seen === 'x = 3' + sep + 'x = 2' && r.field === r.seen && r.kept === '[3  2]', r);
    r = await type(p, comma ? 'solve(4y² = 1; y)' : 'solve(4y² = 1, y)');
    check('SV1 ' + lang + ' y, exact and decimal', r.seen === (comma ? 'y = 1/2 = 0,5; y = −1/2 = −0,5' : 'y = 1/2 = 0.5' + sep + 'y = −1/2 = −0.5'), r);
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { lang: 'en' }), p = H.page;
    for (const [t, w] of [['solve(x^2+2x+1=0)', 'x = −1'], ['solve(x^3−x−1=0)', /^x ≈ 1\.324 717/], ['solve(x²=2)', /^x = √\(2\) ≈ 1\.414.*, x = −√\(2\) ≈ −1\.414/], ['multisolve([x+y=3, x−y=1], [x, y])', 'x = 2, y = 1'], ['solve(t²=4, t)', 't = 2, t = −2'],
      ['solve(x^2<4)', '−2 < x < 2'], ['2 solve(x=3)', '= 6'], ['x² = 9', 'x = 3 or x = −3'], ['solve(x² − 5x + 6 = 0)', 'x = 3, x = 2'], ['ans + 1', '= [4 3]'], ['#9 × 2', '= [6 4]']]) {
      const r = await type(p, t); check('SV2 ' + t, typeof w === 'string' ? r.seen === w : w.test(r.seen), r);
    }
    const c = await p.evaluate(async () => {
      let got = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { got = t; return Promise.resolve(); } } });
      const e = document.getElementById('expr'); e.focus(); e.value = 'solve(3x = 6)'; e.setSelectionRange(13, 13); e.dispatchEvent(new InputEvent('input', { bubbles: true }));
      for (let i = 0; i < 40 && !/x = 2/.test(document.getElementById('preview').textContent.replace(/\u00a0/g, ' ')); i++) await new Promise((r) => setTimeout(r, 100));
      const dim = document.getElementById('preview').classList.contains('dim');
      e.dispatchEvent(new KeyboardEvent('keydown', { key: 'c', ctrlKey: true, bubbles: true, cancelable: true })); await new Promise((r) => setTimeout(r, 200)); return { got, dim };
    });
    check('SV2 Ctrl+C copies the value', c.got === '2' && !c.dim, c);
    await type(p, 'x := 5'); // (a letter with a value of the user's: solve still says what it solves for)
    for (const [t, w, k] of [['solve x^2-5x+6=0', 'x = 3, x = 2', '[3  2]'], ['solve 3t=6 for t', 't = 2', '2']]) { const r = await type(p, t); check('SV4 ' + t, r.seen === w && r.kept === k, r); }
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { lang: 'en' }), p = H.page;
    for (const [t, w] of [['solve x^2-9', 'x = 3, x = −3'], ['solve (x+1)(x-2)=0', 'x = −1, x = 2'], ['solve (x^2=4)', 'x = 2, x = −2'], ['solve x+y=3, x-y=1', 'x = 2, y = 1'], ['solve x+y=3 and x-y=1 for x, y', 'x = 2, y = 1']]) { const r = await type(p, t); check('SV4 ' + t, r.seen === w, r); }
    { const r = await type(p, 'solve x+y+z=3, x-y=1'); check('SV4 more letters than equations: stopped', r.seen === '' && r.kept === '', r); }
    await H.ctx.close();
  }
  for (const o of [{ lang: 'de', locale: 'de-DE', numfmt: 'comma', w: 320, h: 640 }, { lang: 'ja', locale: 'ja-JP', w: 360, h: 740, big: true }]) {
    const H = await open(b, BASE, C, o), p = H.page;
    for (const t of ['solve(x² − 5x + 6 = 0)', 'solve(x² = 2)', 'solve(x^4 − 7x² + 1 = 0)']) {
      await type(p, t);
      const w = await p.evaluate(() => [...document.querySelectorAll('#history .h-item:not(.h-kept) .r-line, #preview .r-line')].filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent.slice(0, 60)));
      check('SV3 ' + o.lang + ' ' + o.w + (o.big ? ' text 200 %' : '') + ' ' + t, !w.length, w);
    }
    await H.ctx.close();
  }
  for (const [lang, w] of [['ja', 360], ['de', 320], ['fr', 360]]) {
    const H = await open(b, BASE, C, { lang, locale: LOC[lang], w, h: 740 }), p = H.page;
    await type(p, 'x² − 5x + 6');
    const r = await p.evaluate(() => { const c = document.querySelector('[data-next="solve"], [data-id="solve"]') || [...document.querySelectorAll('button')].find((x) => /= 0/.test(x.textContent) && x.offsetParent); if (!c) return null; const q = c.getBoundingClientRect(); return { left: q.left, right: q.right, w: innerWidth, text: c.textContent }; });
    check('SV5 ' + lang + ' ' + w, !!r && r.left >= 0 && r.right <= r.w, r);
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { lang: 'en', store: { settings: { natural: true, auto_rates: false, numfmt: 'dot' } } }), p = H.page;
    const k = await p.evaluate(() => { const e = [...document.querySelectorAll('.toolbar .key')].find((x) => x.querySelector('.fk')); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, title: e.title || e.getAttribute('aria-label') }; });
    if (k) { await p.mouse.move(k.x, k.y); await p.mouse.down(); await sleep(900); await p.mouse.up(); await sleep(400); }
    const v = await p.evaluate(() => document.getElementById('expr').value);
    check('SV6 = on the fraction key', !!k && v.trim() === '=' && /=/.test(k.title), { k, v });
    await H.ctx.close();
  }
  for (const [lang, locale, loan, split] of [['ja', 'ja-JP', '30000000', '10000'], ['en', 'en-US', '300000', '100'], ['de', 'de-DE', '300000', '100'], ['ko', 'ko-KR', '300000000', '100000'], ['zh-TW', 'zh-TW', '10000000', '1000'], ['es', 'es-MX', '3000000', '1000'], ['id', 'id-ID', '300000000', '100000'], ['pt-BR', 'pt-BR', '300000', '100']]) {
    const H = await open(b, BASE, C, { lang, locale }), p = H.page, got = {};
    for (const [tool, k] of [['loan', 'amount'], ['split', 'total'], ['savings', 'monthly']]) {
      await H.tool(tool);
      got[tool] = await p.evaluate(async (k) => {
        const P = [...document.querySelectorAll('.panel.open')].pop(), chip = P.querySelector('.chips button, .tool-chips button, .ex-chips button') || [...P.querySelectorAll('button')].find((x) => /\d/.test(x.textContent)), inp = P.querySelector('[data-k="' + k + '"] input');
        const ph = inp.placeholder; chip.click(); await new Promise((r) => setTimeout(r, 600)); return { chip: chip.textContent, v: inp.value, ph };
      }, k);
    }
    check('SV7 ' + locale, got.loan.v === loan && got.split.v === split && got.loan.ph.includes(loan) && got.split.ph.includes(split), got);
    console.log('     ' + locale + ' ' + Object.values(got).map((x) => plain(x.chip) + ' | ' + plain(x.ph)).join(' || '));
    await H.ctx.close();
  }
  check('SV-- no page errors', !C.errors.length, C.errors.slice(0, 3));
  await b.close(); console.log(`${n - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
