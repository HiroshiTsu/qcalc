// The screens of the video of 2.3.0: the app of release/2.3.0 itself on the test server (the real engine), its own keys touched one by one,
// a picture after each touch. compose.py lays them out in time. What stands on the screen is kept in <out>/<listing>/answers.json.
// Usage: QCALC=<tree of 730dbd4f> node record.cjs <url of the test server> <out dir> <listing,…> [scene,…]
const fs = require('node:fs'), path = require('node:path'), lib = require(path.join(process.env.QCALC, 'tests/ui/lib-review210.js')), { V } = require('./texts.cjs'), { sleep } = lib;
const [BASE, OUT, LIST, ONLY] = process.argv.slice(2), C = lib.counter('VI'), W = 393, HH = 700, DPR = 2.6;
const P0 = async (R) => { await R.page.evaluate(() => { let e = document.querySelector('#history'); while (e && e.scrollHeight <= e.clientHeight + 2) e = e.parentElement; if (e) e.scrollTop = 0; }); await sleep(500); }; // (the first lines of the history in view)
const SCENES = {
  open: async (R, v) => { await R.f(6); await R.type('1200+' + v.vat); await R.key('='); await R.wait(); await R.f(30); await R.said(); },
  work: async (R) => { const P = R.page;
    await P.evaluate(() => document.querySelector('#drawer button[data-menu="plot"]').click()); await sleep(1500);
    await P.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), g = Array.from(Q.querySelectorAll('.graph-cards')).filter((x) => x.offsetParent)[0]; g.querySelectorAll('.samples')[0].children[1].click(); }); await sleep(5000);
    await P.evaluate(() => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(Q.querySelectorAll('.panel-body')).pop(), g = Q.querySelector('.sliders'), n = Q.querySelector('.lesson-info') || g; b.scrollTop += Math.min(g.getBoundingClientRect().top - 452, n.getBoundingClientRect().bottom - innerHeight + 12); }); await sleep(900);
    const thumb = () => P.evaluate(() => { const r = document.querySelector('.panel.open .sliders input[type=range]'), q = r.getBoundingClientRect(); return [q.left + 9 + (q.width - 18) * (r.value - r.min) / (r.max - r.min), q.top + q.height / 2]; });
    const note = () => P.evaluate(() => { const n = Array.from(document.querySelectorAll('.panel.open .lesson-info')).filter((x) => x.offsetParent).pop(); return n ? n.textContent.trim() : ''; });
    await R.f(40); R.says.push(await note()); await R.crop('.panel.open .lesson-info', 'note1');
    const c0 = await P.evaluate(() => +document.querySelector('.panel.open .sliders input[type=range]').value); // (the price of the example: 5, in Japanese 500 yen; it goes up to 1.6 times)
    for (let i = 1; i <= 15; i++) { const x = (c0 * (1 + .04 * i)).toFixed(c0 < 100 ? 1 : 0);
      await P.evaluate((x) => { const r = document.querySelector('.panel.open .sliders input[type=range]'); r.value = x; r.dispatchEvent(new Event('input', { bubbles: true })); }, x); await sleep(260); await R.f(3, await thumb(), true); }
    await P.evaluate(() => { const r = document.querySelector('.panel.open .sliders input[type=range]'); r.dispatchEvent(new Event('change', { bubbles: true })); }); await sleep(2500); await R.f(40); R.says.push(await note()); await R.crop('.panel.open .lesson-info', 'note2'); },
  school: async (R) => { for (const e of ['√8 + √18', '1/3 + 1/4']) await R.H.calc(e); await R.key('AC', true); await sleep(900); await R.f(8); await R.tab(1); await R.key('sin', false, 60); await R.tab(0, 60); await R.key('3', false, 60); await R.key('0'); await R.key('='); await R.wait(); await R.f(30); await R.said(); },
  steps: async (R) => { await R.H.calc('x^2 - 5x + 6 = 0'); await sleep(1500); await R.said();
    await R.page.evaluate(() => { const b = document.querySelector('[data-step="steps"], [data-id="steps"]') || Array.from(document.querySelectorAll('.next-steps button, #history button')).filter((x) => x.offsetParent && x.classList.length && !x.closest('.h-item')).shift(); if (b) b.click(); }); await sleep(4500);
    if (!await R.page.evaluate(() => !!document.querySelector('#sheet.open .st-list'))) throw new Error('no steps');
    const lines = () => R.page.evaluate(() => document.querySelectorAll('#sheet.open .st-list li').length); let had = await lines(); await R.f(16); const n = async () => { const q = await R.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).filter((x) => x.offsetParent && x.classList.contains('st-next')).pop(); if (!b || b.disabled) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); if (!q) return false; await R.page.touchscreen.tap(q[0], q[1]); await sleep(1200); const c = await lines(); if (c === had) return false; had = c; await R.f(16, q); return true; };
    for (let i = 0; i < 6; i++) if (!await n()) break; await R.f(30); await R.crop('#sheet.open .st-list', 'steps1');
    R.says.push(await R.page.evaluate(() => Array.from(document.querySelectorAll('#sheet.open .st-list li')).map((x) => x.innerText.replace(/\s+/g, ' ')).join(' | '))); },
  easy: async (R, v) => { await lib.keyMode(R.page, 'easy'); await sleep(900); await R.f(6); const a = v.easy[0].replace(/ /g, ''), b = v.easy[1].replace(/ /g, '').replace('/', '÷');
    await R.type(a); await R.key('='); await R.wait(); await R.f(14); await R.said(); await R.type(b); await R.key('='); await R.wait(); await R.f(30); await R.said(); },
  history: async (R, v) => { for (const e of ['1500 × 3', '450 × 10', '1200 × 5']) await R.H.calc(e); await R.key('AC', true); await sleep(900); await P0(R); await R.f(12);
    for (const n of [1, 2, 3]) { await R.num(n); if (n < 3) await R.key('+'); } await R.key('='); await R.wait(); await R.f(12); await R.said(); await R.key('AC'); await sleep(600); await R.num(4); await R.type('+' + v.vat); await R.key('='); await R.wait(); await R.f(32); await R.said(); },
  units: async (R, v) => { for (const e of [`100 ${v.cur[0]} to ${v.cur[1]}`, '60 mph to km/h', '77 °F to °C']) await R.H.calc(e); await sleep(400); await R.said(true); await lib.keyMode(R.page, 'conv'); await sleep(1500);
    const c = v.conv || ['27', 'in', 'cm_c'];
    await R.page.evaluate(async (c) => { const w = (m) => new Promise((r) => setTimeout(r, m)), P = document.getElementById('convpane'), s = P.querySelectorAll('.cp-row select'), i = P.querySelectorAll('.cp-row input'); for (const k of [0, 1]) { s[k].value = c[k + 1]; s[k].dispatchEvent(new Event('change', { bubbles: true })); await w(500); } i[0].value = ''; i[0].dispatchEvent(new InputEvent('input', { bubbles: true })); i[0].focus(); await w(900); }, c); await P0(R);
    await R.f(16); await R.type(c[0]); await sleep(1500); await R.f(34);
    R.says.push(await R.page.evaluate(() => Array.from(document.querySelectorAll('#convpane .cp-row')).map((r) => r.querySelector('input').value + ' ' + r.querySelector('select').selectedOptions[0].textContent.replace(/\s+/g, ' ')).join(' = '))); },
  // the lines of the history that are shown large beside the telephone, cut out of the screen
  cards: async (R, v) => { const c = v.conv || ['27', 'in', 'cm_c'], L = ['1200 + ' + v.vat, 'sin(30)', v.easy[0], v.easy[1], c[0] + ' ' + c[1] + ' to ' + c[2].replace('_c', '')];
    for (const e of L) await R.H.calc(e); await R.H.calc('1'); await sleep(700);
    for (let i = 0; i < L.length; i++) await R.line(i, 'card' + (i + 1));
    for (const e of ['1500 × 3', '450 × 10', '1200 × 5', '#7 + #8 + #9']) await R.H.calc(e); },
};
(async () => {
  const b = await lib.chromium.launch(), nc = b.newContext.bind(b); let DAY = '', dpr = DPR;
  b.newContext = async (o) => { const c = await nc(Object.assign({}, o, { deviceScaleFactor: dpr })); if (DAY) await c.clock.setSystemTime(new Date(DAY)); return c; }; // (the day of the rates that come with 2.3.0, as in store/growth-1226: here is no network for newer ones)
  for (const id of LIST.split(',')) {
    const v = V[id], dir = path.join(OUT, id); fs.mkdirSync(dir, { recursive: true });
    const jf = path.join(dir, 'frames.json'), af = path.join(dir, 'answers.json'), all = fs.existsSync(jf) ? JSON.parse(fs.readFileSync(jf)) : {}, ans = fs.existsSync(af) ? JSON.parse(fs.readFileSync(af)) : {};
    for (const k of ONLY ? ONLY.split(',') : Object.keys(SCENES)) {
      DAY = k === 'units' ? '2026-09-28T03:00:00Z' : ''; dpr = k === 'cards' || k === 'steps' || k === 'history' || k === 'work' ? 4 : DPR;
      const H = await lib.open(b, BASE, C, { w: W, h: HH, lang: v.lang, locale: v.locale, tz: v.tz, numfmt: 'auto', store: { settings: { angle: 'deg', numfmt: 'auto', auto_rates: false } } }), P = H.page, list = []; let n = 0, was = '';
      const R = { H, page: P, says: [],
        f: async (d, tap, hold) => { const name = `${k}-${String(n++).padStart(2, '0')}.jpg`; await P.screenshot({ path: path.join(dir, name), type: 'jpeg', quality: 90 }); list.push({ file: name, d, tap: tap || null, hold: !!hold }); },
        at: (t) => P.evaluate((t) => { const K = Array.from(document.querySelectorAll('#grid .key, #toolbar .key')).filter((x) => x.offsetParent), x = K.find((x) => x.textContent.trim() === t) || (t === '()' && K.find((x) => /^\(\s*\)$/.test(x.textContent.trim()))); if (!x) return null; const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, t),
        key: async (t, quiet, ms) => { const q = await R.at(t); if (!q) throw new Error('no key ' + t); await P.touchscreen.tap(q[0], q[1]); await sleep(ms || 330); if (!quiet) await R.f(t === '=' ? 4 : 5, q); },
        type: async (s) => { for (const c of s) await R.key(c); },
        tab: async (i, ms) => { const q = await P.evaluate((i) => { const x = Array.from(document.querySelectorAll('#tabs button, .tabs button, [id^="tab-"]')).filter((x) => x.offsetParent)[i], r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, i); await P.touchscreen.tap(q[0], q[1]); await sleep(ms || 500); await R.f(8, q); },
        num: async (m) => { const q = await P.evaluate((m) => { const x = Array.from(document.querySelectorAll('#history button')).filter((x) => x.offsetParent && x.textContent.trim() === '#' + m)[0]; if (!x) return null; const r = x.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, m); if (!q) throw new Error('no #' + m); await P.touchscreen.tap(q[0], q[1]); await sleep(400); await R.f(7, q); },
        wait: async () => { for (let i = 0; i < 60; i++) { await sleep(150); if (await P.evaluate(() => !document.querySelector('.busy, #busy:not([hidden])'))) break; } await sleep(900); },
        said: async (last) => { R.says.push(await P.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item')).filter((x) => x.offsetHeight).map((x) => x.innerText.replace(/\s+/g, ' ').trim()).concat(document.querySelector('.entry').innerText.replace(/\s+/g, ' ').trim()).slice(-4).join(' ¦ '))); },
        crop: async (sel, name) => { const q = await P.evaluate((sel) => { const e = Array.from(document.querySelectorAll(sel)).filter((x) => x.offsetParent).pop(), g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(); return [r.left - 2, r.top - 1, r.width + 4, r.height + 2]; }, sel); await P.screenshot({ path: path.join(dir, name + '.png'), clip: { x: q[0], y: q[1], width: q[2], height: q[3] } }); },
        line: async (i, name) => { const q = await P.evaluate((i) => { const h = document.querySelectorAll('#history > .h-item')[i], p = []; h.scrollIntoView({ block: 'center' });
          for (const x of h.querySelectorAll('.h-expr, .h-res')) { const w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode, e = t.parentElement, g = document.createRange(); g.selectNodeContents(t); const q = g.getBoundingClientRect(), s = getComputedStyle(e); if (t.data.trim() && q.width > 2 && q.height > 4 && !e.closest('.sr, .sr-only, .katex-mathml, [hidden]') && s.clipPath === 'none' && +s.opacity > 0 && q.height < 60) p.push(q); } for (const l of x.querySelectorAll('.frac-line')) p.push(l.getBoundingClientRect()); }
          const l = Math.min(...p.map((q) => q.left)) - 2, r = Math.max(...p.map((q) => q.right)) + 2, t = Math.min(...p.map((q) => q.top)), b = Math.max(...p.map((q) => q.bottom)); return { q: [l, t, r - l, b - t], s: h.innerText.replace(/\s+/g, ' ').trim() }; }, i); R.says.push(name + ': ' + q.s); await P.screenshot({ path: path.join(dir, name + '.png'), clip: { x: q.q[0], y: q.q[1], width: q.q[2], height: q.q[3] } }); } };
      try { await SCENES[k](R, v); if (k === 'history') { await H.calc('1'); await sleep(500); await R.line(4, 'card6'); } } catch (e) { console.log(id, k, 'ERROR', e.message.split('\n')[0]); await P.screenshot({ path: path.join(dir, 'error-' + k + '.png') }); }
      if (list.length) all[k] = list; ans[k] = R.says; console.log(id, k, list.length, JSON.stringify(R.says).slice(0, 700)); await H.ctx.close();
    }
    fs.writeFileSync(jf, JSON.stringify(all)); fs.writeFileSync(af, JSON.stringify(ans, null, 1) + '\n');
  }
  await b.close(); if (C.errors.length) console.log('PAGE ERRORS', C.errors.slice(0, 3));
})().catch((e) => { console.error(e); process.exit(1); });
