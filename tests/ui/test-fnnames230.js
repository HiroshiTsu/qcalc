// QCalc 2.3.0 (docs/function-names-230, D-165 ③, NG-639, D-170): the names of the functions, of the units and of the arguments in the language of the page, on the screen.
//   FU01 the list of functions, 320 px wide, the text of the phone at 100 % and 200 %, each category: no row, name or button outside the screen, nothing cut, 48 dp
//   FU02 found by its name: every sixth function of the list, its whole name typed: the first row; and by its first word, small letters: among the rows
//   FU03 "Convert units", 320 px, 200 %: every unit of the lists has a name in the language (the list of feature-aria-230-units.tsv), the boxes inside the screen
//   FU04 gcd() and gammadist(): nothing while typing, after = the message names the arguments in the language, inside the screen at 320 px and 200 %
//   FU05 the line under a name, "date(Year, [Month=1])": the arguments in the language, ";" between them with a decimal comma, "," with a point; Insert puts the same boxes as before;
//        a card made from the list: its title and its line in the language, inside the screen at 320 px and 200 %
//   FU-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fnnames230.js [de fr …]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const fs = require('fs'), path = require('path');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), C = counter('FU');
const LOCALE = { ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const only = process.argv.slice(2).filter((x) => LOCALE[x]), langs = only.length ? only : Object.keys(LOCALE);
const units = fs.readFileSync(path.join(__dirname, '../../handoff/integration/feature-aria-230-units.tsv'), 'utf8').trim().split('\n').slice(1).map((x) => x.split('\t'));
// (Yard, Hertz, Slug …: the word of the language is the English one)
const SAME = /^(?:Meter|Kilometer|Millimeter|Nanometer|Yard|Mile|Gram|Kilogram|Liter|Milliliter|Are|Hectare|Acre|Kelvin|Knot|Minute|Micron|Ångström|Furlong|Parsec|Pennyweight|Carat|Dalton|Kilodalton|Slug|Hertz|Dram|Grain|Decare)$/;
const top = (p, f, a) => p.evaluate(([f, a]) => new Function('P', 'a', 'return (' + f + ')(P, a)')(Array.from(document.querySelectorAll('.panel.open')).pop(), a), [String(f), a]);
const outside = (P) => { // what is outside the screen or cut in the rows shown
  const W = innerWidth, bad = [];
  for (const r of P.querySelectorAll('.item')) for (const e of [r, ...r.querySelectorAll('.t, .t span, .n, .c, button')]) {
    const b = e.getBoundingClientRect(); if (!b.width) continue;
    if (b.left < -0.5 || b.right > W + 0.5 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') bad.push((e.className || e.tagName) + ' ' + Math.round(b.right) + ' ' + e.textContent.slice(0, 50));
    if (e.tagName === 'BUTTON' && (b.height < 47.5 || b.width < 47.5)) bad.push('button ' + Math.round(b.width) + '×' + Math.round(b.height) + ' ' + e.textContent);
  }
  return bad.slice(0, 5);
};
const name = (P) => Array.from(P.querySelectorAll('.item')).map((r) => { const t = r.querySelector('.t'), s = t.querySelector('span'), n = r.querySelector('.n'); return { fn: n ? n.textContent.split('(')[0] : '', own: (s ? t.textContent.slice(0, -s.textContent.length) : t.textContent).trim(), en: s ? s.textContent.trim() : '' }; });
async function functions(H) {
  await H.page.evaluate(() => document.querySelector('[data-menu=lists]').click()); await sleep(600);
  await top(H.page, (P) => { const t = P.querySelector('[role=tab]') || P.querySelector('.seg button'); if (t && t.getAttribute('aria-selected') !== 'true') t.click(); });
  for (let i = 0; i < 100; i++) { await sleep(150); if (await top(H.page, (P) => P.querySelectorAll('.item').length > 20)) return; }
  throw new Error('the list of functions did not come');
}
(async () => {
  const browser = await chromium.launch();
  try {
    for (const lang of langs) {
      const all = new Map();
      for (const big of [false, true]) {
        const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], w: 320, h: 640, big }), bad = []; await functions(H);
        const n = await top(H.page, (P) => P.querySelectorAll('.cats button').length);
        for (let i = 1; i < n; i++) {
          await top(H.page, (P, i) => P.querySelectorAll('.cats button')[i].click(), i); await sleep(120);
          bad.push(...await top(H.page, outside)); for (const r of await top(H.page, name)) all.set(r.fn, r);
        }
        C.check('FU01', lang + ', ' + (big ? '200 %' : '100 %') + ': ' + all.size + ' functions in ' + (n - 1) + ' categories', !bad.length && n > 15 && all.size > 400, bad.slice(0, 6));
        if (!big) {
          await top(H.page, (P) => P.querySelectorAll('.cats button')[0].click());
          const miss = [], list = Array.from(all.values()), type = (q) => top(H.page, (P, q) => { const s = P.querySelector('input.search'); s.value = q; s.dispatchEvent(new Event('input', { bubbles: true })); }, q);
          for (let i = 0; i < list.length; i += 6) {
            await type(list[i].own); await sleep(260); let r = await top(H.page, name); if (!r.length || r[0].fn !== list[i].fn) miss.push(list[i].own + ' → ' + (r[0] && r[0].fn));
            await type(list[i].own.split(/[\s（(]/)[0].toLowerCase()); await sleep(260); r = await top(H.page, name); if (!r.some((x) => x.fn === list[i].fn)) miss.push('first word of ' + list[i].own);
          }
          C.check('FU02', lang + ': found by the name and by its first word', !miss.length, miss.slice(0, 6));
        }
        await H.ctx.close();
      }
      const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], w: 320, h: 640, big: true }), p = H.page;
      if (lang !== 'ja') {
        await p.evaluate(() => window.qalcOpen('convert')); let ok = false;
        for (let i = 0; i < 100 && !ok; i++) { await sleep(150); ok = await top(p, (P) => P.querySelectorAll('.conv-row select option').length > 5); }
        const kinds = await top(p, (P) => P.querySelectorAll('.geo-chip').length), seen = new Set(), bad = [];
        for (let i = 0; i < kinds; i++) {
          await top(p, (P, i) => P.querySelectorAll('.geo-chip')[i].click(), i); await sleep(200);
          for (const t of await top(p, (P) => Array.from(P.querySelectorAll('.conv-row select option')).map((o) => o.textContent.trim()))) seen.add(t);
          bad.push(...await top(p, (P) => Array.from(P.querySelectorAll('.conv-row, .conv-row select, .conv-row input')).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.left < -0.5 || b.right > innerWidth + 0.5); }).map((e) => e.tagName + ' ' + Math.round(e.getBoundingClientRect().right))));
        }
        const english = units.filter(([, en]) => !SAME.test(en) && Array.from(seen).some((t) => t.endsWith('  ' + en))).map((u) => u[1]);
        C.check('FU03', lang + ': ' + seen.size + ' units in ' + kinds + ' kinds', seen.size > 120 && !english.length && !bad.length, { english, bad: bad.slice(0, 4) });
        await p.evaluate(() => window.qalcOpen('')); await sleep(300);
      }
      { // FU05
        const G = await open(browser, BASE, C, { lang, locale: LOCALE[lang], w: 320, h: 640, big: true, numfmt: 'comma' }), g = G.page; await functions(G);
        const line = (P, fn) => { const r = Array.from(P.querySelectorAll('.item')).find((x) => x.querySelector('.n').textContent.startsWith(fn + '(')); return r ? r.querySelector('.n').textContent : ''; };
        const find = async (fn) => { await top(g, (P, q) => { const s = P.querySelector('input.search'); s.value = q; s.dispatchEvent(new Event('input', { bubbles: true })); }, fn); await sleep(300); return top(g, line, fn); };
        const comma = [await find('rate'), await find('linearfunction')];
        await top(g, (P) => P.querySelector('.item .learn-btn').click()); await sleep(1500);
        const card = await top(g, (P) => { const f = P.querySelector('.lc-f'), b = f.getBoundingClientRect(); return { text: P.textContent.slice(0, 300), f: f.textContent, fits: b.right <= innerWidth + 0.5 && f.scrollWidth <= f.clientWidth + 1 }; });
        await g.evaluate(() => { window.qalcOpen(''); document.querySelector('[data-menu=lists]').click(); }); await sleep(900); await find('gammadist'); // (the list as it was left, with the word looked for)
        await top(g, (P) => P.querySelector('.item .btn.primary').click()); await sleep(500);
        const put = await g.evaluate(() => document.getElementById('expr').value); await G.ctx.close();
        C.check('FU05', lang + ': how a function is written', /^rate\([^,]*; .*=0,1\]\)$/.test(comma[0]) && !/Number|Payment|Guess|Type/.test(comma[0]) && /^linearfunction\(x1; y1; x2; y2\)$/.test(comma[1]) && card.f === comma[1] && card.fits && !/^.{0,40}Find Linear/.test(card.text) && /^gammadist\(□[,;] ?□[,;] ?□\)$/.test(put), { comma, card, put });
      }
      const got = [];
      for (const x of ['gcd()', 'gammadist()']) {
        await p.evaluate((x) => { const e = document.getElementById('expr'); e.value = x; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, x); let t = '';
        await sleep(900); const typing = await p.evaluate(() => document.getElementById('msg').textContent); await p.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); // (2.3.1, D-195 (1): an empty bracket is quiet while typing, said after =)
        for (let i = 0; i < 40 && (!t.includes(x) || !/\(\).*[(（]/.test(t)); i++) { await sleep(150); t = await p.evaluate(() => document.getElementById('msg').textContent); }
        if (typing) got.push(['', false, 'while typing: ' + typing]);
        got.push([t, await p.evaluate(() => { const e = document.getElementById('msg'), b = e.getBoundingClientRect(); return b.right <= innerWidth + 0.5 && e.scrollWidth <= e.clientWidth + 1; })]);
      }
      C.check('FU04', lang + ': the arguments named', got.every((g) => g[1] && g[0] && !/Value|Shape|Scale|need at least/.test(g[0])) && /k/.test(got[1][0]) && /θ/.test(got[1][0]), got);
      await H.ctx.close();
    }
  } catch (e) { C.check('FU..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('FU--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
