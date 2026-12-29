import { INFIX_NAMES } from '../src/functions.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { enNumber, jaNumber, spokenExpr } from '../src/spoken.ts';
import { ofTeX } from '../src/evidence.ts';
import { ofVoice } from '../src/voice.ts';
import { useDefined } from '../src/symbols.ts';

const all = (o: Record<string, string>) => { for (const [t, want] of Object.entries(o)) { assert.equal(spokenExpr(t), want, t); gated(t, want); } };
// (the gate, evidence.ts: what was made has every mark of what was said; and with one of its digits, signs or letters out, or twice, it has not)
let changes = 0;
const gated = (t: string, made: string): void => {
  const p = ofVoice(t, made); assert.ok(typeof p === 'string', t + ' → ' + made + ': ' + JSON.stringify(p));
  for (let i = 0; i < made.length; i++) if (!/[\s()×]/.test(made[i])) for (const x of [made.slice(0, i) + made.slice(i + 1), made.slice(0, i + 1) + made.slice(i)]) { changes++; assert.ok(typeof ofVoice(t, x) !== 'string', t + ' → ' + x + ' passes'); }
};
test('SK01 the numbers of Japanese: every digit, and none where two are meant', () => {
  for (const [t, want] of Object.entries({ '1万2千': '12000', '1万2000': '12000', '三億五千万': '350000000', '二十三': '23', '百二十三': '123', '1.5万': '15000', '1.2345万': '12345', '2.5億': '250000000', '三点一四': '3.14', '十': '10', '五千五百': '5500', '1億2000万': '120000000', '12万3456': '123456', '二〇二六': '2026', '1兆': '1000000000000',
    '3千5': '', '1万5': '', '万': '', '1.23456万': '', '千万億': '', '十百': '', '1.5千': '' })) assert.equal(jaNumber(t), want, t);
});
test('SK02 the numbers of English', () => {
  for (const [t, want] of Object.entries({ 'two hundred and five': '205', 'twenty-five thousand': '25000', 'one million two hundred thousand': '1200000', 'thirteen': '13', 'five hundred thousand three': '500003', 'hundred': '100', 'zero': '0', 'two three': '', 'twenty thirteen': '', 'thousand million': '' })) assert.equal(enNumber(t), want, t);
  assert.equal(enNumber('2 hundred'), '200'); assert.equal(enNumber('3 million'), '3000000');
});
test('SK03 what a voice says in Japanese (NG-342)', () => all({
  '5足す3': '5+3', '五たす三': '5+3', '5引く3': '5−3', '10かける2': '10×2', '10割る4足す1': '10÷4+1', '8割る2かける4': '8÷2×4', 'マイナス5足す3': '−5+3', '1万2千足す5': '12000+5', '3億5千万割る2': '350000000÷2',
  '5の2乗': '5^2', '二の三乗': '2^3', '5の階乗': '5!', '9の平方根': '√(9)', 'ルート9足す1': '√(9)+1', '10の半分': '10/2', '10の3倍': '10×3', '円周率かける2': 'π×2', '5分の3': '(3/5)', '二分の一足す三分の一': '(1/2)+(1/3)',
  '200の10%': '200×10%', '200の10パーセント': '200×10%', '200引く10%': '200−10%', '10割る200の10%': '10÷(200×10%)', '1000¥の3割引': '(1000¥−30%)', '1000¥の3割5分引き': '(1000¥−35%)', '1000¥の20%オフ': '(1000¥−20%)', '1000¥の3割': '1000¥×30%',
  '3000¥たす500¥': '3000¥+500¥', '5かっこ3足す2かっこ閉じる': '5(3+2)', 'サイン30度': 'sin(30°)', '5メートル足す30センチ': '5 m+30 cm', '5km足す300m': '5 km+300 m', '5ミリグラム足す3グラム': '5 mg+3 g', '3時間20分足す45分': '3 h 20 min+45 min', '2×3は': '2×3', '5 x 3足す2': '5×3+2', 'ルート(3足す2)': '√(3+2)', '2³足す1': '2^3+1' }));
test('SK04 and in English', () => all({
  'five plus three': '5+3', '2 to the power of 3': '2^(3)', '2 to the 3rd power': '2^(3)', '2 to the second power': '2^(2)', '9 to the power of minus 2': '9^(−2)', '5 squared': '5^2', '5 cubed': '5^3', '2\u00a0to  the\u00a0power of\u00a03': '2^(3)', 'two\u00a0 hundred plus three': '200+3', 'x squared plus 2 x': 'x^2+2x', '5 factorial plus 1': '5!+1',
  'square root of 16': '√(16)', 'the square root of 16 plus 9': '√(16)+9', 'cube root of 27': '∛(27)', 'sine of 30 degrees': 'sin(30°)', '15% off 80': '(80−15%)', '20 percent of 50 plus five': '20%×50+5', '3 point 5 plus 2': '3.5+2', 'three point one four': '3.14',
  '5 over 2': '5÷2', 'one half': '(1/2)', 'half of 10': '(1/2)×10', '5 and a half': '(5+1/2)', '3 thirds': '(3/3)', 'three quarters of 100': '(3/4)×100', 'what is 2+3?': '2+3', '5 plus 3 equals': '5+3', '2 hundred 50': '250', 'negative 5': '−5' }));
