// The user's names beside the units of the engine (2.3.0, NG-361, NG-362, NG-364): a word that is a unit of the engine is that unit, whichever of its letters are the user's; what the page writes itself is a unit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { useDefined } from '../src/symbols.ts';
import { FIXED, MONEY, SHORT, LONG } from '../src/units.ts';
import { ownAsFunctions, ownAsUnits, truthOfNumbers } from '../src/words.ts';
import { engineName, isEngineUnit, notMine, standsApart, unitsKept, unitsBeside, unitTaken, unitsOfValues, constantsKept } from '../src/vars.ts';

const LETTERS = 'abcdfghjklmnopqrstuvwABCDEFGHIJKLMNOPQRSTUVW'.split('');
const written = (s: string): string => { const n = parse(s); return n.k === 'refused' ? 'refused' : String(forEngine(n as Tree)); };
const withNames = (l: readonly string[], f: () => void): void => { useDefined(() => l); try { f(); } finally { useDefined(null); } };

test('OU1 the money, the short names of units made of others and the long ones are whole beside a number, with each of their letters and all the letters given', () => {
  const plain = new Map<string, string>(), names = [...FIXED, ...SHORT, ...MONEY, ...LONG].filter((n) => /^\p{L}{2,}$/u.test(n));
  for (const n of names) plain.set(n, written('5 ' + n));
  assert.ok(names.length > 500, String(names.length));
  const bad: string[] = [];
  withNames(LETTERS, () => { for (const n of names) if (written('5 ' + n) !== plain.get(n)) bad.push(n + ' ' + written('5 ' + n)); });
  assert.deepEqual(bad, []);
  withNames(['L'], () => { assert.equal(written('5 PLN to EUR'), '(5*PLN) to EUR'); assert.equal(written('2 PLN + L'), '(2*PLN)+L__v'); });
  withNames(['g'], () => assert.equal(written('30 mpg'), '30*mpg'));
  withNames(['B'], () => assert.equal(written('2 KiB'), '2*KiB'));
});
test('OU2 the values of the engine with a name too; a run of letters that is none is still a product of the names', () => {
  withNames(['t', 'h', 'a', 'm'], () => {
    assert.equal(written('2 tau'), '2*tau'); assert.equal(written('phi'), 'phi'); assert.equal(written('thousand'), 'thousand');
    assert.equal(written('5 mx'), '5*m__v*x'); assert.equal(written('at'), 'a__v*t__v');
    assert.equal(isEngineUnit('mx'), false); assert.equal(isEngineUnit('mm'), true);
  });
});
test('OU3 a unit of the page written so that it is one: long names, no prefix and unit where there is none (ft, ch), and what cannot be written is told', () => {
  withNames(['m', 'c', 'h', 'g', 'ft', 'km', 'mi', 'cd'], () => {
    assert.equal(unitsKept('5 m'), '5 meter'); assert.equal(unitsKept('5 ft'), '5 foot'); assert.equal(unitsKept('ch'), 'chain'); assert.equal(unitsKept('cm'), 'centimeter');
    assert.equal(unitsKept('km'), 'kilometer'); assert.equal(unitsKept('mi'), 'mile'); assert.equal(unitsKept('cd'), 'candela'); assert.equal(unitsKept('g/cm^3'), 'gram/centimeter^3');
    assert.equal(unitTaken(unitsKept('m/s')), false);
  });
  withNames(['pt', 'gr', 'xm'], () => assert.deepEqual(['pt', 'gr', 'xm'].map(unitsKept), ['pt', 'grain', 'xm'])); // (no picotonne; no long name: as they are)
  withNames(['mph', 'PLN'], () => { assert.equal(unitsKept('mph'), 'mph'); assert.equal(unitTaken('mph'), true); assert.equal(unitTaken('PLN'), true); assert.equal(unitTaken('EUR'), false); });
  assert.equal(unitsKept('5 m'), '5 m'); assert.equal(unitsKept('5 ch'), '5 chain'); assert.equal(unitsKept('x/gr²'), 'x/grain²'); // (an answer in ch or gr, which are asked about when they are typed)
});
test('OU4 a value typed in a tool: the unit beside its number is the unit, a name alone the user\'s', () => {
  withNames(['m', 's', 'g', 'c'], () => {
    for (const [t, want] of [['3 m', '3 meter'], ['3 m/s', '3 meter/second'], ['500 g', '500 gram'], ['250 cm', '250 centimeter'], ['3 m^2/s^2', '3 meter^2/second^2'], ['m', 'm'], ['2 x', '2 x'], ['2 m + m', '2 meter + m'], ['m/s', 'm/s'], ['2 (m)', '2 (m)']]) assert.equal(unitsBeside(t!), want, t);
  });
});
test('OU5 G and c of a formula are the constants; the places of the values stay', () => {
  withNames(['G', 'c', 'm'], () => { assert.equal(constantsKept('G*{M}*{m}/{r}^2'), 'newtonian_constant*{M}*{m}/{r}^2'); assert.equal(constantsKept('planck*c/{c}'), 'planck*speed_of_light/{c}'); });
  assert.equal(constantsKept('G*{M}'), 'G*{M}');
});
test('OU9 a variable with the short name of a unit, not only of the letters a to z, has a name of its own in the engine; hrs, pts and °Ra are not cut at it (NG-443)', () => {
  for (const n of [...SHORT, 'm', 's', 'g']) assert.equal(engineName(n), n + '__v', n);
  for (const n of ['\u2126', '\u03a9', '\u212a', '\u212b', '\u00c5', 'ℓ', 'Sh', 'hr']) assert.ok(engineName(n).endsWith('__v'), n);
  assert.equal(engineName('q'), 'q');
  for (const [v, t] of [['hr', '7 hrs'], ['pt', '7 pts'], ['oR', '7 oRa']]) { const was = written(t!); withNames([v!], () => assert.equal(written(t!), was, t)); }
  withNames(['hr'], () => { assert.equal(written('7 hr'), '7*hr__v'); assert.equal(written('hrx'), 'hr__v*x'); });
  withNames(['ab'], () => assert.equal(written('7 abx'), '7*ab__v*x'));
});
test('OU6 a word of the engine is not taken apart into a letter of the user\'s and a function: are (a, re), forint, score, uptime; before a bracket and as no word of the engine it is (NG-367)', () => {
  withNames(['a', 's', 'c', 'o', 'f', 'r', 'u', 'p', 't', 'm', 'w'], () => {
    for (const [t, want] of [['5 are', '5*are'], ['are', 'are'], ['5 forint', '5*forint'], ['2 score', '2*score'], ['uptime', 'uptime'], ['standard_gravity', 'standard_gravity'], ['aln x', 'a__v*ln(x)'], ['a re(3)', 'a__v*re(3)'], ['are(3)', 'refused'], ['a sin x', 'a__v*sin(x)']]) assert.equal(written(t!), want, t);
  });
});
test('OU7 the user\'s variable written as the unit of a number beside a unit is told, with the name of the unit; a variable used is not (NG-369)', () => {
  withNames(['m', 'd', 't', 'rate', 'km', 'V'], () => {
    const of = (t: string): string => ownAsUnits(parse(t) as Tree, t).map((u) => u.name + ' ' + u.unit).join(', ');
    for (const [t, want] of [['2 m/s', 'm meter'], ['2m/s', 'm meter'], ['v = 9.8 m/s^2', 'm meter'], ['5 km/h', 'km kilometer'], ['12 V A', 'V volt'], ['sin(2 m/s) + 3 m/s', 'm meter'], ['2 m', ''], ['2 d/t', ''], ['2 m x', ''], ['2 × m/s', ''], ['m/s', ''], ['2 rate/s', ''], ['2 m + 5 cm', ''], ['5 kg m/s²', '']]) assert.equal(of(t!), want, t);
  });
  assert.deepEqual(ownAsUnits(parse('2 m/s') as Tree, '2 m/s'), []);
});
test('OU8 the units in the values of names typed with \\: not x, not a name of the user\'s, not a word that is none (NG-568)', () => {
  withNames(['rate', 'g'], () => {
    const at = (t: string): string => Array.from(unitsOfValues(t, ['q', 'c'])).map((i) => /^\p{L}+/u.exec(t.slice(i))![0]).join(' ');
    assert.deepEqual(['\\q where \\q = (2*cm) and \\c = 1', '\\q where \\q = (2*s) and \\c = (3*x)', '\\q where \\q = (2*rate)', '\\q where \\q = (2*foo)', '\\q where \\q = (2*g)', '\\q where \\q = (2*sin(3))'].map(at), ['cm', 's', '', '', '', '']);
  });
});
test('OU9 x := 4: the x of an integral, a derivative, an equation is the variable, written \\x; x elsewhere is the 4 (NG-372)', () => {
  withNames(['x', 't'], () => {
    for (const [t, want] of [['integrate(x, x)', 'integrate(\\x, undefined, undefined, \\x)'], ['diff(x², x)', 'diff(\\x^2, \\x)'], ['solve(x² = 9)', 'solve((\\x^2) = 9, \\x)'], ['integrate(x t, x, 0, x)', 'integrate(\\x*t__v, 0, x, \\x)'], ['x²', 'x^2'], ['integrate(x² t, t)', 'integrate((x^2)*\\t, undefined, undefined, \\t)']]) assert.equal(written(t!), want, t);
  });
  assert.equal(written('integrate(x, x)'), 'integrate(x)');
});
test('OU10 a variable with the name of a function, written as the function is (NG-375)', () => {
  withNames(['sin', 'log', 'rate'], () => assert.deepEqual(['sin 30', '2 + sin x', 'sin(30)', 'log 5 sin 3', 'sin + 1', '2 sin', 'sin × 30', 'rate 5', 'cos 5'].map((t) => ownAsFunctions(parse(t) as Tree).join(' ')), ['sin', 'sin', 'sin', 'log sin', '', '', '', '', '']));
});
test('U-22 the signs of an answer that are read otherwise when they are typed go on as their long names', () => {
  for (const [t, long] of [['3 qm', '3 quectometer'], ['2 EL', '2 exaliter'], ['7 Md', '7 megaday'], ['2 hs', '2 hectosecond'], ['4 db', '4 decibarn'], ['3 qt', '3 quectotonne'], ['3 km', '3 km']]) assert.equal(unitsKept(t), long);
});
test('OU11 the units after "to" with names of the user’s in them: with the prefix da that makes them units by themselves, null where there is none; and are they units as they stand', () => {
  withNames(['L', 'm', 'q', 'mi', 'dag', 'g'], () => {
    assert.deepEqual(['L', 'km/L', 'km/m', 'kg', 'q', 'm/q', 'g', 'g/L'].map(notMine), ['daL', 'km/daL', 'km/dam', 'kg', null, null, null, null]); // (dag is a name of the user's as well)
    assert.deepEqual(['L', 'km/L', 'mi', 'q', 'L*q', 'q*L', 'kg', '5', ''].map(standsApart), [true, true, true, false, false, false, false, false, false]);
  });
});
test('OU12 a name that is a unit or a constant of the engine has its own there, of whichever list it is', () => {
  const kept = ['c', 'G', 'α', 'ℓ', 'm', 'golden', 'catalan', 'bitcoin', 'meter', 'sqft', 'Bq', 'UK_gal', 'PSI', 'usd'], mine = ['q', 'x1', 'rate', 'price'];
  assert.deepEqual(kept.map(engineName), kept.map((n) => n + '__v')); assert.deepEqual(mine.map(engineName), mine);
});
test('OU8 "and" and "or" between numbers are read as a question of truth, and it is told; the signs of bits, comparisons and 0 and 1 are not (LT-6)', () => {
  const of = (t: string): string => truthOfNumbers(parse(t) as Tree);
  assert.deepEqual(['12 and 10', '0xF0 and 0x3C', '0xF0 or 0x3C', '(12) and 10', '5 + (12 and 10)'].map(of), ['and', 'and', 'or', 'and', 'and']);
  assert.deepEqual(['12 & 10', '12 | 10', '12 xor 10', '3 > 2 and 5 > 4', '1 and 0', 'x and y', '12 + 10'].map(of), ['', '', '', '', '', '', '']);
});
