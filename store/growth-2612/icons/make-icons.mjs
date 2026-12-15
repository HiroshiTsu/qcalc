// Renders the icon designs (designs.mjs) with Chromium (Playwright, the tool of the tests; not a part of the app):
//   <name>-512.png              the Play icon (512 × 512, the middle 72 × 72 of the adaptive grid, full bleed: Play rounds the corners)
//   <name>-foreground-432.png   the adaptive icon's foreground (108 dp at xxxhdpi, transparent)
//   <name>-background-432.png   its background
//   preview-48.png              every design (and the icon of 2.1.1) at 48 px and 96 px, masked as a launcher does, on a light and a dark page
// Usage: node store/growth-2612/icons/make-icons.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DESIGNS, svg } from './designs.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); // (the copy installed for the tests, found by require)
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..', '..');
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
const shot = async (markup, size, file, transparent) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style='margin:0;background:transparent'>${markup.replace('<svg ', `<svg width='${size}' height='${size}' `)}</body></html>`);
  await page.screenshot({ path: join(here, file), omitBackground: !!transparent, clip: { x: 0, y: 0, width: size, height: size } });
};
for (const [key, d] of Object.entries(DESIGNS)) {
  // (Play asks for a 32-bit PNG with alpha: the screenshot keeps the alpha channel when the background is left out; the icon is opaque)
  await shot(svg(d, 'all', '18 18 72 72'), 512, `${key}-512.png`, true);
  await shot(svg(d, 'fg'), 432, `${key}-foreground-432.png`, true);
  await shot(svg(d, 'bg'), 432, `${key}-background-432.png`);
}
// the previews: masked as a launcher's squircle, at the size of a search result (48 dp) and twice that
const now = 'data:image/png;base64,' + readFileSync(join(root, 'store', 'icon-512.png')).toString('base64');
const icons = [['2.1.1', `<img src='${now}'>`]].concat(Object.entries(DESIGNS).map(([k, d]) => [d.name.ja, svg(d, 'all', '18 18 72 72')]));
const cell = (html, px) => `<div style='width:${px}px;height:${px}px;border-radius:${px * 0.3}px;overflow:hidden;display:inline-block'>${html.replace('<svg ', `<svg width='${px}' height='${px}' `).replace('<img ', `<img width='${px}' height='${px}' `)}</div>`;
const row = (bg, fg) => `<div style='background:${bg};color:${fg};padding:18px 22px;display:flex;gap:34px;align-items:flex-end;font:600 15px "Noto Sans CJK JP",sans-serif'>` +
  icons.map(([n, h]) => `<div style='text-align:center'>${cell(h, 96)}<div style='height:10px'></div>${cell(h, 48)}<div style='margin-top:8px'>${n}</div></div>`).join('') + `</div>`;
await page.setViewportSize({ width: 1040, height: 480 });
await page.setContent(`<html><body style='margin:0'>${row('#ffffff', '#202124')}${row('#121317', '#e8eaed')}</body></html>`);
await page.screenshot({ path: join(here, 'preview-48.png'), fullPage: true });
await browser.close();
console.log('icons made:', Object.keys(DESIGNS).join(', '));