test('SK05 left as it is: what the tree reads, a unit that sounds like a part, a word that is not known, a word alone that may be a name', () => {
  for (const t of ['5 plus 3', '2 seconds', '3 Second', '10% of 50', '3 percent', '2 million plus 1', '5+3', 'ten', 'ten + 1', 'half', 'half × 2', 'third', '百', '5キロ', '消費税10%で1000¥', '5 km in miles', 'one two', '5足す', '足す3', '5の', '半分', '1万5足す1', '5 squared 3', '(5足す3', '', '5 to the', '3時間 × x時間', '5メートル3', '5メートル3足す2', '5足す3'.padEnd(300)])
    if (t !== '(5足す3') assert.equal(spokenExpr(t), '', t);
  assert.equal(spokenExpr('(5足す3'), '(5+3)'); // (a bracket that is not closed is closed at the end, as in the field)
});
test('SK06 a longer word stands before the word that it begins with, in every table', () => {
  const src = readFileSync(new URL('../src/spoken.ts', import.meta.url), 'utf8'); let n = 0;
  for (const m of src.matchAll(/ = table\(([^;]+)\);/g)) {
    const k = Array.from(m[1].matchAll(/([^|']+)=(?=[^|'])/g), (x) => x[1]); n += k.length;
    k.forEach((a, i) => k.slice(i + 1).forEach((b) => assert.ok(!b.startsWith(a), a + ' before ' + b)));
  }
  assert.ok(n > 100, String(n));
});
test('SK07 a name of the note is no word', () => {
  for (const [t, n] of [['half of 10', 'half'], ['半分足す3', '半分'], ['5時間足す3', '時間']]) assert.equal(spokenExpr(t, ['zz', n]), '', t);
  assert.equal(spokenExpr('two million plus one'), '2000000+1'); // (a million is one number on every page: only a billion and a trillion are asked)
  assert.equal(spokenExpr('2 to the 3', ['o', 'th']), '2^(3)'); assert.equal(spokenExpr('half of 10', []), '(1/2)×10');
});
test('SK08 a sentence that begins with a verb, and a verb between two values (S-25); add(5, 6) is the function', () => {
  all({ 'add 5 and 6': '5+6', 'add 5 to 6': '5+6', 'Add 5 and 6 and 7': '5+6+7', 'multiply 3 by 4': '3×4', 'multiply 3 and 4': '3×4', 'divide 10 by 2': '10÷2', 'divide 3 into 12': '12÷3', 'subtract 3 from 10': '10−3', 'subtract 3 plus 2 from 10': '10−(3+2)', 'the sum of 3 and 4': '3+4', 'difference of 9 and 4': '9−4',
    'product of 3 and 4': '3×4', '5 add 6': '5+6', '5 subtract 3': '5−3', '10 divide 2': '10÷2', 'add one hundred and five and six': '105+6', 'add five and six': '5+6', 'square root 9': '√(9)', 'multiply 5 km by 3': '(5 km)×3', 'what is the sum of 5 and 6?': '5+6' });
  for (const t of ['add(5, 6)', 'add 5, 6', 'add 5', 'add 5 by 6', '5 and 6', '1 and 0', '5 to 6', '5 m to cm', 'subtract 3 and 10', '5 by 3']) assert.equal(spokenExpr(t), '', t);
});

// (R-02 of fix-regress-4-231.md: the body of d/dx, Σ, ∏ and lim in brackets, or a function with brackets, was stopped; and a row of two =)
test('SV-R2 the gate of the textbook input lets through what stands in brackets after d/dx, Σ, ∏, lim, and 1/3 = 2/6 = 0.5', () => {
  for (const [tex, made] of [['\\frac{d}{dx}(x^2+1)', 'diff(x^2+1, x)'], ['\\frac{d}{dx}\\sin(x)', 'diff(sin(x), x)'], ['\\frac{d}{dx}(x+1)+3', 'diff(x+1, x)+3'], ['\\sum_{n=1}^{3}(n+1)+5', 'sum(n+1, 1, 3, n)+5'],
    ['\\prod_{k=1}^{4}(k+1)', 'product(k+1, 1, 4, k)'], ['\\lim_{x\\to 0}(x+1)\\cdot 3', 'limit(x+1, 0, x)×3'], ['\\frac{1}{3}=\\frac{2}{6}=0.5', '1/3=2/6 and 2/6=0.5']]) assert.equal(ofTeX(tex, made, false), made, tex);
  for (const [tex, made] of [['\\frac{d}{dx}(x+1)+3', 'diff((x+1)+3, x)'], ['\\sum_{n=1}^{3}(n+1)+5', 'sum(n+1+5, 1, 3, n)'], ['\\frac{1}{3}=\\frac{2}{6}=0.5', '1/3=2/6 and 1/3=0.5']]) assert.equal(typeof ofTeX(tex, made, false), 'object', made);
});

