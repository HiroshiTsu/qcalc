// (2.3.1, D-197) The gray only where a dose is typed: m²/s² and J/kg are its dimension, and libqalculate writes (5 m/s)² as 25 Gy, 4186 J/(kg °C) × 5 K as 20.93 kGy. By the engine alone, with ans, variables
// and functions of the user's, the three ways to work out, and an ans that is given back (set_ans).
//   node tests/engine/dose-unasked.cjs [engine]      Exit code 0: all as they are here (with the engine of 2.3.0: 32 of 44 are not)
'use strict';
const path = require('node:path'), { Engine, engineOf } = require('../reading/engine.cjs');
if (process.argv[2]) process.env.READ_ENGINE = path.resolve(process.argv[2]);
// [what is typed, the answer (after the last = or ≈, no spaces), opts]; one after the other, each kept as = keeps it
const ASK = [
  // no dose: a speed squared, g·h, a potential
  ['(5 m/s)^2', '25m²/s²'], ['ans', '25m²/s²'], ['ans * 2', '50m²/s²'], ['9.8 m/s^2 * 10 m', '98m²/s²'], ['(5 km/h)^2', '1.929012346m²/s²'], ['5 m^2/s^2', '5m²/s²'], ['(1/3 m/s)^2', '0.1111111111m²/s²'],
  ['0.5 * (20 m/s)^2 + 9.8 m/s^2 * 3 m', '229.4m²/s²'], ['[(5 m/s)^2, 3]', '[(25m²/s²)3]'], ['x^2 where x=5 m/s', '25m²/s²'], ['(5 m/s)^2 * 3 m', '75m³/s²'], ['(5 m/s)^4', '625m⁴/s⁴'], ['v1d := (5 m/s)^2', '25m²/s²'],
  ['v1d', '25m²/s²'], ['v1d * 2', '50m²/s²'], ['c^2', '89875517873681764m²/s²'], ['G * 5.97E24 kg / 6371 km', /^(?:62539\d{3}|6\.25\d*E7).*m²\/s²$/],
  // an energy or a power of a mass
  ['4186 J/(kg °C) * 5 K', '20.93kJ/kg'], ['100 J / 2 kg', '50J/kg'], ['334 kJ/kg', '334kJ/kg'], ['5 J/kg', '5J/kg'], ['5 J/g', '5kJ/kg'], ['1 kW*h / kg', '3.6MJ/kg'], ['1000 cal / 5 g', '836.8kJ/kg'], ['-4000 J / (3 kg)', '−1.333333333kJ/kg'],
  ['8.314 J/(mol K) * 300 K / (0.029 kg/mol)', '86.00689655kJ/kg'], ['f1d(x) := x * 5 J/kg', null], ['f1d(3)', '15J/kg'],
  // (RT-1) each value of a row by itself: 3 kg was 3 J·s²/m² beside a speed squared; a power of a mass is W/kg
  ['[(5 m/s)^2, 3 kg, 2000 J/kg]', '[(25J/kg)(3kg)(2kJ/kg)]'], ['[(5 m/s)^2; 3 kg; 5 m]', '[(25m²/s²);(3kg);(5m)]'], ['[(3 m/s)^2, 2 Gy, 3 kg]', '[(9Gy)(2Gy)(3kg)]'], ['[1/3 J/kg, 4/3 kJ/kg, 3 kg]', '[(0.3333333333J/kg)(1.333333333kJ/kg)(3kg)]'],
  ['10 W / (2 kg)', '5W/kg'], ['5 kW/kg', '5kW/kg'], ['0.08 W/kg * 1 h', '288J/kg'],
  // (D-228) the values after where are typed too; no gray and no sievert to divide by
  ['\\x * 2 where \\x = 5 Gy', '10Gy'], ['\\x * 2 where \\x = 5 J/kg', '10J/kg'], ['1/2 * \\P * \\a^2 where \\P = (3*W) and \\a = ((7*m)/s)', '73.5J·W/kg'], ['1/2 * 3 W * (7 m/s)^2', '73.5J·W/kg'], ['x where x = y^2 and y = 5 m/s', '25m²/s²'],
  ['1/(9.8 m/s^2)', '0.1020408163s²/m'], ['ans * 2', '0.2040816327s²/m'], ['(3 s)^2/(2 m)', '4.5s²/m'], ['0.1 s^2/m', '0.1s²/m'], ['x/(9.8 m/s^2) where x = 1', '0.1020408163s²/m'], ['1/(9.8 m/s^2)^2', '0.0104123282s⁴/m²'],
  ['5 mol/(9.8 m/s^2)', '0.5102040816mol·s²/m'], ['[1/(9.8 m/s^2), 3 kg]', '[(0.1020408163s²/m)(3kg)]'], ['2 K/(4186 J/(kg K))', '0.0004777830865kg·K²/J'], ['2*pi*sqrt(1 m/(9.8 m/s^2))', '2.007089923s'], ['1/(5 J/kg)', '200g/J'],
  // the other settings: exact, SI
  ['4000 J / (3 kg)', '(4/3)kJ/kg', { approx: 'exact' }], ['(1/3 m/s)^2', '(1/9)m²/s²', { approx: 'exact' }], ['(5 m/s)^2', '25m²/s²', { units: 'si' }], ['(5 m/s)^2', '25m²/s²', { units: 'none' }],
  // ans given back
  [{ cmd: 'set_ans', expr: '25 m^2/s^2' }, null], ['ans', '25m²/s²'], ['ans + 1 m^2/s^2', '26m²/s²'],
  // a dose: as before
  ['25 Gy', '25Gy'], ['ans * 2', '50Gy'], ['2 Gy + 1 m^2/s^2', '3Gy'], ['100 J/kg to Gy', '100Gy'], ['9.8 m/s^2 * 10 m to Gy', '98Gy'], ['2 Gy to J/kg', '2J/kg'], ['2 Sv * 3', '6Sv'], ['v2d := 5 Gy', '5Gy'], ['v2d * 2', '10Gy'], ['f2d(x) := x * 2 Gy', null], ['f2d(3)', '6Gy'],
  [{ cmd: 'set_ans', expr: '25 Gy' }, null], ['ans * 2', '50Gy'],
  ['1/(2 Gy)', '500kGy^−1'], ['1/(2 Sv)', '500kSv^−1'], ['5 m/(3 mSv)', '1.666666667km/Sv'], ['1/x where x = 2 Sv', '500kSv^−1'],
  // (the name is that of the unit typed: a dose of 15 mSv is not 15 mGy)
  ['3 mSv/h * 5 h', '15mSv'], ['ans * 2', '30mSv'], ['3 mGy/h * 5 h', '15mGy'], ['ans * 2', '30mGy'], ['20 uSv/h * 365 d', '175.2mSv'], ['100 mrem/h * 2 h', '2mSv'], ['\\x * 5 h where \\x = 3 mSv/h', '15mSv'], ['[3 mSv/h * 5 h, 2 m]', '[(15mSv)(2m)]'],
  ['5 m/(3 mGy)', '1.666666667km/Gy'], ['2 mSv + 3 mGy', '5mGy'], ['3 mSv/h * 5 h to Gy', '0.015Gy'], ['2 Sv * 3 kg', '6J'],
];
(async () => {
  const at = engineOf(path.join(__dirname, '../..')); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const E = new Engine(at), bad = []; let n = 0; await E.send({ cmd: 'init' });
  for (const [q, want, more] of ASK) {
    const r = await E.send(typeof q === 'string' ? { cmd: 'calc', expr: q, opts: Object.assign({ angle: 'rad', approx: 'auto', precision: 10, base: 10 }, more), store: true, preview: false, timeout: 20000 } : Object.assign({ timeout: 20000 }, q));
    const got = r && r.ok ? String(r.result).split(/ [=≈] /).pop().replace(/\s/g, '') : 'no answer: ' + JSON.stringify(r).slice(0, 120);
    if (want === null ? !(r && r.ok) : (n++, want instanceof RegExp ? !want.test(got) : got !== want)) bad.push((typeof q === 'string' ? q : q.cmd + ' ' + q.expr) + (more ? ' ' + JSON.stringify(more) : '') + ': ' + got + ', not ' + want);
  }
  E.p.kill(); for (const b of bad) console.log('NG  ' + b);
  console.log(JSON.stringify({ checks: n, failed: bad.length })); process.exit(bad.length || n < 40 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
