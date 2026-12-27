// The words and the large cards at the left of the video, each as a transparent picture (1920 × 1080): <raw>/<listing>/cap-<scene>.png, cap-<scene>-c<n>.png.
// The words are those of the store pictures (texts.cjs, store/growth-1226) and the lines of MORE. A card is a piece of the app's own screen, made larger.
// Usage: node captions.cjs <raw dir> <listing,…>
const fs = require('node:fs'), path = require('node:path'), { chromium } = require('playwright'), { V } = require('./texts.cjs'), MORE = require('./more.cjs');
const [RAW, LIST] = process.argv.slice(2), esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), uri = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const FONT = { ja: '"Noto Sans CJK JP"', ko: '"Noto Sans CJK KR"', 'zh-TW': '"Noto Sans CJK TC"' };
const CARDS = { open: ['card1'], work: ['note1', 'note2'], school: ['card2'], steps: ['steps1'], easy: ['card3', 'card4'], history: ['card6'], units: ['card5'], end: [],
  d1: ['d1a', 'd1b'], d2: ['d2a'], d3: ['d3a', 'd3b', 'd3c', 'd3d'], d4: ['d4a', 'd4b'], d5: [], d6: ['d6a', 'd6b'], d7: ['d7a', 'd7b'], d8: ['d8a'],
  digits: [], it: [], d9: ['d9a'], d10: ['d10a', 'd10b'], d11: ['d11a'], d12: ['d12a'], d13: [], d14: ['d14a'] };
