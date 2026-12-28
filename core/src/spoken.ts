// QCalc core: what a voice says and what is written in words (2.3.0, NG-342), as it is typed: 5足す3 → 5+3, 五分の三 → (3/5), 1000円の3割引 → (1000¥−30%), 2 to the
// power of 3 → 2^(3), half of 10 → (1/2)×10, square root of 16 plus 9 → √(16)+9. All of the text is read, or nothing: a word that is not known here leaves the text as it is,
// for the tree, which says so. Words that the tree reads itself (plus, times, percent) do not make a text a spoken one. A name of the user's own is never a word of it.
import { fractionAt } from './lex.ts';
import { INFIX_NAMES } from './functions.ts';
import { eitherScale } from './spellings.ts';
import { meaningOf } from './meaning.ts';
import { own } from './symbols.ts';
import { isUnit, manyOf, parse, UNREAD } from './tree.ts';
import { JA_UNITS, table } from './voice.ts';

type Tok = { readonly k: 'num' | 'word' | 'name' | 'unit' | 'money'; readonly v: string; end?: number }; // (end: how much of the text is left after it)
const words = (m: ReadonlyMap<string, string>): string => '(?:' + Array.from(m.keys()).join('|') + ')'; // (in the tables a longer word comes before its beginning: かっこ閉じる, かっこ)

// ---- Japanese
const DIGITS = '〇一二三四五六七八九', LARGE_AT = '万億兆';
const arabic = (t: string): string => t.replace(/[〇一二三四五六七八九]/g, (c) => String(DIGITS.indexOf(c)));
const JA_NUMBER = /^(?:[\d〇一二三四五六七八九十百千万億兆]|[.点](?=[\d〇一二三四五六七八九]))+/;
// (four digits: 2000, 3千500, 五千五百, 二十; '' when it is none)
function four(s: string): string {
  if (/^\d{0,4}$/.test(s)) return s.padStart(4, '0');
  const m = /^(?:(\d?)千)?(?:(\d{3})|(?:(\d?)百)?(?:(\d{2})|(?:(\d?)十)?(\d?)))$/.exec(s), d = (x: string | undefined): string => (x === undefined ? '0' : x || '1');
  return !m ? '' : d(m[1]) + (m[2] || d(m[3]) + (m[4] || d(m[5]) + (m[6] || '0')));
}
const cut0 = (s: string): string => s.replace(/^0+(?=\d)/, '');
/** 1万2千, 三億五千万, 二十三, 1.5万, 三点一四 as digits; '' when it is no number (万千), or may be two (3千5: 3005, 3500). */
export function jaNumber(t: string): string {
  const p = /^(.*[十百千].*)[点.]([\d〇一二三四五六七八九]+)$/.exec(t); // (八百八十四点八)
  if (p) { const a = jaNumber(p[1]); return a && a + '.' + arabic(p[2]); }
  const s = arabic(t).replace('点', '.'), m = /^(?:([^兆億万.]+)兆)?(?:([^億万.]+)億)?(?:([^万.]+)万)?([^.]*)$/.exec(s), l = /^(\d+)\.(\d+)([万億兆])$/.exec(s);
  if (/^\d+(?:\.\d+)?$/.test(s)) return s;
  if (l) { const n = 4 * LARGE_AT.indexOf(l[3]) + 4; return l[2].length > n ? '' : cut0(l[1] + l[2].padEnd(n, '0')); }
  if (!m || /[十百千]\d$/.test(t.replace(/十\d$/, '')) || /[万億兆]\d{1,3}$/.test(t)) return '';
  const all = m.slice(1).map((x) => four(x || ''));
  return all.includes('') ? '' : cut0(all.join(''));
}
const JA_WORDS = table('足す=+|たす=+|足して=+|たして=+|プラス=+|引く=−|ひく=−|引いて=−|ひいて=−|マイナス=−|掛ける=×|かける=×|掛けて=×|かけて=×|割る=÷|わる=÷|割って=÷|わって=÷|' +
  '分の=over|乗=power|階乗=!|平方根=root|ルート=√(|半分=half|倍=fold|引き=off|引=off|オフ=off|増し=on|増=on|パーセント=%|度=°|の=no|円周率=π|パイ=π|サイン=sin(|コサイン=cos(|タンジェント=tan(|' +
  'かっこ閉じる=)|かっこ閉じ=)|かっことじる=)|かっこ=(|括弧閉じる=)|括弧閉じ=)|括弧=(|イコール=equals|は=equals|いくつ=equals');
