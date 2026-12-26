// (2.3.1, D-195: the owner's list of 12-27) the keys of a function, 5 choose 2, the time zones, one bracket and not two, an answer put in as a value. On the screen: tests/ui/test-next1-231.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse, awaits } from '../src/tree.ts';
import { forEngine, valuesRead } from '../src/write.ts';
import { closesThere } from '../src/typed.ts';
import { stopSymbol, useDefined } from '../src/symbols.ts';
import { readings } from '../src/asks.ts';

const sent = (t: string): string => { const n = parse(t); if (n.k === 'refused') return n.why + ': ' + n.text + (n.first ? ' | ' + n.first : '') + (n.second ? ' | ' + n.second : '') + (n.open ? ' …' : ''); if (n.k === 'other') return 'other'; const e = forEngine(n); return typeof e === 'string' ? e : 'other'; };
test('NX01 an empty bracket or argument, still to be filled in', () => {
  for (const t of ['sin()', 'cos()', '√()', '∛()', 'max()', 'log2()', '2 + sin()', 'sin(cos())', '3 × (1 + tan())', 'gcd(12,)', 'log(, 2)', 'integrate(, 0, 1)', 'x^()', 'mean(1,,2)', '[1,]']) assert.equal(awaits(t), true, t);
  for (const t of ['sin(3)', '2 + 3', 'gcd(12)', '1/0', 'foo', '5 +', 'log 3', '√2', '8 + %', '|', '7 ×× 3']) assert.equal(awaits(t), false, t);
});
test('NX02 5 choose 2 is 5 nCr 2, choose(5, 2) is comb; more than two numbers beside it is stopped as beside nCr; a name of the user\'s stays', () => {
  for (const [t, want] of Object.entries({ '5 choose 2': '5 nCr 2', '10 + 5 choose 2': '10 + 5 nCr 2', '5 choose 2 × 3': '5 nCr 2 × 3' })) assert.equal(sent(t), sent(want), t);
  assert.equal(sent('5 choose 2'), 'comb(5, 2)');
  assert.equal(sent('choose(5, 2)'), 'comb(5, 2)');
  for (const t of ['2^5 choose 2', 'x choose 2', '5 choose 3!', '6 choose 2²']) assert.equal((stopSymbol(t) || { char: '' }).char.trim().includes('choose'), true, t);
  assert.equal(stopSymbol('5 choose 2'), stopSymbol('5 nCr 2'));
  assert.equal(stopSymbol('5 to choose'), null);
  assert.equal(sent('5 to choose').split(' …')[0], 'target: choose');
  assert.equal(sent('5 to nCr').split(' …')[0], 'target: nCr');
  assert.ok(readings('5 choose 2').some((a) => a.kind === 'ncr'), 'how it is read is told');
  useDefined(() => ['choose'], () => false, () => null);
  try { assert.equal(sent('choose + 1'), 'choose+1'); assert.ok(!/comb/.test(sent('5 choose 2'))); assert.equal(stopSymbol('2^5 choose 2'), null); } finally { useDefined(null); }
});
test('NX03 a time zone of one meaning and one time all year; those of two or three stop', () => {
  // (the offsets by the time zones of the computer, not by the table: a place that has the name, in January and July)
  const at = (tz: string, m: number): string => { const o = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(new Date(Date.UTC(2026, m, 15))).find((x) => x.type === 'timeZoneName')!.value.slice(3) || '+00:00'; return (o[0] === '-' || o[0] === '−' ? '-' : '+') + Number(o.slice(1, 3)) + (o.slice(4) === '00' ? '' : ':' + o.slice(4)); };
  const W = 0, S = 6;
  for (const [z, tz, m] of [['JST', 'Asia/Tokyo', W], ['KST', 'Asia/Seoul', W], ['PET', 'America/Lima', W], ['COT', 'America/Bogota', W], ['WET', 'Europe/Lisbon', W], ['WEST', 'Europe/Lisbon', S], ['EET', 'Europe/Athens', W], ['EEST', 'Europe/Athens', S], ['CEST', 'Europe/Paris', S],
    ['WAT', 'Africa/Lagos', W], ['CAT', 'Africa/Maputo', W], ['SAST', 'Africa/Johannesburg', W], ['EAT', 'Africa/Nairobi', W], ['MSK', 'Europe/Moscow', W], ['TRT', 'Europe/Istanbul', W], ['PKT', 'Asia/Karachi', W], ['NPT', 'Asia/Kathmandu', W], ['ICT', 'Asia/Bangkok', W], ['WIB', 'Asia/Jakarta', W], ['WITA', 'Asia/Makassar', W],
    ['WIT', 'Asia/Jayapura', W], ['MYT', 'Asia/Kuala_Lumpur', W], ['PHT', 'Asia/Manila', W], ['HKT', 'Asia/Hong_Kong', W], ['SGT', 'Asia/Singapore', W], ['AWST', 'Australia/Perth', W], ['ACST', 'Australia/Adelaide', S], ['ACDT', 'Australia/Adelaide', W], ['AEST', 'Australia/Sydney', S], ['AEDT', 'Australia/Sydney', W],
    ['NZST', 'Pacific/Auckland', S], ['NZDT', 'Pacific/Auckland', W], ['ART', 'America/Argentina/Buenos_Aires', W], ['BRT', 'America/Sao_Paulo', W], ['UYT', 'America/Montevideo', W], ['CLT', 'America/Santiago', S], ['CLST', 'America/Santiago', W], ['BOT', 'America/La_Paz', W], ['VET', 'America/Caracas', W],
    ['EST', 'America/New_York', W], ['EDT', 'America/New_York', S], ['MDT', 'America/Denver', S], ['PDT', 'America/Los_Angeles', S], ['AKST', 'America/Anchorage', W], ['AKDT', 'America/Anchorage', S], ['HST', 'Pacific/Honolulu', W]] as const) {
    const n = parse('now to ' + z); assert.equal(n.k === 'to' ? n.to : n.k, 'utc' + at(tz, m), z);
  }
  for (const z of ['CST', 'IST', 'BST', 'PST', 'MST', 'AST', 'GST', 'AMT']) assert.equal(parse('now to ' + z).k, 'refused', z);
});
test('NX04 a closing bracket that is there already', () => {
  const at = (t: string, c = ')'): boolean => { const i = t.indexOf('|'); return closesThere(t.replace('|', ''), i, i, c); };
  for (const t of ['√(12|)', 'sin(|)', 'sin(√(2|))', '2 × (3 + 4|)', '(1) + (2|)']) assert.equal(at(t), true, t);
  for (const t of ['(√(12|)', '((3|)', '√(12|', '√(12)|', '"a(b|)"', 'sin(2|, 3)']) assert.equal(at(t), false, t);
  assert.equal(at('[1, 2|]', ']'), true); assert.equal(at('[1, 2|]', ')'), false);
  assert.equal(closesThere('√(12)', 2, 4, ')'), false, 'a part that is selected');
});
test('NX05 what the engine read, without the 1 × of a value put in', () => {
  assert.equal(valuesRead('(1 × 5) × pi', '(1*(5))*pi'), '5 × pi');
  assert.equal(valuesRead('1 × 5 + 1', '(1*(5)) + 1'), '5 + 1');
  assert.equal(valuesRead('1 × 5 + 21 × 3', '1*5+21*3'), '1 × 5 + 21 × 3');
  assert.equal(valuesRead('(1 × (1 / 3)) × pi', '(1*(1/3))*pi'), '(1 / 3) × pi');
  assert.equal(valuesRead('21 × 5', '(1*(21))*5'), '21 × 5');
});
test('NX06 now() and today() are now and today, not times 0', () => { for (const w of ['now', 'today', 'tomorrow', 'yesterday']) assert.equal(sent(w + '()'), w); });
test('NX07 Spanish: costo, understood in Spain and in Latin America, one word in the app and the manual', () => {
  for (const f of ['app/assets/i18n-es.js', 'app/assets/i18n-es-tools.js', 'app/assets/manual/es.js', 'manual/src/es.txt', 'docs/manual/es/index.html']) {
    const t = readFileSync(new URL('../../' + f, import.meta.url), 'utf8'); assert.equal((t.match(/(?<!\p{L})costes?(?!\p{L})/giu) || []).length, 0, f);
  }
});