const ROOM = { d1: [820, 165], d2: [860, 330], d3a: [430, 130], d3c: [430, 190], d6b: [820, 78], d3: [440, 62], d4: [860, 150], d6: [640, 190], d7: [700, 110], d8: [800, 330], d9: [720, 350], d10a: [800, 200], d10b: [800, 140], d11: [800, 110], d12: [800, 130], d14: [800, 130] }; // (the most a card of the second part takes)
let BAD = 0;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const id of LIST.split(',')) {
    const v = V[id], m = MORE[id], dir = path.join(RAW, id), fill = (s) => s.replace('{vat}', v.vat).replace('{easy}', v.easyName || '').replace(/ ([:;?!])/g, '\u00a0$1').replace(/: o /, ': o\u00a0').replace(/・/g, '\u2060・\u2060').replace(/ ([=+−]) /g, '\u00a0$1\u00a0').replace(/(\d) %/g, '$1\u00a0%').replace(/sin 30°/, 'sin\u00a030°').replace(/60 mph to km\/h/, '60\u00a0mph\u00a0to\u00a0km/h').replace(/%(?=[\u3040-\u9fff])/g, '%\u2060'), icon = uri(path.join(__dirname, 'icon-E.png'));
    for (const [k, cards] of Object.entries(CARDS)) { const own = /^(?:d\d|digits$|it$)/.test(k); if (own && !(m.d && m.d[k])) continue;
      const [a, s] = own ? m.d[k] : k === 'open' || k === 'end' ? v.t.big : k === 'steps' ? [v.t.school[0], m.steps] : v.t[k], brand = k === 'open' || k === 'end', end = k === 'end';
      const size = (f) => { const q = fs.readFileSync(path.join(dir, f + '.png')); return [q.readUInt32BE(16), q.readUInt32BE(20)]; };
      const card = (f, i) => { const [w, h] = size(f), note = f.startsWith('note') || f === 'steps1', z = /^d\d/.test(f) ? ((q) => Math.min(q[0] / w, q[1] / h))(ROOM[f] || ROOM[k]) : note ? Math.min(860 / w, 400 / h) : Math.min((f === 'card2' ? 190 : 78) / h, 820 / w), bg = 'transparent'; return `<div class="card" data-i="${i}" style="${k === 'work' ? 'position:absolute;top:0;left:0;' : ''}background:${bg}"><img src="${uri(path.join(dir, f + '.png'))}" style="width:${w * z}px;height:${h * z}px;display:block"></div>`; };
      await p.setContent(`<!doctype html><html lang="${v.lang}"><meta charset="utf-8"><style>html,body{margin:0;background:transparent;width:1920px;height:1080px;overflow:hidden}body{color:#fff;word-break:${FONT[id] ? 'keep-all' : 'normal'};font-family:${FONT[id] ? FONT[id] + ',' : ''}Inter,"Noto Sans",sans-serif}
        #box{position:absolute;${end ? 'left:0;width:1920px;align-items:center;text-align:center' : 'left:96px;width:1010px;align-items:flex-start'};top:0;height:1080px;display:flex;flex-direction:column;justify-content:center}
        .t{font-weight:800;line-height:1.14;letter-spacing:-.015em;white-space:pre-line;text-wrap:balance}.s{font-weight:600;line-height:1.28;opacity:.96;text-wrap:balance;margin-top:26px}.l{font-weight:700;font-size:42px;margin-top:44px;color:#ffd76a}
        .card{padding:24px 38px;border-radius:32px;box-shadow:0 18px 44px rgba(3,10,50,.35);margin-top:0}.g{display:grid;grid-template-columns:auto auto;justify-content:start;align-items:center;gap:30px 26px;margin-top:52px}.pro{margin-top:44px;font-weight:800;font-size:46px;color:#1f2937;background:#fbbf24;border-radius:99px;padding:10px 34px;box-shadow:0 8px 24px rgba(0,0,0,.3)}.row{display:flex;flex-direction:column;gap:22px;align-items:flex-start;margin-top:${k === 'easy' ? 22 : 52}px;position:relative;${k === 'work' ? 'width:940px;height:180px' : ''}}</style>
        <div id="box">${brand ? `<div class="w" style="display:flex;align-items:center;gap:34px;margin-bottom:${end ? 40 : 44}px"><img src="${icon}" style="width:${end ? 220 : 148}px;border-radius:${end ? 50 : 33}px;box-shadow:0 12px 34px rgba(3,10,50,.45)"><span style="font-weight:800;font-size:${end ? 190 : 124}px;letter-spacing:-.03em">QCalc</span></div>` : ''}
        <div class="t w" data-max="${end ? 92 : 100}" data-h="${end ? 220 : 240}">${esc(a)}</div><div class="s w" data-max="${brand ? 58 : 54}" data-h="${brand ? 80 : 215}">${esc(fill(s)).replace(/√/g, '<span style="font-family:Inter">√</span>')}</div>${k === 'easy' ? `<div class="l w">${esc(fill(m.split))}</div>` : ''}
        ${k === 'd5' || (m.pill || {})[k] ? `<div class="pro w">${(m.pill || {})[k] || 'QCalc Pro'}</div>` : ''}${cards.length ? `<div class="${k === 'd3' ? 'g' : 'row'}">${cards.map(card).join('')}</div>` : ''}</div></html>`);
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate(async () => { for (const c of document.querySelectorAll('.card')) { const i = c.querySelector('img'), k = document.createElement('canvas'), x = k.getContext('2d'); await i.decode(); k.width = k.height = 1; x.drawImage(i, 0, 0, 1, 1, 0, 0, 1, 1); c.style.background = `rgb(${Array.from(x.getImageData(0, 0, 1, 1).data).slice(0, 3)})`; } }); // (the colour of the app behind the piece)
      const bad = await p.evaluate(() => { for (const e of document.querySelectorAll('.t,.s')) { let f = +e.dataset.max; e.style.fontSize = f + 'px'; while ((e.offsetHeight > +e.dataset.h || e.scrollWidth > e.parentElement.clientWidth) && f > 30) { f -= 2; e.style.fontSize = f + 'px'; } } const r = Array.from(document.querySelectorAll('.w,.card'), (e) => e.getBoundingClientRect()); return r.some((q) => q.top < 40 || q.bottom > 1040 || q.right > 1920) || Array.from(document.querySelectorAll('.t,.s')).map((e) => e.style.fontSize).join(); });
      const shot = async (f, on) => { await p.evaluate((on) => { document.querySelectorAll('.w').forEach((e) => { e.style.visibility = on < 0 ? '' : 'hidden'; }); document.querySelectorAll('.card').forEach((e) => { e.style.visibility = +e.dataset.i === on ? '' : 'hidden'; }); }, on); await p.screenshot({ path: path.join(dir, f), omitBackground: true }); };
      await shot(`cap-${k}.png`, -1); for (let i = 0; i < cards.length; i++) await shot(`cap-${k}-c${i + 1}.png`, i);
      BAD += bad === true; console.log(id, k, bad === true ? 'OUT OF THE PICTURE' : bad);
    }
  }
  await b.close(); if (BAD) process.exit(1);
})().catch((e) => { console.error(e); process.exit(1); });
