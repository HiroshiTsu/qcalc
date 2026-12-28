// What the manual (manual/src, ten languages) says about the expressions written in it between `…`: read by tests/reading/manual-answers.cjs. An expression is
// written here in the form with the decimal point (1,5 of the German manual is 1.5, its ";" a ","); each has to be in every language it is listed for.
// A new expression of the manual that makes no claim needs nothing here: it only has to be worked out. What it does say about it is written in SAYS.
'use strict';
// [as typed, what the manual says it is, options]: the two have the same value by the engine, and the second one is on the same line, in every language, unless
// it is given as { quiet: true } (told in words). angle: for the ones said of radians; x, θ … are given a value (at)
const SAYS = [
  ['5 kg ± 2%', '5 kg ± 0.1 kg', { text: true }], // (reading: the uncertainty of a value with a unit)
  // new-2-3-2 ((2.3.2, fix/manual-232) each was typed into 2.3.1 too: what it says of earlier versions)
  ['6 L/100 km × 1.2', '7.2 L/(100 km)', { text: true }], ['100 MB / 8 s', '12.5 MB/s', { text: true }], ['5°30', '5.5°', { text: true, gives: '5.5°' }], ["1 h 30'", '1 h + 30 min', { text: true }], ["5''", '5 in', { text: true }], ['20 C in F', '68 °F', { text: true, gives: '68 °F' }], ['90 m in h', '1.5 h', { text: true }], ['20 C', '20 coulomb', { quiet: true, text: true }], ['$5B', '5000000000 USD', { quiet: true, text: true }],
  // new-2-3-1
  ['1 ÷ 3', '1/3', { quiet: true }], ['2 ÷ 6', '1/3', { quiet: true }],
  ['limit(ln(x^2 + 1)/ln(x^3 + 1), ∞)', '2/3'], ['0.5 °C/W + 1.2 K/W', '1.7 K/W', { text: true, gives: '1.7 K/W' }], ['100 kmh', '100 km/h', { text: true, gives: '100 km/h' }], ['5 gm', '5 g', { text: true, gives: '5 g' }], ['10 mps', '10 m/s', { text: true, gives: '10 m/s' }],
  // new-2-2-1, new-2-2
  ['√|-16|', '4'], ['50%²', '1/4'], ['2 gcd(12, 8)', '8'], ['₅C₂', '10', { quiet: true }], ['₅P₂', '20', { quiet: true }], ['₃H₂', '6', { quiet: true }], ['ℯ', 'e'], ['golden', '(1+√5)/2', { quiet: true }],
  // typing
  ['5 km in m', '5000 m', { text: true, gives: '5000 m' }], ['5 ft in cm', '152.4 cm', { text: true, gives: '152.4 cm' }], ['1 000', '1000', { quiet: true }], ['2 + 3/4', '11/4', { quiet: true }], ['5+', '5'], ['(2+3', '5'], ['sin(30)', '1/2'], ['sin(30°)', '1/2', { quiet: true, angle: 'rad' }],
  // reading: how expressions are read
  ['log(x)', 'ln(x)', { quiet: true }], ['lg(x)', 'log10(x)', { quiet: true }], ['log₁₀(x)', 'log10(x)', { quiet: true }], ['lb(x)', 'ln(x)/ln(2)', { quiet: true }], ['log₂ x', 'ln(x)/ln(2)', { quiet: true }], ['log x + 1', 'log(x) + 1'],
  ['6 ÷ 2(1 + 2)', '1'], ['6 ÷ 2(1 + 2)', '6 ÷ (2(1 + 2))'], ['6÷2 (1+2)', '(6 ÷ 2) × (1 + 2)', { quiet: true }], ['6÷2 (1+2)', '9'], ['6 ÷ 2 (1 + 2)', '1'], ['1/2π', '1/(2π)'], ['1/2 π', 'π/2'], ['1 / 2 π', '1/(2π)'],
  ['sin^2 x', '(sin x)²'], ['sin²(x)', '(sin x)²'], ['ln²(x)', '(ln x)²'], ['sin^2 30', '1/4'], ['sin^-1 x', 'arcsin x', { at: 0.4 }], ['sin x^2', 'sin(x²)'], ['√5e-2', '√0.05'], ['√5e-2', '√(5 × 10⁻²)', { quiet: true }],
  ['2e3²', '(2 × 10³)²', { quiet: true }], ['2e3²', '4 × 10⁶', { quiet: true }], ['2|-3|+1', '7'], ['5|3', '7'], ['sin(0.5)!', '(sin 0.5)!'], ['5%3', '2'], ['5% × 3', '0.15'],
  ['θ(x)', 'θ × (x)'], ['σ(12)', '12σ'], ['¬(1 > 2)', '1'], ['¬5', '−6'], ['∜16', '2', { quiet: true }], ['log₂ 8', '3', { quiet: true }],
  ['x^2 ± 1', '(x²) ± 1', { text: true }], ['1.5×10^3 ± 5', '1500 ± 5', { text: true }], ['2^(3±1)', '2^(3±1)', { text: true }],
  ['1h30m', '1 h + 30 min', { text: true }], ['6 ft 2 in', '6 ft + 2 in', { text: true }], ['3 kg 200 g', '3.2 kg', { text: true }], ['1:30', '1.5'], ['9 m 3 in', '9 m × 3 in', { quiet: true, text: true }],
  ['sin 2x', 'sin(2x)'], ['sin 2 x', 'sin(2) × x'], ['3²!', '(3²)!'], ['3²!', '362880'], ['3^2!', '3^(2!)'], ['3^2!', '9'], ['log_3(9)', '2'], ['7//2', '3'], ['-7//2', '−3'], ['-7 mod 3', '2'], ['-7 rem 3', '−1'],
  // the rest of the manual
  ['#4 / 2', '94300 / 2', { quiet: true, alone: '94300 / 2' }], ['round(3.14159, 2)', '3.14'], ['0xF3', '243', { quiet: true }], ['9!!', '9 × 7 × 5 × 3 × 1'], ['9!!!', '9 × 6 × 3'], ['5!', '5 × 4 × 3 × 2 × 1', { quiet: true }], ['5!', '120', { quiet: true }],
  ['v₀ × 3', '60', { alone: 'v₀ × 3 where v₀ = 20' }], ['2x₁', '10', { alone: '2x₁ where x₁ = 5' }], // (names of one's own, given in the example before it: v₀ := 20)
  ['0.9 (0.8 | 0.8) 0.95', '0.8208', { alone: '0.9 × (1 − (1 − 0.8)^2) × 0.95' }], ['(x + 1)(x − 2)', 'x² − x − 2'], ['5 kg × 9.8 m/s^2', '49 N', { text: true }],
  ['solve(x^2 − 5x + 6 = 0)', '[3, 2]', { quiet: true, text: true }], ['2(x − 3) = x + 4', 'x = 10', { quiet: true, text: true, gives: 'x = 10' }], ['3x + 5 = 20', 'x = 5', { quiet: true, text: true, gives: 'x = 5' }], ['x^2 − 5x + 6 = 0', '(x − 2)(x − 3) = 0', { quiet: true, text: true }],
  ['diff(x^3)', '3x^2', { quiet: true }], ['integrate(x^2, 0, 1)', '1/3', { quiet: true }], ['sum(k, k, 1, 10)', '55', { quiet: true }], ['integrate(sin(3x + 1))', '−(1/3) cos(3x + 1) + C', { quiet: true, text: true, angle: 'rad', gives: '−cos(3x + 1) / 3 + C' }],
  ['taylor(sin(x), x, 0, 5)', 'taylor(sin(x), x, 0, 6)', { quiet: true, text: true, angle: 'rad', cut: / \+ O\(.*$/ }], ['integrate(x^4 (1 − x)^5, 0, 1)', '1/1260', { quiet: true }],
  ['(2 × √(2))', '√8', { quiet: true }], ['120 × 3', '360', { quiet: true }], ['60 mph to km/h', '96.56064 km/h', { quiet: true, text: true }], ['30 tsubo to m^2', '3000/30.25 m²', { quiet: true, text: true }],
  ['normdistinv(0.975, 0, 1)', '1.959963984540054235524594', { quiet: true }], ['binomdist(3, 10, 0.5)', '120/1024', { quiet: true }]
];
// refused, and said so by the manual
const REFUSED = ['1 000 2 000', '2+*3', '2 3/4', '1 2', '1000 2000', '2|-3|4|-5|', '6:2', '9 to cm', '5 Mb', '5 apples', 'T_room', '10% 200', '5 km 300', '2 m 30 s', '5€50', '2 hours 15 dollars'];
// `= …` and `≈ …`: the expression that gives it, when it is not on the same line (or has no value of its own there, as #12 × #13)
const FROM = { '= 1/1260 ≈ 0.000793650793650794': '1/1260', '= 8': '(2 × √(2))^2', '= 250': '250', '= 3': '3', '= 750': '250 × 3', '= 5/6': '2/3 + 1/6', '= 360': '120 × 3', '= 60': 'v₀ × 3 where v₀ = 20', '= 10': '2x₁ where x₁ = 5', '= π² − 4': 'integrate(x² × sin(x rad), 0, π)', '≈ 5.86960440108936': 'integrate(x² × sin(x rad), 0, π)' };
// typed with a decimal comma in every language: the section on the number format
const WITH_COMMA = ['2,5', '2,5 + 3,75', '= 6,25', 'max(1,5; 2)'];
// not an expression to be worked out in the field, and what it is instead
const NOT_ONE = [
  [/^root\(-16[,;] 4\)$/, 'without a real value: the engine gives it back as it is, and the page says why (tests/ui/test-manual232.js)'],
  [/^(?:≦|≧|\|…\||!|=|:=|#|lg|sum|leq|alpha|zeta|digamma|beta|gamma|not|and|or|input|DROP|round\(|5 km to)$/, 'a sign, a name, or the beginning of one'],
  [/^\p{L}+$/u, 'a word'], [/#\d/, 'a line of the history or of a note'], [/^ans$/, 'the last answer'],
  [/^\S+ :?= |^F = |^r = |^x = cos|^\(.*cos\(t\)/, 'a definition, a formula, a line of a graph'], [/(?:JPY|EUR|USD|IDR|BRL|KRW|TWD)|^\p{L}{2,} × 12$/u, 'money, at the rate of the day, or a name of a note'],
  [/[∪∩∈ΔΣ∨∧⊢]|p → q|\{x/u, 'for the tools of sets and logic'], [/q0|q1|^state a b$|^A (?:-|→|1\/0)|\[\[:alpha|\\d\{|2001:db8/, 'for the tools of IT'], [/^\\frac/, 'LaTeX'], [/ = 12$/, 'a line of the history: expression and answer'],
  // ((2.3.2) typed into a tool, not into the calculator; each is worked out by the test of its tool: tests/ui/test-pert232.js, tests/ui/test-traceipa232.js and tests/refactor/trace-221.cjs)
  [/^(?:build|実装|Bau|obra|travaux|lavori|bangun|구현|實作) 3\/5\/10$/, 'a task and its three times, for the tool of the schedule (PERT)'],
  [/^(?:7 ÷ 2 の商|n が 2 以下|\{5個の 0\}|x の値 を出力する|\/\* 実数として計算する \*\/)$/, 'the pseudo-language of the published questions of IPA, for the tool that traces it'],
  [/^\p{L}+[₀-₉]+$/u, 'a name of one’s own with small digits, without a value: refused alone, as it says (NG-371)'], [/^(?:v₀ × 3|2x₁)$/, 'with a name given in the example before it (SAYS)'],
  [/^(?:k \+ 1|‖v‖|a x|a\*x|ax|w := 3 k)$/, 'with a name that has no value here'], [/^laplace\(/, 'worked out by Giac'], [/O\(x⁶\)/, 'an answer'], [/^(?:ζ\(s\)|ψ\(x\)|β\(a, b\)|Γ\(x\)|totient\(n\)|heaviside\(x\)|dirac\(x\))$/, 'the names of functions'], [/^1\.5$/, 'typed with the decimal comma'], [/"≈ 0\.333"$/, 'with a note (NG-712: a point in the note makes the answer a rounded one)']
];
// the equations in the texts (the manual, Learn, the examples, the dictionary of signs) that the reader of this test cuts at a wrong place, or that are no equation:
// looked at one by one (12-23). An equation that is not here has to hold
// ((2.3.1, D-195) the words of a language, read with QCalc in that language alone: [as in the manual, the same in English signs])
const IN_WORDS = {
  en: [['8 hours at $15 an hour', '120 USD'], ['20% off 100 dollars', '80 USD'], ['$100 split 4 ways', '25 USD'], ['half a million', '500000'], ['2 and a half hours to min', '2.5 h to min'], ['the sum of 3, 4 and 5', '12'], ['5 dollars 50 cents', '5.5 USD']],
  ja: [['時給1200円で8時間', '9600 JPY'], ['1000円の2割引', '800 JPY'], ['1000円を4人で割る', '250 JPY'], ['百五十万', '1500000'], ['2時間半を分に', '2.5 h to min'], ['20と74の和', '94'], ['5 dollars 50 cents', '5.5 USD'], ['200の15%', '15% of 200'], ['5インチをcmに', '5 in to cm'], ['10マイルをキロメートルに', '10 mi to km'], ['5足す3', '5 + 3']],
  de: [['8 Stunden zu 15 Euro die Stunde', '120 EUR'], ['20% Rabatt auf 100 Euro', '80 EUR'], ['100 Euro durch 4 Personen', '25 EUR'], ['eine halbe Million', '500000'], ['zweieinhalb Stunden in Minuten', '2.5 h to min'], ['die Summe von 3, 4 und 5', '12'], ['ggT(12; 8)', '4'], ['kgV(4; 6)', '12'], ['Wurzel(9)', '3'], ['15% von 200', '15% of 200'], ['5 Zoll in cm', '5 in to cm'], ['10 geteilt durch 4', '10 ÷ 4']], es: [['8 horas a 15 euros la hora', '120 EUR'], ['100 euros menos el 20%', '80 EUR'], ['100 euros entre 4 personas', '25 EUR'], ['medio millón', '500000'], ['dos horas y media en minutos', '2.5 h to min'], ['la suma de 3, 4 y 5', '12'], ['mcd(12; 8)', '4'], ['mcm(4; 6)', '12'], ['raíz(9)', '3'], ['15% de 200', '15% of 200'], ['5 pulgadas a cm', '5 in to cm'], ['10 entre 4', '10 ÷ 4']],
  fr: [['8 heures à 15 euros l’heure', '120 EUR'], ['20% de remise sur 100 euros', '80 EUR'], ['100 euros divisés par 4', '25 EUR'], ['un demi-million', '500000'], ['deux heures et demie en minutes', '2.5 h to min'], ['la somme de 3, 4 et 5', '12'], ['pgcd(12; 8)', '4'], ['ppcm(4; 6)', '12'], ['racine(9)', '3'], ['15% de 200', '15% of 200'], ['5 pouces en cm', '5 in to cm'], ['10 divisé par 4', '10 ÷ 4']], it: [['8 ore a 15 euro l’ora', '120 EUR'], ['100 euro meno il 20%', '80 EUR'], ['100 euro divisi per 4 persone', '25 EUR'], ['mezzo milione', '500000'], ['due ore e mezza in minuti', '2.5 h to min'], ['la somma di 3, 4 e 5', '12'], ['mcd(12; 8)', '4'], ['mcm(4; 6)', '12'], ['radice(9)', '3'], ['15% di 200', '15% of 200'], ['5 pollici in cm', '5 in to cm'], ['10 diviso 4', '10 ÷ 4']],
  'pt-BR': [['3 quilos a 5 reais o quilo', '15 BRL'], ['100 reais menos 20%', '80 BRL'], ['100 reais divididos por 4 pessoas', '25 BRL'], ['meio milhão', '500000'], ['duas horas e meia em minutos', '2.5 h to min'], ['a soma de 3, 4 e 5', '12'], ['mdc(12; 8)', '4'], ['mmc(4; 6)', '12'], ['raiz(9)', '3'], ['15% de 200', '15% of 200'], ['5 polegadas em cm', '5 in to cm'], ['10 dividido por 4', '10 ÷ 4']], id: [['diskon 20% dari 100000 rupiah', '80000 IDR'], ['Rp 100000 dibagi 4 orang', '25000 IDR'], ['setengah juta', '500000'], ['dua setengah jam ke menit', '2.5 h to min'], ['jumlah 20 dan 74', '94'], ['FPB(12; 8)', '4'], ['KPK(4; 6)', '12'], ['akar(9)', '3'], ['15% dari 200', '15% of 200'], ['5 inci ke cm', '5 in to cm'], ['10 dibagi 4', '10 ÷ 4']],
  ko: [['시급 10000원 곱하기 8시간', '80000 KRW'], ['5000원의 30% 할인', '3500 KRW'], ['20000원 나누기 4', '5000 KRW'], ['백오십만', '1500000'], ['2시간 반을 분으로', '2.5 h to min'], ['20과 74의 합', '94'], ['200의 15%', '15% of 200'], ['5인치를 cm로', '5 in to cm'], ['10 나누기 4', '10 ÷ 4']], 'zh-TW': [['500打85折', '425'], ['NT$ 500 打8折', '400 TWD'], ['NT$ 1000 除以 4', '250 TWD'], ['一百五十萬', '1500000'], ['2小時半', '2.5 h'], ['20與74的和', '94'], ['200的15%', '15% of 200'], ['5英寸換成公分', '5 in to cm'], ['10除以4', '10 ÷ 4']]
};
const NO_EQUATION = require('./manual-equations.json');
module.exports = { SAYS, REFUSED, FROM, WITH_COMMA, NOT_ONE, NO_EQUATION, IN_WORDS };
