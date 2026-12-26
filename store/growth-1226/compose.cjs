// The pictures of the store from the screens of shoot.cjs: feature (1024 × 500) and the cover of the video (1280 × 720, JPG under 2 MB), the same picture in two
// sizes; phone 1–8 (1080 × 1920); tablets (1200 × 1920, 1600 × 2560). The two lines take 20 % at most. The parts are the pixels of the app, only made larger or smaller.
// Usage: node compose.cjs <raw dir> <out dir> <listing,…> [feature,phone,t7,t10]
const fs = require('node:fs'), path = require('node:path'), { chromium } = require('playwright'), { V } = require('./texts.cjs');
const [RAW, OUT, LIST, WHAT = 'feature,phone'] = process.argv.slice(2);
const FONT = { ja: '"Noto Sans CJK JP"', ko: '"Noto Sans CJK KR"', 'zh-TW': '"Noto Sans CJK TC"' }, esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const BG = 'linear-gradient(160deg,#3d6cf2 0%,#1f3cc4 55%,#16248a 100%)';
const page0 = (v, w, h, css, body) => `<!doctype html><html lang="${v.lang}"><head><meta charset="utf-8"><style>html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}body{position:relative;background:${BG};color:#fff;font-family:Inter,${FONT[v.lang] ? FONT[v.lang] + ',' : ''}"Noto Sans CJK JP",sans-serif}.fit{white-space:nowrap;display:inline-block}${css}</style></head><body>${body}</body></html>`;
// a part of a screen: [x, y, w, h] of the page, drawn k times as large
const part = (src, W, [x, y, w, h], k, style) => `<div style="position:absolute;overflow:hidden;width:${w * k}px;height:${h * k}px;${style || ''}"><img src="${src}" style="position:absolute;left:${-x * k}px;top:${-y * k}px;width:${W * k}px"></div>`;
// ---- the big picture: the icon, the name, what it is and its three uses; three calculations cut out of the history
function big(id, v, W, H) {
  const dir = path.join(RAW, 'phone', id), src = img(path.join(dir, 'cards.png')), B = JSON.parse(fs.readFileSync(path.join(dir, 'boxes.json'), 'utf8')).cards, video = W === 1280, u = video ? 1.25 : 1, [kind, uses] = v.t.big;
  // (the cards at the right third; nothing in the middle, where the button that plays the video stands)
  const cw = 416 * u, pad = 26 * u, right = 40 * u, gap = 26 * u, vp = 14 * u, ks = B.map((b) => Math.min((cw - 2 * pad) / b[2], 2.2 * u)), hs = B.map((b, i) => b[3] * ks[i] + 2 * vp), sum = hs.reduce((a, b) => a + b, 0) + 2 * gap;
  let y = (H - sum) / 2; const turn = [-2.5, 2, -2];
  const cards = B.map((b, i) => { const k = ks[i], w = b[2] * k + 2 * pad, c = `<div style="position:absolute;left:${W - right - (cw + w) / 2}px;top:${y}px;width:${w}px;height:${hs[i]}px;border-radius:${26 * u}px;background:var(--hist);box-shadow:0 ${14 * u}px ${34 * u}px rgba(3,10,50,.42);transform:rotate(${turn[i]}deg)">${part(src, 393, b, k, `left:${pad}px;top:${vp}px`)}</div>`; y += hs[i] + gap; return c; }).join('');
  return page0(v, W, H, `:root{--hist:#e6ebf8}`, `<div style="position:absolute;left:${54 * u}px;top:0;height:${H}px;width:${476 * u}px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start">
    <div style="display:flex;align-items:center;gap:${22 * u}px"><img src="${img(path.join(__dirname, 'icon-E.png'))}" style="width:${112 * u}px;height:${112 * u}px;border-radius:${25 * u}px;box-shadow:0 ${8 * u}px ${22 * u}px rgba(3,10,50,.4),0 0 0 ${2 * u}px rgba(255,255,255,.25)"><div style="font-family:Inter;font-size:${88 * u}px;font-weight:800;letter-spacing:-0.03em;line-height:1">QCalc</div></div>
    <div style="margin-top:${30 * u}px">${kind.split('\n').map((l) => `<div class="fit" data-max="${44 * u}" data-room="${476 * u}" style="font-weight:800;line-height:1.18;letter-spacing:-0.01em">${esc(l)}</div>`).join('<br>')}</div>
    <div class="fit" data-max="${31 * u}" data-room="${476 * u}" style="margin-top:${14 * u}px;font-weight:600;opacity:.95;line-height:1.2">${esc(uses)}</div></div>${cards}`);
}
// ---- a picture of the telephone or the tablet: two lines and a screen, or two parts of screens one above the other
const DEV = { phone: { W: 1080, H: 1920, pw: 393, band: 340, top: 366, bottom: 1890, side: 56, big: 78, small: 40, pad: 14, r: 44, max: 900 }, t7: { W: 1200, H: 1920, pw: 600, band: 330, top: 356, bottom: 1890, side: 60, big: 84, small: 42, pad: 14, r: 36, max: 1150 }, t10: { W: 1600, H: 2560, pw: 800, band: 440, top: 470, bottom: 2520, side: 80, big: 112, small: 56, pad: 18, r: 46, max: 1540 } };
function shot(id, v, dev, name) {
  const d = DEV[dev], dir = path.join(RAW, dev, id), f = (k) => path.join(dir, k + '.png'), [a, s] = v.t[name], size = (k) => { const b = fs.readFileSync(f(k)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
  const lines = `<div style="position:absolute;left:0;right:0;top:${dev === 't10' ? 14 : 10}px;height:${d.band}px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center"><div class="fit" data-max="${d.big}" data-room="${d.W - 2 * d.side}" style="font-weight:800;line-height:1.15;letter-spacing:-0.01em">${esc(a)}</div><div class="fit" data-max="${d.small}" data-room="${d.W - 2 * d.side}" style="margin-top:${d.small * 0.45}px;font-weight:500;opacity:.94;line-height:1.3">${esc(s.replace('{vat}', v.vat).replace('{easy}', v.easyName || ''))}</div></div>`;
  let body;
  // two parts of screens one above the other: the graphs, and the answers over the steps of an equation
  const two = { graphs: ['g2', 'g3', 'QCalc Pro'], school: dev === 'phone' ? ['school', 'steps', ''] : null }[name];
  if (two) {
    const B = JSON.parse(fs.readFileSync(path.join(dir, 'boxes.json'), 'utf8')), gap = d.big * (two[2] ? 0.62 : 0.5), bs = [B[two[0]], B[two[1]]], k = Math.min((d.bottom - d.top - gap) / (bs[0][3] + bs[1][3]), (d.W - 2 * d.side) / bs[0][2]);
    let y = d.top + Math.max(0, (d.bottom - d.top - gap - (bs[0][3] + bs[1][3]) * k) / 2); body = bs.map((b, i) => { const x = (d.W - b[2] * k) / 2, c = part(img(f(two[i])), d.pw, b, k, `left:${x}px;top:${y}px;border-radius:${d.r * 0.7}px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.35)`) + (i && two[2] ? `<div style="position:absolute;left:${x + 30}px;top:${y - d.big * 0.3}px;font:800 ${d.big * 0.46}px Inter;color:#1f2937;background:#fbbf24;border-radius:99px;padding:${d.big * 0.07}px ${d.big * 0.3}px;box-shadow:0 4px 12px rgba(0,0,0,.3)">${two[2]}</div>` : ''); y += b[3] * k + gap; return c; }).join('');
  } else {
    const [w, h] = size(name), sw = Math.min(d.max, (d.bottom - d.top - 2 * d.pad) * w / h), fw = sw + 2 * d.pad;
    body = `<div style="position:absolute;left:${(d.W - fw) / 2}px;top:${d.top + Math.max(0, (d.bottom - d.top - sw * h / w - 2 * d.pad) / 2)}px;width:${sw}px;padding:${d.pad}px;border-radius:${d.r + d.pad}px;background:#0f1530;box-shadow:0 30px 70px rgba(0,0,0,.35)"><img src="${img(f(name))}" style="display:block;width:100%;border-radius:${d.r}px"></div>`;
  }
  return page0(v, d.W, d.H, '', lines + body);
}
const ORDER = { phone: ['all', 'work', 'school', 'easy', 'history', 'graphs', 'units', 'it'], t7: ['all', 'work', 'history', 'graphs', 'units'], t10: ['all', 'work', 'history', 'graphs', 'units'] };
const FIT = () => Array.from(document.querySelectorAll('.fit'), (e) => { let f = +e.dataset.max; const lo = f * 0.55; e.style.fontSize = f + 'px'; while (e.getBoundingClientRect().width > +e.dataset.room && f > lo) { f -= 1; e.style.fontSize = f + 'px'; } const r = e.getBoundingClientRect(); return { f, over: r.width > +e.dataset.room + 1, w: Math.round(r.width), bottom: Math.round(r.bottom) }; });
(async () => {
  const b = await chromium.launch(), save = async (html, w, h, out, q) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await new Promise((r) => setTimeout(r, 250)); const fit = await p.evaluate(FIT); fs.mkdirSync(path.dirname(out), { recursive: true }); await p.screenshot(Object.assign({ path: out }, /jpg$/.test(out) ? { type: 'jpeg', quality: q || 92 } : {})); await p.close(); console.log(path.relative(OUT, out), Math.round(fs.statSync(out).size / 1024) + ' KB', fit.map((x) => Math.round(x.f) + (x.over ? ' TOO WIDE' : '')).join(' / ')); };
  for (const id of LIST.split(',')) { const v = V[id];
    for (const what of WHAT.split(',')) {
      if (what === 'feature') { await save(big(id, v, 1024, 500), 1024, 500, path.join(OUT, id, 'feature-1024x500.png')); await save(big(id, v, 1280, 720), 1280, 720, path.join(OUT, id, 'video-cover-1280x720.jpg'), 94); } else { let n = 0; for (const name of ORDER[what]) await save(shot(id, v, what, name), DEV[what].W, DEV[what].H, path.join(OUT, id, `${what}-${++n}-${name}.jpg`)); }
    } }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
