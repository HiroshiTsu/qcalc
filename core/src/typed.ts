// QCalc core: a tree (tree.ts) written as a person types it, for the field: what the textbook input shows there, goes to the history and is read again (2.2.1, S3 of
// handoff/plan/one-parser-221.md). As few brackets as the rules of tree.ts leave; and it is read back once: a text that would not mean the same is
// written with every bracket instead (write.ts), so that a rule missed here costs a bracket, never a value.
import { isUnitName, parse, other, properFraction, type Factor, type Tree } from './tree.ts';
import { forEngine, ordered } from './write.ts';
import { INFIX_NAMES, isBare, isPowered } from './functions.ts';
import { KEY_FIELDS, keysOf, own, ownFunction } from './symbols.ts';
import { LETTERS, LIMITS, isEngineUnit, lettersBefore } from './vars.ts';

const OPEN = '\uE000'; // (nothing typed yet)
const word = (c: string): boolean => /[\p{L}\p{N}_.]/u.test(c);
const isPlain = (n: Tree): boolean => n.k === 'num' || n.k === 'ref' || n.k === 'time'; // (± after it is of it alone)
// how strongly n binds where it stands: 9 one thing, 8 with ^ or !, 7 ±, 6 side by side, 5 with × ÷, 4 a sign, 3 a sum, 2 a relation, 1 logic, 0 the rest
function binds(n: Tree): number {
  switch (n.k) {
    case 'num': return /[eE][+\-−]/.test(n.text) && !/^0x/i.test(n.text) ? 5 : 9;
    case 'pow': return 8;
    case 'post': return /^!/.test(n.op) ? 8 : 7;
    case 'range': return n.op === '…' || isPlain(n.l) ? 7 : 5.5;
    case 'prod': return n.side ? 6 : 5;
    case 'neg': return 4;
    case 'sum': return 3;
    case 'rel': return 2;
    case 'logic': case 'bits': case 'not': return 1;
    case 'to': case 'where': case 'define': return 0;
    default: return 9;
  }
}
// how: short: without the variable of an ∫ over x; second: the variable of ∫, Σ, lim second, or last, as the engine has it; mark: \\x for an x that is the variable
type How = { readonly short?: boolean; readonly second?: boolean; readonly mark?: boolean };
function writer(how: How): (n: Tree) => string {
  const bound: string[] = []; // (the variables of the ∫, Σ, lim around: ∫ \t² d\t, so that no reader of the text takes t for the tonne)
  return write;
function write(n: Tree): string {
  const at = (least: number) => (x: Tree): string => (binds(x) < least || x.plus ? '(' + write(x) + ')' : write(x));
  const row = (l: readonly Tree[]): string => l.map(write).join(', ');
  // side by side: a space only where the two would run into one word or number; a number after a number, or brackets after a name, with a sign
  const beside = (a: string, b: string): string => {
    const l = a[a.length - 1], f = b[0];
    return a + (/[\d.]/.test(f) ? (/[\d.]/.test(l) ? ' × ' : word(l) ? ' ' : '') : f === '(' && word(l) && !/^[\d.]+$/.test(a) ? ' ' : /(?:^|[^\p{L}\p{N}_.])[1-9]\d*(?:\.\d+)?$/u.test(a) && /^(?![eE])\p{L}(?!\p{L}|\d)/u.test(b) ? '' : /0[xX][\dA-Fa-f]*$/.test(a) ? ' × ' : word(l) && (word(f) || f === '\\') ? ' ' : '') + b;
  };
  switch (n.k) {
    case 'num': return n.text;
    case 'text': case 'ref': case 'time': return n.text;
    case 'date': return n.text.replace(/"/g, '');
    case 'hole': return n.open ? OPEN : '□';
    case 'name': return ((n.as === 'unknown' && (how.mark || !/^[xyz]$/.test(n.name))) || bound.includes(n.name) ? '\\' : '') + n.name;
    case 'group': if (n.x.k === 'sum' && n.x.x.length > 1 && n.x.x.slice(1).every((t) => t.v.k === 'post' && (t.v.op === 'arcmin' || t.v.op === 'arcsec' || (t.v.op === '″' && binds(n.x) === 3)))) return n.x.x.map((t) => (t.v.k === 'post' ? write(t.v.x) + (t.v.bare ? '' : { arcmin: '′', arcsec: '″' }[t.v.op] || t.v.op) : write(t.v))).join('');
      return '(' + write(n.x) + ')';
    case 'list': return n.open ? row(n.x) : '(' + row(n.x) + ')';
    case 'matrix': return '[' + n.rows.map(row).join('; ') + ']';
    case 'pow': if (n.exp.k === 'name' && n.exp.as === 'word' && n.exp.name.length > 1 && !isUnitName(n.exp)) return at(9)(n.base) + '^(' + write(n.exp) + ')'; return at(9)(n.base) + '^' + at(n.exp.k === 'neg' && binds(n.exp.x) === 9 ? 4 : 9)(n.exp);
    case 'post': return at(n.op[0] === '!' && n.x.k !== 'post' ? 9 : n.x.k === 'post' ? 7 : 8)(n.x) + (n.bare ? '' : n.op === 'arcmin' ? '′' : n.op === 'arcsec' ? '″' : n.op);
    case 'range': if (n.op === '…') return at(9)(n.l) + '…' + at(9)(n.r); {
      // (after a number ± is of that number alone, after anything else of all that stands side by side, on both sides: tree.ts, NG-510)
      const per = (x: Tree): boolean => x.k === 'prod' && !x.side && x.x.slice(1).every((q) => q.op === '/' && isUnitName(q.v)) && binds(x.x[0].v) >= (x.x[0].v.k === 'neg' ? 4 : 6);
      const again = n.l.k === 'range' && n.l.op !== '…'; // (x ± 5 ± 2, a second ± of the same value: in brackets (x ± 5) ± 2 is x ± √29, NG-331)
      const tight = isPlain(n.l), l = again || per(n.l) ? write(n.l) : at(6)(n.l), r = !tight && per(n.l) && per(n.r) ? write(n.r) : at(tight ? 8 : 6)(n.r);
      const end = n.l.k === 'prod' ? n.l.x[n.l.x.length - 1].v : n.l;
      return (!tight && !again && /\d$/.test(l) && end.k !== 'pow' ? '(' + l + ')' : l) + ' ± ' + r + n.op.slice(1);
    }
    case 'neg': return '-' + at(5)(n.x);
    case 'prod': {
      const f = (q: Factor, i: number): string => (n.side && i + 1 < n.x.length && q.v.k === 'post' && q.v.op === '%' ? '(' + write(q.v) + ')' : at(q.op === '×' && !n.side ? (q.v.k === 'range' && i + 1 === n.x.length ? 5.5 : 6) : 7)(q.v)); // ((5%)x: 5%x is a remainder)
      const one = n.x[0].v, rest = one.k === 'prod' && !one.side && one.x.some((q) => /^(?:mod|rem)$/.test(q.op)); // ((7 mod 4)/2, so that it is not read as 7 mod (4/2))
      let s = n.side ? f(n.x[0], 0) : at(rest ? 7 : 5)(one);
      // (a quotient is one thing in the notation: (a/b) in brackets, but for the whole of it)
      for (const [i, q] of n.x.entries()) {
        if (!i) continue;
        if (n.side) { const t = f(q, i), pc = q.v.k === 'post' && /^[%‰‱]$/.test(q.v.op) && q.v.x.k === 'num' && n.x[i - 1].v.b !== q.v.a; const near = q.v.k === 'post' && /^[%‰‱]$/.test(q.v.op) && !pc && n.x[i - 1].v.b === q.v.a && n.x[i - 1].v.k === 'pow' && beside(s, t) !== s + t;
          s = near ? '(' + s + ')' + t : (pc && !/[\d.]$/.test(s)) || ofUnit(q.v) || besideOne(n.x[i - 1].v, q.v) ? s + ' ' + t : beside(s, t); continue; } // (near: 3 − erf^x(2)60%, right after it: 60% of the 3, not of erf(2)^x as with a space, NG-840) // (100 − ln(3) 10%: 10% of the ln 3, with the space; NG-811)
        const op = q.typed === '%' ? ' % ' : q.op === '/' ? '/' : q.op === '×' ? (ofUnit(q.v) ? '·' : '×') : ' ' + q.op + ' ';
        s += op + f(q, i);
      }
      return s;
    }
    case 'sum': return n.x.map((t) => (t.v.plus && t.v.k === 'post' && /^[%‰‱]$/.test(t.v.op) ? { sign: t.sign, v: { ...t.v, plus: undefined } as Tree } : t)).map((t, i) => (i ? (t.sign === '−' ? '-' : '+') : t.sign === '−' ? '-' : '') + (t.v.k === 'neg' && t.v.x.k === 'post' && t.v.x.op === '%' ? write(t.v) : at(i ? 5 : 4)(t.v))).join(''); // (100 + -10%: in brackets it is a number)
    case 'rel': { const l = at(3)(n.l); return l + (n.op === '=' && l.endsWith('!') ? ' = ' : n.asks ? '==' : n.op) + at(3)(n.r); } // (9! = 2, not 9 ≠ 2)
    case 'logic': return n.x.map((x, i) => { const q = n.x[i - 1]; return i && n.op === 'and' && x.k === 'rel' && q.k === 'rel' && (q.r === x.l || (q.r.a === x.l.a && x.l.b > x.l.a)) ? x.op + at(3)(x.r) : (i ? ' ' + n.op + ' ' : '') + at(2)(x); }).join('');
    case 'bits': return at(3)(n.l) + ' ' + n.op + ' ' + at(3)(n.r);
    case 'not': return (n.op === '~' || /^(?:rel|logic|not)$/.test(n.x.k === 'group' ? n.x.x.k : n.x.k) ? '¬(' : 'not (') + write(n.x.k === 'group' ? n.x.x : n.x) + ')'; // (¬x turns the bits of x over, not x is false or true)
    case 'to': return write(n.x) + ' to ' + n.to;
    case 'where': return write(n.x) + ' where ' + n.by.map(write).join(' and ');
    case 'define': return n.head + ' ' + write(n.x);
    case 'call': {
      const at0 = LIMITS[n.name], args = n.sure && how.second && at0 && n.args.length >= at0 + 2 ? [n.args[0], n.args[1 + at0]].concat(n.args.slice(1, 1 + at0), n.args.slice(2 + at0)) : n.sure && how.short && n.name === 'integrate' && (n.args[n.args.length - 1] as { name?: string }).name === 'x' ? n.args.slice(0, -1) : n.args;
      if (n.name === 'transpose' && args[0].k === 'matrix') return write(args[0]) + '^T';
      if (n.name === 'sqrt' || n.name === 'cbrt' || n.name === 'root4') return { sqrt: '√', cbrt: '∛', root4: '∜' }[n.name] + '(' + row(args) + ')';
      if (n.base !== undefined && isBare(n.name)) return 'log(' + row(args) + ', ' + n.base + ')';
      if (n.name === 'diff' && n.bare && n.args[1] && n.args[1].k === 'name') { const o = n.args[2] ? '^' + write(n.args[2]) : ''; return 'd' + o + '/d' + n.args[1].name + o + ' ' + write(n.args[0]); } // (d/dx x² + 1, read in two ways: as it stands)
      const v = n.name === 'diff' ? n.args[1] : n.sure && at0 ? n.args[at0 + 1] || n.args[1] : undefined;
      if (v && v.k === 'name' && /^[^xyzn]$/u.test(v.name)) {
        const w = args.map((x) => { if (x !== v && x !== n.args[0]) return write(x); bound.push(v.name); const s = write(x); bound.pop(); return s; });
        return n.name + '(' + w.join(', ') + ')';
      }
      return (n.inverse && isPowered(n.name) ? 'arc' : '') + n.name + '(' + row(args) + ')';
    }
  }
}
}
// (3 m of a value of where, or drawn upright: with its space, or it could be the m that has a value, NG-549)
const ofUnit = (n: Tree): boolean => (n.k === 'pow' ? ofUnit(n.base) : n.k === 'name' && !!n.unit);
// (1\frac12 of the notation, no brackets typed: 1 (1/2) with a space, which says how it was read (asks.ts, notices); in a book it is 1½, D-197)
const besideOne = (l: Tree, n: Tree): boolean => (n.k === 'pow' ? besideOne(l, n.base) : l.k === 'num' && /^\d+$/.test(l.text) && properFraction(n) !== '');
// what a tree means, as a text to compare: brackets around one thing, the kind of a product (3x, 3 × x) and the way a call is written are left out; a × b / c from
// the left. The same means the same value; not all that have the same value are the same here (x + y, y + x)
function meaning(n: Tree): string {
  const M = meaning, all = (l: readonly Tree[]): string => l.map(M).join(', ');
  const bare = (x: Tree): Tree => (x.k === 'group' ? bare(x.x) : x);
  const plain = (x: Tree): boolean => { const y = bare(x); return y.k !== 'prod' || y.x.every((q) => (!q.op || q.op === '×') && plain(q.v)); }; // (a × (b × c), but not a × (b / c))
  switch (n.k) {
    case 'group': return M(n.x);
    case 'num': return n.text.replace(/^\./, '0.'); // (.5 is written 0.5 for the engine)
    case 'name': return n.name === 'pi' ? 'π' : n.name;
    case 'text': case 'ref': case 'date': case 'time': return n.text;
    case 'hole': return '□';
    case 'prod': {
      // (from the left, one list: ((a / b) mod c) × d. The sign of −(a / b), mod c, is that of a: the same value)
      const out: { op: string; v: Tree }[] = [], go = (x: Tree, op: string): void => {
        const y = bare(x), z = y.k === 'neg' ? bare(y.x) : y;
        if (y.k === 'neg' && z.k === 'prod' && (op === '×' ? plain(z) : !op && z.x.every((q) => !/^(?:mod|rem)$/.test(q.op)))) z.x.forEach((q, i) => go(i ? q.v : { ...y, x: q.v }, i ? q.op : op));
        else if (y.k === 'prod' && (op === '' || (op === '×' && plain(y)))) y.x.forEach((q, i) => go(q.v, i ? q.op : op)); else out.push({ op, v: y });
      };
      n.x.forEach((q) => go(q.v, q.op));
      // (−a × b is −(a × b): the sign in front; not of a remainder)
      const f = out[0].v;
      if (f.k === 'neg' && out.every((q) => !q.op || q.op === '×' || q.op === '/')) return '−' + M({ ...n, side: false, x: [{ op: '' as const, v: f.x }, ...(out.slice(1) as Factor[])] });
      return '(' + out.map((q) => q.op + ' ' + M(q.v)).join(' ') + ')';
    }
    case 'sum': {
      const out: string[] = [], go = (x: Tree, sign: string): void => { const y = bare(x); if (y.k === 'sum' && !out.length && sign === '+') y.x.forEach((t) => go(t.v, t.sign)); else out.push(sign + M(y)); };
      n.x.forEach((t) => go(t.v, t.sign));
      return '(' + out.join(' ') + ')';
    }
    case 'neg': return '−' + M(n.x);
    case 'pow': return '(' + M(n.base) + ' ^ ' + M(n.exp) + ')';
    case 'post': return '(' + M(n.x) + n.op + ')';
    case 'range': case 'rel': case 'bits': return '(' + M(n.l) + ' ' + n.op + ' ' + M(n.r) + ')';
    case 'logic': return '(' + n.x.map(M).join(' ' + n.op + ' ') + ')';
    case 'not': return n.op + M(n.x);
    case 'list': return '(' + all(n.x) + ')';
    case 'matrix': return '[' + n.rows.map(all).join('; ') + ']';
    case 'to': return M(n.x) + ' to ' + n.to;
    case 'where': return M(n.x) + ' where ' + all(n.by);
    case 'define': return n.head.replace(/\s+/g, '') + M(n.x);
    case 'call': {
      // (f(2): the function f that is defined, or f × 2: the field has the same text for both)
      if (/^.$/u.test(n.name)) return M({ k: 'prod', side: true, x: [{ op: '', v: { k: 'name', name: n.name, as: 'word', a: n.a, b: n.b } }, { op: '×', v: n.args.length === 1 ? n.args[0] : { k: 'list', x: n.args, a: n.a, b: n.b } }], a: n.a, b: n.b });
      if (/^(?:mod|rem)$/.test(n.name) && n.args.length === 2) return M({ k: 'prod', side: false, x: [{ op: '', v: n.args[0] }, { op: n.name, v: n.args[1] }], a: n.a, b: n.b });
      const a = ordered(n.name, n.args, n.sure).map(M), f = ((n.inverse ? 'arc' : '') + n.name).replace(/^a(?:rc?)?(.+)$/, (s: string, b: string) => (isPowered(b) ? 'arc' + b : s));
      if (n.base !== undefined || f === 'log10' || f === 'log2') return 'log(' + a[0] + ', ' + (n.base || f.slice(3)) + ')';
      if (f === 'integrate') return f + '(' + [a[0], a[1] === undefined || a[1] === 'undefined' || a.length === 2 ? '' : a[1] + ', ' + a[2], (a.length === 2 ? a[1] : a[3]) || 'x'].join('; ') + ')';
      if (a.length < ({ sum: 4, product: 4, limit: 3, diff: 2 }[f] || 0)) a.push('x');
      if (f === 'diff' && a[2] === '1' && a.length === 3) a.pop();
      return f + '(' + a.join(', ') + ')';
    }
  }
}
/** Do two texts of the field mean the same expression? (not when one of them is not read) */
export function sameText(a: string, b: string): boolean {
  const x = parse(a, true), y = parse(b, true);
  return x.k !== 'other' && x.k !== 'refused' && y.k !== 'other' && y.k !== 'refused' && meaning(x) === meaning(y);
}
// the letters at the end of s, from where they begin: a name, with its digits (found from the end: the text may be long)
const nameAt = (s: string, end: number): number => { let i = end; while (i > 0) { const c = /[\uDC00-\uDFFF]/.test(s[i - 1]) && i > 1 ? 2 : 1; if (!/^[\p{L}\p{N}_]$/u.test(s.slice(i - c, i))) break; i -= c; } while (i < end && /^\p{N}/u.test(s.slice(i, i + 2))) i += /[\uD800-\uDBFF]/.test(s[i]) ? 2 : 1; return i; };
// what the keys of the page of symbols put in: the names before a bracket (min, trace, Re, Γ), and the words without one (arcmin, rad)
const KEYS = KEY_FIELDS.flatMap((f) => keysOf(f, { pins: [], recent: [] }, 'en')).map((k) => k.ins), KEY_NAMES: ReadonlySet<string> = new Set(KEYS.filter((t) => t.includes('(')).map((t) => t.slice(0, t.indexOf('('))));
const KEY_WORD = new RegExp('(?:^|[^\\p{L}_\\\\]|[xyzπ])(' + KEYS.filter((t) => /^\p{L}{2,}$/u.test(t)).concat('ans').join('|') + ')$', 'u');
// how many of the letters w before "(" are factors before the function's name: 1 of πsin; 0: all of w is the name
function factors(w: string): number {
  if (ownFunction(w) || KEY_NAMES.has(w)) return 0;
  for (let i = 1; i < w.length; i++) if (ownFunction(w.slice(i)) || (KEY_NAMES.has(w.slice(i)) && /^(?:[xyzπei]+|[xyzπ]*ans)$/.test(w.slice(0, i)))) return i;
  const m = /^[xyzπ]*ans(?=.)/.exec(w); // (ansln: ans and ln, not an and sln)
  if (m && lettersBefore(w.slice(m[0].length), '(') === 0) return m[0].length;
  return lettersBefore(w, '(');
}
/**
 * What ⌫ takes away at p of the field's text s, [from, to]: what one key put in, while nothing is typed in it; null: one character. (2.3.0, NG-155, NG-156, NG-158) Until then the
 * page took all the letters before "(" for the name of the function: ⌫ after 2 π sin took the π too, without a word, after ans ln everything; and it broke the fraction of a key
 * after a number, 5(□)/(□) → 5)/(□), whose rest it could not take away any more.
 */
export function erased(s: string, p: number): readonly [number, number] | null {
  const r = takenBack(s, p) || (/\p{L}$/u.test(s.slice(Math.max(0, p - 2), p)) ? [p - (/[\uDC00-\uDFFF]/.test(s[p - 1]) ? 2 : 1), p] as const : null);
  if (!r) return null;
  // (the space that keyBeside put before it: n sin(|) → n)
  const w = r[0] > 1 && s[r[0] - 1] === ' ' && /^[\p{L}√∛∜]/u.test(s.slice(r[0], r[0] + 2)) ? s.slice(nameAt(s, r[0] - 1), r[0] - 1) : '';
  return w && !INFIX_NAMES.includes(w) ? [r[0] - 1, r[1]] : r;
}
const PAIRS: Readonly<Record<string, string>> = { '|': '|', '‖': '‖', '⌊': '⌋', '⌈': '⌉', '[': ']', '{': '}', '(': ')' };
function takenBack(s: string, p: number): readonly [number, number] | null {
  const near = s.slice(Math.max(0, p - 12), p), z = s.slice(p, p + 200), c = s[p - 1] || '';
  // (the signs that a key puts in with their spaces, ⁻¹; ans, and the words of a key: 5 arcmin)
  const sign = /(?: (?:[^\s\p{L}\p{N}()]{1,2}|to|mod) |[,;] |⁻¹)$/u.exec(near), word = sign ? sign[0] : (KEY_WORD.exec(near) || ['', ''])[1];
  if (word) return [p - word.length, p];
  // (xʸ after a sign: □^(□), nothing typed yet)
  const pow = /^□?\^\(□?\)/.exec(z);
  if (pow && !/[\p{L}\p{N}_)\]!°%]$/u.test(near)) return [p, p + pow[0].length];
  if (c !== '(') return PAIRS[c] !== undefined && z[0] === PAIRS[c] ? [p - 1, p + 1] : null;
  const root = /[√∛∜]/.test(s[p - 2] || ''), a = root ? p - 2 : nameAt(s, p - 1), w = s.slice(a, p - 1), of = root ? 0 : factors(w), name = w.slice(of);
  // (brackets after a number, a sign, a letter or ans are no function's: a fraction, or a pair)
  if (!root && (!w || (/^(?:.|pi|[xyzπei]+|[xyzπ]*ans\d?)$/u.test(w) && !KEY_NAMES.has(w)) || own(w)) && !ownFunction(w)) {
    const over = /^□?\)\/\(□?\)/.exec(z);
    if (over) return [p - 1, p + over[0].length];
    // (the empty lower half: the upper one stays, in its brackets)
    if (/\)\/\($/.test(near) && /^□?\)/.test(z)) return [p - 2, p + (z[0] === '□' ? 2 : 1)];
    return z[0] === ')' ? [p - 1, p + 1] : null;
  }
  // ((2.2.0, QRF-71) with the function only its empty places: separators, spaces and □, and what the key itself put there, log(|, 2), diff(|, x, 2); what is typed after them stays,
  // 1+comb(, 123))
  const rest = /^(?:□\s*)?(?:[,;]\s*(?:□\s*)?)*\)/.exec(z) || (name === 'log' ? /^□?[,;] 2\)/ : name === 'diff' ? /^□?[,;] [xy](?:[,;] \d)?\)/ : /^(?!)/).exec(z);
  return rest ? [a + of, p + rest[0].length] : null;
}
/** How long the factors are at the start of letters typed in one go, before a word of two letters or more: 2 of "πxsq", 0 of "sq" (for the names suggested; NG-657). */
export function factorsFirst(w: string): number {
  const m = /^(?:ans|[πxyz])+(?=\p{L}{2,}$)/u.exec(w);
  return m ? m[0].length : 0;
}
/**
 * What a key puts in after the text before: with a space before it where the two would run into another word. (2.3.0, NG-157) The keys n and sin were "nsin(2)", nano · s · in for the
 * engine, a and sin asin, i and n the inch, and \\a and sin could not be read.
 */
