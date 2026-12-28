// QCalc 2.3.2 (PH-1): the sayings of everyday sums that have one reading, in the ten languages: 8 hours at $15 an hour, 20% off 100 dollars, 100 euros entre 4 personas, 時給1200円で8時間, 5000원의 30% 할인.
// Asked only for what neither the words of the languages nor the tree can read, so that no answer of before is changed. The text is written another way with the signs × ÷ + −, and its parts are read as all else is.
import { own } from './symbols.ts';
import { kindOf } from './localwords.ts';
import { enNumber, jaNumber, NUMBER_WORD } from './spoken.ts';
import { eitherScale } from './spellings.ts';
import { isCode } from './unitcase.ts';
import { meantTo, parse, parts, UNREAD } from './tree.ts';
import type { Tree } from './tree.ts';
import { typedText } from './typed.ts';
import { measureOf } from './measures.ts';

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
const tree = (t: string): Tree | null => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? null : n; }, measure = (t: string): string | null => { const n = tree(t); return n && measureOf(n); };
/** X with something taken off or put on: X is read alone first. */
const change = (x: string, sign: string, by: string, read: Read): string => { const v = read(x), n = v ? tree(v) : null; return n ? (n.k === 'to' ? '(' + typedText(n.x) + ') ' + sign + ' ' + by + ' to ' + n.to : '(' + v + ') ' + sign + ' ' + by) : ''; }; // (twice 5 ft in cm: what is converted is the whole of it)
const clock = (n: string, h: string): string => (/^\d+$/.test(n) ? n + ' ' + h + ' + 30 min' : '');

const SIGNS: Readonly<Record<string, string>> = { R$: 'BRL', US$: 'USD', NT$: 'TWD', HK$: 'HKD', A$: 'AUD', AU$: 'AUD', C$: 'CAD', CA$: 'CAD', S$: 'SGD', NZ$: 'NZD', MX$: 'MXN', Rp: 'IDR', Rs: 'INR' };

// ---- amounts with a part: half a million, two and a half million, 2 million and a half (VO-9: it was 2000000.5), fifty dozen, two and three quarters
const PART = '(?:(?:an? +|one +)(half|quarter)|three +(quarters))', SIZE = '(hundred|thousand|million|billion|trillion|dozen)', STOP = '(?![\\p{L}\\d_(])', BEGIN = '(?<![\\p{L}\\p{N}_.,]|\\d )';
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
  // 半ダース, 1ダース半, 一打半, 一個半小時, 반 다스; 백오십만, 이천 원
  t = t.replace(/[〇一二兩三四五六七八九十百]+(?=(?:ダース|打|個)半)/g, (n) => jaNumber(n.replace(/兩/g, '二')) || n).replace(/(\d+)(ダース|打|日|年|週間|[かヶ]月|個月|天| ?다스| ?일| ?년)(?:間)? ?[半반](?![\p{L}\d])/gu, '$1.5$2').replace(/(\d+)個半(?=月)/g, '$1.5個').replace(/(?<![\d.\p{L}])[半반] ?(ダース|打|다스|日|年|時間|시간|個?小時|個月|天)(?!\d)/gu, (_, u: string) => '0.5' + u.replace('個小時', '小時'));
  return t.replace(/(?<![가-힣\d]|[)¼-¾⅐-⅞] ?)[일이삼사오육칠팔구십백천만억조]*[십백천만억조][일이삼사오육칠팔구]?(?=$|[^가-힣]|(?:원|을|를|의|과|와|에|으로|로|명|개|달러|유로)(?![가-힣]*[일이삼사오육칠팔구십백천만억조]))/g, (n) => jaNumber(Array.from(n.replace(/^(?=[만억조])/, '일'), (c) => '一二三四五六七八九十百千万億兆'['일이삼사오육칠팔구십백천만억조'.indexOf(c)]).join('')) || n);
}
/** A number in words alone: one million two hundred thousand, 百五十万. */
const alone = (t: string): string => (new RegExp('^' + NUMBER_WORD + '(?:[ -]+(?:and +)?' + NUMBER_WORD + ')*$', 'i').test(t) ? enNumber(t) : /^[〇一二三四五六七八九十百千万億兆]{2,}$/.test(t) ? jaNumber(t) : '');

