// QCalc core: the gate behind spoken.ts (D-189; it stood in evidence.ts until 2.3.2): what a voice said, read here in another way as one line, has to have the same marks and the same
// shape as the expression that was made of it.
import { apart, stopAt } from './evidence.ts';
import type { Passed, Stop } from './gate.ts';
import { fractionAt } from './lex.ts';
import { meaningOf } from './meaning.ts';

/** The words of a list: "word=what it is|…". */
export const table = (s: string): ReadonlyMap<string, string> => Object.freeze(new Map(s.split('|').map((p) => p.split('=') as [string, string])));
/** The units as they are said in Japanese (spoken.ts reads them). */
export const JA_UNITS = table('キロメートル=km|センチメートル=cm|センチ=cm|ミリメートル=mm|ミリグラム=mg|ミリリットル=mL|ミリ=mm|メートル=m|キログラム=kg|グラム=g|リットル=L|時間=h|分=min|秒=s|ドル=$|ユーロ=€');

// ---- what a voice said (spoken.ts) as one line: the numbers are added up word by word here, not read by its patterns
const VALUE_OF: ReadonlyMap<string, number> = new Map('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')
  .map((w, i) => [w, i < 20 ? i : 10 * i - 180]));
const TIMES_OF: Readonly<Record<string, number>> = { hundred: 2, thousand: 3, million: 6, billion: 9, trillion: 12, 十: 1, 百: 2, 千: 3, 万: 4, 億: 8, 兆: 12 }; // (powers of ten)
/** The value of number words, 2 hundred and five, 1.5万, 三千五百, in digits. */
function valueOf(l: readonly string[]): string {
  const ONE = 10n ** 15n; // (counted in 10⁻¹⁵, so that 1.5万 is whole)
  const num = (t: string): bigint => { const [a, b = ''] = t.split('.'); return BigInt(a || '0') * ONE + BigInt(b.padEnd(15, '0').slice(0, 15)); };
  let total = 0n, below = 0n, digits = '';
  for (const w of l) {
    const k = TIMES_OF[w], d = '〇一二三四五六七八九'.indexOf(w), v = VALUE_OF.get(w);
    if (k === undefined && v === undefined) { digits += d >= 0 ? d : w === '点' ? '.' : w; continue; }
    if (k !== undefined && k < 4 && !/[a-z]/.test(w)) below += (digits ? num(digits) : ONE) * 10n ** BigInt(k); else {
      if (digits) below += num(digits);
      if (v !== undefined) below += BigInt(v) * ONE; else { below = (below || ONE) * 10n ** BigInt(k); if (k > 2) { total += below; below = 0n; } }
    }
    digits = '';
  }
  total += below + (digits ? num(digits) : 0n);
  // (七百四点九〇 is 704.90, as it is said)
  const rest = total % ONE, said = digits.includes('.') ? digits.length - digits.indexOf('.') - 1 : 0;
  return total / ONE + (rest || said ? '.' + String(rest).padStart(15, '0').replace(/0+$/, '').padEnd(said, '0') : '');
}
const NUMBERS = '(?:(?:' + [...VALUE_OF.keys(), 'hundred', '[mbtr]+illion', 'thousand'].join('|') + ')(?![a-z])|[\\d〇一二三四五六七八九十百千万億兆.点]+)';
const NUMBER = new RegExp(NUMBERS + '(?:(?: |-(?=[a-z]))*(?:(?<=(?:hundred|thousand|illion)[ -]*)and (?!\\d))?' + NUMBERS + ')*', 'g');
// (each word and what it is in a line; a longer one before one that it begins with)
const SPOKEN: readonly (readonly [string, string])[] = [['multiplied by|times|multiply|かけて|かける|掛けて|掛ける', '×'], ['divided by|divide|over|割って|割る|わって|わる', '/'], ['plus|add|足して|足す|たして|たす|プラス', '+'], ['minus|negative|subtract|引いて|引く|ひいて|ひく|マイナス', '-'],
  ['squared', '^2 '], ['cubed', '^3 '], ['(?:raised )?to the power(?: of)?|raised to|to the(?= *(?:[-\\d]|[qwjkv](?![a-z])))', '^'], ['factorial|階乗', '!'], ['(?:the )?cube root(?: of)?', '∛'], ['(?:the )?square root(?: of)?|ルート', '√'], ['(?:the )?(?:sine of|sin)|(?<!コ)サイン', ' sin '], ['(?:the )?(?:cosine of|cos)|コサイン', ' cos '],
  ['(?:the )?(?:tangent of|tan)|タンジェント', ' tan '], ['(?:the )?natural log of', ' ln '], ['per ?cent|パーセント', '%'], ['degrees?|度', '°'], ['pi|円周率|パイ', 'π'], ['かっこ閉じる?|かっことじる|括弧閉じる?', ')'], ['かっこ|括弧', '('], ['what is|what.s|whats|how much is|convert|calculate|equals?|is|いくつ|イコール|は|[?=]', ' ']];