export function keyBeside(before: string, text: string): string {
  if (!/^\\?\p{L}/u.test(text)) return text;
  if (/^[a-f]$/i.test(text) && /(?<![\p{L}\p{N}_])0x[\da-f]*$/iu.test(before)) return text; // (the next digit of 0xF: it was 0xF F, NG-166)
  const a = nameAt(before, before.length), w = before.slice(before[a - 1] === '\\' ? a - 1 : a);
  if (!w || w.length > 40 || text.length > 200) return text;
  const t = text.replace(/□/g, '1').replace(/\(\)/g, '(1)');
  return sameText(w + t, w + ' ' + t) ? text : ' ' + text;
}
/** (2.6.0, D-276) Is the sign between two values, typed at s, there already, with an empty place after it: gcd(48|, )? It is gone past, to that place: 1 to n characters. 0: no. It was a second one, gcd(48, 36, ), and no answer. */
export function slotThere(v: string, s: number | null, e: number | null, text: string): number {
  const c = text.trim();
  if (s === null || s !== e || (c !== ',' && c !== ';') || v[s] !== c || /(?:[(\[,;]|^)\s*$/.test(v.slice(0, s)) || (v.slice(0, s).split('"').length & 1) === 0) return 0;
  const m = /^[,;]\s*(?=[)\],;□])/.exec(v.slice(s, s + 40));
  return m ? m[0].length : 0;
}
/** Is a closing bracket typed at s (nothing selected: s = e) one that is there already? (2.3.1, D-195) A key as √ or sin puts its ")" after the caret; one typed there too was a second one, √(12)).
 *  Only when no bracket of the text waits for it: in (√(12) the ")" that is typed closes the first. In quotes it is a letter as any other. */
