// The names of the units and the prefixes that the page takes whole (core/src/units.ts), from the engine's own data: libqalculate in third_party with the patches of
// patches/ (2.2.1, NG-403: 2 picoseconds was 2π/sin(…), pi · cosec(onds), because the page had no names of that length; D-146: one table, made once from the engine).
// Usage: node core/tools/unit-table.mjs            write core/src/units.ts
//        node core/tools/unit-table.mjs --check    exit 1 when the file is not what the data give now (tests/refactor/unit-table-221.cjs, CI)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), OUT = join(repo, 'core', 'src', 'units.ts');
const D = 'libqalculate-5.13.2', dir = mkdtempSync(join(tmpdir(), 'units-'));
let units, prefixes, currencies, variables;
try {
  execFileSync('tar', ['-xJf', join(repo, 'third_party', D + '.tar.xz'), '-C', dir].concat(['units', 'prefixes', 'currencies', 'variables'].map((f) => D + '/data/' + f + '.xml.in')));
  for (const p of readdirSync(join(repo, 'patches')).filter((f) => f.startsWith(D + '-') && f.endsWith('.patch')).sort()) {
    const text = readFileSync(join(repo, 'patches', p), 'utf8'), at = text.indexOf('--- a/data/units.xml.in');
    if (at < 0) continue;
    const end = text.indexOf('\n--- a/', at + 1);
    execFileSync('patch', ['-s', '-p1', '-d', join(dir, D)], { input: end < 0 ? text.slice(at) : text.slice(at, end + 1) });
  }
  [units, prefixes, currencies, variables] = ['units', 'prefixes', 'currencies', 'variables'].map((f) => readFileSync(join(dir, D, 'data', f + '.xml.in'), 'utf8').replace(/<!--[\s\S]*?-->/g, ''));
} finally { rmSync(dir, { recursive: true, force: true }); }

