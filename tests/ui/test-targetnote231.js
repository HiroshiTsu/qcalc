// (2.3.1, S-14 to S-16, S-20, S-23, S-24) What stands after "to": a unit of another quantity is said under the answer, in one place for every unit of the engine; turns and Hz, a temperature
// to C or F, and cis in degrees. Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-targetnote231.js
const lib = require('./lib-review210.js'), { chromium, counter } = lib;
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter();
(async () => {
  const browser = await chromium.launch(), H = await lib.open(browser, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', angle: 'deg' } } });
  const said = [['70 kg to N', 'mass'], ['5 lb to N', 'mass'], ['5 kg/cm2 to MPa', 'kg/m²'], ['1 cal to kg', 'energy'], ['5 m to kg', 'length'], ['5 mg/dL to mmol/L', 'density'], ['100 Hz to s', 'frequency'], ['5 MB to kg', 'MB'], ['5 rad/s to Hz', 'rad·s-1'], ['5 USD to kg', '$'], ['5 kg to USD', 'mass'], ['5 lm to lx', 'lm'], ['5 kg to MB', 'mass']];
  const quiet = [['5 lbf to N', '22.241'], ['5 ft 3 in to cm', '160.02 cm'], ['5 kcal to kJ', '20.92 kJ'], ['5 J to N m', '5 N·m'], ['255 to hex', '0xFF'], ['5 USD/h to EUR/day', '€/d'], ['x m to km', 'km'], ['5 MB/s to Mbit/s', '40 megabits/s'], ['[1 m, 2 m] to cm', '200 cm'], ['30° to rad', 'rad'], ['2 rad to °', '114.59'], ['5 dB to bel', 'bel'], ['5 ft to base', 'm'], ['1:30 to min', '90 min'],
    ['3000 rpm to Hz', '50 Hz'], ['50 Hz to rpm', '3000 rpm'], ['20 °C to F', '68 °F'], ['300 K to C', '26.85 °C'], ['cis(60)', '0.5 + 0.866']];
  for (const [t, what] of said) { const r = await H.calc(t); C.check('TN01', t + ': no answer, and why', r.added === 0 && /is a unit of another quantity/.test(r.msg) && r.msg.includes('this is: ' + what), [r.shown, r.msg.slice(0, 120)]); }
  for (const [t, a] of quiet) { const r = await H.calc(t); C.check('TN02', t + ': ' + a, r.added === 1 && r.shown.includes(a) && !/another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
  for (const [t, a] of [['100 Ω to S', '100 Ω was turned into S'], ['5 L/100km to mpg', 'one over it'], ['5 mpg to L/100 km', 'one over it'], ['3 J to Hz', '3 J was turned into Hz'], ['3 thm to Bq', '3 thm was turned into Bq'], ['1 eV to K', '1 eV was turned into K']]) { const r = await H.calc(t); C.check('TN04', t + ': a relation of physics, said', r.added === 1 && r.msg.includes(a), [r.shown, r.msg.slice(0, 120)]); }
  for (const t of ['5k to cm', '1 MB to Mb', '5 kN to kn', '5 M to mol/L', '9 to mol/L', '3 m to dry', '3 m to Jy', '3 m to cm,mm', '70 kg to N + 1 N', '5 m to kg to g', '70 kg to 5 N', 'x to N where x = 70 kg']) { const r = await H.calc(t); C.check('TN03', t + ': asked, or said that it is no unit of this', r.added === 0 && (/^(5k|1 MB|5 kN|3 m to dry)/.test(t) ? /two ways/ : /another quantity/).test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
  // what stopped leaves nothing behind: ans, and a name that had a value
  await H.calc('6 + 1'); await H.calc('70 kg to N'); { const r = await H.calc('ans + 1'); C.check('TN05', 'after 70 kg to N ans is still 7', r.shown.includes('8'), r.shown); }
  await H.calc('qq := 4'); { const r = await H.calc('qq := 70 kg to N'), v = await H.calc('qq + 1'); C.check('TN05', 'qq := 70 kg to N leaves qq as it was', r.added === 0 && v.shown.includes('5'), [r.msg.slice(0, 90), v.shown]); }
  { const r = await H.calc('70 kg to N'); C.check('TN06', 'mass to force: its weight on Earth offered', r.msg.includes('70 kg × 9.80665 m/s² to N'), r.msg); const v = await H.calc('70 kg × 9.80665 m/s² to N'); C.check('TN06', 'and that is worked out', v.shown.includes('686.4655'), v.shown); }
  C.check('TN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