export function closesThere(v: string, s: number | null, e: number | null, text: string): boolean {
  if (s === null || s !== e || text.length !== 1 || !')]}'.includes(text) || v[s] !== text) return false;
  const open = '([{'[')]}'.indexOf(text)];
  let n = 0, quote = '';
  for (let i = 0; i < v.length; i++) {
    const c = v[i];
    if (i === s && quote) return false;
    if (quote) { if (c === quote) quote = ''; } else if (c === '"') quote = c; else if (c === open) n++; else if (c === text) n--;
  }
  return n <= 0;
}
/** The text of a tree for the field. Throws for one that has none. */
export function typedText(n: Tree): string {
  const first = writer({ short: true })(n), full = forEngine(n), want = meaning(n);
  // (not typed to its end: read back with a box where nothing is typed yet, and written without it: 2+, sin(), max(1,)
  const holes = /[□\uE000]/.test(first), done = (s: string): string => s.replace(/ ?\uE000/g, '').trim();
  const same = (s: string): boolean => {
    const back = parse(s.replace(/\uE000/g, '□'), holes);
    if (back.k === 'other' || back.k === 'refused') return false;
    // (f(x) = x², a definition when it is read again)
    return back.k === 'define' && n.k === 'rel' && n.op === '=' ? s.startsWith(back.head) && meaning(back.x) === meaning(n.r) : meaning(back) === want;
  };
  const told = parse(first);
  if (!holes && told.k === 'refused' && told.why === 'bars') return first; // (what can be read in two ways goes to the field as it was written, and is said there)
  // (2238 − 1 − 4 and 4697 / 1 / 3 with spaces: 2238-1-4 and 4697/1/3 are days)
  for (const s of [first, ...[{}, { second: true }, { mark: true }, { second: true, mark: true }].map((h) => writer(h)(n)), first.replace(/(\d)-(?=\d)/g, '$1 − ').replace(/(\d)\/(?=\d)/g, '$1 / '), typeof full === 'string' ? full : first]) if (same(s)) return done(s);
  if (holes) return done(first);
  // (a form the tree does not read, a conversion inside a bracket: as written; one that it reads as something else has no text)
  return /^(?:other|refused)$/.test(parse(first).k) ? first : other('no text that is read as this');
}
/** Does ×10ⁿ after t go on from a value that is no number typed: ans, π, (1+2), 5², 10%? After a digit it is the E of that number. */
export const afterValue = (t: string): boolean => /[\p{L})\]²³!%]\s*$/u.test(t);
/**
 * The value that a fraction made after it (÷ held, a/b) takes as its upper part (where it begins, and its text in brackets), or null: the number, or the brackets with the function or the root before them, with its power, and
 * ² ³ ! after it. It is the value that ÷ typed there divides: 6 × 12 the 12, 2^3 all of it, #12 the line. Not a name (x, km), a % (of what is before it) or the digits of a name (x2, 0xF). (2.5.0)
 */
