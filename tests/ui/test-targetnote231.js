// (2.3.1, S-14 to S-16, S-20, S-23, S-24) What stands after "to": a unit of another quantity is said under the answer, in one place for every unit of the engine; turns and Hz, a temperature
// to C or F, and cis in degrees. Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-targetnote231.js
const lib = require('./lib-review210.js'), { chromium, counter } = lib;
const BASE = process.argv.slice(2).find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', C = counter();
(async () => {
  const browser = await chromium.launch(), H = await lib.open(browser, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', angle: 'deg' } } });
  const said = [['70 kg to N', 'mass'], ['5 lb to N', 'mass'], ['5 kg/cm2 to MPa', 'kg/m²'], ['1 cal to kg', 'energy'], ['5 m to kg', 'length'], ['5 mg/dL to mmol/L', 'density'], ['100 Hz to s', 'frequency'], ['5 MB to kg', 'MB'], ['5 rad/s to Hz', 'rad·s-1'], ['5 USD to kg', '$'], ['5 kg to USD', 'mass'], ['5 lm to lx', 'lm'], ['5 kg to MB', 'mass'], ['3 thm to Bq', 'energy'], ['3 Bq to J', 'radioactivity'], ['5 Hz to Bq', 'frequency'], ['5 kBq to Hz', 'radioactivity'], ['5 Gy to Sv', 'absorbed dose'], ['5 mSv/h to mGy/h', 'equivalent dose'], ['60 rpm to Bq', 'frequency'], ['5 kVAr to kW', 'reactive power']];
  const quiet = [['5 lbf to N', '22.241'], ['5 ft 3 in to cm', '160.02 cm'], ['5 kcal to kJ', '20.92 kJ'], ['5 MBq to Ci', 'Ci'], ['5 rem to mSv', '50 mSv'], ['2 J/kg to Gy', '2 Gy'], ['5 Hz to 1/s', '5 s'], ['5 kWh to J', '18,000,000 J'], ['5 W to hp', 'hp'], ['255 to hex', '0xFF'], ['5 USD/h to EUR/day', '€/d'], ['x m to km', 'km'], ['5 MB/s to Mbit/s', '40 megabits/s'], ['[1 m, 2 m] to cm', '200 cm'], ['30° to rad', 'rad'], ['2 rad to °', '114.59'], ['5 dB to bel', 'bel'], ['5 ft to base', 'm'], ['1:30 to min', '90 min'],
    ['3000 rpm to Hz', '50 Hz'], ['50 Hz to rpm', '3000 rpm'], ['20 °C to F', '68 °F'], ['300 K to C', '26.85 °C'], ['cis(60)', '0.5 + 0.866']];
  for (const [t, what] of said) { const r = await H.calc(t); C.check('TN01', t + ': no answer, and why', r.added === 0 && /is a unit of another quantity/.test(r.msg) && r.msg.includes('this is: ' + what), [r.shown, r.msg.slice(0, 120)]); }
  for (const [t, a] of quiet) { const r = await H.calc(t); C.check('TN02', t + ': ' + a, r.added === 1 && r.shown.includes(a) && !/another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
  for (const [t, a] of [['100 Ω to S', '100 Ω was turned into S'], ['5 L/100km to mpg', 'one over it'], ['5 mpg to L/100 km', 'one over it'], ['3 J to Hz', '3 J was turned into Hz'], ['3 thm to Hz', '3 thm was turned into Hz'], ['5 J to N m', 'a torque has the same unit'], ['5 ft lbf to J', 'a torque has the same unit'], ['10 kVA to kW', 'power factor of 1'], ['1 eV to K', '1 eV was turned into K']]) { const r = await H.calc(t); C.check('TN04', t + ': a relation of physics, said', r.added === 1 && r.msg.includes(a), [r.shown, r.msg.slice(0, 120)]); }
  for (const t of ['5k to cm', '1 MB to Mb', '5 kN to kn', '9 to mol/L', '3 m to dry', '3 m to cm,mm', '70 kg to N + 1 N', '5 m to kg to g', '70 kg to 5 N', 'x to N where x = 70 kg']) { const r = await H.calc(t); C.check('TN03', t + ': asked, or said that it is no unit of this', r.added === 0 && (/^(5k|1 MB|5 kN|3 m to dry)/.test(t) ? /two ways/ : /another quantity/).test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
  // what stopped leaves nothing behind: ans, and a name that had a value
  await H.calc('6 + 1'); await H.calc('70 kg to N'); { const r = await H.calc('ans + 1'); C.check('TN05', 'after 70 kg to N ans is still 7', r.shown.includes('8'), r.shown); }
  await H.calc('qq := 4'); { const r = await H.calc('qq := 70 kg to N'), v = await H.calc('qq + 1'); C.check('TN05', 'qq := 70 kg to N leaves qq as it was', r.added === 0 && v.shown.includes('5'), [r.msg.slice(0, 90), v.shown]); }
  { const r = await H.calc('70 kg to N'); C.check('TN06', 'mass to force: its weight on Earth offered', r.msg.includes('70 kg × 9.80665 m/s² to N'), r.msg); const v = await H.calc('70 kg × 9.80665 m/s² to N'); C.check('TN06', 'and that is worked out', v.shown.includes('686.4655'), v.shown); }
  // (2.3.1, full test 51999483411) one over a second: turns, radians, a frequency and radioactivity are four things
  for (const t of ['60 rpm to Bq', '2 rad/s to Bq', '60 rpm to Ci', '50 Hz to rad/s', '50 Hz to deg/s', '50 Bq to rad/s', '50 Bq to rpm', '2 rad/s to Hz', '5 lm to lx', '5 cd to lx']) { const r = await H.calc(t); C.check('TN09', t + ': no answer, and why', r.added === 0 && /is a unit of another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
  for (const [t, a] of [['5 N m × 3000 rpm to W', '1570.796 326 794 9 W'], ['300 rad/s × 0.5 m to m/s', '150 m/s'], ['10 m/s / (0.5 m) to rad/s', '20 rad/s'], ['2π × 50 Hz to rad/s', '314.159 265 358 979 rad/s'], ['2π × 50 Hz to deg/s', '18,000'], ['60 rpm to deg/s', '360'], ['3000 rpm to rad/s', '314.159 265 358 979 rad/s'], ['60 rpm to Hz', '1 Hz'], ['50 Hz to rpm', '3000 rpm'],
    ['100 lm/sr to cd', '100 cd'], ['5 cd × 2 sr to lm', '10 lm'], ['5 cd/m² to lm/(m² sr)', '5 lm/(sr·m²)']]) { const r = await H.calc(t), x = r.shown.replace(/[\u202f\u00a0]/g, ' '); C.check('TN09', t + ': ' + a, r.added === 1 && x.includes(a) && !/rad$|·rad(?!\/s)/.test(x), [x, r.msg.slice(0, 120)]); }
  { await H.calc('7'); await H.calc('5 N m × 3000 rpm to W'); const r = await H.calc('ans2 + 1'); C.check('TN09', 'the power kept once: ans2 is the 7 before it', r.shown.includes('8'), r.shown); }
  // names of the user's that are units too (USD := 3 made 100 EUR to USD ¥5950 USD): after to it is the unit; what is converted has the variable in it
  for (const t of ['USD := 3', 'min := 7', 'ft := 2', 'mph := 4']) await H.calc(t);
  for (const [t, a] of [['100 EUR to USD', '$'], ['5 km to ft', '16,404.19'], ['60 km/h to mph', '37.28']]) { const r = await H.calc(t); C.check('TN07', t + ' beside a variable of that name: ' + a, r.added === 1 && r.shown.includes(a), [r.shown, r.msg.slice(0, 120)]); }
  for (const t of ['5 km to ft/h', '5 km to s/ft', '90 min to h', '100 USD to EUR']) { const r = await H.calc(t); C.check('TN07', t + ' beside a variable of that name: no answer, and why', r.added === 0 && /is a unit of another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
  await H.ctx.close();
  // the answers written in base 2 or 16: a right conversion is one there too
  for (const base of [2, 16]) {
    const B = await lib.open(browser, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', base } } });
    for (const t of ['x = 5 km to m', '100 Mbps to MB/s', '100 euros to dollars', '5 GB to Mbit']) { const r = await B.calc(t); C.check('TN08', 'base ' + base + ', ' + t + ': an answer', r.added === 1 && !/another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
    for (const t of ['70 kg to N', '3 lm to lx']) { const r = await B.calc(t); C.check('TN08', 'base ' + base + ', ' + t + ': none, and why', r.added === 0 && /is a unit of another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
    await B.ctx.close();
  }
  // "Always exact": the engine tells no dimension of a unit with π in it (pc, Oe, rpm), and each of these was refused as another quantity
  { const X = await lib.open(browser, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', approx: 'exact' } } });
    for (const [t, a] of [['60 rpm to Hz', '1 Hz'], ['60 Hz to rpm', '3600 rpm'], ['3 pc to km', 'km'], ['5 oersted to A/m', 'π'], ['3 u to kg', '4.98161721 × 10⁻²⁷'], ['3 Ry to J', '6.5396170833 × 10⁻¹⁸'], ['3 q_P to C', '√(α)'], ['5 km to m', '5000 m']]) { const r = await X.calc(t); C.check('TN10', 'always exact, ' + t + ': ' + a, r.added === 1 && r.shown.replace(/[,\u202f]|(?<=\d) (?=\d)/g, '').includes(a), [r.shown, r.msg.slice(0, 120)]); }
    for (const t of ['5 pc to kg', '60 rpm to Bq']) { const r = await X.calc(t); C.check('TN10', 'always exact, ' + t + ': none, and why', r.added === 0 && /is a unit of another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
    await X.ctx.close(); }
  // exact forms and polar ones, whose units the engine does not tell (F7-3): refused as another quantity too; and W for W·rad in every setting
  for (const [more, list] of [[{ approx: 'exact' }, [['sqrt(2) m to cm', '√(2) × cm'], ['ln(2)/(5730 year) to 1/s', 's−1'], ['5 N m × 3000 rpm to W', '500π W']]], [{ complex: 'polar' }, [['(1+2i) m to cm', ') cm'], ['5 N m × 3000 rpm to W', '7949 W']]], [{ base: 2 }, [['5 N m × 3000 rpm to W', '1 W']]]]) {
    const X = await lib.open(browser, BASE, C, { lang: 'en', numfmt: 'dot', store: { settings: Object.assign({ natural: false, auto_rates: false, numfmt: 'dot' }, more) } });
    for (const [t, a] of list) { const r = await X.calc(t), x = r.shown.replace(/[,\u202f]|(?<=\d) (?=\d)/g, ''); C.check('TN11', JSON.stringify(more) + ' ' + t + ': ' + a, r.added === 1 && x.includes(a) && !/rad/.test(x), [r.shown, r.msg.slice(0, 120)]); }
    { const r = await X.calc('sqrt(2) m to kg'); C.check('TN11', JSON.stringify(more) + ' sqrt(2) m to kg: none, and why', r.added === 0 && /is a unit of another quantity/.test(r.msg), [r.shown, r.msg.slice(0, 120)]); }
    await X.ctx.close();
  }
  C.check('TN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
