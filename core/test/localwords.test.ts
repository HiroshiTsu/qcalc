// The words of the languages for the calculations of every day (2.3.1, D-195): app/assets/words-*.js, read by core/src/localwords.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { localExpr, useWords, type LocalWords } from '../src/localwords.ts';
import { useDefined } from '../src/symbols.ts';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

function wordsOf(lang: string): LocalWords {
  const w: { QCALC_WORDS?: Record<string, LocalWords> } = {};
  new Function('window', readFileSync(new URL('../../app/assets/words-' + lang + '.js', import.meta.url), 'utf8'))(w);
  return w.QCALC_WORDS![lang]!;
}
// each: what is typed, and the same in signs: both must be one expression for the engine
const READ: Record<string, readonly (readonly [string, string])[]> = {
  es: [['15% de 200', '15% of 200'], ['15 por ciento de 200', '15% of 200'], ['5 pulgadas a cm', '5 in to cm'], ['5 pulgadas a centímetros', '5 in to cm'], ['5 pulgadas en centimetros', '5 in to cm'], ['10 millas a km', '10 mi to km'],
    ['2 litros a galones', '2 L to gal'], ['3 más 4 por 5', '3 + 4 × 5'], ['3 mas 4', '3 + 4'], ['10 menos 3', '10 − 3'], ['10 entre 4', '10 ÷ 4'], ['10 dividido entre 4', '10 ÷ 4'], ['10 dividido por 4', '10 ÷ 4'], ['3 multiplicado por 4', '3 × 4'], ['3 veces 4', '3 × 4'],
    ['60 km por hora a millas por hora', '60 km/h to mi/h'], ['60 kilómetros por hora', '60 km/h'], ['5 m por 3 m', '5 m × 3 m'], ['raíz cuadrada de 16 más 9', '√(16) + 9'], ['raiz de 2', '√(2)'], ['raíz cúbica de 27', 'cbrt(27)'], ['5 al cuadrado', '5^2'], ['2 al cubo', '2^3'],
    ['2 elevado a 10', '2^(10)'], ['2 a la 3', '2^(3)'], ['2 elevado a −3', '2^(−3)'], ['la mitad de 10', '(1/2)×10'], ['el doble de 7', '2×7'], ['2/3 de 9', '2/3 of 9'], ['20 metros cuadrados', '20 m^2'], ['3 metros cúbicos a litros', '3 m^3 to L'], ['1 hora y 30 minutos', '1 h + 30 min'],
    ['¿cuánto es 5 por 8?', '5 × 8'], ['25 grados Celsius a Fahrenheit', '25 °C to °F'], ['25 °C a grados Fahrenheit', '25 °C to °F'], ['seno de 30 grados', 'sin(30 deg)'], ['100 dólares a euros', '100 USD to EUR'], ['100 USD a euros', '100 USD to EUR'], ['3 mil más 5', '3 thousand + 5'],
    ['5 libras a kg', '5 lb to kg'], ['8 onzas a gramos', '8 oz to g'], ['2 tazas a mL', '2 cup to mL'], ['5 pies y 3 pulgadas a cm', '5 ft + 3 in to cm'], ['200 menos 15%', '200 − 15%'], ['(3 más 4) por 2', '(3 + 4) × 2'], ['5pulgadas a cm', '5 in to cm'], ['90 km por 2 h', '90 km × 2 h']]
};
// left as they are: nothing of the language in it, or not sure
const LEFT: Record<string, readonly string[]> = {
  es: ['5 + 3', '5 m a cm', 'sen(30)', 'de', '15 de 200', '5 más', 'por 3', 'más', 'raíz de', '5 de abril', '3 y 4', 'a = 5', '5 por hora', 'raíz de 9 m', '2 pesos', 'x = "más"']
};
for (const lang of Object.keys(READ)) {
  test('LW1 ' + lang + ': what is typed in words is the expression in signs', () => {
    useWords(wordsOf(lang));
    try {
      for (const [t, e] of READ[lang]!) {
        const r = localExpr(t); assert.notEqual(r, '', t);
        const p = parse(r), q = parse(e); assert.ok(p.k !== 'refused' && p.k !== 'other' && q.k !== 'refused' && q.k !== 'other', t + ' → ' + r + ' ' + JSON.stringify(p).slice(0, 200));
        assert.equal(String(forEngine(p)), String(forEngine(q)), t + ' → ' + r);
      }
      for (const t of LEFT[lang]!) assert.equal(localExpr(t), '', t);
    } finally { useWords(null); }
  });
}
test('LW2 every unit of a table is a unit of the engine, and no word stands twice', () => {
  for (const lang of Object.keys(READ)) {
    const t = wordsOf(lang), seen = new Set<string>();
    for (const p of t.units.split('|')) { const u = p.slice(p.lastIndexOf('=') + 1), n = parse('5 ' + u); assert.equal(n.k, 'prod', lang + ' ' + u); }
    for (const [k, l] of Object.entries(t)) if (typeof l === 'string') for (const p of l.split('|')) for (const w of p.slice(0, p.lastIndexOf('=')).split(',')) { assert.ok(!seen.has(w), lang + ' ' + k + ' ' + w); seen.add(w); assert.equal(w, w.toLowerCase(), w); }
  }
});
test('LW3 a name of the user\'s, or of a note, is that name; without a table nothing is read', () => {
  assert.equal(localExpr('15% de 200'), '');
  useWords(wordsOf('es'));
  try {
    assert.equal(localExpr('metros + 5', ['metros']), '');
    useDefined(() => ['litros'], () => false, () => null); assert.equal(localExpr('2 litros'), '');
    useDefined(() => ['de'], () => false, () => null); assert.equal(localExpr('15% de 200'), '');
  } finally { useDefined(null); useWords(null); }
});
