// The theme made from the wallpaper (2.6.0, L74): core/src/wall.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contrast, wallTheme, WALL_ON, WALL_TONES } from '../src/wall.ts';

// the tones of a hue as Android makes them: its lightness L* = 100 − n/10, the color as strong as the screen can show it, up to chroma (CIE LCh, D65)
const tones = (hue: number, chroma: number): string[] => WALL_TONES.map((n) => {
  const L = n === 50 ? 95 : 100 - n / 10 - (n >= 100 ? 0 : 0);
  for (let c = chroma; ; c -= 1) {
    const a = Math.max(c, 0) * Math.cos(hue), b = Math.max(c, 0) * Math.sin(hue), fy = (L + 16) / 116, f = (t: number): number => (t > 6 / 29 ? t ** 3 : 3 * (6 / 29) ** 2 * (t - 4 / 29));
    const X = 0.95047 * f(fy + a / 500), Y = f(fy), Z = 1.08883 * f(fy - b / 200), rgb = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z];
    if (c > 0 && rgb.some((v) => v < 0 || v > 1)) continue;
    return '#' + rgb.map((v) => { const g = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055; return Math.round(Math.min(1, Math.max(0, g)) * 255).toString(16).padStart(2, '0'); }).join('');
  }
});
test('WT01 every wallpaper: each text of the theme 4.5:1 or more on all that it stands on, light and dark', () => {
  let n = 0;
  for (let h = 0; h < 360; h += 5) for (const c of [0, 16, 48, 90]) for (const dark of [false, true]) {
    const t = wallTheme(tones(h * Math.PI / 180, c), dark), what = h + '° ' + c + (dark ? ' dark' : '');
    assert.ok(t, what); n++;
    for (const on of [...WALL_ON[dark ? 'dark' : 'light'], t['--accent-soft']!]) assert.ok(contrast(t['--accent']!, on) >= 4.5, what + ' on ' + on);
    assert.ok(contrast(t['--accent-text']!, t['--accent']!) >= 4.5, what); assert.ok(contrast(t['--key-op-text']!, t['--key-op']!) >= 4.5, what);
  }
  assert.equal(n, 72 * 4 * 2);
});
test('WT02 none given, or something else: no theme', () => {
  for (const x of [null, undefined, [], ['#ffffff'], Array(10).fill('red'), Array(10).fill('#888888'), 'x']) { assert.equal(wallTheme(x, false), null); assert.equal(wallTheme(x, true), null); }
});
test('WT03 what the accent stands on is what style.css has; the contrast is that of WCAG', () => {
  const css = readFileSync(new URL('../../app/assets/style.css', import.meta.url), 'utf8');
  for (const [at, l] of [[':root {', WALL_ON.light], [':root.dark {', WALL_ON.dark]] as const) { const b = css.slice(css.indexOf('\n' + at)), own = b.slice(0, b.indexOf('\n}')); for (const [i, v] of ['--surface', '--bg', '--surface-2'].entries()) assert.match(own, new RegExp('\\n  ' + v + ': ' + l[i] + ';')); }
  assert.equal(contrast('#000000', '#ffffff'), 21); assert.ok(Math.abs(contrast('#777777', '#ffffff') - 4.48) < 0.01);
});
