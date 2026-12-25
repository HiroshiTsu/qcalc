// Simple, Functions, Convert, chosen at the top left (2.3.0, D-122 and D-129, proposal 1): with the app's engine (tests/server/dev_server.py)
//   U101 at first Functions, for a new device and for one in use; the button 48 px to touch; the choice kept after a start; a wrong one: Functions
//   U102 Simple: the twenty keys of the picture in their order, no row of x , ans, no pages, no angle (the digits stay, D-169); calculations with them; "," in German
//   U103 ( ) of Simple: opens, closes, × after a value
//   U104 Functions: the history has 26 px more than in 2.2.1 at 360 × 740 and 411 × 891, and keeps an answer at 320 × 640; every key 48 px
//        (2.3.0, feature/mode-title-230: the choice moved from a band above the keys, which took 22 px of it, to the top left)
//   U105 Convert: length, money, temperature, area typed with the keys; the first digit takes the place of the value, an operator goes on
//   U106 Convert: = keeps the line in the history, #n of it is the whole value; the other box; ⇅; a value that is not one
//   U107 Convert: what is typed goes to the engine as it is (60 digits, exact); "," in German
//   U108 from Convert: an expression put into the field shows it (Functions); a line edited, and Convert again after it; an answer tapped goes in
//   U109 a form from Simple: its keys, and Simple again after it; Bits asked for: its page
//   U110 the ten languages, 320 and 360 px, text 200 %: the names whole; nothing wider than the screen
//   U111 sideways and on a tablet: the keys 48 px high, all in sight
//   U112 the RPN setting: = of Convert is = and keeps, ENTER stays for Simple
//   U113 = pressed while the answer of the value before is still on its way: the value on the screen is kept
//   U114 Convert: 10^90, 10^-90, 2^53 + 1, 0.1 three times, "1.2.3"; #n in the next calculation
//   U115 QCalc opened in Convert
//   U199 no error of the page
// Usage: node tests/ui/test-ui230-modes.js [<url>]
const { chromium } = require('playwright');
const { open, counter, sleep, keyMode } = require('./lib-review210.js');
const BASE = process.argv[2] || process.env.BASE || 'http://127.0.0.1:8787/';
const C = counter('U');
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];

// (until the answer after = is there: the engine under qemu may take seconds)
const answered = (p) => p.waitForFunction(() => document.querySelector('.entry.kept') && /^[=≈]/.test(document.getElementById('preview').textContent.trim()), null, { timeout: 30000 }).then(() => sleep(400));
const mode = async (p, id) => { await keyMode(p, id); await sleep(350); };
const key = (p, t) => p.evaluate((t) => { const b = Array.from(document.querySelectorAll('#grid button')).find((x) => x.textContent.trim() === t); if (!b) throw new Error('no key ' + t); b.click(); }, t);
const keys = async (p, s) => { for (const t of s.split(' ')) await key(p, t === '()' ? '( )' : t); };
const now = (p) => p.evaluate(() => document.getElementById('mode-btn').dataset.mode + (document.documentElement.className.match(/km-\w+/g) || []).join());
const field = (p) => p.evaluate(() => document.getElementById('expr').value);
const conv = (p) => p.evaluate(() => { const c = document.getElementById('convpane'); const [a, b] = c.querySelectorAll('.cp-row input'), [ua, ub] = c.querySelectorAll('.cp-row select'); return { seen: c.offsetHeight > 0, entry: document.querySelector('.entry').offsetHeight, a: a.value, b: b.value, ua: ua.value, ub: ub.value, msg: c.querySelector('.geo-msg').textContent }; });
const ready = (p) => p.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 30000 });
// (until the engine has answered the pane, not a fixed time: both boxes filled or both empty, or a message)
const settled = async (p, ms) => { await sleep(ms); await p.waitForFunction(() => { const c = document.getElementById('convpane'), [a, b] = Array.from(c.querySelectorAll('.cp-row input'), (x) => !!x.value); return a === b || !!c.querySelector('.geo-msg').textContent; }, null, { timeout: 30000 }).catch(() => {}); };
// (until the history has n lines)
const rows = (p, n) => p.waitForFunction((n) => Array.from(document.querySelectorAll('#history > .h-item')).filter((x) => x.offsetHeight).length >= n, n, { timeout: 30000 }).catch(() => {}).then(() => sleep(300));
const hist = (p) => p.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item')).filter((x) => x.offsetHeight).map((x) => x.innerText.replace(/\s+/g, ' ').trim()));
const last = async (p) => { const h = await hist(p); return (h[h.length - 1] || '').replace(/[\u2009\u202f]|(?<=\.\d+) (?=\d)/g, ''); };
const high = (p) => p.evaluate(() => document.getElementById('history').clientHeight);

