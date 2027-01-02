// QCalc 2.3.2 (fix/screens-232): the screens that changed since 2.3.1, looked at in ten languages (320 × 640, 360 × 740, lying, text at 200 %, dark).
//   SC01 "so much for each" worked out with a rate of exchange: 4 decimals at most, the unit in sight at 320 px; #n goes on with every digit; the age of the rates is said also after "dollars" and "euros"
//   SC02 15 l'heure, 15 all'ora: the whole word is named, not « l », the litre; 2小時15美元 is asked about (× or for each), as in the other languages
//   SC03 7.2 L / (100 km) and 12.5 km/L: no "area" under them; 20 cm² has it
//   SC04 Tools opened again from the menu: the whole list, not the search of before
//   SC05 at 320 px: no word of a currency broken in its middle, the place holder of the holidays and the name of the trace whole
//   SC06 text at 200 %: the message under a kept answer of several lines is whole, and so is the hint of the empty field
//   SC07 the numbers that can be read in two ways: "1 column: …" and "2 columns: …"
//   SC08 the card of 2.4 with that of 2.3.1 under it, in ten languages: nothing cut, and each "Try it" gives an answer or the message that it speaks of
//   SC-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-screens232.js [address]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open, keyMode } = require('./lib-review210.js'), { audit } = require('./lib-ui-audit.js');
const BASE = ARGS.base(8877), C = counter();
const N24 = 5, N25 = 13; // the rows of 2.4, above those of 2.3.1; those of 2.6 (5), 2.5.1 (3) and 2.5 (5) above both
const LANGS = 'en ja es pt-BR de fr it ko zh-TW id'.split(' '), COMMA = ['es', 'pt-BR', 'de', 'fr', 'it', 'id'];
const faults = (p) => p.evaluate('(' + audit.toString() + ')({"tap":false,"hist":false})'), told = (l) => l.map((x) => x.at.slice(-50) + ': ' + x.text);
const unit = (p) => p.evaluate(() => { const u = document.querySelector('.entry .unitline, #unitline') || Array.from(document.querySelectorAll('.entry *')).find((x) => x.querySelector(':scope > .u-val, :scope > .u-q')); return u && !u.hidden ? u.textContent : ''; });
(async () => {
  const b = await chromium.launch();
  {
    const H = await open(b, BASE, C, { w: 320, h: 640 }), got = [];
    for (const [e, re] of [['10 dollars an hour', /^≈ [\d,]+(?:\.\d{1,4})? \S+\/h$/], ['#1 * 1000000 h', /\d{3},\d{3}\.\d{2} 67|\$10000000 /], ['12 $ / 3 kg', /^≈ [\d,]+(?:\.\d{1,4})? \S+\/kg$/]]) {
      const r = await H.calc(e), cut = (await faults(H.page)).cut; if (r.added !== 1 || !re.test(e[0] === '#' ? r.result + ' ' + r.shown : r.shown) || cut.length || (e[0] !== '#' && !/exchange rates are \d+ days? old/.test(r.msg))) got.push([e, r, told(cut)]);
    }
    const five = await H.calc('ans * 7 kg'), whole = Number(five.result.replace(/[^\d.]/g, '')) / 28, one = await H.calc('1 USD'); // (12 $ / 3 kg × 7 kg are 28 $)
    C.check('SC01', 'a price for each: its digits and its unit; the next line with every digit', !got.length && Math.abs(whole - Number(one.result.replace(/[^\d.]/g, ''))) < 1e-3, [got, five.shown, one.shown]);
    const area = [];
    for (const [e, has] of [['6 L/100 km * 1.2', false], ['100 km / 8 L', false], ['20 cm^2', true]]) { await H.calc(e); const u = await unit(H.page); if (/area/.test(u) !== has) area.push([e, u]); }
    C.check('SC03', 'no area under a consumption', !area.length, area);
    await H.page.evaluate(() => window.qalcOpen('tools')); await sleep(600);
    await H.page.evaluate(() => { const x = document.querySelector('.panel.open input.search'); x.value = 'qwxz'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(200);
    const none = await H.page.evaluate(() => document.querySelectorAll('.panel.open .tool-lists:not([hidden]) .tool-row').length);
    await H.page.evaluate(() => window.qalcBack()); await sleep(500); await H.page.evaluate(() => window.qalcOpen('tools')); await sleep(600);
    const all = await H.page.evaluate(() => [document.querySelector('.panel.open input.search').value, document.querySelectorAll('.panel.open .tool-lists:not([hidden]) .tool-row').length]);
    C.check('SC04', 'Tools opened again', none === 0 && all[0] === '' && all[1] > 40, [none, all]);
    await H.ctx.close();
  }
  {
    const bad = [];
    for (const [l, e, re] of [['fr', "15 l'heure", /« ?l'heure ?»/], ['it', "15 all'ora", /«all'ora»/], ['zh-TW', '2小時15美元', /2 h × 15 USD.*15 USD\/\(2 h\)/], ['zh-TW', '一小時5美元', /1 h × 5 USD/]]) { const H = await open(b, BASE, C, { lang: l }), r = await H.calc(e); if (r.added || !re.test(r.msg.replace(/\u00a0/g, ' '))) bad.push([l, e, r]); await H.ctx.close(); }
    C.check('SC02', 'the word that is not known, whole', !bad.length, bad);
  }
  const five = [], six = [], seven = [], eight = [];
  for (const lang of LANGS) {
    const nf = COMMA.includes(lang) ? 'comma' : 'dot';
    {
      const H = await open(b, BASE, C, { lang, numfmt: nf, w: 320, h: 640 }), p = H.page;
      const see = async (what) => { const f = await faults(p); const l = f.split.concat(f.dots, f.over, f.wide); if (l.length) five.push([lang, what, told(l)]); };
      await keyMode(p, 'conv'); await p.waitForFunction(() => document.querySelectorAll('#convpane .cp-row option').length > 2, null, { timeout: 40000 });
      await p.evaluate(() => { const c = document.querySelector('#convpane [data-kind="Currency"]'); if (c) c.click(); }); await sleep(600); await see('currency');
      await keyMode(p, 'func');
      for (const [id, mode] of [['pert', ''], ['algo', 'trace']]) { await p.evaluate(([id, mode]) => window.QalcLearn.it(id, mode ? { state: { m: mode } } : undefined), [id, mode]); await p.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(900); await see(id); await p.evaluate(() => window.qalcBack()); await sleep(300); }
      await H.ctx.close();
    }
    {
      const H = await open(b, BASE, C, { lang, numfmt: nf, w: 360, h: 740, store: { 'dev.fontscale': 2 } }), p = H.page;
      const hint = await p.evaluate(() => { const e = document.getElementById('expr'), s = getComputedStyle(e, '::placeholder'), c = document.createElement('canvas').getContext('2d'); c.font = getComputedStyle(e).fontWeight + ' ' + s.fontSize + ' ' + getComputedStyle(e).fontFamily; return [Math.round(c.measureText(e.placeholder).width), e.clientWidth]; });
      if (hint[0] > hint[1]) six.push([lang, 'hint', hint]);
      await H.calc('x^2+x+1=0'); await H.calc('x*e^x=2+sin(x)'); await sleep(500);
      const m = await p.evaluate(() => { const e = document.querySelector('.entry').getBoundingClientRect(), r = document.getElementById('msg').getBoundingClientRect(); return [Math.round(r.bottom), Math.round(e.bottom), document.getElementById('msg').textContent]; });
      if (m[0] > m[1] + 1 || !/solve\(/.test(m[2])) six.push([lang, m]);
      await H.ctx.close();
    }
    {
      const H = await open(b, BASE, C, { lang, w: 360, h: 740 }), p = H.page; await H.tool('stats');
      await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), i = Array.from(P.querySelectorAll('input')).find((x) => x.offsetParent && x.type !== 'checkbox'); for (const x of P.querySelectorAll('.seg button')) if (x.offsetParent && /^2/.test(x.textContent.trim())) x.click(); i.focus(); });
      await sleep(400);
      await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), i = Array.from(P.querySelectorAll('input')).find((x) => x.offsetParent && x.type !== 'checkbox'), d = new DataTransfer(); d.setData('text/plain', '1,5\n2,5\n3,5'); i.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); });
      await sleep(900);
      const t = await p.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button'), (x) => x.textContent.trim())); if (!/^1/.test(t[0] || '') || !/^2/.test(t[1] || '')) seven.push([lang, t]);
      await H.ctx.close();
    }
    {
      const seen = { news: '2.3', history: [{ expr: '1/3', result: '1/3 ≈ 0.333333333333333', n: 1, approx: true, base: 10, angle: 'rad', msgs: [] }] };
      const H = await open(b, BASE, C, { lang, numfmt: nf, w: 320, h: 992, store: seen }), p = H.page; await sleep(500);
      const n = await p.evaluate(() => document.querySelectorAll('.news-card .news-row').length), f = await faults(p), l = f.split.concat(f.over, f.wide, f.cut.filter((x) => /news/.test(x.at))); if (n !== N25 + N24 + (lang === 'ja' ? 8 : 7) || l.length || await p.evaluate(() => document.querySelectorAll('.news-card .news-sub').length) !== 4) eight.push([lang, n, told(l)]); // (2.5.0: the card of 2.5 above both; its own rows are tried in test-news221.js)
      await H.ctx.close();
      for (let i = 0; i < n - N25; i++) {
        const K = await open(b, BASE, C, { lang, numfmt: nf, w: 360, h: 740, store: seen }), q = K.page, j = i - N24; await sleep(400);
        await q.evaluate((i) => document.querySelectorAll('.news-card .news-try')[i].click(), N25 + i); await sleep(j === 7 ? 2500 : 2200);
        if (j < 0 && i === N24 - 1) await q.waitForFunction(() => /\d/.test(document.getElementById('preview').textContent), null, { timeout: 20000 }).catch(() => 0); // (the answer comes when the engine is there)
        const r = await q.evaluate(() => ({ e: document.getElementById('expr').value, a: document.getElementById('preview').textContent, m: document.getElementById('msg').textContent, t: (document.querySelector('.panel.open .it-form:not([hidden])') || { dataset: {} }).dataset.mode || '',
          at: [!!document.querySelector('.h-item.editing'), !!document.querySelector('#sheet.open')] }));
        // (the rows of 2.4: the steps typed, the line edited, the history on the whole screen, the menu of a line, the answer that was corrected)
        if (j < 0 ? ![() => r.e === '120 × 35', () => r.at[0], () => !r.at[1], () => r.at[1], () => /500\D?000\D?001/.test(r.a)][i]()
          : j === 7 ? r.t !== 'trace' : j === 2 ? r.e !== '6:2' : j !== 1 && j !== 4 && !/[=≈]/.test(r.a)) /* (1, 4: the list of the currencies, the page Functions: test-news221.js NX02) */ eight.push([lang, i, r]);
        await K.ctx.close();
      }
    }
  }
  C.check('SC05', 'nothing cut or broken at 320 px', !five.length, five);
  C.check('SC06', 'text at 200 %: the message and the hint', !six.length, six);
  C.check('SC07', 'the ways to read numbers', !seven.length, seven);
  C.check('SC08', 'the card of 2.4 and 2.3.1', !eight.length, eight);
  C.check('SC--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
