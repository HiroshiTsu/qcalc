// QCalc core: the words of the language that is chosen, for what is worked out every day (2.3.1, D-195): 15% de 200 → 15% of 200, 5 pulgadas a cm → 5 in to cm, 60 km por hora → 60 km/h,
// raíz cuadrada de 16 más 9 → √(16) + 9. The words are in a file of each language (app/assets/words-es.js), read with the texts of that language alone; here is only how they are put
// together. What has one reading is read; what may have two, or is a name of the user's, is left as it was typed, for the tree, which says which word it does not know (D-189).
import { jaNumber } from './spoken.ts';
import { givenNames, own, ownFunction } from './symbols.ts';
import { measureOf } from './measures.ts';
import { isUnit, parse } from './tree.ts';

/** The words of one language, each kind as "word word=what it is|…": ops: + − × ÷ ^ of (15% de 200) ofr (200의 15%) fold (2배) to (a cm) per (× or /, por) by (the same, but 5 per m² is the English of the tree) each (/, 60 km par h; × between two amounts, 5 m par 3 m) rate (/ always: 5 m pro 3 m, per 100 g) and (1 h y 30 min) what (nothing); lead: before their value; post: after it (√( and cbrt( go round it, 16의 제곱근);
 * units: as they are typed. digits: a language written without spaces between its words, 5인치를 cm로, and its signs of large numbers, 만=万. */
