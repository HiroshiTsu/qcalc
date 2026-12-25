// The words of a sentence (NG-104; D-145, since 2.3.1 D-184): "2 sixteen", "5 students" are not worked out, and the page says which word it does not know; a function with a letter run on, cost, is worked out and
// said, cos(t); of what is typed as it is meant (kWh, sinx, xy) nothing is said. The tree and core/src/words.ts alone, no engine; the page has tests/ui/test-wordssaid221.js, the units tests/reading/words-known.cjs.
//   node tests/reading/words-said.cjs
'use strict';
const path = require('node:path');
const { pages } = require('./tree-doors.cjs');
// the words of handoff/integration/words-as-units-221.md, 4, that were answered, most of them without a word, and more of them
const STOP = ('eight fourteen sixteen seventeen eighteen nineteen zero light earth moon mass heat length height diameter distance acceleration voltage resistance momentum angle income loss deposit payment cash '
  + 'students books pieces children dogs eggs bottles glass glasses bags steps than many result calculate amount size one six ten sun age men nine share cars cats plus1 much data people price total2 apples').split(' ');
const QUIET = ('kWh mAh mmHg kgfm xy xyz axy xyxy exyz sinx cosx tanx lnxy xsinx sinxy logx sqrtx sinpi 2kWh 3mAh hundred dozen million days hours minutes miles meters inches grams liters pounds dollars euros yen '
  + 'percent today kelvin celsius arcsec horsepower atmosphere calorie joule newton watt volt ampere ohm pascal hertz tesla farad coulomb lumen parsec angstrom gigabyte kilometer megawatt nanosecond golden catalan euler '
  + 'speed_of_light ans pi inf infinity true false').split(' ');
const TYPED = [['2cost + 1', 'cost: cos(t)'], ['3 cost + 2 cost', 'cost: cos(t)'], ['sint where t = 2', ''], ['cost where cost = 3', ''], ['integrate(width^2, width)', ''], ['sum(cost, cost, 1, 3)', ''], ['diff(cost, t)', ''], ['"sixteen" + 1', ''], ['width := 3', ''], ['2x + sinx', ''],
  ['costs', 'stop'], ['5 sixteen', 'stop'], ['sixteen²', 'stop'], ['sint', 'sint: sin(t)'], ['2 gm + 3 gm', 'gm: g'], ['60 mph to kmh', '']];
const P = pages(path.join(__dirname, '../..')).dot, { tree, words } = P.core, bad = [];
const read = (t) => { const n = tree.parse(P.normalizeExpr(t)); return n.k === 'refused' ? (n.why === 'word' || n.why === 'unread' ? 'stop' : n.why) : words.wordsOf(n, P.normalizeExpr(t)).map((w) => w.word + ': ' + w.read).join('; '); };
for (const w of STOP) if (read('2 ' + w) !== 'stop') bad.push('2 ' + w + ' → ' + (read('2 ' + w) || 'worked out'));
for (const w of QUIET) if (read(w) !== '') bad.push(w + ' → ' + read(w) + ', not to be told');
for (const [t, want] of TYPED) if (read(t) !== want) bad.push(t + ' → ' + (read(t) || 'nothing') + ', not ' + (want || 'nothing'));
for (const b of bad) console.log('WRONG  ' + b);
console.log(JSON.stringify({ stop: STOP.length, quiet: QUIET.length, typed: TYPED.length, wrong: bad.length }));
process.exit(bad.length ? 1 : 0);
