// QCalc 2.3.2 (PH-1): the sayings of everyday sums that have one reading, in the ten languages: 8 hours at $15 an hour, 20% off 100 dollars, 100 euros entre 4 personas, 時給1200円で8時間, 5000원의 30% 할인.
// Asked only for what neither the words of the languages nor the tree can read, so that no answer of before is changed. The text is written another way with the signs × ÷ + −, and its parts are read as all else is.
import { own as given } from './symbols.ts';
import { kindOf, localExpr, ofOne } from './localwords.ts';
import { enNumber, jaNumber, NUMBER_WORD } from './spoken.ts';
import { letterX } from './lex.ts';
import { eitherScale } from './spellings.ts';
import { isCode } from './unitcase.ts';
import { parse, UNREAD } from './tree.ts';
import { typedText } from './typed.ts';
import { terms, tree } from './sides.ts';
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
  // (350 km at 8 L/100 km, 40 hours a week for 4 weeks, 2 hours at 60 km/h: so much for each of them)
  const r = /^\(?[\d.]+ ?([^\s\d()/]+) ?(?:\/| per ) ?\(?(?:[\d.]+ ?)?(\p{L}+)\)?$/u.exec(p);
  if (u && r && kindOf(r[1]!) && kindOf(r[1]!) !== '$' && kindOf(r[2]!) && kindOf(r[2]!) === kindOf(u[1]!)) return a + ' × ' + p;
  if (!u || !c || !/[$€£¥₩₹]|[A-Z]{3}|dollar|euro|yen/.test(p)) return '';
  const k = kindOf(u[1]!);
  return u[1] === c[1] || (!!k && k === kindOf(c[1]!)) ? a + ' × ' + p : '';
}
/** X with something taken off or put on: X is read alone first. */
// (half of 4 plus √(16), double 5 plus 3, 10 + 1000円から2割引: of all of it, or of the value beside the word? half of 10 plus 5 is 10, spoken.ts: a sum is asked for in brackets, DW-3)
const summed = (v: string): boolean => { for (let was = ''; was !== v; ) { was = v; v = v.replace(/\([^()]*\)|\[[^\[\]]*\]/g, 'n'); } return /[^\s(,^×÷*\/=E+−-] ?(?:[+−-]|(?:plus|minus)(?!\p{L}))/u.test(v); };
// (cube root of 10 - 2 was ∛8, and cube root of 8 + 1 is 3: of more than one value it is not read)
const change = (x: string, sign: string, by: string, read: Read): string => {
  const v = read(x), n = v ? tree(v) : null, to = n && n.k === 'to' ? n : null, part = to ? v.slice(to.x.a, to.x.b) : v, a = to && /°/.test(typedText(to.x)) && !/°/.test(part) ? typedText(to.x) : part; // (half of 3/4 cup in ml, twice 5 ft in cm: the half of it, in ml)
  return !n || summed(a) ? '' : to ? '((' + a + ') ' + sign + ' ' + by + ') to ' + to.to : '(' + v + ') ' + sign + ' ' + by;
};
const clock = (n: string, h: string): string => (/^\d+$/.test(n) ? n + ' ' + h + ' + 30 min' : '');

const SIGNS: Readonly<Record<string, string>> = { R$: 'BRL', US$: 'USD', NT$: 'TWD', HK$: 'HKD', A$: 'AUD', AU$: 'AUD', C$: 'CAD', CA$: 'CAD', S$: 'SGD', NZ$: 'NZD', MX$: 'MXN', Rp: 'IDR', Rs: 'INR' };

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
  // (2と1/3, 2と3分の1カップ, 2와 1/3, 2又3分之1: one number; not of 2と1/3の和, 2と1/3を足す)
  t = t.replace(/(?<![\d./^])(\d+) ?(?:と|와|과|又) ?(?:(\d+)\/(\d+)|(\d+) ?(?:分の|分之|분의) ?(\d+))(?![\d./^]| ?(?:[のをにがとでの]|[와과을를의]))/g, (all, n: string, a: string | undefined, b: string, d: string, c: string) => { const [x, y] = a ? [a, b] : [c, d]; return x.length < y.length || (x.length === y.length && x < y) ? '(' + n + '+(' + x + '/' + y + '))' : all; });
  // (2 million and 5 was 1, the "and" of logic; said as one number, like a million and one)
  if (!SUMS.test(t)) t = t.replace(/(\d (?:thousand|[mbtr]+illion)) and (?=\d{1,6}(?![\d.,]))/gi, '$1 ');
  // 半ダース, 1ダース半, 一打半, 一個半小時, 반 다스; 백오십만, 이천 원 (not after a number and a space: 3 백 was 3 100, worked out as 3100, MG-2)
  t = t.replace(/[〇一二兩三四五六七八九十百]+(?=(?:ダース|打|個小?時?|[日天年]|週間|[かヶ]月|小?時間?)半)/g, (n) => jaNumber(n.replace(/兩/g, '二')) || n).replace(/(\d+)(ダース|打|日|年|週間|[かヶ]月|個月|天| ?다스| ?일| ?년)(?:間)? ?[半반](?![\p{L}\d])/gu, '$1.5$2').replace(/(\d+)個半(?=月)/g, '$1.5個').replace(/(\d+)個小時半/g, '$1小時半').replace(/(?<![\d.\p{L}]|[¼-¾⅐-⅞] ?)[半반] ?(ダース|打|다스|日|年|時間|시간|個?小時|個月|天)(?!\d)/gu, (_, u: string) => '0.5' + u.replace('個小時', '小時'));
  return t.replace(/(?<![가-힣]|[\d)¼-¾⅐-⅞] ?)[일이삼사오육칠팔구십백천만억조]*[십백천만억조][일이삼사오육칠팔구]?(?=$|[^가-힣]|(?:원|을|를|의|과|와|에|으로|로|명|개|달러|유로)(?![가-힣]*[일이삼사오육칠팔구십백천만억조]))/g, (n) => jaNumber(Array.from(n.replace(/^(?=[만억조])/, '일'), (c) => '一二三四五六七八九十百千万億兆'['일이삼사오육칠팔구십백천만억조'.indexOf(c)]).join('')) || n);
}
/** A number in words alone: one million two hundred thousand, 百五十万. */
const alone = (t: string): string => (new RegExp('^' + NUMBER_WORD + '(?:[ -]+(?:and +)?' + NUMBER_WORD + ')*$', 'i').test(t) ? enNumber(t) : /^[〇一二三四五六七八九十百千万億兆]{2,}$/.test(t) ? jaNumber(t) : '');

