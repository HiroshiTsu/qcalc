// QCalc core: what a voice says and what is written in words (2.3.0, NG-342), as it is typed: 5足す3 → 5+3, 五分の三 → (3/5), 1000円の3割引 → (1000¥−30%), 2 to the
// power of 3 → 2^(3), half of 10 → (1/2)×10, square root of 16 plus 9 → √(16)+9. All of the text is read, or nothing: a word that is not known here leaves the text as it is,
// for the tree, which says so. Words that the tree reads itself (plus, times, percent) do not make a text a spoken one. A name of the user's own is never a word of it.
import { eitherScale } from './spellings.ts';
import { own } from './symbols.ts';
import { isUnit } from './tree.ts';

type Tok = { readonly k: 'num' | 'word' | 'name' | 'unit' | 'money'; readonly v: string };
const table = (s: string): ReadonlyMap<string, string> => Object.freeze(new Map(s.split('|').map((p) => p.split('=') as [string, string])));
const words = (m: ReadonlyMap<string, string>): string => '(?:' + Array.from(m.keys()).join('|') + ')'; // (in the tables a longer word comes before its beginning: かっこ閉じる, かっこ)

// ---- Japanese
const DIGITS = '〇一二三四五六七八九', LARGE_AT = '万億兆';
const arabic = (t: string): string => t.replace(/[〇一二三四五六七八九]/g, (c) => String(DIGITS.indexOf(c)));
const JAN = /^(?:[\d〇一二三四五六七八九十百千万億兆]|[.点](?=[\d〇一二三四五六七八九]))+/;
// (four digits: 2000, 3千500, 五千五百, 二十; '' when it is none)
function four(s: string): string {
  if (/^\d{0,4}$/.test(s)) return s.padStart(4, '0');
  const m = /^(?:(\d?)千)?(?:(\d{3})|(?:(\d?)百)?(?:(\d{2})|(?:(\d?)十)?(\d?)))$/.exec(s), d = (x: string | undefined): string => (x === undefined ? '0' : x || '1');
  return !m ? '' : d(m[1]) + (m[2] || d(m[3]) + (m[4] || d(m[5]) + (m[6] || '0')));
}
const cut0 = (s: string): string => s.replace(/^0+(?=\d)/, '');
/** 1万2千, 三億五千万, 二十三, 1.5万, 三点一四 as digits; '' when it is no number (万千), or may be two (3千5: 3005, 3500). */
export function jaNumber(t: string): string {
  const s = arabic(t).replace('点', '.'), m = /^(?:([^兆億万.]+)兆)?(?:([^億万.]+)億)?(?:([^万.]+)万)?([^.]*)$/.exec(s), l = /^(\d+)\.(\d+)([万億兆])$/.exec(s);
  if (/^\d+(?:\.\d+)?$/.test(s)) return s;
  if (l) { const n = 4 * LARGE_AT.indexOf(l[3]) + 4; return l[2].length > n ? '' : cut0(l[1] + l[2].padEnd(n, '0')); }
  if (!m || /[十百千]\d$/.test(t.replace(/十\d$/, '')) || /[万億兆]\d{1,3}$/.test(t)) return '';
  const all = m.slice(1).map((x) => four(x || ''));
  return all.includes('') ? '' : cut0(all.join(''));
}
const JAW = table('足す=+|たす=+|足して=+|たして=+|プラス=+|引く=−|ひく=−|引いて=−|ひいて=−|マイナス=−|掛ける=×|かける=×|掛けて=×|かけて=×|割る=÷|わる=÷|割って=÷|わって=÷|' +
  '分の=over|乗=power|階乗=!|平方根=root|ルート=√(|半分=half|倍=fold|引き=off|引=off|オフ=off|パーセント=%|度=°|の=no|円周率=π|パイ=π|サイン=sin(|コサイン=cos(|タンジェント=tan(|' +
  'かっこ閉じる=)|かっこ閉じ=)|かっことじる=)|かっこ=(|括弧閉じる=)|括弧閉じ=)|括弧=(|イコール=equals|は=equals|いくつ=equals');
