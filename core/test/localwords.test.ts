// The words of the languages for the calculations of every day (2.3.1, D-195): app/assets/words-*.js, read by core/src/localwords.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { localExpr, oneAmount, toldOf, useWords, type LocalWords } from '../src/localwords.ts';
import { spokenExpr } from '../src/spoken.ts';
import { useDefined } from '../src/symbols.ts';
import { parse, UNREAD } from '../src/tree.ts';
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
    ['2 elevado a 10', '2^(10)'], ['2 a la 3', '2^(3)'], ['2 elevado a −3', '2^(−3)'], ['la mitad de 10', '(1/2)×10'], ['el doble de 7', '2×7'], ['2/3 de 9', '(2/3) × 9'], ['20 metros cuadrados', '20 m^2'], ['3 metros cúbicos a litros', '3 m^3 to L'], ['1 hora y 30 minutos', '1 h + 30 min'],
    ['¿cuánto es 5 por 8?', '5 × 8'], ['25 grados Celsius a Fahrenheit', '25 °C to °F'], ['25 °C a grados Fahrenheit', '25 °C to °F'], ['seno de 30 grados', 'sin(30 deg)'], ['100 dólares a euros', '100 USD to EUR'], ['100 USD a euros', '100 USD to EUR'], ['3 mil más 5', '3 thousand + 5'],
    ['5 libras a kg', '5 lb to kg'], ['8 onzas a gramos', '8 oz to g'], ['2 tazas a mL', '2 cup to mL'], ['5 pies y 3 pulgadas a cm', '5 ft + 3 in to cm'], ['200 menos 15%', '200 − 15%'], ['(3 más 4) por 2', '(3 + 4) × 2'], ['5pulgadas a cm', '5 in to cm']],
  'pt-BR': [['15% de 200', '15% of 200'], ['um milhão vezes 3', '1 million × 3'], ['um bilhão mais 1', '1 billion + 1'], ['2 um + 3 um mais 1 um', '2 um + 3 um + 1 um'], ['um metro em centímetros', '1 m to cm'], ['um dólar em reais', '1 USD to BRL'], ['uma hora em minutos', '1 h to min'], ['15 por cento de 200', '15% of 200'], ['5 polegadas em cm', '5 in to cm'], ['5 polegadas para centímetros', '5 in to cm'], ['10 milhas em km', '10 mi to km'], ['3 mais 4 vezes 5', '3 + 4 × 5'], ['10 menos 3', '10 − 3'], ['10 dividido por 4', '10 ÷ 4'], ['60 km por hora em m/s', '60 km/h to m/s'], ['5 m por 3 m', '5 m × 3 m'], ['raiz quadrada de 16 mais 9', '√(16) + 9'], ['raiz cúbica de 27', 'cbrt(27)'], ['5 ao quadrado', '5^2'], ['2 elevado a 10', '2^(10)'], ['a metade de 10', '(1/2)×10'], ['2/3 de 9', '(2/3) × 9'], ['20 metros quadrados', '20 m^2'], ['1 hora e 30 minutos', '1 h + 30 min'], ['quanto é 5 vezes 8?', '5 × 8'], ['25 graus Celsius em Fahrenheit', '25 °C to °F'], ['seno de 30 graus', 'sin(30 deg)'], ['100 dólares em reais', '100 USD to BRL'], ['3 mil mais 5', '3 thousand + 5'], ['2 colheres de sopa em mL', '2 tbsp to mL'], ['200 menos 15%', '200 − 15%'], ['6 pés em metros', '6 ft to m']],
  fr: [['15% de 200', '15% of 200'], ['15 pour cent de 200', '15% of 200'], ['5 pouces en cm', '5 in to cm'], ['5 pouces en centimètres', '5 in to cm'], ['3 plus 4 fois 5', '3 + 4 × 5'], ['10 moins 3', '10 − 3'], ['10 divisé par 4', '10 ÷ 4'], ['3 multiplié par 4', '3 × 4'], ['60 km par heure en m/s', '60 km/h to m/s'], ['60 kilomètres par heure', '60 km/h'], ['5 m par 3 m', '5 m × 3 m'], ['racine carrée de 16 plus 9', '√(16) + 9'], ['racine cubique de 27', 'cbrt(27)'], ['5 au carré', '5^2'], ['2 puissance 10', '2^(10)'], ['la moitié de 10', '(1/2)×10'], ['2/3 de 9', '(2/3) × 9'], ['20 mètres carrés', '20 m^2'], ['3 mètres cubes en litres', '3 m^3 to L'], ['1 heure et 30 minutes', '1 h + 30 min'], ['combien font 5 fois 8 ?', '5 × 8'], ['25 degrés Celsius en Fahrenheit', '25 °C to °F'], ['sinus de 30 degrés', 'sin(30 deg)'], ['100 dollars en euros', '100 USD to EUR'], ['3 mille moins 5', '3 thousand − 5'], ['2 milliards moins 1', '2E9 − 1'], ['200 moins 15%', '200 − 15%'], ['6 pieds en mètres', '6 ft to m']],
  de: [['15% von 200', '15% of 200'], ['15 Prozent von 200', '15% of 200'], ['5 Zoll in cm', '5 in to cm'], ['5 Zoll in Zentimeter', '5 in to cm'], ['10 Meilen in km', '10 mi to km'], ['3 plus 4 mal 5', '3 + 4 × 5'], ['10 geteilt durch 4', '10 ÷ 4'], ['10 durch 4', '10 ÷ 4'], ['60 km pro Stunde in m/s', '60 km/h to m/s'], ['60 Kilometer pro Stunde', '60 km/h'], ['Wurzel aus 16 plus 9', '√(16) + 9'], ['Quadratwurzel aus 2', '√(2)'], ['Kubikwurzel aus 27', 'cbrt(27)'], ['5 zum Quadrat', '5^2'], ['2 hoch 10', '2^(10)'], ['2 hoch −3', '2^(−3)'], ['die Hälfte von 10', '(1/2)×10'], ['2/3 von 9', '(2/3) × 9'], ['20 Quadratmeter', '20 m^2'], ['3 Kubikmeter in Liter', '3 m^3 to L'], ['1 Stunde und 30 Minuten', '1 h + 30 min'], ['was ist 5 mal 8?', '5 × 8'], ['25 Grad Celsius in Fahrenheit', '25 °C to °F'], ['Sinus von 30 Grad', 'sin(30 deg)'], ['100 Dollar in Euro', '100 USD to EUR'], ['3 Tausend minus 5', '3 thousand − 5'], ['2 Milliarden minus 1', '2E9 − 1'], ['6 Fuß in Meter', '6 ft to m'], ['2 Stunden in Minuten', '2 h to min']],
  it: [['15% di 200', '15% of 200'], ['15 per cento di 200', '15% of 200'], ['5 pollici in cm', '5 in to cm'], ['5 pollici in centimetri', '5 in to cm'], ['10 miglia in km', '10 mi to km'], ['3 più 4 per 5', '3 + 4 × 5'], ['3 piu 4', '3 + 4'], ['10 meno 3', '10 − 3'], ['10 diviso 4', '10 ÷ 4'], ['10 diviso per 4', '10 ÷ 4'], ['60 km per ora in m/s', '60 km/h to m/s'], ['5 m per 3 m', '5 m × 3 m'], ['radice quadrata di 16 più 9', '√(16) + 9'], ['radice cubica di 27', 'cbrt(27)'], ['5 al quadrato', '5^2'], ['2 elevato a 10', '2^(10)'], ['2 alla 3', '2^(3)'], ['la metà di 10', '(1/2)×10'], ['2/3 di 9', '(2/3) × 9'], ['20 metri quadrati', '20 m^2'], ['3 metri cubi in litri', '3 m^3 to L'], ['1 ora e 30 minuti', '1 h + 30 min'], ['quanto fa 5 per 8?', '5 × 8'], ['25 gradi Celsius in Fahrenheit', '25 °C to °F'], ['seno di 30 gradi', 'sin(30 deg)'], ['100 dollari in euro', '100 USD to EUR'], ['3 mila più 5', '3 thousand + 5'], ['2 miliardi meno 1', '2E9 − 1'], ['6 piedi in metri', '6 ft to m']],
  id: [['15% dari 200', '15% of 200'], ['15 persen dari 200', '15% of 200'], ['5 inci ke cm', '5 in to cm'], ['5 inci dalam sentimeter', '5 in to cm'], ['10 mil ke km', '10 mi to km'], ['3 tambah 4 kali 5', '3 + 4 × 5'], ['10 kurang 3', '10 − 3'], ['10 dibagi 4', '10 ÷ 4'], ['60 km per jam ke m/s', '60 km/h to m/s'], ['akar kuadrat dari 16 tambah 9', '√(16) + 9'], ['akar 2', '√(2)'], ['5 kuadrat', '5^2'], ['2 pangkat 10', '2^(10)'], ['setengah dari 10', '(1/2)×10'], ['2/3 dari 9', '(2/3) × 9'], ['20 meter persegi', '20 m^2'], ['3 meter kubik ke liter', '3 m^3 to L'], ['1 jam dan 30 menit', '1 h + 30 min'], ['berapa 5 kali 8?', '5 × 8'], ['25 derajat Celsius ke Fahrenheit', '25 °C to °F'], ['100 dolar ke rupiah', '100 USD to IDR'], ['3 ribu tambah 5', '3 thousand + 5'], ['2 miliar kurang 1', '2 billion − 1']],
  ko: [['200의 15%', '200 × 15%'], ['200의 15퍼센트', '200 × 15%'], ['5인치를 cm로', '5 in to cm'], ['5 인치를 센티미터로', '5 in to cm'], ['5인치는 몇 센티미터?', '5 in to cm'], ['3 더하기 4 곱하기 5', '3 + 4 × 5'], ['3더하기4', '3 + 4'], ['10 빼기 3', '10 − 3'], ['10 나누기 4', '10 ÷ 4'], ['루트 16 더하기 9', '√(16) + 9'], ['16의 제곱근', '√(16)'], ['27의 세제곱근', 'cbrt(27)'], ['5의 제곱', '5^2'], ['20제곱미터', '20 m^2'], ['200의 3배', '200 × 3'], ['10의 절반', '10 × (1/2)'], ['3만 5천 더하기 1', '35000 + 1'], ['100달러를 원으로', '100 USD to KRW'], ['2시간을 분으로', '2 h to min'], ['6피트를 미터로', '6 ft to m'], ['5 곱하기 8은?', '5 × 8']],
  'zh-TW': [['200的15%', '200 × 15%'], ['200的百分之15', '200 × 15%'], ['5英寸換成公分', '5 in to cm'], ['5 英吋 等於多少 公分', '5 in to cm'], ['3加4乘5', '3 + 4 × 5'], ['10減3', '10 − 3'], ['10除以4', '10 ÷ 4'], ['根號16加9', '√(16) + 9'], ['16的平方根', '√(16)'], ['5的平方', '5^2'], ['20平方公尺', '20 m^2'], ['3立方公尺換成公升', '3 m^3 to L'], ['200的3倍', '200 × 3'], ['3萬5千加1', '35000 + 1'], ['三加五', '3 + 5'], ['60公里每小時', '60 km/h'], ['100美元換成新台幣', '100 USD to TWD'], ['2小時換成分鐘', '2 h to min']],
  ja: [['5インチをcmに', '5 in to cm'], ['5 インチを センチに', '5 in to cm'], ['5インチは何センチ？', '5 in to cm'], ['10マイルをキロメートルに', '10 mi to km'], ['6フィート', '6 ft'], ['25平方メートルを坪に', '25 m^2 to 坪'], ['100ドルを円に', '100 USD to JPY'], ['5インチ足す3cm', '5 in + 3 cm'], ['2時間を分に', '2 h to min'], ['3ポンドをグラムに換算', '3 lb to g'], ['20平方メートル', '20 m^2'], ['1万円をドルに', '10000 JPY to USD']]
};
// left as they are: nothing of the language in it, or not sure
const LEFT: Record<string, readonly string[]> = {
  es: ['5 + 3', '5 m a cm', 'sen(30)', 'de', '15 de 200', '5 más', 'por 3', 'más', 'raíz de', '5 de abril', '3 y 4', 'a = 5', '5 por hora', 'raíz de 9 m', '2 pesos', 'x = "más"'],
  'pt-BR': ['5 + 3', '5 m em cm', 'sen(30)', '15 de 200', '5 mais', 'mais', '2 e', '3 + e', '6 por 2', 'raiz de', 'raiz de 9 m', '5 de abril'],
  fr: ['5 + 3', '5 m en cm', '15 de 200', '5 moins', '6 par 2', '2 livres', '3 milles', 'racine de', 'racine de 9 m', '5 de juin'],
  de: ['5 + 3', '5 m in cm', '15 von 200', '5 mal', '6 pro 2', '2 Pfund', 'Wurzel aus', 'Wurzel aus 9 m', '3 und 4'],
  it: ['5 + 3', '5 m in cm', '15 di 200', '5 più', 'più', '2 e', '3 + e', 'radice di', 'radice di 9 m', '5 di aprile'],
  id: ['5 + 3', '5 m ke cm', '15 dari 200', '5 tambah', '2 ons', 'akar 9 m', '3 dan 4'],
  ko: ['5 + 3', '사과 3 더하기 4', '200의 15', '5 더하기', '의', '3의 배'],
  'zh-TW': ['5 + 3', '蘋果3加4', '200的15', '5加', '的', '10除4', '100港元換成美元', '5人民幣元', '攝氏25度', '5乘8是多少?'],
  ja: ['5 + 3', '家賃 + 3', 'りんご3', '5インチを', 'インチ足す', '大さじ2']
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
// (2.3.1, the review before the release) what is one value in words is one value in signs. Until then each of these was worked out as another number, without a word
const ONE: Record<string, readonly (readonly [string, string])[]> = {
  es: [['10 entre la mitad de 4', '10 ÷ ((1/2)×4)'], ['100 entre el doble de 5', '100 ÷ (2×5)'], ['100 entre el doble de 5 más 1', '100 ÷ (2×5) + 1'], ['2 elevado a la mitad de 4', '2^((1/2)×4)'], ['2 elevado a raíz de 4', '2^(√(4))'], ['seno de 2π', 'sin(2π)'], ['seno de 30° más 1', 'sin(30°) + 1'], ['seno de 2^2', 'sin(2^2)'], ['seno de 3!', 'sin(3!)'], ['raíz de 4%', '√(4%)'], ['raíz de 2x más 1', '√(2x) + 1'], ['logaritmo natural de 2x', 'ln(2x)'],
    ['3 horas y 30 minutos por 2', '(3 h + 30 min) × 2'], ['10 metros menos 3 metros y 20 centímetros', '10 m − (3 m + 20 cm)'], ['6 entre 2 horas y 30 minutos', '6 ÷ (2 h + 30 min)'], ['5 por 6 pies y 2 pulgadas a cm', '5 × (6 ft + 2 in) to cm'], ['2 horas y 3 minutos y 5 segundos por 2', '(2 h + 3 min + 5 s) × 2'], ['3 horas y 30 minutos a minutos', '3 h + 30 min to min'],
    ['la mitad de 3 kg', '(1/2)×3 kg'], ['la mitad de 3 horas y 30 minutos', '(1/2)×(3 h + 30 min)'], ['raíz de 9 millones', '√(9 million)'], ['5 pies cuadrados a m²', '5 ft^2 to m²'], ['3 al cubo al cuadrado', '(3^3)^2']],
  'pt-BR': [['10 dividido por metade de 4', '10 ÷ ((1/2)×4)'], ['3 horas e 30 minutos vezes 2', '(3 h + 30 min) × 2']], fr: [['10 divisé par la moitié de 4', '10 ÷ ((1/2)×4)'], ['3 heures et 30 minutes fois 2', '(3 h + 30 min) × 2'], ['sinus de 2π', 'sin(2π)']],
  de: [['10 durch die Hälfte von 4', '10 ÷ ((1/2)×4)'], ['3 Stunden und 30 Minuten mal 2', '(3 h + 30 min) × 2'], ['Sinus von 30°', 'sin(30°)']], it: [['10 diviso la metà di 4', '10 ÷ ((1/2)×4)'], ['3 ore e 30 minuti per 2', '(3 h + 30 min) × 2']], id: [['10 dibagi setengah dari 4', '10 ÷ ((1/2)×4)'], ['3 jam dan 30 menit kali 2', '(3 h + 30 min) × 2']],
  ko: [['10 나누기 4의 절반', '10 ÷ (4×(1/2))'], ['10 나누기 200의 15%', '10 ÷ (200×15%)'], ['100 나누기 2의 3배', '100 ÷ (2×3)'], ['3시간20분을 분으로', '3 h 20 min to min'], ['3의 제곱의 세제곱', '(3^2)^3']],
  'zh-TW': [['10除以4的一半', '10 ÷ (4×(1/2))'], ['10除以200的15%', '10 ÷ (200×15%)'], ['100除以200的百分之15加1', '100 ÷ (200×15%) + 1'], ['3公尺50公分換成公分', '3 m 50 cm to cm'], ['3的平方的立方', '(3^2)^3']],
  ja: [['10÷(1+3)の半分', '10 ÷ ((1+3)×(1/2))'], ['1時間30分を分に', '1 h 30 min to min'], ['6フィート2インチをcmに', '6 ft 2 in to cm'], ['3の2乗の3乗', '(3^2)^3']]
};
for (const lang of Object.keys(ONE)) test('LW4 ' + lang + ': what is one value in words is one value in signs', () => {
  useWords(wordsOf(lang));
  try { for (const [t, e] of ONE[lang]!) { const r = localExpr(t); assert.notEqual(r, '', t); assert.equal(String(forEngine(parse(r) as never)).replace(/\(\((.*)\)\)/g, '($1)'), String(forEngine(parse(e) as never)).replace(/\(\((.*)\)\)/g, '($1)'), t + ' → ' + r); } } finally { useWords(null); }
});
test('LW5 a word that is a function with its bracket, a root of a power', () => {
  for (const [lang, t] of [['pt-BR', 'real(3+4i)'], ['pt-BR', '2 mais real(3+4i)'], ['ja', '2^2の平方根'], ['ko', '2^2의 제곱근']] as const) { useWords(wordsOf(lang)); try { assert.ok(!/BRL|\^√/.test(localExpr(t)), t + ' → ' + localExpr(t)); } finally { useWords(null); } }
});
test('LW6 billion and trillion, spelt as in English, are asked where they are 10¹² and 10¹⁸; the words of the language alone are read', () => {
  try {
    for (const [lang, own] of [['de', [['2 Billionen', '2E12'], ['2,5 Milliarden'.replace(',', '.'), '2.5E9'], ['5 Milliarden Euro in Dollar', '5E9 EUR to USD'], ['10 durch 2 Milliarden', '10 ÷ 2E9'], ['Wurzel aus 9 Billionen', '√(9E12)'], ['(2 plus 3) mal 4 Milliarden', '(2 + 3) × 4E9'], ['12 durch (2 plus 4) Milliarden', '12 ÷ ((2 + 4) × 10^9)'], ['2 Tausend Milliarden', '(2 thousand × 10^9)']]],
      ['fr', [['2 milliards moins 1', '2E9 − 1']]], ['es', [['2 billones más 1', '2E12 + 1'], ['1 billón', '1E12']]], ['it', [['2 bilioni più 1', '2E12 + 1'], ['3 miliardi', '3E9']]]] as const) {
      useWords(wordsOf(lang));
      for (const [t, e] of own) { const r = localExpr(t); assert.equal(String(forEngine(parse(r) as never)), String(forEngine(parse(e) as never)), lang + ' ' + t + ' → ' + r); }
      for (const [t, text, one, two] of [['2 billion', '2 billion', '2 × 10^9', '2 × 10^12'], ['2.5 billions + 1', '2.5 billions', '2.5 × 10^9', '2.5 × 10^12'], ['3 Trillion', '3 Trillion', '3 × 10^12', '3 × 10^18'], ['billion', 'billion', '10^9', '10^12'], ['1 + 5 trillions EUR to USD', '5 trillions', '5 × 10^12', '5 × 10^18'], ['2 BILLION', '2 BILLION', '2 × 10^9', '2 × 10^12']] as const) {
        const n = parse(t); assert.deepEqual(n.k === 'refused' && [n.why, n.text, n.first, n.second], ['bars', text, one, two], lang + ' ' + t);
      }
      for (const t of ['two billion plus one', '2 billion times 3', '2 billion divided by 4']) assert.equal(spokenExpr(t), '', lang + ' ' + t);
      assert.equal(String(forEngine(parse('2 million + 3 Mrd') as never)), '(2*million)+(3*billion)', lang);
      useDefined(() => ['billion'], () => false, () => null); assert.notEqual(parse('billion + 1').k, 'refused', 'a variable of the user'); useDefined(null);
    }
    for (const lang of ['pt-BR', 'id', 'ko', 'zh-TW', 'ja', '']) { useWords(lang ? wordsOf(lang) : null); assert.notEqual(parse('2 billion').k, 'refused', lang); }
    useWords(null); assert.notEqual(spokenExpr('two billion plus one'), '');
  } finally { useWords(null); }
});
test('LW2 every unit of a table is a unit of the engine, and no word stands twice', () => {
  for (const lang of Object.keys(READ)) {
    const t = wordsOf(lang), seen = new Set<string>();
    for (const p of t.units.split('|')) { const u = p.slice(p.lastIndexOf('=') + 1), n = parse('5 ' + u); assert.equal(n.k, 'prod', lang + ' ' + u); }
    for (const [k, l] of Object.entries(t)) if (typeof l === 'string' && k !== 'pct' /* (a pattern, not a list: percent-asked.test.ts) */ && k !== 'rates' /* (they stand before a unit: a la hora) */) for (const p of l.split('|')) for (const w of (p.includes('=') ? p.slice(0, p.lastIndexOf('=')) : p).split(',').filter(Boolean)) { assert.ok(!seen.has(w), lang + ' ' + k + ' ' + w); seen.add(w); assert.equal(w, w.toLowerCase(), w); }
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
test('LW6 (R-04, R-05 of fix-regress-4-231.md) ans is the answer before in every language, the years of French only before en and et; pro and per 3 s divide; 5 degrees celsius', () => {
  for (const lang of Object.keys(READ)) {
    useWords(wordsOf(lang));
    try { for (const t of ['ans', 'ans × 2', 'ans+1', '5 ans', '√ans', '(ans)', 'ans + 10%', 'ans to cm', 'Ans']) assert.equal(localExpr(t), '', lang + ' ' + t); } finally { useWords(null); }
  }
  for (const [lang, t, want] of [['fr', '2 ans en jours', '2 year to day'], ['fr', '3 ans et 6 mois', '3 year + 6 month'], ['fr', 'ans plus 3', ''], ['fr', '5 fois ans', '5 × ans'], ['de', '5 m pro 3 s', '5 m/(3 s)'], ['de', '3 € pro kg', '3 €/kg'], ['de', '10 pro 2', ''],
    ['id', 'A per 100 g', 'A/(100 g)'], ['id', '60 km per jam', '60 km/h'], ['zh-TW', '5公尺每3秒', '5 m/(3 s)'], ['fr', '5 m par 3 m', '5 m × 3 m'], ['de', '5 degrees celsius', '5 °C'], ['es', '2factorial (x)', ''], ['es', '3 km Y 2 m', ''], ['fr', '2 cube 3', ''], ['es', '250 kcal por 100 g', '250 kcal by 100 g'], ['es', '90 km por 2 h', '90 km by 2 h'], ['es', '60 km/h por 2 h', '60 km/h × 2 h'], ['es', '60 km por hora por 2 h', '60 km/h × 2 h'], ['it', '5 m per 3 cm', '5 m × 3 cm'], ['it', '5 V per 2 A', '5 V by 2 A'], ['pt-BR', '3 por 5 m', '']]) {
    useWords(wordsOf(lang!)); try { assert.equal(localExpr(t!), want, lang + ' ' + t); } finally { useWords(null); }
  }
});
test('LW7 every word of every table that is a name of the user\'s is that name: with it nothing is read in the words of the language', () => {
  let n = 0;
  for (const lang of Object.keys(READ)) {
    const t = wordsOf(lang), words = new Set([t.ops, t.lead, t.post, t.units].flatMap((l) => l.split('|').flatMap((p) => p.slice(0, p.lastIndexOf('=')).split(','))).flatMap((w) => w.split(' ')));
    useWords(t);
    try {
      for (const w of words) for (const fn of [false, true]) {
        useDefined(() => (fn ? [] : [w]), (x) => fn && x === w, () => null);
        for (const e of fn ? [w + '(2)', '3 ' + w + '(2)', w + '(2) + 1'] : [w, '5 ' + w, w + ' + 1', '15% ' + w + ' 200', '5 m ' + w + ' cm']) { n++; const r = localExpr(e); assert.ok(r === '' || !new RegExp('(?<!\\p{L})' + w + '(?!\\p{L})', 'u').test(e) || r.includes(w), lang + ' ' + e + ' → ' + r); }
      }
    } finally { useDefined(null); useWords(null); }
  }
  assert.ok(n > 5000, String(n));
});
test('LW8 (R-09) a unit as it is spelt goes before a word of the language: 5 aN is no 5 years; AN and An are left to the tree, which stops', () => {
  for (const [lang, t, want] of [['fr', '5 aN', ''], ['fr', '5 AN', ''], ['fr', '5 An', ''], ['fr', '5 aN fois 2', '5 aN × 2'], ['fr', '5 an en jours', '5 year to day'], ['fr', '5 ANNÉES en JOURS', '5 year to day'], ['fr', '5 Heures', '5 h'],
    ['es', '5 mAs', ''], ['es', '3 MÁS 4', '3 + 4'], ['de', '3 Stunden', '3 h'], ['de', '3 STUNDEN', '3 h'], ['de', '3 StUnden', ''], ['de', '25 Grad Celsius in Fahrenheit', '25 °C to °F'], ['es', '5 hoRa', ''], ['es', 'pie', ''], ['es', '2pie', ''], ['es', '5 pie a m', '5 ft to m'], ['es', '5 m a pie', '5 m to ft'], ['es', '5 pies', '5 ft'], ['es', '250 kcal por la mitad de 100 g', '250 kcal by (1/2)× 100 g']]) {
    useWords(wordsOf(lang!)); try { assert.equal(localExpr(t!), want, lang + ' ' + t); } finally { useWords(null); }
  }
  for (const t of ['5 AN', '5 An']) assert.equal(parse(t).k, 'refused', t);
  assert.equal(String(forEngine(parse('5 aN') as never)), '5*aN');
});
test('LW9 (R-10) a word of two or three letters that all are the user\'s is their product, as on the English page', () => {
  try {
    useDefined(() => ['a', 'n'], () => false, () => null); useWords(wordsOf('fr')); for (const t of ['an', '2 an', 'an + 1']) assert.equal(localExpr(t), '', t); assert.equal(String(forEngine(parse('an') as never)), 'a__v*n'); assert.equal(localExpr('5 heures'), '5 h');
    useDefined(() => ['a'], () => false, () => null); assert.equal(localExpr('2 an en jours'), '2 year to day');
    useDefined(() => ['p', 'o', 'r'], () => false, () => null); useWords(wordsOf('es')); assert.equal(localExpr('2 por 3'), '');
  } finally { useDefined(null); useWords(null); }
});
// (found while the pictures of the store were taken, 2026-12-27) only the word of the conversion is of the language, both units are signs: 10kmをmiに was refused, "kmをmiに is no unit or name"
test('LW10 Korean, Chinese, Japanese: a conversion of units in signs, of #1, of ans and of ℃ and ㎡ as the keyboard writes them; nothing before or after it: left', () => {
  const M: Record<string, readonly (readonly [string, string])[]> = {
    ja: [['10kmをmiに', '10km to mi'], ['5 inをcmに', '5 in to cm'], ['60km/hをmphに', '60km/h to mph'], ['60 km/hをm/sに', '60 km/h to m/s'], ['77 °Fを°Cに', '77 °F to °C'], ['1 kWhをMJに', '1 kWh to MJ'], ['25 m^2をft^2に', '25 m^2 to ft^2'], ['25m²を坪に', '25m² to 坪'],
      ['10kmは何mi？', '10km to mi'], ['5 inをcmに換算', '5 in to cm'], ['3h20minを秒に', '3h20min to s'], ['#1をcmに', '#1 to cm'], ['ansをmに', 'ans to m'], ['25℃を華氏に', '25 °C to °F'], ['25℃を°Fに', '25 °C to °F'], ['5㎝をmmに', '5 cm to mm'], ['5㎏をポンドに', '5 kg to lb'], ['25㎡を坪に', '25 m^2 to 坪']],
    ko: [['10 km를 mi로', '10 km to mi'], ['5 in를 cm로', '5 in to cm'], ['60 mph를 km/h로', '60 mph to km/h'], ['77 °F를 °C로', '77 °F to °C'], ['10km는 몇 mi?', '10km to mi'], ['#1을 cm로', '#1 to cm'], ['25℃를 화씨로', '25 °C to °F'], ['25㎡를 ft^2로', '25 m^2 to ft^2']],
    'zh-TW': [['10 km 換成 mi', '10 km to mi'], ['5 in 換成 cm', '5 in to cm'], ['60km/h換成mph', '60km/h to mph'], ['77 °F 換成 °C', '77 °F to °C'], ['10km等於多少mi', '10km to mi'], ['#1換成cm', '#1 to cm'], ['ans 換成 m', 'ans to m'], ['25℃換成華氏', '25 °C to °F']],
    es: [['25 ℃ a Fahrenheit', '25 °C to °F'], ['5 ㎝ a milímetros', '5 cm to mm']] };
  const NOT: Record<string, readonly string[]> = { ja: ['10kmを', 'をcmに', '5をcmに', '10kmをりんごに', '10km を'], ko: ['10 km를', '를 cm로', '5를 cm로'], 'zh-TW': ['10 km 換成', '換成 cm', '5換成cm'] };
  for (const lang of Object.keys(M)) {
    useWords(wordsOf(lang));
    try {
      for (const [t, e] of M[lang]!) { const r = localExpr(t); assert.notEqual(r, '', t); const p = parse(r), q = parse(e); assert.ok(p.k !== 'refused' && p.k !== 'other' && q.k !== 'refused' && q.k !== 'other', t + ' → ' + r); assert.equal(String(forEngine(p)), String(forEngine(q)), t + ' → ' + r); }
      for (const t of NOT[lang] || []) assert.equal(localExpr(t), '', t);
    } finally { useWords(null); }
  }
});
test('LW11 words of every day that are another thing after a number are told: 5 ans in French; not 5ans of the key, nor a word that is read as it is meant', () => {
  const said = (t: string): string => toldOf(t).map((x) => x.word).join();
  for (const lang of Object.keys(READ)) {
    const T = wordsOf(lang); useWords(T);
    try {
      // (each is read as something, and not as a word of the language: the day it is, its sentence is wrong)
      for (const w of Object.keys(T.told || {})) { assert.equal(localExpr('5 ' + w), '', lang + ' ' + w); assert.notEqual(parse('5 ' + w).k, 'refused', lang + ' ' + w); assert.equal(said('5 ' + w), w); assert.equal(said('3 + 2.5 ' + w + ' × 2'), w); assert.equal(said(w + ' + 5'), ''); assert.equal(said('5 ' + w + 'x'), ''); }
    } finally { useWords(null); }
  }
  useWords(wordsOf('fr'));
  try {
    for (const [t, w] of [['5 ans', 'ans'], ['5 ans en jours', ''], ['5 ans plus 3', 'ans'], ['5ans', ''], ['5 × ans', ''], ['5 + ans', ''], ['#5 ans', ''], ['ans', ''], ['5 ans2', ''], ['5 an', ''], ['5 quarts', 'quarts'], ['5quarts', 'quarts'], ['x2 ans', '']]) assert.equal(said(t!), w, t);
    useDefined(() => ['cs'], () => false, () => null); assert.equal(said('5 cs'), '');
  } finally { useDefined(null); useWords(null); }
  assert.equal(said('5 ans'), '');
});
test('LW11 (S4-2) a power or a factorial after 半分, 倍 or a typed power is of all of it', () => {
  for (const [lang, t, want] of [['ja', 'xの半分の2乗', '(x/2)^2'], ['ja', 'x^3の2乗', '(x^3)^2'], ['ja', 'xの2乗の階乗', '(x^2)!'], ['ja', '2×xの2乗', '2×(x^2)'], ['es', '2^3 al cuadrado', '(2^3)^2'], ['es', '5 al cuadrado', '5^2'], ['es', '2 elevado a 3', '2^3']]) {
    useWords(wordsOf(lang!)); try { const e = localExpr(t!); assert.notEqual(e, '', t); assert.equal(String(forEngine(parse(e) as never)).replace(/x\*\(1\/2\)/, 'x/2').replace(/[()]/g, ''), String(forEngine(parse(want!) as never)).replace(/[()]/g, ''), t); assert.ok(lang !== 'ja' || want![0] !== '(' || e.startsWith('('), e); } finally { useWords(null); }
  }
});
test('LW12 (W-1 to W-5 of fix-last-4-231.md) what a word is of: after a typed power, after ÷, before 15% de, with an a of the user\'s', () => {
  const same = (lang: string, t: string, signs: string): void => { useWords(wordsOf(lang)); const e = localExpr(t); assert.notEqual(e, '', lang + ' ' + t); assert.equal(String(forEngine(parse(e) as never)), String(forEngine(parse(signs) as never)), lang + ' ' + t + ' → ' + e); };
  try {
    for (const [lang, t, signs] of [['ko', '2^3의 2배', '2^3 × 2'], ['ko', '3^2의 절반', '3^2×(1/2)'], ['zh-TW', '3^2的2倍', '3^2 × 2'], ['ko', '200의 10%의 제곱', '(200 × 10%)^2'], ['es', '10 entre 10% de 200', '10 ÷ (10% of 200)'], ['fr', '10 divisé par 10% de 200', '10 ÷ (10% of 200)'],
      ['es', 'raíz de 20 por ciento de 200', '√(20% of 200)'], ['es', '2 elevado a 10% de 20', '2^(10% of 20)'], ['es', '3 al cubo elevado a 2', '(3^3)^(2)'], ['es', '3 + 10% de 200', '3 + 10% of 200'], ['es', '5 mil al cuadrado', '(5 thousand)^2'], ['de', '2 million hoch 2', '(2 million)^(2)'], ['es', '5 metros cuadrados', '5 m^2'], ['es', '√(16) al cubo al cubo', '(√(16)^3)^3']]) same(lang!, t!, signs!);
    useDefined(() => ['a', 'o', 'l'], () => false, () => null);
    for (const [lang, t, signs] of [['es', '15% de (3)', '(15%) × (3)'], ['es', '10% de 5²', '(10%) × 5²'], ['pt-BR', 'a raiz de 16', '√(16)'], ['pt-BR', 'a metade de 10', '(1/2)× 10'], ['pt-BR', '3 mais o dobro de 5', '3 + 2× 5'], ['es', '2 a la 3', '2^(3)'], ['es', '2 elevado a 3', '2^(3)'], ['pt-BR', '2 a raiz de 3', '2 a √(3)']]) same(lang!, t!, signs!);
  } finally { useDefined(null); useWords(null); }
});

test('LW13 (D-204) 10 ÷ 10% of 200 is by the 20; of is the word, whatever o and f are', () => {
  const text = (t: string): string => { const n = parse(t); return n.k === 'refused' ? n.why + ' ' + n.text : String(forEngine(n as never)); };
  const same = [['10 ÷ 10% of 200', '10 ÷ (10% × 200)'], ['10/10% of 200', '10/(10% × 200)'], ['10 ÷ 10% OF 200', '10 ÷ (10% × 200)'], ['10 ÷ 10% of 200 × 3', '10 ÷ (10% × 200) × 3'], ['10 ÷ 10% of 20% of 100', '10 ÷ (10% × (20% × 100))'], ['2/3 of (9)', '2/3 × (9)'], ['15% of (3)', '15% × (3)'], ['200 − 10% of 200', '200 − (10% × 200)']];
  try {
    for (const names of [[], ['o'], ['f'], ['o', 'f']]) {
      useDefined(() => names, () => false, () => null);
      for (const [t, signs] of same) assert.equal(text(t!), text(signs!), t + ' with ' + names.join());
      for (const t of ['square root of (9)', '2 of 3']) assert.equal(text(t), 'word of', t + ' with ' + names.join());
      assert.equal(text('10 ÷ 1/3 of 9'), '10/(1/3*9)'); assert.equal(text('2/3 of 9'), '2/3*9');  assert.equal(text('17 mod 10% of 50'), 'mod(17, (10/(10^2))*50)');
      assert.equal(text('10 ÷ 10% × 200'), '10/(10/(10^2))*200'); assert.notEqual(text('10 ÷ 10% × 200'), text('10 ÷ 10% of 200'));
    }
    assert.equal(text('2 of'), '2*o__v*f');
  } finally { useDefined(null); }
});
test('LW15 un millón, cien, cent, eine Million: a number of its own where none is before it (2.3.2, VO-1)', () => {
  const L: Record<string, readonly (readonly [string, string])[]> = {
    es: [['un millón por 3', '1 million × 3'], ['cien más 3', '100 + 3'], ['mil más 3', '1 thousand + 3'], ['15% de cien', '15% of 100'], ['la mitad de un millón', '(1/2)×1 million'], ['raíz cuadrada de cien', '√(100)'], ['cien mil más 3', '100 thousand + 3'], ['mil millones más 1', '1 thousand million + 1'], ['2 mil por 3', '2 thousand × 3'], ['una docena por 3', '1 dozen × 3'], ['cien por ciento', '100%'], ['cien metros a pies', '100 m to ft'], ['un metro a pies', '1 m to ft'], ['tres más cuatro', '3 + 4'], ['dos mil tres', '2 thousand 3'], ['una hora y dos minutos', '1 h + 2 min']],
    'pt-BR': [['um milhão vezes 3', '1 million × 3'], ['um milhão mais 3', '1 million + 3'], ['cem mais 3', '100 + 3'], ['10% de mil', '10% of 1 thousand'], ['uma dúzia vezes 3', '1 dozen × 3']],
    fr: [['cent fois 3', '100 × 3'], ['deux cents plus 3', '200 + 3'], ['cinq cent mille', '500 thousand'], ['un million fois 3', '1 million × 3'], ['20 % de cent', '20% of 100'], ['cent pour cent', '100%'], ['mille fois mille', '1 thousand × 1 thousand']],
    it: [['cento per 3', '100 × 3'], ['un milione per 3', '1 million × 3'], ['10 per cento di 50', '10% of 50']], de: [['hundert plus 3', '100 + 3'], ['eine Million mal 3', '1 million × 3'], ['eine Milliarde plus 1', '1E9 + 1'], ['ein Dutzend mal 3', '1 dozen × 3']],
    id: [['seratus tambah 3', '100 + 3'], ['5 ratus tambah 3', '500 + 3'], ['dua ratus ribu', '200 thousand'], ['satu jam ke menit', '1 h to min'], ['satu juta kali 3', '1 million × 3'], ['sejuta kali 3', '1 million × 3'], ['seribu kali 3', '1 thousand × 3']]
  };
  try {
    for (const [lang, l] of Object.entries(L)) { useWords(wordsOf(lang)); for (const [t, want] of l) { const e = localExpr(t); assert.equal(String(forEngine(parse(e) as never)), String(forEngine(parse(want) as never)), lang + ' ' + t + ' → ' + e); } }
    // (5 cent is money, 2 um a length; a number before it: no word of a hundred)
    useWords(wordsOf('fr')); for (const t of ['5 cent', '3 cents', '5 cent + 2']) assert.ok(!/hundred|100/.test(localExpr(t)), t);
    useWords(wordsOf('pt-BR')); assert.equal(localExpr('2 um'), ''); assert.equal(localExpr('2 um + 3 um'), '');
    // (102 and 1003 in words of which one is not known, or two numbers beside each other: no product)
    for (const [lang, t] of [['fr', 'cent deux'], ['id', 'seratus dua'], ['es', 'cien dos más 3'], ['pt-BR', 'cem dois']] as const) { useWords(wordsOf(lang)); assert.match(localExpr(t), /^(?:100 \p{L}.*)?$/u, t); }
  } finally { useWords(null); }
});

// (WD-2, 2.3.2) the and and the at of a language beside a number are no e, y, a of the signs; im in German is no imaginary part
test('WD2: 1 kg e 200, 3 kg a 5 €/kg, 50 Euro im Monat are not worked out by a letter', () => {
  try {
    for (const [lang, l] of [['it', ['1 kg e 200', '€ 5 e 50', '3 kg a 5 €/kg', '120 km a 60 km/h']], ['pt-BR', ['1 kg e 200', '3 kg a 5 reais/kg']], ['es', ['1 kg y 200', '3 kg a 5 €/kg', 'Si 5 dólares en euros', 'sin 5 dólares en euros', '5 más o menos 3', '100 euros más o menos 5 euros']], ['de', ['im 5 Dollar', '5 Meter im Meter']]] as const) {
      useWords(wordsOf(lang)); for (const t of l) { const r = localExpr(t); assert.ok(r.endsWith(UNREAD) && parse(r).k === 'refused', lang + ' ' + t + ' → ' + r); }
    }
    for (const [lang, t, e] of [['it', '5 euro e 50', '5.50 EUR'], ['de', '50 Euro im Monat mal 12', '50 EUR/month × 12'], ['es', '5 euros y 50', '5.50 EUR'], ['it', '3 km e 2 m', '3 km + 2 m'], ['it', '5 km e 300 m in m', '5 km + 300 m to m'], ['es', '3 horas y 30 minutos', '3 h + 30 min'], ['it', '2 e', ''], ['it', '3 + e', ''], ['es', '5 m a cm', ''], ['de', 'im(3)', ''], ['es', 'sin 5 grados', 'sin 5 deg'], ['es', 'Si(5) más 3', 'Si(5) + 3']] as const) { useWords(wordsOf(lang)); assert.equal(localExpr(t).replace(/ +/g, ' '), e, lang + ' ' + t); }
    useWords(wordsOf('zh-TW')); assert.equal(localExpr('一小時5美元'), '1 h 5 USD'); /* (2.3.2, SC-2: the tree asks: × or for each; until then "小時" was said to be no unit) */ assert.equal(localExpr('2小時15美元'), '2 h 15 USD'); assert.equal(localExpr('3公尺50公分').replace(/ +/g, ' '), '3 m 50 cm');
  } finally { useWords(null); }
});
// (WD-1, 2.3.1) a word that is not in the table and is a unit or a name by chance: o a byte, e 2.718, a a year, no number × o. Each of these was worked out as another value, without a word
const STRAY: Record<string, readonly string[]> = {
  'pt-BR': ['no 5 dólares em reais', 'no total 5 dólares', 'E 5 dólares em reais', '2 horas um minuto', '5 dólares o euro', '5 a hora em minutos', '5 quilos a 10 reais', '5 a 10 metros'],
  es: ['e 5 dólares en euros', 'no 5 dólares en euros', 'o 5 dólares en euros', 'a 5 dólares en euros', 'ya 5 dólares en euros', '5 no dólares en euros', '5 e dólares en euros'],
  fr: ['a 5 dollars en euros', 'y 5 mètres en cm', 'l 5 dollars en euros'], it: ['da 5 dollari in euro', 'a 5 dollari in euro'], de: ['das 5 Dollar in Euro', 'um 5 Dollar in Euro', 'das 5 Meter in cm'], id: ['ada 5 dolar ke rupiah', 'Kamu 5 dolar ke rupiah'],
  ko: ['일달러를 원', '5일달러를 원', '3천5달러를 원으로'], 'zh-TW': ['分美元換成日圓', '5一美元換成日圓', '一5公尺換成cm'], ja: ['3千5', '1百5', '百5', '一5メートルをcm', '3千5メートルをcmに']
};
// and what is read as before
const KEPT: Record<string, readonly (readonly [string, string])[]> = {
  'pt-BR': [['um dólar em reais', '1 USD to BRL'], ['quanto é o dólar em reais', '1 USD to BRL'], ['o euro em reais', '1 EUR to BRL'], ['5 × a hora em minutos', '5 × 1 h to min'], ['sin 5 graus', 'sin 5 deg'], ['quanto é 5 dólares em reais', '5 USD to BRL'], ['10 reais por hora', '10 BRL/h'], ['10 dólares a hora', '10 USD/h'], ['60 km a hora', '60 km/h'], ['5 dólares o quilo', '5 USD/kg'], ['3 dólares a dúzia', '3 USD/dozen']], es: [['5 dólares en euros', '5 USD to EUR'], ['total 5 metros en cm', 'total 5 m to cm'], ['3 km y 2 m', '3 km + 2 m']],
  de: [['3 Tausend minus 5', '3 thousand minus 5'], ['das Dollar in Euro', '1 USD to EUR']], ko: [['3만5천', '35000'], ['5달러를 원으로', '5 USD to KRW']], 'zh-TW': [['3千5', '3500'], ['二萬五', '25000'], ['三千五百二', '3520'], ['一百五十', '150'], ['三千五', '3500'], ['2萬5千美元', '25000 USD'], ['一美元換成日圓', '1 USD to JPY']], ja: [['3千5百', '3500'], ['三千五', '3005'], ['二万五千', '25000'], ['三メートルをcm', '3 m to cm']]
};
// (BR-1, 2.3.2) what 2.3.1 read, and the small words of WD-3 had taken away: a unit after its number or as what is asked for, a rate of one kind, the a between two units
test('BR1: small words that are units stay units where a unit stands', () => {
  const T: Record<string, readonly (readonly [string, string])[]> = {
    es: [['5 kilómetros a mi', '5 km to mi'], ['5 metros en mi', '5 m to mi'], ['5 mi + 3 kilómetros', '5 mi + 3 km'], ['5 cm por metro', '5 cm/m']], fr: [['5 cm par mètre', '5 cm/m'], ['5 grammes par kilo', '5 g/kg'], ['5 hectares en a', '5 ha to a'], ['5 litres en l', '5 L to l'], ['5 ans en d', '5 year to d']],
    de: [['5 am in Meter', '5 am to m'], ['10 am + 5 Meter', '10 am + 5 m'], ['5 Liter in da', '5 L to da'], ['5 Meter in in', '5 m to in']], it: [['5 ettari in ha', '5 ha to ha'], ['5 metri in in', '5 m to in']],
    'pt-BR': [['5 metros a cm', '5 m a cm'], ['5 metros a quilômetros', '5 m a km'], ['2 horas a min', '2 h a min'], ['5 hectares em a', '5 ha to a']]
  };
  try { for (const [lang, l] of Object.entries(T)) { useWords(wordsOf(lang)); for (const [t, e] of l) assert.equal((localExpr(t) || t).replace(/ +/g, ' ').replace(/ ?\/ ?/g, '/'), e, lang + ' ' + t); } } finally { useWords(null); }
});
test('WD1: a word that is a unit by chance is left to the tree, which names what it does not know', () => {
  try {
    for (const [lang, l] of Object.entries(STRAY)) { useWords(wordsOf(lang)); for (const t of l) { const r = localExpr(t); assert.ok(/^(?:ja|ko|zh-TW)$/.test(lang) ? r === '' : r === '' ? lang !== 'de' : r.endsWith(UNREAD) && parse(r).k === 'refused', lang + ' ' + t + ' → ' + r); } }
    for (const [lang, l] of Object.entries(KEPT)) { useWords(wordsOf(lang)); for (const [t, e] of l) assert.equal(localExpr(t).replace(/ +/g, ' '), e, lang + ' ' + t); }
  } finally { useWords(null); }
});
test('LW14 (SC-1) a number in words of size is one number: 1 million 200 thousand is 1200000, not their product', () => {
  for (const [t, want] of [['1 million 200 thousand', '1200000'], ['2 thousand 500', '2500'], ['2 million 500 thousand + 3', '2500000 + 3'], ['1 billion 200 million 300 thousand 400', '1200300400'], ['2E9 500 million', '2500000000'], ['15% of 2 thousand 500', '15% of 2500'], ['2 thousand 500 m to km', '2500 m to km'], ['(2 thousand 5)/3', '(2005)/3']]) assert.equal(oneAmount(t!), want, t);
  for (const t of ['5 million', '2 thousand × 500', '2 thousand 500^2', '2.5 million 3', '3 thousand 2 million', '2 thousand 1000', 'x thousand 500', '2 thousand sin(3)', '2 thousand 500 thousand', '2E9 + 3', '5 3', '2 thousand 500.5', '1,2 million 500']) assert.equal(oneAmount(t), t, t);
  try {
    for (const [lang, t, want] of [['es', '1 millón 200 mil', '1200000'], ['es', '2 mil 500 por 3', '2500 × 3'], ['pt-BR', 'um milhão 200 mil', ''], ['id', '1 juta 200 ribu', '1200000'], ['fr', '2 mille 500', '2500'], ['de', '2 Milliarden 500 Millionen', '2500000000'], ['it', '2 milioni 500 mila', '2500000']] as const) { useWords(wordsOf(lang)); const e = localExpr(t); if (want) assert.equal(oneAmount(e), want, lang + ' ' + t); }
  } finally { useWords(null); }
});
test('LW16 one of a unit and the half of it, in each language (2.3.2, VO-4)', () => {
  const L: Record<string, readonly (readonly [string, string])[]> = {
    es: [['un metro en centímetros', '1 m to cm'], ['una hora en minutos', '1 h to min'], ['media hora en minutos', '0.5 h to min'], ['2 horas y media en minutos', '2.5 h to min'], ['medio millón más 1', '0.5 million + 1'], ['un dólar en euros', '1 USD to EUR']],
    'pt-BR': [['meia hora em minutos', '0.5 h to min'], ['duas horas e meia', '2.5 h'], ['meio milhão mais 1', '0.5 million + 1'], ['meia dúzia vezes 2', '0.5 dozen × 2']],
    fr: [['une heure en minutes', '1 h to min'], ['une demi-heure en minutes', '0.5 h to min'], ["l'heure en minutes", '1 h to min'], ['une heure et demie en minutes', '1.5 h to min'], ['un million et demi', '1.5 million']],
    de: [['ein Meter in Zentimeter', '1 m to cm'], ['eine Stunde in Minuten', '1 h to min'], ['eine halbe Stunde in Minuten', '0.5 h to min'], ['eine halbe Million plus 1', '0.5 million + 1']],
    it: [["un'ora in minuti", '1 h to min'], ["mezz'ora in minuti", '0.5 h to min'], ["un'ora e mezza in minuti", '1.5 h to min'], ['mezzo chilo in grammi', '0.5 kg to g']],
    id: [['satu meter ke sentimeter', '1 m to cm'], ['setengah jam ke menit', '0.5 h to min'], ['setengah juta tambah 1', '0.5 million + 1'], ['setengah dari 60', '(1/2)×60']]
  };
  try {
    for (const [lang, l] of Object.entries(L)) { useWords(wordsOf(lang)); for (const [t, want] of l) { const e = localExpr(t); assert.equal(String(forEngine(parse(e) as never)), String(forEngine(parse(want) as never)), lang + ' ' + t + ' → ' + e); } }
    // (a name of the user's is that name: un, ein)
    for (const [lang, n, t] of [['es', 'un', 'un metro a cm'], ['de', 'ein', 'ein Meter in cm'], ['pt-BR', 'um', 'um metro em cm']] as const) { useDefined(() => [n], () => false, () => null); useWords(wordsOf(lang)); assert.ok(!/^1 /.test(localExpr(t)), lang + ' ' + localExpr(t)); }
  } finally { useWords(null); useDefined(null); }
});
test('LW17 (MO-1) money and its cents: 5 dollars 50 cents is 5.50 dollars, not their product', () => {
  for (const [t, want] of [['5 dollars 50 cents', '5.50 dollars'], ['5 dollars and 5 cents', '5.05 dollars'], ['5 dollars 50 × 2', '5.50 dollars × 2'], ['$5 and 50 cents', '$5.50'], ['5 € 50', '5.50 €'], ['3 EUR 50 + 1', '3.50 EUR + 1'], ['5 euros 50 to dollars', '5.50 euros to dollars'], ['2 thousand 500 dollars 50 cents', '2500.50 dollars']]) assert.equal(oneAmount(t!), want, t);
  for (const t of ['5 pounds 50', '100 yen 50', '100 JPY 50', '5 EUR 5', '3 euros 500', '5 dollars 50 kg', '5 dollars × 50', '5 dollars 50%', '50 cents', '3 PSI 50', '5 dollars 50.5', '5 dollars 50 x']) assert.equal(oneAmount(t), t, t);
  try {
    for (const [lang, t, want] of [['es', '5 euros con 50', '5.50 EUR'], ['es', '5 dólares y 5 centavos por 3', '5.05 USD × 3'], ['pt-BR', '5 reais e 50 centavos', '5.50 BRL'], ['fr', '5 euros et 50 centimes', '5.50 EUR'], ['fr', '3 euros 50 fois 2', '3.50 EUR × 2'], ['it', '5 euro e 50', '5.50 EUR'], ['de', '50 Euro im Monat mal 12', '50 EUR/month × 12'], ['de', '3 Euro und 50 Cent', '3.50 EUR'], ['de', '3 Euro 50 mal 2', '3.50 EUR × 2'], ['de', '50 Cent mal 3', '50 Cent × 3']] as const) { useWords(wordsOf(lang)); assert.equal(oneAmount(localExpr(t)), want, lang + ' ' + t); }
    useWords(wordsOf('es')); for (const t of ['50 centavos', '5 kg con 50', '5 kg y 50 centavos']) assert.equal(localExpr(t), '', t);
  } finally { useWords(null); }
});
test('LW18 (SC-2) the numbers of Chinese and Japanese: the last digit is of the place below in Chinese; digits beside each other are no longer number', () => {
  try {
    useWords(wordsOf('zh-TW'));
    for (const [t, want] of [['一百二加3', '120 + 3'], ['一百零二加3', '102 + 3'], ['三千零五加1', '3005 + 1'], ['兩萬五加1', '25000 + 1'], ['兩百加1', '200 + 1'], ['三千五加1', '3500 + 1'], ['一萬二加3', '12000 + 3'], ['3萬5加1', '35000 + 1'], ['十二加1', '12 + 1'], ['一百二十加1', '120 + 1'], ['二十五加1', '25 + 1'], ['五百二十三加1', '523 + 1'], ['3萬5千加1', '35000 + 1'], ['三千五百加1', '3500 + 1']]) assert.equal(localExpr(t!), want, t);
    for (const t of ['4百1十7加1', '7十萬加1', '8千6百6十8加1']) assert.equal(localExpr(t), '', t);
    useWords(wordsOf('ja')); for (const t of ['3千5足す1', '8百8十9足す1']) assert.equal(localExpr(t), '', t);
    useWords(wordsOf('ko')); assert.equal(localExpr('3만 5천 더하기 1'), '35000 + 1');
  } finally { useWords(null); }
});
test('LW19 (PT-2) o dólar, a hora in Portuguese are one of it, not bytes or ares of it; an a of the user is that a', () => {
  try {
    useWords(wordsOf('pt-BR'));
    for (const [t, want] of [['o dólar em reais', '1 USD to BRL'], ['a hora em minutos', '1 h to min'], ['um dólar em reais', '1 USD to BRL']]) assert.equal(localExpr(t!), want, t);
    useDefined(() => ['a'], () => false, () => null); assert.ok(!/^m/.test(localExpr('a metros em cm')), localExpr('a metros em cm')); assert.equal(localExpr('a raiz de 16'), '√(16)');
  } finally { useDefined(null); useWords(null); }
});

test('LW20 (VO-5) for each of them: 10 dólares la hora, 60 km à l\'heure, 5 Euro das Kilo, 8 ore al giorno', () => {
  const L: Record<string, readonly (readonly [string, string])[]> = {
    es: [['10 dólares la hora', '10 USD/h'], ['60 km a la hora × 2', '60 km/h × 2'], ['10 € el kilo × 3 kilos', '10 €/kg × 3 kg'], ['8 horas al día', '8 h/day'], ['5 euros cada kilo', '5 EUR/kg'], ['100 dólares entre 20 dólares la hora', '100 USD ÷ (20 USD/h)']],
    'pt-BR': [['10 reais o quilo', '10 BRL/kg'], ['8 horas ao dia × 5 dias', '8 h/day × 5 day'], ['10 dólares a hora em reais', '10 USD/h to BRL']],
    fr: [["10 euros l'heure", '10 EUR/h'], ["60 km à l'heure", '60 km/h'], ['5 € le kilo', '5 €/kg'], ["10 € de l'heure × 8 heures", '10 €/h × 8 h']],
    de: [['10 Euro die Stunde', '10 EUR/h'], ['60 km in der Stunde', '60 km/h'], ['5 Euro das Kilo mal 3 Kilo', '5 EUR/kg × 3 kg'], ['8 Stunden am Tag', '8 h/day']],
    it: [["10 euro l'ora", '10 EUR/h'], ["60 km all'ora", '60 km/h'], ['5 euro al chilo', '5 EUR/kg'], ['8 ore al giorno', '8 h/day']],
    id: [['10 dolar satu jam', '10 USD/h'], ['60 km tiap jam', '60 km/h']]
  };
  // (an hour and a minute beside each other, a yard after metres, an euro after dollars: not for each of them)
  const NOT: Record<string, readonly string[]> = { es: ['2 horas un minuto', '5 metros a la yarda', '5 metros al centímetro', '5 dólares al euro'], fr: ['2 heures une minute'], it: ['2 ore un minuto'], id: ['2 jam satu menit'], de: ['5 Meter das Kilometer'] };
  try {
    for (const [lang, l] of Object.entries(L)) { useWords(wordsOf(lang)); for (const [t, want] of l) { const e = localExpr(t); assert.equal(String(forEngine(parse(e) as never)), String(forEngine(parse(want) as never)), lang + ' ' + t + ' → ' + e); } }
    for (const [lang, l] of Object.entries(NOT)) { useWords(wordsOf(lang)); for (const t of l) { const e = localExpr(t); assert.ok(e === '' || parse(e).k === 'refused', lang + ' ' + t + ' → ' + e); } }
    useWords(wordsOf('pt-BR')); useDefined(() => ['a'], () => false, () => null); assert.ok(!/\/h/.test(localExpr('10 dólares a hora')));
  } finally { useDefined(null); useWords(null); }
});

const sent = (t: string): string => String(forEngine(parse(t) as never)).replace(/\(\(([^()]*)\)\)/g, '($1)');
test('WV-1 what a word takes is the whole value beside it, before it and behind it, or the text is not read (1分30秒の2乗 was 1800 s³)', () => {
  const same = (lang: string, m: Record<string, string>): void => { useWords(wordsOf(lang)); for (const [t, e] of Object.entries(m)) assert.equal(sent(localExpr(t)), sent(e), lang + ' ' + t + ' → ' + localExpr(t)); };
  try {
    same('ko', { '사인(30)^2': 'sin(30)^2', '2사인(30)³+1': '2*(sin(30)^3)+1', '루트(9)!': '√(9)!', '5±1의 제곱': '(5±1)^2', '2π의 제곱': '(2π)^2', '10^-3의 세제곱': '(10^-3)^3', '루트 5퍼센트': '√(5%)', '5킬로미터의 제곱': '(5 km)^2', '2(3+4)의 제곱': '(2(3+4))^2', '사인 2(3+4)': 'sin(2(3+4))', '코사인 (3+4)도': 'cos((3+4) deg)', '1500 나누기 √16의 절반': '1500 ÷ ((√16) × (1/2))' });
    same('zh-TW', { '5±1平方': '(5±1)^2', '2天3小時的平方': '(2 day 3 h)^2', '根號5趴': '√(5%)', '5公里的平方': '(5 km)^2', 'x的平方': 'x^2' });
    same('es', { '2π al cuadrado': '(2π)^2', '5±1 al cuadrado': '(5±1)^2', '5 metros cuadrados': '5 m^2', 'raíz cuadrada de 9 por ciento': '√(9%)', '2π elevado a 3': '(2π)^(3)', 'raíz de 2 mil 500': '√(2500)', '10 entre 2 mil 500': '10 ÷ 2500', '2 mil 500 al cuadrado': '2500^2', '5±1 por ciento': '(5±1)%', '7% metro': '(7%) m', '5±1 metros': '(5±1) m', '2 elevado a -2 mil 500': '2^(-2500)', '5 km cuadrados': '5 km^2', 'raíz cuadrada de ans/2': '√(ans)/2' });
    same('fr', { '10^-3 au carré': '(10^-3)^2', '5 mètres carrés': '5 m^2' }); same('de', { 'Wurzel aus 9 Prozent': '√(9%)', '3/4 Milliarden zum Quadrat': '((3/4) × 10^9)^2' });
    // (5 m² or (5 m)²; something beside the value that is not of it: not read)
    for (const [lang, t] of [['es', '5 km al cuadrado'], ['de', '5 km zum Quadrat'], ['ko', '5미터 제곱'], ['zh-TW', '5公尺平方'], ['es', '5 km elevado a 2'], ['ko', '$20의제곱근'], ['zh-TW', 'ans的百分之10的平方根'], ['ko', 'ans/2의 제곱'], ['es', '3 horas y 30 minutos al cuadrado'], ['es', '60 km/h por ciento'], ['es', 'raíz de 1/2/4'], ['es', 'raíz de 9‰'], ['es', '5 km/h cuadrado'], ['ja', '1/2/4の階乗'], ['ko', '루트 √3/4']]) { useWords(wordsOf(lang!)); assert.equal(localExpr(t!), '', lang + ' ' + t); }
    useWords(wordsOf('fr')); for (const t of ['5 km au cube', '1 h 30 min au carré']) assert.equal(localExpr(t), ''); // (and the page stops it: givenExpr)
  } finally { useWords(null); }
});

test('WV-2 2x al cuadrado may be 2x² or 4x²: refused, as 3 millones 200 mil billones, three words of size; 2pi al cuadrado is of the 2π', () => {
  const read = (lang: string, t: string): string => { useWords(wordsOf(lang)); return localExpr(t); };
  for (const t of ['2x al cuadrado', '2x factorial', '2 sin(x) al cubo', '3 millones 200 mil billones']) assert.equal(read('es', t), '', t);
  for (const t of ['2x의 제곱', '2x의 세제곱']) assert.equal(read('ko', t), '', t);
  assert.equal(read('es', '2pi al cuadrado').replace(/\s/g, ''), '(2pi)^2');
  assert.equal(read('es', 'x al cuadrado').replace(/\s/g, ''), 'x^2');
  assert.equal(read('es', '2 mil 500 al cuadrado').replace(/\s/g, ''), '2500^2');
  useWords(null);
});

test('WV-3 a value of one number and one unit, with a / typed on to it and no word that takes it, is as in signs: 10 metros/2, 60 km/2 horas (they were stopped); mitad de 10 metros/2 is 2.5 m either way', () => {
  const read = (lang: string, t: string): string => { useWords(wordsOf(lang)); return localExpr(t).replace(/\s/g, ''); };
  for (const [l, t, e] of [['es', '10 metros/2', '10m/2'], ['es', '100 metros/20 segundos', '100m/20s'], ['es', '60 km/2 horas', '60km/2h'], ['es', '10 metros/2 más 3 metros', '10m/2+3m'], ['de', '100 Euro/3', '100EUR/3'], ['de', '15% von 100 Euro/3', '15%of100EUR/3'], ['es', 'la mitad de 10 metros/2', '(1/2)×10m/2'], ['es', '2 horas 30 minutos/2', '2h30min/2'], ['ko', '1000원/3', '1000KRW/3'], ['zh-TW', '100公尺/2', '100m/2']]) assert.equal(read(l!, t!), e, t);
  for (const t of ['raíz de 10 metros/2', '10 metros/2 al cuadrado', '1/2/4 horas', '10 entre 4 metros/2', '2^3/4 metros']) assert.equal(read('es', t), '', t);
  useWords(null);
});

test('WV-4 a fraction in brackets with words is a value of its own: (1/2 menos 12) al cuadrado; √3/4, 3/4π and 2 3/4 are none; 100 tan 30 grados is as in signs', () => {
  const read = (lang: string, t: string): string => { useWords(wordsOf(lang)); return localExpr(t).replace(/\s/g, ''); };
  for (const [l, t, e] of [['es', '(1/2 menos 12) al cuadrado entre 2', '((1/2)−12)^2÷2'], ['ko', '루트(120더하기2/3)', '√((120+2/3))'], ['de', '(3/4 plus 1) mal 2', '((3/4)plus1)×2'], ['es', '100 tan 30 grados', '100tan30deg'], ['ja', '100 tan30度', '100tan30deg']]) assert.equal(read(l!, t!), e, t);
  for (const t of ['(√3/4 más 1) por 2', '(3/4 pi más 1) por 2', '(3/4(2) más 1) por 2', '100 tan 30 grados al cuadrado']) assert.equal(read('es', t), '', t);
  useWords(null);
});

test('SL-3 seno de 30 al cuadrado and raíz de 16 factorial are asked; of an angle, of a value in brackets and the square of a root they are read', () => {
  const read = (lang: string, t: string): string => { useWords(wordsOf(lang)); return localExpr(t); };
  for (const [l, t, a, b] of [['es', 'seno de 30 al cuadrado', 'sin(30)^2', 'sin(30^2)'], ['es', 'sin 30 al cuadrado', 'sin(30)^2', 'sin(30^2)'], ['es', 'seno de x elevado a 3', 'sin(x)^3', 'sin(x^3)'], ['es', 'raíz de 16 factorial', '√(16)!', '√(16!)'], ['de', 'Sinus von 30 hoch 2', 'sin(30)^2', 'sin(30^2)'], ['ko', '사인30의 제곱', 'sin(30)^2', 'sin(30^2)'], ['zh-TW', '正弦30的平方', 'sin(30)^2', 'sin(30^2)']]) assert.deepEqual(read(l!, t!).split('ʼʼ'), [t, a, b, ''], t);
  for (const [t, e] of [['seno de 30 grados al cuadrado', 'sin(30deg)^2'], ['seno de 30° al cuadrado', 'sin(30°)^2'], ['seno de (30) al cuadrado', 'sin((30))^2'], ['raíz de 16 al cuadrado', '√(16)^2']]) assert.equal(read('es', t!).replace(/\s/g, ''), e, t);
  useWords(null);
});
test('BR5 a length in words is no minutes, and 5 por mil is per mille or × 1000: refused, as in 2.3.1', () => {
  try {
    for (const [lang, t] of [['es', '5 metros a h'], ['de', '5 Meter nach Stunden'], ['fr', '5 mètres en h'], ['ja', '5メートルを時間に']] as const) { useWords(wordsOf(lang)); assert.match(localExpr(t), /5 ?meter to h$/, lang + ' ' + t); }
    useWords(wordsOf('es')); assert.equal(localExpr('5 metros a cm'), '5 m to cm'); for (const t of ['5 por mil', '5 € por millón']) assert.ok(!/thousand|million/.test(localExpr(t)) || parse(localExpr(t)).k === 'refused', t); assert.equal(localExpr('5 por 3 metros'), '5 × 3 m');
  } finally { useWords(null); }
});
test('G-1 (2.4.0): 1E9 that is typed is a number and no word, and the cells of a row stay side by side (mean([1E9 2]) was that of 1000000002)', () => {
  for (const t of ['mean([1E9 2])', '[1E9 2]', '1E9 2', '[1e12 5; 3 4]', '1E12 2E9', '[2 million 5]', '[2 thousand 500; 3 4]', 'sum([1 billion 2 3])']) assert.equal(oneAmount(t, t), t);
  for (const [t, want] of [['1 billion 2', '1000000002'], ['2 million 500 thousand', '2500000'], ['[1 2] + 2 thousand 500', '[1 2] + 2500']] as const) assert.equal(oneAmount(t, t), want);
  assert.equal(oneAmount('1E9 200', 'mil millones 200'), '1000000200'); // (the E9 that the words were written as)
});
test('R03 (2.4.0): an amount that is no whole number has its cents added (1/2 USD and 50 cents was 1/2.50 USD, 1/2 dólar y 50 centavos 1/2 × 0.50)', () => {
  for (const [t, want] of [['1/2 USD and 50 cents', '(1/2+0.50) USD'], ['3/4 euros 5 cents', '(3/4+0.05) euros'], ['½ USD and 50 cents', '(½+0.50) USD'], ['1.5 USD and 50 cents', '(1.5+0.50) USD'], ['(2+3) EUR 50 cents', '((2+3)+0.50) EUR'], ['$1/2 and 50 cents', '$(1/2+0.50)'],
    ['5 × 1/2 USD and 50 cents', '5 × (1/2+0.50) USD'], ['5 USD and 50 cents', '5.50 USD'], ['3 EUR 50', '3.50 EUR'], ['10 EUR / 2 EUR and 50 cents', '10 EUR / 2.50 EUR'], ['1/2 JPY and 50 cents', '1/2 JPY and 50 cents'], ['1÷2 USD and 50 cents', '(1÷2+0.50) USD'], ['3÷4 dollars and 10 cents', '(3÷4+0.10) dollars'], ['3×1÷2 USD and 50 cents', '3×(1÷2+0.50) USD'], ['3×2 USD and 50 cents', '3×2.50 USD'], ['#1 USD and 50 cents', '(#1+0.50) USD'], ['√4 USD and 50 cents', '(√4+0.50) USD'], ['ans USD and 50 cents', '(ans+0.50) USD'], ['4! USD and 50 cents', '(4!+0.50) USD'], ['5−2 USD and 50 cents', '5−2.50 USD'], ['1/2 USD', '1/2 USD']] as const) assert.equal(oneAmount(t, t), want, t);
  for (const t of ['x/2 USD and 50 cents', 'x÷2 USD and 50 cents', '1÷2÷3 USD and 50 cents', '2^3÷4 USD and 50 cents', '1÷2 EUR 50', '1:2 USD and 50 cents', '1/2 EUR 50', '1/2/3 USD and 50 cents', '1 / 2 USD and 50 cents', '1 ÷ 2 USD and 50 cents', '5 + 10 / 2 USD and 50 cents']) assert.ok(oneAmount(t, t).includes(UNREAD + UNREAD), t); // (asked)
  try {
    for (const [lang, t, want] of [['es', '1/2 dólar y 50 centavos', '((1/2)+0.50) USD'], ['es', '1/2 euro y 50 céntimos', '((1/2)+0.50) EUR'], ['es', '½ euro y 50 céntimos', '(½+0.50) EUR'], ['es', '5 euros y 50 céntimos', '5.50 EUR'], ['de', '1/2 Euro und 50 Cent', '((1/2)+0.50) EUR'], ['fr', '1/2 euro et 50 centimes', '((1/2)+0.50) EUR'], ['it', '1/2 euro e 50 centesimi', '((1/2)+0.50) EUR'], ['pt-BR', '1/2 real e 50 centavos', '((1/2)+0.50) BRL']] as const) { useWords(wordsOf(lang)); assert.equal(localExpr(t), want, t); }
    useWords(wordsOf('de')); assert.ok(localExpr('1/2 Euro 50').includes(UNREAD + UNREAD)); assert.equal(localExpr('5 Euro 50'), '5.50 EUR');
  } finally { useWords(null); }
});
