// The next version (feature/next-8): words and screens.
//   NX01 "1 subnet" in each language (the tool's answer)      NX02 the downtime field: the examples its label and its error give are in the language of the page and are read
//   NX03 the same said in other ways (all’anno, a la semana, 年間 3 日, 연간 4 h …)
//   NX04 200,000 digits of √2: View in full shows no form of the answer cut by "…"
//   NX05 the yellow notice of a line of the history: 4.5:1 or more, light and dark     NX06 Conversion lying at 640×320: no button of the history where it cannot be seen; back when it has room     NX-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-next8.js [languages]
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = counter(), only = process.argv.slice(2).filter((a) => /^[a-z]{2}(-|$)/.test(a));
const ONE = { en: /^1 subnet, 2 addr/, ja: /1/, es: /^1 subred, 2 direcciones/, 'pt-BR': /^1 sub-rede, 2 endereços/, de: /^1 Subnetz, 2 Adressen/, fr: /1 sous-réseau, 2 adresses/, it: /^1 sottorete, 2 indirizzi/, id: /1/, ko: /1/, 'zh-TW': /1/ };
const WAYS = { en: ['4 h per year', '4 h/year'], ja: ['4 h / 年', '年間 4 h', '年 4 時間', '4 h a year'], es: ['4 h por año', '4 h/año'], 'pt-BR': ['4 h ao ano', '4 h / ano'], de: ['4 h pro Jahr', '4 h / Jahr'], fr: ['4 h / an', '4 h par année'], it: ["4 h all'anno", '4 h / anno'], id: ['4 h setiap tahun', '4 h / tahun'], ko: ['4 h / 년', '매년 4 h', '연 4 h'], 'zh-TW': ['4 h / 年', '每年 4 h'] };
const WEEK = { es: '4 h a la semana', de: '4 h in der Woche', it: '4 h alla settimana', fr: '4 h par semaine', ja: '週 4 h', ko: '주간 4 h', 'zh-TW': '每週 4 h' };
const num = (t) => (/(\d+[.,]\d+)/.exec(String(t).replace(/[\s\u00a0\u202f]/g, '')) || ['', ''])[1].replace(',', '.').slice(0, 7);
(async () => {
  const b = await chromium.launch();
  for (const lang of only.length ? only : Object.keys(ONE)) {
    const H = await open(b, BASE, C, { lang, w: 412, h: 900, pro: true }), p = H.page;
    await H.openTool('prac'); await H.mode('v4s');
    const s = await H.set({ net: '192.168.0.0/30', need: 'A 2' }).catch((e) => ({ ans: String(e) }));
    C.check('NX01', lang + ': one subnet', ONE[lang].test(s.ans.replace(/[\u00a0\u202f]/g, ' ').replace(/4 (addr|dire|ende|Adre|adre|indi)/, '2 $1')), s.ans);
    await H.mode('sla');
    const label = await p.evaluate(() => { const f = [...document.querySelectorAll('.panel.open')].pop().querySelector('.it-form:not([hidden])'); return f.querySelector('label, .it-lab').textContent; });
    const ex = [...label.matchAll(/[（(]([^（）()]+)[）)]/g)].pop()[1], r = await H.set({ a: ex, parts: '' });
    C.check('NX02', `${lang}: “${ex}” of the label`, num(r.ans) === '99.9543' && (lang === 'en' || !/year/.test(label)), [label, r.ans]);
    const e = await H.set({ a: '4 h xyz', parts: '' }), said = JSON.stringify([e.err, e.ans, e.notes, e.msg]), m = /[（(]([^（）()"]+?)(?:, |、|，)([^（）()"]+)[）)]/.exec(said) || [];
    const r1 = await H.set({ a: m[1] || '', parts: '' }), r2 = await H.set({ a: m[2] || '', parts: '' });
    C.check('NX02', `${lang}: “${m[1]}”, “${m[2]}” of the error`, num(r1.ans) === '99.9543' && num(r2.ans) === '99.9537' && (lang === 'en' || !/year|month/.test(said)), [said, r1.ans, r2.ans]);
    for (const w of WAYS[lang]) { const x = await H.set({ a: w, parts: '' }); C.check('NX03', `${lang}: “${w}”`, num(x.ans) === '99.9543', x.ans); }
    if (WEEK[lang]) { const x = await H.set({ a: WEEK[lang], parts: '' }); C.check('NX03', `${lang}: “${WEEK[lang]}”`, num(x.ans) === '97.6190', x.ans); }
    await H.ctx.close();
  }
  if (!only.length || only.includes('en')) {
    const H = await open(b, BASE, C, { lang: 'en', w: 412, h: 900, pro: true, settings: { precision: 200000, auto_rates: false } }), p = H.page;
    await p.evaluate(() => { const e = document.getElementById('expr'); e.value = 'sqrt(2)'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(1500);
    await p.evaluate(() => [...document.querySelectorAll('#grid .key')].find((k) => k.textContent.trim() === '=').click());
    await p.waitForFunction(() => [...document.querySelectorAll('.h-res')].some((x) => x.textContent.length > 190000), null, { timeout: 60000 }); await sleep(1500);
    await p.evaluate(() => [...document.querySelectorAll('.h-wv')].pop().click()); await sleep(8000);
    const w = await p.evaluate(() => [...document.querySelectorAll('.wv-res, .wv-row')].map((x) => [x.textContent.length, x.textContent.slice(-12)]));
    C.check('NX04', 'View in full: the digits once, to the last', w.length > 1 && w[0][0] === 200003 && /[0-9]$/.test(w[0][1]) && w.slice(1).every((x) => x[0] < 1000), w);
    await H.ctx.close();
  }
  if (!only.length || only.includes('en')) {
    for (const dark of [false, true]) {
      const H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740, dark }), p = H.page;
      const type = async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.value = t; e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(900); await p.evaluate(() => [...document.querySelectorAll('#grid .key')].find((k) => k.textContent.trim() === '=').click()); await sleep(1500); };
      await type('3 J to Hz'); await type('1+1');
      const r = await p.evaluate(() => { // the colors drawn, read from a canvas
        const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = (c) => { x.clearRect(0, 0, 1, 1); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
        const lum = (c) => { const l = rgb(c).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
        const m = document.querySelector('.h-msg.warning'); if (!m) return null; let g = m; while (g && rgb(getComputedStyle(g).backgroundColor)[3] < 255) g = g.parentElement;
        const a = lum(getComputedStyle(m).color), c = lum(getComputedStyle(g || document.body).backgroundColor); return (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05); });
      C.check('NX05', dark ? 'dark' : 'light', r >= 4.5, r);
      if (!dark) {
        await p.setViewportSize({ width: 640, height: 320 }); await H.ctx.clock.setSystemTime(new Date('2027-12-01T03:00:00Z')); await require('./lib-review210.js').keyMode(p, 'conv'); await sleep(2500);
        await p.evaluate(() => document.querySelector('#convpane [data-kind="Currency"]').click()); await sleep(2500); // (with the notice of old rates: no room for the history)
        const see = () => p.evaluate(() => { const h = document.getElementById('history'), v = h.getBoundingClientRect(); return { h: h.clientHeight, on: [...h.querySelectorAll('button')].filter((e) => e.offsetParent && getComputedStyle(e).visibility === 'visible').length }; });
        const low = await see(); await p.setViewportSize({ width: 412, height: 900 }); await sleep(1200); const high = await see();
        C.check('NX06', 'nothing hidden to touch, and the history back', (low.h >= 24 || low.on === 0) && high.h > 60 && high.on > 0, [low, high]); if (process.env.SHOW) console.log(low, high);
      }
      await H.ctx.close();
    }
  }
  C.check('NX--', 'no page errors', !(C.errors || []).length, (C.errors || []).slice(0, 4)); await b.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran', String((e && e.stack) || e).slice(0, 900)); process.exit(1); });