// (fix/since-4-231, S4-1) what goes on with の: 2.3.0 answered it, the gate stopped it on every page but the Japanese; 10割る4の半分 was 10 ÷ 4 ÷ 2, and 100の半分の2乗 100 × (1/2)² on the Japanese page
test('SK-R3 one の after another, and the gate that lets them through', () => {
  for (const [t, e] of Object.entries({ '3の2乗の3乗': '(3^2)^3', '2^3の2乗': '(2^(3))^2', '2^2の階乗': '(2^(2))!', '2^2の平方根': '√(2^(2))', '10の2倍の3割': '10×2×30%', '16の平方根の2倍': '√(16)×2', '9の平方根の2乗': '(√(9))^2', '100の半分の2乗': '(100/2)^2', '3の2乗の平方根': '√(3^2)',
    '200の10%の半分': '(200×10%)/2', '10の3倍の2乗': '(10×3)^2', '3の階乗の2倍': '3!×2', '2+3の2乗の3乗': '2+(3^2)^3', '10割る4の半分': '10÷(4/2)', '5kmの2倍の半分': '(5 km×2)/2' })) { assert.equal(spokenExpr(t), e, t); assert.equal(ofVoice(t, e), e, t); }
  for (const [t, e] of [['3の2乗の3乗', '3^2^3'], ['100の半分の2乗', '100/2^2'], ['16の平方根の2倍', '√(16×2)'], ['10割る4の半分', '10÷4/2'], ['2^2の平方根', '2^√(2)'], ['3の2乗の3乗', '(3^3)^2']]) assert.equal(typeof ofVoice(t, e), 'object', t + ' ' + e);
});

// (fix/last-4-231, W-5, W-6) by an amount with its unit; what goes on in English, and in brackets
test('SK-R4 divided by 2 hours, 3 cubed squared, (5 plus 2) cubed', () => {
  for (const [t, e] of Object.entries({ '100割る2時間': '100÷(2 h)', '10kmわる2時間たす3': '10 km÷(2 h)+3', '3 cubed squared': '(3^3)^2', '2^3 squared': '(2^(3))^2', '4 divided by half of 4': '4÷((1/2)×4)', '(5 plus 2) cubed': '(5+2)^3', '(7の半分)の平方根': '√(7/2)', '4!の平方根': '√(4!)', '2時間の3倍の2乗': '(2 h×3)^2' })) {
    assert.equal(spokenExpr(t), e, t); assert.equal(ofVoice(t, e), e, t);
  }
  for (const [t, e] of [['3 cubed squared', '3^3^2'], ['4 divided by half of 4', '4÷(1/2)×4'], ['(5 plus 2) cubed', '5+2^3'], ['half of 3 cubed', '((1/2)×3)^3']]) assert.equal(typeof ofVoice(t, e), 'object', t + ' ' + e);
});