const JA_WORD = new RegExp('^' + words(JA_WORDS)), JA_UNIT = new RegExp('^(?!分の)' + words(JA_UNITS) + '(?!(?<=ミリ|センチ)(?!プラ|マイナ|パー|ルー)[ァ-ヶ秒])'); // (7ミリ秒 was 7 mm × s, 7センチリットル cm × L: longer units, localwords.ts, RF-3)
const JA_TENTHS = /^(\d|[一二三四五六七八九十])割(?![るっり])(?:(\d|[一二三四五六七八九])分)?/; // (3割5分: 35%)

// ---- English
const ONES = 'one|two|three|four|five|six|seven|eight|nine', TEENS = 'ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen', TENS = 'twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety';
export const NUMBER_WORD = '(?:zero|' + [ONES, TEENS, TENS].join('|') + '|hundred|thousand|million|billion|trillion)(?![a-z])';
const EN_NUMBER = new RegExp('^(?:\\d{1,3} +(?=(?:hundred|thousand|million|billion|trillion)(?![a-z])))?' + NUMBER_WORD + '(?:[ -]+(?:(?<=(?:hundred|thousand|[mbtr]+illion)[ -]+)and +)?' + NUMBER_WORD + ')*(?:(?<=hundred) +\\d{1,2}(?![\\d.]))?', 'i');
const at = (words: string, w: string | undefined, from: number): number => (w ? words.split('|').indexOf(w) + from : 0);
const HUNDREDS = new RegExp('^(?:(?:(' + ONES + ')|(\\d))? ?(hundred)(?: and)? ?)?(?:(' + TEENS + ')|(' + TENS + ')?[ -]?(' + ONES + ')?|(\\d{1,3}))$');
const OF_HUNDREDS = new RegExp('^((?:' + TEENS.slice(4) + ')|(?:' + TENS + ')[ -](?:' + ONES + ')) hundred(?: (and )?(.+))?$');
function three(s: string): string {
  const m = HUNDREDS.exec(s);
  if (!m) return '';
  const low = m[7] || (m[4] ? '1' + at(TEENS, m[4], 0) : `${at(TENS, m[5], 2)}${at(ONES, m[6], 1)}`), h = m[3] ? m[2] || String(at(ONES, m[1], 1) || 1) : '';
  return cut0(h + low.padStart(2, '0')).padStart(3, '0');
}
/** two hundred and five, twenty-five thousand, 2 hundred 50, 3 million as digits; '' when they are no number (two three). */
export function enNumber(t: string): string {
  const s = t.toLowerCase().replace(/ +/g, ' ').trim();
  if (s === 'zero') return '0';
  const c = OF_HUNDREDS.exec(s), low = c && c[3] ? three(c[3]) : '000'; // (fifteen hundred and fifty: 1550)
  if (c) return low.startsWith('0') ? cut0(three(c[1])) + low.slice(1) : '';
  const m = /^(?:(.+? |)trillion ?)?(?:(.+? |)billion ?)?(?:(.+? |)million ?)?(?:(.+? |)thousand ?)?(?:and )?(.*)$/.exec(s)!, all = m.slice(1).map((x, i) => (x === undefined ? '000' : i < 4 ? three(x.trim() || 'one') : three(x)));
  return all.some((x) => x.length !== 3) ? '' : cut0(all.join(''));
}
const ORDINALS = 'second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth', ORDINAL = new RegExp('^(?:(\\d+)(?:st|nd|rd|th)|(' + ORDINALS + '))(?: +power)?(?![a-z])', 'i');
const PARTS = new RegExp('^(?:(' + ORDINALS.slice(7) + ')s?|quarters?)(?![a-z])', 'i'); // (3 thirds; a second is of time)
const EN_WORDS = table('plus=+|minus=−|times=×|multiplied by=×|divided by=÷|over=÷|negative=−|percent=%|per cent=%|degrees=°|degree=°|pi=π|squared=²|cubed=³|to the power of=^|to the power=^|to the=^|raised to=^|' +
  'factorial=!|off=enoff|of=of|the square root of=√(|square root of=√(|the cube root of=∛(|cube root of=∛(|the sine of=sin(|sine of=sin(|cosine of=cos(|tangent of=tan(|the natural log of=ln(|natural log of=ln(|' +
  'and a half=+½|a half=½|one half=½|half of=½of|a third=⅓|a quarter=¼|' +
  'the sum of=sum|sum of=sum|the difference of=take|difference of=take|the difference between=take|difference between=take|the product of=multiply|product of=multiply|add=add|subtract=subtract|multiply=multiply|divide=divide|square root=√(|and=and|by=by|from=from|to=to|into=into|' +
  'what is=what|what\'s=what|whats=what|calculate=what|equals=equals|equal=equals|is=equals|point=point');