// the height a finger has on a button: up and down from its middle while the point is the button's
const touch = (p, sel) => p.evaluate((sel) => Array.from(document.querySelectorAll(sel)).filter((x) => x.offsetParent).map((x) => {
  const r = x.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, own = (y) => { const e = document.elementFromPoint(cx, y); return !!e && (e === x || x.contains(e)); };
  let a = cy, b = cy; while (a > 0 && own(a - 0.5)) a -= 0.5; while (b < innerHeight && own(b + 0.5)) b += 0.5;
  return Math.round(b - a);
}), sel);

(async () => {
  const b = await chromium.launch();
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'ja' }), p = H.page;
    const t = await touch(p, '.mode-btn'), tb = await touch(p, '#toolbar button, .ptab, #grid button');
    C.check('U101', 'at first Functions; 48 px', await now(p) === 'func' && t.length === 1 && Math.min(...t) >= 48 && Math.min(...tb) >= 48, { now: await now(p), t, tb: Math.min(...tb) });
    await mode(p, 'easy'); await sleep(700); await p.reload(); await sleep(2500);
    const s1 = await now(p);
    await mode(p, 'func'); await sleep(700); await p.reload(); await sleep(2500);
    C.check('U101b', 'kept after a start, and Functions again', s1 === 'easykm-easy' && await now(p) === 'func', { s1, s2: await now(p) });
    await H.ctx.close();
    const H2 = await open(b, BASE, C, { w: 360, h: 740, lang: 'ja', store: { keymode: 'x<y', settings: { angle: 'deg' }, touched: { angle: true } } });
    C.check('U101c', 'a device in use, and a choice that is none: Functions', await now(H2.page) === 'func', await now(H2.page));
    await H2.ctx.close();
    const H3 = await open(b, BASE, C, { w: 360, h: 740, lang: 'ja', store: { settings: { angle: 'deg' }, touched: { angle: true }, draft: { expr: '1+2' } } });
    C.check('U101d', 'what 2.2.0 kept, with no choice in it: Functions, all three can be chosen', await now(H3.page) === 'func' && (await mode(H3.page, 'conv'), await now(H3.page)) !== 'func', await now(H3.page));
    await H3.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'ja' }), p = H.page;
    await mode(p, 'easy');
    const s = await p.evaluate(() => ({ keys: Array.from(document.querySelectorAll('#grid button')).map((x) => x.textContent.trim()).join(' '), cols: getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length, hidden: ['#toolbar', '#pages', '.chip-unit'].filter((i) => (document.querySelector(i) || {}).offsetParent), w: Math.min(...Array.from(document.querySelectorAll('#grid button')).map((x) => Math.min(x.offsetWidth, x.offsetHeight))) }));
    C.check('U102', 'the keys of the picture', s.keys === 'AC ( ) % ÷ 7 8 9 × 4 5 6 − 1 2 3 + 0 . ⌫ =' && s.cols === 4 && !s.hidden.length && s.w >= 52, s);
    await keys(p, '1 9 8 0 − 1 0 % ='); await answered(p);
    await keys(p, '1 2 . 5 5 ⌫ × 4 ='); await answered(p);
    const h = await hist(p), e = await p.evaluate(() => document.querySelector('.entry').innerText.replace(/\s+/g, ' '));
    C.check('U102b', 'worked out', /1,?782/.test(h.join('|')) && /= ?50\b/.test(e), { h, e });
    await keys(p, 'AC ( ) 2 + 3'.replace('( )', '()')); const f1 = await field(p);
    await keys(p, '()'); const f2 = await field(p); await keys(p, '() 4'); const f3 = await field(p); await keys(p, '() × 2 ='); await answered(p);
    const e2 = await p.evaluate(() => document.querySelector('.entry').innerText.replace(/\s+/g, ' '));
    C.check('U103', '( )', f1 === '(2+3' && f2 === '(2+3)' && f3 === '(2+3)×(4' && /= ?40\b/.test(e2), { f1, f2, f3, e2 });
    await H.ctx.close();
    const D = await open(b, BASE, C, { w: 360, h: 740, lang: 'de', numfmt: 'comma' }), q = D.page;
    await mode(q, 'easy'); const dk = await q.evaluate(() => document.querySelectorAll('#grid button')[17].textContent); await key(q, '1'); await key(q, dk); await keys(q, '5 × 2 =');
    await answered(q); const de = await field(q) + ' ' + await q.evaluate(() => document.querySelector('.entry').innerText);
    C.check('U102c', 'German: the key "," and 1,5 × 2 = 3', dk === ',' && /1,5/.test(de) && /=\s?3\b/.test(de), { dk, de });
    await D.ctx.close();
  }
  for (const [w, h, least] of [[360, 740, 205], [411, 891, 356], [320, 640, 96]]) {
    const H = await open(b, BASE, C, { w, h, lang: 'ja' }), p = H.page;
    await H.calc('1980−10%'); await H.calc('30×12');
    const a = await high(p), t = Math.min(...await touch(p, '#grid button, .mode-btn, #toolbar button, .ptab')); await mode(p, 'easy'); const s = await high(p);
    C.check('U104', w + ' × ' + h + ': the history in Functions ' + a + ', in Simple ' + s, a >= least && s > a && t >= 48, { a, s, t });
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'ja' }), p = H.page;
    await H.calc('30×12');
    await mode(p, 'conv'); await ready(p); await settled(p, 900);
    const s0 = await conv(p); await keys(p, '1 0 0'); await settled(p, 900); const s1 = await conv(p);
    C.check('U105', 'km to mi: 100 takes the place of 1', s0.seen && s0.entry === 0 && s1.a === '100' && /^62\.137119/.test(s1.b) && s1.ua === 'kilometer' === (s1.ua === 'kilometer') && (await hist(p)).some((x) => /360/.test(x)), { s0, s1 });
    const kind = async (k) => { await p.evaluate((k) => document.querySelector('#convpane [data-kind="' + k + '"]').click(), k); await settled(p, 900); };
    await settled(p, 0); await key(p, '='); await rows(p, 1); const h1 = await last(p);
    C.check('U106', '= keeps it', /100 km/.test(h1) && /62\.137119/.test(h1), h1);
    await keys(p, '× 2'); await settled(p, 900); const s2 = await conv(p); await keys(p, '5'); await sleep(900);
    C.check('U105b', 'an operator goes on from the value', s2.a === '100×2' && /^124\.27/.test(s2.b), s2);
    await kind('Temperature'); await keys(p, '− 4 0'); await settled(p, 900); const t1 = await conv(p);
    C.check('U105c', '−40 °C = −40 °F', t1.a === '−40' && /^[−-]40$/.test(t1.b), t1);
    await kind('Area'); await keys(p, '3 3'); await settled(p, 900); const t2 = await conv(p);
    C.check('U105d', '33 m² in 坪', /^9\.98/.test(t2.b), t2);
    await kind('Currency'); await keys(p, '1 0 0 0'); await settled(p, 1200); const t3 = await conv(p), rates = await p.evaluate(() => document.querySelector('#convpane .conv-rates').innerText);
    C.check('U105e', 'money, and the day of the rates', /^[\d.,]+$/.test(t3.b) && (!t3.msg || /^⚠ [^⚠]*レート/.test(t3.msg)) && /\d{4}/.test(rates), { t3, rates });
    await kind('Length'); await p.click('#convpane .cp-row:nth-child(2) input'); await sleep(200); await keys(p, '1 0'); await settled(p, 900); const t4 = await conv(p);
    C.check('U106b', 'typed in the second box: 10 mi = 16.09344 km', t4.b === '10' && t4.a === '16.09344', t4);
    await p.click('#convpane .conv-swap'); await settled(p, 900); const t5 = await conv(p);
    C.check('U106c', '⇅', t5.a === '10' && t5.b === '16.09344' && t5.ua === t4.ub, t5);
    await keys(p, '1 ÷ 0'); await settled(p, 900); const t6 = await conv(p), n = (await hist(p)).length; await key(p, '='); await sleep(1200);
    C.check('U106d', '1 ÷ 0: said, nothing kept', !!t6.msg && t6.b === '' && (await hist(p)).length === n, t6);
    await key(p, 'AC'); await sleep(600); await key(p, '='); await settled(p, 900); const t7 = await conv(p); await key(p, '7'); await sleep(1200);
    C.check('U106e', 'empty, =, then 7: nothing kept by itself', t7.a === '' && t7.b === '' && (await hist(p)).length === n, t7);
    // = right after a digit, and the whole value of the line
    await key(p, '='); await rows(p, n + 1); const h2 = await last(p), no = (/#?(\d+)/.exec(h2) || [])[1]; await mode(p, 'func');
    const r = await p.evaluate(() => { const h = JSON.parse(localStorage.getItem('qalc.history').replace(/^[^[]*/, '')); return h[h.length - 1]; });
    C.check('U106f', '= at once after the digit; the line has the whole value', /7 mi/.test(h2) && /11\.265408/.test(h2) && /11\.265408/.test(String(r.input || r.result)), { h2, no, r });
    await H.ctx.close();
  }
  {
    const D = await open(b, BASE, C, { w: 360, h: 740, lang: 'de', numfmt: 'comma' }), p = D.page;
    await mode(p, 'conv'); await ready(p); await settled(p, 700);
    await p.evaluate(() => { const s = document.querySelectorAll('#convpane .cp-row select'); s[1].value = Array.from(s[1].options).find((o) => /^m /.test(o.text)).value; s[1].dispatchEvent(new Event('change')); });
    await keys(p, '1 , 5'); await settled(p, 900); const s1 = await conv(p);
    const v = '1,' + '1234567890'.repeat(6); await key(p, 'AC'); for (const c of v) await key(p, c); await sleep(1500);
    const s2 = await conv(p); await key(p, '='); await rows(p, 1); await sleep(900);
    const r = await p.evaluate(() => { const h = JSON.parse(localStorage.getItem('qalc.history').replace(/^[^[]*/, '')); return h[h.length - 1]; });
    C.check('U107', '1,5 km = 1 500 m; 60 decimals as typed', /^1[.\s\u202f]?500$/.test(s1.b) && s2.a === v && String(r.expr).indexOf('1.' + '1234567890'.repeat(6)) === 0, { s1, a: s2.a.length, r });
    C.check('U107b', 'its value has every digit', String(r.input || r.result).replace(/[^\d]/g, '').indexOf('1123456789012345678901234567890123456789012345678901234567890'.slice(0, 40)) === 0, r.input || r.result);
    await D.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en' }), p = H.page;
    await H.calc('6×7'); await mode(p, 'conv'); await ready(p); await sleep(800);
    await p.locator('#history .h-item .h-res').last().click(); await sleep(1000);
    const s = await conv(p);
    C.check('U108', 'an answer tapped goes into the box', s.a === '42' && /^26\.0975/.test(s.b), s);
    await p.locator('#history .h-item .h-expr').last().click(); await sleep(900);
    const e1 = await now(p), f1 = await field(p); await p.evaluate(() => window.qalcBack()); await sleep(500); const e2 = await now(p);
    C.check('U108b', 'a line edited: the field and its keys; then Convert again', e1 === 'func' && f1 === '6×7' && e2 === 'convkm-conv', { e1, f1, e2 });
    await p.evaluate(async () => { document.getElementById('btn-menu').click(); await new Promise((r) => setTimeout(r, 400)); document.querySelector('#drawer [data-menu="lists"]').click(); }); await p.waitForSelector('.panel.open .item', { timeout: 20000 });
    await p.evaluate(() => window.qalcBack()); await sleep(500);
    C.check('U108c', 'a list opened and closed: still Convert', await now(p) === 'convkm-conv', await now(p));
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: { settings: { prog_keys: true } } }), p = H.page;
    await mode(p, 'func'); await p.evaluate(() => document.getElementById('tab-calc').click()); await sleep(200);
    await p.evaluate(() => document.querySelector('#grid button').click()); await sleep(500);
    const open1 = await p.evaluate(() => document.body.classList.contains('cform-open')), band = await p.evaluate(() => (document.getElementById('mode-btn').disabled ? 0 : 1));
    await p.evaluate(() => window.qalcBack()); await sleep(300);
    await p.setViewportSize({ width: 320, height: 640 }); await p.evaluate(() => document.getElementById('tab-prog').click()); await sleep(400);
    const bits = await p.evaluate(() => [0, Math.round(document.getElementById('grid').getBoundingClientRect().bottom)]);
    C.check('U109b', 'the page of Bits at 320 × 640: every key on the screen', bits[0] === 0 && bits[1] <= 640, bits);
    await p.evaluate(() => document.getElementById('tab-num').click()); await p.setViewportSize({ width: 360, height: 740 }); await sleep(300);
    await mode(p, 'easy');
    C.check('U109', 'a form: the choice is off; after it Simple can be chosen', open1 && band === 0 && await now(p) === 'easykm-easy', { open1, band, n: await now(p) });
    await H.ctx.close();
  }
  for (const lang of LANGS) for (const [w, h, x] of [[320, 640, 1], [360, 740, 2]]) {
    const H = await open(b, BASE, C, { w, h, lang, store: { 'dev.fontscale': x } }), p = H.page, bad = [];
    for (const m of ['func', 'easy', 'conv']) {
      await mode(p, m); if (m === 'conv') { await ready(p); await sleep(400); }
      const r = await p.evaluate(() => { const cut = Array.from(document.querySelectorAll('.mode-name, #grid button')).filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent), wide = Array.from(document.querySelectorAll('.bar, .bar *, .convpane .cp-rows, .convpane .cp-rows *, #grid *')).filter((e) => { const q = e.getBoundingClientRect(); return q.width && (q.right > innerWidth + 1 || q.left < -1); }).length, k = document.getElementById('grid').getBoundingClientRect(); return { cut, wide, low: k.bottom > innerHeight + 1, hist: document.getElementById('history').clientHeight }; });
      if (r.cut.length || r.wide || r.low || r.hist < 44) bad.push([m, r]);
    }
    C.check('U110', lang + ' ' + w + ' × ' + h + ' text ' + x * 100 + ' %', !bad.length, bad);
    await H.ctx.close();
  }
  for (const [w, h] of [[740, 360], [891, 411], [700, 1000], [1000, 800]]) {
    const H = await open(b, BASE, C, { w, h, lang: 'ja' }), p = H.page, r = {};
    await H.calc('30×12');
    for (const m of ['func', 'easy', 'conv']) {
      await mode(p, m); if (m === 'conv') { await ready(p); await sleep(400); }
      r[m] = await p.evaluate(() => { const q = Array.from(document.querySelectorAll('#grid button, .mode-btn')).map((e) => e.getBoundingClientRect()); return { low: Math.max(...q.map((e) => e.bottom)) <= innerHeight + 1, right: Math.max(...q.map((e) => e.right)) <= innerWidth + 1, hist: document.getElementById('history').clientHeight }; });
      r[m].t = Math.min(...await touch(p, '#grid button, .mode-btn'));
    }
    C.check('U111', w + ' × ' + h, Object.values(r).every((x) => x.low && x.right && x.t >= 48 && x.hist >= 48), r);
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: { settings: { rpn: true } } }), p = H.page;
    await mode(p, 'easy'); const k1 = await p.evaluate(() => document.querySelector('#grid button:last-child').textContent);
    await mode(p, 'conv'); await ready(p); await settled(p, 600); const k2 = await p.evaluate(() => document.querySelector('#grid button:last-child').textContent);
    await keys(p, '2 × 3 ='); await rows(p, 1); const l = await last(p);
    C.check('U112', 'RPN', k1 === 'ENTER' && k2 === '=' && /3\.728/.test(l), { k1, k2, l });
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en' }), p = H.page;
    await mode(p, 'conv'); await ready(p); await settled(p, 1200);
    // (the answer of 5 held back until after 8 and = : 8 is kept, not 5)
    await p.evaluate(() => { const s = document.querySelectorAll('#convpane .cp-row input')[0], k = (t) => Array.from(document.querySelectorAll('#grid button')).find((x) => x.textContent.trim() === t).click(); k('5'); return new Promise((r) => setTimeout(() => { k('AC'); k('8'); k('='); r(s.value); }, 170)); });
    await sleep(2500); await rows(p, 1); const h = await hist(p);
    C.check('U113', '= while the answer before is on its way', h.length === 1 && /8 km/.test(h[0]) && /4\.970/.test(h[0]), h);
    await H.ctx.close();
  }
  {
    const H = await open(b, BASE, C, { w: 360, h: 740, lang: 'en', store: { keymode: 'conv' } }), p = H.page;
    await ready(p); await sleep(900);
    const s0 = await conv(p); C.check('U115', 'opened in Convert: the units are there and a value is worked out', s0.seen && /^0\.62137/.test(s0.b), s0);
    await p.evaluate(() => { const s = document.querySelectorAll('#convpane .cp-row select'); s[1].value = Array.from(s[1].options).find((o) => /^m /.test(o.text)).value; s[1].dispatchEvent(new Event('change')); });
    const put = async (v) => { await key(p, 'AC'); await p.evaluate((v) => { const x = document.querySelector('#convpane .cp-row input'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(1100); return conv(p); };
    const got = {};
    for (const v of ['1e90', '1e-90', '9007199254740993', '0.1+0.1+0.1', '1.2.3', '2 apples']) { const r = await put(v); got[v] = (r.b || 'msg:') .concat(r.b && r.msg ? ' said' : r.msg).replace(/[\s,\u202f\u2009]/g, ''); }
    // (1.2.3: until 2.2.1 it was 1230 with the note of what was left out; since RW-10 of 2.2.1 it is refused, and said, before the engine is asked)
    C.check('U114', 'very large and small, more than 2^53, sums of tenths; what is not a number is said', /^(1E\+?93|1×10|10{93}$)/.test(got['1e90']) && /^(1E[−-]87|1×10|0\.0+1$)/.test(got['1e-90']) && got['9007199254740993'] === '9007199254740993000' && got['0.1+0.1+0.1'] === '300' && /^msg:.*1\.2\.3/.test(got['1.2.3']) && /^msg:./.test(got['2 apples']), got);
    await put('9007199254740993'); await key(p, '='); await sleep(1800); await mode(p, 'func');
    const r = await H.calc('#1*2');
    C.check('U114b', '#1 of it in the next calculation has every digit', /18014398509481986/.test(String(r.result).replace(/[\s,\u202f\u2009]/g, '')), r);
    await H.ctx.close();
  }
  C.check('U199', 'no error of the page', C.errors.length === 0, C.errors);
  await b.close();
  C.done();
})();
