// QCalc 2.3.2 (PH-1): the sayings of everyday sums that have one reading, in the ten languages: 8 hours at $15 an hour, 20% off 100 dollars, 100 euros entre 4 personas, 時給1200円で8時間, 5000원의 30% 할인.
// Asked only for what neither the words of the languages nor the tree can read, so that no answer of before is changed. The text is written another way with the signs × ÷ + −, and its parts are read as all else is.
import { own as given } from './symbols.ts';
import { kindOf, localExpr } from './localwords.ts';
import { enNumber, jaNumber, NUMBER_WORD } from './spoken.ts';
import { eitherScale } from './spellings.ts';
import { UNREAD } from './tree.ts';
import { isCode } from './unitcase.ts';
// (the names of the memo that is read, too: with x = 3 in the notes 3 x 5 ft was 15 ft, MG-3)
let noted: readonly string[] = [];
const own = (n: string): boolean => given(n) || noted.includes(n);

/** How a text is read: its expression, or '' when it is refused. */
export type Read = (t: string) => string;
type Rule = readonly [RegExp, (m: readonly string[], read: Read) => string];

const N = '(\\d[\\d.]*)', PCT = '(\\d[\\d.]* ?%)', END = '(?![\\p{L}\\p{N}])', X = '(\\S.*?)';
const rule = (s: string, f: Rule[1]): Rule => [new RegExp('^' + s + '$', 'iu'), f];
const PEOPLE = '(?:people|persons|friends|ways|personas|amigos|pessoas|personnes|personen|leute|persone|orang)';
const COIN = /^\(?(?:[$€£¥₩₹] ?)?\d[\d.]*(?: thousand| million)?(?: ?(?:[A-Z]{3}|[$€£¥₩₹]|dollars?|euros?|yen))?\)?(?: ?\/ ?| per )\(?([\p{L}]+)\)?$/u;

