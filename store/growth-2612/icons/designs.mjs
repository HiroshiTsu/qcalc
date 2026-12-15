// The three icon designs of store/growth-2612 (12-16), drawn for this app: no other app's icon is copied or imitated (in particular not the
// 2 × 2 grid of operator signs of a well-known calculator). Each design is drawn in the grid of an adaptive icon: 108 × 108 units, the
// foreground inside the safe circle (radius 33 around 54, 54); the launcher shows the middle 72 × 72, and the Play icon of 512 px is that
// middle square. Text is set in Inter (bold), present where the images are made.
const F = "font-family='Inter, DejaVu Sans, sans-serif' font-weight='800' text-anchor='middle'";
const keys = (x0, y0, w, h, gx, gy, fill, last) => {
  let s = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = x0 + c * (w + gx), y = y0 + r * (h + gy), isLast = r === 2 && c === 2;
    s += `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='1.6' fill='${isLast ? last : fill}'/>`;
    if (isLast) s += `<rect x='${x + w / 2 - 2.4}' y='${y + h / 2 - 1.5}' width='4.8' height='0.9' rx='0.4' fill='#fff'/><rect x='${x + w / 2 - 2.4}' y='${y + h / 2 + 0.6}' width='4.8' height='0.9' rx='0.4' fill='#fff'/>`;
  }
  return s;
};
export const DESIGNS = {
  // A: a calculator whose display shows π: exact constants, at a glance a calculator (blue, the colour of QCalc)
  'A-pi': {
    name: { ja: 'A 電卓と π', en: 'A Calculator and π' },
    bg: `<defs><linearGradient id='gA' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#3d6cf2'/><stop offset='1' stop-color='#1a2b9a'/></linearGradient></defs><rect width='108' height='108' fill='url(#gA)'/>`,
    fg: `<rect x='35' y='28.5' width='38' height='51' rx='6' fill='#ffffff'/>
         <rect x='38.5' y='32' width='31' height='15.5' rx='3' fill='#14217a'/>
         <text x='54' y='44.6' font-size='14.5' fill='#ffa21f' ${F}>π</text>
         ${keys(38.5, 51, 8.33, 6.6, 3, 2.1, '#c7d2f7', '#ff8a1f')}`,
  },
  // B: a fraction on a card, with three keys: "exact as fractions"; warm orange, unlike most calculator icons (blue, grey, black)
  'B-fraction': {
    name: { ja: 'B 分数とキー', en: 'B Fraction and keys' },
    bg: `<defs><linearGradient id='gB' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#ffb531'/><stop offset='1' stop-color='#ff6a13'/></linearGradient></defs><rect width='108' height='108' fill='url(#gB)'/>`,
    fg: `<rect x='33' y='26.5' width='42' height='37' rx='7' fill='#ffffff'/>
         <text x='54' y='41.6' font-size='14' fill='#16236e' ${F}>1</text>
         <rect x='45.5' y='44' width='17' height='2.4' rx='1.2' fill='#16236e'/>
         <text x='54' y='59.4' font-size='14' fill='#16236e' ${F}>3</text>
         <circle cx='42' cy='72' r='4.6' fill='#16236e'/><circle cx='54' cy='72' r='4.6' fill='#16236e'/><circle cx='66' cy='72' r='4.6' fill='#ffffff'/>
         <rect x='39.8' y='71.45' width='4.4' height='1.1' rx='0.5' fill='#fff'/><rect x='41.45' y='69.8' width='1.1' height='4.4' rx='0.5' fill='#fff'/>
         <rect x='51.8' y='71.45' width='4.4' height='1.1' rx='0.5' fill='#fff'/>
         <rect x='63.8' y='70.6' width='4.4' height='1.1' rx='0.5' fill='#ff6a13'/><rect x='63.8' y='72.3' width='4.4' height='1.1' rx='0.5' fill='#ff6a13'/>`,
  },
  // C: a calculator whose display shows a curve: a graphing calculator; dark, with a light body that stands out on light and dark pages
  'C-graph': {
    name: { ja: 'C グラフ電卓', en: 'C Graphing calculator' },
    bg: `<defs><linearGradient id='gC' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#233057'/><stop offset='1' stop-color='#0c1226'/></linearGradient></defs><rect width='108' height='108' fill='url(#gC)'/>`,
    fg: `<rect x='35' y='28.5' width='38' height='51' rx='6' fill='#f3f6fc'/>
         <rect x='38.5' y='32' width='31' height='15.5' rx='3' fill='#0e1938'/>
         <path d='M41 39.75 H67' stroke='#3c4d80' stroke-width='0.6'/>
         <path d='M40.8 43.6 C 44.5 43.6 45.6 35.2 49.6 35.2 S 54.4 43.9 58.6 43.9 S 63.4 35.6 67.3 35.6' fill='none' stroke='#2ee6c6' stroke-width='1.9' stroke-linecap='round'/>
         ${keys(38.5, 51, 8.33, 6.6, 3, 2.1, '#2b3a66', '#ff8a1f')}`,
  },
};
export const svg = (d, layer, view) => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${view || '0 0 108 108'}'>${layer === 'fg' ? '' : d.bg}${layer === 'bg' ? '' : d.fg}</svg>`;