// (un cuarto de hora is 0.25 hours; un cuarto de -5 was 0.25 − 5, DW-3; viertel 8 is a time in German: not read)
const part = (v: string, x: string, apart = /^[\p{L}\d]/u): string => v + (apart.test(x) ? ' ' : ' × ') + x;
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

const OFF = '(?:off(?: of)?|discount on|de descuento (?:de|en|sobre|a)|de desconto (?:em|de|sobre)|de (?:remise|réduction|rabais) sur|(?:rabatt|nachlass) auf|di sconto su)';
/** Is a saying that comes before its amount in x: twice 3, half of 10, 20% off 100? */
const LEADS = new RegExp('^(?:(?:twice|double|half of|(?:an? |un )?' + PCT + ' ' + OFF + '|diskon ' + PCT + ' dari) )', 'i');
/** t cut at each place of at (y) that is in no bracket and in no text "…": what stands between, and the signs. */
function cut(t: string, at: RegExp): [string[], string[]] {
  const part = [''], sign: string[] = [];
  for (let i = 0, deep = 0, text = false; i < t.length;) {
    const c = t[i]!;
    if (c === '"') text = !text; else if (!text) deep += /[([{]/.test(c) ? 1 : /[)\]}]/.test(c) ? -1 : 0;
    at.lastIndex = i;
    const m = !text && !deep && at.exec(t);
    if (m) { sign.push(m[0]); part.push(''); i += m[0].length; } else { part[part.length - 1] += c; i++; }
  }
  return [part, sign];
}
const TERM = / (?:[-+−]|plus|minus) /iy;
/** Such a saying is of the first term after it (DF-3), as in the other languages (la mitad de 10 - 3 is 2): twice 3 + 1 was (3 + 1) × 2 = 8, half of 10 - 3 was 3.5. One that comes after them is of all: $80 + $20 split 4 ways. */
function byTerms(t: string, read: Read, names: readonly string[]): string {
  const [term, sign] = cut(t, TERM);
  if (!sign.length || !term.some((x) => LEADS.test(x))) return '';
  const out = term.map((x, i) => { const e = (LEADS.test(x) && phraseExpr(x, read, names)) || read(x) || phraseExpr(x, read, names); return i && /[+−-]/.test(e) ? '(' + e + ')' : e; }); // (5 + 20% off 100: the per cent is of the 100)
  return out.every((x) => x) ? out.map((x, i) => x + (sign[i] ? (/[-−m]/i.test(sign[i]!) ? ' − ' : ' + ') : '')).join('') : '';
}
const RULES: readonly Rule[] = [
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
  // $100 split 4 ways, 100 euros entre 4 personas
  rule(X + ' (?:split|shared|divided) (?:(?:between|among|by) )?(\\d+)(?: ' + PEOPLE + ')?', (m, read) => change(m[1]!, '÷', m[2]!, read)),
  rule(X + ' (?:entre|dividido (?:por|entre)|divisé par|(?:geteilt )?durch|diviso(?: per)?|dibagi) (\\d+) ' + PEOPLE, (m, read) => change(m[1]!, '÷', m[2]!, read)),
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
  const signed = s.replace(/(?<![\p{L}\d])([A-Z]{1,2} ?\$|\$(?:US|CA|AU|HK|NZ)|R[ps]\.?)( ?)(\d{1,15}(?:\.\d{1,9})?)(?![\d.])(?: ?元)?|(?<![\d.])(\d{1,15}(?:\.\d{1,9})?) ?([A-Z]{1,2}\$|\$ ?(?:US|CA|AU|HK|NZ)|R[ps])(?!\p{L})/gu, (all, a: string | undefined, _sp, n: string, n2: string, b: string) => { const c = SIGNS[(a || b).replace(/[. ]/g, '').replace(/^(\$)(..)$/, '$2$1')]; return c ? (n || n2) + ' ' + c : all; });
  if (signed !== s) return phraseExpr(signed, read, names) || read(signed.replace(/ x (?=\d)/g, ' × '));
  const sum = byTerms(s, read, names); if (sum) return sum;
  for (const [re, f] of RULES) { const m = re.exec(s); if (m) { const e = f(m as unknown as readonly string[], read); if (e) return e; } }
  return '';
}

