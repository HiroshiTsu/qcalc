// The row over the field (2.6.0, D-276): core/src/offers.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isShare, numberAround, offers, unitAtEnd, UNIT_PAD } from '../src/offers.ts';
import type { Typed } from '../src/offers.ts';
import { LETTERS, isEngineUnit } from '../src/vars.ts';
import { LANGS } from '../src/symbols.ts';
import { chosenFrom, slotThere } from '../src/typed.ts';

const row = (before: string, o: Partial<Typed> = {}) => offers({ before, after: '', functions: false, lang: 'ja', recent: [], ...o });
const ids = (before: string, o: Partial<Typed> = {}): string => { const r = row(before, o); return r.set + ': ' + r.list.map((x) => x.id.replace(/^(unit|many) /, '') + (x.on ? '' : '-')).join(' '); };

test('OF01 a number: units and the large numbers of the language', () => {
  assert.equal(ids('5'), 'number: units 万 億 割 deg');
  assert.equal(ids('1,234.5'), 'number: units 万 億 割 deg');
  assert.equal(ids('5', { lang: 'en' }), 'number: units thousand million billion deg');
  for (const l of LANGS) { const m = row('5', { lang: l }).list.filter((x) => x.id.startsWith('many ')); assert.ok(m.length >= 2, l); for (const x of m) assert.equal(x.ins, (/^(ja|ko|zh-TW)$/.test(l) ? '' : ' ') + x.face); }
  assert.equal(ids('5', { lang: 'xx' }), ids('5', { lang: 'en' }));
  assert.equal(ids('5.'), 'number: units 万- 億- 割- deg');
  for (const no of ['', '2+', 'x2', '#12', 'ans', '(', '0xF', 'sin(']) assert.notEqual(row(no).set, 'number', no);
});
test('OF02 a unit: what it is turned into; a number after a unit: what goes with it first', () => {
  assert.equal(ids('5 ft '), 'unit: units to cm to m to km to mm to in to yd');
  assert.equal(row('5 ft ').list[1]!.ins, ' to cm');
  assert.equal(ids('5 ft 3'), 'number: units 万 億 割 deg in ft');
  assert.equal(row('5 ft 3').list.at(-2)!.ins, ' in ');
  assert.equal(ids('2 h 35'), 'number: units 万 億 割 deg min s h');
  assert.equal(ids('5', { recent: ['kg', 'x', 'm'] }), 'number: units 万 億 割 deg kg m');
  assert.equal(ids('5 ft 3 in to cm'), ': ');
  assert.equal(unitAtEnd('3.6m'), 'm'); assert.equal(unitAtEnd('100 Mbit/s'), 'Mbit/s'); assert.equal(unitAtEnd('5 m²'), 'm²'); assert.equal(unitAtEnd('5 min'), 'min');
  for (const no of ['m', 'am', 'x m', '5 foom', '', 'sin', '2+m']) assert.equal(unitAtEnd(no), '', no);
});
test('OF03 every sign of the page of units is one that the engine has, once, twelve at most beside what scrolls', () => {
  const all = UNIT_PAD.flatMap(([, l]) => l);
  assert.equal(new Set(all).size, all.length);
  for (const u of all.filter((x) => x !== 'fl_oz')) for (const p of u.split('/')) { const w = p.replace(/[²³]/, ''); assert.ok(w.length === 1 ? LETTERS.unit.includes(w) : isEngineUnit(w), u); }
  for (const u of all) assert.equal(row('5 ' + u).set, 'unit', u);
});
test('OF04 a letter: always the same buttons at the same places', () => {
  assert.equal(ids('x'), 'letters: sq y eq le solve graph more- factor');
  assert.equal(ids('x^2−5x+6'), 'letters: sq y eq le solve graph more- factor');
  assert.equal(ids('x+y = 5'), 'letters: sq y eq- le- solve graph more factor-');
  assert.equal(ids('2x−3≤5'), 'letters: sq y eq le- solve graph- more- factor-');
  assert.equal(ids('x+'), 'letters: sq- y eq- le- solve- graph- more- factor-');
  assert.equal(ids('2\\t+1'), 'letters: sq y eq le solve graph more- factor');
  for (const no of ['max(1, 2)', 'exp(2)', '"x"', '{x, y}', '5 yd', '0xff', 'x2']) assert.notEqual(row(no).set, 'letters', no);
});
test('OF10 sets', () => {
  assert.equal(ids('{1, 2, 3}'), 'sets: union inter minus braces-'); assert.equal(ids('{1, 2, 3} ∪ '), 'sets: union- inter- minus- braces'); assert.notEqual(row('{1, 2', { after: '}' }).set, 'sets');
});
test('OF05 a power and the page of functions', () => {
  assert.equal(ids('√(3^(', { after: '□))' }), 'power: p2 p3 p-1 p1/2');
  assert.equal(ids('3^'), 'power: p2 p3 p-1 p1/2');
  assert.notEqual(row('3^(', { after: '2)' }).set, 'power');
  assert.equal(ids('10', { functions: true }), 'functions: log2 ncr npr mod gcd lcm round floor ceil');
  assert.equal(ids('10', { wide: true }), 'number: units 万 億 割 deg log2 ncr npr mod gcd lcm round floor ceil'); assert.equal(ids('10+', { wide: true }), 'functions: log2 ncr npr mod- gcd lcm round floor ceil');
  assert.equal(ids('', { functions: true }), 'functions: log2 ncr npr mod- gcd lcm round floor ceil');
});
test('OF06 the number that was tapped, all of it', () => {
  const at = (t: string, comma = false): string => { const c = t.indexOf('|'), s = t.replace('|', ''), r = numberAround(s, c, comma); return r ? s.slice(r[0], r[1]) : ''; };
  assert.equal(at('12|34+5678'), '1234'); assert.equal(at('1234|+5678'), '1234'); assert.equal(at('1234+|5678'), '5678'); assert.equal(at('3.1|4×2'), '3.14'); assert.equal(at('1,2|34.5'), '1,234.5'); assert.equal(at('log(8|, 2)'), '8');
  for (const no of ['x|2', '#1|2', 'x|', '1|:30', '+|', '1:3|0', '5|km', '0x1|F']) assert.equal(at(no), '', no);
  // (2.6.0, the review of the 2nd of January: one value of two, a number in groups, a decimal comma; (1|,2) gave none until then, and is the 1 of two values as in max(1, 2))
  for (const [t, want] of [['max(9|00,500)', '900'], ['max(900,50|0)', '500'], ['[90|0,500]', '900'], ['(1|,2)', '1'], ['1 2|34 567 + 2', '1 234 567'], ['1.2|E5', '1.2E5'], ['|.5 + 1', '.5']] as const) assert.equal(at(t), want, t);
  for (const [t, want] of [['12|,5+3', '12,5'], ['1.2|34,56', '1.234,56'], ['max(1,|5; 2)', '1,5']] as const) assert.equal(at(t, true), want, t);
  assert.ok(numberAround('1'.repeat(200000), 5, false)![1] === 200000);
});
test('OF07 a share, which may be looked at in per cent', () => {
  for (const yes of ['3200÷4800', '(1250−980)÷980', '120/150', '1 ÷ (2+3)']) assert.ok(isShare(yes), yes);
  for (const no of ['1÷3+1÷4', '6÷2(1+2)', '5 km÷2', 'x÷2', '3200÷4800×100', '12', '50%÷2', '#1÷2']) assert.ok(!isShare(no), no);
});
test('OF08 10 ₙCᵣ 3 in the order it is said', () => {
  assert.equal(chosenFrom('10', 'comb(, )'), ' nCr '); assert.equal(chosenFrom('2×5', 'perm(, )'), ' nPr '); assert.equal(chosenFrom('10 ', 'comb(, )'), 'nCr ');
  for (const no of ['', 'x', '2^5', 'x1', '#1', '1.5', '3!']) assert.equal(chosenFrom(no, 'comb(, )'), null, no);
  assert.equal(chosenFrom('10', 'gcd(, )'), null);
});
test('OF09 a comma typed before the one that is there, with an empty place after it', () => {
  const at = (t: string, c = ', '): number => { const i = t.indexOf('|'); return slotThere(t.replace('|', ''), i, i, c); };
  assert.equal(at('gcd(48|, )'), 2); assert.equal(at('gcd(48|; )', '; '), 2); assert.equal(at('integrate(x|, □, □)'), 2); assert.equal(at('f(1|,,3)'), 1);
  for (const no of ['gcd(|, )', 'gcd(48|, 36)', 'gcd(48, 3|)', '"a|, )"', '48|', 'f(1, |, )']) assert.equal(at(no), 0, no);
  assert.equal(slotThere('gcd(48, )', 4, 6, ','), 0);
});
