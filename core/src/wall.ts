// QCalc core: the color theme made from the colors of the phone's wallpaper (2.6.0, L74). Android 12 and later give them as the tones of one color, light to dark; the page puts the five colors of a theme on
// (style.css, :root[data-theme]). Which tone goes where is decided by contrast: every text of the theme is 4.5:1 or more on all that it stands on, whatever the wallpaper; else there is no theme of it.

/** The tones that the phone is asked for, in this order (android.R.color.system_accent1_50 …). */
export const WALL_TONES: readonly number[] = Object.freeze([50, 100, 200, 300, 400, 500, 600, 700, 800, 900]);
/** What the accent is written on, beside its own soft color: --surface, --bg, --surface-2 and --key-fn of style.css. */
export const WALL_ON: { readonly light: readonly string[]; readonly dark: readonly string[] } = Object.freeze({ light: ['#ffffff', '#f6f7f9', '#eef1f5'], dark: ['#1c1f26', '#121418', '#262a33'] });
const LEAST = 4.5;

const part = (v: number): number => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const digit = (c: string | undefined): number => '0123456789abcdef'.indexOf((c || '0').toLowerCase()), byte = (hex: string, i: number): number => 16 * digit(hex[i]) + digit(hex[i + 1]);
const light = (hex: string): number => 0.2126 * part(byte(hex, 1)) + 0.7152 * part(byte(hex, 3)) + 0.0722 * part(byte(hex, 5));
/** The contrast of two colors #rrggbb (WCAG), 1 to 21. */
export function contrast(a: string, b: string): number { const x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

/** The variables of style.css for the tones of the wallpaper, or null: none were given (before Android 12), or no tone of them can be read well enough. */
export function wallTheme(tones: unknown, dark: boolean): { readonly [name: string]: string } | null {
  if (!Array.isArray(tones) || tones.length !== WALL_TONES.length || !tones.every((t) => typeof t === 'string' && /^#[\da-f]{6}$/i.test(t))) return null;
  const tone = (n: number): string => tones[WALL_TONES.indexOf(n)] as string, first = (l: readonly number[], on: readonly string[]): string | undefined => l.map(tone).find((t) => on.every((o) => contrast(t, o) >= LEAST));
  const soft = tone(dark ? 800 : 100), accent = first(dark ? [200, 100, 50] : [600, 700, 800, 900], [...WALL_ON[dark ? 'dark' : 'light'], soft, ...(dark ? [] : ['#ffffff'])]), key = first(dark ? [100, 50] : [700, 800, 900], [soft]);
  const text = accent && (dark ? [tone(900), '#000000'] : ['#ffffff']).find((t) => contrast(t, accent) >= LEAST);
  return accent && key && text ? { '--accent': accent, '--accent-text': text, '--accent-soft': soft, '--key-op': soft, '--key-op-text': key } : null;
}
