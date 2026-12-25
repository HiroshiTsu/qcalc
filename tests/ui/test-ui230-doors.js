// The new screens of 2.3.0 (Simple, Convert, Paste) as doors for what was put right in the last nights of 2.2.1 (stage/2.3.0-c): same-doors.cjs and same-everywhere.cjs ask the page's
// functions, which these screens lie in front of. With the app's engine (tests/server/dev_server.py)
//   U301 the same lines in Functions, in Simple and pasted with "Paste": a name with a digit defined (NG-826), where with letters of units (NG-546, 548), a function with a sum
//        (NG-555), a percentage of a name, a value with its own ± used again (NG-234): the answers are the right ones, and the same in the three
//   U302 Convert: the box takes a name defined, a function, "(" left open is said; = keeps the line, and #n of it goes on
//   U304 (NG-904, the reviewer of 12-24) ans after = of Convert is the conversion's answer: 7, 2 km to mi, ans × 4 is 4.97 mi (it was 28); ans2 the one before it; a temperature,
//        a fuel economy, money (as #n), an amount with ans in it; at once after =; after QCalc is opened again. (The history's file: tests/refactor/convert-ans-230.cjs)
//   U303 RPN with the keys of Simple: 3 ENTER 4 +, 10 ×
//   U399 no error of the page
// Usage: node tests/ui/test-ui230-doors.js [<url>]
const { chromium } = require('playwright');
const { open, counter, sleep, keyMode } = require('./lib-review210.js');
const BASE = process.argv[2] || process.env.BASE || 'http://127.0.0.1:8787/';
const C = counter('U');
const LINES = [['x1 = 5', '5'], ['x1 × 2', '10'], ['cost = 80', '80'], ['cost + 10%', '88'], ['mv^2 where m = 3, v = 4', '48'], ['ab/2 where a = 6, b = 5', '15'], ['f(n) := sum(k^2, k, 1, n)', null], ['f(3)', '14'],
  ['p(x1, x2) := x1 + 2x2', null], ['p(3, 4)', '11'], ['4.5±2.3', '4.5±2.3'], ['ans × 3', '13.5±6.9'], ['60km/h × 1/2 h', '30 km']];
