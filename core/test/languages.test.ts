// What people type whose language is not English (2.3.1, D-184; fix/similar-4-231, U-01 …): no word of theirs is taken apart into units, and a sign that means two things is asked.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { namesFirst, readings } from '../src/asks.ts';
import { ofTeX } from '../src/evidence.ts';
import { meaningOf } from '../src/meaning.ts';
import { useDefined } from '../src/symbols.ts';
import { wordsOf } from '../src/words.ts';

const got = (t: string): string => { const n = parse(t); if (n.k === 'refused') return n.why + ': ' + n.text + (n.first ? ' → ' + n.first + ' | ' + n.second : ''); const e = n.k === 'other' ? 'other: ' + n.why : forEngine(n); return typeof e === 'string' ? e : 'other: ' + e.other; };
const all = (rows: Readonly<Record<string, string>>): void => { for (const [t, want] of Object.entries(rows)) assert.equal(got(t), want, t); };

test('LA1 a word with a letter that is no sign is one word, known or not: it is named whole, after "to" and in a function too (U-01)', () => {
  all({ '5 año': 'word: año', '5 kilómetros': 'word: kilómetros', 'Größe × 2': 'word: Größe', '5 кг': 'word: кг', '5평': 'word: 평', '5 lenço': 'word: lenço', '5 recommandée': 'word: recommandée', '5 m to pés': 'word: pés', '5 m to mètre': 'word: mètre', 'sin día': 'word: día' });
  all({ '5坪 to m²': '(5*坪) to m²', '3升': '3*升', '100 Kč': '100*Kč', '5 zł': '5*zł', '5 pferdestärke': '5*pferdestärke', '2 kΩ': '2*kΩ', '5 Å': '5*Å', 'm_α': 'm_α', 'año where año = 3': '"año" where "año" = 3', 'Größe = 5': 'Größe = 5', '3αβ where α = 2, β = 1': '(3*\\α*\\β) where \\α = 2 and \\β = 1' });
});

test('LA2 the "to" of the other languages, between two amounts of the same kind (U-02)', () => {
  all({ '5 m a cm': '(5*m) to cm', '5 m en cm': '(5*m) to cm', '5 m em cm': '(5*m) to cm', '5 m zu cm': '(5*m) to cm', '5 m à cm': '(5*m) to cm', '5 m ke cm': '(5*m) to cm', '5 m para cm': '(5*m) to cm', '100 km/h in m/s': '((100*km)/h) to m/s', '(5 m) a cm': '(5*m) to cm' });
  all({ '5 a': '5*a', '5 a to m²': '(5*a) to m²', '5 a in m²': '(5*a) to m²', '5 kg a cm': '5*kg*a*cm', 'ħ': 'ℏ', '2ħ': '2*ℏ' });
  const said = (t: string): string => { const r = readings(t).find((x) => x.kind === 'in-to'); return r ? r.name! : ''; };
  assert.equal(said('5 m a cm'), '5 m to cm'); assert.equal(said('5 ft in cm'), '5 ft to cm'); assert.equal(said('(5 m) in cm'), '(5 m) to cm'); assert.equal(said('5 m to cm'), ''); assert.equal(said('5 m → cm'), '');
});

test('LA3 units and big numbers as other languages write them: one meaning is read, two are asked (U-03)', () => {
  all({ '5 Md': '5*billion', '3 Mds': '3*billion', '5 pouces': '5*inch', '2 EL': '2*tbsp', '3000 U/min': '(3000*turn)/min', '5 U': '5*U', '5 rb': '5*thousand', '5 jt': '5*million', '5 Ztr': 'word: Ztr → Z·t·r | ' });
  all({ '30 sek': 'bars: 30 sek → 30 s | 30 SEK', '5 mnt': 'bars: 5 mnt → 5 min | 5 MNT', '2 TL': 'bars: 2 TL → 2 tsp | 2 TRY', '5 mt': 'bars: 5 mt → 5 m | 5 t', '500 gr': 'bars: 500 gr → 500 g | 500 grain', '5 mil': 'bars: 5 mil → 5 thousand | 5 thou', '100 ch': 'bars: 100 ch → 100 PS | 100 chain', '5 Billion': 'bars: 5 Billion → 5 × 10^9 | 5 × 10^12' });
  all({ '5 mil to mm': '(5*mil) to mm', '5 ch to m': '(5*ch) to m', '100 ch to kW': 'bars: 100 ch → 100 PS | 100 chain', '5 billion': '5*billion', '5 SEK': '5*SEK' });
  all({ 'sh(1)': 'sinh(1)', 'ch(1)': 'cosh(1)', 'th(1)': 'tanh(1)', 'cth(2)': 'coth(2)', 'ch²(1) − sh²(1)': '(cosh(1)^2)-(sinh(1)^2)', '5 th': '5*th', '5 ch2': '5*ch2' });
});

