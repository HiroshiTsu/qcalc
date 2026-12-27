// QCalc 2.3.2 (PH-1): the sayings of everyday sums that have one reading, in the ten languages: 8 hours at $15 an hour, 20% off 100 dollars, 100 euros entre 4 personas, 時給1200円で8時間, 5000원의 30% 할인.
// Asked only for what neither the words of the languages nor the tree can read, so that no answer of before is changed. The text is written another way with the signs × ÷ + −, and its parts are read as all else is.
import { own } from './symbols.ts';
import { kindOf } from './localwords.ts';
import { UNREAD } from './tree.ts';

/** How a text is read: its expression, or '' when it is refused. */
export type Read = (t: string) => string;
type Rule = readonly [RegExp, (m: readonly string[], read: Read) => string];

const N = '(\\d[\\d.]*)', PCT = '(\\d[\\d.]* ?%)', END = '(?![\\p{L}\\p{N}])', X = '(\\S.*?)';
const rule = (s: string, f: Rule[1]): Rule => [new RegExp('^' + s + '$', 'iu'), f];
const PEOPLE = '(?:people|persons|friends|ways|personas|amigos|pessoas|personnes|personen|leute|persone|orang)';
const COIN = /^\(?(?:[$€£¥₩] ?)?\d[\d.]*(?: thousand| million)?(?: ?(?:[A-Z]{3}|[$€£¥₩]|dollars?|euros?|yen))?\)?(?: ?\/ ?| per )\(?([\p{L}]+)\)?$/u;

/** Amount × price for each: "8 hours", "$15 an hour". Only a price for the same kind of measure; 120 km a 60 km/h is no such thing. */
function each(amount: string, price: string, read: Read): string {
  const a = read(amount), p = read(price), u = /^[\d.]+ ?([\p{L}]+)$/u.exec(a), c = COIN.exec(p);
  // (120 km at 60 km/h: the time that it takes)
  const v = /^\(?[\d.]+ ?([\p{L}]+)(?: ?\/ ?| per )([\p{L}]+)\)?$/u.exec(p);
  if (u && v && v[1] === u[1] && kindOf(v[1]!) === 'L' && kindOf(v[2]!) === 'T') return a + ' ÷ (' + p + ')';
  if (!u || !c || !/[$€£¥₩]|[A-Z]{3}|dollar|euro|yen/.test(p)) return '';
  const k = kindOf(u[1]!);
  return u[1] === c[1] || (!!k && k === kindOf(c[1]!)) ? a + ' × ' + p : '';
}
/** X with something taken off or put on: X is read alone first. */
const change = (x: string, sign: string, by: string, read: Read): string => { const v = read(x); return v && !/ to /.test(v) ? '(' + v + ') ' + sign + ' ' + by : ''; };
const clock = (n: string, h: string): string => (/^\d+$/.test(n) ? n + ' ' + h + ' + 30 min' : '');

const SIGNS: Readonly<Record<string, string>> = { R$: 'BRL', US$: 'USD', NT$: 'TWD', HK$: 'HKD', A$: 'AUD', C$: 'CAD', S$: 'SGD', NZ$: 'NZD', MX$: 'MXN', Rp: 'IDR' };

const RULES: readonly Rule[] = [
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
  rule(X + ' (?:entre|dividido (?:por|entre)|divisé par|(?:geteilt )?durch|diviso(?: per)?|dibagi) (\\d+) ' + PEOPLE, (m, read) => change(m[1]!, '÷', m[2]!, read)),
  // half of 50 dollars, twice 15, 5 more than 10, increase 100 by 10%
  rule('half of ' + X, (m, read) => change(m[1]!, '÷', '2', read)),
  rule('(?:twice|double) ' + X, (m, read) => change(m[1]!, '×', '2', read)),
  rule(X + ' doubled', (m, read) => change(m[1]!, '×', '2', read)),
  rule(N + ' (more|less) than ' + N, (m) => m[3] + (m[2]!.toLowerCase() === 'more' ? ' + ' : ' − ') + m[1]),
  rule('(increase|decrease) ' + X + ' by ' + PCT, (m, read) => change(m[2]!, /^i/i.test(m[1]!) ? '+' : '−', m[3]!, read)),
  rule(X + ' (increased|decreased|reduced) by ' + PCT, (m, read) => change(m[1]!, /^i/i.test(m[2]!) ? '+' : '−', m[3]!, read)),
  // hora y media; 2 setengah jam; zweieinhalb Stunden
  rule('(?:hora y media|hora e meia|ora e mezza)' + END + '(.*)', (m, read) => read((/^hora y/i.test(m[0]!) ? 'una ' : /^hora/i.test(m[0]!) ? 'uma ' : 'un\'') + m[0])),
  rule('(\\d+) setengah jam(.*)', (m, read) => read(m[1] + '.5 jam' + m[2])),
  rule('(andert|zwei|drei|vier|fünf|sechs|sieben|acht)(?:einhalb|halb) ' + X, (m, read) => { const n = ['andert', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht'].indexOf(m[1]!.toLowerCase()) + 1; return read(n + '.5 ' + m[2]); }), // num-ok: count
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
  if (t.length > 120 || !/\d/.test(t) && !/media|meia|mezza|half|halb|double|twice/i.test(t) || !/[^\d\s.,+\-×÷*/^()=]/.test(t)) return '';
  // (a name of the user's is no word)
  if ((t.match(/\p{L}+/gu) || []).some((w) => own(w) || names.includes(w))) return '';
  const s = t.trim().replace(/\s*[?？]$/, '').replace(/ +/g, ' ');
  // (R$ 10 a hora, Rp 5000, NT$ 200: the signs of money of more than one letter)
  const signed = s.replace(/(?<![\p{L}\d])([A-Z]{1,2}\$|Rp\.?)( ?)(\d{1,15}(?:\.\d{1,9})?)(?![\d.])|(?<![\d.])(\d{1,15}(?:\.\d{1,9})?) ?([A-Z]{1,2}\$|Rp)(?!\p{L})/gu, (all, a: string | undefined, _sp, n: string, n2: string, b: string) => { const c = SIGNS[(a || b).replace('.', '')]; return c ? (n || n2) + ' ' + c : all; });
  if (signed !== s) return phraseExpr(signed, read, names) || read(signed.replace(/ x (?=\d)/g, ' × '));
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
  if (w && !own(w[1]!) && !/\d\s*are\s+(?:(?:to|in|and|per)(?!\p{L})|[^\s\p{L}\d])/iu.test(t) && (t.match(/[a-z]{4,}/gi) || []).some((u) => kindOf(u))) return w[1] + UNREAD;
  const m = /^([\d.]+) ?([\p{L}$€£¥₩]+) ?([\d.]+)(?: ?([\p{L}$€£¥₩]+))?$/u.exec(e.trim().replace(/ to \S+$/, ''));
  if (!m || /[×÷*/+−^-]/.test(t) || own(m[2]!) || (m[4] && own(m[4]))) return '';
  const a = kindOf(m[2]!), b = m[4] ? kindOf(m[4]) : '';
  return (m[4] ? a && b && (a === '$') !== (b === '$') : a === '$' && /^\d$/.test(m[3]!)) ? m[1] + ' ' + m[2] + ' ' + m[3] + (m[4] ? ' ' + m[4] : '') + UNREAD + UNREAD : '';
}
