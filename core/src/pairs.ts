// QCalc core: the two forms of a list, side by side (2.3.1, GZ-1). The engine works out the exact and the approximate form of solve() one after the other, and for a
// cubic with one rational root the two lists come in another order: [(2 − √(2))  (2 + √(2))  −1] ≈ [−1  0.585…  3.414…]. Read from the left that said 2 − √2 ≈ −1; the graph
// took them in pairs too (its zero at −1 was "2 − √2"), and element(ans, 1) was −1 where element(#1, 1) was 2 − √2. The approximate list is the engine's value (its ans): the
// exact one is put in its order here, where every answer comes in (answerForm). A list that cannot be read, or whose numbers do not go with each other one by one, stays.

type C = readonly [number, number];
const times = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const over = (a: C, b: C): C => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const root = (a: C): C => { const r = Math.hypot(a[0], a[1]), x = Math.sqrt((r + a[0]) / 2), y = Math.sqrt((r - a[0]) / 2); return [x, a[1] < 0 ? -y : y]; };

/** About how much an element is (numbers, i, + − × /, √, powers by a whole number, brackets), only to find its place; null: something else is in it. */
export function about(t: string): C | null {
  const s = t.replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-'); let i = 0, bad = false;
  const at = (c: string): boolean => (s[i] === c ? (i++, true) : false);
  const sum = (): C => { let v = product(); for (;;) { if (at('+')) { const b = product(); v = [v[0] + b[0], v[1] + b[1]]; } else if (at('-')) { const b = product(); v = [v[0] - b[0], v[1] - b[1]]; } else return v; } };
  const product = (): C => { let v = signed(); for (;;) { if (at('×')) v = times(v, signed()); else if (at('/')) v = over(v, signed()); else if (i < s.length && /[\d(√i]/.test(s[i]!)) v = times(v, power()); else return v; } };
  const signed = (): C => { if (!at('-')) return power(); const v = signed(); return [-v[0], -v[1]]; };
  const power = (): C => { let v = atom(); const m = /^(?:\^(\d{1,2})|([²³]))(?!\d)/.exec(s.slice(i)); if (m) { i += m[0].length; const n = m[1] ? Number(m[1]) : m[2] === '²' ? 2 : 3, b = v; v = [1, 0]; for (let k = 0; k < n; k++) v = times(v, b); } return v; }; // num-ok: count (an exponent)
  const atom = (): C => {
    if (at('√')) return root(atom());
    if (at('(')) { const v = sum(); if (!at(')')) bad = true; return v; }
    if (at('i')) return [0, 1];
    const m = /^\d+(?:\.\d+)?(?:E[+-]?\d+)?/.exec(s.slice(i)); if (!m) { bad = true; i = s.length; return [0, 0]; }
    i += m[0].length; return [Number(m[0]), 0]; // num-ok: index (only the place in the list; the text itself is shown)
  };
  const v = sum(); return bad || i < s.length || !isFinite(v[0]) || !isFinite(v[1]) ? null : v;
}

/** The elements of a list of one row, "[a  b  c]", or null. */
function row(t: string): string[] | null {
  const m = /^\[([^[\];]+)\]$/.exec(t.trim()); if (!m) return null;
  const e = m[1]!.trim().split(/ {2,}/); return e.length > 1 && e.length <= 40 && e.every((x) => x.length < 400) ? e : null;
}
/** The exact forms of a list in the order of its approximate one. */
export function sameOrder(t: string): string {
  const k = t.indexOf('] ≈ ['); if (k < 0 || t.length > 20000) return t;
  const near = row(t.slice(k + 4)), N = near && near.map(about); if (!near || !N || N.some((v) => !v) || near.some((x) => /[√/×^²³]/.test(x))) return t;
  // (as near as the digits of the list can say: as many for each as the longest of them has; a shorter one has zeros at its end, which are not shown)
  const digits = Math.min(14, Math.max(...near.map((x) => (x.match(/\d[\d.]*/g) || []).reduce((n, d) => Math.max(n, d.replace('.', '').replace(/^0+/, '').length), 1))));
  const goes = (a: C, j: number): boolean => { const w = N[j]!, size = Math.hypot(w[0], w[1]); return Math.hypot(a[0] - w[0], a[1] - w[1]) <= (size ? Math.pow(10, Math.floor(Math.log10(size)) + 1 - digits) : 1e-12); };
  const forms = t.slice(0, k + 1).split(' = ').map((f) => {
    const e = row(f), V = e && e.length === near.length ? e.map(about) : null; if (!e || !V || V.some((v) => !v) || V.every((v, j) => goes(v!, j))) return f;
    const to = near.map((_, j) => V.map((v, q) => (goes(v!, j) ? q : -1)).filter((q) => q >= 0));
    return to.every((q) => q.length === 1) && new Set(to.map((q) => q[0])).size === e.length ? '[' + to.map((q) => e[q[0]!]).join('  ') + ']' : f;
  });
  return forms.join(' = ') + t.slice(k + 1);
}
/** The exact text a line keeps for the next calculation (its input), a list, in the order of the answer shown, which is that of ans: element(#1, 1) is element(ans, 1). */
export function asShown(input: string, result: unknown): string {
  const near = String(result).split(/ [=≈] |^≈ /).pop()!; return row(input) && row(near) ? sameOrder(input + ' ≈ ' + near).slice(0, -3 - near.length) : input;
}
