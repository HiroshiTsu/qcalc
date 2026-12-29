// What was put off "to the next version" in the records of 2.2.1 to 2.3.0 and on the board, asked again of the version of now (2.3.1, D-195; the table with what was done is in
// handoff/integration/fix-leftover-3-231.md). Each line is one text, or lines that follow one another (⏎), as a person types them, through the page's reading and the app's engine.
//   node tests/reading/leftover-231.cjs [--list]      READ_ENGINE: another engine
'use strict';
const path = require('node:path'), { Version, plain } = require('./against-old.cjs');
const NO = null, deg = 'deg', gra = 'gra';
// [the number of the record, what is typed, the answer without its spaces (the last form, after = or ≈), as a text or a RegExp; NO: said, not worked out; set: the unit of the angles]
const ROWS = [
  // ± (typed by the user)
  ['NG-234', '4.5±2.3 m ⏎ #1 × 3', '13.5±6.9m'], ['NG-734', '5 ± 0.1 ⏎ #1 × 3', '15.00±0.30'], ['NG-905', '512 ± 1 ⏎ ans × 3', '1536.0±3.0'], ['NG-512', 'x^2 ± 1', '(x²)±1'], ['NG-512', '10^3 ± 5', '1000.0±5.0'], ['NG-820', '1.5×10^3 ± 5 m', '1.5000±0.0050km'],
  ['NG-331', '10 ± 5 ± 2', '10.0±7.0'], ['define-ans-222', 'kk := 1.5±0.1 ⏎ kk', '1.50±0.10'],
  // texts, bases, and the answer true
  ['NG-712', '1/3 "a.b"', '"a.b"/3'], ['NG-735', '7 ⏎ ¬0 ∨ 0 ⏎ ans + 1', '2'], ['against-right-221', "2 × '3' ⏎ ans × 2", "4'3'"], ['NG-545', '[1 2] × 2', '[24]'],
  // what is read
  ['RD-1', 'sin(0.5)!', '0.885738135064471'], ['RD-2', 'logx + 1', '1+ln(x)'], ['RD-4', '5e-1!', '0.886226925452758'], ['RD-4', '1e+1!', '3628800'], ['RD-5', 'sgn 2 + 1', '2'], ['RD-5', 'zeta 3 + 1', '2.20205690315959'], ['RD-7', 'log₂ log₃5e-1', '−0.664448707453889+4.53236014182719i'],
  ['C1', 'ln²(x)', 'ln(x)²'], ['C2', '√5e-2', '0.223606797749979'], ['C3', '2e3²', '4000000'], ['C4', 'ln sin x', 'ln(sin(x))'], ['C5', 'log2 8(5)', '5.32192809488736'], ['C6', '3×2%−2%', '0.0588'], ['C6', '3²!', '362880'], ['C6', '50%^2', '0.25'], ['C6', 'ln^-1(x)', NO],
  ['NG-800', '|-2|+5|3|1', NO], ['NG-235', 'log 8, 2', '3'], ['NG-235', 'round 2.345, 1', '2.3'], ['NG-235', 'zeta 3, 2', '0.202056903159594'], ['NG-87', '2k! / 2k!', '1'], ['bare-check-221', 'x + 1 where x = 2,', NO], ['C5', 'log₂ 2x where x = 4', '3'], ['C5', '∜16x where x = 81', '6'],
  ['D-181', 'dy/dx', NO], ['D-181', 'd/dx', NO], ['NG-31', 'psi²(6)', '2.91083749853516'], ['NG-823', 'mean(2, nCr^2(2,1))', '3'], ['NG-823', '(lg = 0) xor 1', NO], ['bare-check-221', 'max(5 nCr 2, 3)', '10'], ['own-units-221', 'm := 3 ⏎ 5 mm', '5mm'], ['NG-554', 'd := 4 ⏎ dd', '16'],
  ['NG-536', 'normcdf(1.5)', NO], ['NG-83', 'max(5,)', NO], ['NG-84', '7××3', NO], ['NG-85', '5 mod^2(3)', NO], ['NG-99', '6 nCr(21, 2)', '1260'], ['NG-99', 'nCr^3(5, 1)', '125'], ['perceived', '10 fps', NO], ['NG-203', 'e^(iπ/5) − (cos(π/5 rad) + i sin(π/5 rad))', /^(?:0|[−-]?\dE−1[5-9]|0[+−]0i)$/, deg],
  ['LF-1', '2 0x1E', NO],
  // (AD-1: the words add and times that are functions of what is in their brackets: the answer was 0; cube -3 was refused)
  ['AD-1', 'add(5)(2)', '10'], ['AD-1', 'add(2.5)', '2.5'], ['AD-1', 'multiply(5)', '5'], ['AD-1', 'add(5) to 6', NO], ['AD-1', 'add (1+3) km and 7 km', NO], ['AD-1', 'add(1+3) km and 7 km', NO], ['AD-1', 'times(5)(2)', '10'], ['AD-1', 'times(3, 4)(2)', '24'], ['AD-1', 'cube -3', '−27'], ['AD-1', '7 times add(5)(2)', '70'] /* (the word outside is read by the phrases since 2.3.2) */, ['AD-1', '7 times 5(2)(3)', NO],
  // the engine
  ['bare-check-221', 'gammainc(7, e^9)', '720'], ['NG-30', 'betainc(0.6, log(4, 3), 2)', '0.789806328960128'], ['NG-86', '1/500 + rem(π, π)/15', '0.002'], ['NG-821', 'mod(0.5, π)', '0.5'], ['NG-431', 'e^(2^29)', '3.76674572871782E233160074'], ['NG-430', 'romberg(x, 0, 1, 6, 1e10)', '0.5'],
  ['engine-large-221', 'mod(π, π)', '0'], ['NG-174', '5 kg to W/m°C', NO], ['engine-fixes-221', 'diff(subtract(7, x), x)', '−1'], ['NG-88', 'cauchydist(-1, 0, 1)', '0.159154943091895'], ['NG-87', 'pmt(0, 12, 1000)', '−83.3333333333333'], ['NG-89', 'gammadist(0, 1, 2)', '0.5'], ['NG-100', 'fresnels(7)', '0.499704789453447'], ['NG-100', 'zeta(2, 0.3)', '12.2453645461077'],
  ['NG-755', '-300 °C to K', /./], ['NG-565', '[[max([1:3])], [7]]', '[3;7]'], ['set_ans', '(47 593.372 593)^(11:42:35) ⏎ ans / ans', '1'], ['names-230', 'p(r) := r^2 + r! ⏎ p(3)', '15'],
  // found while the others were looked at: LM-1 (limit), AN-1 (an inverse function beside an angle)
  ['LM-1', 'limit(ln(x^2+1)/ln(x^3+1), ∞)', '0.666666666666667'], ['LM-1', 'limit((x+1)!/(x!*x), ∞)', '1'], ['LM-1', 'limit(x!^(1/x)/x, ∞)', '0.367879441171442'], ['LM-1', 'limit(gamma(x)*x, 0)', '1'], ['LM-1', 'limit(sin(x)/x, 0)', '1'],
  ['AN-1', 'arctan(1) + 45°', '90', deg], ['AN-1', 'arctan(1) + 45°', '1.5707963267949'], ['AN-1', 'arctan(1) + 45°', '100', gra], ['AN-1', 'arcsin(0.5) = 30°', 'true', deg], ['AN-1', 'arcsin(0.5) = 30°', 'true'], ['AN-1', 'sin⁻¹(0.5) = 30°', 'true', deg], ['AN-1', '180° − 60° − arcsin(0.5)', '90', deg], ['AN-1', 'arctan(1) > 60°', 'false', deg],
  ['AN-1', 'θ := 30° ⏎ θ + arcsin(0.5)', '60', deg], ['AN-1', 'a := arcsin(0.5) ⏎ 30° = a', 'true', deg], ['AN-1', 'a := arcsin(0.5) ⏎ sin(a + 30°)', '0.866025403784439', deg], ['AN-1', 'a := arcsin(0.5) ⏎ a + 1', '31', deg],
  ['AN-1', 'sin(arcsin(0.5) + 30°)', '0.866025403784439', deg], ['AN-1', 'sin(arcsin(0.5) + 30°)', '0.866025403784439'], ['AN-1', 'max(arctan(1), 30°)', '45', deg], ['AN-1', 'arctan(1) + π/4 rad', '90', deg], ['AN-1', 'arcsin(0.5)/45°', '0.666666666666667', deg], ['AN-1', '45° + 1', '45°+1', deg], ['AN-1', 'arcsin(0.5) + 1', '31', deg],
];
(async () => {
  const V = await new Version(path.join(__dirname, '../..')).start(), bad = [];
  for (const [id, text, want, set] of ROWS) {
    const lines = text.split(' ⏎ '), n = lines.length - 1; let r = null;
    // (#1 and ans: the line before it is its history; a name: defined in the engine, and the page asks which there are)
    const uses = /#1|ans/.test(lines[n]);
    for (const [i, line] of lines.entries()) {
      if (uses && i === n - 1) continue;
      r = await V.type({ t: line, set, first: uses && i === n ? lines[n - 1] : undefined, stay: i < n || n > 0 });
      if (i < n) await V.page({ set }).defs.refresh();
    }
    if (n > 0 && !uses) await V.type({ t: 'forget := 1' }); // (a new engine for the next one)
    const last = r.text === undefined ? '' : plain(String(r.text).split(/ [=≈] |^[=≈] /).pop());
    const ok = want === NO ? !!r.no && !/^(?:TIME|THROWS|NONE)/.test(r.no) : r.no ? false : want instanceof RegExp ? want.test(last) : last === want;
    if (!ok) bad.push(id);
    if (!ok || process.argv.includes('--list')) console.log((ok ? '     ' : 'WRONG') + ' ' + id.padEnd(16) + ' ' + text + (set ? ' (' + set + ')' : '') + ' → ' + (r.no ? 'said: ' + String(r.no).slice(0, 90) : r.text) + (ok || want === NO ? '' : ', not ' + want));
  }
  console.log(JSON.stringify({ rows: ROWS.length, wrong: bad.length }));
  process.exit(bad.length ? 1 : 0);
})();