const norm = (t) => String(t).replace(/[\s\u202f\u2009]/g, '').replace(/^[=≈]/, '').split(/[=≈]/)[0];
const type = (p, t) => p.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
const eq = async (p) => { await sleep(500); const n = await p.evaluate(() => (window.__n = document.querySelectorAll('#history .h-item').length)); await p.evaluate(() => document.querySelector('#grid .key.eq').click()); await p.waitForFunction(() => document.querySelector('.entry.kept') || document.getElementById('msg').textContent, null, { timeout: 40000 }).catch(() => {}); await sleep(500); return n; };
const ans = (p) => p.evaluate(() => { const m = document.getElementById('msg').textContent; return document.querySelector('.entry.kept') ? document.getElementById('preview').textContent : 'msg:' + m; });
const store = (k, more) => Object.assign({ settings: Object.assign({ natural: false, auto_rates: false, numfmt: 'dot', angle: 'rad' }, more) }, k ? { keymode: k } : {});
(async () => {
  const b = await chromium.launch(), got = {};
  for (const [way, mode] of [['functions', 'func'], ['simple', 'easy'], ['pasted', 'func']]) {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: store(mode) }), p = H.page, out = got[way] = [];
    for (const [t] of LINES) {
      if (way === 'pasted' && /\d/.test(t)) { await type(p, ''); await sleep(250); await p.evaluate((t) => { window.__clip = { stamp: Date.now(), text: t }; window.qalcClip(); }, t); await sleep(250); if (await p.$('#clipbtn:not([hidden])')) await p.click('#clipbtn'); else out.notOffered = t; await sleep(400); } else await type(p, t);
      await eq(p); out.push(norm(await ans(p)));
    }
    const bad = LINES.map(([t, a], i) => [t, a, out[i]]).filter(([, a, o]) => (a === null ? /^msg:./.test(o) : o !== norm(a)));
    C.check('U301', way + ': the last repairs of 2.2.1', !bad.length && !out.notOffered, { bad, n: out.notOffered });
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: store('func') }), p = H.page;
    for (const t of ['x1 = 5', 'g(n) := sum(k^2, k, 1, n)']) { await type(p, t); await eq(p); }
    await keyMode(p, 'conv'); await p.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 60000 }); await sleep(900);
    await p.evaluate(() => { const s = document.querySelectorAll('#convpane .cp-row select'); for (const [i, u] of [[0, 'km'], [1, 'm']]) { s[i].value = Array.from(s[i].options).find((o) => new RegExp('^' + u + ' ').test(o.text)).value; s[i].dispatchEvent(new Event('change')); } });
    const put = async (v) => { await p.evaluate((v) => { const x = document.querySelector('#convpane .cp-row input'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(400); await p.waitForFunction(() => document.querySelectorAll('#convpane .cp-row input')[1].value || document.querySelector('#convpane .geo-msg').textContent, null, { timeout: 30000 }).catch(() => {}); await sleep(900); return p.evaluate(() => [document.querySelectorAll('#convpane .cp-row input')[1].value, document.querySelector('#convpane .geo-msg').textContent].map((x) => x.replace(/[\s,\u202f]/g, ''))); };
    const r = {}; for (const v of ['x1', 'g(3)', 'x1 + 10%', '(2+', '1/4']) r[v] = await put(v);
    await p.evaluate(() => Array.from(document.querySelectorAll('#grid button')).find((x) => x.textContent.trim() === '=').click()); await sleep(2500);
    await keyMode(p, 'func'); await sleep(400); const n = await p.evaluate(() => { const h = Array.from(document.querySelectorAll('#history .h-item')).pop(); return h.innerText.replace(/\s+/g, ' '); });
    await type(p, '#3 × 4'); await eq(p); const last = norm(await ans(p));
    C.check('U302', 'Convert: names and functions of one\'s own, an open bracket, = and the next line', r.x1[0] === '5000' && r['g(3)'][0] === '14000' && r['x1 + 10%'][0] === '5500' && !r['(2+'][0] && !!r['(2+'][1] && r['1/4'][0] === '250' && /250 m/.test(n) && last === '1km', { r, n, last });
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: store('func') }), p = H.page, r = {};
    const calc = async (t) => { await type(p, t); await eq(p); return norm(await ans(p)); };
    const func = async () => { await keyMode(p, 'func'); await sleep(300); };
    // (v in the pane of the kind, from one unit to another, then =; still: wait until the line is kept)
    const conv = async (kind, from, to, v, wait = 2500) => {
      await keyMode(p, 'conv'); await p.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 60000 }); await sleep(500);
      await p.evaluate((k) => Array.from(document.querySelectorAll('#convpane .geo-chip')).find((x) => x.textContent.trim() === k).click(), kind); await sleep(700);
      await p.evaluate(([from, to]) => { const s = document.querySelectorAll('#convpane .cp-row select'); for (const [i, u] of [[0, from], [1, to]]) { s[i].value = Array.from(s[i].options).find((o) => o.text === u || o.text.startsWith(u + ' ')).value; s[i].dispatchEvent(new Event('change')); } }, [from, to]);
      await p.evaluate((v) => { const x = document.querySelector('#convpane .cp-row input'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(1500);
      const n = await p.evaluate(() => document.querySelectorAll('#history .h-item').length);
      await p.evaluate(() => Array.from(document.querySelectorAll('#grid button')).find((x) => x.textContent.trim() === '=').click());
      if (wait) { await p.waitForFunction((n) => document.querySelectorAll('#history .h-item').length > n, n, { timeout: 20000 }); await sleep(1200); } else await p.waitForFunction((n) => document.querySelectorAll('#history .h-item').length > n, n, { timeout: 20000, polling: 5 });
    };
    await calc('7');
    await conv('Length', 'km', 'mi', '2'); await func();
    r.length = await calc('ans × 4 to mi'); r.ans3 = await calc('ans3 + 1');
    await conv('Temperature', '°C', '°F', '20'); await func(); r.temp = await calc('ans');
    await conv('Length', 'm', 'cm', 'ans / (1 °F) × 0 + 5'); await func(); r.expr = await calc('ans × 2');
    await conv('Length', 'km', 'm', '3', 0); await func(); r.atOnce = await calc('ans × 2');
    await conv('Fuel economy', 'km/L', 'L/100 km', '15'); await func(); r.fuel = await calc('ans × 300 km');
    await conv('Currency', 'EUR', 'JPY', '2'); r.yen = await p.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).pop().innerText.replace(/\s+/g, ' ')); await func(); r.half = await calc('ans / 2'); r.half2 = await calc('#' + /#(\d+)/.exec(r.yen)[1] + ' / 2');
    await conv('Length', 'km', 'mi', '2'); await p.reload(); await p.waitForFunction(() => document.querySelectorAll('#history .h-item').length > 5, null, { timeout: 60000 }); await sleep(3000); await func(); r.again = await calc('ans × 4 to mi');
    const N = (t) => String(t).replace(/^≈/, '');
    C.check('U304', 'Convert: ans after = is its answer', /^4\.970969\d*mi$/.test(N(r.length)) && r.ans3 === '8' && /^68°F$/.test(N(r.temp)) && r.expr === '10m' && r.atOnce === '6km' && /^0.02m³$|^20L$/.test(r.fuel) && /¥\d/.test(r.half) && r.half === r.half2 && /^4\.970969\d*mi$/.test(N(r.again)), r);
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: store('easy', { rpn: true }) }), p = H.page;
    const key = async (t) => { await p.evaluate((t) => { const x = Array.from(document.querySelectorAll('#grid button')).find((x) => x.textContent.trim() === t || (t === 'ENTER' && x.classList.contains('eq'))); if (!x) throw new Error('no key ' + t); x.click(); }, t); await sleep(500); };
    for (const k of ['3', 'ENTER', '4', '+']) await key(k);
    await sleep(2500); const s1 = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
    for (const k of ['1', '0', '×']) await key(k);
    await sleep(2500); const s2 = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
    C.check('U303', 'RPN with the keys of Simple: 3 ENTER 4 +, 10 ×', /= 7\b/.test(s1) && /= 70\b/.test(s2), { s1: s1.slice(0, 260), s2: s2.slice(0, 260) });
    await H.ctx.close();
  }
  C.check('U399', 'no error of the page', !C.errors.length, C.errors);
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(1); });