export const JA_UNITS = table('キロメートル=km|センチメートル=cm|センチ=cm|ミリメートル=mm|ミリグラム=mg|ミリリットル=mL|ミリ=mm|メートル=m|キログラム=kg|グラム=g|リットル=L|時間=h|分=min|秒=s|ドル=$|ユーロ=€');
const JA_WORD = new RegExp('^' + words(JAW)), JA_UNIT = new RegExp('^(?!分の)' + words(JA_UNITS));
const JA_TENTHS = /^(\d|[一二三四五六七八九十])割(?![るっり])(?:(\d|[一二三四五六七八九])分)?/; // (3割5分: 35%)

// ---- English
const ONES = 'one|two|three|four|five|six|seven|eight|nine', TEENS = 'ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen', TENS = 'twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety';
const NUMBER_WORD = '(?:zero|' + [ONES, TEENS, TENS].join('|') + '|hundred|thousand|million|billion|trillion)(?![a-z])';
const ENN = new RegExp('^(?:\\d{1,3} +(?=(?:hundred|thousand|million|billion|trillion)(?![a-z])))?' + NUMBER_WORD + '(?:[ -]+(?:(?<=(?:hundred|thousand|[mbtr]+illion)[ -]+)and +)?' + NUMBER_WORD + ')*(?:(?<=hundred) +\\d{1,2}(?![\\d.]))?', 'i');
const at = (words: string, w: string | undefined, from: number): number => (w ? words.split('|').indexOf(w) + from : 0);
const HUNDREDS = new RegExp('^(?:(?:(' + ONES + ')|(\\d))? ?(hundred)(?: and)? ?)?(?:(' + TEENS + ')|(' + TENS + ')?[ -]?(' + ONES + ')?|(\\d{1,3}))$');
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
  const m = /^(?:(.+? |)trillion ?)?(?:(.+? |)billion ?)?(?:(.+? |)million ?)?(?:(.+? |)thousand ?)?(?:and )?(.*)$/.exec(s)!, all = m.slice(1).map((x, i) => (x === undefined ? '000' : i < 4 ? three(x.trim() || 'one') : three(x)));
  return all.some((x) => x.length !== 3) ? '' : cut0(all.join(''));
}
const ORD = 'second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth', ORDINAL = new RegExp('^(?:(\\d+)(?:st|nd|rd|th)|(' + ORD + '))(?: +power)?(?![a-z])', 'i');
const PARTS = new RegExp('^(?:(' + ORD.slice(7) + ')s?|quarters?)(?![a-z])', 'i'); // (3 thirds; a second is of time)
const ENW = table('plus=+|minus=−|times=×|multiplied by=×|divided by=÷|over=÷|negative=−|percent=%|per cent=%|degrees=°|degree=°|pi=π|squared=²|cubed=³|to the power of=^|to the power=^|to the=^|raised to=^|' +
  'factorial=!|off=enoff|of=of|the square root of=√(|square root of=√(|the cube root of=∛(|cube root of=∛(|the sine of=sin(|sine of=sin(|cosine of=cos(|tangent of=tan(|the natural log of=ln(|natural log of=ln(|' +
  'and a half=+½|a half=½|one half=½|half of=½of|a third=⅓|a quarter=¼|' +
  'the sum of=sum|sum of=sum|the difference of=take|difference of=take|the difference between=take|difference between=take|the product of=multiply|product of=multiply|add=add|subtract=subtract|multiply=multiply|divide=divide|square root=√(|and=and|by=by|from=from|to=to|into=into|' +
  'what is=what|what\'s=what|whats=what|calculate=what|equals=equals|equal=equals|is=equals|point=point');
