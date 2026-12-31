// (2.5.0, feature/hist-250, D-244, the owner's choice of 12-30) the lines of the history: K-5 … K-7 and H4.
//   H51 K-5: an expression typed with a decimal or %: an answer that ends is its decimal alone, in the history and in the field (1980 + 8% = 2138.4)   H52 a fraction typed, a decimal without an end: both forms, as before
//   H53 copied: what is seen; kept, #n and the file: as before; "Details" has the fraction                                                              H54 "exact" or a fraction chosen in the settings: both forms, and in the other languages
//   H61 K-6: the expression of a line as it is laid out (1/3 + 1/4, √2 × 3), the same line kept, edited and copied as it was typed   H62 at 320 px the spaces make no line longer: the short ones stay on one row
//   H71 K-7: old rates in a line: one short mark, the whole warning after a tap on it, in Details and for the screen reader; the 10 languages at 320 px   H72 the same under the answer kept: said once by the screen reader, the message does not scroll   H81 H4: the sum into the field with one tap in the bar   H82 not with units that do not match, a text, one line
// Run: node tests/ui/test-hist250.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const C = counter('H5');
(async () => {
  const b = await chromium.launch();
  const start = async (o = {}) => {
    const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740, tz: 'Asia/Tokyo' }, o)), p = H.page;
    await p.evaluate(() => { window.__copied = []; navigator.clipboard.writeText = async (t) => { window.__copied.push(t); }; });
    const T = { H, p,
      type: async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); },
      field: () => p.evaluate(() => document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim()),
      // the expression worked out: the answer seen before =, in the field after it, and the line of the history as it is seen and as it is kept
      run: async (t) => {
        const n = await p.evaluate(() => document.querySelectorAll('#history .h-item').length); await T.type(t);
        await p.waitForFunction(() => /\d/.test(document.getElementById('preview').textContent), null, { timeout: 15000 }).catch(() => { }); await sleep(250); const before = await T.field();
        await p.keyboard.press('Enter'); await p.waitForFunction((n) => document.querySelectorAll('#history .h-item').length > n, n, { timeout: 20000 }); await sleep(250); const field = await T.field();
        const line = await p.evaluate(() => { const it = Array.from(document.querySelectorAll('#history .h-item')).pop(), h = it._h; return { seen: it.querySelector('.h-res').textContent.replace(/\s+/g, ' ').trim(), expr: it.querySelector('.h-expr').textContent, kept: h.result, typed: h.expr }; }); // text-ok: what is seen in a line
        await T.type(''); await sleep(150); return Object.assign({ before, field }, line);
      } };
    await sleep(300);
    return T;
  };
  const same = (r, t) => [r.before, r.field, r.seen].every((x) => x === t);
  try {
    // ---- K-5
    let t = await start();
    const d = []; for (const [x, want] of [['1980+8%', '= 2138.4'], ['1e-3*4', '= 0.004'], ['8%', '= 0.08'], ['1/8+8%', '= 0.135'], ['-1980*8%', '= −158.4'], ['2x=7%', 'x = 0.035'], ['30% off 4501', '= 3150.7']]) { const r = await t.run(x); d.push([x, same(r, want), r.before, r.field, r.seen]); }
    C.check('H51', 'a decimal or % typed: the decimal alone', d.every((x) => x[1]), d);
    const f = []; for (const [x, want] of [['1/3+1/4', /7 over 12≈ 0\.583/], ['8%/3', /2 over 75≈ 0\.026/], ['sqrt(8%)', /over 5≈ 0\.282/], ['7/8', /^= 0\.875$/]]) { const r = await t.run(x); f.push([x, want.test(r.seen), r.seen]); }
    C.check('H52', 'a fraction typed, a decimal without an end: as before', f.every((x) => x[1]), f);
    const k = await t.run('1980+8%'); const no = await t.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).pop()._h.n);
    const item = t.p.locator('#history .h-item').last(); await item.locator('.h-more').tap(); await sleep(500); await t.p.evaluate(() => { document.querySelector('#sheet.open [data-key="copy-res"]').click(); }); await sleep(500);
    const copied = await t.p.evaluate(() => window.__copied.slice(-1)[0]);
    await t.type('#' + no + '*10'); await sleep(900); const ref = await t.field(); await t.type('');
    await item.locator('.h-more').tap(); await sleep(500); await t.p.evaluate(() => document.querySelector('#sheet.open [data-key="details"]').click()); await sleep(2500);
    const details = await t.p.evaluate(() => document.querySelector('#sheet.open, .panel.open').textContent.replace(/\s+/g, ' ')); await t.p.evaluate(() => window.qalcBack());
    C.check('H53', 'copied as it is seen; kept, #n and Details as before', k.kept === '2138 + 2/5 = 2138.4' && copied === '2138.4' && ref === '= 21,384' && /10692 over 5/.test(details), [k.kept, copied, ref, details.slice(0, 400)]);
    await t.H.ctx.close();
    const s = []; for (const [o, want] of [[{ settings: { fraction: 'fraction' } }, null], [{ settings: { approx: 'exact' } }, null], [{ lang: 'de', locale: 'de-DE', settings: { numfmt: 'comma' } }, '= 2138,4'], [{ lang: 'ja', locale: 'ja-JP' }, '= 2138.4']]) { t = await start(o); const r = await t.run('1980+8%'); s.push([o, want ? same(r, want) : /5/.test(r.seen) && r.seen !== '= 2138.4', r.seen]); await t.H.ctx.close(); }
    C.check('H54', 'chosen in the settings, and other languages', s.every((x) => x[1]), s);
    // ---- K-6
    t = await start({ lang: 'en', locale: 'en-GB' }); const g = [];
    for (const [x, want] of [['1/3+1/4', '1/3 + 1/4'], ['sqrt(2)*3', '√2 × 3'], ['2^(5-1)+1', '2^(5−1) + 1'], ['2026-12-30-5', '2026-12-30 − 5'], ['5 km/h+3 km/h', '5 km/h + 3 km/h'], ['(√(2)+1)^2', '(√2 + 1)²'], ['x:=5+3', 'x := 5 + 3']]) { const r = await t.run(x); g.push([x, r.expr === want && r.typed === x, r.expr, r.typed]); }
    const first = t.p.locator('#history .h-item').first(); await first.locator('.h-expr').tap(); await sleep(500); const edited = await t.p.evaluate(() => document.getElementById('expr').value); await t.p.evaluate(() => window.qalcBack()); await sleep(300);
    await first.locator('.h-more').tap(); await sleep(500); await t.p.evaluate(() => { document.querySelector('#sheet.open [data-key="copy-expr"]').click(); }); await sleep(400); const cx = await t.p.evaluate(() => window.__copied.slice(-1)[0]);
    C.check('H61', 'the expressions laid out; kept, edited and copied as typed', g.every((x) => x[1]) && edited === '1/3+1/4' && cx === '1/3+1/4', [g, edited, cx]); await t.H.ctx.close();
    const now = Date.now(), L = [['1500+2300', '3800'], ['12.5+7.25+9.99', '29.74'], ['5 km/h+3 km/h', '8 km/h'], ['(12+5)*3-4/2', '49'], ['98.5-12.25', '86.25'], ['1200*1.1-100', '1220'], ['120+350+80+45', '595']];
    t = await start({ w: 320, h: 640, store: { histno: L.length, history: L.map(([expr, r], i) => ({ n: i + 1, expr, result: r, input: r, t: now - 36e5, base: 10, angle: 'rad', msgs: [] })) } });
    const one = await t.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => [x._h.expr, x.classList.contains('h-one'), x.classList.contains('h-thin')]));
    C.check('H62', '320 px: the short lines stay on one row', one.length === L.length && one.every((x) => x[1]), one); await t.H.ctx.close();
    // ---- K-7
    const row = (n, expr, result, more) => Object.assign({ n, expr, result, input: result, t: now - 36e5, base: 10, angle: 'rad', msgs: [] }, more), OLD = [{ type: 'warning', text: 'It has been 92 days since the exchange rates last were updated.' }];
    const kept7 = { histno: 2, history: [row(1, '100 USD to JPY', '15230.5 JPY', { msgs: OLD }), row(2, '50 EUR + 20 USD', '71.25 EUR', { msgs: OLD })] }, m = [];
    for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
      t = await start({ lang, w: 320, h: 640, store: kept7 }); const p = t.p;
      const see = () => p.evaluate(() => { const e = Array.from(document.querySelectorAll('#history .old-rates')).pop(), s = e.querySelector('.or-short'), l = e.lastChild, q = (x) => x.getBoundingClientRect(); return { short: s.hidden ? '' : s.textContent, rows: Math.round(q(s).height / 15), left: Math.round(q(s).left), quiet: s.getAttribute('aria-hidden'), long: l.textContent, seen: q(l).width > 2, high: Math.round(q(e.closest('.h-item')).height), field: document.getElementById('expr').value }; });
      const a = await see(); await p.locator('#history .old-rates').last().tap(); await sleep(250); const b2 = await see();
      let d = ''; if (lang === 'en' || lang === 'ja') { await p.locator('#history .h-item').last().locator('.h-more').tap(); await sleep(500); await p.evaluate(() => document.querySelector('#sheet.open [data-key="details"]').click()); await sleep(900); d = await p.evaluate(() => document.querySelector('.dt-head').textContent); }
      m.push([lang, /92/.test(a.short) && a.rows === 1 && a.left >= 0 && a.quiet === 'true' && !a.seen && /92/.test(a.long) && a.long.length > a.short.length && !b2.short && b2.seen && !b2.field && (!d || d.includes(a.long)), a.short, a.long, a.high, b2.high]); await t.H.ctx.close();
    }
    C.check('H71', 'old rates: a short mark in the line, the whole warning after a tap and in Details', m.every((x) => x[1]) && new Set(m.map((x) => x[2])).size === 10, m);
    // (the answer kept: the rates of the server are as old as the app's own file)
    const kept = []; for (const [lang, w] of [['en', 320], ['ja', 360]]) {
      t = await start({ lang, w, h: 640 }); await t.H.calc('10 dollars an hour'); await sleep(600);
      const see = () => t.p.evaluate(() => { const e = document.getElementById('msg'), o = e.querySelector('.old-rates'), E = document.querySelector('.entry'); return { short: o.querySelector('.or-short').textContent, long: o.lastChild.textContent, seen: o.lastChild.getBoundingClientRect().width > 2, said: document.getElementById('status').textContent, over: [e.scrollHeight - e.clientHeight, e.scrollWidth - e.clientWidth, E.scrollHeight - E.clientHeight] }; });
      const a = await see(); await t.p.locator('#msg .old-rates').tap(); await sleep(250); const b2 = await see();
      kept.push([lang, a.said.endsWith(a.long) && !a.said.includes(a.short) && !a.seen && b2.seen && [...a.over, ...b2.over].every((x) => x <= 1), a, b2.over]); await t.H.ctx.close();
    }
    C.check('H72', 'old rates under the answer kept: said once, nothing to scroll', kept.every((x) => x[1]), kept);
    // ---- H4
    const pick = async (list, o) => {
      t = await start(Object.assign({ h: 640, store: { histno: list.length, history: list } }, o)); const p = t.p;
      await p.locator('#history .h-item').first().locator('.h-more').tap(); await sleep(400); await p.evaluate(() => document.querySelector('#sheet.open [data-key="select"]').click()); await sleep(400);
      const high = await p.evaluate(() => document.querySelector('.hselbar').offsetHeight); for (let k = 1; k < list.length; k++) { await p.locator('#history .h-item').nth(k).tap(); await sleep(250); } await sleep(900);
      return { high, ...await p.evaluate(() => { const b = document.querySelector('.hs-put'), r = b.getBoundingClientRect(), B = document.querySelector('.hselbar'); return { put: !b.hidden && r.width > 0, w: Math.round(r.width), h: Math.round(r.height), text: b.textContent, bar: B.offsetHeight, over: B.scrollWidth - B.clientWidth, info: document.querySelector('.hs-info').textContent }; }) };
    };
    const N3 = [row(1, '1500+2300', '3800'), row(2, '12.5*7', '87.5'), row(3, '1200*1.1-100', '1220')], u = [];
    for (const o of [{ lang: 'ja', locale: 'ja-JP' }, { lang: 'fr', locale: 'fr-FR', w: 320 }, { lang: 'de', locale: 'de-DE', w: 320 }]) { const r = await pick(N3, o); await t.p.locator('.hs-put').tap(); await t.p.waitForFunction(() => /\d/.test(document.getElementById('preview').textContent), null, { timeout: 15000 }).catch(() => { }); await sleep(200); const f = await t.p.evaluate(() => [document.getElementById('expr').value, document.querySelector('.hselbar').hidden, document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim()]); u.push([o.lang, r.put && r.h >= 48 && !r.over && r.bar <= r.high + 8 && f[0] === '#1 + #2 + #3' && f[1] && /5[ .,\u202f]?107[.,]5/.test(f[2]), r, f]); await t.H.ctx.close(); }
    C.check('H81', 'the sum into the field with one tap, the bar no higher', u.every((x) => x[1]), u);
    const none = []; for (const [x, l] of [['units', [row(1, '5 km', '5 km', { units: 'm', prec: 15 }), row(2, '3 kg', '3 kg', { units: 'kg', prec: 15 })]], ['money', [row(1, '2050 JPY', '¥2050'), row(2, '1', '1')]], ['one', [N3[0]]]]) { const r = await pick(l, {}); none.push([x, !r.put && (x === 'one' || /do not match/.test(r.info)), r.info]); await t.H.ctx.close(); }
    const big = await pick(N3, { lang: 'de', locale: 'de-DE', w: 320, big: 2 }); none.push(['200 %', !big.over && (big.put ? big.bar <= big.high + 8 : true), big]); await t.H.ctx.close();
    C.check('H82', 'no button where the lines are not added up or it has no room', none.every((x) => x[1]), none);
  } catch (e) { C.check('H5..', 'the test ran', false, String(e && e.stack || e).slice(0, 900)); }
  C.check('H5--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
