// NG-104 (D-145): which words are said to have been divided, and how; the engine's own reading (parsed) as libqalculate 5.13.2 gives it. With the engine: tests/reading/words-said.cjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { useDefined } from '../src/symbols.ts';
import { wordsOf, readingOf } from '../src/words.ts';

const of = (s: string): string => { const n = parse(s); return n.k === 'other' || n.k === 'refused' ? n.k : wordsOf(n, s).map((w) => w.word + (w.read ? ':' + w.read : '?')).join(' '); };

test('WS1 the words of an expression that may have been divided', () => {
  for (const [s, want] of [['2 sixteen', 'sixteen?'], ['cost + 1', 'cost:cos(t)'], ['costs', 'costs:cos(ts)'], ['5 light days to ly', 'light?'], ['5 Kg + 3Km', 'Kg:kg Km:km'], ['100 kmh + 5 Kmh', 'kmh:km/h Kmh:km/h'], ['60 mph to kmh', ''], ['100 kph', ''], ['100 kmh⁻¹', ''], ['2 lb to Kg', 'Kg:kg'], ['5 K·g', ''], ['100 KHR', ''], ['Km where m = 3', ''], ['sixteen + 2sixteen', 'sixteen?'],
    ['sinx', ''], ['xsinx + lnxy', ''], ['kWh + mAh', ''], ['xyz', ''], ['six', ''], ['sint where t = 2', ''], ['cost where cost = 3', ''], ['integrate(width^2, width)', ''], ['"sixteen"', ''], ['width := 3', ''], ['cos(t) + sin 30', '']]) assert.equal(of(s), want, s);
});
test('WS1b not a name of the user\'s', () => {
  useDefined(() => ['sixteen'], () => false, () => null);
  assert.equal(of('2 sixteen + eighteen'), 'eighteen?');
  useDefined(() => [], () => false, () => null);
});
test('WS2 how the engine read a word, in its letters', () => {
  for (const [w, parsed, want] of [['sixteen', 'second × i × x tonnes × e × e × n', 's × i × x × t × e × e × n'], ['light', 'link·gram·hectotonne', 'li × g × ht'], ['length', 'len("gth")', 'len(gth)'], ['results', 're(second·microliter·tonne·second)', 're(s × ul × t × s)'],
    ['distance', 'day × i seconds × tan((SpeedOfLight × e) radians)', 'd × i × s × tan(c × e)'], ['three', 'thermie × re(e)', 'th × re(e)'], ['angle', 'ANG·liter × e', 'ang × l × e'], ['derivatives', 'diff(second)', 'derivative(s)'], ['fourteen', 'femtobyte·AtomicMassUnit·rontotonne × e × e × n', 'fo × u × rt × e × e × n']]) assert.equal(readingOf(w, parsed), want, w);
});
test('WS3 nothing is said of one name, of two parts, of x, y, z, e, i, π; the names of the engine where the letters do not fit', () => {
  for (const [w, parsed] of [['hundred', 'hundred'], ['nine', 'nanoinch × e'], ['kilos', 'kiloseconds'], ['xyxy', 'x × y × x × y'], ['even', 'even()'], ['none', '']]) assert.equal(readingOf(w, parsed), '', w);
  assert.equal(readingOf('display', 'day × i second·turns × y'), 'day × i × second × turns × y');
  assert.equal(readingOf('a'.repeat(5000), Array(5000).fill('are').join('·')).length, 5000 * 3 + 4999 * 3); // (a long run: at once)
});