export function fractionTop(before: string, comma = false): { readonly from: number; readonly text: string } | null {
  const a = topFrom(before, comma);
  if (a < 0) return null;
  const x = before.slice(a).trimEnd();
  let n = 0, one = x[0] === '(';
  for (let i = 0; one && i < x.length; i++) if (x[i] === '(') n++; else if (x[i] === ')' && --n === 0) one = i === x.length - 1;
  return { from: a, text: one ? x : '(' + x + ')' };
}
/**
 * The key ₙCᵣ or ₙPᵣ after the number of things, 10 ₙCᵣ 3, in the order it is said and written: what it puts in there (10 nCr), or null: the two places to fill in, as with nothing before it. Only a number typed
 * alone, which is what n nCr r is read for (symbols.ts). (2.6.0, NG-1402) It was 10comb(3, ), and no answer.
 */
export function chosenFrom(before: string, ins: string): string | null {
  const w = ins.startsWith('comb(') ? 'nCr' : ins.startsWith('perm(') ? 'nPr' : '';
  return w && /(?:^|[\s+−×÷*/(-])\d+\s*$/u.test(before) ? (/\s$/.test(before) ? '' : ' ') + w + ' ' : null;
}
// (1 234.5, 1,234.5 and 0.123 456 in groups, as tree.ts reads them; 1.2E−5 one number)
const digitsBack = (s: string, i: number): number => { while (i > 0 && s[i - 1]! >= '0' && s[i - 1]! <= '9') i--; return i; };
const digitsEnd = (s: string, i: number): number => { while (s[i]! >= '0' && s[i]! <= '9') i++; return i; };
const gapBack = (s: string, i: number): number => { while (i > 0 && ' \u00a0\u2009\u202f'.includes(s[i - 1]!)) i--; return i; };
/** The bracket that s ends in: '' none is open, '(', '[' a row of a matrix without a comma ([1 234), where a space parts two elements, or ',' one with. */
function openAt(s: string, comma: boolean): '' | '(' | '[' | ',' {
  let n = 0, one = true, row = true; // (one: no comma yet in the row; row: still in it, from its end)
  for (let i = s.length - 1; i >= 0; i--) {
    const c = s[i]!;
    if (c === ')' || c === ']') n++;
    else if ((c === '(' || c === '[') && n-- === 0) return c === '(' ? c : one ? c : ',';
    else if (n === 0 && row && c === (comma ? ';' : ',')) one = false;
    else if (n === 0 && c === ';') row = false;
  }
  return '';
}
/**
 * Where the number that ends at end begins, or −1: its digits in groups, its point, 5. and .5 too (each sign is looked at once: 20,000 digits before an x are nothing to try again and again). The same rule as in tree.ts ("groups"):
 * groups of three, after the point of one to three, too, and none in a row of a matrix, but a narrow space joins everywhere; no group with a comma in brackets. What stands so that no number is read there (12 3456) is none here either, never a part of it.
 */
function numberFrom(s: string, end: number, comma: boolean): number {
  const point = comma ? ',' : '.', open = openAt(s.slice(0, end), comma), row = open === '[';
  // the digits before e, with the groups before them: [where they begin, are all of three (the first aside), of three at most]
  const groups = (e: number): readonly [number, boolean, boolean] => {
    let a = digitsBack(s, e), three = true, few = true;
    for (let g = gapBack(s, a); a < e && g < a; g = gapBack(s, a)) {
      const b = digitsBack(s, g), narrow = /^[\u2009\u202f]+$/.test(s.slice(g, a));
      if (b === g || (row && !narrow) || s[b - 1] === '#') break;
      if (/[\p{L}_]/u.test(s[b - 1] || '')) return [a, false, false]; // (x2 345: the reader asks whether x · 2345 is meant)
      const n = digitsEnd(s, a) - a;
      if (!narrow && n !== 3) three = false;
      if (!narrow && n > 3) few = false;
      a = b;
    }
    return [a, three, few];
  };
  const [a, three, few] = groups(end), dot = s[a - 1] === point && s[a - 2] !== point;
  if (!dot && a < end && !three) return -1; // (12 3456)
  if (dot && !few) return -1; // (0.12 3456)
  const whole = dot || (a === end && s[end - 1] === point) ? (dot ? a - 1 : end - 1) : end;
  let [from, ok] = whole === end ? [a, true] : groups(whole);
  if (!ok) return -1;
  if (from === whole) return dot && a < end ? whole : -1;
  const sep = comma ? '.' : open ? '' : ','; // (max(900,500: two values, as everywhere in brackets)
  for (let len = digitsEnd(s, from) - from; len === 3 && sep && s[from - 1] === sep;) {
    const b = digitsBack(s, from - 1);
    len = from - 1 - b;
    if (len < 1) break;
    from = Math.max(b, from - 4); // (2514,840 is no number in groups: there is a digit before it, and who asks takes none)
  }
  return from;
}
/** The number at the end of a text, as it is written there; '': none. */
function numberAtEnd(s: string, comma: boolean): string {
  const d = digitsBack(s, s.length), e = '+-−'.includes(s[d - 1] || '?') ? d - 1 : d;
  const from = d < s.length && 'eEᴇ'.includes(s[e - 1] || '?') ? numberFrom(s, e - 1, comma) : -1, a = from >= 0 ? from : numberFrom(s, s.length, comma);
  return a < 0 ? '' : s.slice(a);
}
const unitAtEnd = (w: string): boolean => /^°[CF]$/.test(w) || isEngineUnit(w) || (w.length === 1 && LETTERS.unit.includes(w));
/** The last number of an expression, as [start, end): 345678 of 12 + 345678, without its sign, its unit (5 of 3 + 5 km/h) or %; 1.2E5 is one. null: it does not end with one (x2, #12, 0xF, 3), 5'). (2.5.0) */
export function lastNumber(text: string, comma = false): readonly [number, number] | null {
  let s = text.trimEnd();
  for (let k = 0; k < 9; k++) {
    // (from the end, each sign once: 1,200 spaces before a unit took half a second, ChatGPT 12-30)
    const end = s.length, e = /[²³]/.test(s[end - 1] || '') ? end - 1 : end;
    let a = e;
    while (a > 0 && /\p{L}/u.test(s[a - 1]!)) a--;
    if (a < e) { if (s[a - 1] === '°') a--; if (own(s.slice(a)) || !unitAtEnd(s.slice(a, e))) break; } else if (e === end && /[%°]/.test(s[end - 1] || '')) a = end - 1; else break;
    s = s.slice(0, a).trimEnd();
    if (/[/·⋅*]/.test(s[s.length - 1] || '')) s = s.slice(0, -1).trimEnd();
  }
  const m = numberAtEnd(s, comma), a = s.length - m.length;
  if (!m || /[\p{L}_\d#²³⁰¹⁴-⁹°'"″′:.]/u.test(s[a - 1] || '')) return null;
  return s[a - 1] === ',' && (comma || !openAt(s.slice(0, a), comma)) ? null : [a, s.length]; // (max(900,500: the 500; 1234,567 is no number)
}
function topFrom(before: string, comma: boolean): number {
  const s = before.trimEnd(), end = s.length;
  const one = (e: number): number => {
    let p = e;
    while (p > 0 && /[²³⁰¹⁴-⁹!]/.test(s[p - 1])) p--;
    if (s[p - 1] === ')') {
      let n = 0, a = p - 1;
      for (; a >= 0; a--) { if (s[a] === ')') n++; else if (s[a] === '(' && --n === 0) break; }
      if (a < 0) return -1;
      if (/[√∛∜]/.test(s[a - 1] || '')) return a - 1;
      const at = nameAt(s, a), w = at + factors(s.slice(at, a)), name = s.slice(w, a);
      return !name ? a : ownFunction(name) || (!own(name) && name.length > 1) ? w : a;
    }
    const m = numberAtEnd(s.slice(0, p), comma);
    if (!m) return -1;
    const a = p - m.length, b = s[a - 1] || '';
    if (b === '#') return a - 1;
    return /[\p{L}_\d²³⁰¹⁴-⁹°'"″′:]/u.test(b) ? -1 : a;
  };
  let a = one(end);
  for (let k = 0; a > 0 && s[a - 1] === '^' && k < 9; k++) {
    const b = one(a - 1);
    if (b >= 0) { a = b; continue; }
    const w = nameAt(s, a - 1);
    return w < a - 1 ? w : -1;
  }
  // (−2^… : the sign stays before the fraction; 2^−3 is no number of its own)
  return a > 1 && /[+\-−]/.test(s[a - 1]) && s[a - 2] === '^' ? -1 : a;
}
