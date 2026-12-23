// NG-9, NG-10 (2.2.1, fix/bars-nested-221): barsOf beside another reading of the same bars, which knows nothing of it: each bar is made to open or to close in
// every way (2 to the power of their number), each way is worked out by the small reader below, which takes it or not, and the values are compared.
//   BW1  one value whatever the way: the pairs of barsOf give it
//   BW2  more than one: refused (unclear; 2|-3|4|-5| too, NG-136), or the way with fewer bars that open right after a value and before a sign (a + counts twice) than all the ways of another value (|x|+2|y|)
// ("!", √ and ln are other functions here, so that each has a value for every number: which operand they take is asked, not their value)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { barsOf } from '../src/symbols.ts';

// the value of a text with ⟦ ⟧ for the bars; null: not an expression
function value(t: string, x: number): number | null {
  let i = 0;
  const bad = new Error('no'), sum = (): number => {
    let v = /[+-]/.test(t.charAt(i)) ? (t[i++] === '-' ? -term() : term()) : term();
    while (/[+-]/.test(t.charAt(i))) v = t[i++] === '-' ? v - term() : v + term();
    return v;
  };
  const term = (): number => { let v = factor(); for (;;) { if (t[i] === '·') { i++; v *= /[+-]/.test(t.charAt(i)) ? (t[i++] === '-' ? -factor() : factor()) : factor(); } else if (/[\dx(⟦√l]/.test(t.charAt(i))) v *= factor(); else return v; } };
  const power = (v: number): number => { while (t.startsWith('^2', i)) { i += 2; v *= v; } return v; };
  const factor = (): number => { let v = atom(); for (;;) { if (t.startsWith('^2', i)) v = power(v); else if (t[i] === '!') { i++; v = v * 1.37 + 0.11; } else return v; } };
  const atom = (): number => {
    const c = t.charAt(i);
    if (/\d/.test(c)) { i++; return Number(c); } // num-ok: a digit of the test
    if (c === 'x') { i++; return x; }
    // (√ and ln stand before a bar only: the absolute value with the powers after it)
    if (c === '√' || c === 'l') { i += c === 'l' ? 2 : 1; if (t[i] !== '⟦') throw bad; const v = power(atom()); return c === '√' ? v * 0.53 + 0.7 : v * 0.29 - 1.3; }
    if (c !== '(' && c !== '⟦') throw bad;
    i++;
    const v = sum();
    if (t[i] !== (c === '(' ? ')' : '⟧')) throw bad;
    i++;
    return c === '(' ? v : Math.abs(v);
  };
  try { const v = sum(); return i === t.length ? v : null; } catch (e) { return null; }
}
const XS = [1.7, -2.3];
const worth = (t: string): string | null => { const v = XS.map((x) => value(t, x)); return v[0] === null ? null : v.map((y) => (y as number).toPrecision(9)).join(' '); };
const signs = (t: string): number => Array.from(t.matchAll(/[\dx)!]⟦+([+-])/g)).reduce((n, m) => n + (m[1] === '+' ? 2 : 1), 0); // (a + twice: |2|+3|x| is |2| + 3·|x|)
let seed = 20261223;
const rnd = (n: number): number => { seed = Math.imul(seed ^ (seed >>> 15), 2246822519) + 1831565813 | 0; return (seed >>> 8) % n; };
const pick = (l: readonly string[]): string => l[rnd(l.length)];
// an expression with absolute values in one another, up to three deep, and numbers, brackets, "!", ^2, √ and ln before and after them
const some = (deep: number): string => {
  let t = pick(['', '', '', '-', '+']);
  for (let n = 1 + rnd(3); n > 0; n--) {
    const what = deep && rnd(5) < 3 ? pick(['', '', '', '√', 'ln']) + '|' + some(deep - 1) + '|' : deep && !rnd(6) ? '(' + some(deep - 1) + ')' : pick(['2', '3', 'x', 'x', '(2)', '3']);
    t += what + pick(['', '', '', '', '!', '^2']) + (n > 1 ? pick(['', '', '', '+', '-', '·', '·-']) : '');
  }
  return t;
};