// (the flags before a name: a an abbreviation, whose case counts; without it the case does not; c: its case counts, Sh, NG-443)
const namesOf = (xml) => Array.from(xml.matchAll(/<_?names[^>]*>([^<]*)</g)).flatMap((m) => m[1].split(',')).map((n) => /^(?:([^:]*):)?(.*)$/.exec(n.trim())).map((m) => ({ name: m[2], short: /a/.test(m[1] || '') || (/c/.test(m[1] || '') && m[2].length === 2), marks: (/o/.test(m[1] || '') ? '!' : '') + (/a/.test(m[1] || '') ? '=' : '') }));
const letters = (n, least) => new RegExp('^\\p{L}{' + least + ',}$', 'u').test(n), sorted = (l) => Array.from(new Set(l)).sort();
const single = [], whole = [], abbr = [], made = [];
for (const m of units.matchAll(/<(unit|builtin_unit)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
  const composite = /type="composite"/.test(m[2]);
  for (const { name, short } of namesOf(m[3])) {
    if (!short && letters(name, 3)) (composite ? whole : single).push(name.toLowerCase());
    if (short && composite && letters(name, 2)) made.push(name);
    if (short && !composite && (letters(name, 2) || /^[^\x00-\x7f]$/.test(name)) && /^\p{L}+$/u.test(name)) abbr.push(name);
  }
}
// (acre+: acre and acres)
const both = (l) => { const all = new Set(l); return sorted(l).filter((n) => !(n.endsWith('s') && all.has(n.slice(0, -1)))).map((n) => (all.has(n + 's') ? n + '+' : n)); };
// (whole names that a capital K and a unit would be too, whatever their case: KHR, KYD, kph)
const low = new Set(abbr.map((n) => n.toLowerCase())), kWhole = [units, currencies].flatMap(namesOf).map((n) => n.name.toLowerCase()).filter((n) => n[0] === 'k' && low.has(n.slice(1)));
// (no prefix before them: the money, by its codes and its names, and the short names of units made of others. PLN with a variable L of the user's was P · 3 · N, ksi with s k · 3 · i, NG-362)
const money = namesOf(currencies).filter((n) => letters(n.name, /^[a-z]+$/i.test(n.name) ? 3 : 2)), codes = money.filter((n) => n.short).map((n) => n.name).concat(made);
const pre = namesOf(prefixes);
// (the names with a line in them, those of one beginning together, light_hour+|minute+: speed_of_light, fl_oz, k_B; T_room and light_year are nobody's, D-184. !: not without the line, ata_pica; =: its case matters, mu_N)
// (not the units made of others, km_p_h, W_h: the engine takes those names apart itself)
const alone = units.replace(/<unit\b[^>]*type="composite"[^>]*>[\s\S]*?<\/unit>/g, '').replace(/a_0unit,?/g, '');
const lined = (xml) => { const all = xml.flatMap(namesOf).filter((x) => /^[\wµμ]+$/.test(x.name) && x.name.includes('_')), mark = new Map(all.map((x) => [x.name, x.marks])), by = new Map(); for (const n of both(all.map((x) => x.name))) { const at = n.indexOf('_') + 1; by.set(n.slice(0, at), (by.get(n.slice(0, at)) || []).concat(n.slice(at) + mark.get(n.replace('+', '')))); } return Array.from(by, ([a, l]) => a + l.join('|')); };
const wrap = (l) => { const out = []; let line = ''; for (const w of l) { if (line.length + w.length > 180) { out.push(line); line = ''; } line += (line ? ' ' : '') + w; } out.push(line); return out.map((x, i) => "'" + (i ? ' ' : '') + x + "'").join('\n  + '); };
const text = `// QCalc core: the names of the units and of the prefixes, as the engine has them. Made by core/tools/unit-table.mjs from libqalculate's data with the patches: not by hand.
const set = (s: string): ReadonlySet<string> => Object.freeze(new Set(s.split(' ').flatMap((n) => (n.endsWith('+') ? [n.slice(0, -1), n.slice(0, -1) + 's'] : [n]))));
// (acre+: acre and acres)
/** The long names (3 letters or more, whatever their case), but the currencies: a long prefix may stand before them (picosecond). */
export const LONG: ReadonlySet<string> = set(${wrap(both(single))});
/** The long names of units made of others: no prefix before them. (Not cucm, cuin, cum, recf, recm, which the engine takes apart.) */
export const COMPOSITE: ReadonlySet<string> = set(${wrap(both(whole.filter((n) => !single.includes(n) && !/^(?:cu(?:cm|in|m)|rec[fm])$/.test(n))))});
/** The short names that a short prefix may stand before (μBa, kpsi): letter for letter. One letter: only those that are not a to z. */
export const SHORT: ReadonlySet<string> = set(${wrap(sorted(abbr))});
/** The names that no prefix stands before and that are no long names above, letter for letter: the codes of the currencies, the short names of units made of others (ksi). */
export const FIXED: ReadonlySet<string> = set(${wrap(sorted(codes))});
/** The names of the currencies, whatever their case. */
export const MONEY: ReadonlySet<string> = set(${wrap(both(money.filter((n) => !n.short).map((n) => n.name.toLowerCase())))});
/** The names that begin with k and are no kilo-, though the rest is a unit: riel, Cayman dollar, km/h. */
export const K_WHOLE: ReadonlySet<string> = set(${wrap(sorted(kWhole))});
/** The names with a line in them, of the values, speed_of_light, k_B, and of the units, fl_oz (US_cup+|ft: US_cup, US_cups, US_ft); at the end !: not without the line; =: its case matters. */
export const LINED: readonly string[] = Object.freeze((${wrap(lined([variables, alone, currencies]))}).split(' ').flatMap((g) => { const at = g.indexOf('_') + 1; return g.slice(at).split('|').flatMap((n) => (n.includes('+') ? [n.replace('+', ''), n.replace('+', 's')] : [n])).map((n) => g.slice(0, at) + n); }));
export const LONG_PREFIXES: readonly string[] = Object.freeze([${sorted(pre.filter((p) => !p.short).map((p) => p.name)).map((p) => "'" + p + "'").join(', ')}]);
export const SHORT_PREFIXES: readonly string[] = Object.freeze([${sorted(pre.filter((p) => p.short).map((p) => p.name)).map((p) => "'" + p + "'").join(', ')}]);
`;
if (process.argv.includes('--check')) {
  if (readFileSync(OUT, 'utf8') !== text) { console.error('unit-table: core/src/units.ts is not what the engine\'s data give: node core/tools/unit-table.mjs, then npm run build:core and build:app'); process.exit(1); }
  console.log(JSON.stringify({ status: 'ok', long: new Set(single).size, composite: new Set(whole).size, short: new Set(abbr).size, prefixes: pre.length }));
} else { writeFileSync(OUT, text); console.log('wrote core/src/units.ts', text.length); }
