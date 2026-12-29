// A variable with the name of a unit or a constant has a name of its own in the engine (NG-844): the text for the engine, and what is read again of an answer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { constantIn, lettersAt, spread } from '../src/asks.ts';
import { parse, type Tree } from '../src/tree.ts';
import { SPELT } from '../src/functions.ts';
import { readTeX } from '../src/texread.ts';
import { forEngine } from '../src/write.ts';
import { decidedNames, definitionRead, engineName, isPair, namesIn, ownTyped, unitsKept } from '../src/vars.ts';
import { givenNames, ownAs, ownBody, ownFunction, ownValue, useDefined } from '../src/symbols.ts';

const sent = (t: string): unknown => forEngine(parse(t) as Tree);
const all = (names: string[], rows: Record<string, string>, as?: (n: string) => string | undefined): void => {
  useDefined(() => names, undefined, undefined, undefined, as);
  try { for (const [t, want] of Object.entries(rows)) assert.equal(sent(t), want, t); } finally { useDefined(null); }
};
test('ON1 the variable by its name in the engine, the unit written with it as it is', () => {
  all(['m', 'g', 'rate'], { 'm c^2': 'm__v*(c^2)', 'mc²': 'm__v*(c^2)', '5 km': '5*km', '5 cm to m': '(5*cm) to m', '5 kg': '5*kg', '5 m': '5*m__v', 'mx': 'm__v*x', 'mg': 'm__v*g__v', '5 mg': '5*mg', '2 rate': '2*rate', 'solve(m x = 6, m)': 'solve((\\m*x) = 6, \\m)', 'sin m': 'sin(m__v)' });
  all(['h'], { '2 kWh': '2*(kW*h)', '5 mAh': '5*(mA*h)', '3h': '3*h__v' });
  all([], { 'm := 5 kg': 'm__v := 5*kg', 'm = 3': 'm__v = 3', 'rate := 2': 'rate := 2', 'save(3, "m")': 'save(3, "m__v")', '5 m': '5*m', 'x where m = 3': 'x where \\m = 3' });
});
test('ON2 a name that the engine has as it is (kept by a version before) stays', () => {
  all(['m'], { '2m': '2*m', 'm := 4': 'm := 4' }, (n) => (n === 'm' ? 'm' : undefined));
});
test('ON3 a text of the engine read again: the names as typed, the units apart from them', () => {
  assert.deepEqual([engineName('m'), engineName('rate'), engineName('c'), ownTyped('2 × m__v + rate__v1')], ['m__v', 'rate', 'c__v', '2 × m + rate__v1']);
  useDefined(() => ['m', 'a']);
  try {
    assert.deepEqual(['5 m', '5 mm', '5 km', '2 a__v + 3 a', '5 kg·m/s²', '3'].map(unitsKept), ['5 meter', '5 millimeter', '5 km', '2 a + 3 ares', '5 kg·meter/s²', '3']);
    assert.equal(sent('2 m__v'), '2*m__v');
  } finally { useDefined(null); }
  assert.equal(unitsKept('2 a__v'), '2 a__v'); // (the variable gone: said by the engine, not read as the unit)
});
test('ON-B a function written out keeps the names of its arguments: the x1 of K(x1) := ½x1 × c is no x · 1 (NG-574)', () => {
  const F: Record<string, { sig: string; expr: string }> = { K: { sig: 'K(x1)', expr: '½x1 × c' }, F: { sig: 'F(tax, ma)', expr: 'bma' }, G: { sig: 'G(x12, v0)', expr: '2mx12 + v0' }, L: { sig: 'L(c, b)', expr: '2Lb c' } };
  useDefined(() => ['c', 'b', 'm', 'L'], (n) => n in F, (n) => F[n] || null);
  try { for (const [t, want] of Object.entries({ 'K(5)': '(((1/2)*(5))*c__v)', 'F(4, 9)': '(b__v*(9))', 'G(6, 4)': '((2*m__v*(6))+(4))' })) assert.equal(sent(t), want, t); } finally { useDefined(null); }
});
test('ON4 a definition of the engine read again: m__v is m, and the unit m beside it by its long name; \\m and the other names as they are', () => {
  const of = (t: string): string => definitionRead(t, new Set(['m', 'rate']));
  assert.deepEqual(['2 m__v + 5 m', '\\m + m', '\\m__v', 'rate m', '3 s + 2 km', '5 × 4'].map(of), ['2 m + 5 meter', '\\m + meter', '\\m__v', 'rate meter', '3 s + 2 km', '5 × 4']);
  assert.equal(definitionRead('2 m__v + 5 m', new Set()), '2 m__v + 5 m');
});
test('ON5 which names have another one in the engine: a unit, by its short or its long name, a constant, α, and (2.3.1: the word after "to" is the unit) money, a unit with a prefix, a pair, a name with a line', () => {
  assert.deepEqual(['m', 'c', 'α', 'meter', 'Meter', 'golden', 'fl_oz', 'UK_gal', 'USD', 'min', 'x', 'kg', 'km', 'ab', 'kWh', 'pi', 'rate', 'q1', 'price'].map(engineName), ['m__v', 'c__v', 'α__v', 'meter__v', 'Meter__v', 'golden__v', 'fl_oz__v', 'UK_gal__v', 'USD__v', 'min__v', 'x', 'kg__v', 'km__v', 'ab__v', 'kWh__v', 'pi', 'rate', 'q1', 'price']);
  assert.deepEqual(['kWh', 'mAh', 'VA', 'kW', 'Whx'].map(isPair), [true, true, true, false, false]);
});
test('ON6 the letters run on in a word, as factors by their names in the engine; a unit, a name of the user\'s, a function stay', () => {
  const of = (names: string[], w: string): string => { useDefined(() => names); try { const n = parse(w); return n.k === 'refused' || n.k === 'other' ? n.why : String(forEngine(n)); } finally { useDefined(null); } }; // (the tree cuts them itself, D-189; until 2.3.0 write.ts did)
  const own = ['m', 'a', 'c', 'b'];
  for (const [w, want] of Object.entries({ mx: 'm__v*x', xm: 'x*m__v', xmx: 'x*m__v*x', mxm: 'm__v*x*m__v', cxm: 'c__v*x*m__v', mc: 'm__v*c__v', sinm: 'sin(m__v)', ansb: 'ans*b__v', ans2m: 'ans2*m__v', ansmx: 'ans*m__v*x', m: 'm__v', ma: 'm__v*a__v', km: 'km', xy: 'x*y', ansx: 'ans*x', kg: 'kg', answer: 'word' })) assert.equal(of(own, w), want, w);
  assert.equal(of(['x1', 'm', 'c'], 'x1mc'), 'x1*m__v*c__v');
  assert.equal(of(['m', 'mx'], 'mx'), 'mx'); assert.equal(of(['k', 'W', 'h'], 'kWh'), 'k*W__v*h__v'); assert.equal(of(['x', 'y'], 'xy'), 'x*y'); assert.equal(of(['W', 'h'], 'kWh'), '(kW*h)');
});
test('ON7 an answer read again: a letter after \\, a word of letters that all are the user\'s, prefixes; without a name that is a unit nothing changes', () => {
  const of = (names: string[], t: string): string => { useDefined(() => names); try { return unitsKept(t); } finally { useDefined(null); } };
  const own = ['m', 'a', 'k', 'g', 'kg'];
  for (const [t, want] of Object.entries({ 'm__v': 'm', 'q__v + 2 m': 'q__v + 2 meter', '\\m + m': '\\m + meter', '5 mm': '5 millimeter', '5 am': '5 attometer', '5 cm': '5 cm', '5 kg': '5 kilogram', 'x m': 'x meter', '"m" + 2 m': '"m" + 2 meter', '5 × m__v': '5 × m' })) assert.equal(of(own, t), want, t);
  assert.equal(of(['rate'], '5 m + rate__v'), '5 m + rate'); assert.equal(of(['rate'], '5 m'), '5 m'); assert.equal(of([], '5 m'), '5 m');
});
test('ON8 where the one-letter names stand in a word: all of it, or run on with other letters; the unit of a number is none', () => {
  const at = (w: string, names: string[], value?: boolean): string => namesIn(w, names, '', value).map((p) => p.name + p.at).join(' ');
  assert.deepEqual([at('xy', ['x', 'y']), at('yx', ['x', 'y']), at('xy', ['x', 'rate', 'y']), at('x', ['x']), at('ma', ['m', 'a']), at('ma', ['m', 'a'], true), at('sin', ['s', 'i', 'n']), at('axa', ['a']), at('zax', ['x', 'a', 'z'], true), at('sinx', ['x']), at('ab', ['a', 'rate']), at('axb', ['b', 'a'])],
    ['x0 y1', 'y0 x1', 'x0 y1', 'x0', 'm0 a1', '', '', 'a0 a2', 'z0 a1 x2', 'x3', '', 'a0 b2']);
  useDefined(() => ['xy']); try { assert.equal(at('xy', ['x', 'y']), ''); } finally { useDefined(null); }
});
test('ON9 the letters for the sliders, with their places; not a function\'s before a bracket, two others together are a word', () => {
  const at = (t: string): string => lettersAt(t).map((l) => l.name + l.a + '-' + l.b).join(' ');
  for (const [t, want] of Object.entries({ 'ax + b': 'a0-1 x1-2 b5-6', 'sin(a)x': 'a4-5 x6-7', 'axa': 'a0-1 x1-2 a2-3', '2kx': 'k1-2 x2-3', 'θa': 'a1-2', 'ab': '', 'xk(2)': 'x0-1', 'abx': '', 'k(x+1)': 'x2-3', '2xa (3)': 'x1-2', 'a = 2x': 'a0-1 x5-6', 'x(3)a': 'a4-5' })) assert.equal(at(t), want, t);
});
test('ON10 the names that an expression decides: the variable alone at its start too; a word of them before = is a product', () => {
  assert.deepEqual(['x + integrate(x^2, x)', 'ab = integrate(x, ab) where a = 1, b = 2', 'ab ab = integrate(x, ab) where a = 1, b = 2'].map((t) => decidedNames(t)), [['x'], ['a', 'b'], ['a', 'b']]);
});
test('ON11 a value of the user\'s with an uncertainty: of 9 digits right it is one, of 10 no more; an interval too', () => {
  const of = (v: string): boolean => { useDefined(() => ['a'], () => false, () => null, () => v); try { return spread('2 a'); } finally { useDefined(null); } };
  assert.deepEqual(['1234567891±1', '12345678901±1', 'interval(1, 2)', '5'].map(of), [true, false, true, false]);
});
test('ON12 the constant C: an integral with both limits has none (three values, NG-738)', () => {
  assert.deepEqual(['integrate(x, 0)', 'integrate(x, 0, 1)', 'integrate(x, 0, 1, x)', 'integrate(x, undefined, undefined)'].map(constantIn), [true, false, false, true]);
});
test('ON13 nothing told of the names: a new name by the rule; the user\'s functions and values are forgotten with them', () => {
  assert.equal(ownAs('m'), undefined);
  useDefined(() => ['m'], (n) => n === 'f', () => ({ sig: 'f(x)', expr: 'x' }), () => '5', (n) => (n === 'm' ? 'm' : undefined));
  assert.deepEqual([ownAs('m'), ownAs('x'), ownFunction('f'), ownValue('m'), ownBody('f')!.expr], ['m', undefined, true, '5', 'x']);
  useDefined(null); assert.deepEqual([ownAs('m'), ownFunction('f'), ownValue('m'), ownBody('f'), Array.from(givenNames())], [undefined, false, null, null, []]);
});
test('ON-F a name of the user\'s before a function: A of Asin(2), only when it has a value (NG-159)', () => {
  all(['A', 'rate'], { 'Asin(2)': 'A__v*sin(2)', 'Asin 2': 'A__v*sin(2)', 'ratesin(2)': 'rate*sin(2)', 'asin(2)': 'asin(2)', 'Acos²(2)': 'A__v*(cos(2)^2)' });
  assert.equal(sent('Asin(2)'), 'asin(2)');
});
test('U-17 the arguments of a function that is defined are not the variables of the same name with a line in it', () => {
  useDefined(() => ['x_2'], () => false, () => null);
  try {
    assert.equal(String(forEngine(parse('dist(x1, x2) := abs(x2 - x1)') as Tree)).includes('x_2'), false);
    assert.equal(forEngine(parse('x2 + 1') as Tree), forEngine(parse('x_2 + 1') as Tree));
    for (const [names, t, e] of [[['t', 'g', 'price'], 'tg·t*price', 't·g·t*price'], [['t', 'g'], '5tg', '5t·g'], [['t', 'g'], 'tg + 1', 't·g + 1'], [['t', 'g'], 'tg² + 1', 't·g² + 1']] as [string[], string, string][]) { useDefined(() => names, () => false, () => null); assert.equal(String(forEngine(parse(t) as Tree)).replace(/[()]/g, ''), String(forEngine(parse(e) as Tree)).replace(/[()]/g, ''), t); }
    assert.equal(parse('tg 2').k, 'refused'); assert.equal(parse('tg(2)').k, 'call');
  } finally { useDefined(null); }
});
test('OF-1 (2.3.1) a function of one\'s own called sen, tg, senh …: it is called, not the sine; in every way it is written', () => {
  const ask = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? n.k : String(forEngine(n)); };
  const free = Array.from(SPELT.keys()).map((w) => ask(w + '(3)'));
  assert.ok(free.every((x, i) => x === SPELT.get(Array.from(SPELT.keys())[i]) + '(3)'), 'without one: ' + free.join(' '));
  useDefined(() => [], (n) => SPELT.has(n));
  try {
    for (const w of SPELT.keys()) for (const [t, want] of [[w + '(3)', w + '(3)'], ['2 + ' + w + '(5)', '2+' + w + '(5)'], [w + '²(3)', w + '(3)^2'], [w + '^2(3)', w + '(3)^2']] as const) {
      const got = ask(t).replace(/ /g, ''); assert.ok(got === want || got === '(' + want + ')' || /^c?th$|^ch$/.test(w), t + ': ' + got); // (ch and th are units, too: with a power they are read as 2.3.0 did)
    }
    for (const w of SPELT.keys()) for (const t of [w + ' 3', '2 ' + w + ' 3', ...(/sine$/.test(w) ? [] : [w + '3']) /* (sine3 is sin(e · 3), as in 2.3.0) */]) assert.doesNotMatch(ask(t), new RegExp('\\b' + SPELT.get(w) + '\\b'), t);
  } finally { useDefined(null); }
});
test('OF-2 (after 2.3.1) and one called as a word, a unit or a constant that the app knows: pct²(3), kilo²(3) and million²(3) are of it', () => {
  const list = ['pct', 'kilo', 'half', 'million', 'lim', 'loge', 'sind', 'ln2', 'log3', 'by', 'of', 'per', 'percent', 'square', 'raíz'];
  useDefined(() => [], (n) => list.includes(n));
  try { for (const w of list) assert.deepEqual([w + '(3)', '2 + ' + w + '(5)', w + '²(3)', w + '^2(3)'].map((t) => String(sent(t)).replace(/[ ]/g, '')), [w + '(3)', '2+' + w + '(5)', w + '(3)^2', w + '(3)^2'], w); } finally { useDefined(null); }
});
test('LB-6 a variable given a value by a function that uses it: the function written out, so that it is the value of before (2.3.1)', () => {
  const F: Record<string, { sig: string; expr: string }> = { f: { sig: 'f(x)', expr: 'n x + 12' }, g: { sig: 'g(x)', expr: 'f(x) + 1' }, h: { sig: 'h(x)', expr: 'x²' }, k: { sig: 'k(n)', expr: 'n + 1' } };
  useDefined(() => ['n', 'r'], (n) => n in F, (n) => F[n] || null, () => null, (n) => n);
  try {
    for (const [t, want] of Object.entries({ 'n := f(n) × 2': 'n := ((n*(n))+12)*2', 'n = f(3)': 'n = ((n*(3))+12)', 'n := g(1)': 'n := (((n*((1)))+12)+1)', 'r := f(n)': 'r := f(n)', 'n := h(n)': 'n := h(n)', 'n := k(2)': 'n := k(2)', 'n := n + 1': 'n := n+1', 'f(2)': 'f(2)', 'f(x) := f(x) + 1': 'f(x) := f(x)+1' })) assert.equal(sent(t), want, t);
  } finally { useDefined(null); }
});
test('OF-3 (after 2.3.1) one called sen or tg in the textbook input: read back as it is, so that the field stays the textbook\'s', () => {
  const read = (l: string): string => String(forEngine(readTeX(l, ownFunction, false))), rows = [['\\operatorname{sen}\\left(3\\right)+1', 'sen(3)+1', 'sin(3)+1'], ['\\operatorname{tg}\\left(3\\right)^{2}', 'tg(3)^2', 'tan(3)^2'], ['\\mathrm{sen}(3)', 'sen(3)', 'sin(3)']] as const, flat = (s: string): string => s.replace(/ /g, '');
  for (const [l, , built] of rows) assert.equal(flat(read(l)), built, l);
  useDefined(() => [], (n) => n === 'sen' || n === 'tg'); try { for (const [l, own] of rows) assert.equal(flat(read(l)), own, l); } finally { useDefined(null); }
});
test('a money beside a shorter name of the user\'s in its letters (2.4.0): 100 USD with a variable US was no known unit', () => {
  all(['US'], { '100 USD': '100*USD', '100 USD to EUR': '(100*USD) to EUR', '5 US': '5*US', 'US × USD': 'US*USD', 'USx': 'US*x' });
  all(['EU', 'do'], { '5 EUR': '5*EUR', '5 dollars': '5*dollars', '5 euros': '5*euros' });
  all(['USD', 'US'], { 'USD + 1': 'USD__v+1' });
});
