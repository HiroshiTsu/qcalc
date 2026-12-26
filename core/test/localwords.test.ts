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
    ['5 libras a kg', '5 lb to kg'], ['8 onzas a gramos', '8 oz to g'], ['2 tazas a mL', '2 cup to mL'], ['5 pies y 3 pulgadas a cm', '5 ft + 3 in to cm'], ['200 menos 15%', '200 − 15%'], ['(3 más 4) por 2', '(3 + 4) × 2'], ['5pulgadas a cm', '5 in to cm'], ['90 km por 2 h', '90 km × 2 h']],
  'pt-BR': [['15% de 200', '15% of 200'], ['15 por cento de 200', '15% of 200'], ['5 polegadas em cm', '5 in to cm'], ['5 polegadas para centímetros', '5 in to cm'], ['10 milhas em km', '10 mi to km'], ['3 mais 4 vezes 5', '3 + 4 × 5'], ['10 menos 3', '10 − 3'], ['10 dividido por 4', '10 ÷ 4'], ['60 km por hora em m/s', '60 km/h to m/s'], ['5 m por 3 m', '5 m × 3 m'], ['raiz quadrada de 16 mais 9', '√(16) + 9'], ['raiz cúbica de 27', 'cbrt(27)'], ['5 ao quadrado', '5^2'], ['2 elevado a 10', '2^(10)'], ['a metade de 10', '(1/2)×10'], ['2/3 de 9', '2/3 of 9'], ['20 metros quadrados', '20 m^2'], ['1 hora e 30 minutos', '1 h + 30 min'], ['quanto é 5 vezes 8?', '5 × 8'], ['25 graus Celsius em Fahrenheit', '25 °C to °F'], ['seno de 30 graus', 'sin(30 deg)'], ['100 dólares em reais', '100 USD to BRL'], ['3 mil mais 5', '3 thousand + 5'], ['2 colheres de sopa em mL', '2 tbsp to mL'], ['200 menos 15%', '200 − 15%'], ['6 pés em metros', '6 ft to m']],
  fr: [['15% de 200', '15% of 200'], ['15 pour cent de 200', '15% of 200'], ['5 pouces en cm', '5 in to cm'], ['5 pouces en centimètres', '5 in to cm'], ['3 plus 4 fois 5', '3 + 4 × 5'], ['10 moins 3', '10 − 3'], ['10 divisé par 4', '10 ÷ 4'], ['3 multiplié par 4', '3 × 4'], ['60 km par heure en m/s', '60 km/h to m/s'], ['60 kilomètres par heure', '60 km/h'], ['5 m par 3 m', '5 m × 3 m'], ['racine carrée de 16 plus 9', '√(16) + 9'], ['racine cubique de 27', 'cbrt(27)'], ['5 au carré', '5^2'], ['2 puissance 10', '2^(10)'], ['la moitié de 10', '(1/2)×10'], ['2/3 de 9', '2/3 of 9'], ['20 mètres carrés', '20 m^2'], ['3 mètres cubes en litres', '3 m^3 to L'], ['1 heure et 30 minutes', '1 h + 30 min'], ['combien font 5 fois 8 ?', '5 × 8'], ['25 degrés Celsius en Fahrenheit', '25 °C to °F'], ['sinus de 30 degrés', 'sin(30 deg)'], ['100 dollars en euros', '100 USD to EUR'], ['3 mille moins 5', '3 thousand − 5'], ['2 milliards moins 1', '2 billion − 1'], ['200 moins 15%', '200 − 15%'], ['6 pieds en mètres', '6 ft to m']],
  de: [['15% von 200', '15% of 200'], ['15 Prozent von 200', '15% of 200'], ['5 Zoll in cm', '5 in to cm'], ['5 Zoll in Zentimeter', '5 in to cm'], ['10 Meilen in km', '10 mi to km'], ['3 plus 4 mal 5', '3 + 4 × 5'], ['10 geteilt durch 4', '10 ÷ 4'], ['10 durch 4', '10 ÷ 4'], ['60 km pro Stunde in m/s', '60 km/h to m/s'], ['60 Kilometer pro Stunde', '60 km/h'], ['Wurzel aus 16 plus 9', '√(16) + 9'], ['Quadratwurzel aus 2', '√(2)'], ['Kubikwurzel aus 27', 'cbrt(27)'], ['5 zum Quadrat', '5^2'], ['2 hoch 10', '2^(10)'], ['2 hoch −3', '2^(−3)'], ['die Hälfte von 10', '(1/2)×10'], ['2/3 von 9', '2/3 of 9'], ['20 Quadratmeter', '20 m^2'], ['3 Kubikmeter in Liter', '3 m^3 to L'], ['1 Stunde und 30 Minuten', '1 h + 30 min'], ['was ist 5 mal 8?', '5 × 8'], ['25 Grad Celsius in Fahrenheit', '25 °C to °F'], ['Sinus von 30 Grad', 'sin(30 deg)'], ['100 Dollar in Euro', '100 USD to EUR'], ['3 Tausend minus 5', '3 thousand − 5'], ['2 Milliarden minus 1', '2 billion − 1'], ['6 Fuß in Meter', '6 ft to m'], ['2 Stunden in Minuten', '2 h to min']],
  it: [['15% di 200', '15% of 200'], ['15 per cento di 200', '15% of 200'], ['5 pollici in cm', '5 in to cm'], ['5 pollici in centimetri', '5 in to cm'], ['10 miglia in km', '10 mi to km'], ['3 più 4 per 5', '3 + 4 × 5'], ['3 piu 4', '3 + 4'], ['10 meno 3', '10 − 3'], ['10 diviso 4', '10 ÷ 4'], ['10 diviso per 4', '10 ÷ 4'], ['60 km per ora in m/s', '60 km/h to m/s'], ['5 m per 3 m', '5 m × 3 m'], ['radice quadrata di 16 più 9', '√(16) + 9'], ['radice cubica di 27', 'cbrt(27)'], ['5 al quadrato', '5^2'], ['2 elevato a 10', '2^(10)'], ['2 alla 3', '2^(3)'], ['la metà di 10', '(1/2)×10'], ['2/3 di 9', '2/3 of 9'], ['20 metri quadrati', '20 m^2'], ['3 metri cubi in litri', '3 m^3 to L'], ['1 ora e 30 minuti', '1 h + 30 min'], ['quanto fa 5 per 8?', '5 × 8'], ['25 gradi Celsius in Fahrenheit', '25 °C to °F'], ['seno di 30 gradi', 'sin(30 deg)'], ['100 dollari in euro', '100 USD to EUR'], ['3 mila più 5', '3 thousand + 5'], ['2 miliardi meno 1', '2 billion − 1'], ['6 piedi in metri', '6 ft to m']]
};
// left as they are: nothing of the language in it, or not sure
const LEFT: Record<string, readonly string[]> = {
  es: ['5 + 3', '5 m a cm', 'sen(30)', 'de', '15 de 200', '5 más', 'por 3', 'más', 'raíz de', '5 de abril', '3 y 4', 'a = 5', '5 por hora', 'raíz de 9 m', '2 pesos', 'x = "más"'],
  'pt-BR': ['5 + 3', '5 m em cm', 'sen(30)', '15 de 200', '5 mais', 'mais', '2 e', '3 + e', '6 por 2', 'raiz de', 'raiz de 9 m', '5 de abril'],
  fr: ['5 + 3', '5 m en cm', '15 de 200', '5 moins', '6 par 2', '2 livres', '3 milles', 'racine de', 'racine de 9 m', '5 de juin'],
  de: ['5 + 3', '5 m in cm', '15 von 200', '5 mal', '6 pro 2', '2 Pfund', 'Wurzel aus', 'Wurzel aus 9 m', '3 und 4'],
  it: ['5 + 3', '5 m in cm', '15 di 200', '5 più', 'più', '2 e', '3 + e', 'radice di', 'radice di 9 m', '5 di aprile']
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