// (feature/next-11) one "of" in another, and a power after what is in brackets: 2.3.0 answered them, the gate of 2.3.1 stopped them
test('SK-N11 half of (half of 5) cubed, (cube root of 4) cubed cubed, 100 over 20% of half of 200', () => {
  for (const [t, e] of Object.entries({ 'half of (half of 5) cubed': '(1/2)×(((1/2)×5))^3', '10% of (half of 5) cubed': '10%×(((1/2)×5))^3', '(cube root of 4) cubed cubed': '(((∛(4)))^3)^3', '6 ÷ half of 15% of 10': '6÷((1/2)×15%×10)', '100 over 20% of half of 200': '100÷(20%×(1/2)×200)', '100 divided by 20% of half of 200': '100÷(20%×(1/2)×200)' })) {
    assert.equal(spokenExpr(t), e, t); assert.equal(ofVoice(t, e), e, t);
  }
  for (const [t, e] of [['half of (half of 5) cubed', '((1/2)×((1/2)×5))^3'], ['(cube root of 4) cubed cubed', '(∛(4))^3^3'], ['6 ÷ half of 15% of 10', '6÷(1/2)×15%×10'], ['100 over 20% of half of 200', '100÷20%×(1/2)×200'], ['100 over 20% of half of 200', '100÷(20%×(1/2))×200']]) assert.equal(typeof ofVoice(t, e), 'object', t + ' ' + e);
});
test('SK20 a hundred, a thousand and five, a dozen: the article of a number (2.3.2, VO-1)', () => {
  all({ 'a hundred plus 615': '100+615', 'a thousand times 3': '1000×3', 'a dozen times 3': '12×3', 'a hundred and five plus 3': '105+3', 'a hundred and twenty-five divided by 5': '125÷5', '2 times a hundred': '2×100', '20 percent of a thousand': '20%×1000', 'half of a hundred': '(1/2)×100',
    'a billion divided by a thousand': '1000000000÷1000', 'a million minus 1': '1000000−1' });
  // (the rest is the tree's: only the number is written)
  assert.equal(spokenExpr('a hundred dollars to euros'), '100 dollars to euros'); assert.equal(typeof ofVoice('a hundred dollars to euros', '100 dollars to euros'), 'string');
  for (const t of ['a+1', '10 a times 100', '100 a to m²', 'a × 3', '3 a hundred', 'a hundredth']) assert.equal(spokenExpr(t), '', t); // (the are, a name)
  assert.equal(spokenExpr('a thousand times 3', ['a']), ''); // (an a of the note)
});
test('SK21 the zeros after a point, a point before million (VO-2, VO-3)', () => {
  all({ 'fifty point zero eight': '50.08', 'five point zero five plus 1': '5.05+1', 'one point zero zero two': '1.002', 'two point five million': '2500000', 'one point two five thousand plus 3': '1250+3', 'two point one two three four thousand': '2123.4' });
  assert.notEqual(typeof ofVoice('fifty point zero eight', '50.8'), 'string'); assert.notEqual(typeof ofVoice('two point five million', '2.51000000'), 'string');
});
test('SK22 Japanese: a decimal of 百 and 千, 割増し, spaces between the words (VO-3)', () => {
  all({ '八百八十四点八たす1': '884.8+1', '七百四点九〇足す1': '704.90+1', '五十点〇五かける2': '50.05×2', '1000¥の2割増し': '(1000¥+20%)', '200の15%増し': '(200+15%)', '1000¥の3割引き': '(1000¥−30%)', '3 分の 5': '(5/3)', '100 の 2 乗': '100^2', 'ルート 16 たす 9': '√(16)+9' });
  for (const [t, no] of [['1000¥の2割増し', '(1000¥−20%)'], ['八百八十四点八', '88.48'], ['五十点〇五', '50.5']] as const) assert.notEqual(typeof ofVoice(t, no), 'string', t);
});
test('SK23c 8 h a day is 8 h of each day, as 8 hours a day is (2.3.2)', () => {
  for (const [t, w] of [['4 h a year', '4 h/year'], ['8 h a day', '8 h/day'], ['5 L a day', '5 L/day'], ['2 h a week', '2 h/week'], ['30 min a day', '30 min/day']] as const) assert.equal(spokenExpr(t), w);
  assert.ok(!/\//.test(String(spokenExpr('4 h a min') || '')));
});
test('SK23b rem after an a is the remainder, not one rem (2.3.2)', () => {
  for (const t of ['A rem 2', 'a rem 3', '5 + a rem 3', '5 m a rem 3']) assert.ok(!/1 rem/i.test(String(spokenExpr(t) || t)) && !/\/rem/i.test(String(spokenExpr(t) || t)), t);
});
test('SK23 the number of a unit in words, and a question about a conversion (VO-4)', () => {
  all({ 'a mile in km': '1 mile in km', 'an hour in seconds': '1 hour in seconds', 'five miles in km': '5 miles in km', 'two hundred dollars to euros': '200 dollars to euros', 'what is a mile in km?': '1 mile in km', 'convert 5 miles to km': '5 miles to km', 'how much is 5 euros in yen': '5 euros in yen', 'three feet two inches to cm': '3 feet 2 inches to cm', 'half of a hundred': '(1/2)×100', 'half an hour in minutes': '0.5 hour in minutes', 'half a mile to km': '0.5 mile to km', 'two and a half hours in minutes': '(2+1/2) hours in minutes', 'an hour and a half in minutes': '(1+1/2) hour in minutes', '5 miles and a half': '(5+1/2) miles' });
  for (const t of ['a × 3', 'ten × 2', 'a', 'six pack', 'nine out of ten']) assert.equal(spokenExpr(t), '', t);
  // (a decimal point is no unit pt, and a sentence that is no expression stays as it is)
  for (const t of ['1.5 million plus three point two', 'three point two over 1.5 million', 'a word that is not known', 'none where two are meant']) assert.equal(spokenExpr(t), '', t);
  assert.notEqual(typeof ofVoice('five miles in km', '6 miles in km'), 'string');
});
test('SK25 a word that is a sign between two values takes no article: a rem 123 is the rest of a ÷ 123', () => {
  for (const t of ['A rem 123', 'a rem 10b', 'A rem', 'T+A rem 2', '5 m a rem 3', '10 dollars a rem 3', 'An rem 2']) assert.equal(spokenExpr(t), '', t);
  for (const w of INFIX_NAMES) assert.equal(spokenExpr('a ' + w + ' 5'), '', w); // (every sign that is a word, those to come too)
});
test('SK24 (VO-5) for each of them: 12 dollars an hour, 5% a year, 3 times a day; plus and times beside a unit', () => {
  all({ '10 dollars an hour': '10 dollars/hour', '$12 an hour': '$12/hour', '$12.50 an hour times 8 hours': '$12.50/hour × 8 hours', '2 dollars a kilo': '2 dollars/kilo', '8 hours a day × 5 days': '8 hours/day × 5 days', '5 kg every month': '5 kg/month',
    'twelve dollars an hour': '12 dollars/hour', 'what is 60 miles an hour in km/h': '60 miles/hour in km/h', '$1.5 million a year': '$1500000/year', '5 percent a year': '5%/year', '3 times a day': '3/day', 'three times a day': '3/day', 'a dollar a day': '1 dollar/day',
    '100 dollars divided by 20 dollars an hour': '100 dollars ÷ 20 dollars/hour', '100 dollars over 20 dollars an hour': '100 dollars ÷ 20 dollars/hour', 'two and a half dollars a kilo': '(2+1/2) dollars/kilo', 'a hundred dollars times 3': '100 dollars × 3', 'an hour plus 5 minutes': '1 hour + 5 minutes' });
  for (const t of ['5 a meter', '3 a + 2', '5 dollars a euro', '3 m a']) assert.equal(spokenExpr(t), '', t); // (the are)
  for (const t of ['5 L a meter', '5 foo a day', '5 L a L']) assert.equal(spokenExpr(t), '', t);
  assert.equal(spokenExpr('2 dollars a kilo', ['a']), '');
  assert.notEqual(typeof ofVoice('12 dollars an hour', '12 dollars × 1 hour'), 'string'); assert.notEqual(typeof ofVoice('3 times a day', '3 × 1 day'), 'string'); assert.notEqual(typeof ofVoice('12 dollars an hour', '13 dollars/hour'), 'string');
});
test('SK25 (WR, 2.3.2) a power is of the unit it stands on, and 1/4 m is a quarter of a metre: 6 m² divided by 2 m was (6 m)² ÷ 2 m', () => {
  all({ '6 m² divided by 2 m': '6 m^2÷(2 m)', 'what is 5 m squared times 2 m': '(5 m)^2×2 m', '8 to the power of 1/3 plus 1': '8^((1/3))+1', '16 to the power of -1/4': '16^(−(1/4))', '10 divided by 1/2': '10÷(1/2)', '10割る1/2足す3': '10÷(1/2)+3', '100 divided by 1/4 m': '100÷((1/4) m)', '1/4 m divided by 30': '(1/4) m÷30' });
  assert.notEqual(typeof ofVoice('8 to the power of 1/3', '8^(1)÷3'), 'string'); assert.notEqual(typeof ofVoice('6 m² divided by 2 m', '(6 m)^2÷(2 m)'), 'string');
  for (const s of ['a  mol', 'a\u00a0mol']) assert.equal(spokenExpr(s), spokenExpr('a mol'), s);
  assert.equal(spokenExpr('convert m  to\u00a0ft'), spokenExpr('convert m to ft')); assert.notEqual(spokenExpr('a mol'), '');
});

// (DW-3) a fraction typed without spaces is one value for the words beside it; not in 1/2/3, 3/4², 1 3/4, nor 10/2万, by the 20000. 0x1F is a number of base 16, not 0 × 1 F
test('SK-R5 half of 3/4, 3/4の半分, 100割る3/4, 2 to the power of 1/2, 0x1F足す1', () => {
  for (const [t, e] of Object.entries({ '3/4の半分': '(3/4)/2', 'half of 3/4': '(1/2)×(3/4)', '3/4 squared': '(3/4)^2', '100割る3/4': '100÷(3/4)', '10 divided by 3/4': '10÷(3/4)', '2 to the power of 1/2': '2^((1/2))', '5−3/4の半分': '5−(3/4)/2', '5×3/4の2倍': '5×(3/4)×2',
    '1/2足す1/3': '(1/2)+(1/3)', '10/2万': '', '10/2万足す1': '10÷20000+1', '1/2/3足す1': '1÷2÷3+1', '2^1/2足す1': '2^(1)÷2+1', '3/4²足す1': '3÷4^2+1', '6時間/2': '6 h÷2', '10メートル/2秒': '10 m÷(2 s)', '(6時間+2時間)/2': '(6 h+2 h)÷2', '3x4の半分': '3×4/2', '10x5の半分': '10×5/2', '10^-3の平方根': '√(10^(−3))' })) {
    assert.equal(spokenExpr(t), e, t); if (e) assert.equal(ofVoice(t, e), e, t);
  }
  for (const t of ['0x1F足す1', '0xBの半分', '0x5足す1', '1 3/4の半分', '1/2/4の階乗', '6時間/2の2乗', '2^3/4メートル', '(1+3)/4時間', '/2時間']) assert.equal(spokenExpr(t), '', t);
  assert.equal(typeof ofVoice('half of 3/4', '(1/2)×3÷4×2'), 'object');
});

// (DW-9) factorial after a power is of the power: the gate read 3^(2!) there and refused (3^2)!, and the engine answered 9
test('3^2 factorial, x^2 factorial, 2 + 3^2 factorial: of the power', () => {
  for (const [t, e] of Object.entries({ '3^2 factorial': '(3^(2))!', '3² factorial': '(3^2)!', 'x^2 factorial': '(x^(2))!', '2 + 3^2 factorial': '2+(3^(2))!', '2^-3 factorial': '(2^(−3))!', '3^2 factorial times 2': '(3^(2))!×2', '3 squared factorial': '(3^2)!' })) {
    assert.equal(spokenExpr(t), e, t); assert.equal(ofVoice(t, e), e, t);
  }
  for (const [t, e] of [['3^2 factorial', '3^(2!)'], ['3^2 factorial', '3^2'], ['2 + 3^2 factorial', '(2+3^2)!']]) assert.equal(typeof ofVoice(t, e), 'object', t + ' ' + e);
});

test('LP-1 a fraction in English words before percent is its value (it was refused in 2.3.1 only); 90分の15% is not 15/90 %', () => {
  for (const [t, e] of Object.entries({ 'two and a half percent of 80': '(2+1/2)%×80', 'one half percent of 80': '(1/2)%×80', 'three quarters percent of 80': '(3/4)%×80', '80 plus two and a half percent': '80+(2+1/2)%' })) assert.equal(spokenExpr(t).replace(/\s/g, ''), e, t);
  for (const t of ['90分の15%', '1時間30分パーセント']) assert.equal(spokenExpr(t), '', t);
});

test('SU-1 sum of 1 to 100 is not 1 + 100: it is left (the answer was 101, in 2.3.1 only); add 3 to 5 and the sum of 5 and 6 are read', () => {
  for (const t of ['sum of 1 to 100', 'the sum of 1 to 10', 'sum of 1 to 10 times 2']) assert.equal(spokenExpr(t), '', t);
  for (const [t, e] of Object.entries({ 'add 3 to 5': '3+5', 'the sum of 5 and 6': '5+6', 'sum of 1 and 2 and 3': '1+2+3', 'add 5 and 6': '5+6' })) assert.equal(spokenExpr(t), e, t);
});

test('SK-BR2 what comes after a sine or a root by の is of the sine and the root, with spaces and without (2.3.2, BR-2)', () => {
  // (サイン 30 の 2 乗 was sin(30)² with spaces and sin(30²) without: asked now, SL-3 below; ルート9の2乗 √(9²), √3の2乗 is 3)
  all({ 'サイン30度の2乗足す1': '(sin(30°))^2+1', 'ルート9の2乗': '(√(9))^2', 'ルート16の半分': '(√(16))/2', 'サイン30の3倍足す1': 'sin(30)×3+1', 'ルート16の3割引': '(√(16)−30%)',
    'コサイン60の5分の3': 'cos(60)×(3/5)', 'サイン30度': 'sin(30°)', 'ルート9足す1': '√(9)+1', 'ルートかっこ2の3乗足す1かっこ閉じる': '√(2^3+1)', '16の平方根の2倍': '√(16)×2' });
  for (const [t, no] of [['サイン30の2乗', 'sin(30^2)'], ['ルート16の半分', '√(16/2)'], ['タンジェント45の3倍', 'tan(45×3)']] as const) assert.notEqual(typeof ofVoice(t, no), 'string', t);
});

test('DW3: a fraction that is typed before a unit of Japanese is one amount: 1/2メートル is 500 mm (1 ÷ (2 m) in 2.3.1), 3/4時間 45 min; and before の 1/2の3倍 is 1.5', () => {
  for (const [t, e] of [['1/2メートル', '(1/2) m'], ['3/4時間', '(3/4) h'], ['1/2ドル', '(1/2) $'], ['5/2キログラム', '(5/2) kg'], ['1/2リットル × 3', '(1/2) L × 3'], ['2 + 1/2時間', '2 + (1/2) h'], ['100km/2時間', '100 km÷(2 h)']] as const) {
    const flat = (x: string): string => x.replace(/ /g, '').replace(/USD|\$/g, '$').replace(/円/g, '¥'); assert.equal(flat(spokenExpr(t.replace(/円/g, '¥')) || t), flat(e), t);
  }
  for (const t of ['100割る2時間', '10割る4の半分']) assert.match(spokenExpr(t), /÷ ?\(/, t);
});
test('WV-5 SL-1 ルート9の2倍, サイン30度の2乗 are of the root and of the sine, as in the other languages; no の is of the 2π after an operation', () => {
  assert.equal(spokenExpr('2πの2乗'), '');
  for (const [t, e] of Object.entries({ 'サイン30度の2乗': '(sin(30°))^2', 'サイン(30)の2乗': '(sin(30))^2', 'サイン(30)^2': '(sin(30))^(2)', 'サイン(30)!': '(sin(30))!', 'ルート(9)!': '(√(9))!', 'サイン((1+2)^2)': 'sin(((1+2)^(2)))', 'sine of 30 degrees squared': '(sin(30°))^2', 'ルート16の半分': '(√(16))/2', 'ルート(16の半分)': '√(16/2)', 'ルート9の2倍': '√(9)×2', 'square root of 16 squared': '√(16^2)', '三分の二の3乗 マイナス 2π': '(2/3)^3−2π', 'サイン30度': 'sin(30°)', 'サイン3²': 'sin(3^2)', 'サイン2^3': 'sin(2^(3))', 'ルート5!': '√(5!)' })) assert.equal(spokenExpr(t), e, t);
});
test('SL-3 sine of 30 squared, サイン30の2乗, ルート16の階乗: of the 30 or of the sine, both are said', () => {
  for (const [t, ...q] of [['sine of 30 squared', 'sine of 30 squared', 'sin(30)^2', 'sin(30^2)'], ['10足すサイン30の3乗', 'サイン30の3乗', 'sin(30)^3', 'sin(30^3)'], ['square root of 16 factorial', 'square root of 16 factorial', '√(16)!', '√(16!)'], ['ルート16の階乗', 'ルート16の階乗', '√(16)!', '√(16!)'],
    ['sine of  30 to the power of 2 plus 1', 'sine of 30 to the power of 2', 'sin(30)^2', 'sin(30^2)'], ['natural log of x cubed', 'natural log of x cubed', 'ln(x)^3', 'ln(x^3)']]) assert.deepEqual(spokenExpr(t!).split('ʼʼ'), [...q, ''], t);
});
test('AN-1 an answer before, #1 or ans, is one value beside the words; two values side by side, and more of a name, are none', () => {
  all({ 'half of #1': '(1/2)×#1', 'square root of ans': '√(ans)', '#12 squared': '#12^2', 'ans divided by 4': 'ans÷4', '2 to the power of ans': '2^(ans)', '4 to the power of #1': '4^(#1)', '#1の2割': '#1×20%', 'ansの3割引': '(ans−30%)', 'ansの2乗': 'ans^2' });
  for (const t of ['2 ans squared', 'ans 3 squared', '#1#2 squared', 'answer squared', 'ans2 squared', '#1.5 squared', 'xans squared']) assert.equal(spokenExpr(t), '', t);
});

// (CL-2, EV-5: of the whole of it, as "sine of 5²" and as in 2.3.0; the gate reads it so too, and stops the other way round)
test('EV-5 sine of (1+3)² is of the whole of it, サイン(1+3)² of the sine', () => {
  for (const [t, e, no] of [['the sine of (1+3)²', 'sin((1+3)^2)', '(sin(1+3))^2'], ['cosine of (1+3)!', 'cos((1+3)!)', '(cos(1+3))!'], ['tangent of (1+3)³ + 1', 'tan((1+3)^3)+1', '(tan(1+3))^3+1'], ['natural log of (1+3)^2', 'ln((1+3)^(2))', '(ln(1+3))^(2)'],
    ['the square root of (1+3)²', '√((1+3)^2)', '√((1+3)^3)'], ['2 times the sine of (1+3)²', '2×sin((1+3)^2)', '2×(sin(1+3))^2'], ['サイン(1+3)²', '(sin(1+3))^2', 'sin((1+3)^2)'], ['サイン(30)²', '(sin(30))^2', 'sin((30)^2)']] as const) {
    assert.equal(spokenExpr(t), e, t); assert.equal(ofVoice(t, e), e, t); assert.equal(typeof ofVoice(t, no), 'object', t + ' ' + no);
  }
});

// ---- (2.3.1, MUTANTS-65: what the tests did not see of the new readers)
const withOwn = (names: readonly string[], t: string): string => { useDefined(() => names, () => false, () => null); try { return spokenExpr(t); } finally { useDefined(null); } };
test('MU-1 fifteen hundred and what comes after it; twenty-one hundred', () => {
  for (const [t, e] of [['fifteen hundred', '1500'], ['twenty-one hundred', '2100'], ['twenty one hundred and five', '2105'], ['ninety-nine hundred ninety-nine', '9999'], ['fifteen hundred and two hundred', ''], ['twenty-ten hundred', '']] as const) assert.equal(enNumber(t), e, t);
});
test('MU-2 a day, an hour, a year: for each of them, only after an amount and before a unit that is another one', () => {
  for (const [t, e] of Object.entries({ '3 times a day': '3/day', '5 a day': '5/day', '(2+3) an hour': '(2+3)/hour', '(5) an hour': '(5)/hour', '(2+3) kg a day': '(2+3) kg/day', '$12 an hour': '$12/hour', 'EUR 12.5 a liter': 'EUR 12.5/liter', '$5 a meter': '$5/meter',
    '$2.5 million a year': '$2500000/year', '$3 billion a year': '$3000000000/year', '$2 thousand a day': '$2000/day', '$2.123 thousand a year': '$2123/year', '$2.123456789 million a day': '$2123456.789/day' })) assert.equal(spokenExpr(t), e, t);
  // (half of an hour, a unit of the unit itself, a sign between two values, no unit, two moneys)
  for (const t of ['1/2 an hour', '½ an hour', '(1/2) an hour', '5 day a day', '5 kg a rem', '5 kg a mod', '5 kg a xyzzy', '5 dollars a euro', '5 a meter', '5 km a miles', '5 feet a miles']) assert.ok(!spokenExpr(t).includes('/'), t + ' ' + spokenExpr(t));
});
test('MU-3 a name of the user in "half an hour", "3 times a day", "5 kg a day" is that name', () => {
  for (const [own, t] of [['a', 'half an hour'], ['a', 'half a mile'], ['a', 'an hour and a half'], ['a', '3 times a day'], ['times', '3 times a day'], ['day', '3 times a day'], ['day', '5 kg a day'], ['day', '(2+3) a day'], ['day', '$5 a day'], ['hour', 'half an hour']] as const) assert.ok(!/\/|0\.5/.test(withOwn([own], t)), own + ': ' + t + ' ' + withOwn([own], t));
  assert.equal(withOwn(['b'], '5 kg a day'), '5 kg/day'); assert.equal(spokenExpr('half an hour'), '0.5 hour');
});
test('MU-4 texts of 300 characters and more are not looked at for "a hundred" and "what is"; the question goes only from a conversion', () => {
  const to = (t: string, n: number): string => t + ' '.repeat(n - t.length);
  for (const [t, e] of [['a hundred plus 5', '100+5'], ['what is 5 km in miles', '5 km in miles']] as const) { assert.equal(spokenExpr(to(t, 299)).trim(), e, t); for (const n of [300, 301]) assert.equal(spokenExpr(to(t, n)), '', t + n); }
  for (const t of ['what is 5 km → miles', 'what is 2 in 5']) assert.equal(spokenExpr(t), '', t);
});
test('MU-5 a scale after a number with a point is of the places, and only then; a value over a value beside words of one', () => {
  for (const [t, e] of Object.entries({ 'two point five million': '2500000', 'two point one two three four five six seven eight million': '2123456.78', 'one plus pi/2': '1+π÷2', 'one plus two times x/2': '1+2×x÷2' })) assert.equal(spokenExpr(t), e, t);
  for (const t of ['2.5 million', 'two plus 2.5 million', 'two squared plus pi/2', 'two squared + x/2', 'two percent plus one plus x/2']) assert.equal(spokenExpr(t), '', t);
});
test('MU-7 EV-6 a scale after any number of digits after the point (nine and more were stopped)', () => {
  for (const [t, e] of [['two point one two three four five six seven eight million', '2123456.78'], ['two point one two three four five six seven eight nine million', '2123456.789'], ['one plus two point one two three four five six seven eight nine million', '1+2123456.789'],
    ['three point one four one five nine two six five three five billion', '3141592653.5'], ['three point one four one five nine two six five three thousand', '3141.592653']] as const) { assert.equal(spokenExpr(t), e, t); assert.equal(ofVoice(t, e), e, t); }
  for (const t of ['two point five plus one plus two plus three plus four plus 3.5 million', 'two plus 2.5 million']) assert.equal(spokenExpr(t), '', t);
});
