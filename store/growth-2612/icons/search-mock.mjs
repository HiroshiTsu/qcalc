// A mock of a search list for "関数電卓" (not the store's own look): each icon (2.1.1 and the three designs) in the second row among five
// neighbours that are invented here (generic calculators drawn for this mock, with invented names; no real app), at the size of a search
// result (48 dp, drawn at 2× for a phone), on a light and a dark page. The stars of the neighbours are invented too: QCalc has no rating yet,
// so its row has none, as on the store now. Output: search-mock.png (two rows: light, dark; columns: 2.1.1, A, B, C, D) and
// search-mock-chatgpt.png (12-16: 2.1.1, D, B and the three icons ChatGPT proposed the same day, from handoff/reviews/chatgpt-20261216-growth/)
// and search-mock-3d.png (2.1.1, E real-looking in 3D, D flat, ChatGPT's A flat), and search-mock-3d-among-3d.png (the same among invented
// neighbours drawn as real-looking calculators, as most of the real search of 12-16 is).
// Usage: node store/growth-2612/icons/search-mock.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DESIGNS, svg } from './designs.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..', '..');
const T = "font-family='Inter, DejaVu Sans, sans-serif' font-weight='800' text-anchor='middle'";
const NEIGHBOURS = [ // [name, maker, stars, svg in 0..72]
  ['電卓プラス S', 'Example Apps', '4.5', `<rect width='72' height='72' fill='#3b3f46'/><text x='36' y='45' font-size='22' fill='#ffffff' ${T}>123</text>`],
  ['数式電卓 Lite', 'Sample Lab', '4.3', `<rect width='72' height='72' fill='#2f9e62'/>` + [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<rect x='${15 + c * 11}' y='${15 + r * 11}' width='9' height='9' rx='2' fill='#ffffff' opacity='${r === 3 && c === 3 ? 1 : 0.85}'/>`).join('')).join('')],
  ['サイエンス計算', 'Demo Soft', '4.6', `<rect width='72' height='72' fill='#111111'/><text x='36' y='46' font-size='26' fill='#f5f5f5' ${T}>fx</text>`],
  ['かんたん電卓', 'Mock Studio', '4.4', `<rect width='72' height='72' fill='#7a4fd6'/><text x='36' y='50' font-size='34' fill='#ffffff' ${T}>÷</text>`],
  ['計算ノート', 'Placeholder Inc.', '4.2', `<rect width='72' height='72' fill='#eef1f5'/><rect x='18' y='14' width='36' height='44' rx='5' fill='#5b6472'/><rect x='22' y='18' width='28' height='9' rx='2' fill='#dfe5ee'/>`],
];
// (12-16) the real search for 関数電卓 in Japan (Play on the web, seen that day) shows many icons of real-looking calculators drawn in 3D
// and a few with operator signs on tiles: a second set of invented neighbours in that manner (drawn here, no real app's icon), for the
// mock of E (3D) beside the flat icons, so that E is judged among icons like it
const calc3d = (body, lcd, keys, bg, tilt) => `<rect width='72' height='72' fill='${bg}'/><g transform='rotate(${tilt} 36 36)'><rect x='19' y='13' width='34' height='48' rx='4' fill='#000' opacity='0.25' transform='translate(1.5 2)'/><rect x='19' y='13' width='34' height='48' rx='4' fill='${body}'/><rect x='23' y='17' width='26' height='11' rx='1.5' fill='${lcd}'/>` +
  [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<rect x='${23 + c * 6.8}' y='${32 + r * 6.8}' width='5' height='4.6' rx='1' fill='${keys}'/>`).join('')).join('') + `</g>`;
const NEIGHBOURS_3D = [
  ['関数電卓 Classic', 'Example Apps', '4.5', calc3d('#2c2f36', '#b8c7ae', '#c9ccd3', '#f2f3f5', -10)],
  ['電卓プロ S', 'Sample Lab', '4.6', calc3d('#c9ced8', '#2a3140', '#5b6272', '#ffffff', 0)],
  ['サイエンス計算', 'Demo Soft', '4.6', `<rect width='72' height='72' fill='#111111'/><text x='36' y='46' font-size='26' fill='#f5f5f5' ${T}>fx</text>`],
  ['グラフ電卓 Max', 'Mock Studio', '4.4', calc3d('#1d2a44', '#9fd0c4', '#3d4c6b', '#e8eef7', 8)],
  ['計算ノート', 'Placeholder Inc.', '4.2', `<rect width='72' height='72' fill='#eef1f5'/><rect x='18' y='14' width='36' height='44' rx='5' fill='#5b6472'/><rect x='22' y='18' width='28' height='9' rx='2' fill='#dfe5ee'/>`],
];
const now = 'data:image/png;base64,' + readFileSync(join(root, 'store', 'icon-512.png')).toString('base64');
const icon = (html) => `<div style='width:48px;height:48px;border-radius:12px;overflow:hidden;flex:none'>${html}</div>`;
const nsvg = (s) => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 72' width='48' height='48'>${s}</svg>`;
const ours = [['2.1.1（今）', `<img src='${now}' width='48' height='48'>`]].concat(Object.values(DESIGNS).map((d) => [d.name.ja, svg(d, 'all', '18 18 72 72').replace('<svg ', "<svg width='48' height='48' ")]));
const list = (label, oursHtml, dark, nb) => {
  const N = nb || NEIGHBOURS;
  const fg = dark ? '#e8eaed' : '#202124', sub = dark ? '#9aa0a6' : '#5f6368', bg = dark ? '#121317' : '#ffffff', bar = dark ? '#2a2c31' : '#eef1f4';
  const row = (name, maker, stars, ic) => `<div style='display:flex;gap:14px;align-items:center;padding:10px 16px'>${icon(ic)}<div><div style='font:500 15px "Noto Sans CJK JP",sans-serif;color:${fg}'>${name}</div><div style='font:400 12.5px "Noto Sans CJK JP",sans-serif;color:${sub}'>${maker}${stars ? ' · ' + stars + ' ★' : ''}</div></div></div>`;
  const rows = [row(...N[0].slice(0, 3), nsvg(N[0][3])), row('QCalc - 関数電卓・単位変換・グラフ', 'HiroshiTsu', '', oursHtml)]
    .concat(N.slice(1).map((n) => row(n[0], n[1], n[2], nsvg(n[3]))));
  return `<div style='width:360px;background:${bg};padding-bottom:8px'><div style='margin:12px 16px;padding:10px 16px;border-radius:24px;background:${bar};font:400 15px "Noto Sans CJK JP",sans-serif;color:${fg}'>関数電卓</div>${rows.join('')}<div style='font:600 12px "Noto Sans CJK JP",sans-serif;color:${sub};padding:6px 16px'>${label}</div></div>`;
};
const browser = await chromium.launch();
const make = async (cols, file, note, nb) => {
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: cols.length * 360 + (cols.length - 1) * 12, height: 800 } });
  const strip = (dark) => `<div style='display:flex;gap:12px'>${cols.map(([l, h]) => list(l, h, dark, nb)).join('')}</div>`;
  await page.setContent(`<html><body style='margin:0;background:#888'>${strip(false)}<div style='height:12px'></div>${strip(true)}<div style='font:500 13px "Noto Sans CJK JP",sans-serif;color:#fff;padding:8px 12px'>見本：QCalc 以外のアプリ（名前・作者・星・アイコン）は、この見本のために作った架空のものです。${note || ''}</div></body></html>`);
  await page.screenshot({ path: join(here, file), fullPage: true });
  await page.close();
};
await make(ours, 'search-mock.png');
const gpt = join(root, 'handoff', 'reviews', 'chatgpt-20261216-growth', 'store', 'growth-2612', 'icons');
const png = (f) => `<img src='data:image/png;base64,${readFileSync(f).toString('base64')}' width='48' height='48'>`;
const pick = (k) => ours.find(([l]) => l.startsWith(k));
await make([ours[0], pick('D'), pick('B')].concat([['A-tidal', 'ChatGPT A（紺・√）'], ['B-amber', 'ChatGPT B（深緑・π）'], ['C-indigo', 'ChatGPT C（紫・グラフ）']].map(([d, l]) => [l, png(join(gpt, d, 'play-512.png'))])),
  'search-mock-chatgpt.png', ' ChatGPT の 3 案は handoff/reviews/chatgpt-20261216-growth/ の play-512.png。');
// (12-16 06:34, the reviewer: the real-looking 3D icon (E) beside the flat ones, Claude's D and ChatGPT's A, for the owner's test in Play)
await make([ours[0], pick('E'), pick('D'), ['ChatGPT A（紺・√）', png(join(gpt, 'A-tidal', 'play-512.png'))]], 'search-mock-3d.png',
  ' E は立体の案（実在の機種をまねていない、この見本のために描いた形）。');
await make([ours[0], pick('E'), pick('D'), ['ChatGPT A（紺・√）', png(join(gpt, 'A-tidal', 'play-512.png'))]], 'search-mock-3d-among-3d.png',
  ' 隣は、日本の「関数電卓」の検索（12-16）に多い「立体の電卓」の絵柄をまねて、ここで描いた架空のもの。', NEIGHBOURS_3D);
await browser.close();
console.log('search-mock.png, search-mock-chatgpt.png made');
