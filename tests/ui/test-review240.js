// QCalc 2.4.0 (fix/review-in-240): what the review of 2.3.1 and the use of the field found, with the engine and with taps.
//   RI01 R03: cents beside a part of the money are added: 1/2 USD and 50 cents 1 (it was 0.4)   RI02 R04: a text in quotes stays as typed: len("2+/-1") 5, len("2 million 500") 13
//   RI03 ×10ⁿ after = goes on from the answer, and after ans and a bracket (it was E)            RI04 ( with a part selected puts it in brackets (it was gone)
//   RI05 1+2) says that it is (1+2); 50%% says %%; a decimal comma alone is named as it is        RI06 textbook input: an answer of the history goes where the caret is, 12+7×100×3 (it was 12+73×100)
//   RI07 100 USD beside a variable US   RI08 the text of the phone at 200 %: two lines of a long expression are seen (it was 1.3), and the history   RI-- no page errors
//   RI09 ⌫ right after ×10ⁿ takes all of it back   RI10 textbook input: ×10ⁿ in brackets that are drawn closed: (5× and √(5× get no second ×, ( none at all
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-review240.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js'), INV = require('./lib-invariants.js');
const BASE = ARGS.base(8877), C = counter();
(async () => {
  const b = await chromium.launch();
  const put = async (p, t, s, e) => { await p.evaluate(([t, s, e]) => { const x = document.getElementById('expr'); x.focus(); x.value = t; x.setSelectionRange(s, e === undefined ? s : e); x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.setSelectionRange(s, e === undefined ? s : e); }, [t, s, e]); await sleep(250); };
  const key = async (p, t) => { const ok = await p.evaluate((t) => { const k = [...document.querySelectorAll('#grid .key, .key')].find((x) => x.offsetParent && x.textContent.replace(/\s/g, '') === t); if (!k) return false; for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true, pointerId: 1, isPrimary: true, clientX: k.getBoundingClientRect().left + 5, clientY: k.getBoundingClientRect().top + 5 })); k.click(); return true; }, t); if (!ok) throw new Error('no key ' + t); await sleep(200); }; // text-ok: the label of a key
  const val = (p) => p.evaluate(() => document.getElementById('expr').value), msg = (p) => p.evaluate(() => document.getElementById('msg').textContent);
  {
    const H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740 }), p = H.page;
    for (const [id, t, want] of [['RI01', '1/2 USD and 50 cents', /^= \$1(?:≈|$)/], ['RI01', '5 USD and 50 cents', /5\.50?/], ['RI01', '1÷2 USD and 50 cents', /^= \$1(?:≈|$)/], ['RI01', '3÷4 dollars and 10 cents', /^= \$0\.85/], ['RI01', '1÷2 an hour', /^= 30 min/], ['RI02', 'len("2+/-1")', /^= 5$/], ['RI02', 'len("2 million 500")', /^= 13$/]]) { const z = await H.calc(t); C.check(id, t, want.test(z.shown), z.shown); }
    await put(p, '', 0); for (const k of ['5', '+', '1', '=']) await key(p, k);
    await p.waitForFunction(() => document.querySelector('.entry').classList.contains('kept'), null, { timeout: 30000 }); await key(p, '×10ⁿ'); await key(p, '3'); const a = [await val(p)];
    for (const t of ['(1+2)', 'ans', '25', '2×']) { await put(p, t, t.length); await key(p, '×10ⁿ'); a.push(await val(p)); }
    C.check('RI03', '×10ⁿ after a value', /^ans×10\^\(?3\)?$/.test(a[0]) && /^\(1\+2\)×10\^/.test(a[1]) && /^ans×10\^/.test(a[2]) && a[3] === '25E' && a[4] === '2×E', a);
    const gone = []; for (const t of ['ans', '(1+2)', '5']) { await put(p, t, t.length); await key(p, '×10ⁿ'); await key(p, '⌫'); gone.push(await val(p)); }
    C.check('RI09', '⌫ takes ×10ⁿ back in one press', gone.join() === 'ans,(1+2),5', gone);
    await put(p, '123+456+789', 4, 7); await key(p, '('); const s1 = await val(p); await put(p, '123+456+789', 4, 7); await p.keyboard.type('('); const s2 = await val(p);
    C.check('RI04', '( with a part selected', s1 === '123+(456)+789' && s2 === s1, [s1, s2]);
    const said = []; for (const t of ['1+2)', '50%%', '(1+2)']) { await put(p, t, t.length); await sleep(900); said.push(await msg(p) + '|' + await p.evaluate(() => document.querySelector('.entry').innerText)); }
    C.check('RI05', 'what is said', said[0].includes('(1+2)') && said[1].split('|')[0].includes('“%%”') && !said[2].split('|')[0], said);
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { lang: 'de', numfmt: 'comma', w: 360, h: 740 }), p = H.page, l = [];
    for (const t of [',']) { await put(p, t, t.length); await sleep(900); l.push(await msg(p)); }
    C.check('RI05', 'the comma as it was typed', l[0].includes('„,“'), l);
    await H.calc('US := 7'); const z = await H.calc('100 USD'); C.check('RI07', '100 USD beside US', /100/.test(z.shown), z);
    await H.ctx.close();
  }
  {
    const H = await INV.open(b, BASE, C, { lang: 'en', settings: { natural: true, textbook: true, auto_rates: false } }), p = H.page;
    await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 }); await sleep(1500);
    const tapLine = async () => { await p.locator('#history .h-item .h-res').first().click(); await sleep(500); };
    for (const k of ['1', '0', '0', '=']) await key(p, k); await sleep(1500); await key(p, 'AC'); await sleep(300);
    for (const k of ['1', '2', '+', '3', '◀', '7']) await key(p, k); await tapLine(); const v1 = await val(p); await key(p, '+'); await key(p, '4'); const v2 = await val(p);
    await key(p, 'AC'); for (const k of ['1', '2', '+']) await key(p, k); await tapLine(); const v3 = await val(p);
    await key(p, 'AC'); for (const k of ['7', '×', '3', '◀']) await key(p, k); await tapLine(); const v4 = await val(p);
    const n = (t) => t.replace(/\s/g, ''); C.check('RI06', 'an answer where the caret is', n(v1) === '12+7×100×3' && n(v2) === '12+7×100+4×3' && n(v3) === '12+100' && n(v4) === '7×100×3', [v1, v2, v3, v4]);
    await H.ctx.close();
  }
  for (const [lang, w, h] of [['ja', 360, 740], ['de', 320, 640], ['en', 740, 360]]) {
    const H = await open(b, BASE, C, { lang, w, h }), p = H.page;
    await p.evaluate(() => { const s = document.createElement('style'); s.textContent = 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}'; document.head.append(s); });
    const t = '123456789+987654321×(12345+67890)−√(2)×sin(30)+1234567÷89'; await put(p, t, t.length); await sleep(900);
    const z = await p.evaluate(() => { const e = document.getElementById('expr'), g = document.querySelector('#grid').getBoundingClientRect(); return [(e.clientHeight - 4) / (1.25 * parseFloat(getComputedStyle(e).fontSize)), document.getElementById('history').clientHeight, Math.round(g.bottom - innerHeight), parseFloat(getComputedStyle(e).fontSize)]; });
    C.check('RI08', lang + ' ' + w + '×' + h, z[0] > 1.95 && z[1] >= 30 && z[2] <= 0, z);
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740, store: { settings: { natural: true, textbook: true, auto_rates: false } } }), p = H.page, l = [];
    await p.waitForFunction(() => { const m = document.getElementById('mlfield'); return m && m.offsetParent; }, null, { timeout: 30000 });
    for (const ks of [['(', '5', '×'], ['('], ['√', '5', '×'], ['(', '5', ')'], ['π']]) {
      await key(p, 'AC'); await sleep(100); for (const k of ks) { await key(p, k); await sleep(60); } const was = await val(p); await key(p, '×10ⁿ'); await sleep(60); const now = await val(p); await key(p, '⌫'); await sleep(60); l.push([was, now, await val(p)]);
    }
    C.check('RI10', '×10ⁿ in the textbook input', l.every((x) => !/××|\(×/.test(x[1]) && x[2] === x[0]) && /×E/.test(l[0][1]) && /^\(5\)×10\^/.test(l[3][1]) && /^π×10\^/.test(l[4][1]), l);
    await H.ctx.close();
  }
  C.check('RI--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