/**
 * 2 hours 15 dollars, el kilo 5 euros, 1時間1200円, 5000원 3킬로: a price or a product (it was 30 $·h without a word), and 5 euros 5: 5.05 or 25. In words only; 2 h 15 $ is the product that it is typed as.
 * What is given back is refused by the tree, with the two ways to write it.
 */
export function pairOf(e: string, t: string): string {
  if (!/\p{L}{3}|[ぁ-んァ-ヶ一-龠가-힣]/u.test(t) || t.length > 60) return '';
  if (/^\s*no \d/i.test(t) && !own('no')) return 'no' + UNREAD; // (no 5 dollars was $0)
  // (3 dollars + my dollars, 5 are meters, 5 no 3 meters: mega-years, ares. In English, where no words of a language are)
  const w = /(?:^|\s)(are|my|no|all)(?=\s)/i.exec(t);
  if (w && !own(w[1]!) && (t.match(/[a-z]{4,}/gi) || []).some((u) => kindOf(u))) return w[1] + UNREAD;
  const m = /^([\d.]+) ?([\p{L}$€£¥₩₹]+) ?([\d.]+)(?: ?([\p{L}$€£¥₩₹]+))?$/u.exec(e.trim().replace(/ to \S+$/, ''));
  if (!m || /[×÷*/+−^-]/.test(t) || own(m[2]!) || (m[4] && own(m[4]))) return '';
  const a = kindOf(m[2]!), b = m[4] ? kindOf(m[4]) : '';
  return (m[4] ? a && b && (a === '$') !== (b === '$') : a === '$' && /^\d$/.test(m[3]!)) ? m[1] + ' ' + m[2] + ' ' + m[3] + (m[4] ? ' ' + m[4] : '') + UNREAD + UNREAD : '';
}