const CALLS = SPOKEN.flatMap(([, to]) => (/^ [a-z]+ $/.test(to) ? [to.trim()] : [])).join('|'); // (sin, cos …)
const WORDS_OF: readonly (readonly [RegExp, string])[] = SPOKEN.map(([w, to]) => [new RegExp('(?<![a-z](?=[a-z]))(?:' + w + ')(?!(?<=[a-z])[a-z])', 'g'), to]);
const TENTHS = /([\d〇一二三四五六七八九十])割(?:([\d〇一二三四五六七八九])分)?(?![るっり])/g, ORDER = 'second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth';
const ONE = '((?:\\([^()]*\\)|[¥$€£₩]?[\\d.]+(?: ?[a-zµμ°]{1,3}(?![a-z]))?[¥$€£₩%°]*|π|[a-z](?![a-z])))';
const charOf = String.fromCharCode; // (a sign kept for a part: \uE0FF and on, and \uE200 and on)
/** What was said, as it would be typed. */
export function lineOfVoice(said: string): string {
  // (3/4 typed without spaces is one value, half of 3/4, 3/4 squared; not in 1/2/3, 3/4², 1 3/4, nor 10/2万. DW-3)
  let s = said.toLowerCase().replace(/(?<![\w.,÷/^]|\d )\d[\d.]*\/\d/g, '\uE0F1$&').split('\uE0F1').map((x) => { const f = fractionAt(x); return f && '(' + f + ')' + x.slice(f.length) || x; }).join('').replace(/[\u00a0\s]+/g, ' ').replace(/(\d) ?x ?(?=\d)/g, '$1×').replace(/²/g, '^2').replace(/³/g, '^3').replace(/(\d ?(?![xyz]\^)[a-zµμ]{1,3})\^(?=-?\d)/g, '$1\uE0F0').trim();
  const each = (r: string, by: (...a: string[]) => string): void => { s = s.replace(new RegExp(r, 'g'), (_, ...a: string[]) => by(...a)); };
  const signs = (from: number): void => { for (const [r, to] of WORDS_OF.slice(from)) s = s.replace(r, to); };
  // (sine of (1+3)²: the sign that is typed on to the bracket is of the bracket, as in sine of 30²; サイン(30)² is of the sine. EV-5)
  s = s.replace(/(?<=(?:ine|gent|log|root) of )\([^()]*\)(?:\^\d+|!)(?!\d| ?(?:[scfr]|to))/g, '($&)'); // (not before squared, cubed, factorial, raised to: which of the two is not said)
  // (3 分の 5: the spaces of a Japanese line say nothing; a hundred, a dozen: the article of a number, VO-1)
  s = s.replace(/(?!(?<=\d分) +の)(?:(?<=[ぁ-んァ-ヶー一-龠〇]) +| +(?=[ぁ-んァ-ヶー一-龠〇]))/g, ''); // (90分 の3分の1: a third of 90 minutes)
  each('(?<![a-z\\d])an? dozen(?![a-z])', () => '12'); s = s.replace(/(?<![a-z])half an? ([a-z]{3,})(?![a-z(])/g, (all, u: string) => (meaningOf(u).is === 'unit' ? '0.5 ' + u : all)).replace(/ times (?:an?|each|every) (second|minute|hour|day|week|month|year)(?![a-z])/g, '/$1').replace(/(?<![a-z\d])(an?|each|every) ([a-z]{3,})(?![a-z(])/g, (all, w: string, u: string, i: number, t: string) => {
    if (meaningOf(u).is !== 'unit') return all;
    const b = /(?:(?<![a-z])([a-z]+)|\d ?[\p{Sc}%]) $|\p{Sc} ?[\d.,]+(?: thousand| [mb]illion)? $|[\d.\p{No})] $/u.exec(t.slice(0, i)); // (12 dollars an hour, $12 an hour: for each of them, VO-5)
    return b && (!b[1] || b[1] === 'percent' || /^(?:unit|two)$/.test(meaningOf(b[1]).is)) ? '/' + u : w[0] === 'a' ? '1 ' + u : all;
  }); each('(?<![a-z\\d])an? (?=(?:hundred|thousand|[mbtr]+illion)(?![a-z]))', () => 'one ');
  JA_UNITS.forEach((u, w) => { if (/[ァ-ヶ]/.test(w)) s = s.split(w).join(' ' + u.toLowerCase() + ' '); });
  // (3割5分: 35 %; the third power, 3rd; three point one four)
  s = s.replace(TENTHS, (_, a: string, b?: string) => String(BigInt(valueOf([a])) * 10n + BigInt(b ? valueOf([b]) : '0')) + '%');
  each('to the (?:(\\d+)(?:st|nd|rd|th)|(' + ORDER + ')(?![a-z]))(?: power)?', (n, o) => 'to the power of ' + (n || ORDER.split('|').indexOf(o) + 2)); // (3^2 to the 4th is of the 3^2, as to the power of 4)
  each('(?<![a-z])(and )?(?:a|one) (half|third|quarter)(?![a-z])', (and, w) => (and ? '&' : '') + '(1/' + (w === 'half' ? '2' : w === 'third' ? '3' : '4') + ')');
  each('(?<![a-z])half(?![a-z])', () => '(1/2)');
  each('point((?: (?:\\d+|' + [...VALUE_OF.keys()].slice(0, 10).join('|') + ')(?![a-z]))+)', (d) => 'point ' + d.replace(/[a-z]+/g, (w) => String(VALUE_OF.get(w))).replace(/\D/g, '').replace(/\d/g, (c) => charOf(0xE200 + Number(c)))); // num-ok: index (the digits after a point are no number of their own: "point zero eight" was 8, and 50.08 was stopped, VO-2)
  s = s.replace(NUMBER, (t) => valueOf(t.match(/[a-z]+|[\d.]+|[^\sa-z\d.]/g)!.filter((x) => x !== 'and' && x !== '-')) + (/ $/.test(t) ? ' ' : ''));
  each('([\\d.]+) ?&\\((1/\\d)\\)', (n, h) => '(' + n + '+' + h + ')');
  each('([\\d.]+) ([a-z]{3,}) ?&\\((1/\\d)\\)', (n, u, h) => '(' + n + '+' + h + ') ' + u); // (an hour and a half)
  each('(\\d+) point ([\uE200-\uE209]+|\\d+) ?', (a, b) => a + '.' + b.replace(/[\uE200-\uE209]/g, (c) => String(c.charCodeAt(0) - 0xE200)) + ' '); // (3 point 14, 12 point 25, 3 point fourteen: digits typed after it, MG-1)
  // (2.5 1000000 of two point five million)
  each('(\\d+)\\.(\\d+) (1(?:000)+)(?!\\d)', (a, b, z) => { const n = z.length - 1; return String(BigInt(a + b.slice(0, n).padEnd(n, '0'))) + (b.length > n ? '.' + b.slice(n) : ''); });
  each('(\\d+) (' + ORDER.slice(7) + '|quarter)s?(?![a-z])', (n, o) => '(' + n + '/' + (o === 'quarter' ? '4' : String(ORDER.split('|').indexOf(o) + 2)) + ')');
  each('(?:divided by|over|割って|割る|わって|わる) ?\\(?(\\d+/\\d+)\\)?(?![\\d./)]| of)( ?[a-zµμ]{1,3}(?![a-z]))?', (q, u) => (u ? '/((' + q + ')' + u + ')' : '/(' + q + ')')); // (WR-7)
  each('(?:(?:raised )?to the power(?: of)?|raised to|to the) +(-|minus |negative )?\\(?(\\d+/\\d+)\\)?(?![\\d./)])', (m, q) => '^(' + (m ? '-' : '') + q + ')'); // (8 to the power of 1/3 is 2, WR-7)
  signs(-1);
  s = s.trim();
  // (a sentence that begins with a verb: add 5 and 6; subtract 3 from 10)
  const v = /^(add|(?:the )?(?:sum of|difference (?:of|between)|product of)|subtract|multiply|divide) (.*)$/.exec(s);
  if (v) {
    const sign = /add|sum/.test(v[1]) ? '+' : /diff|sub/.test(v[1]) ? '-' : /div/.test(v[1]) ? '/' : '×', l = v[2].split(/ (?:and|to|by|from|into) (?!the )/), by = / (from|into) /.test(v[2]);
    return '(' + (by ? l.reverse() : l).map(lineOfVoice).join(')' + sign + '(') + ')';
  }
  // (3 cubed squared, 2^3 squared: of all before it; 4 divided by half of 4: by the 2. What was read is kept as one sign until all are; what is in brackets first)
  const kept: string[] = [], KEPT = '((?:√ *| (?:sin|cos|tan) +)*(?:[\uE100-\uE1FF]|(?:' + ONE.slice(1, -1).replace('[^()]*', '(?:(?!の| (?:squared|cubed|of|raised|to)(?![a-z]))[^()])*').replace('|[a-z]', '|(?<![a-z])[a-z]') + ')(?:\\^(?:[−-]?[\\d.]+|\\([^()]*\\)))?!?))'; // (10^-3の平方根)
  const on = (r: string, by: (...a: string[]) => string, first = true, then = ''): void => {
    for (let was = ''; was !== s && kept.length < 200;) { was = s; s = s.replace(new RegExp((first ? KEPT + r : r + KEPT) + then), (_, ...a: string[]) => { kept.push(by(...a)); return charOf(0xE0FF + kept.length); }); }
  };
  s = s.replace(/(?<![a-z])pi(?![a-z])/g, 'π').replace(/ ?degrees?(?![a-z])/g, '°').replace(/ ?per ?cent(?![a-z])/g, '%');
  each('((?<![\\w.])(?:[\\d.]+|[a-z]|\\([^()]*\\))\\^(?:[−-]?[\\d.]+|\\([^()]*\\))) factorial(?![\\w.(])', (a) => '((' + a + ')!)'); // (3^2 factorial is of the 3^2, not 3^(2!): DW-9)
  for (let n = 0; n < 5; n++) { // ((half of 7) cubed: the powers, then of, and again for what was in brackets)
  on(' ?(?:(squared|cubed)|(?:raised )?to(?: the(?: power(?: of)?)?)? (\\d+|[qwjkv]))(?![\\w.]| ?[%°])', (a, w, n) => '((' + a + ')^' + (n || (w === 'squared' ? '2' : '3')) + ')'); // (5 km squared is of the 5 km, as in 2.3.0 and 2.3.1)
  // (the last of first, 20% of half of 200 is of the 100, and not before the power of what it is of: half of (half of 5) cubed)
  on('([\\d.]+%|\\(\\d/\\d\\)) of (?!the )', (p, a) => '(' + p + '×' + a + ')', false, '(?![\\w.%]| ?(?:of|squared|cubed|raised|to)(?![a-z]))');
  on('(?:the )?(cube|square) root of ', (w, a) => (w === 'cube' ? '∛(' : '√(') + a + ')', false, '(?=\\))');
  }
  signs(0);
  s = s.replace(/ +/g, ' ').replace(/(?<!分) (?=[の%°!])/g, '');
  each(ONE + '分の([\\d.]+|[a-z])', (a, b) => '(' + b + '/' + a + ')');
  s = s.replace(/時間/g, ' h ').replace(/(\d ?)分/g, '$1 min ').replace(/秒/g, ' s ').replace(/ドル/g, '$').replace(/ユーロ/g, '€').replace(/ +(?=の)/g, '');
  // (サイン30の2乗, ルート16の半分: of the sine and the root, BR-2)
  each('(√|∛| ?(?<![a-z])(?:' + CALLS + ') ?)' + ONE + '(?=の)', (f, x) => { kept.push('(' + f + '(' + x + '))'); return charOf(0xE0FF + kept.length); });
  // (5の2乗, 9の平方根, 10の半分, 10の3倍, 1000円の3割引, 200の10%, 100の5分の3; 15% off 80, 20% of 50, half of 10)
  // (and on: 3の2乗の3乗 is of the 3の2乗)
  on('の(?:' + ONE + ' ?乗|(!|平方根|半分)|' + ONE + ' ?倍|([\\d.]+%) ?(引き?|off|オフ|増し?)?|(\\([^()]*\\)))', (a, p, w, k, pc, off, f) => (p ? '((' + a + ')^' + p + ')' : w ? (w === '!' ? '((' + a + ')!)' : w === '半分' ? '(' + a + '/2)' : '√(' + a + ')') : '(' + a + (off ? (/増/.test(off) ? '+' : '-') : '×') + (k || pc || f) + ')'));
  s = s.replace(/(?<![\d.])([\d.]+(?:\p{Sc}| ?(?![xyz])[a-zµμ]{1,3}(?![a-z])))[² ]*(?=[\^!])/gu, '($1)'); // (5 km to the power of 3 is of the 5 km, 5 km^3 of the km)
  each('([\\d.]+%) off (-?' + ONE.slice(1), (p, a) => '(' + a + '-' + p + ')');
  for (let n = kept.length; n > 0; n--) s = s.split(charOf(0xE0FF + n)).join(kept[n - 1]);
  signs(0); // ((5 plus 2) cubed: the words in what was kept)
  // (sine of 30 degrees squared is of the sine: the square of an angle has none, SL-3)
  return s.replace(/( (?:sin|cos|tan) +)\(\(*([\d.]+°)\)*(\^\(?\d+\)?|!)\)/g, '($1$2)$3').replace(/([%)]) of /g, '$1×').replace(/\uE0F0/g, '^');
}
/** The gate behind spoken.ts: made, when it is what was said. */
export function ofVoice(said: string, made: string): Passed<string> | Stop {
  // (ans and #1 are one value each, not a·n·s: as one letter that no reader takes for a word or a name; AN-1)
  const refs: string[] = [], row = (t: string): string => t.toLowerCase().replace(/(?<![a-z\d_])(?:ans|#\d+)(?![a-z\d_])/g, (r) => ' qwjkv'[refs.indexOf(r) + 1 || refs.push(r)] || r);
  return stopAt('voice', made, () => apart(lineOfVoice(row(said)), row(made), false));
}