export type LocalWords = { readonly ops: string; readonly lead: string; readonly post: string; readonly units: string; readonly digits?: string };
type Kind = 'op' | 'lead' | 'post' | 'unit';
type Tok = { readonly k: Kind | 'num' | 'name' | 'sign'; readonly v: string; readonly sp: boolean; readonly local?: boolean };
let words: ReadonlyMap<string, readonly [Kind, string]> | null = null, most = 1, glued: ReadonlyMap<string, string> | null = null, big = /(?!)/uy;
/** The words of the language that is chosen; null: English and Japanese, whose words spoken.ts has. */
export function useWords(t: LocalWords | null | undefined): void {
  words = null; glued = null; most = 1;
  if (!t) return;
  const m = new Map<string, readonly [Kind, string]>();
  for (const [k, l] of [['unit', t.units], ['post', t.post], ['lead', t.lead], ['op', t.ops]] as [Kind, string][]) for (const p of l.split('|')) {
    const i = p.lastIndexOf('=');
    for (const w of p.slice(0, i).split(',')) { m.set(w, [k, p.slice(i + 1)]); most = Math.max(most, t.digits === undefined ? w.split(' ').length : w.length); }
  }
  // (the English of the tree where celsius is a word of the table too: 5 degrees celsius, R-05)
  if (t.digits === undefined) for (const w of ['celsius', 'fahrenheit']) for (const d of ['degree ', 'degrees ']) if (m.has(w)) m.set(d + w, m.get(w)!);
  words = m;
  if (t.digits === undefined) return;
  glued = new Map(t.digits.split('|').filter(Boolean).map((p) => p.split('=') as [string, string]));
  const c = Array.from(glued.keys()).join('') + '百千万億兆', small = '〇一二三四五六七八九十';
  big = new RegExp(`(?:\\d+(?:\\.\\d+)?|[${small}]+)[${c}][\\d${small}${c}]*(?: \\d+[${c}]*)*|[${small}百千]+`, 'uy');
}
const mine = (w: string): boolean => own(w) || ownFunction(w); // (más(x) := x + 1 too)
// the longest of the words that t begins with at i: raíz cuadrada de before raíz
function wordsAt(t: string, i: number): { readonly n: number; readonly is: readonly [Kind, string] } | null {
  if (glued) {
    for (let j = Math.min(t.length, i + most * 2); j > i; j--) {
      const w = t.slice(i, j), is = w.endsWith(' ') ? undefined : words!.get(w.replace(/ /g, '').toLowerCase());
      if (is && !(/[a-z]$/i.test(w) && /^[a-z]/i.test(t.slice(j)))) return mine(w) ? null : { n: j - i, is };
    }
    return null;
  }
  const ends: number[] = [], re = /[\p{L}\p{M}]+(?: |(?![\p{L}\p{M}\p{N}_]))/uy;
  re.lastIndex = i;
  for (let m; ends.length < most && (m = re.exec(t)); ) { ends.push(m.index + m[0].trimEnd().length); if (!m[0].endsWith(' ')) break; }
  for (; ends.length; ends.pop()) {
    const w = t.slice(i, ends[ends.length - 1]), is = words!.get(w.length > 1 ? w.toLowerCase() : w); // (3 km y 2 m, not 3 km Y 2 m)
    if (is) return w.split(' ').some(mine) ? null : { n: w.length, is };
  }
  return null;
}
function tokens(t: string): Tok[] | null {
  const out: Tok[] = [], re = glued ? /(\d+(?:\.\d+)?(?:E[+−-]?\d+)?|\.\d+)|([A-Za-zµμΩπ_\\#°][A-Za-zµμΩ\d_]*[²³]?)|[^]/uy : /(\d+(?:\.\d+)?(?:E[+−-]?\d+)?|\.\d+)|([\p{L}_\\#µ°][\p{L}\p{M}\p{N}_]*)|[^]/uy;
  let sp = false;
  for (let i = 0; i < t.length; ) {
    if (/[ \u00a0]/.test(t[i])) { sp = true; i++; continue; }
    big.lastIndex = i;
    const w = /\p{L}/u.test(t[i]) ? wordsAt(t, i) : null;
    const n = !w && glued && big.exec(t), v = n ? jaNumber(n[0].replace(/ /g, '').replace(/[^\d.]/g, (c) => glued!.get(c) || c)) : '';
    if (n && v) { out.push({ k: 'num', v, sp, local: !/^\d+$/.test(n[0]) }); i += n[0].length; sp = false; continue; }
    if (w) { out.push({ k: w.is[0], v: w.is[1], sp, local: true }); i += w.n; } else {
      re.lastIndex = i;
      const m = re.exec(t)!;
      if (glued && !m[1] && !m[2] && /\p{L}/u.test(m[0])) return null; // (a word that is not in the table)
      out.push({ k: m[1] ? 'num' : m[2] ? ((isUnit(m[2]) && !own(m[2])) || /^°[CF]$/.test(m[2]) ? 'unit' : 'name') : 'sign', v: m[0], sp }); i += m[0].length;
    }
    sp = false;
  }
  return out;
}
/** The expression that t is in the words of the language, as it is typed in signs; '' when there is none of them in it, or they can be read in two ways. names: those of a note. */
export function localExpr(t: string, names: readonly string[] = []): string {
  if (!words || t.length > 300 || /["'\\]/.test(t) || !(glued ? /[^\x00-\x7f]/ : /\p{L}{2}|\p{L} /u).test(t)) return '';
  if (glued && (Array.from(givenNames()).some((n) => /[^\x00-\x7f]/.test(n) && t.includes(n)) || Array.from(t.matchAll(/([^\x00-\x7f]+)\(/g)).some((m) => Array.from(m[1]).some((_, i, l) => ownFunction(l.slice(i).join('')))))) return '';
  const l = tokens(t.replace(/[¿?？]/g, ' ').trim());
  // (ans is the answer before, in every language: it is the years of French only in 2 ans en jours and 3 ans et 6 mois; 5 + 2, then ans × 2 was 2 years, R-04)
  if (l) l.forEach((x, i) => { const n = l[i + 1]; if (x.v === 'ans' && x.local) l[i] = l[i - 1] && l[i - 1].k === 'num' && n && n.local && /^(?:to|and)$/.test(n.v) ? { ...x, v: 'year' } : { k: 'name', v: 'ans', sp: x.sp }; });
  if (!l || !l.some((x) => x.local) || names.some((n) => t.split(/[^\p{L}\p{N}_]+/u).includes(n))) return '';
  let out = '', told = false, from = 0; // (from: where the last value begins)
  const value = (x: Tok | undefined): boolean => !!x && (x.k === 'num' || x.k === 'name' || x.k === 'lead' || (x.k === 'sign' && /[(√−-]/.test(x.v))), ended = (x: Tok | undefined): boolean => !!x && (/^(?:num|name|unit|post)$/.test(x.k) || /[)%²³°!]/.test(x.v));
  const put = (s: string, sp = true): void => { out += (sp && out && !/[(√ /]$/.test(out) ? ' ' : '') + s; };
  // (the value of raíz de, seno de: a number, a name, or what is in brackets; with its degrees)
  const operand = (i: number): number => {
    if (!l[i]) return -1;
    if (l[i].v === '(') { let d = 0; for (let j = i; j < l.length; j++) if (l[j].v === '(') d++; else if (l[j].v === ')' && !--d) return j; return -1; }
    if (l[i].k === 'lead') return operand(i + 1);
    if (l[i].k !== 'num' && l[i].k !== 'name') return -1;
    return l[i + 1] && l[i + 1].k === 'unit' ? (l[i + 1].v === 'deg' ? i + 1 : -1) : i;
  };
  // (5 m por 3 m and 60 km/h por 2 h are products; 250 kcal por 100 g, 90 km por 2 h may be a rate: asked, as 5 by 3 is, R-06)
  const times = (i: number): string => { const a = l[i - 1], b = l[i + 2], unit = (x: Tok): string => { const n = parse('1 ' + x.v); return (n.k !== 'refused' && n.k !== 'other' && measureOf(n)) || x.v; }; return a.k === 'unit' && l[i + 1].k === 'num' && b && b.k === 'unit' && !(l[i - 2] && l[i - 2].v === '/') && !(i > 2 && l[i - 2].local && /^(?:per|each|rate|by)$/.test(l[i - 2].v)) && unit(a) !== unit(b) ? 'by' : '×'; };
  const shut: number[] = [], per = new Set<number>(); // (where the brackets that were opened end)
  for (let i = 0; i < l.length; i++) {
    const x = l[i], a = l[i - 1], b = l[i + 1], sp = x.sp || (!!a && !!a.local && a.k === 'op');
    if (x.local && x.v !== 'what' && x.v !== 'to' && x.k !== 'unit') told = true; // (5 m a cm: the tree reads it)
    if (x.k === 'num' || x.k === 'name') { put('', sp); from = out.length; }
    if (x.k === 'num' && x.local) { told = true; out += x.v; }
    else if (!x.local) put(x.v, sp && x.k !== 'num' && x.k !== 'name');
    else if (x.k === 'unit') { if (b && b.k === 'num' && !(a && a.k === 'num')) return ''; told = true; // (攝氏25度)
      put(x.v, !(a && a.v === '/')); }
    else if (x.k === 'post' && x.v.endsWith('(')) { if (!a || a.k !== 'num') return ''; out = out.slice(0, from) + x.v + out.slice(from) + ')'; }
    else if (x.k === 'post') { if (!ended(a) || (b && (b.v === '(' || b.k === 'num'))) return ''; // (2factorial(x), 2 cube 3)
      put(x.v, false); }
    else if (x.k === 'lead') { const e = operand(i + 1); if (e < 0) return ''; if (x.v === '%') per.add(e); else put(x.v); if (x.v.endsWith('(')) shut.push(e); } // (百分之15)
    else if (x.v === 'what') { if (i && !(glued && i === l.length - 1)) return ''; }
    else if (x.v === 'fold') { if (!a || a.k !== 'num' || !l[i - 2] || l[i - 2].v !== 'ofr') return ''; }
    else if (x.v === 'ofr') { if (!ended(a) || !b || !((b.k === 'num' && l[i + 2] && /^(?:%|fold)$/.test(l[i + 2].v)) || (b.k === 'lead' && b.v === '%'))) return ''; put('×'); } // (200의 15%, 200的百分之15, 3의 2배)
    else if (x.v === 'of') { if (!a || !value(b) || !(a.v === '%' || (a.k === 'num' && l[i - 2] && l[i - 2].v === '/' && l[i - 3] && l[i - 3].k === 'num' && !(l[i - 4] && l[i - 4].v !== '+')))) return ''; put('of'); }
    else if (x.v === 'to') { if (!a || !(a.k === 'unit' || /^(?:\)|\^[23])$/.test(a.v) || /^[A-Z]{3}$/.test(a.v)) || !b || !(b.k === 'unit' || /^[A-Z]{3}$|^[°€$£¥]/.test(b.v))) return ''; put('to'); }
    else if (x.v === 'per' || x.v === 'by') { if (!ended(a) || !b || (x.v === 'by' && b.k === 'name')) return ''; if (value(b)) put(times(i)); else if (b.k === 'unit' && a.k !== 'num') put('/', false); else return ''; }
    else if (x.v === 'each') { if (!a || a.k !== 'unit' || !b) return ''; if (b.k === 'unit') put('/', false); else if (b.k === 'num' && l[i + 2] && l[i + 2].k === 'unit') put(times(i)); else return ''; }
    else if (x.v === 'rate') { if (!a || !(a.k === 'unit' || /^[°€$£¥]$/.test(a.v)) || !b || !(b.k === 'unit' || (b.k === 'num' && l[i + 2] && l[i + 2].k === 'unit'))) return ''; put('/', false); if (b.k === 'num') { put('(', false); shut.push(i + 2); } }
    else if (x.v === 'and') { if (!a || a.k !== 'unit' || !b || b.k !== 'num' || !l[i + 2] || l[i + 2].k !== 'unit') return ''; put('+'); }
    else if (x.v === '^') { if (!ended(a) || !value(b)) return ''; put('^', false); if (b.v !== '(') { put('(', false); shut.push(i + 1 + (/[−-]/.test(b.v) ? 1 : 0)); } }
    else { if (!value(b) || (!ended(a) && x.v !== '−')) return ''; put(x.v); }
    if (per.has(i)) out += '%';
    while (shut.length && shut[shut.length - 1] === i) { out += ')'; shut.pop(); }
  }
  return told && !shut.length ? out : '';
}
