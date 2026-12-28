import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { enNumber, jaNumber, spokenExpr } from '../src/spoken.ts';
import { ofTeX, ofVoice } from '../src/evidence.ts';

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

test('WV-5 サイン30度の2乗 is no sine of (30°)²; no の is of the 2π after an operation', () => {
  for (const t of ['サイン30度の2乗', 'sine of 30 degrees squared', '2πの2乗']) assert.equal(spokenExpr(t), '', t);
  for (const [t, e] of Object.entries({ 'サイン30の2乗': 'sin(30^2)', '三分の二の3乗 マイナス 2π': '(2/3)^3−2π', 'サイン30度': 'sin(30°)' })) assert.equal(spokenExpr(t), e, t);
});
test('AN-1 an answer before, #1 or ans, is one value beside the words; two values side by side, and more of a name, are none', () => {
  all({ 'half of #1': '(1/2)×#1', 'square root of ans': '√(ans)', '#12 squared': '#12^2', 'ans divided by 4': 'ans÷4', '2 to the power of ans': '2^(ans)', '4 to the power of #1': '4^(#1)', '#1の2割': '#1×20%', 'ansの3割引': '(ans−30%)', 'ansの2乗': 'ans^2' });
  for (const t of ['2 ans squared', 'ans 3 squared', '#1#2 squared', 'answer squared', 'ans2 squared', '#1.5 squared', 'xans squared']) assert.equal(spokenExpr(t), '', t);
});