// ---- what stands on each side of = < > ≤ ≥ ≠, and what "where" gives a name, is read as it is alone (DF-2): half of x = 10 was (x = 10)/2, 20% off 100 = 80 was 0, 5 ft in cm = x was 387096 mm³
const SIGN = '(?:[=<>!]=|(?<!:)[=<>≤≥≠≈])', LAST_BEFORE = '(?=(?:(?! (?:and|or|where) )[^=<>≤≥≠≈,;])*' + SIGN + ')', PLACE = new RegExp('\\s*' + SIGN + '\\s*|\\s+where\\s+|(?:\\s+(?:and|or)\\s+|\\s*[,;]\\s*)' + LAST_BEFORE, 'yu');
// (x plus 3 equals 11, x mal 3 ist gleich 12)
const EQUALS = / (?:equals|is equal to|ist gleich|es igual a|est égal à|è uguale a|é igual a|sama dengan) (?=\S)|(?<=\S) ?(?:イコール|等於(?!多少|幾)) ?(?=\S)/gi;
/** What x is converted to, and x without it: 5 ft in cm, x to cm; x in cm beside a length (it was x · in · cm). */
function converted(x: string, other: string): readonly [string, string] | null {
  const n = tree(x), m = /^([xyz]) (?:in|a|à|en|em|para|zu|nach|ke) (\S+)$/.exec(x);
  if (n && n.k === 'to') { const u = measure(n.to), l = typedText(n.x), a = (/(?:\p{L}+|\p{Sc})$/u.exec(l) || [''])[0]!, b = n.to; return /^(?:hex|bin|oct|fraction|%)$/.test(n.to) || (u && u === (measureOf(n.x) || measure(other))) || (!!a && (isCode(b.toUpperCase()) || /^\p{Sc}$/u.test(b) || a.endsWith(b) || b.endsWith(a) || (a.length > 1 && a.slice(1) === b.slice(1))) && meantTo(l, b)) ? [l, b] : null; } // (5 V and mV, Mbit and kbit have no measure of their own; not A and T. rad to lb <= 5 stays, and is refused)
  return m && !!measure(m[2]!) && measure(m[2]!) === measure(other) ? [m[1]!, m[2]!] : null;
}
/** Is there an unknown in n, and is it an amount (x + 5 ft = 2 m), not a number of units (x ft = 30 cm)? */
const unknown = (n: Tree): boolean => (n.k === 'name' ? /^[xyz]$/.test(n.name) : parts(n).some(unknown)), amountOf = (n: Tree | null): boolean => !!n && unknown(n) && !(n.k === 'prod' && n.x.some((f) => !!measureOf(f.v))) && parts(n).every((q) => !unknown(q) || amountOf(q));
// (A min alone may be the beginning of a sentence, a minute; 10 ≠ A min has amperes)
const AMPERE = /^\s*A\s/;
/** The text with each of these places read alone by read (which gives a text back as it is, when there is nothing to read in it); t itself when it has none, or none is changed. */
export function bySides(t: string, read: Read): string {
  const s = t.replace(EQUALS, ' = '), [side, sign] = cut(s, PLACE), said = (l: readonly string[]): string => l.find((x) => x.includes(UNREAD)) || '';
  // (5 EUR 5 + 1, 2 hours 15 dollars = x: what is asked about alone is, DF-4)
  for (const x of side) if (/\d ?[\p{L}$€£¥₩₹]+ ?\d/u.test(x)) { const l = cut(x, TERM)[0]; if (l.length > 1 && said(l.map(read))) return said(l.map(read)); }
  if (!sign.some((g) => new RegExp(SIGN).test(g)) || side.some((x) => !x.trim())) return t;
  // (ten where ten = 5: a name, and no word)
  if (sign.some((g, i) => (/where/.test(g) || sign.slice(0, i).some((h) => /where/.test(h))) && /^\p{L}/u.test(side[i + 1]!) && /=/.test(sign[i + 1] || '') && read(side[i + 1]!) !== side[i + 1])) return t;
  const out = side.map((x, i) => (i && AMPERE.test(x) ? x : read(x.trim()) || x));
  if (said(out)) return said(out);
  // (a conversion before the sign is one of the answer, 5 ft = x to cm; of two amounts that are compared there is nothing to convert)
  if (new RegExp(SIGN).test(sign[0]!) && (sign.length === 1 || /where/.test(sign[1]!))) {
    const [l, r] = [out[0]!, out[1]!], a = converted(l, r), b = converted(r, l);
    if (a || b) { const [p, q, to] = [a ? a[0] : l, b ? b[0] : r, (b || a!)[1]]; out[0] = p; out[1] = q + (to !== '%' && (amountOf(tree(p)) || amountOf(tree(q))) ? ' to ' + to : ''); }
  }
  return out.some((x, i) => x !== side[i]) || s !== t ? out.map((x, i) => x + (sign[i] || '')).join('') : t;
}
/** 2 × (half of 8), max(five, 3), 2 × (1 h 5 USD): the words in brackets, each value read alone by read (DF-4). */
export function inBrackets(t: string, read: Read): string {
  if (!/\([^()]*(?:\p{L}{3}|[ぁ-んァ-ヶ一-龠가-힣]| (?:\p{L}+|@) )/u.test(t) || t.split('(').length > 50) return t;
  let out = '', from = 0, deep = 0, text = false, ask = '';
  const all = (x: string): string => { const [l, sep] = cut(x, /[,;]/y), r = l.map((v) => { const e = v.trim() && !AMPERE.test(v) && read(v.trim()); return !e || e === v.trim() ? v : e; }); ask = ask || r.find((v) => v.includes(UNREAD)) || ''; return r.map((v, i) => v + (sep[i] || '')).join(''); };
  for (let i = 0; i < t.length; i++) {
    const c = t[i]!;
    if (c === '"') text = !text;
    if (!text && c === '(' && !deep++) { out += c; from = i + 1; } else if (!text && c === ')' && deep && !--deep) out += all(t.slice(from, i)) + c; else if (!deep) out += c;
  }
  if (deep) out += all(t.slice(from));
  return ask || out;
}