// (add 5 and 6 was add(5) and 6, true, multiply 3 by 4 the units b · y, S-25: the verbs, and what stands between their two values; add(5, 6) is the function. sum of 1 to 100 is no 1 + 100: only and, SU-1)
const VB: Readonly<Record<string, readonly [string, string]>> = Object.freeze({ add: ['+', 'and to'], sum: ['+', 'and'], take: ['−', 'and'], subtract: ['−', 'from'], multiply: ['×', 'by and'], divide: ['÷', 'by into'] });
const EN_WORD = new RegExp('^' + words(ENW) + '(?![\\p{L}\\d(])', 'iu'), POINT_DIGIT = new RegExp('^(zero|' + ONES + ')(?![a-z])', 'i');
const FRACTION = /^(\d+(?:\.\d+)?\/\d+(?:\.\d+)?)(?![\d.,/÷^!%°²³⁰-⁹¼-¾⅐-⅞±百千万億兆]|[eE][+−-]?\d)/;
const TREES = /^(?:plus|minus|times|percent|of|degrees?|pi)$/i; // (the tree reads them itself, or they are of it: 10% of 50)

// ---- the tokens of all of the text, null when a part of it is none; spoken: is there a word that only a voice writes (a number in words alone may be a name: ten × 2)
function tokens(t: string): readonly Tok[] | null {
  const l: Tok[] = [];
  let s = t.trim().replace(/\s+/g, ' '), typed = '', gap = false, spoken = false, worded = false, said = false, slash = false, m: RegExpExecArray | null = null;
  const put = (k: Tok['k'], v: string): void => { l.push({ k, v }); typed = ''; }; // (typed: the sign just before, when it is typed as a sign)
  const next = (r: RegExp): boolean => { m = r.exec(s); if (!m) return false; const u = s.slice(m[0].length); s = u.trimStart(); gap = u !== s; return true; };
  const after = (): string => (l.length ? l[l.length - 1].k : '');
  while (s) {
    if (l.length && l[l.length - 1].v === '^' && next(ORDINAL)) { put('num', m![1] || String(at(ORD, m![2].toLowerCase(), 2))); spoken = true; }
    else if (next(JA_TENTHS)) { put('num', cut0((m![1] === '十' ? '10' : arabic(m![1])) + (m![2] ? arabic(m![2]) : '0'))); put('word', '%'); spoken = true; }
    else if (!/^one half/i.test(s) && next(ENN)) { const v = enNumber(m![0]); if (!v) return null; put('num', v); worded = worded || !/^\d/.test(m![0]); spoken = spoken || /\d$/.test(m![0]); }
    // (3/4の半分, half of 3/4, 3/4の平方根: one value, as in the words of the other languages; 10/2万 is by the 20000. DW-3)
    else if (/^[\d.]+\/\d/.test(s) && after() !== 'num' && !/^[÷^]$/.test(typed) && next(FRACTION)) put('num', `(${m![1]})`);
    else if (next(JAN)) { const v = jaNumber(m![0]); if (!v) return null; put('num', v); }
    else if (after() === 'num' && next(PARTS)) { put('word', 'part'); put('num', m![1] ? String(at(ORD, m![1].toLowerCase(), 2)) : '4'); spoken = true; }
    else if (next(EN_WORD)) {
      if (m![0].split(/ +/).some(own)) return null;
      const v = ENW.get(m![0].toLowerCase())!;
      put('word', v); said = true; spoken = spoken || !TREES.test(m![0]);
      if (v === 'point') while (next(POINT_DIGIT)) put('num', String(at('zero|' + ONES, m![1].toLowerCase(), 0)));
    }
    else if (after() === 'num' && /^[A-Za-zµμΩ]{1,3}(?![A-Za-z\d])/.test(s) && !/^x/i.test(s) && isUnit(/^[A-Za-zµμΩ]+/.exec(s)![0])) { next(/^[A-Za-zµμΩ]+/); put('unit', m![0]); }
    else if (next(JA_UNIT)) { put('unit', JA_UNITS.get(m![0])!); spoken = true; }
    else if (next(JA_WORD)) { const v = JAW.get(m![0])!; put('word', v); spoken = true; said = said || !/^[+−×]$/.test(v); }
    else if (/^x[\da-f]/i.test(s) && after() === 'num' && l[l.length - 1]!.v === '0') return null; // (0x1F足す1: a number of base 16, it was 0 × 1 F + 1; DW-3)
    else if (/^x\s*\d/i.test(s) && after() === 'num' && next(/^x/i)) put('word', '×');
    else if (next(/^[xyzπ](?![\p{L}\d_])/iu)) put('name', m![0]);
    else if (next(/^[$¥€£₩]/)) put('money', m![0]);
    else if (/^[\^²³]/.test(s) && after() === 'unit') return null; // (7掛けて5 m^2: 5 m² in signs)
    else if (!gap && /^\/(?!\d+[百千万億兆])\S/.test(s) && !(slash = true)) return null; // (1/2/4の階乗, tan 2^3/4: more is typed on to it than one 3/4: no value beside a word of one)
    else if (next(/^[-+−×÷*/^()%°!²³=?]/)) { const c = m![0]; put('word', ({ '-': '−', '*': '×', '/': '÷', '=': 'equals', '?': 'equals' } as Record<string, string>)[c] || c); typed = c === '/' ? '÷' : c; }
    else return null;
  }
  return (spoken || (worded && said)) && !(slash && (said || l.some((x, i) => x.k === 'unit' && i > 2 && l[i - 2].v === '÷' && l[i - 3].k !== 'unit'))) ? l : null; // (2^3/4メートル is no 2^3 by 4 m; but 6時間/2 is 3 h, 100km/2時間 a speed)
}

