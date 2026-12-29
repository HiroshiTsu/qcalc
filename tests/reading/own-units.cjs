// A variable of the user's with the name of a unit or a constant changes nothing but that name (NG-844). The engine puts a unit out of use while a variable has its name, and all that is written in it:
// after m := 5 kg, m c² was 11.23 TN·g²/pm, after m = 3, 5 cm was 13.49 GHz and 7 Da a ninth of it, in 2.2.0 too, without a word. Each letter is made a variable, and then
//   - every constant and unit below is what it was without it; the variable has its value, alone and run on (2m, mx), and what the engine lists is its name as typed;
//   - an answer in that unit, read again (#1, a tap), is still in the unit; the variable deleted, the letter is the unit again.
//   node tests/reading/own-units.cjs [--all]
// Exit code 0: all of it holds.
'use strict';
const path = require('node:path');
const { engineOf, Engine } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), ALL = process.argv.includes('--all');
const LETTERS = Array.from('abdghlmostuABCDFHJKLNPRSTUVWcGkα').concat(['Pa', 'eV', 'min', 'bar', 'day', 'ub', 'km']);
const SAME = ['speed_of_light', 'planck', 'newtonian_constant', 'standard_gravity', 'boltzmann', 'electron_mass', 'elementary_charge', 'rydberg', 'avogadro', 'stefan', 'bohr_radius', 'electric_constant', '7 Da', '7 eV', '7 ly', '7 hp', '7 atm to kPa', '100 °C to K', '5 cm', '5 km', '5 kg', '3 MeV', '2 kWh', '5 mol',
  '60 km/h to mph', '1 inch to cm', '5 mL', '20 kHz', '5 mV', '3 kN', '5 mT', '4 nF', '5 cm to m', '2 kJ', '5 kPa', '3 weeks'];
(async () => {
  const P = pages(ROOT).dot, bad = [];
  let n = 0;
  const hold = (l, what, a, b) => { n++; if (a !== b) bad.push(l + ' := 3   ' + what + '   ' + a + '   not ' + b); if (ALL) console.log(l, what, a); };
  let E = new Engine(engineOf(ROOT)); await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
  { const again = P.defs.refresh; P.defs.refresh = () => { P.fresh.defsChanged(); return again(); }; } // (as the page does after a definition: invalidateCatalogs)
  const calc = (t, store = false) => P.send('calc', { expr: P.normalizeExpr(t), opts: P.optsFor('1'), store, timeout: 4000 });
  const value = async (t) => { const no = P.formatProblem(t); if (no) return 'NO ' + no; const r = await calc(t); return String(r && r.result) + ((r && r.messages) || []).filter((m) => m.type === 'error').map((m) => ' ! ' + m.text).join(''); };
  const was = {}; for (const t of SAME) was[t] = await value(t);
  // (a letter's own unit, and what is written with it: '5 mV' has both the m and the V)
  for (const l of LETTERS) {
    const unit = await value('7 ' + l), kept = await calc('7 ' + l + ' to ' + l), made = await calc(l + ' := 3', true);
    await P.defs.refresh();
    if (!P.defs.vars.has(l)) { bad.push(l + '   not made: ' + JSON.stringify(made).slice(0, 160)); continue; }
    for (const t of SAME) if (!(l === 'h' && /\/h/.test(t)) && !new RegExp('(?<![\\p{L}])' + l + '(?![\\p{L}])', 'u').test(l.length > 1 ? t : '')) hold(l, t, await value(t), was[t]); // (km/h has the h itself)
    hold(l, l, await value(l), '3'); hold(l, '2' + l, await value('2 × ' + l), '6'); hold(l, 'max(' + l + ', 2)', await value('max(' + l + ', 2)'), '3');
    if (l.length === 1 && !/[ek]/.test(l)) hold(l, 'x' + l + ' where x = 2', await value('x × ' + l + ' where x = 2'), '6');
    if (l.length === 1 && !'cGkα'.includes(l) && kept && kept.ok && String(kept.result) === '7 ' + l) {
      const again = P.core.value.insertText({ result: kept.result, input: kept.result, n: 1 });
      hold(l, 'its answer read again, ' + again, await value(again), unit);
    }
    const D = await P.send('user_defs');
    hold(l, 'listed', (D.variables || []).map((v) => v.name + '=' + v.value).join(), l + '=3');
    await calc('q := 2 × ' + l + ' + 1', true); await P.defs.refresh();
    hold(l, 'q := 2 ' + l + ' + 1', await value('q'), '7');
    hold(l, l + ' made 4', String((await calc(l + ' := 4', true)).result), '4'); await P.defs.refresh();
    hold(l, l + ' is 4', await value(l), '4');
    for (const v of ['q', l]) await P.send('delete_def', { kind: 'variable', name: v });
    await P.defs.refresh();
    hold(l, 'deleted', await value('7 ' + l), unit);
  }
  // (saved in the screen of the variables, and QCalc opened again)
  // (2.3.0, NG-366, D-170: until then it was refused, and a variable m could not be kept; the engine has it as m__v, and the metre stays)
  hold('m', 'new in the screen', (await P.send('define_var', { name: 'm', value: '5 kg' })).ok, true);
  await calc('m := 2', true); await P.defs.refresh(); await P.send('define_var', { name: 'm', value: '5 kg' }); await P.defs.refresh(); hold('m', 'm c² (saved)', await value('m c² to J'), await value('5 kg × speed_of_light² to J'));
  await calc('7', true); await calc('b := 10', true); await P.defs.refresh(); hold('b', 'ansb + 3', await value('ansb + 3'), '103');
  // (f(x) := a x + b made before its a and b is of the values they are given later)
  await calc('f(x) := a x + b', true); P.defs.made({ parsed: 'save(a x + b, "f(x)")', result: '' }, 'f(x) := a x + b'); await calc('a := 2', true); await calc('b := 3', true); await P.defs.refresh(); hold('a', 'f(4)', await value('f(4)'), '11');
  for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
  console.log(JSON.stringify({ right: n - bad.length, wrong: bad.length }));
  process.exit(bad.length || n < 1400 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
