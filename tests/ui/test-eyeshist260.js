// (2.6.0, D-275, fix/eyes-hist-260) The notes, the statistics and the foot of a tool with long contents, as seen with the eyes on tests/ui/shots-hist.cjs:
//   EY01 no value of the notes and of the statistics has its digits on two lines, or goes out of its box: 320 and 360 px, letters 100 % and 200 %, ja and de
//   EY02 the notes: a name of several words, or with brackets, has its value, and is used below; sin theta = 0.5 is no name   EY03 no "= ≈" in the texts of Bayes
//   EY04 "Calculating… Stop" is not over ⋯ and ? nor over Back (320 px, de)   EY05 twelve digits are whole in the boxes of a table of one column   EY06 the key "." of an address, a format Q3.12, a time and a call is a point with the decimal comma too; of a value it is the comma   EY-- no page errors
// Run: node tests/ui/test-eyeshist260.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8787), { chromium, sleep, counter, open } = require('./lib-invariants.js'), C = counter('EY');
const V = [123456789012.5, 98765432109.25, 111111111111, 135802467913.2, 87654321098.75, 120000000000, 99999999999.99];
(async () => {
  const b = await chromium.launch();
  try {
    const bad = [], cut = []; let seen = 0;
    for (const [lang, w, big] of [['ja', 360, 1], ['ja', 320, 2], ['de', 360, 2], ['de', 320, 1]]) {
      const num = (x) => (lang === 'de' ? String(x).replace('.', ',') : String(x));
      const H = await open(b, BASE, C, { lang, w, h: 700, numfmt: lang === 'de' ? 'comma' : 'dot', store: Object.assign({ stats: { mode: 'data', cols: 1, rows: V.map((x) => [num(x), '']), fmt: lang === 'de' ? ',.' : '.,' }, notes: { memos: [{ id: 1, title: 'A', lines: ['Rent = 123456789012 JPY', 'ans × 12', '2^200', '100 km/h to m/s', '1' + num('.5') + ' × 98765432109'] }], cur: 1 } }, big > 1 ? { 'dev.fontscale': big } : {}) });
      const look = (sel) => H.page.evaluate((sel) => Array.from(document.querySelectorAll('.panel.open ' + sel)).filter((e) => e.offsetParent && /\d/.test(e.textContent)).map((e) => { // text-ok: a value that has digits, in any language
        const r = document.createRange(), t = []; const walk = (n) => { if (n.nodeType === 3) { for (const m of n.data.matchAll(/\d[\d.,]{3,}/g)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); t.push(new Set(Array.from(r.getClientRects(), (q) => Math.round(q.top))).size); } } else if (!n.classList || !n.classList.contains('sr-only')) n.childNodes.forEach(walk); }; walk(e);
        return [e.textContent.trim(), t.every((x) => x <= 1) && e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().right <= innerWidth]; }), sel);
      const settled = async (sel, n) => { await H.page.waitForFunction(([sel, n]) => { const l = Array.from(document.querySelectorAll('.panel.open ' + sel)).filter((e) => e.offsetParent && /\d/.test(e.textContent)); return l.length >= n; }, [sel, n], { timeout: 60000 }); await sleep(900); }; // text-ok: a value that has digits, in any language
      await H.tool('notes').catch(() => H.tool('memo')); await settled('.note-res', 5); const a = await look('.note-res'); await H.back();
      await H.tool('stats'); await settled('.geo-val', 7); const s = (await look('.geo-val:not(.stat-v2s)')).concat(await look('.stat-v2 > span'));
      seen += a.length + s.length; for (const [t, ok] of a.concat(s)) if (!ok) bad.push([lang, w, big, t]);
      if (big === 1) cut.push(...(await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .stat-table input')).filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.value))).map((x) => [lang, w, x]));
      await H.ctx.close();
    }
    C.check('EY01', 'no digits on two lines, none out of its box', seen > 40 && !bad.length, [seen, bad.slice(0, 6)]);
    C.check('EY05', 'the values typed are whole in their boxes', !cut.length, cut.slice(0, 6));
    const H = await open(b, BASE, C, { lang: 'en', w: 360, h: 780, numfmt: 'dot', store: { notes: { memos: [{ id: 1, title: 'A', lines: ['Advance payment to the supplier = 1200', 'Rent (May) = 300', '送料（3 月分） = 50', 'Advance payment to the supplier × 2', 'Rent (May) + 送料（3 月分）', 'sin theta = 0.5', 'x y = 6'] }], cur: 1 } } });
    await H.tool('memo'); await H.page.waitForFunction(() => Array.from(document.querySelectorAll('.note-res')).filter((e) => e.textContent.trim()).length >= 7, null, { timeout: 60000 }); await sleep(600);
    const got = await H.page.evaluate(() => Array.from(document.querySelectorAll('.note-res')).map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
    C.check('EY02', 'names of several words in the notes', got[0] === '= 1200' && got[1] === '= 300' && got[2] === '= 50' && got[3] === '= 2400' && got[4] === '= 350' && !/^= 0\.5$/.test(got[5]) && !/^= 6$/.test(got[6]), got);
    const dots = await H.page.evaluate(() => { const f = { dec: ',', group: '.', lang: 'de', ja: false, cur: 'EUR', today: () => '' }, t = (k) => { const x = document.createElement('input'); x.dataset.bk = k; return QC.kinds.types('.', x, f); }; return [['ip', 'ip6', 'qformat', 'stamp', 'call', 'regex', 'code'].map(t).join(''), ['dec', 'value', 'vals', 'graph', 'percent', 'pairs', 'base'].map(t).join('')]; });
    C.check('EY06', 'the point of an address and of a format', dots[0] === '.......' && dots[1] === ',,,,,,,', dots);
    await H.back(); await H.tool('prob'); await H.page.waitForFunction(() => document.querySelector('.panel.open .it-ans'), null, { timeout: 30000 }); await sleep(900);
    const prob = await H.page.evaluate(() => document.querySelector('.panel.open').textContent.match(/.{0,20}= ≈.{0,12}/g)); C.check('EY03', 'no "= ≈"', !prob, prob); await H.ctx.close();
    const over = []; let shown = 0;
    for (const [lang, w] of [['de', 320], ['en', 360], ['ja', 360]]) { const G = await open(b, BASE, C, { lang, w, h: 640 }); await G.tool('revolution');
      // (the solid asked for works for some seconds: looked at while the message is there)
      const r = await G.page.evaluate(async () => { for (let i = 0; i < 400; i++) { const e = document.getElementById('toast'); if (e.classList.contains('show') && e.querySelector('button') && e.classList.contains('beside')) { const t = e.getBoundingClientRect(); return [Math.round(t.width), t.right <= innerWidth, Array.from(document.querySelectorAll('.panel.open .panel-bar button')).filter((x) => { const q = x.getBoundingClientRect(); return x.offsetParent && q.width && q.left < t.right - 1 && q.right > t.left + 1 && q.top < t.bottom - 1 && q.bottom > t.top + 1; }).map((x) => x.className || x.textContent)]; } await new Promise((q) => setTimeout(q, 100)); } return null; });
      if (r) shown++; if (r && (r[0] < 60 || !r[1] || r[2].length)) over.push([lang, w, r]); await G.ctx.close(); }
    C.check('EY04', '"Calculating… Stop" beside or under the buttons of the bar', shown > 0 && !over.length, [shown, over]);
  } catch (e) { C.check('EY..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('EY--', 'no page errors', !C.errors.length, C.errors.slice(0, 4)); await b.close(); C.done();
})();