/** The expression that t says in words, as it is typed; '' when it is not one (then t stays as it is), or a name of the note (names) is in it: half × 2, 半分 × 2; o = 5 is no part of "2 to the 3". */
export function spokenExpr(t: string, names: readonly string[] = []): string {
  if (/illion/i.test(t) && t.split(/[^a-z]+/i).some((w) => eitherScale(w))) return ''; // (two billion plus one on a German page: asked by the tree, like 2 billion)
  if (names.some((n) => (/^[a-z]/i.test(n) ? t.split(/[^\p{L}\d_]+/u).includes(n) : t.includes(n)))) return '';
  let held = false; // (in the value of a √ or a sine)
  const l: readonly Tok[] = (t.length < 300 && /[ぁ-んァ-ヶ一-龠]|[a-z]{2}/i.test(t) && tokens(t)) || []; let p = 0;
  if (!l.length) return '';
  const NO = {}, fail = (): never => { throw NO; };
  const is = (...v: readonly string[]): boolean => p < l.length && l[p].k !== 'num' && v.includes(l[p].v);
  const take = (...v: readonly string[]): string => (is(...v) ? l[p++].v : '');
  const kind = (k: Tok['k']): string => (p < l.length && l[p].k === k ? l[p++].v : '');
  const num = (): string => kind('num') || fail();
  const inner = (e: string): string => (/^\([^()]*\)$/.test(e) ? e.slice(1, -1) : e), one = (e: string): string => (/^(?:[\d.]+|[a-zπ]|\([^()]*\))$/i.test(e) ? e : `(${e})`);
  function sum(): string {
    let out = fac();
    for (let o; (o = take('+', '−', '×', '÷') || infix());) { const f = fac(); out += o + (o === '÷' && /[×/]|\d |^ /.test(f.replace(/\([^()]*\)/g, '')) ? `(${f})` : f); } // (10割る200の10%: by 200×10%; 10割る4の半分 by 2: it was 10 ÷ 4 ÷ 2; 100割る2時間 and 100 divided by 2 hours by the 2 h: 100÷2 h is 50 h, W-5)
    return out;
  }
  // (5 add 6, 10 divide 2)
  function infix(): string { const v = take('add', 'subtract', 'multiply', 'divide'); return v && VB[v][0]; }
  // (add 5 and 6; subtract 3 from 10 and divide 3 into 12 have them the other way round)
  function verb(): string {
    const v = take(...Object.keys(VB));
    if (!v) return sum();
    let more = '';
    const a = sum(), w = take(...VB[v][1].split(' ')) || fail(), b = verb(), one = (e: string): string => (/^[\d.]+$/.test(e) ? e : `(${e})`);
    for (; w === 'and' && /^[+×]$/.test(VB[v][0]) && take(w); ) more += VB[v][0] + one(sum()); // (add 5 and 6 and 7)
    return w === 'from' || w === 'into' ? one(b) + VB[v][0] + one(a) : one(a) + VB[v][0] + one(b) + more;
  }
  function fac(): string {
    if (take('−')) return '−' + fac();
    if (p < l.length && /.\($/.test(l[p].v)) { const f = l[p++].v; const h = held; held = true; const e = inner(fac()); held = h; if (/^[sct]/.test(f) && /°\)\^\d+$/.test(e)) fail(); return after(f + e + ')'); } // (√(, sin(: in the tables; sine of 30 degrees squared is no sine of (30°)²)
    if (take('½of')) return '(1/2)×' + fac();
    const part = ({ '½': '(1/2)', '⅓': '(1/3)', '¼': '(1/4)' } as Record<string, string>)[take('½', '⅓', '¼')];
    if (part) return after(part);
    if (take('(')) { const h = held; held = false; const e = sum(); held = h; if (!take(')') && p < l.length) fail(); return after(`(${e})`); }
    const letter = kind('name') || take('π');
    if (letter) return after(letter);
    const money = kind('money');
    let e = money + num();
    if (take('point')) { e += '.' + num(); while (p < l.length && l[p].k === 'num') e += num(); }
    else if (take('part')) e = `(${e}/${num()})`;
    else if (take('+½')) e = `(${e}+1/2)`;
    else if (take('over')) e = `(${num()}/${e})`; // (五分の三)
    else {
      for (let u; (u = kind('unit')); e += p + 1 < l.length && l[p].k === 'num' && l[p + 1].k === 'unit' ? ' ' + num() : '') e += ' ' + u;
      e += kind('money');
    }
    e = after(e);
    return /^[\d.]+$/.test(e) && (is('π', '(') || (p < l.length && l[p].k === 'name')) ? e + side() : e; // (2 pi)
  }
  // (2(3+4)の2乗, 2πの半分 are of the whole of it: localwords.ts; in 三分の二の3乗 + 2π no の is of the 2π)
  function side(): string { const q = p, e = fac(); return l.slice(q, p).some((x) => x.v === 'no') ? fail() : e; }
  function after(e: string): string {
    if (take('²')) return after(one(e) + '^2');
    if (take('³')) return after(one(e) + '^3');
    if (take('^')) { const sign = take('−'); return after(`${one(e)}^(${sign}${num()})`); }
    if (take('!')) { if (is('!')) fail(); return after(one(e) + '!'); } // (3!! is 3 in signs)
    if (take('°')) return after(e + '°');
    // (1時間30分パーセント; 90分の15%: 15 % of 90 minutes, or 15/90 %. two and a half percent, three quarters percent are read: LP-1)
    if (take('%')) { if ((/分の/.test(t) ? / |\)$/ : / /).test(e)) fail(); if (take('enoff')) return `(${fac()}−${e}%)`; return take('of') ? `${e}%×${fac()}` : after(e + '%'); }
    if (/^\(\d+\/\d+\)$/.test(e) && take('of')) return `${e}×${fac()}`; // (two thirds of 9)
    if ((held && !(p + 1 < l.length && l[p + 1].v === '!')) || !take('no')) return e; // (ルート16の階乗 is of the 16!, as it was; ルート9の2倍, サイン30度の2乗 are of the root and of the sine, as in the other languages: it was √18)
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
    return after(take('off') ? `(${e}−${n}%)` : `${e}×${n}%`);
  }
  try {
    take('what');
    const e = verb();
    while (take('equals'));
    return p === l.length ? e : '';
  } catch (x) { if (x === NO) return ''; throw x; }
}
