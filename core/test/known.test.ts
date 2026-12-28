// NG-185 to NG-192 (D-184): which words are known, which unit a spelling means, and that a word that is not known is named instead of taken apart. With the engine: tests/reading/words-known.cjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { BARE_NAMES, CALL_NAMES, OTHER_NAMES } from '../src/functions.ts';
import { useDefined } from '../src/symbols.ts';
import { unitsKept, notMine } from '../src/vars.ts';
import { meantBy, unitMeant } from '../src/spellings.ts';
import { isAlgebra, isKnownName, isKnownWord, isPairWord } from '../src/meaning.ts';

const sent = (t: string): string => { const n = parse(t); if (n.k === 'refused') return n.why + ': ' + n.text + (n.first ? ' | ' + n.first : '') + (n.second ? ' | ' + n.second : '') + (n.open ? ' …' : ''); if (n.k === 'other') return 'other'; const e = forEngine(n); return typeof e === 'string' ? e : 'other'; };
const all = (o: Record<string, string>): void => { for (const [t, want] of Object.entries(o)) assert.equal(sent(t), want, t); };

test('KN01 the words that are known: units, values, currencies, two units together, in the case that the engine takes', () => {
  for (const w of ['km', 'kilometer', 'Meter', 'usd', 'PEN', 'Usd', 'PSI', 'Mph', 'Mpsi', 'hbar', 'ppt', 'ml', 'dal', 'µl', 'Go', 'mR', 'Nm', 'kNm', 'kgm', 'tkm', 'kmh', 'GiB', 'Kibyte', 'Mib', 'bps', 'Gbps', 'million', 'novemdecillion', 'dozen', 'percent', 'Thousand', 'googol', 'Googol', 'Euler', 'milliarcsec', 'Millirem', 'kmeter', 'kton', 'Mton', 'KiN', 'picosecond', 'uin', 'tsubo', 'Mb', 'mps', 'lbs'])
    assert.equal(isKnownWord(w), true, w);
  for (const w of ['choose', 'gn', 'pin', 'kin', 'Kid', 'Ki', 'Gift', 'prod', 'Mare', 'tex', 'millio', 'illion', 'zillion', 'of', 'half', 'usdx', 'mega', 'Pins', 'dol']) assert.equal(isKnownWord(w), false, w);
});
test('KN02 the names with a line or a number in them, as the engine has them: with the line and without it, in any case where the case does not matter', () => {
  for (const w of ['speed_of_light', 'SpeedOfLight', 'Speed_Of_Light', 'k_B', 'm_e', 'a_0', 'a0', 'g0', 'c_2', 'fl_oz', 'floz', 'US_ft', 'US_cups', 'uscups', 'nautical_mile', 'nauticalmiles', 'ata_pica', 'mu_N', 'x_1', 'x_12', 'x2', 'x2y', 'ax10', 'x2k', 'cm3', 'second2', 'm2', 's2', 'm3', 'µ0', 'μ0', 'km']) assert.equal(isKnownName(w, false), true, w);
  for (const w of ['T_room', 'light_year', 'v_max', 'x_max', 'm_1', 'k_b', 'mu_n', 'MU_N', 'atapica', 'kb_', 'USft', 'c1', 'c2', 'A4', 'T1', 'T2', 'h75', 'm4', 'CO2', 'H2O', 'km10', 'kg5', 'second1', 'foo2', 'foo2x', 'abc2y', 'ab12']) assert.equal(isKnownName(w, false), false, w);
  for (const w of ['J2', 'T3', 'A2']) assert.equal(isKnownName(w, true), true, w); // (5 J2: a square)
  for (const w of ['J4', 'T1', 'A22']) assert.equal(isKnownName(w, true), false, w);
});
test('KN03 letters of a formula: x, y, z with one other, or with two that are no vowels but a; the user\'s', () => {
  for (const w of ['ax', 'xk', 'ex', 'xy', 'xyz', 'abx', 'abxy', 'axyz', 'kmx', 'ax10', '2x2y3']) assert.equal(isAlgebra(w), true, w);
  for (const w of ['six', 'box', 'mix', 'abcx', 'abcxy', 'abxyzz', 'ab', 'a', 'yen', 'fox', 'foo2x', 'abc2y']) assert.equal(isAlgebra(w), false, w);
  useDefined(() => ['p', 'q', 'o'], () => false, () => null);
  try { assert.deepEqual(['pq', 'pqo', 'pqa', 'pqab', 'pqei', 'oax'].map((w) => isAlgebra(w)), [true, true, true, true, false, true]); } finally { useDefined(null); }
});
test('KN04 the unit that is meant: spellings, their squares, km h⁻¹ written together; none for a sign that is a unit itself', () => {
  assert.deepEqual(['gm', 'GM', 'HP', 'mtr', 'cbm', 'btu', 'mln', 'Kg', 'lbs', 'kilos', 'cuin', 'Mm', 'ps', 'gn', 'Mb', 'Gal', 'kb', 'Kb', 'Rad'].map(meantBy), ['g', 'g', 'hp', 'm', 'm3', 'Btu', 'million', 'kg', 'lb', 'kg', 'in3', '', '', '', '', '', '', '', 'rad']);
  assert.deepEqual(['mtr2', 'cms3', 'lbs2', 'cbm2', 'cm2', 'gm', 'gm4'].map((w) => unitMeant(w, '')), ['m2', 'cm3', 'lb2', '', '', 'g', '']);
  assert.deepEqual(['Nm', 'kNm', 'VAh', 'mNs', 'daNm', 'kgfm', 'kgm', 'tm', 'gcm', 'kmh', 'pkm', 'Mm', 'mN', 'NmN', 'xNm'].map(isPairWord), [true, true, true, true, true, true, true, true, true, true, false, false, false, false, false]);
  assert.deepEqual(['Th', 'kkgfm', 'Mkgfs', 'dakgfm', 'kgfm', 'kgfs', 'Tm', 'Ts', 'mTh'].map(isPairWord), [false, false, false, false, true, true, true, true, true]); // (MN-2: 3 kkgfm was sent as kkgf · m, 3 Th as T · h)
});
test('KN05 what is said of a word that is not known, and of one that is written for two units; … it may go on', () => {
  all({
    '5 choose 2': 'comb(5, 2)', '5 chose 2': 'word: chose', '5 gn': 'word: gn | g·n …', '5 gn + 1': 'word: gn | g·n', '3 apples': 'word: apples …', '2 of 3': 'word: of', 'E := mgh': 'word: mgh | m·g·h …', 'length': 'word: length …', 'cotton': 'word: cotton …', 'lnfoo': 'word: lnfoo …', 'sin foo': 'word: foo …',
    '5 Mb': 'bars: 5 Mb | 5 MB | 5 Mbit …', '60 fps to m/s': 'bars: 60 fps | 60 ft/s | 60 1/s', '1.5e3 Cm': 'bars: 1.5e3 Cm | 1.5e3 cm | 1.5e3 C·m …', '5 Gal': '5*Gal', 'NM': 'bars: NM | N·m | nmi …', '5m30s': 'bars: 5m30s | 5 min 30 s | 5 m × 30 s', 'x m30s': 'word: m30s …',
    'foo(': 'hole: foo( …', '5 foo((': 'hole: foo( …', 'tan_area': 'word: tan_area …'
  });
});
test('KN06 what stays: names that are given, letters of the expression, e to a power after a letter, a name in quotes, the objects of atom and planet', () => {
  all({
    'x + rate where rate = 3': '(x+"rate") where "rate" = 3', 'rate = 5': 'rate = 5', 'per = 3': 'per = 3', 'diff(rate^2, rate)': 'diff("rate"^2, "rate")', 'f(rate, time) := rate × time': 'f("rate", "time") := "rate"*"time"', 'Ae^(-3)': 'Ae^(-3)', 'Pe²': 'Pe^2', 'mgh where m = 1, g = 2, h = 3': '(\\m*\\g*\\h) where \\m = 1 and \\g = 2 and \\h = 3',
    'a x + b': '(a*x)+b', 'ax² + bx': '(a*(x^2))+(b*x)', '5 usd to jpy': '(5*usd) to jpy', '5 Nm': '5*(N*m)', '5 kg(': '5*kg'
  });
  assert.equal(parse('atom(Fe, weight)').k, 'call'); assert.equal(parse('planet(earth, mass)').k, 'call'); assert.equal(parse('planet Mars').k, 'call');
  useDefined(() => ['gn', 'T_room'], () => false, () => null);
  try { all({ '5 gn': '5*gn', 'T_room + 1': 'T_room+1' }); } finally { useDefined(null); }
});
test('KN07 of after a part is times; a letter before a function, with a letter or a bracket after it', () => {
  all({ '2/3 of 9': '2/3*9', '10 percent of 200': '(10*percent)*200', '1/2 of 5 kg': '1/2*(5*kg)', '5 km of 3': 'word: of', 'nsin x': 'n*sin(x)', 'aln x': 'a*ln(x)', 'nsin (2)': 'n*sin(2)', 'btan θ': 'b*tan(\\θ)', '5 msec x': '5*ms*x', '3 nsec to s': '(3*ns) to s', 'mln x': 'million*x' });
});
test('KN08 the calendar of a date is a word that is known, a misspelt one is said; elsewhere it is no name', () => {
  for (const c of ['gregorian', 'julian', 'milankovic', 'hebrew', 'islamic', 'persian', 'indian', 'chinese', 'coptic', 'ethiopian', 'egyptian', 'Julian']) assert.equal(parse('date(2026, 1, 1, ' + c + ')').k, 'call', c);
  for (const t of ['date(2026, 1, 1, gregorain)', 'date(julian, 1, 1)', 'date(2026, 1, 1, 2 julian)', '5 julian']) assert.equal(parse(t).k, 'refused', t);
});
test('KN09 the key ×10ⁿ alone, and names of the user\'s and answers run on', () => {
  for (const t of ['E3', '5 + E3', 'E12 m']) assert.notEqual(parse(t).k, 'refused', t);
  useDefined(() => ['ub', 'bq', 'b'], () => false, () => null);
  try {
    for (const t of ['bqub + 0', 'ansub + bq', 'ansb', 'ans2b', '2bqub']) assert.notEqual(parse(t).k, 'refused', t);
    for (const t of ['bqup + 0', 'answer']) assert.equal(parse(t).k, 'refused', t);
  } finally { useDefined(null); }
});
test('KN10 after "to": every form that the engine takes there (Calculator-calculate.cc), units, codes and names; another word is said', () => {
  const forms = 'angle|b26|base 7|bases|bcd|bijective|bin|binary|binary128|binary16|binary32|binary64|bin8|bin16|hex32|oct9|calendars|cartesian|cis|dec|decimal|decimals|double|doz|dozenal|duo|duodecimal|eng|engineering|exp|exponential|factor|factors|float|fp128|fp16|fp32|fp64|fp80|gmt|golden|golden ratio|hex|hexadecimal|latitude|latitude2|longitude|latex|mixed|oct|octal|optimal|partial fraction|phasor|pi|polar|prefix|rect|rectangular|roman|sci|scientific|sexa|sexa2|sexa3|sexagesimal|simple|sqrt(2)|sqrt2|supergolden|supergolden ratio|time|unicode|units|utc|UTC+9|utc-3:30|GMT+1|CET|fraction|dms|1/8';
  for (const f of forms.split('|')) assert.equal(parse('5 to ' + f).k, 'to', f);
  for (const c of ['3 km to m to cm', 'factorize 360 to hex', 'expand (x+1)^2 to hex']) assert.equal(parse(c).k, 'to', c);
  for (const u of ['km', 'ft + in', 'mtr', '?km', 'b?m', 'km/h', 'mph', 'arcsec', 'rem', 'jpy', 'EUR', 'nautical_mile', 'kWh', 'fl oz', 'm2']) assert.notEqual(parse('x to ' + u).k, 'refused', u);
  for (const [t, w] of [['now to GST', 'GST'], ['5 m to apples', 'apples'], ['255 to int8', 'int8'], ['5 to unit', 'unit'], ['5 kWh to foo J', 'foo']]) { const n = parse(t); assert.equal(n.k === 'refused' && n.why + ':' + n.text, 'word:' + w, t); }
});
test('KN11 sen, tg, cotg, ctg, cotan, cosec, with arc, h, arg: the functions of the schools of Spain, Latin America, Brazil, Italy; a name of the user\'s first; no word is cut at them', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? String(n.why) : String(forEngine(n)); };
  for (const [t, w] of [['sen(30)', 'sin(30)'], ['sen 30', 'sin(30)'], ['Sen 30', 'sin(30)'], ['sen² x', 'sin(x)^2'], ['sen⁻¹(1)', 'arcsin(1)'], ['tg 45°', 'tan(45*deg)'], ['cotg(1)', 'cot(1)'], ['ctg(1)', 'cot(1)'], ['cotan 1', 'cot(1)'], ['arcsen(1)', 'arcsin(1)'],
    ['arctg 1', 'arctan(1)'], ['arcctg(1)', 'arccot(1)'], ['arccosec(2)', 'arccsc(2)'], ['acosec(2)', 'acsc(2)'], ['senh(1)', 'sinh(1)'], ['tgh 1', 'tanh(1)'], ['ctgh(1)', 'coth(1)'], ['argsenh(1)', 'arsinh(1)'], ['argtgh(0.5)', 'artanh(0.5)'], ['argcosh(2)', 'arcosh(2)'],
    ['2senx', '2*sin(x)'], ['x sen(x)', 'x*sin(x)'], ['tg2x', 'tan(2*x)'], ['5 Tg', '5*Tg'], ['tg + 1 where tg = 5', '("tg"+1) where "tg" = 5'], ['send', 'word'], ['tgv', 'word'], ['sense', 'word']]) assert.equal(sent(t), w, t);
  assert.deepEqual(['tg = 5', 'sen := 3'].map((t) => parse(t).k), ['define', 'define']);
  useDefined(() => ['tg'], () => false, () => null);
  try { assert.match(sent('2tg + 1'), /"?tg/); assert.doesNotMatch(sent('2tg + 1'), /tan/); } finally { useDefined(null); }
});
test('KN12 now to JST: the short names of times that mean one time only; the others are said', () => {
  const to = (t: string): string => { const n = parse(t); return n.k === 'to' ? n.to : n.k; };
  assert.deepEqual(['now to JST', 'now → KST', 'now to PET', 'now to BRT', 'now to EST', 'now to CET', 'now to UTC'].map(to), ['utc+9', 'utc+9', 'utc-5', 'utc-3', 'utc-5', 'CET', 'UTC']);
  assert.deepEqual(['now to CST', 'now to IST', 'now to jst2'].map(to), ['refused', 'refused', 'refused']);
});
test('KN13 an answer put in a new expression keeps its units: 200 ma is 200 milliares, not mA; what is typed is as it was', () => {
  for (const [a, w] of [['200 ma', '200 milliares'], ['3 pa', '3 picoares'], ['5 mb/s', '5 millibarn/s'], ['2 Mb', '2 megabarn'], ['4 mh', '4 millihour'], ['5 mA', '5 mA'], ['5 Pa·m', '5 Pa·m'], ['3 map', '3 map']]) assert.equal(unitsKept(a), w, a);
  assert.equal(forEngine(parse('200 ma') as never), '200*mA');
});
test('KN14 a word before a bracket that only begins or ends as a function is no function: said by the page; the letters of a formula stay', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? String(n.why) : String(forEngine(n)); };
  for (const w of ['sind', 'cosd', 'tand', 'tang', 'loge', 'logn', 'expo', 'abso', 'cost', 'sint', 'nint', 'rint', 'idiv', 'mround', 'fabs', 'print', 'ngamma']) assert.match(sent(w + '(2)'), /^(?:function|word)$/, w);
  for (const [t, w] of [['sine(1)', 'sin(1)'], ['sine 30', 'sin(30)'], ['arcsine(1)', 'arcsin(1)'], ['ctan(1)', 'cot(1)'], ['sinx(x+1)', 'sin(x*(x+1))'], ['xsin(2)', 'x*sin(2)'], ['nsin(2)', 'n*sin(2)'], ['isqrt(3)', 'i*sqrt(3)'], ['mlog(2)', 'm*log(2)'], ['xgamma(5)', 'x*gamma(5)'], ['log3(9)', 'log(9, 3)'],
    ['sinpi(2)', 'sin(pi*(2))'], ['nmin(1, 3)', 'word']]) assert.equal(sent(t), w, t);
});
test('KN15 a unit, a space and a number: the smaller unit left out, or a product? asked; 5C2 and 5P2 too', () => {
  const asked = (t: string): string => { const n = parse(t); return n.k === 'refused' ? n.first + ' | ' + n.second : n.k; };
  for (const [t, w] of [['5 ft 6 to cm', '5 ft 6 in | 5 ft × 6'], ['5 ft 6 + 1 ft', '5 ft 6 in | 5 ft × 6'], ['(5 h 30) × 2', '5 h 30 min | 5 h × 30'], ['5 lb 3', '5 lb 3 oz | 5 lb × 3'], ['5 min 30', '5 min 30 s | 5 min × 30'], ['5C2', 'comb(5, 2) | 5 C^2'], ['5P2', 'perm(5, 2) | 5 P^2']]) assert.equal(asked(t), w, t);
  for (const t of ['5 ft 6 in', '5 h 30 min', '5 ft × 6', '3 lb 20%', '5 ft 2²', '5 min 3, 5', '5 h 30/2', '5 m 2', '5 C2', '5 C', '1 h 2 (3)']) assert.notEqual(parse(t).k, 'refused', t);
});
test('KN16 (NG-197) a variable of one letter takes no unit apart after a number', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? String(n.why) : String(forEngine(n)); };
  for (const [c, t, w] of [['t', '5 Ft', '5*ft'], ['m', '5 ml', '5*ml'], ['l', '5 ml', '5*ml'], ['s', '10 mps', '10*(m/s)'], ['m', '5 Nm', '5*(N*m)'], ['b', '3 lbs', '3*lb'], ['P', '30 PSI', '30*PSI'], ['h', '100 kmh', '100*kph'], ['g', '5 gm', '5*g'], ['d', '100 usd', '100*usd'], ['s', '5 fps', 'bars']]) {
    useDefined(() => [c], () => false, () => null); try { assert.equal(sent(t), w, c + ': ' + t); } finally { useDefined(null); } }
  useDefined(() => ['m', 'a', 'g'], () => false, () => null); try { assert.equal(sent('ma').replace(/__v/g, ''), 'm*a'); assert.equal(sent('gm').replace(/__v/g, ''), 'g*m'); } finally { useDefined(null); }
});
test('KN17 the similar faults S-07 to S-22: am and pm, Grad, Sek, qm, pie, db, at and as, m/sec2, 1 m 80', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' ? [n.why, n.first, n.second].filter(Boolean).join(' | ') : n.k === 'other' ? 'other' : String(forEngine(n)); };
  for (const [t, w] of [['12:30 pm', '(12+(30/60))'], ['5:15 pm - 8:30 am', '(17+(15/60))-(8+(30/60))'], ['12:05 am', '(0+(05/60))'], ['5:15pm', '(17+(15/60))'], ['13:05 pm', '(13+(05/60))*pm'], ['3 pm', '3*pm'], ['30 Grad', 'bars | 30 deg | 30 gra'], ['5 Sek', 'bars | 5 s | 5 SEK'], ['100 sek', 'bars | 100 s | 100 SEK'], ['5 qm', '5*m2'],
    ['5 pie', 'bars | 5 ft | 5 π·e'], ['6 pies', '6*ft'], ['85 db', '85*dB'], ['x^2 at x = 3', 'word'], ['5 km as m', 'word'], ['5 at 3 €', 'word'], ['5 as', '5*as'], ['5 as + 1 s', '(5*as)+(1*s)'], ['9.8 m/sec2', 'bars | m/s² | m/sec(2)'], ['9.8 m/sec^2', 'bars | m/s^2 | m/sec(…)^2'],
    ['1 m 80 to cm', 'bars | 1 m 80 cm | 1 m × 80'], ['5 m 2', '5*m*2'], ['5 pinch', 'word']]) assert.equal(sent(t), w, t);
});
test('KN19 what the tree writes is read the same once more, every word of two letters after a number and below a bar: 5 ys was 5 × y × s the second time, 5 dz stopped', () => {
  const w = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? '' : String(forEngine(n)); }, L = Array.from('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for (const a of L) for (const b of L) for (const t of ['5 ' + a + b, '5 m/' + a + b]) { const one = w(t); if (one) assert.equal(w(one), one, t); }
});
test('KN18 (D-189) a unit as it is spelled is the same after every value, whatever letter is a variable; a word that was cut otherwise than a formula is stopped', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' ? [n.why, n.text].join(' ') : n.k === 'other' ? 'other' : String(forEngine(n)); };
  useDefined(() => ['t'], () => false, () => null);
  try {
    for (const v of ['5', '(5)', '((5))', '(2 + 3)', 'sqrt(25)', 'ans', '#1', 'π', '5!', '2^3', '[1, 2]']) assert.match(sent(v + ' Ft'), /\*ft$/, v + ' Ft');
    for (const v of ['5', '(5)', 'ans']) for (const [w, u] of [['mps', '(m/s)'], ['Kmt', '']] as const) { if (u) assert.ok(sent(v + ' ' + w).endsWith(u), v + ' ' + w); else assert.match(sent(v + ' ' + w), /^(?:word|bars) /, v + ' ' + w); }
    assert.equal(sent('Ft'), 'bars Ft'); assert.equal(sent('5/Ft'), 'bars Ft'); assert.equal(sent('5 F × t'), '(5*F)*t__v');
  } finally { useDefined(null); }
  for (const t of ['5sind', '5sind 30', 'cosd 60', 'sindx', '1 = zqw', 'x + 1 where x = zqw', 'q9 := speed × 2 where speed = kk', '2^nto']) assert.match(sent(t), /^word /, t);
  // the letters of a formula one by one, here and nowhere else
  for (const [t, w] of [['xyt', 'x*y*t'], ['1/ax', '1/(a*x)'], ['ax/bx', '(a*x)/(b*x)'], ['yr', 'yr'], ['5 ys', '5*yoctosecond'], ['ys', 'y*s'], ['khz', 'kHz'], ['x y', 'x*y'], ['a2x', 'a*2*x'], ['cost', 'cos(t)'], ['sinA', 'sin(A)']]) assert.equal(sent(t), w, t);
  for (const t of ['abx', 'mgx', 'xcm', 'x2', 'xy2', '2x3', 'loge 2', 'Asinωt', 'AsinB']) assert.match(sent(t), /^bars /, t);
  // (a variable d takes no integral apart)
  useDefined(() => ['d'], () => false, () => null); try { assert.equal(sent('∫ x dx'), 'integrate(x)'); assert.equal(sent('∫ x² dx + 1'), 'integrate(x^2)+1'); } finally { useDefined(null); }
  for (const t of ['integrate(x dx)', '3 dx']) assert.match(sent(t), /^word /, t);
  for (const t of ['foo(3)', 'sind(30)', 'nint(2.6)']) assert.match(sent(t), /^(?:function|word) /, t);
});
test('KN20 (full test of 2.3.1) mln is a million, and m · ln where m is a variable; π and a function run on, 2piEi(5), 2pimod(5, 2)', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' ? [n.why, n.text].join(' ') : n.k === 'other' ? 'other' : String(forEngine(n)); };
  for (const [t, w] of [['mln 2', 'million*2'], ['5 mln', '5*million'], ['5 mln m', '5*million*m'], ['(5) mln', '(5)*million'], ['5 mln USD', '5*million*USD'], ['2piEi(5)', '2*pi*Ei(5)'], ['piFV(5)', 'pi*FV(5)'], ['2pimod(5, 2)', '2*pi*mod(5, 2)'], ['2pixor(5, 2)', '2*pi*xor(5, 2)']] as const) assert.equal(sent(t).replace(/ /g, ''), w.replace(/ /g, ''), t);
  assert.match(sent('integrate(mln m, m)'), /\\m\*ln\(\\m\)/);
});
test('KN21 a function that is not known is named also with an accent in its name: raízes(9), máximo(3, 4), média(3, 4)', () => {
  for (const [t, w] of [['raízes(9)', 'raízes'], ['máximo(3, 4)', 'máximo'], ['2média(3, 4)', 'média'], ['Größe(2)', 'Größe'], ['√(raízes(9))', 'raízes']] as const) { const n = parse(t); assert.equal(n.k === 'refused' ? n.why + ' ' + n.text : n.k, 'function ' + w, t); }
});
test('KN22 (full test of 2.3.1) the last answer and the words of numbers are whole, whatever letters are variables: ans was a × n × s beside n and s', () => {
  const words = ['ans', 'ans2', 'inf', 'true', 'false', '5 million', '5 billion', '5 percent', '2 ans', '1/ans', 'sin ans', '√ans', 'πans', 'ans!', 'pi', '5 thousand'], sent = (t: string): string => { const n = parse(t); return n.k === 'refused' ? [n.why, n.text].join(' ') : n.k === 'other' ? 'other' : String(forEngine(n)); };
  const plain = words.map(sent), letters = 'abcdfghjklmnopqrstuvwABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  for (const own of [['n', 's'], ['a', 'n', 's'], ['n', 'f'], letters]) { useDefined(() => own, () => false, () => null); try { assert.deepEqual(words.map(sent), plain, own.join(' ')); assert.equal(sent('ansx'), 'ans*x'); } finally { useDefined(null); } }
});
test('KN23 (full test of 2.3.1) the unit after to is a unit, whatever the user has given a value: km/L beside L, m, g', () => {
  useDefined(() => ['L', 'm', 's'], () => false, () => null); try { for (const [t, w] of [['km/L', 'km/daL'], ['m/s^2', 'dam/das^2'], ['kg', 'kg'], ['cm', 'cm']] as const) assert.equal(notMine(t), w, t); } finally { useDefined(null); }
});
test('KN24 (full test of 2.3.1) ans, π, x, y, z and e run on before every function: 2pigamma(5) is no igamma after a p, ansln(5) no sln', () => {
  const same = (t: string, w: string): void => assert.equal(sent(t).replace(/[()\s]/g, ''), sent(w).replace(/[()\s]/g, ''), t);
  const all = Array.from(new Set([...BARE_NAMES, ...CALL_NAMES, ...OTHER_NAMES])); let n = 0;
  for (const [p, q] of [['2pi', '2*pi*'], ['pi', 'pi*'], ['2x', '2*x*'], ['2ans', '2*ans*'], ['ans2', 'ans2*'], ['2xpi', '2*x*pi*']] as const) for (const f of all) {
    if (parse(q + f + '(5, 2)').k === 'refused') continue;
    same(p + f + '(5, 2)', q + f + '(5, 2)'); n++;
  }
  assert.ok(n > 2800, String(n));
  for (const f of ['abs', 'max', 'gcd', 'floor', 'gamma', 'sin', 'ln']) same('2e' + f + '(5, 2)', '2*e*' + f + '(5, 2)');
  // (names in other programs, and a letter that is none of these: said, not worked out)
  for (const t of ['imax(3, 5)', 'imin(3, 5)', 'iabs(-5)', 'idiv(7, 2)', 'edate(5, 2)', 'eint(2)', 'nint(2.6)', 'fabs(2)', 'ngamma(2)']) assert.equal(parse(t).k, 'refused', t);
});
test('KN25 (full test of 2.3.1) money with its code first, USD100 to EUR, as EUR2.50; not after a number, nor a word in small letters', () => {
  for (const [t, w] of [['USD100 to EUR', 'USD*100 to EUR'], ['EUR2', 'EUR*2'], ['usd5', 'usd*5'], ['JPY1000 + 5 JPY', 'JPY*1000+5*JPY'], ['2 × EUR5', '2*EUR*5'], ['USD5/h', 'USD*5/h'], ['EUR2.50', 'EUR*2.50']] as const) assert.equal(sent(t).replace(/[()]/g, ''), w, t);
  for (const t of ['3 usd2', '5 USD2', '(5)USD2', 'try1', 'all5', 'CO2 + 1', 'USD2x', 'top2']) assert.equal(parse(t).k, 'refused', t);
  useDefined(() => ['USD1']); try { assert.equal(sent('USD1 + 1').replace(/ /g, ''), 'USD1+1'); } finally { useDefined(null); }
});
test('KN31 the functions of the lower school by their names in other languages, before a bracket: mcd, mdc, pgcd, ggT, FPB; mcm, mmc, ppcm, kgV, KPK; raíz, racine, radice, Wurzel, akar; máx, mín (item 12)', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? String(n.why) + ' ' + ('text' in n ? n.text : '') : String(forEngine(n)); };
  for (const [t, w] of [['mcd(12, 8)', 'gcd(12, 8)'], ['MCD(12; 8)', 'gcd(12, 8)'], ['mdc (12, 8)', 'gcd(12, 8)'], ['2pgcd(12, 18)', '2*gcd(12, 18)'], ['ggT(12, 8)', 'gcd(12, 8)'], ['FPB(12, 8)', 'gcd(12, 8)'], ['mcm(4, 6)', 'lcm(4, 6)'], ['mcm((1 + 2) × 2, 4)', 'lcm((1+2)*2, 4)'],
    ['mmc(4, 6)', 'lcm(4, 6)'], ['ppcm(4, 6)', 'lcm(4, 6)'], ['kgV(4, 6)', 'lcm(4, 6)'], ['KPK(4, 6)', 'lcm(4, 6)'], ['raíz(9)', 'sqrt(9)'], ['Raiz (9) + 1', 'sqrt(9)+1'], ['racine(2)²', 'sqrt(2)^2'], ['radice(9)', 'sqrt(9)'], ['Wurzel(9)', 'sqrt(9)'], ['akar(9)', 'sqrt(9)'], ['máx(3, 4)', 'max(3, 4)'], ['Mín(3, 4)', 'min(3, 4)'],
    // (micrometers stay, and a word alone is none of them)
    ['5 mcm', '5*mcm'], ['raíz', 'word raíz'], ['mdc', 'word mdc'], ['xraiz(9)', 'function xraiz'], ['raíz(8, 3)', 'function raíz']]) assert.equal(sent(t!), w, t);
  useDefined(() => ['mcd'], () => false, () => null);
  try { assert.doesNotMatch(sent('mcd(12)'), /gcd/); assert.doesNotMatch(sent('mcd(12, 8)'), /gcd/); } finally { useDefined(null); }
});
test('KN32 now to CST: two places have it, and both ways to write it are said; beside no time it is an unknown word (item 13)', () => {
  const why = (t: string): string => { const n = parse(t); return n.k === 'refused' ? [n.why, n.text, n.first, n.second].filter(Boolean).join(' ') : n.k; };
  for (const [t, w] of [['now to CST', 'bars CST utc-6 utc+8'], ['10:30 to IST', 'bars IST utc+5:30 utc+2'], ['2026-12-27 10:00 to BST', 'bars BST utc+1 utc+6'], ['today → PST', 'bars PST utc-8 utc+8'], ['5 to CST', 'word CST C·S·T'], ['now to JST', 'to']]) assert.equal(why(t!), w, t);
  // (both are times that the places have)
  const at = (tz: string, m: number): string => new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(new Date(Date.UTC(2026, m, 15))).find((x) => x.type === 'timeZoneName')!.value.slice(3).replace(/^([+-])0?(\d+):(\d\d)$/, (_, s, h, q) => s + h + (q === '00' ? '' : ':' + q));
  for (const [z, a, am, b, bm] of [['CST', 'America/Chicago', 0, 'Asia/Shanghai', 0], ['IST', 'Asia/Kolkata', 0, 'Asia/Jerusalem', 0], ['BST', 'Europe/London', 6, 'Asia/Dhaka', 0], ['PST', 'America/Los_Angeles', 0, 'Asia/Manila', 0], ['MST', 'America/Denver', 0, 'Asia/Kuala_Lumpur', 0], ['AST', 'America/Halifax', 0, 'Asia/Riyadh', 0]] as const)
    assert.equal(why('now to ' + z), 'bars ' + z + ' utc' + at(a, am) + ' utc' + at(b, bm), z);
});
test('KN33 the calorie of an answer with its prefix, 1 kcal_th/d, is read by the next line (2.3.2)', () => {
  assert.equal(sent('1 kcal_th/d × 3'), '(1*kcal_th)/d*3'); assert.equal(sent('5 Mcal_IT'), '5*Mcal_IT');
  assert.match(sent('5 xcal_th'), /^word: /); assert.match(sent('5 kcal_thx'), /^word: /);
});