test('LA4 one answer for a word (D-189), and how it is written for the engine (U-04, U-05)', () => {
  const is = (w: string, after = ''): string => { const m = meaningOf(w, after); return m.is === 'two' ? 'two ' + m.first + ' ' + m.second : 'name' in m ? [m.is, m.name, m.written, m.said].join(' ').trim() : m.is; };
  for (const [w, want] of Object.entries({ km: 'unit km km', gm: 'unit g g g', kmh: 'unit kph kph km/h', kWh: 'unit kWh kW*h', Nm: 'unit Nm N*m', sqm: 'unit sqm m^2', mps: 'unit mps m/s m/s', Mbps: 'unit Mbps Mbit/s', ln: 'function ln ln', tg: 'function tan tan tan', min: 'unit min min', pi: 'value pi pi', dozens: 'value dozen dozen dozen', gr: 'two g grain', degC: 'unit °C °C °C', año: 'unknown', sixteen: 'unknown', mx: 'unknown', Kh: 'unknown', arcsecs: 'unit arcsec arcsec' })) assert.equal(is(w), want, w);
  assert.equal(is('min', '('), 'function min min'); assert.equal(is('U', '/min'), 'unit turn turn turn'); assert.equal(is('ch', '²('), 'function cosh cosh cosh');
  useDefined(() => ['m']);
  try { all({ '3 thm^2': '3*(thm^2)', '3 mph': '3*mph', '5 arcsecs': '5*arcsec' }); assert.equal(is('m'), 'own'); assert.equal(is('km'), 'unit km km'); } finally { useDefined(null); }
});

test('LA5 the gate of the textbook input: every number, letter and sign of the LaTeX is in the expression, on its side and in its brackets, or it is said (D-189)', () => {
  const left = (tex: string, made: string, comma = false): string => { const p = ofTeX(tex, made, comma); return typeof p === 'string' ? '' : (p as { what: string }).what; };
  for (const [tex, made] of [['\\frac{1}{2}+\\sin 3x', '1/2+sin(3x)'], ['\\int_0^1x^2\\,dx', 'integrate(x^2, 0, 1)'], ['\\sum_{k=1}^{3}k', 'sum(k, 1, 3, k)'], ['\\sqrt[3]{8}', '∛(8)'], ['0.1\\overline{6}', '(1/6)'], ['5\\,\\mathrm{gm}', '5 g']]) assert.equal(left(tex, made), '', tex);
  assert.equal(left('1{,}5+2', '1.5+2', true), ''); assert.equal(left('1{,}5+2', '15+2', true), '1.5');
  // (the sides of a sign, and what is in which brackets)
  for (const [tex, made] of [['8-3', '3-8'], ['\\left(2+3\\right)\\times4', '2+(3×4)'], ['2+3\\times4', '(2+3)×4'], ['\\frac{a}{b}', 'b/a'], ['2^{3^2}', '(2^3)^2'], ['\\left(2^3\\right)^2', '2^3^2'], ['-2^2', '(-2)^2'], ['\\sin\\left(2\\right)x', 'sin(2x)'], ['\\log_2\\left(8\\right)', 'log(2, 8)'], ['\\int_0^1x\\,dx', 'integrate(x, 1, 0)'], ['8-3-2', '8-(3-2)']]) assert.notEqual(left(tex, made), '', tex + ' ' + made);
  assert.deepEqual([left('12+3', '1+3'), left('-5+3', '5+3'), left('\\sin 3x', '3x'), left('5\\,\\mathrm{km}', '5 m'), left('2x', '2x^2')], ['12', '-', 'sin', 'km', '2']);
});

