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
  // D (12-16, after ChatGPT's proposal of the same day): B's orange and fraction, with what made ChatGPT's icons readable at 48 px: one
  // big calculator body, a big display, few big keys (2 rows of 3, no operator signs but "=": not the 2 × 2 grid of operator signs)
  'D-fraction-keys': {
    name: { ja: 'D 分数と大きなキー', en: 'D Fraction, big keys' },
    bg: `<defs><linearGradient id='gD' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#ffb531'/><stop offset='1' stop-color='#ff6a13'/></linearGradient></defs><rect width='108' height='108' fill='url(#gD)'/>`,
    fg: `<rect x='33' y='26' width='42' height='56' rx='7' fill='#ffffff'/>
         <rect x='37' y='30' width='34' height='24.5' rx='4' fill='#16236e'/>
         <text x='54' y='40.2' font-size='10.5' fill='#ffffff' ${F}>1</text>
         <rect x='47.5' y='41.9' width='13' height='1.9' rx='0.9' fill='#ffffff'/>
         <text x='54' y='52.6' font-size='10.5' fill='#ffffff' ${F}>3</text>
         ${[0, 1].map((r) => [0, 1, 2].map((c) => { const x = 37 + c * 12.2, y = 58.5 + r * 11, last = r === 1 && c === 2;
           return `<rect x='${x}' y='${y}' width='9.6' height='8.6' rx='2' fill='${last ? '#ff6a13' : '#c3cbeb'}'/>` + (last ? `<rect x='${x + 2.6}' y='${y + 2.9}' width='4.4' height='1.1' rx='0.5' fill='#fff'/><rect x='${x + 2.6}' y='${y + 4.6}' width='4.4' height='1.1' rx='0.5' fill='#fff'/>` : ''); }).join('')).join('')}`,
  },
  // E (12-16, the reviewer's request of 06:34: the icons of the calculators that sell look like a real, fine scientific calculator, in 3D):
  // a calculator of this app's own shape (no maker's model, key layout, colours or logo; no solar panel, no row of small coloured keys),
  // a body of dark grey metal with a light edge, a silver frame around a liquid-crystal display that shows an exact answer, √2, and six
  // keys (one amber "=") with light on their top edge; the body casts a soft shadow on QCalc's deep blue. Few, big parts for 48 px
  'E-real-3d': {
    name: { ja: 'E 本物風（立体）', en: 'E Real calculator (3D)' },
    bg: `<defs><radialGradient id='gEbg' cx='0.35' cy='0.25' r='0.95'><stop offset='0' stop-color='#4f7cf0'/><stop offset='0.55' stop-color='#22409f'/><stop offset='1' stop-color='#111d55'/></radialGradient></defs><rect width='108' height='108' fill='url(#gEbg)'/>`,
    fg: `<defs>
           <linearGradient id='gEb' x1='0' y1='0' x2='0.35' y2='1'><stop offset='0' stop-color='#7b8496'/><stop offset='0.45' stop-color='#454c5c'/><stop offset='1' stop-color='#20242e'/></linearGradient>
           <linearGradient id='gEe' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffffff' stop-opacity='0.55'/><stop offset='0.4' stop-color='#ffffff' stop-opacity='0.08'/><stop offset='1' stop-color='#000000' stop-opacity='0.25'/></linearGradient>
           <linearGradient id='gEs' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f4f6fa'/><stop offset='0.5' stop-color='#b9c1cf'/><stop offset='1' stop-color='#8a93a5'/></linearGradient>
           <linearGradient id='gEl' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#b9c9b0'/><stop offset='0.25' stop-color='#d7e3cf'/><stop offset='1' stop-color='#c3d3ba'/></linearGradient>
           <linearGradient id='gEk' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5d6679'/><stop offset='1' stop-color='#2c323f'/></linearGradient>
           <linearGradient id='gEa' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffbe55'/><stop offset='1' stop-color='#d9821e'/></linearGradient>
           <filter id='fEs' x='-30%' y='-30%' width='160%' height='170%'><feGaussianBlur stdDeviation='2.2'/></filter>
         </defs>
         <rect x='35.5' y='27.5' width='40' height='56' rx='8.5' fill='#050914' opacity='0.55' filter='url(#fEs)'/>
         <rect x='34' y='24' width='40' height='56' rx='8.5' fill='url(#gEb)'/>
         <rect x='34.5' y='24.5' width='39' height='55' rx='8' fill='none' stroke='url(#gEe)' stroke-width='1'/>
         <rect x='37.6' y='28.4' width='32.8' height='22.6' rx='4' fill='url(#gEs)'/>
         <rect x='39.6' y='30.4' width='28.8' height='18.6' rx='2.6' fill='url(#gEl)'/>
         <rect x='39.6' y='30.4' width='28.8' height='1.4' rx='0.7' fill='#7f9278' opacity='0.55'/>
         <text x='54' y='44.9' font-size='12.6' fill='#1b2a20' ${F}>√2</text>
         <rect x='39.2' y='58.4' width='7.6' height='7.2' rx='2' fill='#0b0f18' opacity='0.55'/><rect x='39.2' y='57.5' width='7.6' height='7.2' rx='2' fill='url(#gEk)'/><rect x='39.800000000000004' y='57.95' width='6.3999999999999995' height='1.1' rx='0.55' fill='#ffffff' opacity='0.28'/><rect x='50.2' y='58.4' width='7.6' height='7.2' rx='2' fill='#0b0f18' opacity='0.55'/><rect x='50.2' y='57.5' width='7.6' height='7.2' rx='2' fill='url(#gEk)'/><rect x='50.800000000000004' y='57.95' width='6.3999999999999995' height='1.1' rx='0.55' fill='#ffffff' opacity='0.28'/><rect x='61.2' y='58.4' width='7.6' height='7.2' rx='2' fill='#0b0f18' opacity='0.55'/><rect x='61.2' y='57.5' width='7.6' height='7.2' rx='2' fill='url(#gEk)'/><rect x='61.800000000000004' y='57.95' width='6.3999999999999995' height='1.1' rx='0.55' fill='#ffffff' opacity='0.28'/><rect x='39.2' y='68.4' width='7.6' height='7.2' rx='2' fill='#0b0f18' opacity='0.55'/><rect x='39.2' y='67.5' width='7.6' height='7.2' rx='2' fill='url(#gEk)'/><rect x='39.800000000000004' y='67.95' width='6.3999999999999995' height='1.1' rx='0.55' fill='#ffffff' opacity='0.28'/><rect x='50.2' y='68.4' width='7.6' height='7.2' rx='2' fill='#0b0f18' opacity='0.55'/><rect x='50.2' y='67.5' width='7.6' height='7.2' rx='2' fill='url(#gEk)'/><rect x='50.800000000000004' y='67.95' width='6.3999999999999995' height='1.1' rx='0.55' fill='#ffffff' opacity='0.28'/><rect x='61.2' y='68.4' width='7.6' height='7.2' rx='2' fill='#0b0f18' opacity='0.55'/><rect x='61.2' y='67.5' width='7.6' height='7.2' rx='2' fill='url(#gEa)'/><rect x='61.800000000000004' y='67.95' width='6.3999999999999995' height='1.1' rx='0.55' fill='#ffffff' opacity='0.28'/><rect x='63.0' y='70.0' width='4' height='0.95' rx='0.45' fill='#fff'/><rect x='63.0' y='71.5' width='4' height='0.95' rx='0.45' fill='#fff'/>`,
  },
};
export const svg = (d, layer, view) => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${view || '0 0 108 108'}'>${layer === 'fg' ? '' : d.bg}${layer === 'bg' ? '' : d.fg}</svg>`;
