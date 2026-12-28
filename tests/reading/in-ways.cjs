// "in" between two amounts of the same kind is "to", in whatever letters the unit after it is typed (IN-1, 2026-12-28): 100 usd in eur was 71 km·¥², 20 °C in F 508 mF·K·m, 5 V in mV 127 V·mV·mm, 5 Liter in ml
// on the German page mm⁷, all with the inch and without a word, in 2.3.0.
//   1 every unit of a kind in every other, as it is spelt and in small letters: "in" is read as "to" is. SMALL: one small letter that "to" does not read as that unit either (w, v, j …); they are counted
//   2 what stays an inch, or a product, is as it was
//   3 the values, against those worked out here
// node tests/reading/in-ways.cjs   Exit code 1: one differs; 2: nothing was compared
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const ROOT = path.join(__dirname, '../..'), W = {}; W.window = W; vm.createContext(W);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'app/assets/qalc-core.js'), 'utf8'), W, { filename: path.join(ROOT, 'app/assets/qalc-core.js') }); // (its name: cover.cjs measures what runs)
const { tree, write } = W.QalcCore;
const KINDS = ['m cm mm km ft in yd mi inches feet miles meters', 'm² cm² ft² ha acre km²', 'L mL ml gal cup m³ cm³ l dl cl liters', 'g kg mg lb oz t pounds ounces', 's min h ms day days hours minutes seconds week year', '°C °F K celsius fahrenheit',
  'J kJ kWh cal kcal Wh eV MJ', 'W kW hp MW', 'V mV kV', 'A mA µA', 'Ω kΩ MΩ ohm', 'F µF nF pF', 'C mC', 'H mH', 'T mT', 'mol mmol', 'Pa kPa bar psi atm mmHg hPa', 'N kN lbf', 'Hz kHz MHz GHz', 'km/h m/s mph kn', 'B kB MB GB TB bit', '° rad deg',
  'USD EUR JPY GBP dollars euros yen € $ £ KRW MXN BRL usd eur jpy gbp krw', 'Gy mGy', 'Sv mSv µSv', 'Bq kBq', 'lm lx', 'cd mcd', 'Mbit/s MB/s'].map((x) => x.split(' '));
// (EN-2: 5 teaspoons in ml was 635,000,000 mm⁷, 1 fathom in feet 864 in³, 1 fortnight in days, 60 rpm in Hz: the names in words, of one and of more, the rarer ones too)
const NAMES = ['inch inches foot feet yard yards mile miles meter meters metre metres kilometer kilometers kilometres centimeter centimeters millimeters micron microns fathom fathoms furlong furlongs angstrom parsec parsecs m cm ft km', 'acre acres hectare hectares ha m² ft²',
  'teaspoon teaspoons tablespoon tablespoons cup cups pint pints quart quarts gallon gallons liter liters litre litres milliliter milliliters barrel barrels bushel bushels ml L cm³', 'gram grams kilogram kilograms milligrams ounce ounces pound pounds stone ton tons tonne tonnes grain grains carat carats kg g lb',
  'second seconds minute minutes hour hours day days week weeks fortnight fortnights month months year years h min', 'joule joules kilojoules calorie calories kilocalories btu kJ kWh', 'watt watts kilowatt kilowatts megawatts horsepower hp kW', 'pascal pascals kilopascals atmosphere atmospheres psi kPa bar',
  'newton newtons lbf kgf N', 'radian radians degree degrees revolution revolutions °', 'byte bytes kilobytes megabyte megabytes gigabyte gigabytes terabytes MB', 'volt volts millivolts kilovolts V mV', 'mph knots km/h m/s', 'rpm Hz'].map((x) => x.split(' '));
const SMALL = /^(?:[acfhjkntvbw]|°[cf]|[km]?ω|gy|mbit\/s)$/;
const form = (t) => { const n = tree.parse(t); return n.k === 'refused' || n.k === 'other' ? 'refused' : write.forEngine(n); };
let compared = 0, small = 0, wrong = 0;
const bad = (what, ...more) => { wrong++; console.log('DIFFERS ' + what + '\n    ' + more.join('\n    ')); };
for (const l of KINDS) for (const a of l) for (const b0 of l) for (const b of new Set([b0, b0.toLowerCase()])) {
  if (a === b || a === 'in') continue;
  const p = /^[$€£]$/.test(a) ? a + '5' : '5 ' + a, x = form(p + ' in ' + b), y = form(p + ' to ' + b);
  compared++;
  if (x === y || x === 'refused') continue; // (what is said to be unknown is no wrong value)
  if (b !== b0 && SMALL.test(b)) small++; else bad(p + ' in ' + b, 'in: ' + x, 'to: ' + y);
}
for (const l of NAMES) for (const a of l) for (const b of l) {
  if (a === b) continue;
  const x = form('5 ' + a + ' in ' + b), y = form('5 ' + a + ' to ' + b); compared++;
  if (x !== y && x !== 'refused') bad('5 ' + a + ' in ' + b, 'in: ' + x, 'to: ' + y);
}
const STAY = { '12 in': '12*in', '5 in cm': '5*in*cm', '5 kg in cm': '5*kg*in*cm', '5 in in cm': '(5*in) to cm', '3 ft 2 in in cm': '((3*ft)+(2*in)) to cm', '5 lbf in': '5*lbf*in', '2 in x': '2*in*x', '5 x in cm': '5*x*in*cm', '2 in + 3 in': '(2*in)+(3*in)', '5 in 3 cm': '5*in*3*cm', '5 N in m': '5*N*in*m',
  '2 m in V': '2*m*in*V', '5 ft + 3 kg in cm': '(5*ft)+(3*kg*in*cm)', '5 lx in m': '5*lx*in*m', '5 in V': '5*in*V', '5 usd in cm': '5*usd*in*cm', '5 cm in usd': '5*cm*in*usd', '6 in a': '6*in*a', '5 g in ml': '5*g*in*ml', 'a in b': 'a*in*b', '$5 in cm': '$*5*in*cm', '5 dollars in all': '5*dollars*in*all' };
for (const [t, want] of Object.entries(STAY)) { compared++; if (form(t) !== want) bad(t, form(t), want); }
(async () => {
  const { engineOf, Engine, OPTS } = require('./engine.cjs'), at = engineOf(ROOT);
  if (!at.there) { console.log('no engine here: the values were not worked out'); if (process.env.CI) process.exit(2); }
  else {
    const E = new Engine(at); await E.send({ cmd: 'init' });
    const VALUES = [['20 °C in F', 20 * 9 / 5 + 32], ['70 °F in C', (70 - 32) * 5 / 9], ['5 V in mV', 5000], ['500 mA in A', 0.5], ['180 deg in rad', Math.PI], ['5 mol in ' + 'mmol', 5000], ['100 Mbit/s in MB/s', 12.5], ['5 L in ml', 5000], ['1 kWh in kj', 3600], ['5 kΩ in Ω', 5000]];
    for (const [t, want] of VALUES) {
      const r = await E.ask({ cmd: 'calc', expr: form(t), opts: OPTS, store: false, timeout: 3000, max_chars: 200 }), got = r ? parseFloat(String(r.result).split(/ [=≈] /).pop().replace(/ /g, '')) : NaN;
      compared++;
      if (!(Math.abs(got - want) < 1e-9 * Math.abs(want))) bad(t, String(r && r.result), String(want));
    }
    E.p.kill();
  }
  console.log(JSON.stringify({ compared, small, wrong }));
  process.exit(wrong ? 1 : compared > 4000 ? 0 : 2);
})().catch((e) => { console.error(e); process.exit(2); });
