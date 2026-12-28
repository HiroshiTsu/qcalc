// QCalc 2.3.2 (feature/first-232): the first minute of somebody who has just installed QCalc: twelve errands, done with taps on what is in
// sight, counted, in ten languages at 360 × 740.
//   FT01 the first screen: the examples, the errands and the choice of the screen, all above the keys, nothing cut
//   FT02 the twelve errands: each comes to its answer, in at most the taps written here
//   FT03 after an answer: "🧰 Tools" beside "Details" for the first ten calculations, not after them
//   FT04 √2 and x²: the button to go out of the box says so ("Leave box ▶"); in an empty box it is "Next box ▶"
//   FT05 25π ≈ 78.539…: the decimal of a kept answer in sight, for everybody
//   FT06 who uses QCalc already: the first screen, the steps and the button as before (also with an empty history)
//   FT-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-first232.js [address]   (LANGS=en,ja: these only; TAPS=1: the table of the taps)
const { chromium, sleep, counter, open } = require('./lib-review210.js'), { audit } = require('./lib-ui-audit.js');
const BASE = process.argv.slice(2).find((x) => /^http/.test(x)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter();
const LOC = { en: 'en-US', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', ko: 'ko-KR', 'zh-TW': 'zh-TW', id: 'id-ID' };
const LANGS = (process.env.LANGS || Object.keys(LOC).join()).split(','), COMMA = ['es', 'pt-BR', 'de', 'fr', 'it', 'id'];
async function first(b, lang, store) {
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, locale: LOC[lang] });
  if (store) await ctx.addInitScript((s) => { if (sessionStorage.getItem('f')) return; sessionStorage.setItem('f', '1'); for (const k in s) localStorage.setItem('qalc.' + k, JSON.stringify(s[k])); }, store);
  const p = await ctx.newPage(); p.on('pageerror', (e) => C.errors.push(lang + ' ' + e.message));
  await p.goto(BASE + '?newuser=1'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(600);
  const N = { ctx, p, taps: 0 };
  N.has = (sel) => p.evaluate((sel) => Array.from(document.querySelectorAll(sel)).some((e) => e.getClientRects().length > 0), sel);
  // a tap as a finger does it: on something in sight and not covered (scrolled to first, when it is further down)
  N.tap = async (sel, text) => {
    const at = await p.evaluate(async ([sel, text]) => {
      const L = Array.from(document.querySelectorAll(sel)).filter((e) => e.getClientRects().length && (text === undefined || e.textContent.trim() === text)), top = Array.from(document.querySelectorAll('.panel.open')).pop(), e = (top && L.find((x) => top.contains(x))) || L[0];
      if (!e) return null;
      const seen = () => { const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, h = x > 0 && y > 0 && x < innerWidth && y < innerHeight && document.elementFromPoint(x, y); return h && (e.contains(h) || h.contains(e)) ? { x, y } : null; };
      let s = seen(); if (!s) { e.scrollIntoView({ block: 'center', inline: 'center' }); await new Promise((r) => setTimeout(r, 300)); s = seen(); } return s;
    }, [sel, text]);
    if (!at) throw new Error('not in sight: ' + sel + ' ' + (text || ''));
    N.taps++; await p.touchscreen.tap(at.x, at.y); await sleep(130);
  };
  N.keys = async (s) => { for (const c of s.split(' ')) await N.tap('.key', c); };
  N.type = async (sel, v) => { await N.tap(sel); await p.keyboard.press('Control+A'); await p.keyboard.type(v); await sleep(250); };
  N.tools = async () => { if (await N.has('.first-tasks [data-task=tools]')) await N.tap('.first-tasks [data-task=tools]'); else { await N.tap('#btn-menu'); await sleep(450); await N.tap('#drawer [data-menu=tools]'); } await sleep(700); };
  N.tool = async (id) => { if (await N.has('.first-tasks [data-task=' + id + ']')) await N.tap('.first-tasks [data-task=' + id + ']'); else { await N.tools(); await N.tap('.tool-row[data-tool=' + id + ']'); } await sleep(800); };
  N.box = (k) => '.panel.open [data-k="' + k + '"] input';
  N.wait = async (re, sel) => { let t = ''; for (let i = 0; i < 50; i++) { t = await p.evaluate((sel) => { if (sel) return Array.from(document.querySelectorAll(sel)).filter((e) => e.getClientRects().length).map((e) => e.value !== undefined && e.value !== '' ? e.value : e.innerText).join(' '); return document.getElementById('preview').textContent; }, sel || ''); t = t.replace(/[\u202f\u2009\u00a0]/g, ''); if (re.test(t)) return true; await sleep(150); } N.last = t.slice(0, 200); return false; };
  return N;
}
// [name, the most taps, what is done; true: the answer is there]
const ERRANDS = [
  ['discount', 9, async (n) => { await n.keys('1 9 8 0 − 1 0 % ='); return n.wait(/1782/); }],
  ['convert', 2, async (n) => { await n.tap('.first-mode[data-mode=conv]'); await n.p.waitForFunction(() => document.querySelectorAll('#convpane .cp-row option').length > 2, null, { timeout: 40000 }); await n.keys('5'); return n.wait(/3[.,]1068/, '#convpane input, #convpane .cp-row'); }],
  ['currency', 5, async (n) => { await n.tap('.first-mode[data-mode=conv]'); await n.p.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 2, null, { timeout: 40000 }); await n.tap('#convpane .geo-chip[data-kind=Currency]'); await sleep(900); await n.keys('1 0 0'); return n.wait(/[1-9]\d*[.,]?\d* ?.*/, '#convpane .cp-row:nth-child(2) input, #convpane .cp-row:nth-child(2)'); }],
  ['split', 3, async (n) => { await n.tool('split'); await n.type(n.box('total'), '120'); await n.type(n.box('n'), '7'); return n.wait(/17[.,]1[45]|\b1[78]\b|\b20\b/, '.panel.open .panel-body'); }],
  ['sine', 5, async (n) => { await n.tap('#tab-fn'); await n.keys('sin 3 0 ='); return n.wait(/0[.,]5/); }],
['equation', 10, async (n) => { if (await n.has('.first-tasks [data-task=solve]')) await n.tap('.first-tasks [data-task=solve]'); else { await n.tap('#tab-fn'); await n.keys('solve'); } await sleep(800); if (await n.has('#tab-fn.on')) await n.tap('#tab-num'); await n.keys('x xʸ 2 − 5 x + 6'); await n.tap('.btn.primary'); return n.wait(/2.*3|3.*2/); }],
  ['graph', 1, async (n) => { await n.tap('.ex-chips .ex-open:not([data-task])'); await sleep(1500); return n.has('.panel.open canvas'); }],
  ['days', 3, async (n) => { await n.tool('date'); await n.tap('.panel.open [data-k=mode] button[data-v=between]'); await sleep(300); await n.type(n.box('d2'), '2030-01-01'); return n.wait(/1[.,]?\d{3}/, '.panel.open .panel-body'); }],
  ['loan', 4, async (n) => { await n.tool('loan'); await n.type(n.box('amount'), '200000'); await n.type(n.box('rate'), '3'); await n.type(n.box('years'), '20'); return n.wait(/1[.,]?109/, '.panel.open .panel-body'); }],
  ['mean', 6, async (n) => { await n.tool('stats'); await n.tap('.panel.open .sec-btn:nth-of-type(3)'); await sleep(300); for (let i = 0; i < 3; i++) await n.type('.panel.open input[data-cell="' + i + ',0"]', ['62', '75', '82'][i]); return n.wait(/73/, '.panel.open .panel-body'); }],
  ['circle', 6, async (n) => { await n.keys('π × 5 xʸ 2 ='); return n.wait(/78[.,]539/); }],
  ['go on', 8, async (n) => { await n.keys('1 2 × 3 ='); await sleep(900); await n.keys('+ 5 ='); return n.wait(/41/); }]
];
module.exports = { first, ERRANDS, LOC };
if (require.main === module) (async () => {
  const b = await chromium.launch(), one = [], two = [], three = [], four = [], five = [], taps = {}, SHOTS = process.env.SHOTS;
  for (const lang of LANGS) {
    {
      const n = await first(b, lang), m = await n.p.evaluate(() => { const h = document.getElementById('history'), H = h.getBoundingClientRect(); return { over: h.scrollHeight - h.clientHeight, side: h.scrollWidth - h.clientWidth, tasks: document.querySelectorAll('.first-tasks button').length, low: ['.first-modes', '.first-tasks'].filter((s) => { const e = document.querySelector(s); return !e || e.getBoundingClientRect().bottom > H.bottom; }) }; }), f = await n.p.evaluate('(' + audit.toString() + ')({"tap":true,"hist":true})');
      const faults = [].concat(f.cut, f.split, f.over, f.wide, f.tap || []).filter((x) => /empty|first|ex-chip/.test(x.at)).map((x) => x.at.slice(-60) + ' ' + x.text);
      if (m.over > 0 || m.side > 0 || m.tasks !== 5 || m.low.length || faults.length) one.push([lang, m, faults]);
      if (SHOTS) await n.p.screenshot({ path: SHOTS + '/first-' + lang + '.png' });
      const was = await n.p.evaluate(() => document.getElementById('nextbox').hidden);
      await n.keys('√'); await sleep(300); const label = () => n.p.evaluate(() => { const e = document.getElementById('nextbox'), r = e.getBoundingClientRect(); return e.hidden ? '' : e.textContent + (r.left < 0 || r.right > innerWidth ? ' (outside)' : ''); });
      const box = await label(); await n.keys('2'); await sleep(300); const out = await label(); await n.tap('#nextbox'); await n.keys('+ 1'); const e = await n.p.evaluate(() => document.getElementById('expr').value);
      if (!was || !box || !out || box === out || /outside/.test(out) || e !== '√(2)+1' || (lang === 'en' && (box !== 'Next box ▶' || out !== 'Leave box ▶'))) four.push([lang, box, out, e]);
      await n.ctx.close();
    }
    for (const [name, most, go] of ERRANDS) {
      const n = await first(b, lang); let ok = false, why = '';
      try { ok = await go(n); if (!ok) why = 'last: ' + n.last; } catch (e) { why = String(e.message).slice(0, 120); }
      (taps[name] = taps[name] || {})[lang] = ok ? n.taps : 'no';
      if (!ok || n.taps > most) two.push([lang, name, n.taps, most, why]);
      if (name === 'circle') { const c = await n.p.evaluate(() => { const v = document.getElementById('preview'), l = v.querySelectorAll('.r-line')[1], R = v.getBoundingClientRect(), r = l && l.getBoundingClientRect(); return l ? [Math.round(r.bottom - R.bottom), Math.round(l.scrollWidth - l.clientWidth), v.className] : null; }); if (!c || c[0] > 1 || c[1] > 1 || /kept-more/.test(c[2])) five.push([lang, c]); }
      if (name === 'go on') { const s = await n.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps button'), (e) => e.dataset.step)); if (s[1] !== 'tools') three.push([lang, s]); else await n.tap('#history .h-steps [data-step=tools]'); await sleep(700); if (!await n.has('.panel.open .tool-row[data-tool=split]')) three.push([lang, 'Tools not opened']); }
      if (SHOTS) await n.p.screenshot({ path: SHOTS + '/' + name.replace(' ', '') + '-' + lang + '.png' });
      await n.ctx.close();
    }
  }
  if (process.env.TAPS) for (const k in taps) console.log(k + '\t' + LANGS.map((l) => taps[k][l]).join('\t'));
  C.check('FT01', 'the first screen at 360 × 740: all in sight, five errands', !one.length, one);
  C.check('FT02', 'the twelve errands', !two.length, two);
  C.check('FT04', 'the button out of a box', !four.length, four);
  C.check('FT05', '25π with its decimal', !five.length, five);
  // the eleventh calculation: the help of the beginning is over
  { const n = await first(b, 'en'), at = []; for (let i = 1; i <= 11; i++) { await n.keys(String(i % 9 + 1) + ' + 1 ='); await n.wait(new RegExp('= ?' + (i % 9 + 2) + '$')); await sleep(900); at.push(await n.has('#history .h-steps [data-step=tools]')); }
    if (at.join() !== Array(10).fill(true).concat(false).join()) three.push(at); await n.keys('√ 2'); await sleep(300); const t = await n.p.evaluate(() => document.getElementById('nextbox').textContent); if (t !== 'Next box ▶') three.push(t); await n.ctx.close(); }
  C.check('FT03', 'Tools after an answer, for ten calculations', !three.length, three);
  // who has QCalc already: settings saved, with a history and without
  const six = [];
  for (const history of [[{ expr: '1/3', result: '1/3 ≈ 0.333333333333333', n: 1, approx: true, base: 10, angle: 'rad', msgs: [] }], []]) {
    const n = await first(b, 'en', { settings: { natural: true, auto_rates: false }, history, news: '9.99' });
    const s = await n.p.evaluate(() => [document.querySelectorAll('.first-tasks, .first-modes, .empty.first').length, document.querySelectorAll('.ex-more').length, /true$/.test(localStorage.getItem('qalc.first232'))]);
    await n.keys('√ 2'); await sleep(300); s.push(await n.p.evaluate(() => document.getElementById('nextbox').textContent)); await n.keys('='); await sleep(1800); s.push(await n.p.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps button'), (e) => e.dataset.step).join()));
    if (JSON.stringify(s) !== JSON.stringify([0, history.length ? 0 : 1, false, 'Next box ▶', 'details'])) six.push(s); await n.ctx.close();
  }
  C.check('FT06', 'who uses QCalc already sees none of it', !six.length, six);
  C.check('FT--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
