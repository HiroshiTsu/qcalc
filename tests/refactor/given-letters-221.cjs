// fix/last-4-221 (2.2.1): letters that are given a value (where, the arguments of a function, the variable of a sum, an integral …), and units beside them
//   GL01 (NG-546) mv² is m · v²: the power belongs to the last letter, 2^mv is 2^m · v, as with x, y, z and as in 2.2.0
//   GL02 (NG-548) letters that are all given are their product, however a unit is spelled: ma, mg, at², cd, Pa
//   GL03 (NG-549) a unit in a value stays one: v = 3 m/s where m has a value too. 2a, nothing between, is twice a
//   GL04 (NG-547) 60km/h × 1/2 h is 60 km/h × (1/2 h)
//   GL05 (NG-550) 6 m/s // -2 m/s: the -2 m/s together
//   GL06 drawn, and written again from the drawing, it is the same calculation
//   GL08 names defined by the user among them: Gg with g = 4, at1 with t1 = 5
//   GL07 the answers of the engine, against the values put in by hand (tests/reading/given-letters.cjs)
// node --test tests/refactor/given-letters-221.cjs
'use strict';
const path = require('node:path'), { execFileSync } = require('node:child_process'), { test } = require('node:test'), assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs'), { engineOf } = require('../reading/engine.cjs'), { treeOf } = require('../lib/tree.cjs'), T = treeOf(), ROOT = path.dirname(T.at('app'));
const DRAW = '(0, eval)(' + JSON.stringify(T.read('app/assets', 'mathview.js')) + ');';
const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], DRAW + 'window.qa = { normalizeExpr, normalizeJa, engineForm, toDisplay, core: QalcCore, math: window.QMath };', {});
const sent = (t) => { const f = P.engineForm(P.normalizeExpr(P.normalizeJa(t))); return f.error ? 'refused: ' + f.error : f.expr; };
const all = (l) => { for (const [t, want] of l) assert.equal(sent(t), want, t); };
test('GL01 a power after letters is of the last', () => all([
  ['mv^2 where m = 2 and v = 3', '(\\m*(\\v^2)) where \\m = 2 and \\v = 3'], ['½mv² where m = 2 and v = 3', '((1/2)*\\m*(\\v^2)) where \\m = 2 and \\v = 3'],
  ['mv! where m = 2 and v = 3', '(\\m*(\\v!)) where \\m = 2 and \\v = 3'], ['2^mv where m = 2 and v = 3', '((2^\\m)*\\v) where \\m = 2 and \\v = 3'], ['e^-nx', '(e^(-n))*x'], ['e^nx', '(e^n)*x'],
  ['diff(av^2, v)', 'diff(a*(\\v^2), \\v)'], ['∫rv² dr', 'integrate(\\r*(v^2), undefined, undefined, \\r)'], ['d/dv(rv^2)', 'diff(r*(\\v^2), \\v)'], ['E(m) := mc²', 'E(\\m) := \\m*(c^2)'], ['f(m, v) := ½mv²', 'f(\\m, \\v) := (1/2)*\\m*(\\v^2)'],
  ['5 km²', '5*(km^2)'], ['e^-km', 'e^(-km)']]));
test('GL02 letters that are all given are a product', () => all([
  ['ma where m = 2 and a = 3', '(\\m*\\a) where \\m = 2 and \\a = 3'], ['cd where c = 2 and d = 3', '(\\c*\\d) where \\c = 2 and \\d = 3'], ['1/ab where a = 3 and b = 4', '(1/(\\a*\\b)) where \\a = 3 and \\b = 4'], ['√ab where a = 3 and b = 4', 'sqrt(\\a*\\b) where \\a = 3 and \\b = 4'],
  ['abcd where a=2, b=3, c=4, d=5', '(\\a*\\b*\\c*\\d) where \\a = 2 and \\b = 3 and \\c = 4 and \\d = 5'], ['ma(3) where m=2, a=3', '(\\m*\\a*(3)) where \\m = 2 and \\a = 3'],
  ['solve(ma = 6, a) where m = 2', 'solve((\\m*\\a) = 6, \\a) where \\m = 2'], ['integrate(at, t, 0, 2) where a = 3', 'integrate(\\a*\\t, 0, 2, \\t) where \\a = 3'], ['sum(ab, a, 1, 3) where b = 2', 'sum(\\a*\\b, 1, 3, \\a) where \\b = 2'],
  ['f(m, a) := ma', 'f(\\m, \\a) := \\m*\\a'], ['f(a, t) := ½at²', 'f(\\a, \\t) := (1/2)*\\a*(\\t^2)'], ['f(m) := mg', 'f(\\m) := mg'],
  ['pV = nRT where p=1, V=2, n=1, R=1, T=2', '((\\p*\\V) = (\\n*\\R*\\T)) where \\p = 1 and \\V = 2 and \\n = 1 and \\R = 1 and \\T = 2'],
  // ((2.3.1, G-06 of fix-roots-231.md) a digit right after x, y, z is asked about: y1 is y · 1 or y^1, as x2)
  ['sum(ny1, 0, 4, n)', 'refused: “y1” is not a known unit or name. Check the spelling, or type y·1 for a product'],
  ['nt where n = 3', 'nt where \\n = 3'], ['ln x where l=2, n=3, x=5', 'ln(x) where \\l = 2 and \\n = 3 and x = 5'], ['x to cm where x = 2 m and c = 1', 'x where x = (2*m) and \\c = 1 to cm']]));