/** Amount × price for each: "8 hours", "$15 an hour". Only a price for the same kind of measure; 120 km a 60 km/h is no such thing. */
function each(amount: string, price: string, read: Read): string {
  const a = read(amount), p = read(price), u = /^[\d.]+ ?([\p{L}]+)$/u.exec(a), c = COIN.exec(p);
  // (120 km at 60 km/h: the time that it takes)
  const v = /^\(?[\d.]+ ?([\p{L}]+)(?: ?\/ ?| per )([\p{L}]+)\)?$/u.exec(p);
  if (u && v && v[1] === u[1] && kindOf(v[1]!) === 'L' && kindOf(v[2]!) === 'T') return a + ' ÷ (' + p + ')';
  if (!u || !c || !/[$€£¥₩₹]|[A-Z]{3}|dollar|euro|yen/.test(p)) return '';
  const k = kindOf(u[1]!);
  return u[1] === c[1] || (!!k && k === kindOf(c[1]!)) ? a + ' × ' + p : '';
}
/** X with something taken off or put on: X is read alone first. */
// (half of 4 plus √(16), double 5 plus 3, 10 + 1000円から2割引: of all of it, or of the value beside the word? half of 10 plus 5 is 10, spoken.ts: a sum is asked for in brackets, DW-3)
const summed = (v: string): boolean => { for (let was = ''; was !== v; ) { was = v; v = v.replace(/\([^()]*\)|\[[^\[\]]*\]/g, 'n'); } return /[^\s(,^×÷*\/=E+−-] ?(?:[+−-]|(?:plus|minus)(?!\p{L}))/u.test(v); };
const change = (x: string, sign: string, by: string, read: Read): string => { const v = read(x); return v && !/ to /.test(v) && !summed(v) ? '(' + v + ') ' + sign + ' ' + by : ''; };
const clock = (n: string, h: string): string => (/^\d+$/.test(n) ? n + ' ' + h + ' + 30 min' : '');

const SIGNS: Readonly<Record<string, string>> = { R$: 'BRL', US$: 'USD', NT$: 'TWD', HK$: 'HKD', A$: 'AUD', C$: 'CAD', S$: 'SGD', NZ$: 'NZD', MX$: 'MXN', Rp: 'IDR' };

// ---- amounts with a part: half a million, two and a half million, 2 million and a half (VO-9: it was 2000000.5), fifty dozen, two and three quarters
const PART = '(?:(?:an? +|one +)(half|quarter)|three +(quarters))', SIZE = '(hundred|thousand|million|billion|trillion|dozen)', STOP = '(?![\\p{L}\\d_(])', BEGIN = '(?<![\\p{L}\\p{N}_.,]|[\\d¼-¾⅐-⅞] )';
const WORDY = NUMBER_WORD + '(?:[ -]+(?:and +(?!(?:one|three) +(?:half|quarter)))?' + NUMBER_WORD + ')*', NUM = '(an?(?: +hundred)?|\\d+|' + WORDY + ')';
const re = (s: string): RegExp => new RegExp(BEGIN + s, 'giu');
const SCALE_AND = re(NUM + ' +' + SIZE.replace('hundred|', '') + ' +and +' + PART + '(?: +\\2)?' + STOP + '(?! +of(?![a-z]))'), AND_SCALE = re('(?<!(?:thousand|illion) +)' + NUM + ' +and +' + PART + ' +' + SIZE + STOP);
const OF_SCALE = re(PART.replace('one +)', 'one +)?') + '(?: +of)?(?: +an?)? +' + SIZE + STOP), DOZENS = re('(' + WORDY + ') +dozen' + STOP);
const AND_PART = re(NUM + '(?: +([a-z]{3,}))? +and +(an?|one|two|three|four|five|six|seven|eight|nine) +(third|quarter|fourth|fifth|sixth|seventh|eighth|ninth|tenth)s?(?: +([a-z]{3,}))?' + STOP + '(?! +(?:of|power)(?![a-z]))'), PART_UNIT = re(PART + '(?: +of)?(?: +an?)? +([a-z]{3,})' + STOP);
const SUMS = /(?<![a-z])(?:add|subtract|multiply|divide|sum|difference|product|between|average)(?![a-z])/i, ORDER = ['third', 'quarter', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const count = (n: string): string => (/^\d/.test(n) ? n : enNumber(n.replace(/^an?(?= |$)/i, 'one')));
/** n of the size w, and a part of one more, in digits: two, million, half. */
function amount(n: string, w: string, half: string | undefined, three: string | undefined): string {
  const i = ['thousand', 'million', 'billion', 'trillion'].indexOf(w), z = w === 'dozen' ? 12n : w === 'hundred' ? 100n : 10n ** BigInt(3 * i + 3), whole = !n ? '0' : /^\d/.test(n) || i < 0 ? count(n) : count(n + ' ' + w);
  return whole && String(BigInt(whole) * (!n || /^\d/.test(n) || i < 0 ? z : 1n) + (z * (three ? 3n : /^h/i.test(half!) ? 2n : 1n)) / 4n);
}
/** The amounts of t that have a part or are in words, in digits; t itself when there is none. */
export function amounts(t: string): string {
  if (/half|quarter|dozen|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth/i.test(t) && !(/[a-z]?illion/i.test(t) && t.split(/[^a-z]+/i).some((w) => eitherScale(w)))) {
    const sums = SUMS.test(t);
    if (!sums) t = t.replace(SCALE_AND, (all, n: string, w: string, h?: string, q?: string) => amount(n, w.toLowerCase(), h, q) || all).replace(AND_SCALE, (all, n: string, h: string | undefined, q: string | undefined, w: string) => amount(n, w.toLowerCase(), h, q) || all);
    t = t.replace(OF_SCALE, (_, h: string | undefined, q: string | undefined, w: string) => amount('', w.toLowerCase(), h, q)).replace(DOZENS, (all, n: string) => { const v = count(n); return v ? v + ' dozen' : all; });
    if (!sums) t = t.replace(AND_PART, (all, n: string, u: string | undefined, k: string, o: string, v: string | undefined) => {
      const a = count(n), b = count(k), d = String(ORDER.indexOf(o.toLowerCase() === 'fourth' ? 'quarter' : o.toLowerCase()) + 3), w = u || v;
      return !a || b.length > 1 || (d !== '10' && b >= d) || (u && v) || (u && !kindOf(u)) ? all : '(' + a + '+' + b + '/' + d + ')' + (w ? ' ' + w : '');
    });
    t = t.replace(PART_UNIT, (all, h: string | undefined, q: string | undefined, u: string) => (kindOf(u) ? (q ? '0.75 ' : /^h/i.test(h!) ? '0.5 ' : '0.25 ') + u : all));
  }
  // (2 million and 5 was 1, the "and" of logic; said as one number, like a million and one)
  if (!SUMS.test(t)) t = t.replace(/(\d (?:thousand|[mbtr]+illion)) and (?=\d{1,6}(?![\d.,]))/gi, '$1 ');
  // 半ダース, 1ダース半, 一打半, 一個半小時, 반 다스; 백오십만, 이천 원 (not after a number and a space: 3 백 was 3 100, worked out as 3100, MG-2)
  t = t.replace(/[〇一二兩三四五六七八九十百]+(?=(?:ダース|打|個)半)/g, (n) => jaNumber(n.replace(/兩/g, '二')) || n).replace(/(\d+)(ダース|打|日|年|週間|[かヶ]月|個月|天| ?다스| ?일| ?년)(?:間)? ?[半반](?![\p{L}\d])/gu, '$1.5$2').replace(/(\d+)個半(?=月)/g, '$1.5個').replace(/(?<![\d.\p{L}]|[¼-¾⅐-⅞] ?)[半반] ?(ダース|打|다스|日|年|時間|시간|個?小時|個月|天)(?!\d)/gu, (_, u: string) => '0.5' + u.replace('個小時', '小時'));
  return t.replace(/(?<![가-힣]|[\d)¼-¾⅐-⅞] ?)[일이삼사오육칠팔구십백천만억조]*[십백천만억조][일이삼사오육칠팔구]?(?=$|[^가-힣]|(?:원|을|를|의|과|와|에|으로|로|명|개|달러|유로)(?![가-힣]*[일이삼사오육칠팔구십백천만억조]))/g, (n) => jaNumber(Array.from(n.replace(/^(?=[만억조])/, '일'), (c) => '一二三四五六七八九十百千万億兆'['일이삼사오육칠팔구십백천만억조'.indexOf(c)]).join('')) || n);
}
/** A number in words alone: one million two hundred thousand, 百五十万. */
const alone = (t: string): string => (new RegExp('^' + NUMBER_WORD + '(?:[ -]+(?:and +)?' + NUMBER_WORD + ')*$', 'i').test(t) ? enNumber(t) : /^[〇一二三四五六七八九十百千万億兆]{2,}$/.test(t) ? jaNumber(t) : '');

// (un cuarto de hora is 0.25 hours; un cuarto de -5 was 0.25 − 5, DW-3; viertel 8 is a time in German: not read)
const part = (v: string, x: string, apart = /^[\p{L}\d]/u): string => (summed(x) ? '' : v + (apart.test(x) && !/^\p{L}+ .*\d/u.test(x) ? ' ' : ' × ') + x); // (um quarto de dobro de 100: was 0.25 2 × 100)
// ---- the sum of 20 and 74, la suma de 3, 4 y 5, 20と74の和, 20과 74의 합, 20與74的和: only of values that stand alone (la suma de 20 y 74 por 2 has two readings)
const SAID = new RegExp('^(?:(?:the|die|das|der|la|el|le|il|o|a) )?(?:(sum|total|summe|suma|somme|somma|soma|jumlah)|(difference|differenz|diferencia|différence|differenza|diferença|selisih)|(product|produkt|producto|produit|prodotto|produto|hasil kali)|(quotient|cociente|quoziente|quociente|hasil bagi)|(average|mean|durchschnitt|mittelwert|promedio|media|moyenne|média|rata-rata))(?: (?:of|between|von|aus|zwischen|de|del|entre|du|des|di|tra|fra|dari|antara))? (.+)$', 'iu');
const SHOWN = /^(.+?)(?:の|的|의 ?)(?:(総和|總和|合計|합계|和|합)|(差|차)|(積|곱)|(商)|(平均(?:値|值|數)?|평균))(?:は|은|는|是多少|はいくつ)?((?:の|的|의|[-+−×÷*/ ]).*)?$/u;
const DONE = /^(.+?)(と|に|から|を)(.+?)(を|で)(?:(足|たす|たし|加え|合わせ)|(掛け|かけ)|(引|ひ[くい])|(割[るっり]|わ[るっ]))[ぁ-ん]{0,5}(?:数|答え|(余り|あまり))?は?$/u, DONE_KO = /^(.+?)(에|에서|을|를) (.+?)(?:을|를|으로|로) ?(?:(더하)|(곱하)|(빼)|(나누|나눈))(?:기|면|다|고| ?(나머지))?$/u;
const VALUE = /^(?:[$€£¥] ?)?[\d.]+(?:E\d+)?(?: ?[\p{L}°µ$€£¥/²³]+)?$|^\([^()]*\)$/u;
function together(op: string, list: readonly string[], read: Read, t: string): string {
  const l = list.map((x) => { const v = amounts(x.trim()), e = read(v) || alone(v); return VALUE.test(e) ? (/^[\d.]+$/.test(e) ? e : '(' + e + ')') : ''; });
  if (l.length < 2 || l.includes('') || (/^[−÷m]$/.test(op) && op !== 'm' && l.length > 2)) return '';
  if (op === '−') { // (3と9の差, la diferencia entre 3 y 9: 6 or −6)
    const n = l.map((x) => { const m = /^\(?([\d.]+)([^()]*)\)?$/.exec(x) || ['', '', ' ' + x], [a, b = ''] = m[1]!.split('.'); return [a!.replace(/^0+/, '').padStart(120, '0') + '.' + b, m[2]!]; });
    if (n[0]![1] !== n[1]![1] || n[0]![0]! < n[1]![0]!) return [t, l[0] + ' − ' + l[1], l[1] + ' − ' + l[0], ''].join(UNREAD + UNREAD);
  }
  return op === 'm' ? '(' + l.join(' + ') + ') ÷ ' + l.length : l.join(' ' + op + ' ');
}
const OPS = ['+', '−', '×', '÷', 'm'];
function ofList(t: string, read: Read): string {
  let m = SAID.exec(t);
  if (m) { const g = m, l = m[6]!.split(/ (?:and|und|y|e|et|dan|&) (?:de |di |von |aus )?/i), first = l[0]!.split(/[,;] ?/); return l.length === 2 || first.length === 1 ? together(OPS.find((_, i) => g[i + 1])!, l.length === 2 ? first.concat(l[1]!) : l, read, t) : ''; }
  m = SHOWN.exec(t);
  if (m) { const g = m, e = together(OPS.find((_, i) => g[i + 2])!, m[1]!.split(/と|、|,|與|和|跟|及|[과와] ?|하고 ?/), read, t); return !e || !m[7] || e.includes(UNREAD) ? e : read('(' + e + ')' + m[7]); }
  m = DONE.exec(t);
  if (m) { // (20と74を足す, 20に74を足した数, 9から3を引くと, 9を4で割った余り)
    const op = m[5] ? '+' : m[6] ? '×' : m[7] ? '−' : '÷', way = m[2]! + m[4], l = (m[2] === 'と' ? m[1] + 'と' + m[3] : m[1] + '\n' + m[3]).split(/と|、|\n/);
    return (op === '÷' ? way === 'をで' : op === '−' ? way === 'からを' : way === 'とを' || way === 'にを') ? (m[9] ? together('mod', l, read, t) : op === '−' ? together('+', l, read, t).replace(' + ', ' − ') : together(op, l, read, t)) : '';
  }
  m = DONE_KO.exec(t);
  if (m) { const op = m[4] ? '+' : m[5] ? '×' : m[6] ? '−' : '÷', l = [m[1]!, m[3]!]; return (op === '÷' ? /^[을를]$/.test(m[2]!) : m[2] === (op === '−' ? '에서' : '에')) ? (m[8] ? together('mod', l, read, t) : op === '−' ? together('+', l, read, t).replace(' + ', ' − ') : together(op, l, read, t)) : ''; }
  m = /^(.+?)(?:除以|÷)(.+?)(?:的餘數|の余り|의 나머지)$/.exec(t) || /^(?:the )?remainder (?:of|when) (.+?) (?:is )?divided by (.+)$/i.exec(t);
  return m ? together('mod', [m[1]!, m[2]!], read, t) : '';
}

// ---- a price for an amount, times an amount of the same kind (PA-1): 1 hour $20 × 8 hours, 100 g 2 EUR × 350 g, 1時間1000円 × 8時間 were products of the three, 103,680,000,000 ¥·s², without a word
const AMOUNT = '(?:[$€£¥₩] ?[\\d.]+|[\\d.]+ ?(?:[$€£¥₩]|[\\p{L}_]+(?:\\^?[23]|[²³])?))', SAY = '(' + AMOUNT + ')(?: (?:for )?(' + AMOUNT + '))?';
const TIMES = new RegExp('(?<![\\p{L}\\p{N}_.,^/÷] ?)' + SAY + ' ?[×*] ?' + SAY + '(?![\\p{L}\\p{N}_.^²³])', 'gu'), ONE = new RegExp('^' + AMOUNT + '$', 'u'), BESIDE = new RegExp('(?:^|[+−(] ?)(' + AMOUNT + ') (' + AMOUNT + ')(?= ?(?:$|[+−)]))', 'u');
const unitIn = (a: string): string => a.replace(/^[\d. ]+/, ''), isMoney = (m: string): boolean => /[$€£¥₩]/.test(m) || kindOf(unitIn(m)) === '$';
const alike = (u: string, w: string): boolean => { const k = kindOf(u); return k !== '$' && (k ? k === kindOf(w) : u === w && /[^\x00-\x7f]/.test(u)); }; // (坪: of no kind, but itself)
const over = (m: string, n: string): string => m + '/' + (/^1 ?[^\d.]/.test(n) ? unitIn(n) : '(' + n + ')');
// (60 miles in 2 hours was 60 mi × 1 inch × 2 h: how far, how much in a time is a speed, a flow, a pay)
const SPAN = '[\\d.]+ ?\\p{L}+(?: [\\d.]+ ?\\p{L}+)*', IN_TIME = new RegExp('(?<![\\p{L}\\p{N}_.,^/÷×*] ?)(' + AMOUNT + ') in (' + SPAN + ')(?![\\p{L}\\p{N}_.^²³/])', 'gu'), TIME = new RegExp('^' + SPAN + '$', 'u');
const inTime = (a: string, said: string): string => { const b = said.replace(/ \+ /g, ' '); return ONE.test(a) && kindOf(unitIn(a)) !== 'T' && TIME.test(b) && b.split(/(?<=\p{L}) (?=[\d.])/u).every((x) => kindOf(unitIn(x)) === 'T') ? a + ' ÷ (' + b + ')' : ''; };
/** Two amounts side by side, refused by the tree with the two ways to write them: 1 kg 5 $. */
const sideBySide = (a: string, b: string): string => [a, b].map((x) => x.replace(/^([$€£¥₩]) ?(.+)$/, '$2 $1').replace(/^([\d.]+) ?/, '$1 ')).join(' ') + UNREAD + UNREAD;
/** The prices in e that are for an amount, as prices; e itself when there is none. */
function priced(e: string): string {
  return e.length > 200 || !/[×*]/.test(e) ? e : e.replace(TIMES, (all, a: string, b: string | undefined, c: string, d: string | undefined) => {
    if (!b === !d) return all;
    const [x, y] = b ? [a, b] : [c, d!], q = b ? c : a, [m, n] = isMoney(x) ? [x, y] : [y, x];
    if (!isMoney(m) || isMoney(q) || !alike(unitIn(n), unitIn(q)) || [n, m, q].some((z) => own(unitIn(z)))) return all;
    return b ? over(m, n) + ' × ' + q : q + ' × ' + over(m, n);
  });
}

// ---- the words of a price without its number (キロ500円, グラム200円, pro Kilo 5 Euro), counters (100円 × 3個), キロ (kg or km) and 元 (of two countries)
const COUNT = '(?:個|本|枚|冊|台|つ|人|名|袋|箱|杯|回|匹|缶|皿|足|組|セット|パック|件|張|瓶|盒|包|隻|次|份|支|개|명|병|장|권|대|잔|번|마리|박스|봉지)', COUNTED = '(?:pcs|pieces?|items?|stück|unidades|piezas|pièces|pezzi|peças|buah)';
const COUNTS = new RegExp('(?<=\\d) ?' + COUNT + '(?![\\p{L}\\d])|(?<=\\d) ?' + COUNTED + '(?!\\p{L})|(?<=[\\p{L}\\d$€£¥₩]) ?/ ?(?:1 ?)?(?:' + COUNT + '|' + COUNTED + ')(?!\\p{L})', 'giu');
const KILO = / ?キロ(?![ァ-ヶー])/g, YUAN = /(?<=[\d万億千百]) ?(?:元|塊錢?)(?!\p{L})/gu;
/** A saying of two readings, in its two writings; '' when it has none. */
const either = (t: string, a: string, b: string): string => (a && b && !(a + b).includes(UNREAD) ? [t, a, b, ''].join(UNREAD + UNREAD) : '');
function short(s: string, read: Read, names: readonly string[]): string {
  const as = (re: RegExp, w: string): string => { const x = s.replace(re, ' ' + w).trim(); return phraseExpr(x, read, names) || read(x); };
  if (s.search(KILO) >= 0) { // (of the unit that stands beside it: money is for a kg, a speed in km; else it is asked)
    const o = s.replace(KILO, ' '), kg = /[円¥]|ドル|ユーロ|グラム|トン|(?<![a-z])[km]?g(?![a-z])/i.test(o), km = /時速|分速|時間|メートル|マイル|(?<![a-z])[ckm]?m(?![a-z])/i.test(o);
    const n = /^キロ ?([\d.]+)$/.exec(s); if (n) return either(s, n[1] + ' JPY/kg', n[1] + ' kg');
    return kg !== km ? as(KILO, kg ? 'kg' : 'km') : either(s, as(KILO, 'kg'), as(KILO, 'km'));
  }
  if (s.search(YUAN) >= 0 && !localExpr('1元')) { const a = as(YUAN, 'TWD'); return a.includes(UNREAD) ? a : either(s, a, as(YUAN, 'CNY')); } // (in the Chinese of Taiwan it is the dollar of Taiwan, and the page says so, BR-1)
  const m = new RegExp('^(?:(\\d+|一) ?)?' + COUNT + ' ?(\\d[^×*]*?)(?: ?[×*] ?|[がをで])(\\d+) ?' + COUNT + '?$', 'u').exec(s), p = m ? read(m[2]!) : ''; // (1個100円 × 3個, 3個100円 × 6個)
  if (m && p && isMoney(p)) return p + (/^(?:1|一)$/.test(m[1] || '1') ? '' : ' ÷ ' + m[1]) + ' × ' + m[3];
  const x = s.replace(/リッター/g, 'リットル').replace(/ヘーベー/g, '平米').replace(/人民元|人民幣/g, ' CNY').replace(/(?<=\d) ?평(?!\p{L})/gu, ' 坪').replace(/(^|\S )se(?=(?:kilo|jam|menit|hari|minggu|bulan|tahun|meter|liter|gram|ton|lusin)(?!\p{L}))/giu, (_, b: string) => b + (b ? 'per ' : 'satu ')), y = /[×÷*/+−-]/.test(x) && !/[,;、，]/.test(x) ? x.replace(COUNTS, '') : x;
  return y !== s ? phraseExpr(y, read, names) || read(y) : '';
}
/** A price for a unit that is said alone or with "per": キロ500円 × 3キロ, pro Kilo 5 Euro, el kilo a 5 euros × 3 kilos. */
function perUnit(n: string, u: string, m: string, amount: string | undefined, read: Read, t: string): string {
  const one = read('1 ' + u) || read('1' + u), p = read(m), a = amount ? read(amount) : '', w = unitIn(one);
  if (!ONE.test(one) || !ONE.test(p) || !isMoney(p) || isMoney(one) || !alike(w, w) || (amount && !(ONE.test(a) && alike(w, unitIn(a))))) return '';
  const by = amount ? ' × ' + a : '';
  if (!n && /^グラム/.test(t)) return either(t, over(p, '100 g') + by, p + '/g' + by); // (グラム200円 in a shop is often for 100 g)
  return n && !amount ? sideBySide(n + ' ' + w, p) : over(p, (n || '1') + ' ' + w) + by;
}

const UNIT_MONEY = '(\\d[\\d.]*|一|每|毎|매)? ?([ぁ-んァ-ヶー一-龠가-힣a-zA-Z]+?) ?(\\d[\\d.]*[万千百만천]{0,2} ?[\\p{L}¥$€₩]+?)', CJK = /[ぁ-んァ-ヶ一-龠가-힣¥]/, bare = (n: string | undefined): string => (n || '').replace(/[每毎매]/, '').replace('一', '1');
const RULES: readonly Rule[] = [
  rule(UNIT_MONEY + '(?: ?(?:×|\\*|で|が|を|에|으로) ?(.+))?', (m, read) => (CJK.test(m[0]!) ? perUnit(bare(m[1]), m[2]!, m[3]!, m[4], read, m[0]!) : '')),
  rule('(.+?) ?[×*] ?' + UNIT_MONEY, (m, read) => (CJK.test(m[0]!) ? perUnit(bare(m[2]), m[3]!, m[4]!, m[1], read, m[0]!) : '')),
  rule('(?:(per|pro|por|par|je|al|all.|each|every|setiap|tiap|satu) |(?:an?|the|el|la|il|lo|le|l.|das|der|die|o) )?(\\p{L}{2,}) (?:a |à |zu |at |for |für |por |per )?((?:\\p{L}{0,2}[$€£¥₩] ?|Rp ?)?\\d\\S*(?: ?[\\p{L}$€£¥₩]+)?)(?: ?[×*x] ?(.+))?', (m, read) => perUnit(m[1] || m[4] ? '' : '1', m[2]!, m[3]!, m[4], read, m[0]!)),
  rule('(?:a |à |at )?(\\S*\\d.*? (?:el|la|il|le|al|das|die|der|o|a|an|the|per|pro) ?\\p{L}+) (\\d.+)', (m, read) => each(m[2]!, m[1]!, read)),
  rule('時速' + N + ' ?km', (m) => m[1] + ' km/h'),
  // 100 km en 2 horas, 100 km in 2 Stunden, 100kmを2時間で, 2時間で100km, 100km를 2시간에
  rule(X + ' (?:in|en|em|dalam) ' + X, (m, read) => inTime(read(m[1]!), read(m[2]!))), rule(X + '(?:を|를 |을 )' + X + '(?:で|に|에)?', (m, read) => inTime(read(m[1]!), read(m[2]!))), rule(X + '(?:で|に|에 )' + X, (m, read) => inTime(read(m[2]!), read(m[1]!))),
  // dua setengah juta, dos y medio …: N.5; eine viertel Million, seperempat juta
  rule('(\\S+) setengah( .+)?', (m, read) => { const v = /^satu$/i.test(m[1]!) ? '1' : read(m[1]!); return /^\d+$/.test(v) ? read(v + '.5' + (m[2] || '')) : ''; }),
  rule('(?:seperempat|(?:eine? )?viertel) ' + X, (m, read) => read(part('0.25', m[1]!))), rule('(?:tiga perempat|(?:eine? )?dreiviertel) ' + X, (m, read) => read(part('0.75', m[1]!))),
  // 3 kilos at 5 dollars a kilo; 8 Stunden zu 15 Euro die Stunde; and the price first
  rule(X + ' (?:at|@|a|à|zu|für|por|per|pour|dengan harga|seharga) ' + X, (m, read) => each(m[1]!, m[2]!, read)),
  rule(X + ' (?:for|durante|pendant|für|por|per|selama) ' + X, (m, read) => each(m[2]!, m[1]!, read)),
  // 3 people at $20 each, 3 entradas a 20 euros cada una
  rule('(\\d+)(?: ([\\p{L}]+))? (?:at|@|a|à|zu) ' + X + ' (?:each|apiece|cada un[oa]|l.uno|l.una|ciascun[oa]|chacune?|l.unité|la pièce|das stück|pro stück)', (m, read) => (m[2] && kindOf(m[2]) ? '' : change(m[3]!, '×', m[1]!, read))),
  rule(X + ' each for (\\d+)(?: ([\\p{L}]+))?', (m, read) => (m[3] && kindOf(m[3]) ? '' : change(m[1]!, '×', m[2]!, read))),
  // 100 dollars less 20%, 100 euros menos el 20%, 100 euros más 21% de IVA
  rule(X + ' (?:less|minus|menos|moins|minus|weniger|meno|dikurangi|kurang) (?:el |un |o |os |il |les |die )?' + PCT, (m, read) => change(m[1]!, '−', m[2]!, read)),
  rule(X + ' (?:plus|más|mais|più|tambah|ditambah) (?:el |un |o |il |les |die )?(?:(?:IVA|TVA|VAT|PPN) )?' + PCT + '(?: (?:de |di |d[\'’])?(?:IVA|TVA|VAT|tax|sales tax|MwSt\\.?|Mehrwertsteuer|PPN|impuestos|imposto))?', (m, read) => change(m[1]!, '+', m[2]!, read)),
  // 20% off 100 dollars, 20% de descuento de 100 euros, diskon 20% dari 100000 rupiah
  rule('(?:an? |un )?' + PCT + ' (?:off(?: of)?|discount on|de descuento (?:de|en|sobre|a)|de desconto (?:em|de|sobre)|de (?:remise|réduction|rabais) sur|(?:rabatt|nachlass) auf|di sconto su) ' + X, (m, read) => change(m[2]!, '−', m[1]!, read)),
  rule('diskon ' + PCT + ' dari ' + X, (m, read) => change(m[2]!, '−', m[1]!, read)),
  // el 20% de 100 euros
  rule('(?:el|un|o|os|il|les|die) ' + PCT + ' ' + X, (m, read) => read(m[1] + ' ' + m[2])),
  // $100 split 4 ways, 100 euros entre 4 personas
  rule(X + ' (?:split|shared|divided) (?:(?:between|among|by) )?(\\d+)(?: ' + PEOPLE + ')?', (m, read) => change(m[1]!, '÷', m[2]!, read)),
  rule(X + ' (?:entre|dividid[oa]s? (?:por|entre)|divisée?s? par|(?:geteilt )?durch|divis[oa](?: per)?|divis[ie] per|dibagi) (\\d+) ' + PEOPLE, (m, read) => change(m[1]!, '÷', m[2]!, read)),
  // half of 50 dollars, twice 15, 5 more than 10, increase 100 by 10%
  rule(X + '(?:の半額|의 반값)', (m, read) => change(m[1]!, '÷', '2', read)),
  // un quart d'heure, tres cuartos de hora, tre quarti di 100
  rule('(?:(?:un |um )?(quart|cuarto|quarto)|(?:trois|tres|tre|três) (?:quarts|cuartos|quarti|quartos)) (?:de |di |d[\'’])' + X, (m, read) => read(part(m[1] ? '0.25' : '0.75', m[2]!, /^\p{L}/u))), rule('(?:trois quarts|tres cuartos|tre quarti|três quartos)', () => '(3/4)'),
  rule('half of ' + X, (m, read) => change(m[1]!, '÷', '2', read)),
  rule('(?:twice|double) ' + X, (m, read) => change(m[1]!, '×', '2', read)),
  rule(X + ' doubled', (m, read) => change(m[1]!, '×', '2', read)),
  rule(N + ' (more|less) than ' + N, (m) => m[3] + (m[2]!.toLowerCase() === 'more' ? ' + ' : ' − ') + m[1]),
  rule('(increase|decrease) ' + X + ' by ' + PCT, (m, read) => change(m[2]!, /^i/i.test(m[1]!) ? '+' : '−', m[3]!, read)),
  rule(X + ' (increased|decreased|reduced) by ' + PCT, (m, read) => change(m[1]!, /^i/i.test(m[2]!) ? '+' : '−', m[3]!, read)),
  // hora y media; 2 setengah jam; zweieinhalb Stunden
  rule('(?:hora y media|hora e meia|ora e mezza)' + END + '(.*)', (m, read) => read((/^hora y/i.test(m[0]!) ? 'una ' : /^hora/i.test(m[0]!) ? 'uma ' : 'un\'') + m[0])),
  rule('(andert|einein|zwei|drei|vier|fünf|sechs|sieben|acht)(?:einhalb|halb)(?: ' + X + ')?', (m, read) => { const n = [m[1]!.toLowerCase() === 'einein' ? 'einein' : 'andert', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht'].indexOf(m[1]!.toLowerCase()) + 1; return read(n + '.5 ' + (m[2] || '')); }), // num-ok: count
  // 2時間半, 2시간 반, 2小時半, 2個半小時
  rule('(\\d+)(?:時間|小時| ?시간 ?)[半반](?:を分に?|換成分鐘|을? ?분으로)', (m) => m[1] + '.5 h to min'),
  rule('(\\d+)(?:時間|小時| ?시간 ?)[半반]', (m) => clock(m[1]!, 'h')),
  rule('(\\d+)個半(?:小時|鐘頭)', (m) => clock(m[1]!, 'h')),
  // 時給1200円で8時間, 시급 10000원 곱하기 8시간, 시간당 10000원으로 8시간
  rule('(?:時給|시급|시간당) ?' + N + ' ?(円|¥|원)(?:で|×|の| ?곱하기| ?×|으로)? ?' + N + ' ?(?:時間|시간)(?:働く)?', (m) => m[1] + ' ' + (m[2] === '원' ? 'KRW' : 'JPY') + '/h × ' + m[3] + ' h'),
  // 時薪200元乘8小時, 每公斤50元買3公斤, 每小時200元
  rule('(?:時薪|每 ?(\\p{L}+?)) ?' + N + ' ?(\\p{L}*元) ?(?:乘以?|×|買)? ?' + N + ' ?(\\p{L}+)', (m, read) => each(m[4]! + m[5], m[2]! + m[3] + '/' + (m[1] || '小時'), read)),
  rule('(?:時薪|每 ?(\\p{L}+?)) ?' + N + ' ?(\\p{L}*元)', (m, read) => read(m[2]! + m[3] + '/' + (m[1] || '小時'))),
  rule('時速' + N + ' ?km ?で' + N + '時間', (m) => m[1] + ' km/h × ' + m[2] + ' h'),
  rule(N + ' ?km ?を時速' + N + ' ?km(?:で)?', (m) => m[1] + ' km ÷ (' + m[2] + ' km/h)'),
  // 500円を3個, 1個500円を3個, 5000円札3枚, 1kg500円で3kg
  rule('(?:1(?:個|枚|本|冊|人) ?)?' + N + ' ?[円¥](?:が|を)' + N + '(?:個|枚|本|冊|人|台|つ)', (m) => m[1] + ' JPY × ' + m[2]),
  rule('([\\d.]+[万千百]?) ?[円¥]札(?:が|を|×)?' + N + '枚', (m, read) => change(m[1] + '円', '×', m[2]!, read)),
  rule('1 ?(kg|g|m|L|l)' + N + ' ?[円¥](?:で|を|の)' + N + ' ?(kg|g|m|L|l)', (m) => (kindOf(m[1]!) === kindOf(m[4]!) ? m[2] + ' JPY/' + m[1] + ' × ' + m[3] + ' ' + m[4] : '')),
  // 1000円を4人で割る, 1000円÷4人, 10000원 나누기 4명, 1000除以4人
  rule(X + 'を' + N + '人?で割る', (m, read) => change(m[1]!, '÷', m[2]!, read)),
  rule(X + ' ?(?:÷|除以|나누기) ?' + N + '(?:人|個人|명|사람)', (m, read) => change(m[1]!, '÷', m[2]!, read)),
  // 1000円から2割引, 1000円に10%足す, 5から10を引く
  rule(X + 'から' + N + '割引き?', (m, read) => change(m[1]!, '−', m[2] + '0%', read)),
  rule(X + 'から' + PCT + '引き?く?', (m, read) => change(m[1]!, '−', m[2]!, read)),
  rule(X + '에서 ' + PCT + ' ?빼기', (m, read) => change(m[1]!, '−', m[2]!, read)),
  rule(X + '의 ' + PCT + ' ?할인', (m, read) => change(m[1]!, '−', m[2]!, read)),
  rule(X + '(?:に|を)' + PCT + '(?:を?足す|増やす)', (m, read) => change(m[1]!, '+', m[2]!, read)),
  rule(X + 'から' + X + 'を引く', (m, read) => { const b = read(m[2]!); return b && change(m[1]!, '−', '(' + b + ')', read); }),
  rule(N + '에서 ' + N + ' ?(?:을|를)? ?빼기', (m) => m[1] + ' − ' + m[2]),
  // 90の1/3, 90의 3분의 1, 90的3分之1; 500打8折, 500打85折
  rule(X + '(?:の|的)(\\d+)/(\\d+)', (m, read) => change(m[1]!, '×', '(' + m[2] + '/' + m[3] + ')', read)),
  rule(X + '(?:의 |的)' + '(\\d+) ?(?:분의|分之) ?(\\d+)', (m, read) => change(m[1]!, '×', '(' + m[3] + '/' + m[2] + ')', read)),
  rule(X + '的([二三四五六七八九十])分之([一二三四五六七八九])', (m, read) => change(m[1]!, '×', '(' + ('一二三四五六七八九十'.indexOf(m[3]!) + 1) + '/' + ('一二三四五六七八九十'.indexOf(m[2]!) + 1) + ')', read)), // num-ok: index
  rule(X + ' ?(?:打|的)([1-9])折', (m, read) => change(m[1]!, '×', '0.' + m[2], read)),
  rule(X + ' ?(?:打|的)([1-9][1-9])折', (m, read) => change(m[1]!, '×', '0.' + m[2], read))
];

/** The expression of a saying, or ''. read: as the page reads a text, '' when it is refused. */
export function phraseExpr(t: string, read: Read, names: readonly string[] = []): string {
  if (t.length > 120 || !/[^\d\s.,+\-×÷*/^()=]/.test(t)) return '';
  // (a name of the user's is no word)
  if ((t.match(/\p{L}+/gu) || []).some((w) => own(w) || names.includes(w))) return '';
  const s = t.trim().replace(/\s*[?？]$/, '').replace(/ +/g, ' '), inner = /^\((.*)\)$/.exec(s), said = amounts(s);
  let deep = 0;
  if (inner && Array.from(inner[1]!).every((c) => (deep += c === '(' ? 1 : c === ')' ? -1 : 0) >= 0)) { const e = phraseExpr(inner[1]!, read, names); return e && !e.includes(UNREAD) ? '(' + e + ')' : e; } // ((five), (half a million))
  if (SUMS.test(s) && s.search(AND_SCALE) >= 0) return ''; // (the sum of 3 and a half million: 3.5 million, or two values)
  if (said !== s) return phraseExpr(said, read, names) || read(said);
  const e = alone(s) || ofList(s, read);
  if (e) return e;
  if (!/\d/.test(t) && !/media|meia|mezza|half|halb|double|twice|setengah|viertel|perempat|quart|cuart/i.test(t)) return '';
  // (R$ 10 a hora, Rp 5000, NT$ 200: the signs of money of more than one letter)
  const signed = s.replace(/(?<![\p{L}\d])([A-Z]{1,2}\$|Rp\.?)( ?)(\d{1,15}(?:\.\d{1,9})?)(?![\d.])|(?<![\d.])(\d{1,15}(?:\.\d{1,9})?) ?([A-Z]{1,2}\$|Rp)(?!\p{L})/gu, (all, a: string | undefined, _sp, n: string, n2: string, b: string) => { const c = SIGNS[(a || b).replace('.', '')]; return c ? (n || n2) + ' ' + c : all; });
  if (signed !== s) return phraseExpr(signed, read, names) || read(signed.replace(/ x (?=\d)/g, ' × '));
  const few = short(s, read, names); if (few) return few;
  for (const [re, f] of RULES) { const m = re.exec(s); if (m) { const e = f(m as unknown as readonly string[], read); if (e) return e; } }
  return '';
}

// ---- English as it is said, that the tree and the engine read by the letter (EN-1): 1 acre in square feet was 1 acre × inch × square(ft), 2 and 1/2 cups the logical and, 1; 1/2 a cup half an are times a cup
const LENGTH = '(\\p{L}{2,}|m)(?![\\p{L}\\p{N}_(])', WHOLE_PART = /(?<![\p{L}\p{N}_.,^/)] ?)(\d+) and (\d{1,3})\/(\d{1,3})(?![\d.,/^])/gu, PART_OF = /(?<![\p{L}\p{N}_.,^/)] ?)\(?(\d+\/\d+|[¼-¾⅐-⅞])\)? (?:of )?an? (?=(\p{L}{2,}))/gu;
const AREA = new RegExp('(?<![\\p{L}_])(?:(square|sq\\.?)|cubic|cu\\.?) ' + LENGTH, 'gu');
// (180 cm in feet and inches, 100 min to hours and minutes: the answer is given in both when it is asked for in the larger)
const BOTH = new RegExp(' (?:to|in) (?:' + ['feet|foot|ft~inch(?:es)?|in', 'pounds?|lbs?~ounces?|oz', 'stones?~pounds?|lbs?', 'hours?|hrs?|h~min(?:ute)?s?', 'min(?:ute)?s?~sec(?:ond)?s?|s', 'days?~hours?', 'weeks?~days?', 'years?~months?|days?', 'months?~days?', 'yards?|yd~feet|ft', 'miles?|mi~yards?|feet|ft', 'meters?|metres?|m~cm|centimet(?:er|re)s?'].map((p) => p.replace(/^(.*)~(.*)$/, '($1),? (?:and |& ?)?(?:$2)(?:,? (?:and |& ?)?\\p{L}+)?')).join('|') + ')$', 'u');
const MANY = /^(?:how many )?(\p{L}{2,})(?: are)?(?: there)? in (an?|one|[\d.]+) (\p{L}{2,}) ?\??$/iu, PAIRED = /^([\d.]+) ?(\p{L}{3,}) (\p{L}{3,})$/u, ROUNDED = /^(?:round(?:ed)? )?([\d.]+) to (\d{1,3}) (?:decimals?|decimal places?|places|dp)$/;
const FORCE = 'L M T-2', NAMED = new Map('light year=ly|nautical mile=nmi|fluid ounce=fl_oz|metric ton=t|short ton=s_ton|long ton=l_ton|troy ounce=oz_t|watt hour=W h|kilowatt hour=kW h|megawatt hour=MW h'.split('|').map((x) => x.split('=') as [string, string])), TWO_WORDS = /(?<![\p{L}_])(light|nautical|fluid|metric|short|long|troy|(?:kilo|mega)?watt)[ -](\p{L}+)(?![\p{L}\p{N}_(])/giu;
const HEAT = /^([−-]?[\d.]+) ?([cf]) (?:to|in|into) ([cf])$/, WARM = /^([−-]?[\d.]+) ?(?:deg|degrees?|°) (?:to|in) (?:°?([CF])|(c|f)[a-z]{6,})$/i, BY_X = /(?<=[\p{L}\p{N})²³$€£¥!%°]) x (?=[\d$€£¥(.√∛π]|pi(?!\p{L}))/gu;
/** e with what English says in words written in signs; e itself when it says nothing of the kind. */
function english(e: string): string {
  if (e.length > 200 || !/ (?:and|an?|of|x|to|in|into) |^[\d.]+ ?\p{L}{3,} \p{L}{3,}$|sq|cu|light|nautical|fluid|metric|short |long |troy|watt|^[\d.]+ ?(?:deg|°)/u.test(e)) return e;
  const s = e;
  // (feet in a mile was 1 ft × inch × are × mile; how many days in 3 weeks; 100 usd eur, two moneys one times the other; round 3.14159 to 2 decimals)
  const q = MANY.exec(e), two = PAIRED.exec(e), d = ROUNDED.exec(e);
  if (q && kindOf(q[1]!) && kindOf(q[1]!) === kindOf(q[3]!) && ![q[1]!, q[3]!, 'in'].some((x) => own(x))) return (/^\d/.test(q[2]!) ? q[2] : '1') + ' ' + q[3] + ' to ' + q[1];
  if (two && two[2]!.toLowerCase() !== two[3]!.toLowerCase() && [two[2]!, two[3]!].every((x) => (isCode(x) || kindOf(x) === '$') && !own(x))) return two[1] + ' ' + two[2] + ' to ' + two[3];
  if (d) return 'round(' + d[1] + ', ' + d[2] + ')';
  e = e.replace(/(?<= )into(?= \p{L})/gu, 'to');
  if (!own('and')) e = e.replace(WHOLE_PART, (all, n: string, a: string, b: string) => (BigInt(a) < BigInt(b) ? '(' + n + '+' + a + '/' + b + ')' : all));
  if (!own('a')) e = e.replace(PART_OF, (all, a: string, u: string) => (kindOf(u) ? '(' + a + ') ' : all));
  e = e.replace(AREA, (all, sq: string | undefined, u: string) => (kindOf(u) === 'L' && !own(u) ? u + (sq ? '^2' : '^3') : all));
  const m = BOTH.exec(e); if (m) e = e.slice(0, m.index) + ' to +' + m.slice(1).find((x) => x);
  e = e.replace(TWO_WORDS, (all, w: string, u: string) => { const v = NAMED.get(w.toLowerCase() + ' ' + u.toLowerCase().replace(/s$/, '')); return v || all; });
  // (8 ounces in ml: fluid ones; 5 newtons in pounds: a weight is no mass, the page says so, it was N × inch × lb; 5 foot pounds in joules)
  const c = /^(.*[^\p{L}_])(\p{L}+) (to|in|into) (\p{L}+)$/u.exec(e);
  if (c && kindOf(c[4]!) && !/fl $/.test(c[1]!)) {
    const k = kindOf(c[4]!), n = kindOf(c[2]!), lb = /^(?:lbs?|pounds?)$/;
    if (k === 'L3' && /^(?:oz|ounces?)$/.test(c[2]!)) e = c[1] + 'fl_oz ' + c[3] + ' ' + c[4];
    else if ((n === FORCE && lb.test(c[4]!)) || (k === FORCE && lb.test(c[2]!))) e = c[1] + c[2] + ' to ' + c[4]; else if (lb.test(c[2]!) && k === 'L2 M T-2' && /(?:ft|foot|feet)[ -]$/.test(c[1]!)) e = c[1]!.replace(/-$/, ' ') + 'lbf ' + c[3] + ' ' + c[4];
  }
  const h = HEAT.exec(e); if (h && h[2] !== h[3] && !own('c') && !own('f')) e = h[1] + ' °' + h[2]!.toUpperCase() + ' to °' + h[3]!.toUpperCase();
  // (20 degrees in fahrenheit, 20度を華氏に: of the other scale; an angle has none)
  const g = WARM.exec(e); if (g) { const to = (g[2] || g[3])!.toUpperCase(); e = g[1] + ' °' + (to === 'C' ? 'F' : 'C') + ' to °' + to; }
  // (3 x 4 was 12x: every x stands between two amounts, and none is a value)
  if (/ x /.test(e) && !own('x') && !/[=∫#]|[^ ]x|x[^ ]|^x|x$/.test(e.replace(/exp|max|hex/g, ''))) { const y = e.replace(BY_X, (all, at: number) => { const w = /\p{L}+$/u.exec(e.slice(0, at)); return !w || /^(?:pi|π)$/.test(w[0]) || kindOf(w[0]) ? ' × ' : all; }); // (not ln x (2), max x 2)
    if (!/ x /.test(y)) e = y; }
  return e === s ? s : e;
}

/**
 * 2 hours 15 dollars, el kilo 5 euros, 1時間1200円, 5000원 3킬로: a price or a product (it was 30 $·h without a word), and 5 euros 5: 5.05 or 25. In words only; 2 h 15 $ is the product that it is typed as.
 * What is given back is refused by the tree, with the two ways to write it.
 */
export function pairOf(e: string, t: string, names: readonly string[] = []): string {
  if (names.length && !noted.length) { noted = names; try { return pairOf(e, t); } finally { noted = []; } }
  const plain = english(e); if (plain !== e) return pairOf(plain, plain) || plain;
  const rate = e.length < 200 && / in \d/.test(e) && !own('in') ? e.replace(IN_TIME, (all, a: string, b: string) => inTime(a, b) || all) : e; if (rate !== e) return rate;
  const p = priced(e); if (p !== e) return p;
  if (/ for (?!\()/.test(e) && !own('for')) return 'for' + UNREAD; // (3 for 2 was 3 × for(2))
  if (!/\p{L}{3}|[ぁ-んァ-ヶ一-龠가-힣]/u.test(t) || t.length > 60) return '';
  if (/^\s*no \d/i.test(t) && !own('no')) return 'no' + UNREAD; // (no 5 dollars was $0)
  // (3 dollars + my dollars, 5 are meters, 5 no 3 meters: mega-years, ares. In English, where no words of a language are)
  const w = /(?:^|\s)(are|my|no|all)(?=\s)/i.exec(t);
  if (w && !own(w[1]!) && !/\d\s*are\s+(?:(?:to|in|and|per)(?!\p{L})|[^\s\p{L}\d])/iu.test(t) && (t.match(/[a-z]{4,}/gi) || []).some((u) => kindOf(u))) return w[1] + UNREAD;
  // (1 kg 500 JPY + 2 kg 300 JPY was 1100 kg·¥: the first of them is asked about; kilo 5 euros is 1 kilo 5 euros)
  const q = /[+−]/.test(e) ? BESIDE.exec(e) : null, l = /^(\p{L}{3,}) (.+)$/u.exec(e);
  if (q && isMoney(q[1]!) !== isMoney(q[2]!) && [q[1]!, q[2]!].every((x) => kindOf(unitIn(x)) && !own(unitIn(x)))) return sideBySide(q[1]!, q[2]!);
  if (l && ONE.test(l[2]!) && isMoney(l[2]!) && !own(l[1]!) && alike(l[1]!, l[1]!)) return sideBySide('1 ' + l[1], l[2]!);
  const m = /^([\d.]+) ?([\p{L}$€£¥₩₹]+) ?([\d.]+)(?: ?([\p{L}$€£¥₩₹]+))?$/u.exec(e.trim().replace(/ to \S+$/, ''));
  if (!m || /[×÷*/+−^-]/.test(t) || own(m[2]!) || (m[4] && own(m[4]))) return '';
  const a = kindOf(m[2]!), b = m[4] ? kindOf(m[4]) : '';
  return (m[4] ? a && b && ((a === '$') !== (b === '$') || ((a === 'T') !== (b === 'T') && /^(?:L3?|D)$/.test(a === 'T' ? b : a) && /\p{L}{4}|[^\x00-\x7f]{2}/u.test(t))) : a === '$' && /^\d$/.test(m[3]!)) ? m[1] + ' ' + m[2] + ' ' + m[3] + (m[4] ? ' ' + m[4] : '') + UNREAD + UNREAD : '';
}