test('LA6 two units in one word are written out for the engine, which took some of them for money (U-09); what it has in one writing only', () => {
  all({ '5 uAh': '5*(uA*h)', '5 kWd': '5*(kW*d)', '3 Aum': '3*(A*um)', '3 Tm': '3*Tm', '5 kVA': '5*(kV*A)', '5 VAr': '5*(V*A)', '5 kvar': '5*(kV*A)', '5 VAh': '5*(V*A*h)', '5 kWh²': '5*((kW*h)^2)', '6 Nm²': '6*(N*(m^2))', '10 J/Nm': '(10*J)/(N*m)', '5 J to kWh': '(5*J) to kW*h', 'var(1, 2)': 'var(1, 2)' });
  all({ '3 SQFT': '3*(ft^2)', '3 sqFt': 'word: sqFt', '3 xbt': '3*XBT', '3 KGS': '3*KGS', '3 Kgs': '3*kg', '3 Rho': 'word: Rho', '3 pkm': 'word: pkm → p·k·m | ', '3 M2': '3*m2' });
});

test('LA7 a prefix goes before the units that people put one before: the other words are words (U-10)', () => {
  for (const w of ['Ein', 'Egal', 'finch', 'kau', 'mau', 'pau', 'ami', 'ali', 'abu', 'amin', 'Ma', 'ka', 'pd']) assert.match(got('5 ' + w), /^word: /, w);
  all({ '5 kft': '5*kft', '5 Mgal': '5*Mgal', '5 µin': '5*µin', '5 ha': '5*ha', '5 ca': '5*ca', '5 kt': '5*kt', '5 cd': '5*cd', '5 Pa': '5*Pa', '5 pt': '5*pt', '5 kyr': '5*kyr', '2 kyd': '2*kyd', '5 ppt': '5*ppt', '5 AU': '5*AU', '5 au': '5*au', '5 hs': '5*h', '3 doz': '3*dozen', '3 Tau': '3*Tau' });
});
test('LA6 5 M to mol/L is molar, and told; elsewhere M is a million', () => {
  const e = (t: string): string => String(forEngine(parse(t) as Tree));
  assert.match(e('5 M to mol/L'), /5\*\(mol\/L\)\)? to mol\/L/); assert.match(e('0.5 M to mmol/L'), /mol\/L\)\)? to mmol\/L/); assert.match(e('5 M a mol/L'), /^\(5\*\(mol\/L\)\) to mol\/L$/); assert.match(e('5 M'), /1000000/); assert.match(e('5 M to thousand'), /1000000/);
  assert.deepEqual(wordsOf(parse('5 M to mol/L') as Tree, '5 M to mol/L').map((w) => [w.word, w.read]), [['M', 'mol/L']]);
});

test('AN-1 a name of the user is that name before it is a "to", a "for each" or a number, in the tree and in what any reader of words made', () => {
  const mine = (names: readonly string[], f: () => void): void => { useDefined(() => names, () => false, () => null); try { f(); } finally { useDefined(null); } };
  for (const w of 'a à en em para zu nach ke in'.split(' ')) for (const [u, v] of [['5 m', 'cm'], ['3 h', 's'], ['3 m', 's'], ['20 °C', '°F'], ['(5 m)', 'cm']] as const) {
    const t = u + ' ' + w + ' ' + v; mine([w], () => assert.notEqual(parse(t).k, 'to', t)); mine(['b'], () => assert.equal(parse(t).k, 'to', t));
  }
  mine(['a'], () => { all({ '5 m in cm': '(5*m) to cm', '(1/2) an hour + 1 h': got('(1/2) an hour + 1 h') }); assert.ok(!/\/hour/.test(got('1/2 an hour')), got('1/2 an hour')); });
  mine(['i'], () => all({ '5 ft in cm': '(5*ft) to cm' }));
  mine(['ten', 'a'], () => { for (const [t, made, want] of [['3 h ten min', '3 h 10 min', false], ['3 h ten min', '3 h 10 min ten', true], ['5 kg', '5 kg', true], ['a raiz de 16', '√(16)', true]] as const) assert.equal(namesFirst(t, made, ['ten', 'a']), want, t + ' ' + made); });
});

test('AN-3 min after a time is minutes, not "for each minute"; after another amount it is', () => {
  all({ '3 h a min': '(3*h) to min', '90 s a min': '(90*s) to min', '2 h en min': '(2*h) to min', '3 L a min': '(3*L)/min', '8 h a day': '(8*h)/day' });
});

test('IP-5 a sign of two halves (😀) is named whole where it cannot be read', () => { for (const t of ['5😀', '😀5']) { const r = parse(t); assert.equal(r.k === 'refused' && r.text, '😀', t); } });
