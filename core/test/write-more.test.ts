// What the mutation test of write.ts left alive (2.3.0, 12-24): the functions of the user written out with their values, and what is said beside a text (a factorial too large, a sum to ∞).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine, type Said } from '../src/write.ts';
import { useDefined } from '../src/symbols.ts';

const FUNCTIONS: Readonly<Record<string, { sig: string; expr: string }>> = {
  f: { sig: 'f(a, t)', expr: 'diff(a x² t, x)' }, g: { sig: 'g(t)', expr: 'sum(k t, k, 1, 3)' }, p: { sig: 'p(x)', expr: 'integrate(x t, t, 0, x)' }, d: { sig: 'd(t)', expr: 'diff(t², t)' },
  q: { sig: 'q(t)', expr: 'diff(t², t, 2)' }, r: { sig: 'r(m)', expr: '2 m + 5 meter' }, u: { sig: 'u(x)', expr: 'limit(sin(t)/t, t, x)' }, s: { sig: 's(b)', expr: 'r(b) + d(b)' }
};
// the text for the engine, and what is said beside it (large, infinite)
const written = (t: string): readonly [string, string] => {
  const said: Said = { read: [], variable: [], large: false, infinite: false }, e = forEngine(parse(t) as Tree, said);
  return [String(e), said.large ? 'large' : said.infinite ? 'infinite' : ''];
};
test('WM1 a function whose variable is one of diff, a sum, an integral: its value is put in where it is one, and the variable stays; one without is asked by its name', () => {
  useDefined(() => ['m', 'rate'], (n) => n in FUNCTIONS, (n) => FUNCTIONS[n] || null, () => '5');
  try {
    for (const [t, want] of [
      ["f(2, 3)", "(diff((2)*(x^2)*(3), x))"],
      ["f(x, 3)", "(diff((x)*(\"x__\"^2)*(3), \"x__\", 1, x))"],
      ["g(4)", "(sum(\\k*(4), 1, 3, \\k))"],
      ["p(3)", "(integrate((3)*\\t, 0, 3, \\t))"],
      ["d(5)", "(diff(\\t^2, \\t, 1, 5))"],
      ["q(5)", "(diff(\\t^2, \\t, 2, 5))"],
      ["d(x)", "(diff(\\t^2, \\t, 1, x))"],
      ["r(3)", "r(3)"],
      ["u(0)", "(limit(sin(\\t)/\\t, 0, \\t))"],
      ["s(2)", "(r(2)+(diff(\\t^2, \\t, 1, 2)))"],
      ["s(m)", "(r(m__v)+(diff(\\t^2, \\t, 1, m__v)))"],
      ["d(5, 6)", "d(5, 6)"],
      ["2 d(3)!", "2*((diff(\\t^2, \\t, 1, 3))!)"],
      ["sin(d(2))", "sin((diff(\\t^2, \\t, 1, 2)))"]
    ] as const) assert.equal(written(t)[0], want, t);
  } finally { useDefined(null); }
});
test('WM2 the text, and what is said: a factorial of more than 8 digits, a sum or a product without an end', () => {
  for (const [t, want, said] of [
    ["100000000!", "100000000!", "large"],
    ["99999999!", "99999999!", ""],
    ["(1e8)!", "(1e8)!", "large"],
    ["(1e7)!", "(1e7)!", ""],
    ["0!", "0!", ""],
    ["00000000001!", "00000000001!", ""],
    ["10^8!", "10^(8!)", ""],
    ["(10^8)!", "(10^8)!", "large"],
    ["(10^7)!", "(10^7)!", ""],
    ["(2^8)!", "(2^8)!", ""],
    ["(10^12)!", "(10^12)!", "large"],
    ["factorial2(10^8)", "factorial2(10^8)", "large"],
    ["sum(1/k², k, 1, ∞)", "sum(1/(\\k^2), 1, ∞, \\k)", "infinite"],
    ["sum(1/k², k, 1, infinity)", "sum(1/(\\k^2), 1, infinity, \\k)", "infinite"],
    ["product(k, k, 1, inf)", "product(\\k, 1, ∞, \\k)", "infinite"],
    ["sum(k, k, 1, 9)", "sum(\\k, 1, 9, \\k)", ""],
    ["sum(k, k, 1, x)", "sum(\\k, 1, x, \\k)", ""],
    ["solve([1 2; 3 4], [5; 6])", "multisolve([1, 2; 3, 4], [5; 6])", ""],
    ["solve(x = 2, x)", "solve(x = 2, x)", ""],
    ["6/2(1+2)", "6/(2*(1+2))", ""],
    ["a mod b", "mod(a, b)", ""],
    ["5 cross 2", "cross(5, 2)", ""],
    ["[1 2] dot [3 4]", "dot([1, 2], [3, 4])", ""],
    ["5%", "5/(10^2)", ""],
    ["5‰", "5/(10^3)", ""],
    ["5‱", "5/(10^4)", ""],
    ["5'", "5*ft", ""],
    ["5″", "5*in", ""],
    ["sin 30 rad", "sin(30*rad)", ""],
    ["sin(rad)", "sin(rad)", ""],
    ["rad", "rad", ""],
    ["2 kasin(x)", "2*1000*asin(x)", ""],
    ["asinx", "asin(x)", ""]
  ] as const) assert.deepEqual(written(t), [want, said], t);
  useDefined(() => ['m']);
  try { for (const [t, want] of [['m := 3', 'm__v := 3'], ['save(5, m)', 'save(5, "m__v")'], ['save(5; "m")', 'save(5, "m__v")'], ['save(5, k)', 'save(5, k)']] as const) assert.equal(written(t)[0], want, t); } finally { useDefined(null); }
});
test('WM3 cis takes the angle in the unit that is set, of a matrix that of each value (S-20: cis([30 60]) was of radians with the degrees set)', () => {
  for (const [t, want] of [['cis(60)', '(1∠60)'], ['cis([30 60])', '[(1∠30), (1∠60)]'], ['cis([30, 60; 90, 0])^2', '[(1∠30), (1∠60); (1∠90), (1∠0)]^2'], ['cis(2 [30 60])', '(1∠(2*[30, 60]))']] as const) assert.equal(written(t)[0], want, t);
});
