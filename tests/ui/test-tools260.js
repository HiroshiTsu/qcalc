// (2.6.0, D-272) The tools made quicker: T1 the buys in two boxes, T2 two terms of a loan, T3 A and B, T4 the break.
//   TA01 "1,250" and "100 shares": one buy of 100 at 1250 (in one box it is 1 × 250)
//   TA02 what is half typed is asked for in gray, and no box is red; a wrong number of shares marks its box
//   TA03 a list pasted in a row, two numbers in one box, the box of several lines: the same rows and the same answer
//   TA04 a row deleted; kept and read again; the lines typed by hand stay as they are
//   TA05 another number format: the rows follow
//   TA06 the two boxes and the one of several lines give the same answers (300 pairs, in both number formats)
//   TB01 the 35 years kept, 30 years: two taps; both values and the differences of the values before rounding
//   TB02 another amount or rate: both conditions are written; "Stop comparing"; the history takes nothing by itself
//   TC01 A and B change places with their texts as typed: +25 % and −20 %; from 0 to 5 is refused after it, as typed
//   TD01 no break, 45 and 60 minutes, one tap each; the other boxes stay
//   TA07 (E9) a table from elsewhere, 1.234,5 where the page has a point and the other way round, goes through the one door (tableIn)
//   TE01 no box or button is out of the screen, and each is 48 px to tap (360×780, 320×640, letters of 200 %)
// Usage: node tests/ui/test-tools260.js http://127.0.0.1:8787/
'use strict';
const { chromium } = require('playwright');
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
const check = (id, what, ok, more) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + what + (ok || more === undefined ? '' : '  ' + JSON.stringify(more))); };
(async () => {
  const browser = await chromium.launch(), errors = [];
  const open = async (id, o) => {
    o = Object.assign({ w: 360, h: 780, lang: 'en', numfmt: 'dot', scale: 1 }, o);
    const c = await browser.newContext({ viewport: { width: o.w, height: o.h }, hasTouch: true, isMobile: true }), p = await c.newPage();
    p.on('pageerror', (e) => errors.push(e.message));
    await p.addInitScript((o) => { if (localStorage.getItem('qalc.lang') === null) for (const [k, v] of Object.entries({ 'dev.fontscale': o.scale, lang: o.lang, moved112: true, news: '9.99', defaults115: true, settings: { natural: false, auto_rates: false, numfmt: o.numfmt } })) localStorage.setItem('qalc.' + k, JSON.stringify(v)); }, o);
    await p.goto(BASE + '?pro=all'); await sleep(1800); await tool(p, id);
    return p;
  };
  const tool = async (p, id) => {
    await p.evaluate(() => document.querySelector('#btn-menu').click()); await sleep(300);
    await p.evaluate(() => Array.from(document.querySelectorAll('button')).find((x) => /^.{0,3}(道具|Tools|Werkzeuge|Herramientas)$/.test(x.textContent.trim())).click()); await sleep(400);
    await p.evaluate((id) => document.querySelector('.panel.open [data-tool="' + id + '"], .panel.open [data-id="' + id + '"]').click(), id); await sleep(700);
  };
  const P = (p, s) => p.locator('.panel.open ' + s);
  const rows = (p) => p.evaluate(() => Object.fromEntries(Array.from(document.querySelectorAll('.panel.open .tool-out:not([hidden]) .geo-row')).map((x) => [x.querySelector('.geo-name').firstChild.textContent, x.querySelector('.geo-val').textContent])));
  const lines = (p) => P(p, '[data-k="buys"] textarea').inputValue();
  const pairs = (p) => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .buy-rows .buy-row')).map((r) => Array.from(r.querySelectorAll('input')).map((i) => i.value + (i.getAttribute('aria-invalid') ? '!' : '')).join('¦')));
  const msg = (p) => p.evaluate(() => { const m = document.querySelector('.panel.open .geo-msg'); return [m.textContent, m.classList.contains('ask')]; });
  const box = (p, i) => P(p, '.buy-rows input').nth(i);
  const paste = (p, i, t) => box(p, i).evaluate((e, t) => { e.focus(); const d = new DataTransfer(); d.setData('text', t); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, t);
  try {
    let p = await open('avgcost');
    await box(p, 0).fill('1,250'); await sleep(350);
    const half = [await msg(p), await pairs(p), await rows(p)];
    await P(p, '.buy-lot:visible').first().tap(); await sleep(350);
    const one = [await rows(p), await pairs(p), await lines(p)];
    check('TA01', '1,250 and "100 shares"', one[0]['Average cost'] === '1,250.00' && /^100\b/.test(one[0]['Total shares']) && one[1].join(' / ') === '1,250¦100 / ¦', one);
    await box(p, 2).fill('900'); await box(p, 3).fill('1.5'); await sleep(350); const bad = [await msg(p), await pairs(p)];
    check('TA02', 'what is half typed is asked for; a wrong one is marked', half[0][1] === true && /number of shares/.test(half[0][0]) && half[1].join() === '1,250¦,¦' && !Object.keys(half[2]).length && bad[0][1] === false && /^Line 2/.test(bad[0][0]) && /!/.test(bad[1][1]) && !/!/.test(bad[1][0]), { half, bad });
    await P(p, '.buy-del:visible').nth(1).tap(); await P(p, '.buy-del:visible').first().tap(); await sleep(300); const none = await pairs(p);
    await paste(p, 0, '1000\t100\n900\t200\n'); await sleep(350); const pasted = [await rows(p), await pairs(p)];
    await P(p, '.buy-del:visible').nth(1).tap(); await P(p, '.buy-del:visible').first().tap(); await box(p, 0).fill('1000 100'); await box(p, 1).focus(); await sleep(350); const two = await pairs(p);
    await P(p, '.buy-many summary').tap(); await P(p, '[data-k="buys"] textarea').fill('1000円 100株\n900 × 200'); await sleep(350); const many = [await rows(p), await pairs(p), await lines(p)];
    check('TA03', 'a list pasted, two in one box, several lines', none.join() === '¦' && pasted[0]['Average cost'] === '933.33' && pasted[1].join() === '1000¦100,900¦200,¦' && two.join(' / ') === '1000¦100 / ¦' && many[0]['Average cost'] === '933.33' && many[1].join() === '1000¦100,900¦200,¦', { none, pasted, two, many });
    await box(p, 2).fill('800'); await sleep(300); const own = await lines(p);
    await p.reload(); await sleep(1800); await tool(p, 'avgcost'); const again = [await lines(p), await pairs(p)];
    await P(p, '.buy-del:visible').first().tap(); await sleep(300);
    check('TA04', 'kept as typed, read again, one deleted', own === '1000円 100株\n800 200' && again[0] === own && again[1].join() === '1000¦100,800¦200,¦' && await lines(p) === '800 200', { own, again, left: await lines(p) });
    // (2.6.0, the review of the 2nd of January: the shares alone, 1,000, were kept as × 1,000 and read again as 1 000)
    await box(p, 0).fill(''); await box(p, 1).fill('1,000'); await sleep(300); await p.reload(); await sleep(1800); await tool(p, 'avgcost'); const alone = await pairs(p); await box(p, 0).fill('1,250'); await sleep(350); const then = await rows(p);
    check('TA04', 'the shares alone, 1,000, kept and read again, and the price after them', /^\|1,?000$/.test(alone[0]) && then['Average cost'] === '1,250.00' && /^1,000\b/.test(then['Total shares']), { alone, then });
    await p.context().close();
    p = await open('avgcost', { lang: 'de', numfmt: 'comma' }); await box(p, 0).fill('1.250,5'); await P(p, '.buy-lot:visible').first().tap(); await sleep(350); const de = [await rows(p), await lines(p)]; await p.context().close();
    p = await open('avgcost', { numfmt: 'dot' }); await box(p, 0).fill('1,250.5'); await box(p, 1).fill('1,000'); await sleep(300);
    await p.evaluate(() => { localStorage.setItem('qalc.settings', localStorage.getItem('qalc.settings').replace('"numfmt":"dot"', '"numfmt":"comma"')); }); await p.reload(); await sleep(1800); await tool(p, 'avgcost');
    const swapped = [await pairs(p), await rows(p)]; await p.context().close();
    check('TA05', 'a decimal comma', Object.values(de[0])[0] === '1.250,50' && swapped[0][0] === '1.250,5|1.000' && Object.values(swapped[1])[0] === '1.250,50', { de, swapped });
    const wrong = [];
    for (const numfmt of ['dot', 'comma']) {
      p = await open('avgcost', { numfmt }); const g = numfmt === 'dot' ? ',' : '.', d = numfmt === 'dot' ? '.' : ',', prices = ['1' + g + '250', '1250', '12' + d + '5', '1' + g + '250' + d + '25', '0' + d + '5', '250', '1' + g + '000' + g + '000', '999' + d + '9', '3000円', '7'], shares = ['100', '1' + g + '000', '1000', '250', '1', '100株', '12' + g + '500', '7', '300', '5000', '1' + g + '250', '20', '3', '900', '1' + g + '000' + g + '000'];
      const num = (t) => Number(t.replace(/[円株]/g, '').split(g).join('').replace(d, '.'));
      for (const a of prices) for (const b of shares) {
        const r = await p.evaluate(([a, b]) => { const q = document.querySelectorAll('.panel.open .buy-rows input'); q[0].value = a; q[1].value = b; q[1].dispatchEvent(new InputEvent('input', { bubbles: true })); return document.querySelector('.panel.open [data-k="buys"] textarea').value; }, [a, b]);
        const s = r.split(/\s+/); if (s.length !== 2 || num(s[0]) !== num(a) || num(s[1]) !== num(b)) wrong.push([numfmt, a, b, r]);
      }
      await box(p, 0).fill('1' + g + '250'); await box(p, 1).fill('1' + g + '000'); await sleep(350); const r = Object.values(await rows(p)); if (r[0] !== '1' + g + '250' + d + '00') wrong.push([numfmt, r]);
      await p.context().close();
    }
    check('TA06', '300 pairs of a price and shares', !wrong.length, wrong.slice(0, 5));
    // TA07 (E9) pasted from elsewhere: the one door of tables. Each: what is pasted into which box, in which format, the rows then
    const bad7 = [], FT = '\t', read = async (numfmt, lang, at, t, want, before) => {
      const q = await open('avgcost', { lang, numfmt }); if (before) { await P(q, '.buy-many summary').tap(); await P(q, '[data-k="buys"] textarea').fill(before); await sleep(300); }
      await paste(q, at, t); await sleep(600); const asked = await q.evaluate(() => { const s = document.querySelector('#sheet.open'); return s ? s.textContent.slice(0, 60) : ''; }), got = (await pairs(q)).join();
      if (want === 'ask' ? !asked : asked || got !== want) bad7.push([numfmt, t, want, got, asked]); await q.context().close();
    };
    await read('dot', 'en', 0, '1.234,5' + FT + '100\n2.000,25' + FT + '200', '1234.5¦100,2000.25¦200,¦');
    await read('comma', 'de', 0, '1,234.5' + FT + '100\n2,000.25' + FT + '200', '1234,5¦100,2000,25¦200,¦');
    await read('comma', 'de', 0, '1.234,5' + FT + '1.000', '1234,5¦1000,¦');
    await read('dot', 'ja', 0, '株価' + FT + '株数\n1,250' + FT + '100\n900' + FT + '200', '1250¦100,900¦200,¦');
    await read('dot', 'en', 0, '1000 100; 900 200', '1000¦100,900¦200,¦');
    await read('dot', 'en', 0, '1.234,5', 'ask'); // (1234.5, or 1.234 and 5 shares)
    await read('dot', 'en', 0, '1000 100\n900 200', '1000¦100,900¦200,¦');
    await read('dot', 'en', 0, '1 250\n2 000', 'ask');
    await read('comma', 'de', 0, '1000.5', '1000,5¦,¦');
    await read('dot', 'en', 1, '100\n200', '1000¦100,900¦200,¦', '1000 50\n900 60');
    await read('dot', 'en', 0, '1,5' + FT + '100\n2.25' + FT + '200', 'ask');
    await read('dot', 'en', 2, '900' + FT + '200', '1000¦100,900¦200,¦', '1000 100');
    { const q = await open('avgcost', { lang: 'en', numfmt: 'dot' }); await P(q, '.buy-many summary').tap(); await P(q, '[data-k="buys"] textarea').evaluate((e) => { e.focus(); const d = new DataTransfer(); d.setData('text', '1.234,5 100\n2.000,25 200'); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }); await sleep(600);
      const got = (await pairs(q)).join(); if (got !== '1234.5¦100,2000.25¦200,¦') bad7.push(['several lines', got]); await q.context().close(); }
    check('TA07', 'pasted with the other decimal sign, groups, headings, one column; two signs in one table: nothing goes in', !bad7.length, bad7);

    p = await open('loan'); for (const [k, v] of [['amount', '30000000'], ['rate', '1'], ['years', '35']]) await P(p, '[data-k="' + k + '"] input').fill(v);
    await sleep(500); const at35 = await rows(p), hist0 = await p.evaluate(() => document.querySelectorAll('#history .h-item').length);
    await P(p, '.loan-keep').tap(); await sleep(400); await P(p, '.loan-terms button', { }).filter({ hasText: '30' }).tap(); await sleep(500);
    const at30 = await rows(p), cmp = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .loan-row')).map((r) => [r.querySelector('.loan-diff').textContent, r.querySelector('.loan-two').textContent]));
    const pay = (n) => { const r = 0.01 / 12; return 3e7 * r / (1 - (1 + r) ** -n); }, near = (t, v) => Math.abs(Number(t.replace(/[^\d.−-]/g, '').replace('−', '-')) - v) < 0.006;
    check('TB01', '35 years kept, 30 years beside it', cmp.length === 3 && near(cmp[0][0], pay(360) - pay(420)) && near(cmp[2][0], pay(360) * 360 - pay(420) * 420) && near(cmp[1][0], pay(360) * 360 - pay(420) * 420) && Object.values(at35).every((v, i) => cmp[i][1].includes(v)) && Object.values(at30).every((v, i) => cmp[i][1].includes(v)), { at35, at30, cmp });
    await P(p, '[data-k="rate"] input').fill('2'); await sleep(500); const said = await P(p, '.loan-said').allTextContents();
    await P(p, '[data-k="amount"] input').fill(''); await sleep(400); const gone = await P(p, '.loan-cmp:visible').count(); await P(p, '[data-k="amount"] input').fill('30000000'); await sleep(400);
    await P(p, '.loan-stop').tap(); await sleep(400);
    check('TB02', 'both conditions written; stopped; the history as before', said.length === 2 && /1%/.test(said[0]) && /2%/.test(said[1]) && gone === 0 && await P(p, '.loan-row').count() === 0 && await P(p, '.loan-keep').count() === 1 && await p.evaluate(() => document.querySelectorAll('#history .h-item').length) === hist0, { said, gone });
    await p.context().close();

    p = await open('percent'); await P(p, '[data-v="change"]').tap(); await P(p, '[data-k="a"] input').fill('1,080.50'); await P(p, '[data-k="b"] input').fill('80'); await P(p, '.tool-swap').tap(); await sleep(300);
    const texts = [await P(p, '[data-k="a"] input').inputValue(), await P(p, '[data-k="b"] input').inputValue()];
    await P(p, '[data-k="a"] input').fill('80'); await P(p, '[data-k="b"] input').fill('100'); await sleep(350); const up = (await rows(p)).Change; await P(p, '.tool-swap').tap(); await sleep(350); const down = (await rows(p)).Change;
    await P(p, '[data-k="a"] input').fill('5'); await P(p, '[data-k="b"] input').fill('0'); await P(p, '.tool-swap').tap(); await sleep(350); const zero = await msg(p);
    check('TC01', 'A and B change places', texts.join() === '80,1,080.50' && up === '+25%' && down === '−20%' && /^A must not be 0/.test(zero[0]), { texts, up, down, zero }); await p.context().close();

    p = await open('time'); const got = [];
    for (let i = 0; i < 3; i++) { await P(p, '[data-k="brk"] .area-chip').nth(i).tap(); await sleep(350); got.push(Object.values(await rows(p))[0]); }
    check('TD01', 'the break', got.join() === '8:30,7:45,7:30' && await P(p, '[data-k="t1"] input').inputValue() === '9:00' && await P(p, '[data-k="t2"] input').inputValue() === '17:30', got); await p.context().close();

    const off = [];
    for (const o of [{}, { w: 320, h: 640, lang: 'de' }, { scale: 2, lang: 'ja' }, { w: 780, h: 360, lang: 'es' }]) for (const id of ['avgcost', 'loan', 'percent', 'time']) {
      p = await open(id, o); if (id === 'avgcost') { await box(p, 0).fill('1250'); await P(p, '.buy-lot:visible').first().tap(); await box(p, 2).fill('900'); }
      if (id === 'loan') { for (const [k, v] of [['amount', '30000000'], ['rate', '1'], ['years', '35']]) await P(p, '[data-k="' + k + '"] input').fill(v); await sleep(400); await P(p, '.loan-keep').tap(); await sleep(400); await P(p, '.loan-terms button').nth(1).tap(); }
      await sleep(400);
      const x = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open :is(.buy-row input, .buy-end button, .loan-cmp button, .loan-two > span, .tool-swap, [data-k="brk"] button)')).filter((e) => e.offsetHeight).map((e) => { const r = e.getBoundingClientRect(); return [e.className || e.tagName, Math.round(r.left), Math.round(r.right), Math.round(r.height), e.scrollWidth > e.clientWidth + 1 && e.tagName === 'BUTTON']; }).filter((q) => q[1] < 0 || q[2] > innerWidth || (q[3] < 48 && !/SPAN/i.test(q[0])) || q[4]));
      if (x.length) off.push([id, o, x]); await p.context().close();
    }
    check('TE01', 'inside the screen, 48 px', !off.length, off);
    check('TT--', 'no page errors', !errors.length, errors);
  } catch (e) { fail++; console.log('FAIL TT99  ' + e.stack.slice(0, 600)); }
  await browser.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