test('GL03 a unit in a value', () => all([
  ['1/2 m v^2 where m = 2 kg and v = 3 m/s', '((1/2)*\\m*(\\v^2)) where \\m = (2*kg) and \\v = ((3*m)/s)'], ['VI where V = 12 V and I = 3 A', '(\\V*\\I) where \\V = (12*V) and \\I = (3*A)'], ['V where V = 12V', '\\V where \\V = (12*V)'],
  ['mgh where m=2kg and g=9.8m/s² and h=3m', '(\\m*\\g*\\h) where \\m = (2*kg) and \\g = ((9.8*m)/(s^2)) and \\h = (3*m)'], ['x where x = 1h30m and m = 3', 'x where x = ((1*h)+(30*min)) and \\m = 3'],
  ['x where x = 2a and a = 3', 'x where x = (2*\\a) and \\a = 3'], ['x where x = 2a and a = 3 cm', 'x where x = (2*\\a) and \\a = (3*cm)'], ['x where x = 2ab and a=3 and b=4', 'x where x = (2*\\a*\\b) and \\a = 3 and \\b = 4'], ['x where x = 2 y and y = 3', 'x where x = (2*y) and y = 3'],
  ['F where F = 2 kg × a and a = 3 m/s²', '\\F where \\F = ((2*kg)*\\a) and \\a = ((3*m)/(s^2))'], ['(mg where m = 2 kg and g = 9.8 m/s²) × 3', '((2*kg)*((9.8*m)/(s^2)))*3']]));
test('GL04 a product, then a fraction of numbers and a unit', () => all([
  ['60km/h × 1/2 h', '((60*km)/h*1/2)*h'], ['12V × 1/2 mA', '((12*V)*1/2)*mA'], ['5kg*1/2 m', '((5*kg)*1/2)*m'], ['60 km/h × 1/2 h', '(60*km)/h*1/(2*h)'], ['6m/2 s', '(6*m)/(2*s)']]));
test('GL05 a divisor with a sign', () => all([['6 m/s // -2 m/s', 'trunc((6*m)/s/((-(2*m))/s))'], ['6 m / -2 m/s', '(6*m)/((-(2*m))/s)'], ['12 m/s mod -5 m/s', 'mod((12*m)/s, (-(5*m))/s)'], ['6 m / -2 s', '(6*m)/(-(2*s))']]));
test('GL06 drawn and written again', () => {
  const { typed, texread, tree } = P.core;
  for (const t of ['½mv² where m = 2 kg and v = 3 m/s', 'x h where x = 3 m and m = 2 and h = 1', 'x/m where x = 3 m² and m = 2', 'x where x = 5 N·m and m = 2', 'ma where m = 2 and a = 3', 'VI where V = 12 V and I = 3 A', '√(2gh) where g=9.8 m/s² and h = 5 m']) {
    const s = P.normalizeExpr(t), tex = P.math.toTeX(s, { unk: true }).tex;
    assert.equal(sent(P.toDisplay(typed.typedText(tree.parse(s)))), sent(t), t + ' written');
    assert.equal(sent(P.toDisplay(typed.typedText(texread.readTeX(tex)))), sent(t), t + ' drawn ' + tex);
  }
});
test('GL07 the answers', { skip: !engineOf(ROOT).there && 'no engine here' }, () => { assert.match(execFileSync(process.execPath, [path.join(ROOT, 'tests/reading/given-letters.cjs'), '--n', '250', '--seed', '7'], { encoding: 'utf8' }), /"checked":250,"bad":0/); });
test('GL08 names of the user\'s, arguments and letters of where in one word (NG-552, NG-553)', () => {
  P.core.symbols.useDefined(() => ['g', 't1', 'T0', 'ab', 'cost', 'k']);
  for (const [t, want] of [['f(G) := Gg', 'f(\\G) := \\G*g__v'], ['at1 where a = 3', '(\\a*t1) where \\a = 3'], ['nRT0 where n = 1 and R = 8', '(\\n*\\R*T0) where \\n = 1 and \\R = 8'], ['mab where m = 2', '(\\m*ab__v) where \\m = 2'], ['F(c, p) := pk k²', 'F(\\c, \\p) := \\p*k*(k^2)'],
    ['ab where a = 4 and b = 5', 'ab__v where \\a = 4 and \\b = 5'], ['f(n) := ncost', 'f(\\n) := \\n*cost']]) assert.equal(sent(t), want, t);
  P.core.symbols.useDefined(null);
});
