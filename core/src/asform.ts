// QCalc 2.3.2 (AF-1): the form that an answer is asked for in, in the words of the ten languages: 255 in hex, 255 in base 2, 0.75 as a fraction, 255を2進数に, 90 graus em radianos.
// The page works out … to hex, … to base 2, … to fraction, as it does when they are typed with "to". Until then 255 in hex was 255 inches, with a line that said so, and most of the others were refused.
// (A per cent, 1/8 as a percentage, is in localwords.ts: percentAsked.)
import { isNoteChar, isTypedName } from './names.ts';
import { own } from './symbols.ts';

// (the words of a form; what says that it is a number, a value: hexadecimal number, Binärzahl)
const NO = '(?:[ -]?(?:numbers?|numerals?|notation|form|system|format))?', FORMS: readonly (readonly [string, string, string])[] = [
  ['hex', 'hex(?:adecimal|a)?' + NO + '|(?:hexadezimal|hexadécimal|esadecimale|heksadesimal|hex)(?:zahl|system)?', '(?:16|十六) ?(?:進[数數位制]?法?|진[수법]?)'],
  ['bin', '(?:binary|bin)' + NO + '|(?:binär|dual|binario|binaire|binário|biner)(?:zahl|system)?', '(?:2|二|이) ?(?:進[数數位制]?法?|진[수법]?)'],
  ['oct', '(?:octal|oct)' + NO + '|(?:oktal|ottale)(?:zahl|system)?', '(?:8|八|팔) ?(?:進[数數位制]?法?|진[수법]?)'],
  ['decimal', 'decimals?' + NO + '|(?:dezimal|décimale?|decimale|desimal)(?:zahl|system|bruch)?', '(?:10|十|십) ?(?:進[数數位制]?法?|진[수법]?)|小[数數]|소수'],
  ['fraction', 'fractions?|bruch|fracción|fracciones|frazione|fração|pecahan', '分[数數]|분수'],
  ['roman', 'romans?(?: (?:numerals?|numbers?))?|römische[nr]? (?:zahl(?:en)?|ziffern?)|números? romanos?|romanos|chiffres romains|numer[oi] roman[oi]|(?:angka )?romawi', 'ローマ数字|로마 ?숫자|羅馬數字'],
  ['rad', 'radians?|radiant(?:en|i)?|bogenmaß|radianes|radiani|radianos|radian', 'ラジアン|弧度法?|라디안|호도법']
];
const BEFORE = '(?:to|in|into|as|als|ins|zur?|en|em|a|como|come|comme|ke(?: dalam)?|dalam(?: bentuk)?|sebagai|menjadi)(?: (?:an?|the|un[aeo]?|uma?|einen?|eine[rm]?|la|el|le|o|bentuk))?';
const AFTER = '(?:に|で|へ|で(?:いくつ|何)|は|にする|に変換(?:する)?|に直す|に換算|表示|로|으로|(?:으)?로 ?(?:변환|바꾸기|표시)|表示)?', LINK = '(?:to|の|的|의|を|は|는|은|를|을|[換轉]算?成|轉換[成為]|轉[為到]?|化[成為]|變成|用|以|寫成)';
const LATIN = FORMS.map(([to, w]) => [new RegExp('\\s' + BEFORE + ' (?:' + w + ')$', 'iu'), to] as const), CJK = FORMS.map(([to, , w]) => [new RegExp('\\s*' + LINK + '\\s*(?:' + w + ')' + AFTER + '$', 'u'), to] as const);
const BASE = new RegExp('\\s' + BEFORE.replace('(?:to|', '(?:to|na|') + ' (?:base|basis) (\\d{1,2})$', 'iu'), ASKED = /^(?:convert|express|write|change|convertir|convierte|converti|converta|converter|konvertiere|ubah|konversi)\s+/i;
const TURN = /(\d|\))\s*(?:grados?|graus?|gradi|grado|degrés?|degrees?|deg|derajat|度|도)$/iu, KNOWN = new Set('ans pi π e hundred thousand million billion'.split(' '));

/** What is asked for in another form, and the form, as "to" takes it: ['255', 'hex'] of 255 in hex; null when it is not: 5 km in hex, log 8 in base 2 (a logarithm), a word that is a name of the user's. */
export function formAsked(t: string, names: readonly string[] = []): readonly [string, string] | null {
  if (t.length > 300) return null;
  const s = t.replace(/\s*[?？]$/, '');
  let m = BASE.exec(s), to = '';
  if (m) { const n = Number(m[1]); if (n < 2 || n > 36 || /lo?g|ln/i.test(s)) return null; to = 'base ' + n; }
  else for (const [re, form] of LATIN.concat(CJK)) { m = re.exec(s); if (m) { to = form; break; } }
  if (!m || (m[0].match(/\p{L}+/gu) || []).some((w) => own(w) || names.includes(w))) return null;
  let x = s.slice(0, m.index).replace(ASKED, '').trim();
  if (/ (?:to|where) |[=:]/.test(x)) return null;
  if (to === 'rad') { if (!TURN.test(x) && !/[°'"′″]$/.test(x)) return null; x = x.replace(TURN, '$1°'); }
  let i = x.length;
  while (i && isNoteChar(x[i - 1]!)) i--;
  const w = x.slice(i); // (the name it ends with, as in percentAsked)
  return (isTypedName(w) ? own(w) || names.includes(w) || KNOWN.has(w) : /(?:^|[^\p{L}\d])0x[\da-f]+$/iu.test(x) || /[\d)\]²³!%‰°'"′″]$/.test(x)) ? [x, to] : null;
}