test('BW1 BW2 the bars of texts made at random, beside every way they can pair', () => {
  let one = 0, more = 0, refused = 0, same = 0; // (same: refused, though both ways give one value, |2|3|4|: the core does not work them out)
  const seen = new Set<string>();
  while (seen.size < 12000) {
    const t = some(3), at = Array.from(t.matchAll(/\|/g), (m) => m.index);
    if (at.length < 4 || at.length > 8 || seen.has(t) || /\d\|\d\|\d/.test(t)) continue; // (5|3|1 is "or")
    seen.add(t);
    const least: number[] = []; // (of each way that is an expression, its signs)
    const ways = new Map<string, number>(); // (a value: the fewest signs right after an opening bar of the ways that give it)
    for (let k = 0; k < 1 << at.length; k++) {
      let up = 0, on = true;
      for (let b = 0; b < at.length && on; b++) { up += k >> b & 1 ? 1 : -1; on = up >= 0; }
      if (!on || up) continue;
      const u = Array.from(t); at.forEach((i, b) => { u[i] = k >> b & 1 ? '⟦' : '⟧'; });
      const way = u.join(''), v = worth(way);
      if (v !== null) least.push(signs(way));
      if (v !== null) ways.set(v, Math.min(signs(way), ways.get(v) ?? Infinity));
    }
    assert.ok(ways.size, t);
    const b = barsOf(t);
    if (b.unclear && /[\dx)!]\|\|.*\|\|[\dx(√l]/.test(t)) continue; // (2||x||3: "or" too, BR9)
    if (b.unclear) { refused++; least.sort((p, q) => p - q); assert.ok(least[1] - least[0] <= 1, t + ' refused, but one way is better'); if (ways.size === 1) same++; continue; } // (one more before a −: |−3|4|−5|, NG-136, NG-223)
    const u = Array.from(t); for (const p of b.pairs) { u[p.a] = '⟦'; u[p.b] = '⟧'; if (p.norm) { u[p.a + 1] = '⟦'; u[p.b - 1] = '⟧'; } }
    const got = worth(u.join(''));
    assert.ok(got !== null && ways.has(got), t + ' read ' + u.join(''));
    if (ways.size === 1) { one++; continue; }
    more++;
    for (const [v, n] of ways) if (v !== got) assert.ok(n > (ways.get(got) as number), t + ' read ' + u.join('') + ', another way is as good');
  }
  assert.ok(one > 3000 && more > 100 && refused > 100 && same < refused / 4, [one, more, refused, same].join(' '));
});
test('BW-NG138 a row of whole numbers with | between is "or" as a whole or not at all: 3|4|5|6| is 3·|4|·5·|6|; and beside an absolute value (NG-800)', () => {
  const at = (s: string): string => { const B = barsOf(s); return B.unclear ? 'two' : B.pairs.map((p) => p.a + '-' + p.b).join(' '); };
  for (const [s, want] of [['3|4|5|6|', '1-3 5-7'], ['3|4|5|6|7|8|', '1-3 5-7 9-11'], ['0x3|4|5|6|+1', '3-5 7-9'], ['3|4|5|x|', '1-3 5-7'], ['3|x|5|6|', '1-3 5-7'], ['3|4|x|6|', 'two'], ['3|4|5|6', ''], ['5|3|1', ''], ['5|3|1|2', ''],
    ['|-2|+5|3|1', 'two'], ['5|3|1+|x|', 'two'], ['|-2|+5|3|1+|-4|', 'two'], ['|-2|+5|3', '0-3'], ['|2x+5|3|1+x|', '0-5 7-11'], ['|x|+2|y|', '0-2 5-7']] as const) assert.equal(at(s), want, s);
});
