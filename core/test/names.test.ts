import test from 'node:test';
import assert from 'node:assert/strict';
import { readings } from '../src/asks.ts';
import * as functions from '../src/functions.ts';
import { useDefined } from '../src/symbols.ts';
import { parse } from '../src/tree.ts';
import { readFileSync, readdirSync } from 'node:fs';
import { hasValue, namesAsRows, usesOne, defines, formulaWords, hasNoteLetter, headOf, isAns, isFormName, isLetter, isName, isNoteChar, isTypedName, isWord, noteLine, noteName, rightOf, wordAs, wordNamed, nameWords } from '../src/names.ts';

test('NM01 the beginning of a definition, as it was typed', () => {
  assert.deepEqual(headOf(' f(p, q) := p² + q '), { head: ' f(p, q) :=', name: 'f', args: 'p, q', sign: ':=', body: ' p² + q ' });
  assert.deepEqual(headOf('値段=5'), { head: '値段=', name: '値段', args: null, sign: '=', body: '5' });
  assert.deepEqual(headOf('x₁ = 5'), { head: 'x₁ =', name: 'x₁', args: null, sign: '=', body: ' 5' });
  assert.equal(headOf('f() = 1')!.args, ''); assert.equal(headOf('sin(x) = 1\n+ 2')!.body, ' 1\n+ 2'); assert.equal(headOf('x =')!.body, '');
  for (const t of ['x == 5', '2x = 5', 'x + 1 = 5', 'f(g(x)) = 1', 'x < 5', 'x : = 5', 'x', '', 'a b = 1', '#1 = 2']) assert.equal(headOf(t), null, t);
});
test('NM02 what defines something: not ans, and not the comparison after a :', () => {
  for (const t of ['ans = 5', 'ans3 := 5', 'x :== 5', 'x == 5', '5']) { assert.equal(defines(t), null, t); assert.equal(rightOf(t), t); }
  assert.equal(defines('ans_1 = 5')!.name, 'ans_1'); assert.equal(rightOf('x = y = 5'), ' y = 5'); assert.equal(rightOf('f(a=1) := 2a'), ' 2a');
  assert.deepEqual(['ans', 'ans9', 'ans12', 'bans', 'ans_1'].map(isAns), [true, true, false, false, false]);
});
test('NM03 the letters of a name, at each place that takes one', () => {
  const which = (f: (w: string) => boolean): string => ['x', 'rate1', 'x₁', 'x²', '_a', '値段', '\\t', '1a', 'a b', '', '①'].filter(f).join(' ');
  assert.equal(which(isName), 'x rate1 x₁ x² _a 値段'); assert.equal(which(isFormName), 'x rate1 _a 値段 \\t'); assert.equal(which(isTypedName), 'x rate1 x₁ _a 値段'); assert.equal(which(isLetter), 'x');
  assert.deepEqual(['a', '9', '_', 'π', '家', '₁', '×', '', undefined].map(isNoteChar), [true, true, true, true, true, true, false, false, false]);
  assert.deepEqual(['_1', '12', 'a', '合計 3'].map(hasNoteLetter), [false, false, true, true]);
});
test('NM04 a line of the notes, a label as a name, the words of a formula, the unknown of a form', () => {
  assert.deepEqual(noteLine(' 家賃 = 85000 JPY'), { name: '家賃', body: '85000 JPY' }); assert.deepEqual(noteLine('a＝5'), { name: 'a', body: '5' });
  for (const t of ['a == 5', '5 = a', 'a + 1 = 2', 'a =', '₁ = 5']) assert.equal(noteLine(t), null, t);
  assert.deepEqual(noteLine('値段₂ = 100'), { name: '値段₂', body: '100' }); assert.equal(noteName('CO₂ (t)'), 'CO₂_t');
  assert.equal(noteName('_Rent (May) '), 'Rent_May'); assert.equal(noteName('--'), '');
  assert.deepEqual(formulaWords('F₁ = 2m*a_x'), [{ name: 'F₁', end: 2 }, { name: 'm', end: 7 }, { name: 'a_x', end: 11 }]);
  assert.equal(wordAs('2 t + \\t + at + t1', 't', '\\t'), '2 \\t + \\t + at + t1');
});
test('NM05 what a name is made of is written in names.ts: elsewhere in the core no more than there was', () => {
  const dir = new URL('../src/', import.meta.url), n: Record<string, number> = {};
  for (const f of readdirSync(dir)) { const k = (readFileSync(new URL(f, dir), 'utf8').match(/\[\\p\{L\}_\]\[\\p\{L\}\\p\{N/g) || []).length; if (k && f !== 'names.ts') n[f] = k; }
  const most: Record<string, number> = { 'texread.ts': 1, 'tree.ts': 1, 'value.ts': 4, 'vars.ts': 1, 'write.ts': 4 }; // (only down)
  assert.deepEqual(Object.keys(n).filter((f) => n[f] > (most[f] || 0)), []);
});
const having = <T>(names: readonly string[], f: () => T): T => { useDefined(() => names, () => false, () => null, () => '5'); try { return f(); } finally { useDefined(null); } };
test('NM06 the words that are no names are those that the tree does not read as a variable of the user\'s: each word that the core knows is asked', () => {
  const all = new Set<string>(), src = ['tree', 'vars', 'units', 'words'].map((f) => readFileSync(new URL('../src/' + f + '.ts', import.meta.url), 'utf8')).join('\n');
  const add = (w: string): void => { for (const x of [w, w.toUpperCase(), w.toLowerCase(), w.charAt(0).toUpperCase() + w.slice(1)]) if (!Object.prototype.hasOwnProperty.call(Object.prototype, x)) all.add(x); };
  (src.match(/[A-Za-z_][A-Za-z0-9_]{1,14}/g) || []).forEach(add);
  for (const v of Object.values(functions)) if (v instanceof Set) for (const w of v) if (typeof w === 'string' && isName(w)) add(w);
  assert.ok(all.size > 3000 && all.has('mod') && all.has('nCr'), String(all.size));
  const wrong = Array.from(all).filter((w) => isWord(w) !== having([w], () => parse(w).k !== 'name'));
  assert.deepEqual(wrong, []);
});
test('NM07 a word is given no value (NG-357), and a comparison stays one', () => {
  for (const [t, w] of [['to := 5', 'to'], ['to = 5', 'to'], ['where := 5', 'where'], ['to(x) := x', 'to'], ['f(x, and) := x', 'and'], ['f(to) = 2x', 'to'], ['undefined := 1', 'undefined']]) { const n = parse(t); assert.deepEqual([n.k, n.k === 'refused' && n.why, n.k === 'refused' && n.text], ['refused', 'name', w], t); }
  for (const t of ['mod(5, 3) = 2', 'nCr(5, 2) = 10', '5 mod 3 = 2']) assert.equal(parse(t).k, 'rel', t);
  for (const t of ['TO := 5', 'toy := 5', 'f(x) := x mod 2']) assert.equal(parse(t).k, 'define', t);
  assert.equal(wordNamed(headOf('f(a; or) := 1')!), 'or'); assert.equal(wordNamed(headOf('f(a) := or')!), '');
});
test('NM08 a variable with such a name, of an earlier version, is said where it is used, and not where the word is a word', () => {
  const said = (t: string): string => { const n = parse(t); return n.k === 'refused' ? n.why + ' ' + n.text : readings(t).map((r) => r.kind + ' ' + r.part).join(); };
  having(['to', 'mod', 'not', 'undefined'], () => {
    for (const [t, w] of [['2 to', 'word to'], ['to × 2', 'name to'], ['to + 1', 'name to'], ['(to)', 'name to'], ['2 mod', 'word mod'], ['not', 'name not'], ['2 undefined', 'word undefined'], ['3 (to', 'word to']]) assert.equal(said(t), w, t);
    for (const t of ['3 km to m', '5 mod 3', 'mod(5, 3)', '(5) mod (3)', '5! mod 3', '50% mod 3', '|5| mod 3', '5 mod -3', '5 mod √4', 'not 1', '1 + not 0', '"to"']) assert.equal(said(t), '', t);
  });
  assert.equal(said('2 and'), 'hole 2 and'); assert.equal(said('2 to'), ''); assert.equal(said('to × 2').startsWith('name'), false);
});
test('NM09 2e1 beside a variable e1 is 2 × 10¹, and said (NG-358)', () => {
  const said = (t: string): readonly string[] => readings(t).map((r) => r.part + ' ' + r.name);
  having(['e1', 'E12', 'x'], () => {
    assert.deepEqual(said('2e1'), ['2e1 2 × 10¹']); assert.deepEqual(said('1 + 2.5E12x'), ['2.5E12 2.5 × 10¹²']);
    for (const t of ['e1', '2 e1', '2e12', '2E1', '2e-1', '2E+1', 'e1 + 5']) assert.deepEqual(said(t), [], t);
  });
  assert.deepEqual(said('2e1 where e1 = 5'), ['2e1 2 × 10¹']); assert.deepEqual(said('2e1 where x = 5'), []); assert.deepEqual(said('2e1'), []);
});
test('NM-U one of the names in an expression of the engine', () => {
  assert.equal(usesOne('2*w', ['w']), true); assert.equal(usesOne('sin(a__v)', ['w', 'a__v']), true); assert.equal(usesOne('2*ww + w1', ['w']), false); assert.equal(usesOne('2', []), false);
});
test('NW-1 a name of the notes beside words: read as one value, and put back', () => {
  const N = ['precio', 'precio total', 'media', 'mitad', '距離', 'μ1', 'rate_a'];
  for (const [t, want] of [['15% de precio', '15% de #900001'], ['mitad de media', '#900001 de #900002'], ['precio total × 2', '#900001 × 2'], ['precios', null], ['2precio', '2#900001'], ['xprecio', null], ['距離の半分', '#900001の半分'],
    ['rate_a2', null], ['ans + 1', null], ['', null]] as const) assert.equal((namesAsRows(t, N) || { text: null }).text, want, t);
  const r = namesAsRows('mitad de media', N)!;
  assert.deepEqual([r.back('#900001×#900002'), r.back('#900002 × 2'), r.back('#900001×#900002×#900002')], ['mitad×media', '', '']); // (one lost, one twice: the line stays as it was typed)
  assert.equal(namesAsRows('a + 1', []), null);
  // (WH-2: a name that "where" gives is that one, not the user's)
  assert.equal(namesAsRows('media + y where y = 5 ft in cm and x = 3', [...N, 'y', 'x'])!.text, '#900001 + y where y = 5 ft in cm and x = 3');
});
test('LG-2 has a box of a tool a value in it, or a choice or a word?', () => {
  for (const t of ['12 mil', '#3', 'ans × 2', 'x + 1', 'pi', '三百', '½']) assert.equal(hasValue(t), true, t);
  for (const t of ['', 'metre', 'Brot', 'answer', 'xyz']) assert.equal(hasValue(t), false, t);
});
test('NA-MU (MUTANTS-65) namesAsRows: a name that ends in a character ends there, one that ends in a letter only where no letter follows', () => {
  for (const [t, n, want] of [['距離の半分', '距離', '#900001の半分'], ['距離b', '距離', '#900001b'], ['x距離b', '距離', 'x#900001b'], ['a距b', 'a距', '#900001b'], ['2media + 1', 'media', '2#900001 + 1'], ['mediax + 1', 'media', null], ['media2 + 1', 'media', null], ['xmedia + 1', 'media', null]] as const) assert.equal((namesAsRows(t, [n]) || { text: null }).text, want, t);
});

test('AN-1 the names in a text: all that has the form of one; none where there is none', () => {
  assert.equal(nameWords('a raiz de 16').length, 3); assert.equal(nameWords('3/2').length, 0);
});

test('(2.6.0, D-275) a name of several words in the notes; what is an expression is no name, as before', () => {
  const name = (s: string): string | null => { const m = noteLine(s); return m && m.name + ' | ' + m.body; };
  const yes: [string, string][] = [
    ['Vorauszahlung an den Lieferanten in Düsseldorf = 123456789012 JPY', 'Vorauszahlung an den Lieferanten in Düsseldorf | 123456789012 JPY'], ['Electricity, gas and water for the quarter = 98.5', 'Electricity, gas and water for the quarter | 98.5'],
    ['四日市の取引先への前払い金と送料（3 月分） = 5', '四日市の取引先への前払い金と送料（3 月分） | 5'], ['送料 3 月分 = 800', '送料 3 月分 | 800'], ['Rent (May) = 850', 'Rent (May) | 850'], ["Loyer de l'atelier = 900", "Loyer de l'atelier | 900"],
    ['max speed = 3', 'max speed | 3'], ['家賃 = 85000', '家賃 | 85000'], ['rent_may = 3 + 4', 'rent_may | 3 + 4'], ['월세 와 전기 = 3', '월세 와 전기 | 3']];
  for (const [s, want] of yes) assert.equal(name(s), want);
  for (const s of ['x y = 6', 'sin theta = 0.5', 'log value = 2', '2 kg = 3', 'f(x) = 3', 'price(net) = 3', 'a + b = 3', 'speed × time = 100', 'total width == 3', 'net - tax = 3', 'x mod 3 = 1', 'rate 1.5 = 3', 'total width', '#1 = 3']) assert.equal(name(s), null, s);
});