// (add 5 and 6 was add(5) and 6, true, multiply 3 by 4 the units b · y, S-25: the verbs, and what stands between their two values; add(5, 6) is the function. sum of 1 to 100 is no 1 + 100: only and, SU-1)
const VERBS: Readonly<Record<string, readonly [string, string]>> = { add: ['+', 'and to'], sum: ['+', 'and'], take: ['−', 'and'], subtract: ['−', 'from'], multiply: ['×', 'by and'], divide: ['÷', 'by into'] };
const EN_WORD = new RegExp('^' + words(EN_WORDS) + '(?![\\p{L}\\d(])', 'iu'), POINT_DIGIT = new RegExp('^(zero|' + ONES + ')(?![a-z])', 'i');
const TREES = /^(?:plus|minus|times|percent|of|degrees?|pi)$/i; // (the tree reads them itself, or they are of it: 10% of 50)

// a hundred, a thousand and five, a dozen: the article of a number, no a of its own (a thousand times 3 was 3 ka, a hundred plus 615 100 a + 615, VO-1, 2.3.2)
const ARTICLE = /(?<=(?:^|[-+−×÷*/^(=,]|(?<![a-z])(?:plus|minus|times|by|of|and|is|over|half|add|subtract|multiply|divide|from|calculate|what'?s|equals)\s)\s*)an?\s+(?=(hundred|thousand|million|billion|trillion|dozen)(?![a-z]))/i;
function noArticle(t: string): string {
  for (let m; !own('a') && (m = ARTICLE.exec(t));) {
    const rest = t.slice(m.index + m[0].length), n = m[1].toLowerCase() === 'dozen' ? 'dozen' : EN_NUMBER.exec('one ' + rest)![0].slice(4), v = n === 'dozen' ? '12' : enNumber('one ' + n);
    if (!v) break;
    t = t.slice(0, m.index) + v + rest.slice(n.length);
  }
  // (half an hour, two and a half hours, an hour and a half)
  if (/half/i.test(t) && !own('a')) {
    const num = (n: string): string => (/^an?$/i.test(n) ? '1' : /^\d/.test(n) ? n : enNumber(n)), sized = (u: string): boolean => meaningOf(u).is === 'unit' && !own(u);
    t = t.replace(/(?<![a-z])half an? ([a-z]{3,})(?![a-z\d(])/gi, (all, u: string) => (sized(u) ? '0.5 ' + u : all))
      .replace(HALVES, (all, n: string, u: string | undefined, v: string | undefined) => { const k = num(n), w = (u || v)!; return k && sized(w) ? '(' + k + '+1/2) ' + w : all; });
  }
  // (a mile in km, an hour in seconds, five miles in km, two hundred dollars to euros: the number of a unit, VO-4)
  if (own('a')) return t;
  // (3 times a day is how often, 3/day; it was 3 × 1 day)
  t = t.replace(OFTEN, (all, n: string, w: string) => { const v = /^\d/.test(n) ? n : enNumber(n); return v && !own('times') && !own(w) ? v + '/' + w : all; });
  t = t.replace(OF_UNIT, (all, a: string | undefined, n: string | undefined, u: string) => { const v = a ? (sign(u) ? '' : '1') : enNumber(n!); return v && meaningOf(u).is === 'unit' && !own(u) ? v + ' ' + u : all; });
  // (4 L a minute, EUR 12.5 a liter, ½ mile each hour, (2+3) kg a day too: 4 L × are × minute, without a word, WR-5)
  // (12 dollars an hour, $12 an hour, 60 miles an hour, 8 hours each day, 5% a year, 3 times a day: for each of them; 2 dollars a kilo was 2 $ × are × kg, VO-5)
  return t.replace(EACH, (all, n: string, k: string | undefined, gap: string, u: string, w: string, at: number) => {
    if (meaningOf(w).is !== 'unit' || sign(w) || (!!u && manyOf(u, w)) || own(w) || u === w || (MONEY.test(u) && MONEY.test(w)) || (!u && /^(?:\d+\/\d+|[½¼¾⅓⅔⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚]) +an? /.test(all)) || (!u && /^\) +an? /.test(all) && /\((?:\d+\/\d+|[¼-¾⅐-⅞])$/.test(t.slice(0, at)))) return all; // (1/2 an hour is half of one: phrases.ts)

    const fits = /^(?:[$€£¥₩₹%]|percent)$/.test(u) || (u ? !own(u) && (/^[mg]$/.test(u) || (meaningOf(u).is === 'unit' && (u.length > 1 || PERIOD.test(w)))) : /^(?:[$€£¥₩₹]|[A-Z]{3})/.test(n) || TIMES_OF.test(w)); // (5 a day: 5/day, it was 5 ares × day; 5 a meter is the are)
    return !fits ? all : (k ? n.replace(/[\d.]+/, (d) => onPlaces(d, 3 * ['thousand', 'million', 'billion'].indexOf(k.trim()) + 3)) : n) + (u === 'percent' ? '%' : gap + u) + '/' + w;
  });
}
const TIMES_OF = /^(?:second|minute|hour|day|week|month|year)$/;
// (a rem 123 is the rest of A ÷ 123, not 1 rem of radiation: it was rem(1, 123); a word that is a sign between two values takes no article)
const sign = (w: string): boolean => INFIX_NAMES.includes(w.toLowerCase());
const OFTEN = new RegExp('(?<![\\p{L}\\p{N}_.,]|\\d )(\\d+|' + NUMBER_WORD + ') times (?:an?|each|every) (second|minute|hour|day|week|month|year)(?![\\p{L}\\d_(])', 'giu');
const PERIOD = /^(?:second|minute|hour|day|week|month|year)$/; // (8 h a day; 4 h a min is "to" in Spanish)
const MONEY = /^(?:dollars?|euros?|yen|[$€£¥₩₹]|[A-Z]{3})$/;
const EACH = /((?<![\p{L}\p{N}_.,])(?:(?:[$€£¥₩₹]|[A-Z]{3}) ?)?(?:\d+(?:[./]\d+)?|\d*[½¼¾⅓⅔⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚])|\))( (?:thousand|million|billion))?( ?)([\p{L}€$£¥₩₹%]*) +(?:an?|each|every) +([a-z]{3,})(?![\p{L}\d_(])/gu;
const HALVES = new RegExp('(?<![a-z\\d.,])(an?|\\d+|' + NUMBER_WORD + '(?:[ -]+(?:and +(?!a ))?' + NUMBER_WORD + ')*) +(?:([a-z]{3,}) +and +a +half|and +a +half +([a-z]{3,}))(?![a-z\\d(])', 'gi');
const OF_UNIT = new RegExp('(?:(?<=(?:^|[-+−×÷*/(=,]|(?<![a-z])(?:plus|minus|times|by|of|and|is|over|half|add|subtract|multiply|divide|from|calculate|convert|what\'?s|equals)\\s)\\s*)(an?)|(?<![\\p{L}\\p{N}_.,]|\\d )(' + NUMBER_WORD + '(?:[ -]+(?:and +)?' + NUMBER_WORD + ')*)) +(?!point(?![a-z]))([a-z]{3,})(?![\\p{L}\\d_(])', 'giu');
const ASKED = /^\s*(?:what(?:'s| is|s)|how much is|calculate|convert)\s+/i;
const FIRST_WORD = new RegExp('(?<![a-z])(?:an?\\s|each|every|half|' + NUMBER_WORD + ')', 'i');
const SCALE = /^(thousand|million|billion|trillion)(?![a-z])/i;
/** 2.5 million: the point 6 places on. */
const onPlaces = (t: string, n: number): string => { const [a, b = ''] = t.split('.'); return cut0(a + b.slice(0, n).padEnd(n, '0')) + (b.length > n ? '.' + b.slice(n) : ''); };

// ---- the tokens of all of the text, null when a part of it is none; spoken: is there a word that only a voice writes (a number in words alone may be a name: ten × 2)
function tokens(t: string, sure: boolean): readonly Tok[] | null { // (sure: it is one, a hundred plus 20)
  const l: Tok[] = [];
  let s = t.trim().replace(/\s+/g, ' '), typed = '', gap = false, spoken = false, worded = false, said = false, hard = false, slash = false, m: RegExpExecArray | null = null;
  const put = (k: Tok['k'], v: string): void => { l.push({ k, v }); typed = ''; }; // (typed: the sign just before, when it is typed as a sign)
  const next = (r: RegExp): boolean => { m = r.exec(s); if (!m) return false; const u = s.slice(m[0].length); s = u.trimStart(); gap = u !== s; return true; };
  const after = (): string => (l.length ? l[l.length - 1].k : '');
  for (; s; l[l.length - 1]!.end = s.length) {
    // (2.5 million plus three, two point five million: it was 2.51000000, stopped by the gate, VO-3)
    if (after() === 'num' && l.length > 1 && l.slice(-9).some((x) => x.v === 'point') && next(SCALE)) put('word', 'E' + (3 * ['thousand', 'million', 'billion', 'trillion'].indexOf(m![1].toLowerCase()) + 3));
    else if (l.length && l[l.length - 1].v === '^' && next(ORDINAL)) { put('num', m![1] || String(at(ORDINALS, m![2].toLowerCase(), 2))); spoken = true; }
    else if (next(JA_TENTHS)) { put('num', cut0((m![1] === '十' ? '10' : arabic(m![1])) + (m![2] ? arabic(m![2]) : '0'))); put('word', '%'); spoken = true; }
    else if (!/^one half/i.test(s) && next(EN_NUMBER)) { const v = enNumber(m![0]); if (!v) return null; put('num', v); worded = worded || !/^\d/.test(m![0]); spoken = spoken || /\d$/.test(m![0]); }
    else if (after() === 'unit' && next(/^(?:\^([-−]?\d+)(?![\d./])|(²)|³)/)) { const u = l.pop()!; put('unit', u.v + '^' + (m![1] ? m![1].replace('−', '-') : m![2] ? '2' : '3')); } // (6 m² divided by 2 m: the power is of the m; it was (6 m)² ÷ 2 m, WR-9)
    // (3/4の半分, half of 3/4, 3/4の平方根: one value, as in the words of the other languages; 10/2万 is by the 20000. DW-3)
    else if (/^[\d.]+\/\d/.test(s) && after() !== 'num' && !/^[÷^]$/.test(typed) && fractionAt(s)) { const f = fractionAt(s); put('num', `(${f})`); s = s.slice(f.length).trimStart(); }
    else if (next(JA_NUMBER)) { const v = jaNumber(m![0]); if (!v) return null; put('num', v); }
    else if (after() === 'num' && next(PARTS)) { put('word', 'part'); put('num', m![1] ? String(at(ORDINALS, m![1].toLowerCase(), 2)) : '4'); spoken = true; }
    else if (next(EN_WORD)) {
      if (m![0].split(/ +/).some(own)) return null;
      const v = EN_WORDS.get(m![0].toLowerCase())!;
      put('word', v); said = true; hard = hard || !/^[+−×π]$/.test(v); spoken = spoken || !TREES.test(m![0]);
      if (v === 'point') while (next(POINT_DIGIT)) put('num', String(at('zero|' + ONES, m![1].toLowerCase(), 0)));
    }
    else if (after() === 'num' && /^[A-Za-zµμΩ]{1,3}(?![A-Za-z\d])/.test(s) && !/^x/i.test(s) && isUnit(/^[A-Za-zµμΩ]+/.exec(s)![0])) { next(/^[A-Za-zµμΩ]+/); put('unit', m![0]); }
    else if (next(JA_UNIT)) { put('unit', JA_UNITS.get(m![0])!); spoken = true; }
    else if (next(JA_WORD)) { const v = JA_WORDS.get(m![0])!; put('word', v); spoken = true; hard = hard || !/^[+−×π]$/.test(v); }
    else if (/^x[\da-f]/i.test(s) && after() === 'num' && l[l.length - 1]!.v === '0') return null; // (0x1F足す1: a number of base 16, it was 0 × 1 F + 1; DW-3)
    else if (/^x\s*\d/i.test(s) && after() === 'num' && next(/^x/i)) put('word', '×');
    // (half of #1, ans squared, #1の2割: an answer before is one value, as in the words of the other languages; AN-1)
    else if (after() !== 'num' && next(/^(?:#\d+|ans)(?![A-Za-z\d_.])/)) put('name', m![0]);
    else if (next(/^[xyzπ](?![\p{L}\d_])/iu)) put('name', m![0]);
    else if (next(/^[$¥€£₩₹]/)) put('money', m![0]);
    else if (/^[\^²³]/.test(s) && after() === 'unit') return null; // (7掛けて5 m^2: 5 m² in signs)
    else if (!gap && /^\/(?!\d+[百千万億兆])\S/.test(s) && !(slash = true)) return null; // (1/2/4の階乗, tan 2^3/4: more is typed on to it than one 3/4: no value beside a word of one)
    else if (next(/^[-+−×÷*/^()%°!²³=?]/)) { const c = m![0]; put('word', ({ '-': '−', '*': '×', '/': '÷', '=': 'equals', '?': 'equals' } as Record<string, string>)[c] || c); typed = c === '/' ? '÷' : c; }
    else return null;
  }
  return (sure || spoken || (worded && said)) && !(slash && (hard || l.some((x, i) => x.k === 'unit' && i > 2 && l[i - 2].v === '÷' && l[i - 3].k !== 'unit'))) ? l : null; // (2^3/4メートル is no 2^3 by 4 m; but 6時間/2 is 3 h, 100km/2時間 a speed)
}

/** The expression that t says in words, as it is typed; '' when it is not one (then t stays as it is), or a name of the note (names) is in it: half × 2, 半分 × 2; o = 5 is no part of "2 to the 3". */
export function spokenExpr(typed: string, names: readonly string[] = []): string {
  const t0 = typed.length >= 300 ? typed : typed.replace(/(?<!\d)[ \u00a0]+|[ \u00a0]+(?!\d)/g, ' '); // (a  mol with two spaces, or that of a web page, is 1 mol as with one; it was 1 are × mol)
  let t = t0, held = ''; // (held: in the value of a √, 'root', or of a function)
  if (/illion/i.test(t) && t.split(/[^a-z]+/i).some((w) => eitherScale(w))) return ''; // (two billion plus one on a German page: asked by the tree, like 2 billion)
  if (names.some((n) => (/^[a-z]/i.test(n) ? t.split(/[^\p{L}\d_]+/u).includes(n) : t.includes(n)))) return '';
  if (t.length < 300 && FIRST_WORD.test(t)) t = noArticle(t);
  // (what is 5 miles in km?)
  if (t.length < 300 && ASKED.test(t)) { const q = t.replace(ASKED, '').replace(/\s*\?\s*$/, ''), n = parse(q); if (/\s(?:in|to|into)\s/i.test(q) && n.k === 'to') t = q; }
  // (100 dollars to euros: the rest is the tree's; a hundred dollars times 3 was (a × hundred × dollars) × 3 as the gate saw no sign)
  const rest = t === t0 ? '' : t.replace(/(?<![\p{L}\p{N}_])(?:plus|minus|times|multiplied by|divided by|over)(?![\p{L}\p{N}_(])/giu, (w) => (own(w) ? w : EN_WORDS.get(w.toLowerCase())!)).replace(/(\d ?)percent(?= *(?:$|[-+−×÷*/)=]|of ))/g, (all, d: string) => (own('percent') ? all : d + '%'));
  const left = rest && parse(rest).k === 'refused' ? '' : rest; // (a sentence that is no expression, "a word that is not known", is left as it is)
  const l: readonly Tok[] = (t.length < 300 && /[ぁ-んァ-ヶ一-龠]|[a-z]{2}/i.test(t) && tokens(t, left !== '')) || []; let p = 0;
  if (!l.length) return left;
  const UP: Record<string, string> = { '²': '^2', '³': '^3', '!': '!' }, NO = {}, fail = (): never => { throw NO; };
  const is = (...v: readonly string[]): boolean => p < l.length && l[p].k !== 'num' && v.includes(l[p].v);
  const take = (...v: readonly string[]): string => (is(...v) ? l[p++].v : '');
  const kind = (k: Tok['k']): string => (p < l.length && l[p].k === k ? l[p++].v : '');
  const num = (): string => kind('num') || fail();
  const inner = (e: string): string => (/^\([^()]*\)$/.test(e) ? e.slice(1, -1) : e), one = (e: string): string => (/^(?:[\d.]+|[a-zπ]|ans|#\d+|\([^()]*\))$/i.test(e) ? e : `(${e})`);
  function sum(): string {
    let out = factor();
    for (let o; (o = take('+', '−', '×', '÷') || infix());) { const f = factor(); out += o + (o === '÷' && (/[×/]|\d |^ /.test(f.replace(/\([^()]*\)/g, '')) || /^\([^()]*\) \p{L}/u.test(f)) ? `(${f})` : f); } // (10割る200の10%: by 200×10%; 10割る4の半分 by 2: it was 10 ÷ 4 ÷ 2; 100割る2時間 and 100 divided by 2 hours by the 2 h: 100÷2 h is 50 h, W-5)
    return out;
  }
  // (5 add 6, 10 divide 2)
  function infix(): string { const v = take('add', 'subtract', 'multiply', 'divide'); return v && VERBS[v][0]; }
  // (add 5 and 6; subtract 3 from 10 and divide 3 into 12 have them the other way round)
  function verb(): string {
    const v = take(...Object.keys(VERBS));
    if (!v) return sum();
    let more = '';
    const a = sum(), w = take(...VERBS[v][1].split(' ')) || fail(), b = verb(), one = (e: string): string => (/^[\d.]+$/.test(e) ? e : `(${e})`);
    for (; w === 'and' && /^[+×]$/.test(VERBS[v][0]) && take(w); ) more += VERBS[v][0] + one(sum()); // (add 5 and 6 and 7)
    return w === 'from' || w === 'into' ? one(b) + VERBS[v][0] + one(a) : one(a) + VERBS[v][0] + one(b) + more;
  }
  function factor(): string {
    if (take('−')) return '−' + factor();
    if (p < l.length && /.\($/.test(l[p].v)) return lead();
    if (take('½of')) return '(1/2)×' + factor();
    const part = ({ '½': '(1/2)', '⅓': '(1/3)', '¼': '(1/4)' } as Record<string, string>)[take('½', '⅓', '¼')];
    if (part) return after(part);
    if (take('(')) { const h = held, call = h && /\S\($/.test(src(p - 2, p)); held = ''; const e = sum(); held = h; if (!take(')') && p < l.length) fail(); return after(`(${e})`, call); } // (sine of (1+3)² is of the whole of it, CL-2)
    const letter = kind('name') || take('π');
    if (letter) return after(letter);
    const money = kind('money');
    let e = money + num();
    if (take('point')) { e += '.' + num(); while (p < l.length && l[p].k === 'num') e += num(); const z = take('E3', 'E6', 'E9', 'E12'); if (z) e = onPlaces(e, Number(z.slice(1))); } // num-ok: index
    else if (take('part')) e = `(${e}/${num()})`;
    else if (take('+½')) e = `(${e}+1/2)`;
    else if (take('over')) e = `(${num()}/${e})`; // (五分の三)
    else {
      for (let u; (u = kind('unit')); /[ァ-ヶ時分秒]/.test(t) && p < l.length && l[p].k === 'unit' ? fail() : e += p + 1 < l.length && l[p].k === 'num' && l[p + 1].k === 'unit' ? ' ' + num() : '') e += ' ' + u;
      e += kind('money');
    }
    e = after(e);
    return /^[\d.]+$/.test(e) && (is('π', '(') || (p < l.length && l[p].k === 'name')) ? e + side() : e; // (2 pi)
  }
  // (2(3+4)の2乗, 2πの半分 are of the whole of it: localwords.ts; in 三分の二の3乗 + 2π no の is of the 2π)
  function side(): string { const q = p, e = factor(); return l.slice(q, p).some((x) => x.v === 'no') ? fail() : e; }
  // (√(, sin(: in the tables. ルート9の2倍, サイン30度の2乗 are of the root and of the sine, as in the other languages: it was √18. sine of 30 squared, サイン30の2乗, ルート16の階乗 may be of the 30 or of the sine:
  // asked, SL-3; of 30° only of the sine, for the square of an angle has no sine; the square of a root is the same either way)
  function lead(): string {
    const from = p, f = l[p++].v, h = held; held = /^[√∛]/.test(f) ? 'root' : 'fn';
    const e = inner(factor()), root = held === 'root', of = (i: number): string => (l[i] ? l[i].v : ''), no = is('no') && (of(p + 1) === '!' || of(p + 2) === 'power') ? 1 : 0, v = f + e + ')', x = l[p + no];
    held = h;
    if (!x || h || !(x.v === '!' || (!root && (no ? x.k === 'num' : /^[²³^]$/.test(x.v))))) return after(v);
    if (of(from + 1) === '(' || /°$/.test(e)) return after(v); // (サイン(30)の2乗)
    p += no + 1;
    let by: string | undefined = UP[x.v];
    if (no && !by) { by = '^' + x.v; p++; } else if (!by) by = take('−') ? `^(−${num()})` : '^' + num();
    throw [src(from, p), v + by, f + one(e) + by + ')', ''].join(UNREAD + UNREAD);
  }
  /** What was typed for the tokens a to b. */
  function src(a: number, b: number): string { const s = t.trim().replace(/\s+/g, ' '); return s.slice(a ? s.length - l[a - 1].end! : 0, s.length - l[b - 1].end!).trim(); }
  function after(e: string, call?: unknown): string { // (call: サイン(30)^2, ルート(9)! are of the call, as sin(30)^2; it was sin(900), CL-1)
    if (held && (is('!') || (held === 'fn' && is('²', '³', '^'))) && (call || /^\p{L}/u.test(src(p, p + 1)))) return e; // (サイン3², サイン5!: typed on to the number, of it as in signs)
    const z = take('²', '³', '!');
    if (z === '!' && is('!')) fail(); // (3!! is 3 in signs)
    if (z) return after(one(e) + UP[z]);
    if (take('^')) { const sign = take('−'); return after(`${one(e)}^(${sign}${p < l.length && /^[#a]/.test(l[p].v) ? kind('name') : num()})`); }
    if (take('°')) return after(e + '°');
    // (1時間30分パーセント; 90分の15%: 15 % of 90 minutes, or 15/90 %. two and a half percent, three quarters percent are read: LP-1)
    if (take('%')) { if ((/分の/.test(t) ? / |\)$/ : / /).test(e)) fail(); if (take('enoff')) return `(${factor()}−${e}%)`; return take('of') ? `${e}%×${factor()}` : after(e + '%'); }
    if (/^\(\d+\/\d+\)$/.test(e) && take('of')) return `${e}×${factor()}`; // (two thirds of 9)
    if (held || !take('no')) return e;
    // (の: 5の2乗, 10の半分, 200の10%, 1000円の3割引, 100の5分の3)
    if (take('half')) return after(one(e) + '/2');
    if (take('root')) return after(`√(${inner(e)})`); // (16の平方根の2倍)
    if (take('!')) return after(one(e) + '!');
    const n = num();
    if (take('power')) return after(`${one(e)}^${n}`);
    if (take('fold')) return after(`${e}×${n}`);
    if (take('over')) return `${e}×(${num()}/${n})`;
    if (!take('%')) fail();
    if (/%$/.test(e) && is('off')) fail(); // (5割の3割引 is 35 %, it was 50% − 30%)
    return after(take('off') ? `(${e}−${n}%)` : take('on') ? `(${e}+${n}%)` : `${e}×${n}%`); // (1000円の2割増し)
  }
  try {
    take('what');
    const e = verb();
    while (take('equals'));
    return p === l.length ? e : left;
  } catch (x) { if (x === NO) return left; if (typeof x === 'string') return x; throw x; }
}