// (un cuarto de hora is 0.25 hours; un cuarto de -5 was 0.25 − 5, DW-3; viertel 8 Euro was 0.258 Euro: two numbers side by side are one, HV-2)
const part = (v: string, x: string, apart = /^\p{L}/u): string => (summed(x) ? '' : v + (apart.test(x) && !/^\p{L}+ .*\d/u.test(x) ? ' ' : ' × ') + x); // (um quarto de dobro de 100: was 0.25 2 × 100)
// ---- the sum of 20 and 74, la suma de 3, 4 y 5, 20と74の和, 20과 74의 합, 20與74的和: only of values that stand alone (la suma de 20 y 74 por 2 has two readings)
const SAID = new RegExp('^(?:(?:the|die|das|der|la|el|le|il|o|a) )?(?:(sum|total|summe|suma|somme|somma|soma|jumlah)|(difference|differenz|diferencia|différence|differenza|diferença|selisih)|(product|produkt|producto|produit|prodotto|produto|hasil kali)|(quotient|cociente|quoziente|quociente|hasil bagi)|(average|mean|durchschnitt|mittelwert|promedio|media|moyenne|média|rata-rata)|(gcd|gcf|hcf|(?:greatest|highest) common (?:divisor|factor)|ggt|größter gemeinsamer teiler|mcd|máximo común divisor|pgcd|plus grand commun diviseur|massimo comun divisore|mdc|máximo divisor comum|fpb)|(lcm|(?:least|lowest) common multiple|kgv|kleinstes gemeinsames vielfaches|mcm|mínimo común múltiplo|ppcm|plus petit commun multiple|minimo comune multiplo|mmc|mínimo múltiplo comum|kpk)|(max(?:imum)?|largest|biggest|greatest|größte|mayor|máximo|plus grand|maggiore|massimo|maior|terbesar)|(min(?:imum)?|smallest|lowest|kleinste|menor|mínimo|plus petit|minore|minimo|terkecil))(?: (?:of|between|von|aus|zwischen|de|del|entre|du|des|di|tra|fra|dari|antara))? (.+)$', 'iu');
const SHOWN = /^(.+?)(?:の|的|의 ?)(?:(総和|總和|合計|합계|和|합)|(差|차)|(積|곱)|(商)|(平均(?:値|值|數)?|평균)|(最大公約数|最大公因數|최대 ?공약수)|(最小公倍数|最小公倍數|최소 ?공배수)|(最大値|最大值|大きい方|最大的|최댓값|최대값|큰 ?수)|(最小値|最小值|小さい方|最小的|최솟값|최소값|작은 ?수))(?:は|은|는|是多少|はいくつ)?((?:の|的|의|[-+−×÷*/ ]).*)?$/u;
const DONE = /^(.+?)(と|に|から|を)(.+?)(を|で)(?:(足|たす|たし|加え|合わせ)|(掛け|かけ)|(引|ひ[くい])|(割[るっり]|わ[るっ]))[ぁ-ん]{0,5}(?:数|答え|(余り|あまり))?は?$/u, DONE_KO = /^(.+?)(에|에서|을|를) (.+?)(?:을|를|으로|로) ?(?:(더하)|(곱하)|(빼)|(나누|나눈))(?:기|면|다|고| ?(나머지))?$/u;
const VALUE = /^(?:[$€£¥] ?)?[\d.]+(?:E\d+)?(?: ?[\p{L}°µ$€£¥/²³]+)?$|^\([^()]*\)$/u;
function together(op: string, list: readonly string[], read: Read, t: string): string {
  const l = list.map((x) => { const v = amounts(x.trim()), e = read(v) || alone(v); return VALUE.test(e) ? (/^[\d.]+$/.test(e) ? e : '(' + e + ')') : ''; });
  if (l.length < 2 || l.includes('') || (/^[−÷m]$/.test(op) && op !== 'm' && l.length > 2)) return '';
  if (op === '−') { // (3と9の差, la diferencia entre 3 y 9: 6 or −6)
    const n = l.map((x) => { const m = /^\(?([\d.]+)([^()]*)\)?$/.exec(x) || ['', '', ' ' + x], [a, b = ''] = m[1]!.split('.'); return [a!.replace(/^0+/, '').padStart(120, '0') + '.' + b, m[2]!]; });
    if (n[0]![1] !== n[1]![1] || n[0]![0]! < n[1]![0]!) return [t, l[0] + ' − ' + l[1], l[1] + ' − ' + l[0], ''].join(UNREAD + UNREAD);
  }
  return /^\w{3}$/.test(op) && op !== 'mod' ? op + '(' + l.join(', ') + ')' : op === 'm' ? '(' + l.join(' + ') + ') ÷ ' + l.length : l.join(' ' + op + ' ');
}
const OPS = ['+', '−', '×', '÷', 'm', 'gcd', 'lcm', 'max', 'min'];
function ofList(t: string, read: Read): string {
  let m = SAID.exec(t);
  if (m) { const g = m, l = m[10]!.split(/ (?:and|und|y|e|et|dan|&) (?:de |di |von |aus )?/i), first = l[0]!.replace(/[,;]$/, '').split(/[,;] ?/); return l.length === 2 || first.length === 1 || (/^[^,;]+(?:[,;] [^,;]+)+$/.test(m[10]!) && / (?:of|von|aus|de|del|du|des|di|dari) /i.test(t)) ? /* (total 12, 5 is the function) */ together(OPS.find((_, i) => g[i + 1])!, l.length === 2 ? first.concat(l[1]!) : first.length > 1 ? first : l, read, t) : ''; }
  m = SHOWN.exec(t);
  if (m) { const g = m, e = together(OPS.find((_, i) => g[i + 2])!, m[1]!.split(/と|、|,|與|和|跟|及|[과와] ?|하고 ?/), read, t); return !e || !m[11] || e.includes(UNREAD) ? e : read('(' + e + ')' + m[11]); }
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
const LONGER = (u: string): string => (/^(?:キロ|km)/.test(u) ? 'km' : u === 'マイル' ? 'mi' : 'm'), PER_TIME = (t: string): string => (t.includes('時') ? 'h' : t.includes('分') ? 'min' : 's');
const KILO = / ?キロ(?![ァ-ヶー])/g, YUAN = /(?<=[\d万億千百]) ?(?:元|塊錢?)(?:(?!\p{L})|(?=打|加|除以|乘以|含|的|平分|均分|[一二三四五六七八九]{1,2}折))/gu;
/** A saying of two readings, in its two writings; '' when it has none. */
const either = (t: string, a: string, b: string): string => (a && b && !(a + b).includes(UNREAD) ? [t, a, b, ''].join(UNREAD + UNREAD) : '');
function short(s: string, read: Read, names: readonly string[]): string {
  // (時速60キロで2時間, 秒速10メートルは時速何キロ)
  const speed = s.replace(/(時速|毎時|分速|毎分|秒速|毎秒) ?([\d.]+) ?(キロ(?:メートル)?|km|メートル|m|マイル)/g, (_, t: string, n: string, u: string) => ' ' + n + ' ' + LONGER(u) + '/' + PER_TIME(t)).trim();
  if (speed !== s) { const q = /^(.+?)(?:は|を)(時速|分速|秒速)(?:何)?(キロ(?:メートル)?|メートル|マイル)?(?:に|で)?$/.exec(speed); return q ? q[1] + ' to ' + LONGER(q[3] || 'キロ') + '/' + PER_TIME(q[2]!) : phraseExpr(speed, read, names) || read(speed); }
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
const OFF = '(?:off(?: of)?|discount on|de descuento (?:de|en|sobre|a)|de desconto (?:em|de|sobre)|de (?:remise|réduction|rabais) sur|(?:rabatt|nachlass) auf|di sconto su)';
/** Is a saying that comes before its amount in x: twice 3, half of 10, 20% off 100? */
const LEADS = new RegExp('^(?:(?:twice|double|half of|(?:an? |un )?' + PCT + ' ' + OFF + '|diskon ' + PCT + ' dari) )', 'i');
/** Such a saying is of the first term after it (DF-3), as in the other languages (la mitad de 10 - 3 is 2): twice 3 + 1 was (3 + 1) × 2 = 8, half of 10 - 3 was 3.5. One that comes after them is of all: $80 + $20 split 4 ways. */
function byTerms(t: string, read: Read, names: readonly string[]): string {
  const [term, sign] = terms(t);
  if (!sign.length || !term.some((x) => LEADS.test(x)) || term.some((x, i) => i && summed(x))) return ''; // (5 − half of 16+6: its + has no spaces)
  const out = term.map((x, i) => { const e = (LEADS.test(x) && phraseExpr(x, read, names)) || read(x) || phraseExpr(x, read, names); return i && /[+−-]/.test(e) ? '(' + e + ')' : e; }); // (5 + 20% off 100: the per cent is of the 100)
  return out.every((x) => x) ? out.map((x, i) => x + (sign[i] ? (/[-−m]/i.test(sign[i]!) ? ' − ' : ' + ') : '')).join('') : '';
}
const RULES: readonly Rule[] = [
  rule(UNIT_MONEY + '(?: ?(?:×|\\*|で|が|を|에|으로) ?(.+))?', (m, read) => (CJK.test(m[0]!) ? perUnit(bare(m[1]), m[2]!, m[3]!, m[4], read, m[0]!) : '')),
  rule('(.+?) ?[×*] ?' + UNIT_MONEY, (m, read) => (CJK.test(m[0]!) ? perUnit(bare(m[2]), m[3]!, m[4]!, m[1], read, m[0]!) : '')),
  rule('(?:(per|pro|por|par|je|al|all.|each|every|setiap|tiap|satu) |(?:an?|the|el|la|il|lo|le|l.|das|der|die|o) )?(\\p{L}{2,}) (?:a |à |zu |at |for |für |por |per )?((?:\\p{L}{0,2}[$€£¥₩] ?|Rp ?)?\\d\\S*(?: ?[\\p{L}$€£¥₩]+)?)(?: ?[×*x] ?(.+))?', (m, read) => perUnit(m[1] || m[4] ? '' : '1', m[2]!, m[3]!, m[4], read, m[0]!)),
  rule('(?:a |à |at )?(\\S*\\d.*? (?:el|la|il|le|al|das|die|der|o|a|an|the|per|pro) ?\\p{L}+) (\\d.+)', (m, read) => each(m[2]!, m[1]!, read)),
  rule('時速' + N + ' ?km', (m) => m[1] + ' km/h'),
  // 100 km en 2 horas, 100 km in 2 Stunden, 100kmを2時間で, 2時間で100km, 100km를 2시간에
  rule(X + ' (?:in|en|em|dalam) ' + X, (m, read) => inTime(read(m[1]!), read(m[2]!))), rule(X + '(?:を|를 |을 )' + X + '(?:で|に|에)?', (m, read) => inTime(read(m[1]!), read(m[2]!))), rule(X + '(?:で|に|에 )' + X, (m, read) => each(m[2]!, m[1]!, read) || inTime(read(m[2]!), read(m[1]!))),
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
  rule('(?:an? |un )?' + PCT + ' ' + OFF + ' ' + X, (m, read) => change(m[2]!, '−', m[1]!, read)),
  rule('diskon ' + PCT + ' dari ' + X, (m, read) => change(m[2]!, '−', m[1]!, read)),
  // el 20% de 100 euros
  rule('(?:el|un|o|os|il|les|die) ' + PCT + ' ' + X, (m, read) => read(m[1] + ' ' + m[2])),
  // (1000 meters squared: 1000 m² or a square of 1000 m, both are said, MS-1; 1000 m squared is of the 1000 m, as it was in 2.3.0)
  rule('((?:\\d[\\d.]*|\\([^()]+\\)) ?)(\\p{L}{4,}) (squared|cubed)( (?:to|in|into) .+)?', (m) => { const n = m[1]!.trim(), u = m[2]!, p = m[3] === 'cubed' ? '^3' : '^2'; return n === '1' && kin(u) && !given(u) ? `1 ${u}${p}${m[4] || ''}` : !kin(u) || isMoney(u) || given(u) ? '' : [m[0], `${n} ${u}${p}${m[4] || ''}`, `(${n} ${u})${p}${m[4] || ''}`, ''].join(UNREAD + UNREAD); }),
  // (minus(5) squared: of the −5, or minus the square; the cube is the same either way)
  rule('minus ?\\(([^()]+)\\) (squared|cubed)', (m) => (m[2] === 'cubed' ? `(−(${m[1]}))^3` : [m[0], `(−(${m[1]}))^2`, `−(${m[1]})^2`, ''].join(UNREAD + UNREAD))),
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

// ---- the questions and sayings of every day that were stopped (EV-1): what percent of 200 is 50, log base 2 of 8, dos tercios de 90, 50 euros con 20% de descuento, 50は200の何%, 180 cm en pies y pulgadas
const V = '(.+?)', PC = '(?:percent(?:age)?|per cent|%|prozent|porcentaje|tanto por ciento|por ciento|pourcentage|pour ?cent|percentuale|por ?centagem|percentagem|por cento|persen(?:tase)?)', PCJ = '何 ?(?:%|パーセント)', PCK = '몇 ?(?:%|퍼센트|프로)';
const measured = (y: string): boolean => ONE.test(y) && !!kin(unitIn(y));
/** A saying whose values are read alone, put in the places A and B of out. */
const say = (s: string, out: string): Rule => rule(s, (m, read) => {
  const v = m.slice(1).filter((x) => x !== undefined).map((x) => { const e = read(amounts(x)) || alone(x); return e && !/ to |[=<>]/.test(e) && !e.includes(UNREAD) ? (/^[\d.]+$/.test(e) ? e : '(' + e + ')') : ''; });
  const put = (l: readonly string[]): string => out.replace(/[AB]/g, (c) => l[c === 'A' ? 0 : 1]!), east = EAST.test(s), at = east ? 0 : v.length - 1, x = m.slice(1).filter((y) => y !== undefined)[at];
  return v.includes('') ? '' : x && /^(?:(?:abs|ln|lg|log|root|factorial|sin|cos|tan)\(|A[\^!]|1 ÷ A$)/.test(out) ? ofOne(m[0]!, x, v[at]!.replace(/^\(([^]*)\)$/, '$1'), east, (t) => put(v.map((y, i) => (i === at ? t : y))), measured) : put(v);
});
/** One of a unit as it is named in the text (metros, 피트), for the engine; '' when it is none. */
const oneOf = (u: string, read: Read): string => { const x = u.replace(/평$/, '坪'), e = read('1 ' + x) || read('1' + x), w = unitIn(e); return (ONE.test(e) && /^1 ?\D/.test(e) && kin(w)) ? w : ''; };
const kin = (u: string): string => kindOf(u === '坪' ? 'm^2' : u) || '';
/** The amount x in the unit u: 5 km, 1 h + 30 min; '' when they are not of one kind. */
const asked = (x: string, u: string, read: Read): string => { const w = oneOf(u, read), e = read(x), l = e.split(' + '); return w && l.every((y) => ONE.test(y) && kin(unitIn(y)) === kin(w)) ? (l.length > 1 ? '(' + e + ')' : e) + ' to ' + w : ''; };
// (in both units: the larger first)
const inBoth: Rule[1] = (m, read) => { const e = read(m[1]!), a = oneOf(m[2]!, read), b = oneOf(m[3]!, read); return ONE.test(e) && a && b && a !== b && [a, b].every((x) => kin(x) === kin(unitIn(e))) ? e + ' to +' + a : ''; };
const series = (s: string): Rule => rule(s, (m) => { const l = m.slice(1).filter((x) => /^\d+$/.test(x || '')), by = m.slice(1).some((x) => x && !/^\d+$/.test(x)); return Number(l[0]) < Number(l[1]) ? (by ? 'product' : 'sum') + '(x, ' + l[0] + ', ' + l[1] + ')' : ''; }); // num-ok: count
// (the 3rd to the 6th root: which of the four words, before the value or after it. Of the cube root the real one, as ∛ is)
const nth = (s: string, valueFirst = false): Rule => rule(s, (m, read) => {
  const l = m.slice(1), x = (valueFirst ? l.shift() : l.pop()) || '', v = read(x), n = l.findIndex((y) => y !== undefined) + 3; // num-ok: count
  return !v || n < 3 ? '' : ofOne(m[0]!, x, v, valueFirst, (t) => (n === 3 ? 'cbrt(' + t + ')' : 'root(' + t + ', ' + n + ')'), measured);
});
const MONEY_ONLY = (m: readonly string[], read: Read): boolean => [m[1]!, m[2]!].every((x) => { const e = read(x); return ONE.test(e) && isMoney(e); });
// (dos tercios de 90, zwei Drittel von 90, dua pertiga dari 90, la tercera parte de 90)
const ONES = ['(?:eine? |une? |una |um |uma |el |la |le |il |l.|o |a |das |die |se)?', 'zwei |dos |deux |due |dois |duas |dua ', 'drei |tres |trois |tre |três |tiga ', 'vier |cuatro |quatre |quattro |quatro |empat ', 'fünf |cinco |cinq |cinque |lima '];
const PARTS = ['drittel|terci[oa]s?|tercera|tiers|terz[oi]|terços?|terça|pertiga', 'viertel|cuart[oa]s?|quarts?|quart[oi]|quart[oa]s?|perempat', 'fünftel|quint[oa]s?|cinquièmes?|quint[oi]|perlima', 'sechstel|sext[oa]s?|sixièmes?|sest[oi]|perenam', 'siebtel|séptim[oa]s?|septièmes?|settim[oi]|sétim[oa]s?|pertujuh', 'achtel|octav[oa]s?|huitièmes?|ottav[oi]|oitav[oa]s?|perdelapan', 'neuntel|noven[oa]s?|neuvièmes?|non[oi]|non[oa]s?|persembilan', 'zehntel|décim[oa]s?|dixièmes?|decim[oi]|persepuluh'];
const PART_SAID = new RegExp('^(?:(' + ONES.slice(1).join(')|(') + ')|' + ONES[0] + ')(?:(' + PARTS.join(')|(') + '))(?: partes?)? (?:von|de|di|dari) (?:l[ae] |los )?(.+)$', 'iu');
function partSaid(t: string, read: Read): string {
  const m = PART_SAID.exec(t); if (!m) return '';
  const n = m.slice(1, 5).findIndex((x) => x) + 2, d = m.slice(5, 13).findIndex((x) => x) + 3; // num-ok: count
  const v = read(m[13]!); return v && !/ to /.test(v) && !summed(v) ? '(' + (n < 2 ? 1 : n) + '/' + d + ') × ' + (/^[\d.]+$/.test(v) ? v : '(' + v + ')') : '';
}
const NAMES_OF: readonly (readonly [string, string])[] = [
  ['absolute value|betrag|valor absoluto|valeur absolue|valore assoluto|nilai mutlak|絶対値|絕對值|절댓값|절대값', 'abs(A)'], ['factorial|fakultät|fattoriale|factorielle|fatorial|faktorial|階乗|階乘|팩토리얼|계승', 'factorial(A)'],
  ['reciprocal|(?:multiplicative )?inverse|kehrwert|recíproco|inverso|reciproco|kebalikan|逆数|倒數|역수', '1 ÷ A'], ['natural log(?:arithm)?|ln|natürlicher logarithmus|logaritmo (?:natural|neperiano|naturale)|logarithme (?:naturel|népérien)|logaritma natural|自然対数|自然對數|자연 ?로그', 'ln(A)'],
  ['common log(?:arithm)?|dekadischer logarithmus|logaritmo decimale?|logarithme décimal|常用対数|常用對數|상용 ?로그', 'lg(A)'], ['log(?:arithm)?|logarithmus|logaritmo|logarithme|logaritma|対数|對數|로그', 'log(A)'], ['square|quadrat|cuadrado|carré|quadrato|quadrado|kuadrat', 'A^2'], ['cube|kubus|cubo', 'A^3']];
const LESS = '(?:off|discount|(?:de |di |d.)?(?:descuento|remise|réduction|rabais|sconto|desconto)|rabatt|nachlass|diskon)', MORE = '(?:(?:de |di |d.)?(?:tip|tax|vat|sales tax|gratuity|service|propina|iva|impuestos?|imposto|gorjeta|tva|taxe|pourboire|service|mancia|tasse|trinkgeld|mwst\\.?|mehrwertsteuer|steuer|pajak|ppn))', WITH = '(?:with|con|mit|avec|com|dengan)(?: (?:an?|una?|une|eine[mr]?|uma?))?';
const BASE = '(?:log(?:arithm)?|logarithmus|logaritmo|logarithme|logaritma)(?: (?:to|in|en|de|na|zur|von|dengan))?(?: the)?(?: base| basis) ';
const QUESTION = /^(?:(?:how much|what)(?: is| are|.s)|(?:please )?calculate|work out|cu[aá]nto (?:es|son|vale)|calcul[ae]r?|combien (?:font|fait)|quanto (?:fa|fanno|é|e|è|são|vale)|was (?:ist|sind|ergibt)|wie ?viel (?:ist|sind|ergibt)|berechne|berapa(?:kah)?|hitung(?:lah)?) (?=.*(?:\d|\bans\b))/i;
// (0.75 as a fraction, 255 in binary, 1/3を小数に: the words of the west ~ of the east, and what they are converted to)
const TARGETS: readonly (readonly [string, string])[] = [['fractions?|bruch|brüche|fracción|frazione|fração|pecahan~分数|分數|분수', 'fraction'], ['decimals?(?: number| form)?|dezimal(?:zahl|bruch)?|décimale?|nombre décimal|número decimal|numero decimale|decimale|desimal~小数|小數|소수', 'decimal'],
  ['hex(?:adecimal)?|hexadezimal|hexadécimal|esadecimale|heksadesimal~(?:16|十六)進(?:数|法|數|位|制)?|(?:16|십육)진(?:수|법)', 'hex'], ['binary|binär|binario|binaire|binário|biner~(?:2|二)進(?:数|法|數|位|制)?|(?:2|이)진(?:수|법)', 'bin'], ['octal|oktal|ottale~(?:8|八)進(?:数|法|數|位|制)?|(?:8|팔)진(?:수|법)', 'oct']];
const SAYS: readonly Rule[] = [
  say('(?:what|which|wie ?viele?|qu[eé]|quel|che|qual(?: é)?(?: a)?|berapa) ' + PC + '(?: (?:is|are|sind|ist|es|son|representan?|repr[ée]sentent|repr[ée]sente|fait|è|sono|rappresentan?o?|é|são|de|dari))? ' + V + ' (?:(?:out )?of|von|de|sur|di|su|em|dari) ' + V, 'A ÷ B to %'),
  say('(?:what|which) ' + PC + ' of ' + V + ' (?:is|are) ' + V, 'B ÷ A to %'),
  say(V + ' (?:is|are|ist|sind|es|son|est|è|sono|é|são|adalah|itu)? ?(?:what|which|wie ?viele?|qu[eé]|quel|che|quale|quantos|qual|berapa) ' + PC + ' (?:of|von|de|di|dari) ' + V, 'A ÷ B to %'),
  say(V + ' as an? ' + PC + ' of ' + V, 'A ÷ B to %'), say(V + ' (?:(?:out )?of|von|de|sur|di|su|em|dari) ' + V + ' (?:as|in|en|em|dalam|ke)(?: an?)? ' + PC, 'A ÷ B to %'), say(N + ' (?:out of|von|de|di|sur|su|em|dari) ' + N, 'A ÷ B'), say(N + '(?:のうち|の中の|の中で|中的|裡的| ?중(?:에|에서)?) ?' + N, 'B ÷ A'),
  say(V + 'は' + V + 'の' + PCJ + '(?:ですか)?', 'A ÷ B to %'), say(V + '(?:のうち|の中の|中の?)、?' + V + '(?:は|が)' + PCJ + '(?:ですか)?', 'B ÷ A to %'), say(V + '(?:은|는|이|가) ?' + V + '의 ?' + PCK, 'A ÷ B to %'), say(V + ' ?중(?:에서|에)? ?' + V + '(?:은|는|이|가)? ?' + PCK, 'B ÷ A to %'),
  say(V + ' ?(?:是|占|佔) ?' + V + ' ?的 ?(?:百分之[幾多]少?|[幾多]少? ?(?:%|趴))', 'A ÷ B to %'),
  // percent change from 50 to 60, variación porcentual de 50 a 60, 50から60への増加率
  say('(?:' + PC + ' (?:change|increase|decrease|growth)|(?:prozentuale )?(?:änderung|veränderung)|(?:variación|cambio|aumento|variação|variazione|variation|perubahan|kenaikan) ' + '(?:porcentual|percentual|percentuale|en pourcentage|persen(?:tase)?)) (?:from|von|de|da|du|dari) ' + V + ' (?:to|auf|a|à|para|ke) ' + V, '(B − A) ÷ A to %'),
  say(V + 'から' + V + '(?:へ|に)?の?(?:変化率|増加率|増減率|減少率|増えた割合|増えた率)', '(B − A) ÷ A to %'), say(V + '에서 ?' + V + '(?:으로|로)(?:의)? ?(?:변화율|증가율|감소율|증감률)', '(B − A) ÷ A to %'), say('從?' + V + '到' + V + '的?(?:變化率|成長率|增加率|減少率)', '(B − A) ÷ A to %'),
  ...TARGETS.flatMap(([w, to]) => [say(V + ' (?:in|to|as|into|en|em|na|als|come|como|comme|sebagai|ke|dalam|zu)(?: (?:an?|une?|una?|uno|uma?|eine?n?|the|forma de|bentuk))? (?:' + w.split('~')[0] + ')', 'A to ' + to), say(V + '(?:を|は|를 ?|을 ?|(?:化|換|轉換)[為成]|轉) ?(?:何)?(?:' + w.split('~')[1] + ')(?:に(?:すると|直すと|変換)?|で(?:いうと|表すと)?|로|으로)?', 'A to ' + to)]),
  say('(?:the )?(?:prime factor(?:s|i[sz]ation) of|factores primos de|(?:descomposición|decomposição) en? ?m? factores primos de|fatores primos de|primfaktor(?:en|zerlegung) von|(?:décomposition en )?facteurs premiers de|(?:scomposizione in )?fattori primi di|faktor(?:isasi)? prima dari) ' + V, 'A to factors'), say(V + '(?:の|を|的|의 ?|를 ?|을 ?)(?:素因数分解|質因數分解|소인수 ?분해)(?:する|すると)?', 'A to factors'),
  say('(?:the |all )*(?:(?:divisors|factors) of|divisores de|teiler von|diviseurs de|divisori di|faktor dari) ' + V, 'divisors(A)'), say(V + '(?:の|的|의 ?)(?:約数|因數|약수)', 'divisors(A)'),
  // 30度の正弦; 華氏100度を摂氏に, 摂氏25度は華氏何度; 1ダースは何個; 1日8時間で5日, 月20万円で12か月
  ...[['正弦|サイン|사인', 'sin(A)'], ['余弦|餘弦|コサイン|코사인', 'cos(A)'], ['正接|正切|タンジェント|탄젠트', 'tan(A)']].map(([w, out]) => say(V + '(?:の|的|의 ?)(?:' + w + ')', out!)),
  rule('(?:(華氏|カ氏|화씨)|摂氏|セ氏|攝氏|섭씨) ?([−-]?[\\d.]+) ?(?:度|도)(?:(?:を|は|是|等於|換成|換算成|는|를)?(?: ?(?:華氏|摂氏|カ氏|セ氏|攝氏|화씨|섭씨))?(?:で)?(?:に|로|(?: ?[何幾몇] ?(?:度|도)))?)?', (m) => m[2] + (m[1] ? ' °F to °C' : /[をは是換於는를]/.test(m[0]!) ? ' °C to °F' : ' °C')),
  rule('([\\d.]+) ?(?:ダース|다스|打)(?:は|는|是)? ?[何幾몇](?:個|本|枚|개)', (m) => m[1] + ' × 12'), rule('(?:1|一|每|毎)(?:日|天)(?:に)?' + V + '(?:で|を|×|[,、])' + N + ' ?(?:日間?|天)', (m, read) => change(m[1]!, '×', m[2]!, read)), rule('(?:月|月に|月給|毎月|1か月)' + V + '(?:で|を|×|[,、])' + N + ' ?[かヶケ]月(?:間|分)?', (m, read) => change(m[1]!, '×', m[2]!, read)), rule('(?:週|週に|毎週|1週間)' + V + '(?:で|を|×|[,、])' + N + ' ?週間?', (m, read) => change(m[1]!, '×', m[2]!, read)),
  // the sum of 1 to 100, suma de 1 a 100, 1から100までの和
  series('(?:the |la |die |a )?(?:(product|produkt|producto|produit|prodotto|produto|hasil kali)|sum|total|suma|summe|somme|somma|soma|jumlah)(?: (?:of|from|de|del|desde|von|da|dari|des|der|dei|dos|aller|all|the|los|les|integers|whole|natural|numbers|números|numeri|nombres|zahlen|bilangan))* (\\d+) (?:to|through|a|al|hasta|bis|à|até|sampai|hingga)(?: dengan)? (\\d+)'),
  series('(\\d+)から(\\d+)(?:まで)?(?:の(?:整数|自然数|数)?の?(?:(積)|和|合計|総和)|(?:を?(?:全部|すべて))?足す?(?:と|した数)?)'), series('(\\d+)(?:부터|에서) ?(\\d+)까지(?:의)? ?(?:수의? ?|자연수의? ?)?(?:(곱)|합계?|더하기)'), series('從? ?(\\d+) ?加到 ?(\\d+)(?:的(?:總?和))?'), series('從? ?(\\d+) ?(?:到|至) ?(\\d+) ?的?(?:(乘積|積)|總?和|加總)'),
  // 4th root of 16, raíz cuarta de 16, 16の4乗根
  say('(?:the )?(\\d+)(?:st|nd|rd|th) root of ' + V, 'root(B, A)'), say(V + '(?:の|的|의) ?(\\d+) ?(?:乗根|次方根|제곱근)', 'root(A, B)'), nth('(?:the )?(?:(cube|third)|(fourth)|(fifth)|(sixth)) root of ' + V), nth('(?:l[ae] )?(?:raíz|racine|radice|raiz) (?:(cúbica|cubique|cubica)|(cuarta|quatrième|quarta)|(quinta|cinquième)|(sexta|sixième|sesta)) (?:de|di|da) ' + V),
  nth('(?:die )?(?:(dritte)|(vierte)|(fünfte)|(sechste)) wurzel (?:aus|von) ' + V), nth('akar pangkat (?:(tiga)|(empat)|(lima)|(enam)) (?:dari )?' + V), nth(V + '(?:의 ?|的)(?:(세제곱|立)|(네제곱|四次)|(다섯제곱|五次)|(여섯제곱|六次))(?:方?根|근)', true),
  // log base 2 of 8, logaritmo en base 2 de 8, 2を底とする8の対数
  say(BASE + V + ' (?:of|von|de|di|dari) ' + V, 'log(B, A)'), say(V + 'を底とする' + V + 'の対数', 'log(B, A)'), say(V + '(?:를|을) ?밑으로 ?하는 ?' + V + '의 ?로그', 'log(B, A)'), say('以' + V + '為底的?' + V + '的對數', 'log(B, A)'),
  // the rest of 17 by 5
  say('(?:the |el |le |il |o |der )?(?:remainder|resto|reste|rest|sisa(?: bagi)?) (?:of |de |von |di |dari )?' + V + ' (?:entre|durch|dividido (?:por|entre)|divisé par|diviso(?: per)?|dibagi|dengan|divided by|geteilt durch|÷|/) ' + V, 'A mod B'), say(V + ' modulo ' + V, 'A mod B'),
  // 15의 두 배, 2의 8제곱, 2的8次方, 小さじ5をmlに, 1台斤
  say(V + '(?:的|의) ?(\\d+) ?(?:次方|次冪|제곱|승)', 'A^B'), rule(V + '의 ?(두|세|네|다섯|열) ?배', (m, read) => change(m[1]!, '×', String([2, 3, 4, 5, 10][['두', '세', '네', '다섯', '열'].indexOf(m[2]!)]), read)), // num-ok: count
  rule('(小さじ|大さじ|カップ) ?([\\d.]+(?:/\\d+)?)(?:杯)?(?:は何|を) ?(\\p{L}+?)(?:に|で|ですか)?', (m, read) => asked(m[2]! + m[1], m[3]!, read)), rule('([\\d.]+) ?台斤(?:(?:是|等於|有)(?:幾|多少) ?(\\p{L}+))?', (m, read) => { const u = m[2] ? oneOf(m[2], read) : ''; return m[2] && kindOf(u) !== 'M' ? '' : m[1] + ' × 600 g' + (u ? ' to ' + u : ''); }),
  rule(V + ' ?(?:打|的)?([一二三四五六七八九]{1,2})折', (m, read) => change(m[1]!, '×', '0.' + Array.from(m[2]!, (c) => '一二三四五六七八九'.indexOf(c) + 1).join(''), read)), // num-ok: index
  // $5 off $20; half off $50; $40 with 15% tip, 15% tip on $40; 50 euros con 20% de descuento; 20% more than 50
  rule(V + ' off ' + V, (m, read) => (MONEY_ONLY(m, read) ? change(m[2]!, '−', read(m[1]!), read) : '')), say('half off ' + V, 'A ÷ 2'), rule('(?:the )?price after ' + V, (m, read) => read(m[1]!) || phraseExpr(m[1]!, read)),
  rule(V + ' ' + WITH + ' ' + PCT + ' ' + LESS, (m, read) => change(m[1]!, '−', m[2]!, read)), rule(V + ' (?:' + WITH + '|plus|más|mais|più|\\+) ' + PCT + ' ' + MORE, (m, read) => change(m[1]!, '+', m[2]!, read)), rule(V + '(?: ' + WITH + ')? ' + LESS + ' (?:(?:of|de|del|du|di|von|sebesar) )?' + PCT, (m, read) => change(m[1]!, '−', m[2]!, read)),
  rule('(?:an? )?(?:' + PCT + ' ' + MORE + '|' + MORE + ' (?:of )?' + PCT + ') (?:on|de|sobre|em|auf|sur|su|dari|untuk) ' + V, (m, read) => change(m[3]!, '×', (m[1] || m[2])!, read)),
  rule(PCT + ' (?:(more|mehr|más|(?:de )?plus|(?:in |di )?più|(?:a )?mais|lebih(?: besar)?)|less|weniger|menos|(?:de )?moins|(?:in |di )?meno|(?:a )?menos|lebih kecil|kurang) (?:than|als|que|de|di|do que|dari(?:pada)?) ' + V, (m, read) => change(m[3]!, m[2] ? '+' : '−', m[1]!, read)),
  rule(V + ' (increased|decreased|reduced) by ' + V, (m, read) => { const b = read(m[3]!); return b && change(m[1]!, /^i/i.test(m[2]!) ? '+' : '−', '(' + b + ')', read); }), say(V + ' times as (?:much|many|big|large|long) as ' + V, 'A × B'),
  rule(V + '(?:から|が|の|を)? ?' + PCT + ' ?(?:オフ|off|引き|割引き?|値引き?|ディスカウント)', (m, read) => change(m[1]!, '−', m[2]!, read)), rule(PCT + ' ?(?:オフ|off|引き|割引)の ?' + V, (m, read) => change(m[2]!, '−', m[1]!, read)), rule(V + '(?:から|が|の|を)? ?([1-9])割(?:引き?|オフ)', (m, read) => change(m[1]!, '−', m[2] + '0%', read)),
  rule(V + '(?:の|의|的) ?(?:消費税|税|サービス料|부가세|세금|봉사료|팁|營業稅|稅|小費)(?:が|は)? ?' + PCT, (m, read) => either(m[0]!, change(m[1]!, '×', m[2]!, read), change(m[1]!, '+', m[2]!, read))), // (of the tax alone, or with it)
  rule(V + '(?:に|へ|\\+|＋)? ?(?:消費税|税|サービス料)(?:が|を)? ?' + PCT + '(?:を?(?:足す|加える|込み?))?', (m, read) => change(m[1]!, '+', m[2]!, read)), rule(V + '(?:에서|을|를)? ?' + PCT + ' ?(?:할인|세일)(?:하면|된 ?가격)?', (m, read) => change(m[1]!, '−', m[2]!, read)), rule(V + '에? ?(?:부가세|세금|봉사료|팁) ?' + PCT, (m, read) => change(m[1]!, '+', m[2]!, read)),
  rule(V + '(?:加|含|外加) ?' + PCT + ' ?(?:的)?(?:營業稅|稅|服務費|小費)', (m, read) => change(m[1]!, '+', m[2]!, read)),
  // $100 between 4 people; for 4 people: each, or in all
  rule(V + ' (?:between|among|entre|zwischen|unter|tra|fra|antara) (\\d+) ' + PEOPLE, (m, read) => change(m[1]!, '÷', m[2]!, read)), rule(V + ' (?:for|para|für|pour|per|untuk) (\\d+) ' + PEOPLE, (m, read) => either(m[0]!, change(m[1]!, '÷', m[2]!, read), change(m[1]!, '×', m[2]!, read))),
  rule(V + '(?:を|は) ?(\\d+)人(?:で|分)(?:割り?勘?|分ける|割ると)?', (m, read) => change(m[1]!, '÷', m[2]!, read)), rule(V + '(?:을|를) ?(\\d+)(?:명|사람)(?:이|으로|이서|에게)?(?: ?(?:나누기|나누면|나눠|나누어))?', (m, read) => change(m[1]!, '÷', m[2]!, read)), rule(V + ' ?(\\d+)(?:個人|人)(?:平?分|均分)', (m, read) => change(m[1]!, '÷', m[2]!, read)),
  // cuántos metros son 5 kilómetros, wie viele Meter sind 5 Kilometer, 100제곱미터는 몇 평; 180 cm en pies y pulgadas, 180cmをフィートとインチに
  rule('(?:how many|cu[aá]nt[oa]s|combien de|combien d.|quant[ieoa]s?|wie ?viele?|berapa) (\\p{L}+(?: \\p{L}+)??) (?:are |is |in |son |hay en |es |equivalen a |font |fait |dans |y a-t-il dans |valent |sono |fanno |ci sono in |são |há em |tem(?: em)? |em |equivalem a |sind |ist |hat |haben |adalah |dalam |itu )?(\\d.*)', (m, read) => asked(m[2]!, m[1]!, read)),
  rule('(\\d.*?)(?:은|는|이|가) ?몇 ?(\\p{L}+(?: \\p{L}+)??)(?:인가요|이야|입니까)?', (m, read) => asked(m[1]!, m[2]!, read)), rule(V + '(?:は(?:何)?|って何| ?(?:是|等於|有) ?(?:幾|多少)| ?(?:換算|換|轉換)成) ?(\\p{L}+?)(?:ですか)?', (m, read) => asked(m[1]!, m[2]!, read)), rule(V + '(?:を|를 ?|을 ?)(\\p{L}+?)(?:に(?:すると|直すと|変換|換算)?|で|로|으로)?', (m, read) => asked(m[1]!, m[2]!, read)), rule('(\\d.*) (?:to|in|into|en|em|ke|dalam|à) (\\p{L}+) (?:and|y|und|et|e|dan|&) (\\p{L}+)', inBoth), rule('(\\d.*?)(?:を|를 ?|을 ?|(?:換算|換|轉換)?成)(\\p{L}+?)(?:と|와 ?|과 ?|和|與)(\\p{L}+?)(?:に|で|로|으로)?', inBoth)
];
const EAST = /[ぁ-んァ-ヶ一-龠가-힣]/;
// (the rules of the text's own script alone: each is made ready at its first use, and that is what takes time)
const [WEST_SAYS, EAST_SAYS] = [false, true].map((east) => SAYS.filter(([x]) => EAST.test(x.source) === east).concat(NAMES_OF.map(([l, out]) => { const w = l.split('|').filter((x) => EAST.test(x) === east).join('|'); return east ? say(V + '(?:の|的|의 ?)(?:' + w + ')(?:は|은|는)?', out.replace('factorial(A)', 'A!')) : say('(?:the |der |die |das |el |la |le |il |lo |l.|o )?(?:' + w + ') (?:of |von |aus |de |di |del |dari )' + V, out); }))) as [Rule[], Rule[]];
/** What neither the rules above nor the tree read: a question's words are left out, and then it is one of the sayings. */
function sayings(t: string, read: Read, names: readonly string[]): string {
  const east = EAST.test(t), q = east ? null : QUESTION.exec(t); let e = east ? '' : partSaid(t, read); if (e) return e;
  for (const [re, f] of east ? EAST_SAYS : WEST_SAYS) { const m = re.exec(t); if (m) { e = f(m as unknown as readonly string[], read); if (e) return e; } }
  if (q) { const w = t.slice(q[0].length); return read(w) || phraseExpr(w, read, names); }
  return '';
}

const SINE_OF = /(?<!\p{L})(?:the )?((?:co)?sine|tangent) of (\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)(?: ?\^ ?(?:[−-]?\d+(?:\.\d+)?|\([−-]?\d+(?:\.\d+)?\))|[²³]))(?![\d.^(!²³])/giu;
/** The expression of a saying, or ''. read: as the page reads a text, '' when it is refused. */
export function phraseExpr(t: string, read: Read, names: readonly string[] = []): string {
  if (t.length > 120 || !/[^\d\s.,+\-×÷*/^()=]/.test(t) || /[=<>≤≥≠≈]/.test(t)) return ''; // (each side of a sign is read by itself, sides.ts: cube root of A > 7 was cbrt(A > 7))
  // (a name of the user's is no word)
  if ((t.match(/\p{L}+/gu) || []).some((w) => own(w) || names.includes(w))) return '';
  const s = t.trim().replace(/\s*[?？]$/, '').replace(/ +/g, ' '), inner = /^\((.*)\)$/.exec(s), said = amounts(s);
  let deep = 0;
  if (inner && Array.from(inner[1]!).every((c) => (deep += c === '(' ? 1 : c === ')' ? -1 : 0) >= 0)) { const e = phraseExpr(inner[1]!, read, names); return e && !e.includes(UNREAD) ? '(' + e + ')' : e; } // ((five), (half a million))
  const raised = s.replace(SINE_OF, (_, f: string, x: string) => f.toLowerCase().slice(0, 3) + '(' + x + ')'); if (raised !== s) return read(raised); // (sine of (30°)^2: the power typed as a sign is of the bracket, sin((30°)^2), as in 2.3.0; it was refused, 2.4.0)
  if (SUMS.test(s) && s.search(AND_SCALE) >= 0) return ''; // (the sum of 3 and a half million: 3.5 million, or two values)
  if (said !== s) return phraseExpr(said, read, names) || read(said);
  const e = alone(s) || ofList(s, read);
  if (e) return e;
  if (!/\d|\bans\b/.test(t) && !/media|meia|mezza|half|halb|double|twice|setengah|viertel|perempat|quart|cuart/i.test(t)) return '';
  // (R$ 10 a hora, Rp 5000, NT$ 200: the signs of money of more than one letter)
  const signed = s.replace(/(?<![\p{L}\d])([A-Z]{1,2} ?\$|\$(?:US|CA|AU|HK|NZ)|R[ps]\.?)( ?)(\d{1,15}(?:\.\d{1,9})?)(?![\d.])(?: ?元)?|(?<![\d.])(\d{1,15}(?:\.\d{1,9})?) ?([A-Z]{1,2}\$|\$ ?(?:US|CA|AU|HK|NZ)|R[ps])(?!\p{L})/gu, (all, a: string | undefined, _sp, n: string, n2: string, b: string) => { const c = SIGNS[(a || b).replace(/[. ]/g, '').replace(/^(\$)(..)$/, '$2$1')]; return c ? (n || n2) + ' ' + c : all; });
  if (signed !== s) return phraseExpr(signed, read, names) || read(signed.replace(/ x (?=\d)/g, ' × '));
  const sum = byTerms(s, read, names); if (sum) return sum;
  const few = short(s, read, names); if (few) return few;
  for (const [re, f] of RULES) { const m = re.exec(s); if (m) { const e = f(m as unknown as readonly string[], read); if (e) return e; } }
  return sayings(s, read, names) || more(s, read, names);
}
const THEN = /(?<=\p{L}) ?(?:(\+|(?<= )(?:plus|m[áa]s|mais|più|tambah)(?= )|足す|たす|加)|(?<= )(?:[-−]|minus|menos|moins|meno|kurang)(?= )|引く|減) ?/gu;
/** A saying and something more or less, $100 split 4 ways + 5, 8 hours at $15 an hour + $20: the saying first (EV-2). Not of a part or a discount, 20% off 100 dollars + 5, that may be of all of it. */
function more(s: string, read: Read, names: readonly string[]): string {
  const m = [...s.matchAll(THEN)].pop(), a = m ? s.slice(0, m.index) : '', b = m ? s.slice(m.index + m[0].length) : '';
  if (!b || /[%(の의的半倍折]|(?<!\p{L})(?:of|off|half|double|twice|del?|von|di|dari|du|aus)(?!\p{L})/u.test(a + b.replace(/^[\d.]+ ?%$/, ''))) return '';
  const [x, y] = [phraseExpr(a, read, names), read(b) || phraseExpr(b, read, names)];
  return !x || !y || / to |ʼ/.test(x + y) ? '' : '(' + x + ') ' + (m![1] ? '+' : '−') + ' ' + y;
}

// ---- English as it is said, that the tree and the engine read by the letter (EN-1): 1 acre in square feet was 1 acre × inch × square(ft), 2 and 1/2 cups the logical and, 1; 1/2 a cup half an are times a cup
const LENGTH = '(\\p{L}{2,}|m)(?![\\p{L}\\p{N}_(])', WHOLE_PART = /(?<![\p{L}\p{N}_.,^/)] ?)(\d+) and (\d{1,3})\/(\d{1,3})(?![\d.,/^])/gu, PART_OF = /(?<![\p{L}\p{N}_.,^/)] ?)\(?(\d+\/\d+|[¼-¾⅐-⅞])\)? (?:of )?(an?) (?=(\p{L}{2,}))/gu;
const AREA = new RegExp('(?<![\\p{L}_])(?:(square|sq\\.?)|cubic|cu\\.?) ' + LENGTH, 'gu');
// (180 cm in feet and inches, 100 min to hours and minutes: the answer is given in both when it is asked for in the larger)
const BOTH = new RegExp(' (?:to|in) (?:' + ['feet|foot|ft~inch(?:es)?|in', 'pounds?|lbs?~ounces?|oz', 'stones?~pounds?|lbs?', 'hours?|hrs?|h~min(?:ute)?s?', 'min(?:ute)?s?~sec(?:ond)?s?|s', 'days?~hours?', 'weeks?~days?', 'years?~months?|days?', 'months?~days?', 'yards?|yd~feet|ft', 'miles?|mi~yards?|feet|ft', 'meters?|metres?|m~cm|centimet(?:er|re)s?'].map((p) => p.replace(/^(.*)~(.*)$/, '($1),? (?:and |& ?)?(?:$2)(?:,? (?:and |& ?)?\\p{L}+)?')).join('|') + ')$', 'u');
const MANY = /^(?:how many )?((?:(?:square|cubic|sq\.?|cu\.?) )?\p{L}{2,})(?: are)?(?: there)? in (an?|one|[\d.]+) (\p{L}{2,}) ?\??$/iu, PAIRED = /^([\d.]+) ?(\p{L}{3,}) (\p{L}{3,})$/u, ROUNDED = /^(?:round(?:ed)? )?((?:[\d.#√π()+−×÷*/^ -]|pi|e|sqrt|ans)+) to (\d{1,3}) (?:decimals?|decimal places?|places|dp)$/;
const FORCE = 'L M T-2', NAMED = new Map('light year=ly|nautical mile=nmi|fluid ounce=fl_oz|metric ton=t|short ton=s_ton|long ton=l_ton|troy ounce=oz_t|watt hour=W h|kilowatt hour=kW h|megawatt hour=MW h'.split('|').map((x) => x.split('=') as [string, string])), TWO_WORDS = /(?<![\p{L}_])(light|nautical|fluid|metric|short|long|troy|(?:kilo|mega)?watt)[ -](\p{L}+)(?![\p{L}\p{N}_(])/giu;
const HEAT = /^([−-]?[\d.]+) ?([cf]) (?:to|in|into) ([cf])$/, WARM = /^([−-]?[\d.]+) ?(?:deg|degrees?|°) (?:to|in) (?:°?([CF])|(c|f)[a-z]{6,})$/i, BY_X = /(?<=[\p{L}\p{N})²³$€£¥!%°]|\d ?(?:'|"|′|″|'')) x (?=[\d$€£¥(.√∛π]|pi(?!\p{L}))/gu;
// (30 degrees 15 minutes, 30度15分20秒: the minutes of an angle; it was 30° × 15 min, 450 min·°)
const DMS = /(?<![\p{L}\p{N}_.,^])(\d+) ?(?:deg|degrees?|°) ?(?:and )?([1-5]?\d(?:\.\d+)?) ?(?:min|minutes?|arcmin|arcminutes?|′)(?: ?(?:and )?([1-5]?\d(?:\.\d+)?) ?(?:s|sec|seconds?|arcsec|arcseconds?|″))?(?![\p{L}\p{N}_(^²³/])/gu;
/** e with what English says in words written in signs; e itself when it says nothing of the kind. */
function english(e: string, t = e): string {
  if (e.length > 200 || !/ (?:and|an?|of|x|to|in|into) |^[\d.]+ ?\p{L}{3,} \p{L}{3,}$|sq|cu|light|nautical|fluid|metric|short |long |troy|watt|\d ?(?:deg|°)/u.test(e)) return e;
  const s = e;
  // (feet in a mile was 1 ft × inch × are × mile; how many days in 3 weeks; 100 usd eur, two moneys one times the other; round 3.14159 to 2 decimals, pi to 4 decimals)
  const q = MANY.exec(e), two = PAIRED.test(t.trim()) ? PAIRED.exec(e) : null, d = ROUNDED.exec(e);
  const qu = q ? q[1]!.replace(/^(?:(sq\w*\.?)|cu\w*\.?) (.+)$/u, (_, sq: string | undefined, u: string) => u + (sq ? '^2' : '^3')) : '';
  if (q && kindOf(qu) && kindOf(qu) === kindOf(q[3]!) && ![qu, q[3]!, 'in'].some((x) => own(x))) return (/^\d/.test(q[2]!) ? q[2] : '1') + ' ' + q[3] + ' to ' + qu;
  if (two && two[2]!.toLowerCase() !== two[3]!.toLowerCase() && [two[2]!, two[3]!].every((x) => (isCode(x) || kindOf(x) === '$') && !own(x))) return two[1] + ' ' + two[2] + ' to ' + two[3];
  if (d && d[1]!.split('(').length === d[1]!.split(')').length) return 'round(' + d[1] + ', ' + d[2] + ')';
  const h2 = / in (hex|bin|oct)$/i.exec(e); if (h2 && !own(h2[1]!) && /\d/.test(e)) return e.slice(0, h2.index) + ' to ' + h2[1]; // (255 in hex was 255 inches)
  e = e.replace(/(?<= )into(?= \p{L})/gu, 'to').replace(DMS, (_, a: string, b: string, c: string | undefined) => a + '° ' + b + '′' + (c ? ' ' + c + '″' : ''));
  if (!own('and')) e = e.replace(WHOLE_PART, (all, n: string, a: string, b: string) => (BigInt(a) < BigInt(b) ? '(' + n + '+' + a + '/' + b + ')' : all));
  e = e.replace(PART_OF, (all, a: string, w: string, u: string) => (kindOf(u) && !own(w) && !(w === 'an' && own('a') && own('n')) ? '(' + a + ') ' : all));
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
  if (/ x /.test(e) && !own('x') && !letterX(e) && !/[=∫#]|[^ ]x|x[^ ]|^x|x$/.test(e.replace(/exp|max|hex|"[^"]*"/g, ''))) { const y = e.replace(BY_X, (all, at: number) => { const w = /\p{L}+$/u.exec(e.slice(0, at)); return !w || /^(?:pi|π)$/.test(w[0]) || kindOf(w[0]) ? ' × ' : all; }); // (not ln x (2), max x 2)
    if (!/ x /.test(y)) e = y; }
  return e === s ? s : e;
}

// (9:15 to 17:45 was 9.25 in units of 17.75, 0.52: from one time of day to another, over midnight too)
const CLOCKS = /^(?:(?:from|von|de|desde|da|das|dalle|dari|從) ?)?(\d{1,2}:[0-5]\d) ?(?:to|until|till|bis|a|à|hasta|às|até|alle|sampai|から|부터|到) ?(\d{1,2}:[0-5]\d)(?:まで|까지)?$/i;
/**
 * 2 hours 15 dollars, el kilo 5 euros, 1時間1200円, 5000원 3킬로: a price or a product (it was 30 $·h without a word), and 5 euros 5: 5.05 or 25. In words only; 2 h 15 $ is the product that it is typed as.
 * What is given back is refused by the tree, with the two ways to write it.
 */
export function pairOf(e: string, t: string, names: readonly string[] = []): string {
  if (names.length && !noted.length) { noted = names; try { return pairOf(e, t); } finally { noted = []; } }
  const c = CLOCKS.exec(e); if (c && !own('hour')) { const [a, b] = [c[1]!, c[2]!].map((x) => Number(x.split(':')[0]) * 60 + Number(x.split(':')[1])); if (a! < 1440 && b! < 1440 && a !== b) return '(' + c[2] + (b! < a! ? ' + 24' : '') + ' − ' + c[1] + ') hour'; } // num-ok: count (minutes)
  const plain = english(e, t); if (plain !== e) return pairOf(plain, plain) || plain;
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
  const n = parse(e); if (n.k === 'refused' && n.why === 'bars') return ''; // (2 years 6 m: the tree asks, 6 months or × 6 m)
  const a = kindOf(m[2]!), b = m[4] ? kindOf(m[4]) : '';
  return (m[4] ? a && b && ((a === '$') !== (b === '$') || ((a === 'T') !== (b === 'T') && /^(?:L3?|D)$/.test(a === 'T' ? b : a) && /\p{L}{4}|[^\x00-\x7f]{2}/u.test(t))) : a === '$' && /^\d$/.test(m[3]!)) ? m[1] + ' ' + m[2] + ' ' + m[3] + (m[4] ? ' ' + m[4] : '') + UNREAD + UNREAD : '';
}

