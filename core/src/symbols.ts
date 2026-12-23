// QCalc core: the ledger of mathematical symbols and the reading of the symbols typed or pasted (D-054 ①, 2.2.0; the table and the
// types of plan/symbols-d054). One entry a symbol: its characters, LaTeX, field and stage, what it is for QCalc (computed by the engine,
// by the tools of sets or logic, or a symbol for writing that a calculation cannot use, with why), its names in the languages, what a
// key or a candidate types. The keys of the symbol page, the candidates by name, the replacements while typing, the reasons and the
// dictionary are made from it. The calculation stays the engine's: the text is rewritten (strings in, strings out, no JavaScript Number),
// so a number of 200,000 digits goes through as it is.
// The texts of the dictionary (what it is for, the rule, examples) are not here: they are loaded when the dictionary opens (§4).
import { BARE_NAMES, CALL_START, INFIX_NAMES, OTHER_NAMES, REST_NAMES, oneOf } from './functions.ts';
import { scan } from './lex.ts';

// ---- the languages, fields and stages ---------------------------------------------------------------------------------------------
export const LANGS = Object.freeze(['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'] as const);
export type Lang = (typeof LANGS)[number];
/** A text in the languages: English and Japanese always; the others as they are written (English when one is missing). */
export type Names = { readonly en: string; readonly ja: string } & { readonly [L in Exclude<Lang, 'en' | 'ja'>]?: string };
export const FIELDS = Object.freeze(['arith', 'relation', 'number', 'set', 'logic', 'function', 'trig', 'explog', 'calculus', 'vector', 'matrix',
  'complex', 'combinatorics', 'probability', 'geometry', 'greek', 'bracket', 'misc'] as const);
export type Field = (typeof FIELDS)[number];
/** elementary school, junior high, senior high, the first years of university, beyond */
export const STAGES = Object.freeze(['elem', 'jhs', 'hs', 'univ', 'adv'] as const);
export type Stage = (typeof STAGES)[number];

/**
 * A symbol. kind: compute (QCalc computes with it), split (its meaning differs between countries, levels or fields: QCalc takes one
 * rule and shows how it read it), notation (a symbol for writing: the calculation field says why, notes take it). via: who computes it
 * (the engine, the tool of sets, the tool of logic, or none). ins: what a key or a candidate types ('' : the first character; "()" at
 * the end: the caret goes between them). why: the reason shown when it stops a calculation (null: it does not stop one).
 */
export type Sym = {
  readonly id: string; readonly chars: readonly string[]; readonly ascii: readonly string[]; readonly latex: readonly string[];
  readonly field: Field; readonly stage: Stage; readonly kind: 'compute' | 'split' | 'notation'; readonly via: 'engine' | 'sets' | 'logic' | 'none';
  readonly ins: string; readonly name: Names; readonly reading: Names; readonly aliases: readonly string[]; readonly why: Names | null;
};

// ---- the ledger (made from plan/symbols-d054 4db7df9, with the symbols the tools of sets and logic compute) -----------------------
// (frozen, each entry with its arrays and texts: the page cannot change the ledger)
const deepFreeze = <T>(o: T): T => { if (Object(o) !== o) return o; for (const v of Object.values(o as object)) deepFreeze(v); return Object.freeze(o); };
export const SYMBOLS: readonly Sym[] = deepFreeze<readonly Sym[]>([
  { id: "plus", chars: ["+"], ascii: [], latex: ["+"], field: "arith", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "plus sign", ja: "プラス（加法の記号）", "de": "Pluszeichen", "es": "signo más", "fr": "signe plus", "it": "segno più", "pt-BR": "sinal de mais", "id": "tanda tambah", "ko": "더하기 기호", "zh-TW": "加號" }, reading: { en: "plus", ja: "たす", "de": "plus", "es": "más", "fr": "plus", "it": "più", "pt-BR": "mais", "id": "tambah", "ko": "더하기", "zh-TW": "加" }, aliases: [], why: null },
  { id: "minus", chars: ["−","-"], ascii: [], latex: ["-"], field: "arith", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "minus sign", ja: "マイナス（減法の記号）", "de": "Minuszeichen", "es": "signo menos", "fr": "signe moins", "it": "segno meno", "pt-BR": "sinal de menos", "id": "tanda kurang", "ko": "빼기 기호", "zh-TW": "減號" }, reading: { en: "minus", ja: "ひく", "de": "minus", "es": "menos", "fr": "moins", "it": "meno", "pt-BR": "menos", "id": "kurang", "ko": "빼기", "zh-TW": "減" }, aliases: [], why: null },
  { id: "times", chars: ["×","*"], ascii: [], latex: ["\\times"], field: "arith", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "multiplication sign", ja: "かける（乗法の記号）", "de": "Malzeichen", "es": "signo de multiplicación", "fr": "signe de multiplication", "it": "segno per", "pt-BR": "sinal de multiplicação", "id": "tanda kali", "ko": "곱하기 기호", "zh-TW": "乘號" }, reading: { en: "times", ja: "かける", "de": "mal", "es": "por", "fr": "fois", "it": "per", "pt-BR": "vezes", "id": "kali", "ko": "곱하기", "zh-TW": "乘" }, aliases: [], why: null },
  { id: "cdot", chars: ["·","⋅"], ascii: [], latex: ["\\cdot"], field: "arith", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "middle dot", ja: "中黒（乗法・内積の点）", "de": "Malpunkt", "es": "punto de multiplicación", "fr": "point de multiplication", "it": "punto di moltiplicazione", "pt-BR": "ponto de multiplicação", "id": "titik perkalian", "ko": "가운뎃점", "zh-TW": "乘法點" }, reading: { en: "dot", ja: "かける（ドット）", "de": "mal", "es": "por", "fr": "fois", "it": "per", "pt-BR": "vezes", "id": "kali", "ko": "곱하기", "zh-TW": "乘" }, aliases: [], why: null },
  { id: "divide", chars: ["÷"], ascii: [], latex: ["\\div"], field: "arith", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "division sign", ja: "わる（除法の記号）", "de": "Divisionszeichen", "es": "signo de división", "fr": "signe de division", "it": "segno di divisione", "pt-BR": "sinal de divisão", "id": "tanda bagi", "ko": "나누기 기호", "zh-TW": "除號" }, reading: { en: "divided by", ja: "わる", "de": "geteilt durch", "es": "dividido entre", "fr": "divisé par", "it": "diviso", "pt-BR": "dividido por", "id": "bagi", "ko": "나누기", "zh-TW": "除以" }, aliases: [], why: null },
  { id: "slash", chars: ["/"], ascii: [], latex: ["/"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "slash", ja: "スラッシュ（割り算）", "de": "Schrägstrich", "es": "barra", "fr": "barre oblique", "it": "barra", "pt-BR": "barra", "id": "garis miring", "ko": "빗금", "zh-TW": "斜線" }, reading: { en: "over", ja: "わる", "de": "durch", "es": "entre", "fr": "sur", "it": "fratto", "pt-BR": "sobre", "id": "per", "ko": "분의", "zh-TW": "分之" }, aliases: [], why: null },
  { id: "fraction", chars: ["⁄"], ascii: [], latex: ["\\frac{a}{b}"], field: "arith", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "fraction bar", ja: "分数の線", "de": "Bruchstrich", "es": "raya de fracción", "fr": "barre de fraction", "it": "linea di frazione", "pt-BR": "traço de fração", "id": "garis pecahan", "ko": "분수 막대", "zh-TW": "分數線" }, reading: { en: "over", ja: "ぶんの", "de": "durch", "es": "entre", "fr": "sur", "it": "fratto", "pt-BR": "sobre", "id": "per", "ko": "분의", "zh-TW": "分之" }, aliases: [], why: null },
  { id: "plus-minus", chars: ["±"], ascii: [], latex: ["\\pm"], field: "arith", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "plus–minus sign", ja: "プラスマイナス", "de": "Plus-Minus-Zeichen", "es": "signo más-menos", "fr": "signe plus ou moins", "it": "segno più o meno", "pt-BR": "sinal de mais ou menos", "id": "tanda plus-minus", "ko": "플러스마이너스 기호", "zh-TW": "正負號" }, reading: { en: "plus or minus", ja: "ぷらすまいなす", "de": "plus minus", "es": "más menos", "fr": "plus ou moins", "it": "più o meno", "pt-BR": "mais ou menos", "id": "plus minus", "ko": "플러스마이너스", "zh-TW": "正負" }, aliases: [], why: null },
  { id: "minus-plus", chars: ["∓"], ascii: [], latex: ["\\mp"], field: "arith", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "minus–plus sign", ja: "マイナスプラス", "de": "Minus-Plus-Zeichen", "es": "signo menos-más", "fr": "signe moins ou plus", "it": "segno meno o più", "pt-BR": "sinal de menos ou mais", "id": "tanda minus-plus", "ko": "마이너스플러스 기호", "zh-TW": "負正號" }, reading: { en: "minus or plus", ja: "まいなすぷらす", "de": "minus plus", "es": "menos más", "fr": "moins ou plus", "it": "meno o più", "pt-BR": "menos ou mais", "id": "minus plus", "ko": "마이너스플러스", "zh-TW": "負正" }, aliases: [], why: { en: "It only has a meaning paired with a ± in the same formula.", ja: "同じ式の ± と組になって初めて意味をもつ。", de: "Es hat nur zusammen mit einem ± in derselben Formel eine Bedeutung.", es: "Solo tiene sentido junto con un ± en la misma fórmula.", fr: "Il n’a de sens qu’associé à un ± dans la même formule.", it: "Ha senso solo insieme a un ± nella stessa formula.", 'pt-BR': "Só tem sentido junto com um ± na mesma fórmula.", id: "Hanya bermakna jika berpasangan dengan ± dalam rumus yang sama.", ko: "같은 식의 ±와 짝을 이룰 때만 뜻이 있습니다.", 'zh-TW': "只有與同一式子中的 ± 成對時才有意義。" } },
  { id: "percent", chars: ["%"], ascii: [], latex: ["\\%"], field: "arith", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "percent sign", ja: "パーセント", "de": "Prozentzeichen", "es": "signo de porcentaje", "fr": "signe pour cent", "it": "segno di percentuale", "pt-BR": "sinal de porcentagem", "id": "tanda persen", "ko": "퍼센트 기호", "zh-TW": "百分號" }, reading: { en: "percent", ja: "ぱーせんと", "de": "Prozent", "es": "por ciento", "fr": "pour cent", "it": "per cento", "pt-BR": "por cento", "id": "persen", "ko": "퍼센트", "zh-TW": "百分之" }, aliases: [], why: null },
  { id: "permille", chars: ["‰"], ascii: [], latex: ["\\permil"], field: "arith", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "per mille sign", ja: "パーミル", "de": "Promillezeichen", "es": "signo de por mil", "fr": "signe pour mille", "it": "segno di per mille", "pt-BR": "sinal de por mil", "id": "tanda permil", "ko": "퍼밀 기호", "zh-TW": "千分號" }, reading: { en: "per mille", ja: "ぱーみる", "de": "Promille", "es": "por mil", "fr": "pour mille", "it": "per mille", "pt-BR": "por mil", "id": "permil", "ko": "퍼밀", "zh-TW": "千分之" }, aliases: [], why: null },
  { id: "power", chars: ["^"], ascii: [], latex: ["^{}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "power (exponent)", ja: "べき乗", "de": "Potenz (Exponent)", "es": "potencia (exponente)", "fr": "puissance (exposant)", "it": "potenza (esponente)", "pt-BR": "potência (expoente)", "id": "pangkat (eksponen)", "ko": "거듭제곱 (지수)", "zh-TW": "乘方（指數）" }, reading: { en: "to the power of", ja: "の…じょう", "de": "hoch", "es": "elevado a", "fr": "puissance", "it": "elevato a", "pt-BR": "elevado a", "id": "pangkat", "ko": "의 거듭제곱", "zh-TW": "的次方" }, aliases: [], why: null },
  { id: "squared", chars: ["²"], ascii: [], latex: ["^{2}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "superscript two (squared)", ja: "2 乗（上付きの 2）", "de": "hochgestellte Zwei (Quadrat)", "es": "dos en superíndice (al cuadrado)", "fr": "deux en exposant (au carré)", "it": "due in apice (al quadrato)", "pt-BR": "dois sobrescrito (ao quadrado)", "id": "angka dua di atas (kuadrat)", "ko": "위첨자 2 (제곱)", "zh-TW": "上標 2（平方）" }, reading: { en: "squared", ja: "にじょう", "de": "Quadrat", "es": "al cuadrado", "fr": "au carré", "it": "al quadrato", "pt-BR": "ao quadrado", "id": "kuadrat", "ko": "제곱", "zh-TW": "平方" }, aliases: [], why: null },
  { id: "cubed", chars: ["³"], ascii: [], latex: ["^{3}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "superscript three (cubed)", ja: "3 乗（上付きの 3）", "de": "hochgestellte Drei (Kubik)", "es": "tres en superíndice (al cubo)", "fr": "trois en exposant (au cube)", "it": "tre in apice (al cubo)", "pt-BR": "três sobrescrito (ao cubo)", "id": "angka tiga di atas (kubik)", "ko": "위첨자 3 (세제곱)", "zh-TW": "上標 3（立方）" }, reading: { en: "cubed", ja: "さんじょう", "de": "hoch drei", "es": "al cubo", "fr": "au cube", "it": "al cubo", "pt-BR": "ao cubo", "id": "pangkat tiga", "ko": "세제곱", "zh-TW": "立方" }, aliases: [], why: null },
  { id: "superscript", chars: ["⁰","¹","⁴","⁵","⁶","⁷","⁸","⁹","⁻","ⁿ"], ascii: [], latex: ["^{}"], field: "arith", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "superscript digits", ja: "上付きの数字", "de": "hochgestellte Ziffern", "es": "dígitos en superíndice", "fr": "chiffres en exposant", "it": "cifre in apice", "pt-BR": "dígitos sobrescritos", "id": "angka superskrip", "ko": "위첨자 숫자", "zh-TW": "上標數字" }, reading: { en: "to the power", ja: "じょう", "de": "hoch", "es": "elevado a", "fr": "puissance", "it": "elevato a", "pt-BR": "elevado a", "id": "pangkat", "ko": "거듭제곱", "zh-TW": "次方" }, aliases: [], why: null },
  { id: "sqrt", chars: ["√"], ascii: [], latex: ["\\sqrt{}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "square root", ja: "平方根（ルート）", "de": "Quadratwurzel", "es": "raíz cuadrada", "fr": "racine carrée", "it": "radice quadrata", "pt-BR": "raiz quadrada", "id": "akar kuadrat", "ko": "제곱근", "zh-TW": "平方根" }, reading: { en: "square root of", ja: "ルート", "de": "Wurzel aus", "es": "raíz cuadrada de", "fr": "racine carrée de", "it": "radice quadrata di", "pt-BR": "raiz quadrada de", "id": "akar kuadrat dari", "ko": "루트", "zh-TW": "根號" }, aliases: [], why: null },
  { id: "cbrt", chars: ["∛"], ascii: [], latex: ["\\sqrt[3]{}"], field: "arith", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "cube root", ja: "3 乗根", "de": "Kubikwurzel", "es": "raíz cúbica", "fr": "racine cubique", "it": "radice cubica", "pt-BR": "raiz cúbica", "id": "akar pangkat tiga", "ko": "세제곱근", "zh-TW": "立方根" }, reading: { en: "cube root of", ja: "さんじょうこん", "de": "dritte Wurzel aus", "es": "raíz cúbica de", "fr": "racine cubique de", "it": "radice cubica di", "pt-BR": "raiz cúbica de", "id": "akar pangkat tiga dari", "ko": "세제곱근", "zh-TW": "立方根" }, aliases: [], why: null },
  { id: "fourth-root", chars: ["∜"], ascii: [], latex: ["\\sqrt[4]{}"], field: "arith", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "fourth root", ja: "4 乗根", "de": "vierte Wurzel", "es": "raíz cuarta", "fr": "racine quatrième", "it": "radice quarta", "pt-BR": "raiz quarta", "id": "akar pangkat empat", "ko": "네제곱근", "zh-TW": "四次方根" }, reading: { en: "fourth root of", ja: "よんじょうこん", "de": "vierte Wurzel aus", "es": "raíz cuarta de", "fr": "racine quatrième de", "it": "radice quarta di", "pt-BR": "raiz quarta de", "id": "akar pangkat empat dari", "ko": "네제곱근", "zh-TW": "四次方根" }, aliases: [], why: null },
  { id: "factorial", chars: ["!"], ascii: [], latex: ["!"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "factorial", ja: "階乗", "de": "Fakultät", "es": "factorial", "fr": "factorielle", "it": "fattoriale", "pt-BR": "fatorial", "id": "faktorial", "ko": "계승", "zh-TW": "階乘" }, reading: { en: "factorial", ja: "かいじょう", "de": "Fakultät", "es": "factorial", "fr": "factorielle", "it": "fattoriale", "pt-BR": "fatorial", "id": "faktorial", "ko": "팩토리얼", "zh-TW": "階乘" }, aliases: [], why: null },
  { id: "double-factorial", chars: ["‼"], ascii: [], latex: ["!!"], field: "combinatorics", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "double factorial", ja: "二重階乗", "de": "Doppelfakultät", "es": "doble factorial", "fr": "double factorielle", "it": "doppio fattoriale", "pt-BR": "fatorial duplo", "id": "faktorial ganda", "ko": "이중 계승", "zh-TW": "雙階乘" }, reading: { en: "double factorial", ja: "にじゅうかいじょう", "de": "Doppelfakultät", "es": "doble factorial", "fr": "double factorielle", "it": "doppio fattoriale", "pt-BR": "fatorial duplo", "id": "faktorial ganda", "ko": "더블 팩토리얼", "zh-TW": "雙階乘" }, aliases: [], why: null },
  { id: "abs", chars: ["|"], ascii: [], latex: ["\\left|\\right|"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "absolute value", ja: "絶対値", "de": "Betrag", "es": "valor absoluto", "fr": "valeur absolue", "it": "valore assoluto", "pt-BR": "valor absoluto", "id": "nilai mutlak", "ko": "절댓값", "zh-TW": "絕對值" }, reading: { en: "absolute value of", ja: "ぜったいち", "de": "Betrag von", "es": "valor absoluto de", "fr": "valeur absolue de", "it": "valore assoluto di", "pt-BR": "valor absoluto de", "id": "nilai mutlak dari", "ko": "절댓값", "zh-TW": "的絕對值" }, aliases: [], why: null },
  { id: "floor", chars: ["⌊","⌋"], ascii: [], latex: ["\\lfloor\\rfloor"], field: "function", stage: "univ", kind: "split", via: "engine", ins: "",
    name: { en: "floor", ja: "床関数（切り捨て）", "de": "Abrundung (Gauß-Klammer)", "es": "parte entera (suelo)", "fr": "partie entière (plancher)", "it": "parte intera (pavimento)", "pt-BR": "piso (parte inteira)", "id": "pembulatan ke bawah", "ko": "내림 (바닥 함수)", "zh-TW": "下取整（地板函數）" }, reading: { en: "floor of", ja: "ゆかかんすう", "de": "abgerundet", "es": "suelo de", "fr": "partie entière de", "it": "parte intera di", "pt-BR": "piso de", "id": "pembulatan ke bawah dari", "ko": "내림", "zh-TW": "下取整" }, aliases: [], why: null },
  { id: "ceil", chars: ["⌈","⌉"], ascii: [], latex: ["\\lceil\\rceil"], field: "function", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "ceiling", ja: "天井関数（切り上げ）", "de": "Aufrundung", "es": "techo", "fr": "plafond", "it": "soffitto", "pt-BR": "teto", "id": "pembulatan ke atas", "ko": "올림 (천장 함수)", "zh-TW": "上取整（天花板函數）" }, reading: { en: "ceiling of", ja: "てんじょうかんすう", "de": "aufgerundet", "es": "techo de", "fr": "plafond de", "it": "soffitto di", "pt-BR": "teto de", "id": "pembulatan ke atas dari", "ko": "올림", "zh-TW": "上取整" }, aliases: [], why: null },
  { id: "mod", chars: ["mod"], ascii: [], latex: ["\\bmod"], field: "arith", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "modulo", ja: "剰余（mod）", "de": "Modulo", "es": "módulo", "fr": "modulo", "it": "modulo", "pt-BR": "módulo", "id": "modulo", "ko": "나머지 연산", "zh-TW": "取餘數" }, reading: { en: "mod", ja: "もっど", "de": "modulo", "es": "módulo", "fr": "modulo", "it": "modulo", "pt-BR": "módulo", "id": "modulo", "ko": "모드", "zh-TW": "模" }, aliases: [], why: null },
  { id: "decimal-mark", chars: [".",","], ascii: [], latex: [".","{,}"], field: "number", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "decimal mark", ja: "小数点", "de": "Dezimaltrennzeichen", "es": "separador decimal", "fr": "séparateur décimal", "it": "separatore decimale", "pt-BR": "separador decimal", "id": "pemisah desimal", "ko": "소수점", "zh-TW": "小數點" }, reading: { en: "point", ja: "てん", "de": "Komma", "es": "coma", "fr": "virgule", "it": "virgola", "pt-BR": "vírgula", "id": "koma", "ko": "점", "zh-TW": "點" }, aliases: [], why: null },
  { id: "e-notation", chars: ["E","ᴇ"], ascii: [], latex: ["\\times10^{}"], field: "number", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "scientific notation", ja: "指数表記（E）", "de": "wissenschaftliche Schreibweise", "es": "notación científica", "fr": "notation scientifique", "it": "notazione scientifica", "pt-BR": "notação científica", "id": "notasi ilmiah", "ko": "과학적 표기법", "zh-TW": "科學記號" }, reading: { en: "times ten to the", ja: "かける 10 の", "de": "mal zehn hoch", "es": "por diez elevado a", "fr": "fois dix puissance", "it": "per dieci alla", "pt-BR": "vezes dez elevado a", "id": "kali sepuluh pangkat", "ko": "곱하기 10의 거듭제곱", "zh-TW": "乘以十的次方" }, aliases: [], why: null },
  { id: "equals", chars: ["="], ascii: [], latex: ["="], field: "relation", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "equals sign", ja: "等号", "de": "Gleichheitszeichen", "es": "signo igual", "fr": "signe égal", "it": "segno di uguale", "pt-BR": "sinal de igual", "id": "tanda sama dengan", "ko": "등호", "zh-TW": "等號" }, reading: { en: "equals", ja: "いこーる", "de": "gleich", "es": "igual a", "fr": "égale", "it": "uguale", "pt-BR": "igual a", "id": "sama dengan", "ko": "같다", "zh-TW": "等於" }, aliases: [], why: null },
  { id: "neq", chars: ["≠"], ascii: ["!="], latex: ["\\neq","\\ne"], field: "relation", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "not equal to", ja: "等しくない", "de": "Ungleichheitszeichen", "es": "distinto de", "fr": "différent de", "it": "diverso da", "pt-BR": "diferente de", "id": "tidak sama dengan", "ko": "같지 않음", "zh-TW": "不等號" }, reading: { en: "is not equal to", ja: "のっといこーる", "de": "ungleich", "es": "es distinto de", "fr": "est différent de", "it": "è diverso da", "pt-BR": "é diferente de", "id": "tidak sama dengan", "ko": "같지 않다", "zh-TW": "不等於" }, aliases: [], why: null },
  { id: "approx", chars: ["≈","≒"], ascii: [], latex: ["\\approx"], field: "relation", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "approximately equal to", ja: "ほぼ等しい", "de": "ungefähr gleich", "es": "aproximadamente igual", "fr": "environ égal à", "it": "circa uguale", "pt-BR": "aproximadamente igual", "id": "kira-kira sama dengan", "ko": "근삿값 기호", "zh-TW": "約等號" }, reading: { en: "is approximately", ja: "にありーいこーる", "de": "ungefähr gleich", "es": "es aproximadamente", "fr": "est environ égal à", "it": "è circa uguale a", "pt-BR": "é aproximadamente", "id": "kira-kira", "ko": "거의 같다", "zh-TW": "約等於" }, aliases: [], why: { en: "\"Close\" has no exact test. QCalc writes ≈ before an answer that is rounded; in the field it is not a comparison.", ja: "「近い」には決まった判定がない。QCalc は丸めた答えの前に ≈ を書く。入力欄では比較にならない。", de: "„Ungefähr gleich“ lässt sich nicht genau prüfen. QCalc schreibt ≈ vor ein gerundetes Ergebnis; im Eingabefeld ist es kein Vergleich.", es: "«Aproximadamente» no tiene una prueba exacta. QCalc escribe ≈ delante de un resultado redondeado; en el campo no es una comparación.", fr: "« Environ égal » n’a pas de test exact. QCalc écrit ≈ devant un résultat arrondi ; dans le champ, ce n’est pas une comparaison.", it: "«Circa uguale» non ha una verifica esatta. QCalc scrive ≈ davanti a un risultato arrotondato; nel campo non è un confronto.", 'pt-BR': "“Aproximadamente” não tem um teste exato. O QCalc escreve ≈ antes de um resultado arredondado; no campo, não é uma comparação.", id: "“Kira-kira sama” tidak punya uji yang pasti. QCalc menulis ≈ di depan jawaban yang dibulatkan; di kolom input ini bukan perbandingan.", ko: "‘거의 같다’는 정확히 판정할 수 없습니다. QCalc는 반올림한 답 앞에 ≈를 씁니다. 입력란에서는 비교가 아닙니다.", 'zh-TW': "「約等於」沒有確定的判定。QCalc 在四捨五入的答案前寫 ≈；在輸入欄中它不是比較。" } },
  { id: "identical", chars: ["≡"], ascii: [], latex: ["\\equiv"], field: "relation", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "identical to", ja: "恒等・合同", "de": "identisch", "es": "idéntico a", "fr": "identique à", "it": "identico a", "pt-BR": "idêntico a", "id": "identik dengan", "ko": "항등 기호", "zh-TW": "恆等號" }, reading: { en: "is identical to", ja: "ごうどう", "de": "identisch gleich", "es": "es idéntico a", "fr": "est identique à", "it": "è identico a", "pt-BR": "é idêntico a", "id": "identik dengan", "ko": "항등이다", "zh-TW": "恆等於" }, aliases: [], why: { en: "Its three meanings are statements, not values.", ja: "3 つの意味はどれも主張で、値ではない。", de: "Seine drei Bedeutungen sind Aussagen, keine Werte.", es: "Sus tres significados son afirmaciones, no valores.", fr: "Ses trois sens sont des affirmations, pas des valeurs.", it: "I suoi tre significati sono affermazioni, non valori.", 'pt-BR': "Seus três significados são afirmações, não valores.", id: "Ketiga artinya adalah pernyataan, bukan nilai.", ko: "세 가지 뜻 모두 주장이며 값이 아닙니다.", 'zh-TW': "它的三種意思都是敘述，不是值。" } },
  { id: "less", chars: ["<"], ascii: [], latex: ["<"], field: "relation", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "less than", ja: "小なり", "de": "kleiner als", "es": "menor que", "fr": "inférieur à", "it": "minore di", "pt-BR": "menor que", "id": "kurang dari", "ko": "보다 작다", "zh-TW": "小於" }, reading: { en: "is less than", ja: "しょうなり", "de": "kleiner als", "es": "es menor que", "fr": "est inférieur à", "it": "è minore di", "pt-BR": "é menor que", "id": "kurang dari", "ko": "보다 작다", "zh-TW": "小於" }, aliases: [], why: null },
  { id: "greater", chars: [">"], ascii: [], latex: [">"], field: "relation", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "greater than", ja: "大なり", "de": "größer als", "es": "mayor que", "fr": "supérieur à", "it": "maggiore di", "pt-BR": "maior que", "id": "lebih dari", "ko": "보다 크다", "zh-TW": "大於" }, reading: { en: "is greater than", ja: "だいなり", "de": "größer als", "es": "es mayor que", "fr": "est supérieur à", "it": "è maggiore di", "pt-BR": "é maior que", "id": "lebih dari", "ko": "보다 크다", "zh-TW": "大於" }, aliases: [], why: null },
  { id: "le", chars: ["≤","≦"], ascii: ["<="], latex: ["\\leq","\\le","\\leqq"], field: "relation", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "less than or equal to", ja: "小なりイコール", "de": "kleiner oder gleich", "es": "menor o igual que", "fr": "inférieur ou égal à", "it": "minore o uguale a", "pt-BR": "menor ou igual a", "id": "kurang dari atau sama dengan", "ko": "작거나 같다", "zh-TW": "小於或等於" }, reading: { en: "is at most", ja: "しょうなりいこーる", "de": "kleiner gleich", "es": "es menor o igual que", "fr": "est inférieur ou égal à", "it": "è minore o uguale a", "pt-BR": "é menor ou igual a", "id": "paling banyak", "ko": "이하", "zh-TW": "小於等於" }, aliases: [], why: null },
  { id: "ge", chars: ["≥","≧"], ascii: [">="], latex: ["\\geq","\\ge","\\geqq"], field: "relation", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "greater than or equal to", ja: "大なりイコール", "de": "größer oder gleich", "es": "mayor o igual que", "fr": "supérieur ou égal à", "it": "maggiore o uguale a", "pt-BR": "maior ou igual a", "id": "lebih dari atau sama dengan", "ko": "크거나 같다", "zh-TW": "大於或等於" }, reading: { en: "is at least", ja: "だいなりいこーる", "de": "größer gleich", "es": "es mayor o igual que", "fr": "est supérieur ou égal à", "it": "è maggiore o uguale a", "pt-BR": "é maior ou igual a", "id": "paling sedikit", "ko": "이상", "zh-TW": "大於等於" }, aliases: [], why: null },
  { id: "much-less", chars: ["≪"], ascii: [], latex: ["\\ll"], field: "relation", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "much less than", ja: "非常に小さい", "de": "sehr viel kleiner als", "es": "mucho menor que", "fr": "très inférieur à", "it": "molto minore di", "pt-BR": "muito menor que", "id": "jauh lebih kecil dari", "ko": "훨씬 작다", "zh-TW": "遠小於" }, reading: { en: "is much less than", ja: "ひじょうにちいさい", "de": "sehr viel kleiner als", "es": "es mucho menor que", "fr": "est très inférieur à", "it": "è molto minore di", "pt-BR": "é muito menor que", "id": "jauh lebih kecil dari", "ko": "훨씬 작다", "zh-TW": "遠小於" }, aliases: [], why: { en: "\"Much\" has no exact test.", ja: "「非常に」には決まった判定がない。", de: "„Sehr viel“ lässt sich nicht genau prüfen.", es: "«Mucho» no tiene una prueba exacta.", fr: "« Beaucoup » n’a pas de test exact.", it: "«Molto» non ha una verifica esatta.", 'pt-BR': "“Muito” não tem um teste exato.", id: "“Jauh” tidak punya uji yang pasti.", ko: "‘매우’는 정확히 판정할 수 없습니다.", 'zh-TW': "「遠大於、遠小於」沒有確定的判定。" } },
  { id: "much-greater", chars: ["≫"], ascii: [], latex: ["\\gg"], field: "relation", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "much greater than", ja: "非常に大きい", "de": "sehr viel größer als", "es": "mucho mayor que", "fr": "très supérieur à", "it": "molto maggiore di", "pt-BR": "muito maior que", "id": "jauh lebih besar dari", "ko": "훨씬 크다", "zh-TW": "遠大於" }, reading: { en: "is much greater than", ja: "ひじょうにおおきい", "de": "sehr viel größer als", "es": "es mucho mayor que", "fr": "est très supérieur à", "it": "è molto maggiore di", "pt-BR": "é muito maior que", "id": "jauh lebih besar dari", "ko": "훨씬 크다", "zh-TW": "遠大於" }, aliases: [], why: { en: "\"Much\" has no exact test.", ja: "「非常に」には決まった判定がない。", de: "„Sehr viel“ lässt sich nicht genau prüfen.", es: "«Mucho» no tiene una prueba exacta.", fr: "« Beaucoup » n’a pas de test exact.", it: "«Molto» non ha una verifica esatta.", 'pt-BR': "“Muito” não tem um teste exato.", id: "“Jauh” tidak punya uji yang pasti.", ko: "‘매우’는 정확히 판정할 수 없습니다.", 'zh-TW': "「遠大於、遠小於」沒有確定的判定。" } },
  { id: "propto", chars: ["∝"], ascii: [], latex: ["\\propto"], field: "relation", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "proportional to", ja: "比例", "de": "proportional zu", "es": "proporcional a", "fr": "proportionnel à", "it": "proporzionale a", "pt-BR": "proporcional a", "id": "sebanding dengan", "ko": "비례", "zh-TW": "正比於" }, reading: { en: "is proportional to", ja: "ひれいする", "de": "proportional zu", "es": "es proporcional a", "fr": "est proportionnel à", "it": "è proporzionale a", "pt-BR": "é proporcional a", "id": "sebanding dengan", "ko": "비례한다", "zh-TW": "正比於" }, aliases: [], why: { en: "It states a relation with an unknown constant.", ja: "未知の定数を含む関係の主張。", de: "Es beschreibt eine Beziehung mit einer unbekannten Konstante.", es: "Expresa una relación con una constante desconocida.", fr: "Il exprime une relation avec une constante inconnue.", it: "Esprime una relazione con una costante sconosciuta.", 'pt-BR': "Expressa uma relação com uma constante desconhecida.", id: "Menyatakan hubungan dengan konstanta yang tidak diketahui.", ko: "알 수 없는 상수를 포함한 관계를 나타냅니다.", 'zh-TW': "表示含有未知常數的關係。" } },
  { id: "def-equal", chars: ["≔"], ascii: [], latex: ["\\coloneqq",":="], field: "relation", stage: "univ", kind: "split", via: "engine", ins: "",
    name: { en: "defined as", ja: "定義", "de": "definiert als", "es": "definido como", "fr": "défini comme", "it": "definito come", "pt-BR": "definido como", "id": "didefinisikan sebagai", "ko": "정의", "zh-TW": "定義為" }, reading: { en: "is defined as", ja: "ていぎする", "de": "ist definiert als", "es": "se define como", "fr": "est défini comme", "it": "è definito come", "pt-BR": "é definido como", "id": "didefinisikan sebagai", "ko": "로 정의한다", "zh-TW": "定義為" }, aliases: [], why: null },
  { id: "pi", chars: ["π"], ascii: [], latex: ["\\pi"], field: "number", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "pi", ja: "円周率", "de": "Pi", "es": "pi", "fr": "pi", "it": "pi greco", "pt-BR": "pi", "id": "pi", "ko": "파이", "zh-TW": "圓周率" }, reading: { en: "pi", ja: "ぱい", "de": "Pi", "es": "pi", "fr": "pi", "it": "pi greco", "pt-BR": "pi", "id": "pi", "ko": "파이", "zh-TW": "派" }, aliases: [], why: null },
  { id: "e", chars: ["e","ℯ"], ascii: [], latex: ["e","\\mathrm{e}"], field: "number", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "Euler's number", ja: "ネイピア数", "de": "Eulersche Zahl", "es": "número de Euler", "fr": "nombre d’Euler", "it": "numero di Nepero", "pt-BR": "número de Euler", "id": "bilangan Euler", "ko": "오일러 수", "zh-TW": "自然常數" }, reading: { en: "e", ja: "いー", "de": "e", "es": "e", "fr": "e", "it": "e", "pt-BR": "e", "id": "e", "ko": "이", "zh-TW": "e" }, aliases: [], why: null },
  { id: "i", chars: ["i","ⅈ","j"], ascii: [], latex: ["i","\\mathrm{i}"], field: "complex", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "imaginary unit", ja: "虚数単位", "de": "imaginäre Einheit", "es": "unidad imaginaria", "fr": "unité imaginaire", "it": "unità immaginaria", "pt-BR": "unidade imaginária", "id": "satuan imajiner", "ko": "허수 단위", "zh-TW": "虛數單位" }, reading: { en: "i", ja: "あい", "de": "i", "es": "i", "fr": "i", "it": "i", "pt-BR": "i", "id": "i", "ko": "아이", "zh-TW": "i" }, aliases: [], why: null },
  { id: "infinity", chars: ["∞"], ascii: [], latex: ["\\infty"], field: "number", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "infinity", ja: "無限大", "de": "Unendlich", "es": "infinito", "fr": "infini", "it": "infinito", "pt-BR": "infinito", "id": "tak hingga", "ko": "무한대", "zh-TW": "無限大" }, reading: { en: "infinity", ja: "むげんだい", "de": "unendlich", "es": "infinito", "fr": "infini", "it": "infinito", "pt-BR": "infinito", "id": "tak hingga", "ko": "무한대", "zh-TW": "無限大" }, aliases: [], why: null },
  { id: "naturals", chars: ["ℕ"], ascii: [], latex: ["\\mathbb{N}"], field: "set", stage: "hs", kind: "split", via: "none", ins: "",
    name: { en: "natural numbers", ja: "自然数全体", "de": "natürliche Zahlen", "es": "números naturales", "fr": "entiers naturels", "it": "numeri naturali", "pt-BR": "números naturais", "id": "bilangan asli", "ko": "자연수", "zh-TW": "自然數" }, reading: { en: "N", ja: "えぬ", "de": "N", "es": "N", "fr": "N", "it": "N", "pt-BR": "N", "id": "N", "ko": "엔", "zh-TW": "N" }, aliases: [], why: { en: "A set, not a value (whether it has 0 depends on the text).", ja: "集合で、値ではない（0 を含むかは書き手による）。", de: "Eine Menge, kein Wert (ob 0 dazugehört, hängt vom Text ab).", es: "Un conjunto, no un valor (si incluye el 0 depende del texto).", fr: "Un ensemble, pas une valeur (inclure 0 ou non dépend de l’ouvrage).", it: "Un insieme, non un valore (se contiene lo 0 dipende dal testo).", 'pt-BR': "Um conjunto, não um valor (se inclui o 0 depende do texto).", id: "Sebuah himpunan, bukan nilai (apakah memuat 0 tergantung bukunya).", ko: "값이 아니라 집합입니다(0을 포함하는지는 책마다 다릅니다).", 'zh-TW': "是集合，不是值（是否含 0 依書而定）。" } },
  { id: "integers", chars: ["ℤ"], ascii: [], latex: ["\\mathbb{Z}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "integers", ja: "整数全体", "de": "ganze Zahlen", "es": "números enteros", "fr": "entiers relatifs", "it": "numeri interi", "pt-BR": "números inteiros", "id": "bilangan bulat", "ko": "정수", "zh-TW": "整數" }, reading: { en: "Z", ja: "ぜっと", "de": "Z", "es": "Z", "fr": "Z", "it": "Z", "pt-BR": "Z", "id": "Z", "ko": "제트", "zh-TW": "Z" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "rationals", chars: ["ℚ"], ascii: [], latex: ["\\mathbb{Q}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "rational numbers", ja: "有理数全体", "de": "rationale Zahlen", "es": "números racionales", "fr": "nombres rationnels", "it": "numeri razionali", "pt-BR": "números racionais", "id": "bilangan rasional", "ko": "유리수", "zh-TW": "有理數" }, reading: { en: "Q", ja: "きゅー", "de": "Q", "es": "Q", "fr": "Q", "it": "Q", "pt-BR": "Q", "id": "Q", "ko": "큐", "zh-TW": "Q" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "reals", chars: ["ℝ"], ascii: [], latex: ["\\mathbb{R}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "real numbers", ja: "実数全体", "de": "reelle Zahlen", "es": "números reales", "fr": "nombres réels", "it": "numeri reali", "pt-BR": "números reais", "id": "bilangan real", "ko": "실수", "zh-TW": "實數" }, reading: { en: "R", ja: "あーる", "de": "R", "es": "R", "fr": "R", "it": "R", "pt-BR": "R", "id": "R", "ko": "알", "zh-TW": "R" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "complexes", chars: ["ℂ"], ascii: [], latex: ["\\mathbb{C}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "complex numbers", ja: "複素数全体", "de": "komplexe Zahlen", "es": "números complejos", "fr": "nombres complexes", "it": "numeri complessi", "pt-BR": "números complexos", "id": "bilangan kompleks", "ko": "복소수", "zh-TW": "複數" }, reading: { en: "C", ja: "しー", "de": "C", "es": "C", "fr": "C", "it": "C", "pt-BR": "C", "id": "C", "ko": "씨", "zh-TW": "C" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "empty-set", chars: ["∅"], ascii: [], latex: ["\\emptyset","\\varnothing"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "empty set", ja: "空集合", "de": "leere Menge", "es": "conjunto vacío", "fr": "ensemble vide", "it": "insieme vuoto", "pt-BR": "conjunto vazio", "id": "himpunan kosong", "ko": "공집합", "zh-TW": "空集合" }, reading: { en: "empty set", ja: "くうしゅうごう", "de": "leere Menge", "es": "conjunto vacío", "fr": "ensemble vide", "it": "insieme vuoto", "pt-BR": "conjunto vazio", "id": "himpunan kosong", "ko": "공집합", "zh-TW": "空集合" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "in", chars: ["∈"], ascii: [], latex: ["\\in"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "element of", ja: "属する", "de": "Element von", "es": "pertenece a", "fr": "appartient à", "it": "appartiene a", "pt-BR": "pertence a", "id": "anggota dari", "ko": "원소이다", "zh-TW": "屬於" }, reading: { en: "is an element of", ja: "ぞくする", "de": "ist Element von", "es": "pertenece a", "fr": "appartient à", "it": "appartiene a", "pt-BR": "pertence a", "id": "anggota dari", "ko": "의 원소이다", "zh-TW": "屬於" }, aliases: [], why: null },
  { id: "not-in", chars: ["∉"], ascii: [], latex: ["\\notin"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "not an element of", ja: "属さない", "de": "kein Element von", "es": "no pertenece a", "fr": "n’appartient pas à", "it": "non appartiene a", "pt-BR": "não pertence a", "id": "bukan anggota dari", "ko": "원소가 아니다", "zh-TW": "不屬於" }, reading: { en: "is not an element of", ja: "ぞくさない", "de": "ist kein Element von", "es": "no pertenece a", "fr": "n’appartient pas à", "it": "non appartiene a", "pt-BR": "não pertence a", "id": "bukan anggota dari", "ko": "의 원소가 아니다", "zh-TW": "不屬於" }, aliases: [], why: null },
  { id: "ni", chars: ["∋"], ascii: [], latex: ["\\ni"], field: "set", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "contains as an element", ja: "要素として含む", "de": "enthält als Element", "es": "contiene como elemento", "fr": "contient comme élément", "it": "contiene come elemento", "pt-BR": "contém como elemento", "id": "memuat sebagai anggota", "ko": "원소로 포함한다", "zh-TW": "包含元素" }, reading: { en: "contains", ja: "ふくむ", "de": "enthält", "es": "contiene", "fr": "contient", "it": "contiene", "pt-BR": "contém", "id": "memuat", "ko": "포함한다", "zh-TW": "包含" }, aliases: [], why: { en: "A statement about a set.", ja: "集合についての主張。", de: "Eine Aussage über eine Menge.", es: "Una afirmación sobre un conjunto.", fr: "Une affirmation sur un ensemble.", it: "Un’affermazione su un insieme.", 'pt-BR': "Uma afirmação sobre um conjunto.", id: "Pernyataan tentang sebuah himpunan.", ko: "집합에 대한 주장입니다.", 'zh-TW': "關於集合的敘述。" } },
  { id: "subset", chars: ["⊂"], ascii: [], latex: ["\\subset"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "subset", ja: "部分集合", "de": "Teilmenge", "es": "subconjunto", "fr": "sous-ensemble", "it": "sottoinsieme", "pt-BR": "subconjunto", "id": "himpunan bagian", "ko": "부분집합", "zh-TW": "子集" }, reading: { en: "is a subset of", ja: "ぶぶんしゅうごう", "de": "ist Teilmenge von", "es": "es subconjunto de", "fr": "est inclus dans", "it": "è sottoinsieme di", "pt-BR": "está contido em", "id": "himpunan bagian dari", "ko": "의 부분집합이다", "zh-TW": "是…的子集" }, aliases: [], why: null },
  { id: "subseteq", chars: ["⊆"], ascii: [], latex: ["\\subseteq"], field: "set", stage: "univ", kind: "compute", via: "sets", ins: "",
    name: { en: "subset or equal", ja: "部分集合（等しい場合を含む）", "de": "Teilmenge oder gleich", "es": "subconjunto o igual", "fr": "sous-ensemble ou égal", "it": "sottoinsieme o uguale", "pt-BR": "subconjunto ou igual", "id": "himpunan bagian atau sama", "ko": "부분집합 (같음 포함)", "zh-TW": "子集或相等" }, reading: { en: "is a subset of", ja: "ぶぶんしゅうごう", "de": "ist Teilmenge von", "es": "es subconjunto de", "fr": "est inclus dans", "it": "è sottoinsieme di", "pt-BR": "está contido em", "id": "himpunan bagian dari", "ko": "의 부분집합이다", "zh-TW": "是…的子集" }, aliases: [], why: null },
  { id: "proper-subset", chars: ["⊊"], ascii: [], latex: ["\\subsetneq"], field: "set", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "proper subset", ja: "真部分集合", "de": "echte Teilmenge", "es": "subconjunto propio", "fr": "sous-ensemble strict", "it": "sottoinsieme proprio", "pt-BR": "subconjunto próprio", "id": "himpunan bagian sejati", "ko": "진부분집합", "zh-TW": "真子集" }, reading: { en: "is a proper subset of", ja: "しんぶぶんしゅうごう", "de": "ist echte Teilmenge von", "es": "es subconjunto propio de", "fr": "est strictement inclus dans", "it": "è sottoinsieme proprio di", "pt-BR": "está propriamente contido em", "id": "himpunan bagian sejati dari", "ko": "의 진부분집합이다", "zh-TW": "是…的真子集" }, aliases: [], why: { en: "A statement about sets.", ja: "集合についての主張。", de: "Eine Aussage über Mengen.", es: "Una afirmación sobre conjuntos.", fr: "Une affirmation sur des ensembles.", it: "Un’affermazione su insiemi.", 'pt-BR': "Uma afirmação sobre conjuntos.", id: "Pernyataan tentang himpunan-himpunan.", ko: "집합들에 대한 주장입니다.", 'zh-TW': "關於集合之間的敘述。" } },
  { id: "supset", chars: ["⊃"], ascii: [], latex: ["\\supset"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "superset", ja: "含む（上位集合）", "de": "Obermenge", "es": "superconjunto", "fr": "sur-ensemble", "it": "soprainsieme", "pt-BR": "superconjunto", "id": "superhimpunan", "ko": "상위집합", "zh-TW": "超集" }, reading: { en: "contains", ja: "ふくむ", "de": "enthält", "es": "contiene", "fr": "contient", "it": "contiene", "pt-BR": "contém", "id": "memuat", "ko": "포함한다", "zh-TW": "包含" }, aliases: [], why: null },
  { id: "supseteq", chars: ["⊇"], ascii: [], latex: ["\\supseteq"], field: "set", stage: "univ", kind: "compute", via: "sets", ins: "",
    name: { en: "superset or equal", ja: "含む（等しい場合を含む）", "de": "Obermenge oder gleich", "es": "superconjunto o igual", "fr": "sur-ensemble ou égal", "it": "soprainsieme o uguale", "pt-BR": "superconjunto ou igual", "id": "superhimpunan atau sama", "ko": "상위집합 (같음 포함)", "zh-TW": "超集或相等" }, reading: { en: "contains", ja: "ふくむ", "de": "enthält", "es": "contiene", "fr": "contient", "it": "contiene", "pt-BR": "contém", "id": "memuat", "ko": "포함한다", "zh-TW": "包含" }, aliases: [], why: null },
  { id: "union", chars: ["∪"], ascii: [], latex: ["\\cup"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "union", ja: "和集合", "de": "Vereinigung", "es": "unión", "fr": "réunion", "it": "unione", "pt-BR": "união", "id": "gabungan", "ko": "합집합", "zh-TW": "聯集" }, reading: { en: "union", ja: "かっぷ（または）", "de": "vereinigt mit", "es": "unión", "fr": "union", "it": "unione", "pt-BR": "união", "id": "gabungan", "ko": "합집합", "zh-TW": "聯集" }, aliases: [], why: null },
  { id: "intersection", chars: ["∩"], ascii: [], latex: ["\\cap"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "intersection", ja: "共通部分", "de": "Schnittmenge", "es": "intersección", "fr": "intersection", "it": "intersezione", "pt-BR": "interseção", "id": "irisan", "ko": "교집합", "zh-TW": "交集" }, reading: { en: "intersection", ja: "きゃっぷ（かつ）", "de": "geschnitten mit", "es": "intersección", "fr": "inter", "it": "intersezione", "pt-BR": "interseção", "id": "irisan", "ko": "교집합", "zh-TW": "交集" }, aliases: [], why: null },
  // (12-19, measured in the engine of 2.1.1: {1, 2} ∖ {2} is setdiff([1 2], 2); the plan ledger had it as notation)
  { id: "set-minus", chars: ["∖"], ascii: [], latex: ["\\setminus"], field: "set", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "set difference", ja: "差集合", "de": "Differenzmenge", "es": "diferencia de conjuntos", "fr": "différence d’ensembles", "it": "differenza di insiemi", "pt-BR": "diferença de conjuntos", "id": "selisih himpunan", "ko": "차집합", "zh-TW": "差集" }, reading: { en: "minus", ja: "さしゅうごう", "de": "ohne", "es": "menos", "fr": "privé de", "it": "meno", "pt-BR": "menos", "id": "kurang", "ko": "빼기", "zh-TW": "減" }, aliases: ["setdiff"], why: null },
  { id: "complement", chars: ["∁","ᶜ"], ascii: [], latex: ["\\complement","\\overline{A}","A^{c}"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "complement", ja: "補集合", "de": "Komplement", "es": "complemento", "fr": "complémentaire", "it": "complementare", "pt-BR": "complementar", "id": "komplemen", "ko": "여집합", "zh-TW": "補集" }, reading: { en: "complement of", ja: "ほしゅうごう", "de": "Komplement von", "es": "complemento de", "fr": "complémentaire de", "it": "complementare di", "pt-BR": "complementar de", "id": "komplemen dari", "ko": "의 여집합", "zh-TW": "的補集" }, aliases: [], why: null },
  { id: "cardinality", chars: ["#"], ascii: [], latex: ["\\#","n(A)"], field: "set", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "number of elements", ja: "要素の個数", "de": "Anzahl der Elemente", "es": "número de elementos", "fr": "nombre d’éléments", "it": "numero di elementi", "pt-BR": "número de elementos", "id": "banyaknya anggota", "ko": "원소의 개수", "zh-TW": "元素個數" }, reading: { en: "number of elements of", ja: "ようそのこすう", "de": "Mächtigkeit von", "es": "cardinal de", "fr": "cardinal de", "it": "cardinalità di", "pt-BR": "cardinalidade de", "id": "kardinalitas dari", "ko": "의 원소 개수", "zh-TW": "的元素個數" }, aliases: [], why: null },
  { id: "divides", chars: ["∣"], ascii: [], latex: ["\\mid"], field: "arith", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "divides", ja: "割り切る", "de": "teilt", "es": "divide a", "fr": "divise", "it": "divide", "pt-BR": "divide", "id": "membagi", "ko": "나누어떨어진다", "zh-TW": "整除" }, reading: { en: "divides", ja: "わりきる", "de": "teilt", "es": "divide a", "fr": "divise", "it": "divide", "pt-BR": "divide", "id": "membagi", "ko": "나누어떨어진다", "zh-TW": "整除" }, aliases: [], why: { en: "A statement; QCalc tests it with mod: b mod a = 0.", ja: "主張。QCalc では mod で調べる：b mod a = 0。", de: "Eine Aussage; QCalc prüft sie mit mod: b mod a = 0.", es: "Una afirmación; QCalc la comprueba con mod: b mod a = 0.", fr: "Une affirmation ; QCalc la vérifie avec mod : b mod a = 0.", it: "Un’affermazione; QCalc la verifica con mod: b mod a = 0.", 'pt-BR': "Uma afirmação; o QCalc a verifica com mod: b mod a = 0.", id: "Sebuah pernyataan; QCalc mengujinya dengan mod: b mod a = 0.", ko: "주장입니다. QCalc에서는 mod로 확인합니다: b mod a = 0.", 'zh-TW': "是敘述；QCalc 用 mod 檢查：b mod a = 0。" } },
  { id: "braces", chars: ["{","}"], ascii: [], latex: ["\\{\\}"], field: "bracket", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "braces", ja: "波かっこ", "de": "geschweifte Klammern", "es": "llaves", "fr": "accolades", "it": "parentesi graffe", "pt-BR": "chaves", "id": "kurung kurawal", "ko": "중괄호", "zh-TW": "大括號" }, reading: { en: "braces", ja: "なみかっこ", "de": "geschweifte Klammern", "es": "llaves", "fr": "accolades", "it": "graffe", "pt-BR": "chaves", "id": "kurung kurawal", "ko": "중괄호", "zh-TW": "大括號" }, aliases: [], why: null },
  { id: "brackets", chars: ["[","]"], ascii: [], latex: ["[]"], field: "bracket", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "square brackets", ja: "角かっこ", "de": "eckige Klammern", "es": "corchetes", "fr": "crochets", "it": "parentesi quadre", "pt-BR": "colchetes", "id": "kurung siku", "ko": "대괄호", "zh-TW": "中括號" }, reading: { en: "brackets", ja: "かくかっこ", "de": "eckige Klammern", "es": "corchetes", "fr": "crochets", "it": "quadre", "pt-BR": "colchetes", "id": "kurung siku", "ko": "대괄호", "zh-TW": "中括號" }, aliases: [], why: null },
  { id: "parens", chars: ["(",")"], ascii: [], latex: ["\\left(\\right)"], field: "bracket", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "parentheses", ja: "丸かっこ", "de": "runde Klammern", "es": "paréntesis", "fr": "parenthèses", "it": "parentesi tonde", "pt-BR": "parênteses", "id": "kurung biasa", "ko": "소괄호", "zh-TW": "小括號" }, reading: { en: "parentheses", ja: "かっこ", "de": "Klammern", "es": "paréntesis", "fr": "parenthèses", "it": "parentesi", "pt-BR": "parênteses", "id": "kurung", "ko": "괄호", "zh-TW": "括號" }, aliases: [], why: null },
  { id: "forall", chars: ["∀"], ascii: [], latex: ["\\forall"], field: "logic", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "for all", ja: "全称記号", "de": "für alle", "es": "para todo", "fr": "pour tout", "it": "per ogni", "pt-BR": "para todo", "id": "untuk semua", "ko": "모든", "zh-TW": "對所有" }, reading: { en: "for all", ja: "すべての", "de": "für alle", "es": "para todo", "fr": "pour tout", "it": "per ogni", "pt-BR": "para todo", "id": "untuk semua", "ko": "모든", "zh-TW": "對所有" }, aliases: [], why: { en: "A statement about every element of a set, which a calculator cannot test.", ja: "集合のすべての要素についての主張で、電卓では調べられない。", de: "Eine Aussage über jedes Element einer Menge, die ein Rechner nicht prüfen kann.", es: "Una afirmación sobre cada elemento de un conjunto, que una calculadora no puede comprobar.", fr: "Une affirmation sur chaque élément d’un ensemble, qu’une calculatrice ne peut pas vérifier.", it: "Un’affermazione su ogni elemento di un insieme, che una calcolatrice non può verificare.", 'pt-BR': "Uma afirmação sobre cada elemento de um conjunto, que uma calculadora não consegue verificar.", id: "Pernyataan tentang setiap anggota himpunan, yang tidak bisa diuji oleh kalkulator.", ko: "집합의 모든 원소에 대한 주장으로, 계산기로는 확인할 수 없습니다.", 'zh-TW': "關於集合中每個元素的敘述，計算機無法檢查。" } },
  { id: "exists", chars: ["∃"], ascii: [], latex: ["\\exists"], field: "logic", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "there exists", ja: "存在記号", "de": "es gibt", "es": "existe", "fr": "il existe", "it": "esiste", "pt-BR": "existe", "id": "terdapat", "ko": "존재한다", "zh-TW": "存在" }, reading: { en: "there exists", ja: "そんざいする", "de": "es gibt", "es": "existe", "fr": "il existe", "it": "esiste", "pt-BR": "existe", "id": "terdapat", "ko": "존재한다", "zh-TW": "存在" }, aliases: [], why: { en: "A statement about a set.", ja: "集合についての主張。", de: "Eine Aussage über eine Menge.", es: "Una afirmación sobre un conjunto.", fr: "Une affirmation sur un ensemble.", it: "Un’affermazione su un insieme.", 'pt-BR': "Uma afirmação sobre um conjunto.", id: "Pernyataan tentang sebuah himpunan.", ko: "집합에 대한 주장입니다.", 'zh-TW': "關於集合的敘述。" } },
  { id: "not-exists", chars: ["∄"], ascii: [], latex: ["\\nexists"], field: "logic", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "there does not exist", ja: "存在しない", "de": "es gibt kein", "es": "no existe", "fr": "il n’existe pas", "it": "non esiste", "pt-BR": "não existe", "id": "tidak terdapat", "ko": "존재하지 않는다", "zh-TW": "不存在" }, reading: { en: "there is no", ja: "そんざいしない", "de": "es gibt kein", "es": "no existe", "fr": "il n’existe pas", "it": "non esiste", "pt-BR": "não existe", "id": "tidak ada", "ko": "존재하지 않는다", "zh-TW": "不存在" }, aliases: [], why: { en: "A statement about a set.", ja: "集合についての主張。", de: "Eine Aussage über eine Menge.", es: "Una afirmación sobre un conjunto.", fr: "Une affirmation sur un ensemble.", it: "Un’affermazione su un insieme.", 'pt-BR': "Uma afirmação sobre um conjunto.", id: "Pernyataan tentang sebuah himpunan.", ko: "집합에 대한 주장입니다.", 'zh-TW': "關於集合的敘述。" } },
  { id: "not", chars: ["¬"], ascii: [], latex: ["\\neg","\\lnot"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "negation", ja: "否定", "de": "Negation", "es": "negación", "fr": "négation", "it": "negazione", "pt-BR": "negação", "id": "negasi", "ko": "부정", "zh-TW": "否定" }, reading: { en: "not", ja: "ひてい", "de": "nicht", "es": "no", "fr": "non", "it": "non", "pt-BR": "não", "id": "bukan", "ko": "아니다", "zh-TW": "非" }, aliases: [], why: null },
  { id: "and", chars: ["∧"], ascii: [], latex: ["\\land","\\wedge"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "and (conjunction)", ja: "かつ（論理積）", "de": "und (Konjunktion)", "es": "y (conjunción)", "fr": "et (conjonction)", "it": "e (congiunzione)", "pt-BR": "e (conjunção)", "id": "dan (konjungsi)", "ko": "그리고 (논리곱)", "zh-TW": "且（合取）" }, reading: { en: "and", ja: "かつ", "de": "und", "es": "y", "fr": "et", "it": "e", "pt-BR": "e", "id": "dan", "ko": "그리고", "zh-TW": "且" }, aliases: [], why: null },
  { id: "or", chars: ["∨"], ascii: [], latex: ["\\lor","\\vee"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "or (disjunction)", ja: "または（論理和）", "de": "oder (Disjunktion)", "es": "o (disyunción)", "fr": "ou (disjonction)", "it": "o (disgiunzione)", "pt-BR": "ou (disjunção)", "id": "atau (disjungsi)", "ko": "또는 (논리합)", "zh-TW": "或（析取）" }, reading: { en: "or", ja: "または", "de": "oder", "es": "o", "fr": "ou", "it": "o", "pt-BR": "ou", "id": "atau", "ko": "또는", "zh-TW": "或" }, aliases: [], why: null },
  { id: "xor", chars: ["⊻","⊕"], ascii: [], latex: ["\\veebar","\\oplus"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "exclusive or", ja: "排他的論理和", "de": "exklusives Oder", "es": "o exclusivo", "fr": "ou exclusif", "it": "o esclusivo", "pt-BR": "ou exclusivo", "id": "atau eksklusif", "ko": "배타적 논리합", "zh-TW": "互斥或" }, reading: { en: "xor", ja: "えっくすおあ", "de": "entweder oder", "es": "o exclusivo", "fr": "ou exclusif", "it": "o esclusivo", "pt-BR": "ou exclusivo", "id": "atau eksklusif", "ko": "배타적 또는", "zh-TW": "互斥或" }, aliases: [], why: null },
  { id: "implies", chars: ["⇒"], ascii: [], latex: ["\\Rightarrow","\\implies"], field: "logic", stage: "hs", kind: "compute", via: "logic", ins: "",
    name: { en: "implies", ja: "ならば", "de": "Implikation", "es": "implica", "fr": "implique", "it": "implica", "pt-BR": "implica", "id": "implikasi", "ko": "함의", "zh-TW": "蘊涵" }, reading: { en: "implies", ja: "ならば", "de": "folgt", "es": "implica", "fr": "implique", "it": "implica", "pt-BR": "implica", "id": "jika maka", "ko": "이면", "zh-TW": "則" }, aliases: [], why: null },
  { id: "iff", chars: ["⇔"], ascii: [], latex: ["\\Leftrightarrow","\\iff"], field: "logic", stage: "hs", kind: "compute", via: "logic", ins: "",
    name: { en: "if and only if", ja: "同値", "de": "genau dann, wenn", "es": "si y solo si", "fr": "si et seulement si", "it": "se e solo se", "pt-BR": "se e somente se", "id": "jika dan hanya jika", "ko": "필요충분조건", "zh-TW": "若且唯若" }, reading: { en: "if and only if", ja: "どうち", "de": "genau dann, wenn", "es": "si y solo si", "fr": "si et seulement si", "it": "se e solo se", "pt-BR": "se e somente se", "id": "jika dan hanya jika", "ko": "일 때 그리고 그때에만", "zh-TW": "若且唯若" }, aliases: [], why: null },
  { id: "arrow", chars: ["→"], ascii: ["->"], latex: ["\\to","\\rightarrow"], field: "logic", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "right arrow", ja: "右矢印", "de": "Pfeil nach rechts", "es": "flecha a la derecha", "fr": "flèche vers la droite", "it": "freccia a destra", "pt-BR": "seta para a direita", "id": "panah kanan", "ko": "오른쪽 화살표", "zh-TW": "右箭頭" }, reading: { en: "to", ja: "やじるし", "de": "nach", "es": "a", "fr": "vers", "it": "a", "pt-BR": "para", "id": "ke", "ko": "으로", "zh-TW": "到" }, aliases: [], why: null },
  { id: "mapsto", chars: ["↦"], ascii: [], latex: ["\\mapsto"], field: "function", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "maps to", ja: "対応", "de": "wird abgebildet auf", "es": "se aplica en", "fr": "a pour image", "it": "manda in", "pt-BR": "leva em", "id": "dipetakan ke", "ko": "대응시킨다", "zh-TW": "映射到" }, reading: { en: "maps to", ja: "うつす", "de": "wird abgebildet auf", "es": "se aplica en", "fr": "a pour image", "it": "manda in", "pt-BR": "leva em", "id": "dipetakan ke", "ko": "대응시킨다", "zh-TW": "映射到" }, aliases: [], why: { en: "Describes a function; QCalc defines one as f(x) := x².", ja: "関数の書き方。QCalc では f(x) := x² で決める。", de: "Beschreibt eine Funktion; in QCalc definiert man sie als f(x) := x².", es: "Describe una función; en QCalc se define como f(x) := x².", fr: "Décrit une fonction ; dans QCalc, on la définit par f(x) := x².", it: "Descrive una funzione; in QCalc si definisce come f(x) := x².", 'pt-BR': "Descreve uma função; no QCalc ela é definida como f(x) := x².", id: "Menggambarkan fungsi; di QCalc fungsi didefinisikan sebagai f(x) := x².", ko: "함수를 나타내는 기호입니다. QCalc에서는 f(x) := x²처럼 정의합니다.", 'zh-TW': "表示函數的寫法；在 QCalc 中以 f(x) := x² 定義。" } },
  { id: "therefore", chars: ["∴"], ascii: [], latex: ["\\therefore"], field: "logic", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "therefore", ja: "ゆえに", "de": "also", "es": "por lo tanto", "fr": "donc", "it": "quindi", "pt-BR": "portanto", "id": "jadi", "ko": "그러므로", "zh-TW": "所以" }, reading: { en: "therefore", ja: "ゆえに", "de": "also", "es": "por lo tanto", "fr": "donc", "it": "quindi", "pt-BR": "portanto", "id": "jadi", "ko": "그러므로", "zh-TW": "所以" }, aliases: [], why: { en: "A word of reasoning.", ja: "推論の言葉。", de: "Ein Wort der Schlussfolgerung.", es: "Una palabra del razonamiento.", fr: "Un mot du raisonnement.", it: "Una parola del ragionamento.", 'pt-BR': "Uma palavra do raciocínio.", id: "Kata dalam penalaran.", ko: "추론에 쓰는 말입니다.", 'zh-TW': "推理用的詞。" } },
  { id: "because", chars: ["∵"], ascii: [], latex: ["\\because"], field: "logic", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "because", ja: "なぜならば", "de": "weil", "es": "porque", "fr": "car", "it": "perché", "pt-BR": "porque", "id": "karena", "ko": "왜냐하면", "zh-TW": "因為" }, reading: { en: "because", ja: "なぜならば", "de": "weil", "es": "porque", "fr": "car", "it": "perché", "pt-BR": "porque", "id": "karena", "ko": "왜냐하면", "zh-TW": "因為" }, aliases: [], why: { en: "A word of reasoning.", ja: "推論の言葉。", de: "Ein Wort der Schlussfolgerung.", es: "Una palabra del razonamiento.", fr: "Un mot du raisonnement.", it: "Una parola del ragionamento.", 'pt-BR': "Uma palavra do raciocínio.", id: "Kata dalam penalaran.", ko: "추론에 쓰는 말입니다.", 'zh-TW': "推理用的詞。" } },
  { id: "compose", chars: ["∘"], ascii: [], latex: ["\\circ"], field: "function", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "composition", ja: "合成", "de": "Verkettung", "es": "composición", "fr": "composition", "it": "composizione", "pt-BR": "composição", "id": "komposisi", "ko": "합성", "zh-TW": "合成" }, reading: { en: "composed with", ja: "ごうせい", "de": "verkettet mit", "es": "compuesta con", "fr": "rond", "it": "composto", "pt-BR": "composta com", "id": "komposisi", "ko": "합성", "zh-TW": "合成" }, aliases: [], why: { en: "Works on functions; QCalc writes g(f(x)).", ja: "関数に対する操作。QCalc では g(f(x)) と書く。", de: "Wirkt auf Funktionen; QCalc schreibt g(f(x)).", es: "Actúa sobre funciones; QCalc escribe g(f(x)).", fr: "Agit sur des fonctions ; QCalc écrit g(f(x)).", it: "Agisce sulle funzioni; QCalc scrive g(f(x)).", 'pt-BR': "Atua sobre funções; o QCalc escreve g(f(x)).", id: "Bekerja pada fungsi; QCalc menulis g(f(x)).", ko: "함수에 대한 연산입니다. QCalc에서는 g(f(x))로 씁니다.", 'zh-TW': "作用於函數；QCalc 寫成 g(f(x))。" } },
  { id: "inverse", chars: ["⁻¹"], ascii: [], latex: ["^{-1}"], field: "function", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "inverse", ja: "逆（逆関数・逆行列）", "de": "Inverse", "es": "inversa", "fr": "inverse", "it": "inversa", "pt-BR": "inversa", "id": "invers", "ko": "역", "zh-TW": "反" }, reading: { en: "inverse", ja: "いんばーす", "de": "invers", "es": "inversa", "fr": "inverse", "it": "inversa", "pt-BR": "inversa", "id": "invers", "ko": "역", "zh-TW": "反" }, aliases: [], why: null },
  { id: "sgn", chars: ["sgn"], ascii: [], latex: ["\\operatorname{sgn}"], field: "function", stage: "univ", kind: "compute", via: "engine", ins: "sgn()",
    name: { en: "sign function", ja: "符号関数", "de": "Vorzeichenfunktion", "es": "función signo", "fr": "fonction signe", "it": "funzione segno", "pt-BR": "função sinal", "id": "fungsi tanda", "ko": "부호 함수", "zh-TW": "符號函數" }, reading: { en: "sign of", ja: "ふごう", "de": "Signum von", "es": "signo de", "fr": "signe de", "it": "segno di", "pt-BR": "sinal de", "id": "tanda dari", "ko": "부호", "zh-TW": "符號" }, aliases: [], why: null },
  { id: "max", chars: ["max"], ascii: [], latex: ["\\max"], field: "function", stage: "hs", kind: "compute", via: "engine", ins: "max()",
    name: { en: "maximum", ja: "最大値", "de": "Maximum", "es": "máximo", "fr": "maximum", "it": "massimo", "pt-BR": "máximo", "id": "maksimum", "ko": "최댓값", "zh-TW": "最大值" }, reading: { en: "max", ja: "まっくす", "de": "Maximum", "es": "máximo", "fr": "maximum", "it": "massimo", "pt-BR": "máximo", "id": "maksimum", "ko": "맥스", "zh-TW": "最大" }, aliases: [], why: null },
  { id: "min", chars: ["min"], ascii: [], latex: ["\\min"], field: "function", stage: "hs", kind: "compute", via: "engine", ins: "min()",
    name: { en: "minimum", ja: "最小値", "de": "Minimum", "es": "mínimo", "fr": "minimum", "it": "minimo", "pt-BR": "mínimo", "id": "minimum", "ko": "최솟값", "zh-TW": "最小值" }, reading: { en: "min", ja: "みにまむ", "de": "Minimum", "es": "mínimo", "fr": "minimum", "it": "minimo", "pt-BR": "mínimo", "id": "minimum", "ko": "민", "zh-TW": "最小" }, aliases: [], why: null },
  { id: "gcd", chars: ["gcd"], ascii: [], latex: ["\\gcd"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "gcd()",
    name: { en: "greatest common divisor", ja: "最大公約数", "de": "größter gemeinsamer Teiler", "es": "máximo común divisor", "fr": "plus grand commun diviseur", "it": "massimo comune divisore", "pt-BR": "máximo divisor comum", "id": "faktor persekutuan terbesar", "ko": "최대공약수", "zh-TW": "最大公因數" }, reading: { en: "gcd", ja: "さいだいこうやくすう", "de": "ggT", "es": "mcd", "fr": "PGCD", "it": "MCD", "pt-BR": "MDC", "id": "FPB", "ko": "최대공약수", "zh-TW": "最大公因數" }, aliases: [], why: null },
  { id: "lcm", chars: ["lcm"], ascii: [], latex: ["\\operatorname{lcm}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "lcm()",
    name: { en: "least common multiple", ja: "最小公倍数", "de": "kleinstes gemeinsames Vielfaches", "es": "mínimo común múltiplo", "fr": "plus petit commun multiple", "it": "minimo comune multiplo", "pt-BR": "mínimo múltiplo comum", "id": "kelipatan persekutuan terkecil", "ko": "최소공배수", "zh-TW": "最小公倍數" }, reading: { en: "lcm", ja: "さいしょうこうばいすう", "de": "kgV", "es": "mcm", "fr": "PPCM", "it": "mcm", "pt-BR": "MMC", "id": "KPK", "ko": "최소공배수", "zh-TW": "最小公倍數" }, aliases: [], why: null },
  { id: "gamma-function", chars: ["Γ"], ascii: [], latex: ["\\Gamma"], field: "function", stage: "univ", kind: "compute", via: "engine", ins: "Γ()",
    name: { en: "gamma function", ja: "ガンマ関数", "de": "Gammafunktion", "es": "función gamma", "fr": "fonction gamma", "it": "funzione gamma", "pt-BR": "função gama", "id": "fungsi gamma", "ko": "감마 함수", "zh-TW": "伽瑪函數" }, reading: { en: "gamma", ja: "がんま", "de": "Gamma", "es": "gamma", "fr": "gamma", "it": "gamma", "pt-BR": "gama", "id": "gamma", "ko": "감마", "zh-TW": "伽瑪" }, aliases: [], why: null },
  { id: "exp", chars: ["exp"], ascii: [], latex: ["\\exp"], field: "explog", stage: "univ", kind: "compute", via: "engine", ins: "exp()",
    name: { en: "exponential function", ja: "指数関数", "de": "Exponentialfunktion", "es": "función exponencial", "fr": "fonction exponentielle", "it": "funzione esponenziale", "pt-BR": "função exponencial", "id": "fungsi eksponensial", "ko": "지수 함수", "zh-TW": "指數函數" }, reading: { en: "exp", ja: "えくすぽ", "de": "exp", "es": "exp", "fr": "exp", "it": "exp", "pt-BR": "exp", "id": "exp", "ko": "익스포넨셜", "zh-TW": "exp" }, aliases: [], why: null },
  { id: "sin", chars: ["sin"], ascii: [], latex: ["\\sin"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "sin()",
    name: { en: "sine", ja: "正弦（サイン）", "de": "Sinus", "es": "seno", "fr": "sinus", "it": "seno", "pt-BR": "seno", "id": "sinus", "ko": "사인", "zh-TW": "正弦" }, reading: { en: "sine", ja: "さいん", "de": "Sinus", "es": "seno", "fr": "sinus", "it": "seno", "pt-BR": "seno", "id": "sinus", "ko": "사인", "zh-TW": "正弦" }, aliases: [], why: null },
  { id: "cos", chars: ["cos"], ascii: [], latex: ["\\cos"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "cos()",
    name: { en: "cosine", ja: "余弦（コサイン）", "de": "Kosinus", "es": "coseno", "fr": "cosinus", "it": "coseno", "pt-BR": "cosseno", "id": "kosinus", "ko": "코사인", "zh-TW": "餘弦" }, reading: { en: "cosine", ja: "こさいん", "de": "Kosinus", "es": "coseno", "fr": "cosinus", "it": "coseno", "pt-BR": "cosseno", "id": "kosinus", "ko": "코사인", "zh-TW": "餘弦" }, aliases: [], why: null },
  { id: "tan", chars: ["tan"], ascii: [], latex: ["\\tan"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "tan()",
    name: { en: "tangent", ja: "正接（タンジェント）", "de": "Tangens", "es": "tangente", "fr": "tangente", "it": "tangente", "pt-BR": "tangente", "id": "tangen", "ko": "탄젠트", "zh-TW": "正切" }, reading: { en: "tangent", ja: "たんじぇんと", "de": "Tangens", "es": "tangente", "fr": "tangente", "it": "tangente", "pt-BR": "tangente", "id": "tangen", "ko": "탄젠트", "zh-TW": "正切" }, aliases: [], why: null },
  { id: "cot", chars: ["cot"], ascii: [], latex: ["\\cot"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "cot()",
    name: { en: "cotangent", ja: "余接（コタンジェント）", "de": "Kotangens", "es": "cotangente", "fr": "cotangente", "it": "cotangente", "pt-BR": "cotangente", "id": "kotangen", "ko": "코탄젠트", "zh-TW": "餘切" }, reading: { en: "cotangent", ja: "こたんじぇんと", "de": "Kotangens", "es": "cotangente", "fr": "cotangente", "it": "cotangente", "pt-BR": "cotangente", "id": "kotangen", "ko": "코탄젠트", "zh-TW": "餘切" }, aliases: [], why: null },
  { id: "sec", chars: ["sec"], ascii: [], latex: ["\\sec"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "sec()",
    name: { en: "secant", ja: "正割（セカント）", "de": "Sekans", "es": "secante", "fr": "sécante", "it": "secante", "pt-BR": "secante", "id": "sekan", "ko": "시컨트", "zh-TW": "正割" }, reading: { en: "secant", ja: "せかんと", "de": "Sekans", "es": "secante", "fr": "sécante", "it": "secante", "pt-BR": "secante", "id": "sekan", "ko": "시컨트", "zh-TW": "正割" }, aliases: [], why: null },
  { id: "csc", chars: ["csc","cosec"], ascii: [], latex: ["\\csc"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "csc()",
    name: { en: "cosecant", ja: "余割（コセカント）", "de": "Kosekans", "es": "cosecante", "fr": "cosécante", "it": "cosecante", "pt-BR": "cossecante", "id": "kosekan", "ko": "코시컨트", "zh-TW": "餘割" }, reading: { en: "cosecant", ja: "こせかんと", "de": "Kosekans", "es": "cosecante", "fr": "cosécante", "it": "cosecante", "pt-BR": "cossecante", "id": "kosekan", "ko": "코시컨트", "zh-TW": "餘割" }, aliases: [], why: null },
  { id: "arcsin", chars: ["arcsin","asin"], ascii: [], latex: ["\\arcsin"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arcsin()",
    name: { en: "arcsine", ja: "逆正弦（アークサイン）", "de": "Arkussinus", "es": "arcoseno", "fr": "arc sinus", "it": "arcoseno", "pt-BR": "arco seno", "id": "arkus sinus", "ko": "아크사인", "zh-TW": "反正弦" }, reading: { en: "arcsine", ja: "あーくさいん", "de": "Arkussinus", "es": "arcoseno", "fr": "arc sinus", "it": "arcoseno", "pt-BR": "arco seno", "id": "arkus sinus", "ko": "아크사인", "zh-TW": "反正弦" }, aliases: [], why: null },
  { id: "arccos", chars: ["arccos","acos"], ascii: [], latex: ["\\arccos"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arccos()",
    name: { en: "arccosine", ja: "逆余弦（アークコサイン）", "de": "Arkuskosinus", "es": "arcocoseno", "fr": "arc cosinus", "it": "arcocoseno", "pt-BR": "arco cosseno", "id": "arkus kosinus", "ko": "아크코사인", "zh-TW": "反餘弦" }, reading: { en: "arccosine", ja: "あーくこさいん", "de": "Arkuskosinus", "es": "arcocoseno", "fr": "arc cosinus", "it": "arcocoseno", "pt-BR": "arco cosseno", "id": "arkus kosinus", "ko": "아크코사인", "zh-TW": "反餘弦" }, aliases: [], why: null },
  { id: "arctan", chars: ["arctan","atan"], ascii: [], latex: ["\\arctan"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arctan()",
    name: { en: "arctangent", ja: "逆正接（アークタンジェント）", "de": "Arkustangens", "es": "arcotangente", "fr": "arc tangente", "it": "arcotangente", "pt-BR": "arco tangente", "id": "arkus tangen", "ko": "아크탄젠트", "zh-TW": "反正切" }, reading: { en: "arctangent", ja: "あーくたんじぇんと", "de": "Arkustangens", "es": "arcotangente", "fr": "arc tangente", "it": "arcotangente", "pt-BR": "arco tangente", "id": "arkus tangen", "ko": "아크탄젠트", "zh-TW": "反正切" }, aliases: [], why: null },
  { id: "sinh", chars: ["sinh"], ascii: [], latex: ["\\sinh"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "sinh()",
    name: { en: "hyperbolic sine", ja: "双曲線正弦", "de": "Sinus hyperbolicus", "es": "seno hiperbólico", "fr": "sinus hyperbolique", "it": "seno iperbolico", "pt-BR": "seno hiperbólico", "id": "sinus hiperbolik", "ko": "쌍곡사인", "zh-TW": "雙曲正弦" }, reading: { en: "hyperbolic sine", ja: "はいぱぼりっくさいん", "de": "Sinus hyperbolicus", "es": "seno hiperbólico", "fr": "sinus hyperbolique", "it": "seno iperbolico", "pt-BR": "seno hiperbólico", "id": "sinus hiperbolik", "ko": "쌍곡사인", "zh-TW": "雙曲正弦" }, aliases: [], why: null },
  { id: "cosh", chars: ["cosh"], ascii: [], latex: ["\\cosh"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "cosh()",
    name: { en: "hyperbolic cosine", ja: "双曲線余弦", "de": "Kosinus hyperbolicus", "es": "coseno hiperbólico", "fr": "cosinus hyperbolique", "it": "coseno iperbolico", "pt-BR": "cosseno hiperbólico", "id": "kosinus hiperbolik", "ko": "쌍곡코사인", "zh-TW": "雙曲餘弦" }, reading: { en: "hyperbolic cosine", ja: "はいぱぼりっくこさいん", "de": "Kosinus hyperbolicus", "es": "coseno hiperbólico", "fr": "cosinus hyperbolique", "it": "coseno iperbolico", "pt-BR": "cosseno hiperbólico", "id": "kosinus hiperbolik", "ko": "쌍곡코사인", "zh-TW": "雙曲餘弦" }, aliases: [], why: null },
  { id: "tanh", chars: ["tanh"], ascii: [], latex: ["\\tanh"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "tanh()",
    name: { en: "hyperbolic tangent", ja: "双曲線正接", "de": "Tangens hyperbolicus", "es": "tangente hiperbólica", "fr": "tangente hyperbolique", "it": "tangente iperbolica", "pt-BR": "tangente hiperbólica", "id": "tangen hiperbolik", "ko": "쌍곡탄젠트", "zh-TW": "雙曲正切" }, reading: { en: "hyperbolic tangent", ja: "はいぱぼりっくたんじぇんと", "de": "Tangens hyperbolicus", "es": "tangente hiperbólica", "fr": "tangente hyperbolique", "it": "tangente iperbolica", "pt-BR": "tangente hiperbólica", "id": "tangen hiperbolik", "ko": "쌍곡탄젠트", "zh-TW": "雙曲正切" }, aliases: [], why: null },
  { id: "arsinh", chars: ["arsinh","asinh"], ascii: [], latex: ["\\operatorname{arsinh}"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arsinh()",
    name: { en: "inverse hyperbolic sine", ja: "逆双曲線正弦", "de": "Areasinus hyperbolicus", "es": "argumento del seno hiperbólico", "fr": "argument sinus hyperbolique", "it": "settore seno iperbolico", "pt-BR": "argumento do seno hiperbólico", "id": "invers sinus hiperbolik", "ko": "역쌍곡사인", "zh-TW": "反雙曲正弦" }, reading: { en: "area hyperbolic sine", ja: "あーくはいぱぼりっくさいん", "de": "Areasinus hyperbolicus", "es": "arcoseno hiperbólico", "fr": "argument sinus hyperbolique", "it": "settore seno iperbolico", "pt-BR": "arco seno hiperbólico", "id": "invers sinus hiperbolik", "ko": "역쌍곡사인", "zh-TW": "反雙曲正弦" }, aliases: [], why: null },
  { id: "degree", chars: ["°"], ascii: [], latex: ["^{\\circ}","\\degree"], field: "trig", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "degree (angle)", ja: "度", "de": "Grad (Winkel)", "es": "grado (ángulo)", "fr": "degré (angle)", "it": "grado (angolo)", "pt-BR": "grau (ângulo)", "id": "derajat (sudut)", "ko": "도 (각도)", "zh-TW": "度（角度）" }, reading: { en: "degrees", ja: "ど", "de": "Grad", "es": "grados", "fr": "degrés", "it": "gradi", "pt-BR": "graus", "id": "derajat", "ko": "도", "zh-TW": "度" }, aliases: [], why: null },
  { id: "arcminute", chars: ["′"], ascii: [], latex: ["^{\\prime}"], field: "trig", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "minute of arc (prime)", ja: "分（角度）・プライム", "de": "Bogenminute (Strich)", "es": "minuto de arco (prima)", "fr": "minute d’arc (prime)", "it": "primo d’arco", "pt-BR": "minuto de arco (linha)", "id": "menit busur (aksen)", "ko": "분 (각도)", "zh-TW": "角分" }, reading: { en: "minutes", ja: "ふん", "de": "Minuten", "es": "minutos", "fr": "minutes", "it": "primi", "pt-BR": "minutos", "id": "menit", "ko": "분", "zh-TW": "分" }, aliases: [], why: null },
  { id: "arcsecond", chars: ["″"], ascii: [], latex: ["^{\\prime\\prime}"], field: "trig", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "second of arc", ja: "秒（角度）", "de": "Bogensekunde", "es": "segundo de arco", "fr": "seconde d’arc", "it": "secondo d’arco", "pt-BR": "segundo de arco", "id": "detik busur", "ko": "초 (각도)", "zh-TW": "角秒" }, reading: { en: "seconds", ja: "びょう", "de": "Sekunden", "es": "segundos", "fr": "secondes", "it": "secondi", "pt-BR": "segundos", "id": "detik", "ko": "초", "zh-TW": "秒" }, aliases: [], why: null },
  { id: "radian", chars: ["rad"], ascii: [], latex: ["\\,\\mathrm{rad}"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "radian", ja: "ラジアン", "de": "Radiant", "es": "radián", "fr": "radian", "it": "radiante", "pt-BR": "radiano", "id": "radian", "ko": "라디안", "zh-TW": "弧度" }, reading: { en: "radians", ja: "らじあん", "de": "Radiant", "es": "radianes", "fr": "radians", "it": "radianti", "pt-BR": "radianos", "id": "radian", "ko": "라디안", "zh-TW": "弧度" }, aliases: [], why: null },
  { id: "log", chars: ["log"], ascii: [], latex: ["\\log"], field: "explog", stage: "hs", kind: "split", via: "engine", ins: "log()",
    name: { en: "logarithm", ja: "対数", "de": "Logarithmus", "es": "logaritmo", "fr": "logarithme", "it": "logaritmo", "pt-BR": "logaritmo", "id": "logaritma", "ko": "로그", "zh-TW": "對數" }, reading: { en: "log", ja: "ろぐ", "de": "Logarithmus", "es": "logaritmo", "fr": "logarithme", "it": "logaritmo", "pt-BR": "logaritmo", "id": "logaritma", "ko": "로그", "zh-TW": "對數" }, aliases: [], why: null },
  { id: "ln", chars: ["ln"], ascii: [], latex: ["\\ln"], field: "explog", stage: "hs", kind: "compute", via: "engine", ins: "ln()",
    name: { en: "natural logarithm", ja: "自然対数", "de": "natürlicher Logarithmus", "es": "logaritmo natural", "fr": "logarithme népérien", "it": "logaritmo naturale", "pt-BR": "logaritmo natural", "id": "logaritma natural", "ko": "자연로그", "zh-TW": "自然對數" }, reading: { en: "natural log", ja: "えるえぬ", "de": "natürlicher Logarithmus", "es": "logaritmo natural", "fr": "logarithme népérien", "it": "logaritmo naturale", "pt-BR": "logaritmo natural", "id": "logaritma natural", "ko": "자연로그", "zh-TW": "自然對數" }, aliases: [], why: null },
  { id: "lg", chars: ["lg"], ascii: [], latex: ["\\lg"], field: "explog", stage: "hs", kind: "compute", via: "engine", ins: "lg()",
    name: { en: "common logarithm", ja: "常用対数", "de": "Zehnerlogarithmus", "es": "logaritmo decimal", "fr": "logarithme décimal", "it": "logaritmo decimale", "pt-BR": "logaritmo decimal", "id": "logaritma biasa", "ko": "상용로그", "zh-TW": "常用對數" }, reading: { en: "log base ten", ja: "じょうようたいすう", "de": "Logarithmus zur Basis zehn", "es": "logaritmo en base diez", "fr": "logarithme de base dix", "it": "logaritmo in base dieci", "pt-BR": "logaritmo na base dez", "id": "logaritma basis sepuluh", "ko": "상용로그", "zh-TW": "以十為底的對數" }, aliases: [], why: null },
  { id: "lb", chars: ["lb"], ascii: [], latex: ["\\operatorname{lb}"], field: "explog", stage: "univ", kind: "compute", via: "engine", ins: "lb()",
    name: { en: "binary logarithm", ja: "2 を底とする対数", "de": "Zweierlogarithmus", "es": "logaritmo binario", "fr": "logarithme binaire", "it": "logaritmo binario", "pt-BR": "logaritmo binário", "id": "logaritma biner", "ko": "이진 로그", "zh-TW": "二進位對數" }, reading: { en: "log base two", ja: "にをていとするたいすう", "de": "Logarithmus zur Basis zwei", "es": "logaritmo en base dos", "fr": "logarithme de base deux", "it": "logaritmo in base due", "pt-BR": "logaritmo na base dois", "id": "logaritma basis dua", "ko": "밑이 2인 로그", "zh-TW": "以二為底的對數" }, aliases: [], why: null },
  { id: "log-base", chars: ["log₂","log₁₀"], ascii: [], latex: ["\\log_{}"], field: "explog", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "logarithm with a base", ja: "底のある対数", "de": "Logarithmus mit Basis", "es": "logaritmo con base", "fr": "logarithme avec une base", "it": "logaritmo con base", "pt-BR": "logaritmo com base", "id": "logaritma dengan basis", "ko": "밑이 있는 로그", "zh-TW": "有底的對數" }, reading: { en: "log base", ja: "ろぐ…てい", "de": "Logarithmus zur Basis", "es": "logaritmo en base", "fr": "logarithme de base", "it": "logaritmo in base", "pt-BR": "logaritmo na base", "id": "logaritma basis", "ko": "밑이 있는 로그", "zh-TW": "以…為底的對數" }, aliases: [], why: null },
  { id: "lim", chars: ["lim"], ascii: [], latex: ["\\lim_{x\\to a}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "limit", ja: "極限", "de": "Grenzwert", "es": "límite", "fr": "limite", "it": "limite", "pt-BR": "limite", "id": "limit", "ko": "극한", "zh-TW": "極限" }, reading: { en: "limit", ja: "りみっと", "de": "Limes", "es": "límite", "fr": "limite", "it": "limite", "pt-BR": "limite", "id": "limit", "ko": "리미트", "zh-TW": "極限" }, aliases: [], why: null },
  { id: "sum", chars: ["∑","Σ"], ascii: [], latex: ["\\sum_{}^{}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "summation", ja: "総和（シグマ）", "de": "Summe", "es": "sumatoria", "fr": "somme", "it": "sommatoria", "pt-BR": "somatório", "id": "notasi sigma", "ko": "합 (시그마)", "zh-TW": "總和（Σ）" }, reading: { en: "sum", ja: "しぐま", "de": "Summe", "es": "suma", "fr": "somme", "it": "somma", "pt-BR": "soma", "id": "jumlah", "ko": "시그마", "zh-TW": "總和" }, aliases: [], why: null },
  { id: "product", chars: ["∏"], ascii: [], latex: ["\\prod_{}^{}"], field: "calculus", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "product", ja: "総乗（パイ）", "de": "Produkt", "es": "productorio", "fr": "produit", "it": "produttoria", "pt-BR": "produtório", "id": "notasi pi (perkalian)", "ko": "곱 (파이)", "zh-TW": "連乘積（Π）" }, reading: { en: "product", ja: "ぱい（そうじょう）", "de": "Produkt", "es": "producto", "fr": "produit", "it": "prodotto", "pt-BR": "produto", "id": "hasil kali", "ko": "곱", "zh-TW": "連乘積" }, aliases: [], why: null },
  { id: "integral", chars: ["∫"], ascii: [], latex: ["\\int_{}^{}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "integral", ja: "積分", "de": "Integral", "es": "integral", "fr": "intégrale", "it": "integrale", "pt-BR": "integral", "id": "integral", "ko": "적분", "zh-TW": "積分" }, reading: { en: "integral", ja: "いんてぐらる", "de": "Integral", "es": "integral", "fr": "intégrale", "it": "integrale", "pt-BR": "integral", "id": "integral", "ko": "인테그랄", "zh-TW": "積分" }, aliases: [], why: null },
  { id: "double-integral", chars: ["∬"], ascii: [], latex: ["\\iint"], field: "calculus", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "double integral", ja: "2 重積分", "de": "Doppelintegral", "es": "integral doble", "fr": "intégrale double", "it": "integrale doppio", "pt-BR": "integral dupla", "id": "integral lipat dua", "ko": "이중적분", "zh-TW": "二重積分" }, reading: { en: "double integral", ja: "にじゅうせきぶん", "de": "Doppelintegral", "es": "integral doble", "fr": "intégrale double", "it": "integrale doppio", "pt-BR": "integral dupla", "id": "integral lipat dua", "ko": "이중적분", "zh-TW": "二重積分" }, aliases: [], why: null },
  { id: "contour-integral", chars: ["∮"], ascii: [], latex: ["\\oint"], field: "calculus", stage: "adv", kind: "notation", via: "none", ins: "",
    name: { en: "contour integral", ja: "周回積分", "de": "Kurvenintegral", "es": "integral de contorno", "fr": "intégrale curviligne", "it": "integrale di linea chiuso", "pt-BR": "integral de contorno", "id": "integral kontur", "ko": "선적분 (폐곡선)", "zh-TW": "環路積分" }, reading: { en: "contour integral", ja: "しゅうかいせきぶん", "de": "Kurvenintegral", "es": "integral de contorno", "fr": "intégrale curviligne", "it": "integrale di linea", "pt-BR": "integral de contorno", "id": "integral kontur", "ko": "주회적분", "zh-TW": "環路積分" }, aliases: [], why: { en: "Needs a path; QCalc has no path integrals.", ja: "道が要る。QCalc には線積分がない。", de: "Braucht einen Weg; QCalc hat keine Kurvenintegrale.", es: "Necesita un camino; QCalc no tiene integrales de línea.", fr: "Il faut un chemin ; QCalc n’a pas d’intégrales curvilignes.", it: "Serve un cammino; QCalc non ha integrali di linea.", 'pt-BR': "Precisa de um caminho; o QCalc não tem integrais de linha.", id: "Memerlukan lintasan; QCalc tidak punya integral garis.", ko: "경로가 필요합니다. QCalc에는 선적분이 없습니다.", 'zh-TW': "需要路徑；QCalc 沒有線積分。" } },
  { id: "derivative", chars: ["d/dx"], ascii: [], latex: ["\\frac{d}{dx}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "derivative", ja: "微分（導関数）", "de": "Ableitung", "es": "derivada", "fr": "dérivée", "it": "derivata", "pt-BR": "derivada", "id": "turunan", "ko": "도함수", "zh-TW": "導數" }, reading: { en: "d by dx", ja: "でぃーでぃーえっくす", "de": "d nach dx", "es": "de sobre de equis", "fr": "d sur dx", "it": "d su dx", "pt-BR": "d sobre dx", "id": "d per dx", "ko": "디 디엑스", "zh-TW": "d dx" }, aliases: [], why: null },
  { id: "partial", chars: ["∂"], ascii: [], latex: ["\\partial"], field: "calculus", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "partial derivative", ja: "偏微分", "de": "partielle Ableitung", "es": "derivada parcial", "fr": "dérivée partielle", "it": "derivata parziale", "pt-BR": "derivada parcial", "id": "turunan parsial", "ko": "편미분", "zh-TW": "偏導數" }, reading: { en: "partial", ja: "らうんどでぃー", "de": "partiell", "es": "parcial", "fr": "d rond", "it": "d tondo", "pt-BR": "parcial", "id": "parsial", "ko": "라운드", "zh-TW": "偏" }, aliases: [], why: null },
  { id: "nabla", chars: ["∇"], ascii: [], latex: ["\\nabla"], field: "calculus", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "nabla (del)", ja: "ナブラ", "de": "Nabla", "es": "nabla", "fr": "nabla", "it": "nabla", "pt-BR": "nabla", "id": "nabla", "ko": "나블라", "zh-TW": "梯度算子（nabla）" }, reading: { en: "nabla", ja: "なぶら", "de": "Nabla", "es": "nabla", "fr": "nabla", "it": "nabla", "pt-BR": "nabla", "id": "nabla", "ko": "나블라", "zh-TW": "nabla" }, aliases: ["del","gradient","勾配"], why: { en: "Works on functions of several variables; QCalc writes each partial derivative.", ja: "多変数の関数に対する操作。QCalc では偏微分を 1 つずつ書く。", de: "Wirkt auf Funktionen mehrerer Variablen; in QCalc schreibt man jede partielle Ableitung einzeln.", es: "Actúa sobre funciones de varias variables; en QCalc se escribe cada derivada parcial.", fr: "Agit sur des fonctions de plusieurs variables ; dans QCalc, on écrit chaque dérivée partielle.", it: "Agisce su funzioni di più variabili; in QCalc si scrive ogni derivata parziale.", 'pt-BR': "Atua sobre funções de várias variáveis; no QCalc, escreva cada derivada parcial.", id: "Bekerja pada fungsi beberapa variabel; di QCalc tulis setiap turunan parsial.", ko: "다변수 함수에 대한 연산입니다. QCalc에서는 편미분을 하나씩 씁니다.", 'zh-TW': "作用於多變數函數；QCalc 中逐一寫出偏導數。" } },
  { id: "delta-capital", chars: ["Δ"], ascii: [], latex: ["\\Delta"], field: "calculus", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Delta", ja: "デルタ（大文字）", "de": "Delta", "es": "Delta", "fr": "Delta", "it": "Delta", "pt-BR": "Delta", "id": "Delta", "ko": "델타", "zh-TW": "大寫 Delta" }, reading: { en: "delta", ja: "でるた", "de": "Delta", "es": "delta", "fr": "delta", "it": "delta", "pt-BR": "delta", "id": "delta", "ko": "델타", "zh-TW": "delta" }, aliases: [], why: null },
  { id: "vector-arrow", chars: ["⃗"], ascii: [], latex: ["\\vec{a}","\\overrightarrow{AB}"], field: "vector", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "vector arrow", ja: "ベクトルの矢印", "de": "Vektorpfeil", "es": "flecha de vector", "fr": "flèche de vecteur", "it": "freccia di vettore", "pt-BR": "seta de vetor", "id": "panah vektor", "ko": "벡터 화살표", "zh-TW": "向量箭頭" }, reading: { en: "vector", ja: "べくとる", "de": "Vektor", "es": "vector", "fr": "vecteur", "it": "vettore", "pt-BR": "vetor", "id": "vektor", "ko": "벡터", "zh-TW": "向量" }, aliases: [], why: { en: "A mark on a name; QCalc writes the vector as a list: [1, 2].", ja: "名前に付ける印。QCalc ではベクトルを並びで書く：[1, 2]。", de: "Ein Zeichen an einem Namen; QCalc schreibt den Vektor als Liste: [1, 2].", es: "Una marca sobre un nombre; QCalc escribe el vector como lista: [1, 2].", fr: "Une marque sur un nom ; QCalc écrit le vecteur comme une liste : [1, 2].", it: "Un segno su un nome; QCalc scrive il vettore come lista: [1, 2].", 'pt-BR': "Uma marca sobre um nome; o QCalc escreve o vetor como lista: [1, 2].", id: "Tanda pada nama; QCalc menulis vektor sebagai daftar: [1, 2].", ko: "이름에 붙이는 표시입니다. QCalc에서는 벡터를 [1, 2]처럼 나열해 씁니다.", 'zh-TW': "加在名稱上的記號；QCalc 把向量寫成列：[1, 2]。" } },
  { id: "norm", chars: ["‖"], ascii: [], latex: ["\\left\\|\\right\\|"], field: "vector", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "norm", ja: "ノルム（大きさ）", "de": "Norm", "es": "norma", "fr": "norme", "it": "norma", "pt-BR": "norma", "id": "norma", "ko": "노름", "zh-TW": "範數" }, reading: { en: "norm of", ja: "のるむ", "de": "Norm von", "es": "norma de", "fr": "norme de", "it": "norma di", "pt-BR": "norma de", "id": "norma dari", "ko": "노름", "zh-TW": "的範數" }, aliases: [], why: null },
  { id: "dot", chars: ["dot"], ascii: [], latex: ["\\cdot"], field: "vector", stage: "hs", kind: "compute", via: "engine", ins: "dot()",
    name: { en: "dot product", ja: "内積", "de": "Skalarprodukt", "es": "producto escalar", "fr": "produit scalaire", "it": "prodotto scalare", "pt-BR": "produto escalar", "id": "hasil kali titik", "ko": "내적", "zh-TW": "內積" }, reading: { en: "dot product", ja: "ないせき", "de": "Skalarprodukt", "es": "producto escalar", "fr": "produit scalaire", "it": "prodotto scalare", "pt-BR": "produto escalar", "id": "hasil kali titik", "ko": "내적", "zh-TW": "內積" }, aliases: [], why: null },
  { id: "cross", chars: ["cross"], ascii: [], latex: ["\\times"], field: "vector", stage: "univ", kind: "compute", via: "engine", ins: "cross()",
    name: { en: "cross product", ja: "外積", "de": "Kreuzprodukt", "es": "producto vectorial", "fr": "produit vectoriel", "it": "prodotto vettoriale", "pt-BR": "produto vetorial", "id": "hasil kali silang", "ko": "외적", "zh-TW": "外積" }, reading: { en: "cross product", ja: "がいせき", "de": "Kreuzprodukt", "es": "producto vectorial", "fr": "produit vectoriel", "it": "prodotto vettoriale", "pt-BR": "produto vetorial", "id": "hasil kali silang", "ko": "외적", "zh-TW": "外積" }, aliases: [], why: null },
  { id: "transpose", chars: ["ᵀ","⊤"], ascii: [], latex: ["^{\\mathsf{T}}","^{T}"], field: "matrix", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "transpose", ja: "転置", "de": "Transponierte", "es": "traspuesta", "fr": "transposée", "it": "trasposta", "pt-BR": "transposta", "id": "transpos", "ko": "전치", "zh-TW": "轉置" }, reading: { en: "transpose", ja: "てんち", "de": "transponiert", "es": "traspuesta", "fr": "transposée", "it": "trasposta", "pt-BR": "transposta", "id": "transpos", "ko": "전치", "zh-TW": "轉置" }, aliases: [], why: null },
  { id: "det", chars: ["det"], ascii: [], latex: ["\\det"], field: "matrix", stage: "univ", kind: "compute", via: "engine", ins: "det()",
    name: { en: "determinant", ja: "行列式", "de": "Determinante", "es": "determinante", "fr": "déterminant", "it": "determinante", "pt-BR": "determinante", "id": "determinan", "ko": "행렬식", "zh-TW": "行列式" }, reading: { en: "determinant", ja: "ぎょうれつしき", "de": "Determinante", "es": "determinante", "fr": "déterminant", "it": "determinante", "pt-BR": "determinante", "id": "determinan", "ko": "행렬식", "zh-TW": "行列式" }, aliases: [], why: null },
  { id: "trace", chars: ["tr"], ascii: [], latex: ["\\operatorname{tr}"], field: "matrix", stage: "univ", kind: "compute", via: "engine", ins: "tr()",
    name: { en: "trace", ja: "トレース（跡）", "de": "Spur", "es": "traza", "fr": "trace", "it": "traccia", "pt-BR": "traço", "id": "trace (teras)", "ko": "대각합", "zh-TW": "跡" }, reading: { en: "trace", ja: "とれーす", "de": "Spur", "es": "traza", "fr": "trace", "it": "traccia", "pt-BR": "traço", "id": "trace", "ko": "트레이스", "zh-TW": "跡" }, aliases: [], why: null },
  { id: "rank", chars: ["rank"], ascii: [], latex: ["\\operatorname{rank}"], field: "matrix", stage: "univ", kind: "split", via: "engine", ins: "rank()",
    name: { en: "rank", ja: "階数（ランク）", "de": "Rang", "es": "rango", "fr": "rang", "it": "rango", "pt-BR": "posto", "id": "rank", "ko": "계수", "zh-TW": "秩" }, reading: { en: "rank", ja: "らんく", "de": "Rang", "es": "rango", "fr": "rang", "it": "rango", "pt-BR": "posto", "id": "rank", "ko": "랭크", "zh-TW": "秩" }, aliases: [], why: null },
  { id: "identity-matrix", chars: ["I"], ascii: [], latex: ["I","E"], field: "matrix", stage: "univ", kind: "split", via: "engine", ins: "I()",
    name: { en: "identity matrix", ja: "単位行列", "de": "Einheitsmatrix", "es": "matriz identidad", "fr": "matrice identité", "it": "matrice identità", "pt-BR": "matriz identidade", "id": "matriks identitas", "ko": "단위행렬", "zh-TW": "單位矩陣" }, reading: { en: "identity", ja: "たんいぎょうれつ", "de": "Einheitsmatrix", "es": "identidad", "fr": "identité", "it": "identità", "pt-BR": "identidade", "id": "identitas", "ko": "단위행렬", "zh-TW": "單位矩陣" }, aliases: [], why: null },
  { id: "angle-brackets", chars: ["⟨","⟩"], ascii: [], latex: ["\\langle\\rangle"], field: "vector", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "angle brackets", ja: "山かっこ（内積）", "de": "spitze Klammern", "es": "corchetes angulares", "fr": "chevrons", "it": "parentesi angolari", "pt-BR": "colchetes angulares", "id": "kurung sudut", "ko": "꺾쇠괄호", "zh-TW": "角括號" }, reading: { en: "angle brackets", ja: "やまかっこ", "de": "spitze Klammern", "es": "corchetes angulares", "fr": "chevrons", "it": "parentesi angolari", "pt-BR": "colchetes angulares", "id": "kurung sudut", "ko": "꺾쇠괄호", "zh-TW": "角括號" }, aliases: [], why: { en: "QCalc writes dot(a, b).", ja: "QCalc では dot(a, b) と書く。", de: "QCalc schreibt dot(a, b).", es: "QCalc escribe dot(a, b).", fr: "QCalc écrit dot(a, b).", it: "QCalc scrive dot(a, b).", 'pt-BR': "O QCalc escreve dot(a, b).", id: "QCalc menulis dot(a, b).", ko: "QCalc에서는 dot(a, b)로 씁니다.", 'zh-TW': "QCalc 寫成 dot(a, b)。" } },
  { id: "tensor", chars: ["⊗"], ascii: [], latex: ["\\otimes"], field: "matrix", stage: "adv", kind: "notation", via: "none", ins: "",
    name: { en: "tensor product", ja: "テンソル積", "de": "Tensorprodukt", "es": "producto tensorial", "fr": "produit tensoriel", "it": "prodotto tensoriale", "pt-BR": "produto tensorial", "id": "hasil kali tensor", "ko": "텐서곱", "zh-TW": "張量積" }, reading: { en: "tensor", ja: "てんそるせき", "de": "Tensor", "es": "tensor", "fr": "tensoriel", "it": "tensore", "pt-BR": "tensor", "id": "tensor", "ko": "텐서", "zh-TW": "張量" }, aliases: [], why: { en: "Not in QCalc.", ja: "QCalc にはない。", de: "Nicht in QCalc.", es: "No está en QCalc.", fr: "Absent de QCalc.", it: "Non presente in QCalc.", 'pt-BR': "Não existe no QCalc.", id: "Tidak ada di QCalc.", ko: "QCalc에는 없습니다.", 'zh-TW': "QCalc 沒有此功能。" } },
  { id: "conjugate", chars: ["z̄"], ascii: [], latex: ["\\overline{z}","z^{*}"], field: "complex", stage: "hs", kind: "compute", via: "engine", ins: "z̄()",
    name: { en: "complex conjugate", ja: "共役複素数", "de": "konjugiert komplex", "es": "conjugado complejo", "fr": "conjugué", "it": "coniugato complesso", "pt-BR": "conjugado complexo", "id": "konjugat kompleks", "ko": "켤레복소수", "zh-TW": "共軛複數" }, reading: { en: "conjugate of", ja: "きょうやく", "de": "konjugiert", "es": "conjugado de", "fr": "conjugué de", "it": "coniugato di", "pt-BR": "conjugado de", "id": "konjugat dari", "ko": "켤레", "zh-TW": "的共軛" }, aliases: [], why: null },
  { id: "re", chars: ["Re"], ascii: [], latex: ["\\operatorname{Re}"], field: "complex", stage: "univ", kind: "compute", via: "engine", ins: "Re()",
    name: { en: "real part", ja: "実部", "de": "Realteil", "es": "parte real", "fr": "partie réelle", "it": "parte reale", "pt-BR": "parte real", "id": "bagian real", "ko": "실수부", "zh-TW": "實部" }, reading: { en: "real part of", ja: "じつぶ", "de": "Realteil von", "es": "parte real de", "fr": "partie réelle de", "it": "parte reale di", "pt-BR": "parte real de", "id": "bagian real dari", "ko": "실수부", "zh-TW": "的實部" }, aliases: [], why: null },
  { id: "im", chars: ["Im"], ascii: [], latex: ["\\operatorname{Im}"], field: "complex", stage: "univ", kind: "compute", via: "engine", ins: "Im()",
    name: { en: "imaginary part", ja: "虚部", "de": "Imaginärteil", "es": "parte imaginaria", "fr": "partie imaginaire", "it": "parte immaginaria", "pt-BR": "parte imaginária", "id": "bagian imajiner", "ko": "허수부", "zh-TW": "虛部" }, reading: { en: "imaginary part of", ja: "きょぶ", "de": "Imaginärteil von", "es": "parte imaginaria de", "fr": "partie imaginaire de", "it": "parte immaginaria di", "pt-BR": "parte imaginária de", "id": "bagian imajiner dari", "ko": "허수부", "zh-TW": "的虛部" }, aliases: [], why: null },
  { id: "arg", chars: ["arg"], ascii: [], latex: ["\\arg"], field: "complex", stage: "hs", kind: "compute", via: "engine", ins: "arg()",
    name: { en: "argument (of a complex number)", ja: "偏角", "de": "Argument (einer komplexen Zahl)", "es": "argumento (de un número complejo)", "fr": "argument (d’un nombre complexe)", "it": "argomento (di un numero complesso)", "pt-BR": "argumento (de um número complexo)", "id": "argumen (bilangan kompleks)", "ko": "편각 (복소수)", "zh-TW": "輻角（複數）" }, reading: { en: "argument of", ja: "へんかく", "de": "Argument von", "es": "argumento de", "fr": "argument de", "it": "argomento di", "pt-BR": "argumento de", "id": "argumen dari", "ko": "편각", "zh-TW": "的輻角" }, aliases: [], why: null },
  { id: "combination", chars: ["ₙCᵣ"], ascii: [], latex: ["\\binom{n}{r}","{}_{n}\\mathrm{C}_{r}"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "combinations", ja: "組合せ", "de": "Kombinationen", "es": "combinaciones", "fr": "combinaisons", "it": "combinazioni", "pt-BR": "combinações", "id": "kombinasi", "ko": "조합", "zh-TW": "組合" }, reading: { en: "n choose r", ja: "えぬしーあーる", "de": "n über r", "es": "n sobre r", "fr": "r parmi n", "it": "n su r", "pt-BR": "n escolhe r", "id": "kombinasi r dari n", "ko": "n 씨 r", "zh-TW": "n 取 r" }, aliases: [], why: null },
  { id: "permutation", chars: ["ₙPᵣ"], ascii: [], latex: ["{}_{n}\\mathrm{P}_{r}"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "permutations", ja: "順列", "de": "Variationen", "es": "variaciones", "fr": "arrangements", "it": "disposizioni", "pt-BR": "arranjos", "id": "permutasi", "ko": "순열", "zh-TW": "排列" }, reading: { en: "n P r", ja: "えぬぴーあーる", "de": "n P r", "es": "n P r", "fr": "n P r", "it": "n P r", "pt-BR": "n P r", "id": "permutasi r dari n", "ko": "n 피 r", "zh-TW": "n P r" }, aliases: [], why: null },
  { id: "repeated-combination", chars: ["ₙHᵣ"], ascii: [], latex: ["{}_{n}\\mathrm{H}_{r}"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "combinations with repetition", ja: "重複組合せ", "de": "Kombinationen mit Wiederholung", "es": "combinaciones con repetición", "fr": "combinaisons avec répétition", "it": "combinazioni con ripetizione", "pt-BR": "combinações com repetição", "id": "kombinasi dengan pengulangan", "ko": "중복조합", "zh-TW": "重複組合" }, reading: { en: "n H r", ja: "えぬえいちあーる", "de": "n H r", "es": "n H r", "fr": "n H r", "it": "n H r", "pt-BR": "n H r", "id": "n H r", "ko": "n 에이치 r", "zh-TW": "n H r" }, aliases: [], why: null },
  { id: "probability", chars: ["P"], ascii: [], latex: ["P(A)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "probability", ja: "確率", "de": "Wahrscheinlichkeit", "es": "probabilidad", "fr": "probabilité", "it": "probabilità", "pt-BR": "probabilidade", "id": "peluang", "ko": "확률", "zh-TW": "機率" }, reading: { en: "probability of", ja: "かくりつ", "de": "Wahrscheinlichkeit von", "es": "probabilidad de", "fr": "probabilité de", "it": "probabilità di", "pt-BR": "probabilidade de", "id": "peluang dari", "ko": "확률", "zh-TW": "的機率" }, aliases: [], why: { en: "Names a probability; QCalc computes the numbers that make it (comb, fractions).", ja: "確率の名前。QCalc はそれを作る数（comb、分数）を計算する。", de: "Benennt eine Wahrscheinlichkeit; QCalc berechnet die Zahlen, aus denen sie besteht (comb, Brüche).", es: "Nombra una probabilidad; QCalc calcula los números que la forman (comb, fracciones).", fr: "Nomme une probabilité ; QCalc calcule les nombres qui la forment (comb, fractions).", it: "Indica una probabilità; QCalc calcola i numeri che la formano (comb, frazioni).", 'pt-BR': "Nomeia uma probabilidade; o QCalc calcula os números que a formam (comb, frações).", id: "Menamai sebuah peluang; QCalc menghitung bilangan yang membentuknya (comb, pecahan).", ko: "확률의 이름입니다. QCalc는 그것을 이루는 수(comb, 분수)를 계산합니다.", 'zh-TW': "機率的名稱；QCalc 計算組成它的數（comb、分數）。" } },
  { id: "conditional", chars: ["P(A|B)","P_A(B)"], ascii: [], latex: ["P(A\\mid B)","P_{A}(B)"], field: "probability", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "conditional probability", ja: "条件付き確率", "de": "bedingte Wahrscheinlichkeit", "es": "probabilidad condicionada", "fr": "probabilité conditionnelle", "it": "probabilità condizionata", "pt-BR": "probabilidade condicional", "id": "peluang bersyarat", "ko": "조건부 확률", "zh-TW": "條件機率" }, reading: { en: "probability of A given B", ja: "じょうけんつきかくりつ", "de": "Wahrscheinlichkeit von A unter B", "es": "probabilidad de A dado B", "fr": "probabilité de A sachant B", "it": "probabilità di A dato B", "pt-BR": "probabilidade de A dado B", "id": "peluang A jika B", "ko": "B일 때 A의 확률", "zh-TW": "在 B 下 A 的機率" }, aliases: [], why: null },
  { id: "expectation", chars: ["E(X)"], ascii: [], latex: ["E(X)","\\mathbb{E}[X]"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "expected value", ja: "期待値", "de": "Erwartungswert", "es": "esperanza", "fr": "espérance", "it": "valore atteso", "pt-BR": "valor esperado", "id": "nilai harapan", "ko": "기댓값", "zh-TW": "期望值" }, reading: { en: "expected value of", ja: "きたいち", "de": "Erwartungswert von", "es": "esperanza de", "fr": "espérance de", "it": "valore atteso di", "pt-BR": "valor esperado de", "id": "nilai harapan dari", "ko": "기댓값", "zh-TW": "的期望值" }, aliases: [], why: { en: "Names a value; QCalc computes the sum that makes it.", ja: "値の名前。QCalc はそれを作る和を計算する。", de: "Benennt einen Wert; QCalc berechnet die Summe, aus der er besteht.", es: "Nombra un valor; QCalc calcula la suma que lo forma.", fr: "Nomme une valeur ; QCalc calcule la somme qui la forme.", it: "Indica un valore; QCalc calcola la somma che lo forma.", 'pt-BR': "Nomeia um valor; o QCalc calcula a soma que o forma.", id: "Menamai sebuah nilai; QCalc menghitung jumlah yang membentuknya.", ko: "값의 이름입니다. QCalc는 그것을 이루는 합을 계산합니다.", 'zh-TW': "值的名稱；QCalc 計算組成它的和。" } },
  { id: "variance", chars: ["V(X)"], ascii: [], latex: ["V(X)","\\operatorname{Var}(X)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "variance", ja: "分散", "de": "Varianz", "es": "varianza", "fr": "variance", "it": "varianza", "pt-BR": "variância", "id": "variansi", "ko": "분산", "zh-TW": "變異數" }, reading: { en: "variance of", ja: "ぶんさん", "de": "Varianz von", "es": "varianza de", "fr": "variance de", "it": "varianza di", "pt-BR": "variância de", "id": "variansi dari", "ko": "분산", "zh-TW": "的變異數" }, aliases: [], why: { en: "Names a value; QCalc's statistics compute it from data.", ja: "値の名前。QCalc の統計はデータから計算する。", de: "Benennt einen Wert; die Statistik von QCalc berechnet ihn aus Daten.", es: "Nombra un valor; la estadística de QCalc lo calcula a partir de datos.", fr: "Nomme une valeur ; les statistiques de QCalc la calculent à partir de données.", it: "Indica un valore; la statistica di QCalc lo calcola dai dati.", 'pt-BR': "Nomeia um valor; a estatística do QCalc o calcula a partir de dados.", id: "Menamai sebuah nilai; statistik QCalc menghitungnya dari data.", ko: "값의 이름입니다. QCalc의 통계가 데이터로 계산합니다.", 'zh-TW': "值的名稱；QCalc 的統計從資料計算它。" } },
  { id: "mean-bar", chars: ["x̄"], ascii: [], latex: ["\\bar{x}","\\overline{x}"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "mean (bar)", ja: "平均（バー）", "de": "Mittelwert (Querstrich)", "es": "media (barra)", "fr": "moyenne (barre)", "it": "media (barra)", "pt-BR": "média (barra)", "id": "rata-rata (garis atas)", "ko": "평균 (윗줄)", "zh-TW": "平均（上橫線）" }, reading: { en: "x bar", ja: "えっくすばー", "de": "x quer", "es": "x barra", "fr": "x barre", "it": "x barrato", "pt-BR": "x barra", "id": "x bar", "ko": "엑스 바", "zh-TW": "x bar" }, aliases: [], why: { en: "A mark on a name; QCalc computes mean(…) of data.", ja: "名前に付ける印。QCalc は mean(…) で平均を計算する。", de: "Ein Zeichen an einem Namen; QCalc berechnet mean(…) von Daten.", es: "Una marca sobre un nombre; QCalc calcula mean(…) de datos.", fr: "Une marque sur un nom ; QCalc calcule mean(…) de données.", it: "Un segno su un nome; QCalc calcola mean(…) dei dati.", 'pt-BR': "Uma marca sobre um nome; o QCalc calcula mean(…) de dados.", id: "Tanda pada sebuah nama; QCalc menghitung mean(…) dari data.", ko: "이름에 붙이는 표시입니다. QCalc는 mean(…)으로 데이터의 평균을 계산합니다.", 'zh-TW': "加在名稱上的記號；QCalc 用 mean(…) 計算資料的平均。" } },
  { id: "normal-dist", chars: ["N(μ, σ²)"], ascii: [], latex: ["N(\\mu,\\sigma^2)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "normal distribution", ja: "正規分布", "de": "Normalverteilung", "es": "distribución normal", "fr": "loi normale", "it": "distribuzione normale", "pt-BR": "distribuição normal", "id": "distribusi normal", "ko": "정규분포", "zh-TW": "常態分布" }, reading: { en: "normal distribution", ja: "せいきぶんぷ", "de": "Normalverteilung", "es": "distribución normal", "fr": "loi normale", "it": "distribuzione normale", "pt-BR": "distribuição normal", "id": "distribusi normal", "ko": "정규분포", "zh-TW": "常態分布" }, aliases: [], why: { en: "Names a distribution; QCalc's statistics tools compute with it.", ja: "分布の名前。QCalc の統計の道具で計算する。", de: "Benennt eine Verteilung; die Statistikwerkzeuge von QCalc rechnen damit.", es: "Nombra una distribución; las herramientas de estadística de QCalc calculan con ella.", fr: "Nomme une loi ; les outils de statistiques de QCalc calculent avec elle.", it: "Indica una distribuzione; gli strumenti di statistica di QCalc calcolano con essa.", 'pt-BR': "Nomeia uma distribuição; as ferramentas de estatística do QCalc calculam com ela.", id: "Menamai sebuah distribusi; alat statistik QCalc menghitung dengannya.", ko: "분포의 이름입니다. QCalc의 통계 도구로 계산합니다.", 'zh-TW': "分布的名稱；QCalc 的統計工具用它計算。" } },
  { id: "binomial-dist", chars: ["B(n, p)"], ascii: [], latex: ["B(n,p)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "binomial distribution", ja: "二項分布", "de": "Binomialverteilung", "es": "distribución binomial", "fr": "loi binomiale", "it": "distribuzione binomiale", "pt-BR": "distribuição binomial", "id": "distribusi binomial", "ko": "이항분포", "zh-TW": "二項分布" }, reading: { en: "binomial distribution", ja: "にこうぶんぷ", "de": "Binomialverteilung", "es": "distribución binomial", "fr": "loi binomiale", "it": "distribuzione binomiale", "pt-BR": "distribuição binomial", "id": "distribusi binomial", "ko": "이항분포", "zh-TW": "二項分布" }, aliases: [], why: { en: "Names a distribution.", ja: "分布の名前。", de: "Benennt eine Verteilung.", es: "Nombra una distribución.", fr: "Nomme une loi.", it: "Indica una distribuzione.", 'pt-BR': "Nomeia uma distribuição.", id: "Menamai sebuah distribusi.", ko: "분포의 이름입니다.", 'zh-TW': "分布的名稱。" } },
  { id: "distributed", chars: ["∼"], ascii: [], latex: ["\\sim"], field: "probability", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "is distributed as; similar", ja: "分布に従う・相似", "de": "ist verteilt wie; ähnlich", "es": "se distribuye como; semejante", "fr": "suit la loi ; semblable", "it": "si distribuisce come; simile", "pt-BR": "segue a distribuição; semelhante", "id": "berdistribusi; sebangun", "ko": "분포를 따른다; 닮음", "zh-TW": "服從分布；相似" }, reading: { en: "tilde", ja: "にょろ", "de": "Tilde", "es": "tilde", "fr": "tilde", "it": "tilde", "pt-BR": "til", "id": "tilde", "ko": "물결표", "zh-TW": "波浪號" }, aliases: [], why: { en: "A statement.", ja: "主張。", de: "Eine Aussage.", es: "Una afirmación.", fr: "Une affirmation.", it: "Un’affermazione.", 'pt-BR': "Uma afirmação.", id: "Sebuah pernyataan.", ko: "주장입니다.", 'zh-TW': "是敘述。" } },
  // (12-19, measured: the engine reads r∠θ as a complex number in polar form, 5∠30° = 5 cis(30°); in a figure ∠ABC names an angle)
  { id: "angle", chars: ["∠"], ascii: [], latex: ["\\angle"], field: "geometry", stage: "jhs", kind: "split", via: "engine", ins: "∠",
    name: { en: "angle", ja: "角", "de": "Winkel", "es": "ángulo", "fr": "angle", "it": "angolo", "pt-BR": "ângulo", "id": "sudut", "ko": "각", "zh-TW": "角" }, reading: { en: "angle", ja: "かく", "de": "Winkel", "es": "ángulo", "fr": "angle", "it": "angolo", "pt-BR": "ângulo", "id": "sudut", "ko": "각", "zh-TW": "角" }, aliases: ["polar", "cis"], why: null },
  { id: "triangle", chars: ["△"], ascii: [], latex: ["\\triangle"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "triangle", ja: "三角形", "de": "Dreieck", "es": "triángulo", "fr": "triangle", "it": "triangolo", "pt-BR": "triângulo", "id": "segitiga", "ko": "삼각형", "zh-TW": "三角形" }, reading: { en: "triangle", ja: "さんかっけい", "de": "Dreieck", "es": "triángulo", "fr": "triangle", "it": "triangolo", "pt-BR": "triângulo", "id": "segitiga", "ko": "삼각형", "zh-TW": "三角形" }, aliases: [], why: { en: "Names a figure.", ja: "図形の名前。", de: "Benennt eine Figur.", es: "Nombra una figura.", fr: "Nomme une figure.", it: "Dà il nome a una figura.", 'pt-BR': "Dá nome a uma figura.", id: "Menamai sebuah bangun.", ko: "도형의 이름입니다.", 'zh-TW': "圖形的名稱。" } },
  { id: "perpendicular", chars: ["⊥"], ascii: [], latex: ["\\perp"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "perpendicular", ja: "垂直", "de": "senkrecht", "es": "perpendicular", "fr": "perpendiculaire", "it": "perpendicolare", "pt-BR": "perpendicular", "id": "tegak lurus", "ko": "수직", "zh-TW": "垂直" }, reading: { en: "is perpendicular to", ja: "すいちょく", "de": "steht senkrecht auf", "es": "es perpendicular a", "fr": "est perpendiculaire à", "it": "è perpendicolare a", "pt-BR": "é perpendicular a", "id": "tegak lurus pada", "ko": "수직이다", "zh-TW": "垂直於" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "parallel", chars: ["∥"], ascii: [], latex: ["\\parallel"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "parallel", ja: "平行", "de": "parallel", "es": "paralelo", "fr": "parallèle", "it": "parallelo", "pt-BR": "paralelo", "id": "sejajar", "ko": "평행", "zh-TW": "平行" }, reading: { en: "is parallel to", ja: "へいこう", "de": "ist parallel zu", "es": "es paralelo a", "fr": "est parallèle à", "it": "è parallelo a", "pt-BR": "é paralelo a", "id": "sejajar dengan", "ko": "평행하다", "zh-TW": "平行於" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "congruent", chars: ["≅"], ascii: [], latex: ["\\cong"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "congruent", ja: "合同", "de": "kongruent", "es": "congruente", "fr": "isométrique", "it": "congruente", "pt-BR": "congruente", "id": "kongruen", "ko": "합동", "zh-TW": "全等" }, reading: { en: "is congruent to", ja: "ごうどう", "de": "ist kongruent zu", "es": "es congruente con", "fr": "est isométrique à", "it": "è congruente a", "pt-BR": "é congruente a", "id": "kongruen dengan", "ko": "합동이다", "zh-TW": "全等於" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "similar", chars: ["∽"], ascii: [], latex: ["\\backsim"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "similar", ja: "相似", "de": "ähnlich", "es": "semejante", "fr": "semblable", "it": "simile", "pt-BR": "semelhante", "id": "sebangun", "ko": "닮음", "zh-TW": "相似" }, reading: { en: "is similar to", ja: "そうじ", "de": "ist ähnlich zu", "es": "es semejante a", "fr": "est semblable à", "it": "è simile a", "pt-BR": "é semelhante a", "id": "sebangun dengan", "ko": "닮았다", "zh-TW": "相似於" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "arc", chars: ["⌒"], ascii: [], latex: ["\\overset{\\frown}{AB}"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "arc", ja: "弧", "de": "Bogen", "es": "arco", "fr": "arc", "it": "arco", "pt-BR": "arco", "id": "busur", "ko": "호", "zh-TW": "弧" }, reading: { en: "arc", ja: "こ", "de": "Bogen", "es": "arco", "fr": "arc", "it": "arco", "pt-BR": "arco", "id": "busur", "ko": "호", "zh-TW": "弧" }, aliases: [], why: { en: "Names a part of a circle.", ja: "円の一部の名前。", de: "Benennt einen Teil eines Kreises.", es: "Nombra una parte de una circunferencia.", fr: "Nomme une partie d’un cercle.", it: "Dà il nome a una parte di una circonferenza.", 'pt-BR': "Dá nome a uma parte de uma circunferência.", id: "Menamai bagian dari lingkaran.", ko: "원의 일부의 이름입니다.", 'zh-TW': "圓的一部分的名稱。" } },
  { id: "ratio", chars: ["∶",":"], ascii: [], latex: [":"], field: "arith", stage: "elem", kind: "notation", via: "none", ins: "",
    name: { en: "ratio", ja: "比", "de": "Verhältnis", "es": "razón", "fr": "rapport", "it": "rapporto", "pt-BR": "razão", "id": "perbandingan", "ko": "비", "zh-TW": "比" }, reading: { en: "to", ja: "たい", "de": "zu", "es": "es a", "fr": "est à", "it": "sta a", "pt-BR": "está para", "id": "banding", "ko": "대", "zh-TW": "比" }, aliases: [], why: { en: "A pair of numbers, not one value: QCalc writes a/b for its value.", ja: "2 つの数の組で、1 つの値ではない。値は a/b で計算する。", de: "Ein Zahlenpaar, kein einzelner Wert: Für den Wert schreibt QCalc a/b.", es: "Un par de números, no un solo valor: para su valor, QCalc escribe a/b.", fr: "Une paire de nombres, pas une seule valeur : pour sa valeur, QCalc écrit a/b.", it: "Una coppia di numeri, non un valore: per il suo valore QCalc scrive a/b.", 'pt-BR': "Um par de números, não um único valor: para o valor, o QCalc escreve a/b.", id: "Pasangan dua bilangan, bukan satu nilai: untuk nilainya QCalc menulis a/b.", ko: "하나의 값이 아니라 두 수의 쌍입니다. 값은 a/b로 계산합니다.", 'zh-TW': "是兩個數的組，不是一個值：其值在 QCalc 中寫成 a/b。" } },
  { id: "greek-alpha", chars: ["α"], ascii: [], latex: ["\\alpha"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter alpha", ja: "ギリシャ文字 アルファ", "de": "griechischer Buchstabe Alpha", "es": "letra griega alfa", "fr": "lettre grecque alpha", "it": "lettera greca alfa", "pt-BR": "letra grega alfa", "id": "huruf Yunani alfa", "ko": "그리스 문자 알파", "zh-TW": "希臘字母 alpha" }, reading: { en: "alpha", ja: "アルファ", "de": "Alpha", "es": "alfa", "fr": "alpha", "it": "alfa", "pt-BR": "alfa", "id": "alfa", "ko": "알파", "zh-TW": "alpha" }, aliases: [], why: null },
  { id: "greek-beta", chars: ["β"], ascii: [], latex: ["\\beta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter beta", ja: "ギリシャ文字 ベータ", "de": "griechischer Buchstabe Beta", "es": "letra griega beta", "fr": "lettre grecque bêta", "it": "lettera greca beta", "pt-BR": "letra grega beta", "id": "huruf Yunani beta", "ko": "그리스 문자 베타", "zh-TW": "希臘字母 beta" }, reading: { en: "beta", ja: "ベータ", "de": "Beta", "es": "beta", "fr": "bêta", "it": "beta", "pt-BR": "beta", "id": "beta", "ko": "베타", "zh-TW": "beta" }, aliases: [], why: null },
  { id: "greek-gamma", chars: ["γ"], ascii: [], latex: ["\\gamma"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter gamma", ja: "ギリシャ文字 ガンマ", "de": "griechischer Buchstabe Gamma", "es": "letra griega gamma", "fr": "lettre grecque gamma", "it": "lettera greca gamma", "pt-BR": "letra grega gama", "id": "huruf Yunani gamma", "ko": "그리스 문자 감마", "zh-TW": "希臘字母 gamma" }, reading: { en: "gamma", ja: "ガンマ", "de": "Gamma", "es": "gamma", "fr": "gamma", "it": "gamma", "pt-BR": "gama", "id": "gamma", "ko": "감마", "zh-TW": "gamma" }, aliases: [], why: null },
  { id: "greek-delta", chars: ["δ"], ascii: [], latex: ["\\delta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter delta", ja: "ギリシャ文字 デルタ", "de": "griechischer Buchstabe Delta", "es": "letra griega delta", "fr": "lettre grecque delta", "it": "lettera greca delta", "pt-BR": "letra grega delta", "id": "huruf Yunani delta", "ko": "그리스 문자 델타", "zh-TW": "希臘字母 delta" }, reading: { en: "delta", ja: "デルタ", "de": "Delta", "es": "delta", "fr": "delta", "it": "delta", "pt-BR": "delta", "id": "delta", "ko": "델타", "zh-TW": "delta" }, aliases: [], why: null },
  { id: "greek-epsilon", chars: ["ε"], ascii: [], latex: ["\\varepsilon"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter epsilon", ja: "ギリシャ文字 イプシロン", "de": "griechischer Buchstabe Epsilon", "es": "letra griega épsilon", "fr": "lettre grecque epsilon", "it": "lettera greca epsilon", "pt-BR": "letra grega épsilon", "id": "huruf Yunani epsilon", "ko": "그리스 문자 엡실론", "zh-TW": "希臘字母 epsilon" }, reading: { en: "epsilon", ja: "イプシロン", "de": "Epsilon", "es": "épsilon", "fr": "epsilon", "it": "epsilon", "pt-BR": "épsilon", "id": "epsilon", "ko": "엡실론", "zh-TW": "epsilon" }, aliases: [], why: null },
  { id: "greek-zeta", chars: ["ζ"], ascii: [], latex: ["\\zeta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter zeta", ja: "ギリシャ文字 ゼータ", "de": "griechischer Buchstabe Zeta", "es": "letra griega dseta", "fr": "lettre grecque zêta", "it": "lettera greca zeta", "pt-BR": "letra grega zeta", "id": "huruf Yunani zeta", "ko": "그리스 문자 제타", "zh-TW": "希臘字母 zeta" }, reading: { en: "zeta", ja: "ゼータ", "de": "Zeta", "es": "dseta", "fr": "zêta", "it": "zeta", "pt-BR": "zeta", "id": "zeta", "ko": "제타", "zh-TW": "zeta" }, aliases: [], why: null },
  { id: "greek-eta", chars: ["η"], ascii: [], latex: ["\\eta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter eta", ja: "ギリシャ文字 イータ", "de": "griechischer Buchstabe Eta", "es": "letra griega eta", "fr": "lettre grecque êta", "it": "lettera greca eta", "pt-BR": "letra grega eta", "id": "huruf Yunani eta", "ko": "그리스 문자 에타", "zh-TW": "希臘字母 eta" }, reading: { en: "eta", ja: "イータ", "de": "Eta", "es": "eta", "fr": "êta", "it": "eta", "pt-BR": "eta", "id": "eta", "ko": "에타", "zh-TW": "eta" }, aliases: [], why: null },
  { id: "greek-theta", chars: ["θ"], ascii: [], latex: ["\\theta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter theta", ja: "ギリシャ文字 シータ", "de": "griechischer Buchstabe Theta", "es": "letra griega theta", "fr": "lettre grecque thêta", "it": "lettera greca theta", "pt-BR": "letra grega teta", "id": "huruf Yunani theta", "ko": "그리스 문자 세타", "zh-TW": "希臘字母 theta" }, reading: { en: "theta", ja: "シータ", "de": "Theta", "es": "theta", "fr": "thêta", "it": "theta", "pt-BR": "teta", "id": "theta", "ko": "세타", "zh-TW": "theta" }, aliases: [], why: null },
  { id: "greek-iota", chars: ["ι"], ascii: [], latex: ["\\iota"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter iota", ja: "ギリシャ文字 イオタ", "de": "griechischer Buchstabe Iota", "es": "letra griega iota", "fr": "lettre grecque iota", "it": "lettera greca iota", "pt-BR": "letra grega iota", "id": "huruf Yunani iota", "ko": "그리스 문자 이오타", "zh-TW": "希臘字母 iota" }, reading: { en: "iota", ja: "イオタ", "de": "Iota", "es": "iota", "fr": "iota", "it": "iota", "pt-BR": "iota", "id": "iota", "ko": "이오타", "zh-TW": "iota" }, aliases: [], why: null },
  { id: "greek-kappa", chars: ["κ"], ascii: [], latex: ["\\kappa"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter kappa", ja: "ギリシャ文字 カッパ", "de": "griechischer Buchstabe Kappa", "es": "letra griega kappa", "fr": "lettre grecque kappa", "it": "lettera greca kappa", "pt-BR": "letra grega capa", "id": "huruf Yunani kappa", "ko": "그리스 문자 카파", "zh-TW": "希臘字母 kappa" }, reading: { en: "kappa", ja: "カッパ", "de": "Kappa", "es": "kappa", "fr": "kappa", "it": "kappa", "pt-BR": "capa", "id": "kappa", "ko": "카파", "zh-TW": "kappa" }, aliases: [], why: null },
  { id: "greek-lambda", chars: ["λ"], ascii: [], latex: ["\\lambda"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter lambda", ja: "ギリシャ文字 ラムダ", "de": "griechischer Buchstabe Lambda", "es": "letra griega lambda", "fr": "lettre grecque lambda", "it": "lettera greca lambda", "pt-BR": "letra grega lambda", "id": "huruf Yunani lambda", "ko": "그리스 문자 람다", "zh-TW": "希臘字母 lambda" }, reading: { en: "lambda", ja: "ラムダ", "de": "Lambda", "es": "lambda", "fr": "lambda", "it": "lambda", "pt-BR": "lambda", "id": "lambda", "ko": "람다", "zh-TW": "lambda" }, aliases: [], why: null },
  { id: "greek-mu", chars: ["μ"], ascii: [], latex: ["\\mu"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter mu", ja: "ギリシャ文字 ミュー", "de": "griechischer Buchstabe My", "es": "letra griega mu", "fr": "lettre grecque mu", "it": "lettera greca mu", "pt-BR": "letra grega mi", "id": "huruf Yunani mu", "ko": "그리스 문자 뮤", "zh-TW": "希臘字母 mu" }, reading: { en: "mu", ja: "ミュー", "de": "My", "es": "mu", "fr": "mu", "it": "mu", "pt-BR": "mi", "id": "mu", "ko": "뮤", "zh-TW": "mu" }, aliases: [], why: null },
  { id: "greek-nu", chars: ["ν"], ascii: [], latex: ["\\nu"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter nu", ja: "ギリシャ文字 ニュー", "de": "griechischer Buchstabe Ny", "es": "letra griega nu", "fr": "lettre grecque nu", "it": "lettera greca nu", "pt-BR": "letra grega ni", "id": "huruf Yunani nu", "ko": "그리스 문자 뉴", "zh-TW": "希臘字母 nu" }, reading: { en: "nu", ja: "ニュー", "de": "Ny", "es": "nu", "fr": "nu", "it": "nu", "pt-BR": "ni", "id": "nu", "ko": "뉴", "zh-TW": "nu" }, aliases: [], why: null },
  { id: "greek-xi", chars: ["ξ"], ascii: [], latex: ["\\xi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter xi", ja: "ギリシャ文字 グザイ（クシー）", "de": "griechischer Buchstabe Xi", "es": "letra griega xi", "fr": "lettre grecque xi", "it": "lettera greca xi", "pt-BR": "letra grega csi", "id": "huruf Yunani xi", "ko": "그리스 문자 크시", "zh-TW": "希臘字母 xi" }, reading: { en: "xi", ja: "グザイ（クシー）", "de": "Xi", "es": "xi", "fr": "xi", "it": "xi", "pt-BR": "csi", "id": "xi", "ko": "크시", "zh-TW": "xi" }, aliases: [], why: null },
  { id: "greek-omicron", chars: ["ο"], ascii: [], latex: ["o"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter omicron", ja: "ギリシャ文字 オミクロン", "de": "griechischer Buchstabe Omikron", "es": "letra griega ómicron", "fr": "lettre grecque omicron", "it": "lettera greca omicron", "pt-BR": "letra grega ômicron", "id": "huruf Yunani omikron", "ko": "그리스 문자 오미크론", "zh-TW": "希臘字母 omicron" }, reading: { en: "omicron", ja: "オミクロン", "de": "Omikron", "es": "ómicron", "fr": "omicron", "it": "omicron", "pt-BR": "ômicron", "id": "omikron", "ko": "오미크론", "zh-TW": "omicron" }, aliases: [], why: null },
  { id: "greek-rho", chars: ["ρ"], ascii: [], latex: ["\\rho"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter rho", ja: "ギリシャ文字 ロー", "de": "griechischer Buchstabe Rho", "es": "letra griega rho", "fr": "lettre grecque rhô", "it": "lettera greca rho", "pt-BR": "letra grega rô", "id": "huruf Yunani rho", "ko": "그리스 문자 로", "zh-TW": "希臘字母 rho" }, reading: { en: "rho", ja: "ロー", "de": "Rho", "es": "rho", "fr": "rhô", "it": "rho", "pt-BR": "rô", "id": "rho", "ko": "로", "zh-TW": "rho" }, aliases: [], why: null },
  { id: "greek-sigma", chars: ["σ"], ascii: [], latex: ["\\sigma"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter sigma", ja: "ギリシャ文字 シグマ", "de": "griechischer Buchstabe Sigma", "es": "letra griega sigma", "fr": "lettre grecque sigma", "it": "lettera greca sigma", "pt-BR": "letra grega sigma", "id": "huruf Yunani sigma", "ko": "그리스 문자 시그마", "zh-TW": "希臘字母 sigma" }, reading: { en: "sigma", ja: "シグマ", "de": "Sigma", "es": "sigma", "fr": "sigma", "it": "sigma", "pt-BR": "sigma", "id": "sigma", "ko": "시그마", "zh-TW": "sigma" }, aliases: [], why: null },
  { id: "greek-tau", chars: ["τ"], ascii: [], latex: ["\\tau"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter tau", ja: "ギリシャ文字 タウ", "de": "griechischer Buchstabe Tau", "es": "letra griega tau", "fr": "lettre grecque tau", "it": "lettera greca tau", "pt-BR": "letra grega tau", "id": "huruf Yunani tau", "ko": "그리스 문자 타우", "zh-TW": "希臘字母 tau" }, reading: { en: "tau", ja: "タウ", "de": "Tau", "es": "tau", "fr": "tau", "it": "tau", "pt-BR": "tau", "id": "tau", "ko": "타우", "zh-TW": "tau" }, aliases: [], why: null },
  { id: "greek-upsilon", chars: ["υ"], ascii: [], latex: ["\\upsilon"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter upsilon", ja: "ギリシャ文字 ウプシロン", "de": "griechischer Buchstabe Ypsilon", "es": "letra griega ípsilon", "fr": "lettre grecque upsilon", "it": "lettera greca ipsilon", "pt-BR": "letra grega ípsilon", "id": "huruf Yunani upsilon", "ko": "그리스 문자 입실론", "zh-TW": "希臘字母 upsilon" }, reading: { en: "upsilon", ja: "ウプシロン", "de": "Ypsilon", "es": "ípsilon", "fr": "upsilon", "it": "ipsilon", "pt-BR": "ípsilon", "id": "upsilon", "ko": "입실론", "zh-TW": "upsilon" }, aliases: [], why: null },
  { id: "greek-phi", chars: ["φ"], ascii: [], latex: ["\\varphi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter phi", ja: "ギリシャ文字 ファイ", "de": "griechischer Buchstabe Phi", "es": "letra griega fi", "fr": "lettre grecque phi", "it": "lettera greca phi", "pt-BR": "letra grega fi", "id": "huruf Yunani phi", "ko": "그리스 문자 파이 (φ)", "zh-TW": "希臘字母 phi" }, reading: { en: "phi", ja: "ファイ", "de": "Phi", "es": "fi", "fr": "phi", "it": "phi", "pt-BR": "fi", "id": "phi", "ko": "파이", "zh-TW": "phi" }, aliases: [], why: null },
  { id: "greek-chi", chars: ["χ"], ascii: [], latex: ["\\chi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter chi", ja: "ギリシャ文字 カイ", "de": "griechischer Buchstabe Chi", "es": "letra griega ji", "fr": "lettre grecque khi", "it": "lettera greca chi", "pt-BR": "letra grega qui", "id": "huruf Yunani chi", "ko": "그리스 문자 카이", "zh-TW": "希臘字母 chi" }, reading: { en: "chi", ja: "カイ", "de": "Chi", "es": "ji", "fr": "khi", "it": "chi", "pt-BR": "qui", "id": "chi", "ko": "카이", "zh-TW": "chi" }, aliases: [], why: null },
  { id: "greek-psi", chars: ["ψ"], ascii: [], latex: ["\\psi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter psi", ja: "ギリシャ文字 プサイ", "de": "griechischer Buchstabe Psi", "es": "letra griega psi", "fr": "lettre grecque psi", "it": "lettera greca psi", "pt-BR": "letra grega psi", "id": "huruf Yunani psi", "ko": "그리스 문자 프사이", "zh-TW": "希臘字母 psi" }, reading: { en: "psi", ja: "プサイ", "de": "Psi", "es": "psi", "fr": "psi", "it": "psi", "pt-BR": "psi", "id": "psi", "ko": "프사이", "zh-TW": "psi" }, aliases: [], why: null },
  { id: "greek-omega", chars: ["ω"], ascii: [], latex: ["\\omega"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter omega", ja: "ギリシャ文字 オメガ", "de": "griechischer Buchstabe Omega", "es": "letra griega omega", "fr": "lettre grecque oméga", "it": "lettera greca omega", "pt-BR": "letra grega ômega", "id": "huruf Yunani omega", "ko": "그리스 문자 오메가", "zh-TW": "希臘字母 omega" }, reading: { en: "omega", ja: "オメガ", "de": "Omega", "es": "omega", "fr": "oméga", "it": "omega", "pt-BR": "ômega", "id": "omega", "ko": "오메가", "zh-TW": "omega" }, aliases: [], why: null },
  { id: "greek-theta-capital", chars: ["Θ"], ascii: [], latex: ["\\Theta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Theta", ja: "ギリシャ文字 シータ（大文字）", "de": "griechischer Buchstabe Theta (groß)", "es": "letra griega Theta (mayúscula)", "fr": "lettre grecque Thêta (majuscule)", "it": "lettera greca Theta (maiuscola)", "pt-BR": "letra grega Teta (maiúscula)", "id": "huruf Yunani Theta (kapital)", "ko": "그리스 문자 대문자 세타", "zh-TW": "希臘字母大寫 Theta" }, reading: { en: "Theta", ja: "シータ（大文字）", "de": "großes Theta", "es": "Theta mayúscula", "fr": "Thêta majuscule", "it": "Theta maiuscola", "pt-BR": "Teta maiúsculo", "id": "Theta kapital", "ko": "대문자 세타", "zh-TW": "大寫 Theta" }, aliases: [], why: null },
  { id: "greek-lambda-capital", chars: ["Λ"], ascii: [], latex: ["\\Lambda"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Lambda", ja: "ギリシャ文字 ラムダ（大文字）", "de": "griechischer Buchstabe Lambda (groß)", "es": "letra griega Lambda (mayúscula)", "fr": "lettre grecque Lambda (majuscule)", "it": "lettera greca Lambda (maiuscola)", "pt-BR": "letra grega Lambda (maiúscula)", "id": "huruf Yunani Lambda (kapital)", "ko": "그리스 문자 대문자 람다", "zh-TW": "希臘字母大寫 Lambda" }, reading: { en: "Lambda", ja: "ラムダ（大文字）", "de": "großes Lambda", "es": "Lambda mayúscula", "fr": "Lambda majuscule", "it": "Lambda maiuscola", "pt-BR": "Lambda maiúsculo", "id": "Lambda kapital", "ko": "대문자 람다", "zh-TW": "大寫 Lambda" }, aliases: [], why: null },
  { id: "greek-xi-capital", chars: ["Ξ"], ascii: [], latex: ["\\Xi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Xi", ja: "ギリシャ文字 グザイ（大文字）", "de": "griechischer Buchstabe Xi (groß)", "es": "letra griega Xi (mayúscula)", "fr": "lettre grecque Xi (majuscule)", "it": "lettera greca Xi (maiuscola)", "pt-BR": "letra grega Csi (maiúscula)", "id": "huruf Yunani Xi (kapital)", "ko": "그리스 문자 대문자 크시", "zh-TW": "希臘字母大寫 Xi" }, reading: { en: "Xi", ja: "グザイ（大文字）", "de": "großes Xi", "es": "Xi mayúscula", "fr": "Xi majuscule", "it": "Xi maiuscola", "pt-BR": "Csi maiúsculo", "id": "Xi kapital", "ko": "대문자 크시", "zh-TW": "大寫 Xi" }, aliases: [], why: null },
  { id: "greek-pi-capital", chars: ["Π"], ascii: [], latex: ["\\Pi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Pi", ja: "ギリシャ文字 パイ（大文字）", "de": "griechischer Buchstabe Pi (groß)", "es": "letra griega Pi (mayúscula)", "fr": "lettre grecque Pi (majuscule)", "it": "lettera greca Pi (maiuscola)", "pt-BR": "letra grega Pi (maiúscula)", "id": "huruf Yunani Pi (kapital)", "ko": "그리스 문자 대문자 파이", "zh-TW": "希臘字母大寫 Pi" }, reading: { en: "Pi", ja: "パイ（大文字）", "de": "großes Pi", "es": "Pi mayúscula", "fr": "Pi majuscule", "it": "Pi maiuscola", "pt-BR": "Pi maiúsculo", "id": "Pi kapital", "ko": "대문자 파이", "zh-TW": "大寫 Pi" }, aliases: [], why: null },
  { id: "greek-phi-capital", chars: ["Φ"], ascii: [], latex: ["\\Phi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Phi", ja: "ギリシャ文字 ファイ（大文字）", "de": "griechischer Buchstabe Phi (groß)", "es": "letra griega Fi (mayúscula)", "fr": "lettre grecque Phi (majuscule)", "it": "lettera greca Phi (maiuscola)", "pt-BR": "letra grega Fi (maiúscula)", "id": "huruf Yunani Phi (kapital)", "ko": "그리스 문자 대문자 파이 (Φ)", "zh-TW": "希臘字母大寫 Phi" }, reading: { en: "Phi", ja: "ファイ（大文字）", "de": "großes Phi", "es": "Fi mayúscula", "fr": "Phi majuscule", "it": "Phi maiuscola", "pt-BR": "Fi maiúsculo", "id": "Phi kapital", "ko": "대문자 파이", "zh-TW": "大寫 Phi" }, aliases: [], why: null },
  { id: "greek-psi-capital", chars: ["Ψ"], ascii: [], latex: ["\\Psi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Psi", ja: "ギリシャ文字 プサイ（大文字）", "de": "griechischer Buchstabe Psi (groß)", "es": "letra griega Psi (mayúscula)", "fr": "lettre grecque Psi (majuscule)", "it": "lettera greca Psi (maiuscola)", "pt-BR": "letra grega Psi (maiúscula)", "id": "huruf Yunani Psi (kapital)", "ko": "그리스 문자 대문자 프사이", "zh-TW": "希臘字母大寫 Psi" }, reading: { en: "Psi", ja: "プサイ（大文字）", "de": "großes Psi", "es": "Psi mayúscula", "fr": "Psi majuscule", "it": "Psi maiuscola", "pt-BR": "Psi maiúsculo", "id": "Psi kapital", "ko": "대문자 프사이", "zh-TW": "大寫 Psi" }, aliases: [], why: null },
  { id: "greek-omega-capital", chars: ["Ω"], ascii: [], latex: ["\\Omega"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Omega", ja: "ギリシャ文字 オメガ（大文字）", "de": "griechischer Buchstabe Omega (groß)", "es": "letra griega Omega (mayúscula)", "fr": "lettre grecque Oméga (majuscule)", "it": "lettera greca Omega (maiuscola)", "pt-BR": "letra grega Ômega (maiúscula)", "id": "huruf Yunani Omega (kapital)", "ko": "그리스 문자 대문자 오메가", "zh-TW": "希臘字母大寫 Omega" }, reading: { en: "Omega", ja: "オメガ（大文字）", "de": "großes Omega", "es": "Omega mayúscula", "fr": "Oméga majuscule", "it": "Omega maiuscola", "pt-BR": "Ômega maiúsculo", "id": "Omega kapital", "ko": "대문자 오메가", "zh-TW": "大寫 Omega" }, aliases: [], why: null },
]);

// ---- reading what was typed or pasted ----------------------------------------------------------------------------------------------
// (D-054 ③ toEngine, QCalc実装, 12-19 22:02, and S1, QCalc実装2, merged into one: readSymbols, with toEngine kept as its first name.)
// Each pass reads the text once and matches its brackets once (closers): linear in the length, whatever is typed or pasted
// (200,000 digits, 30,000 brackets inside each other, 100,000 ¬ in a row: core/test/symbols.test.ts). No number is read (the precision
// rule): the text only. A text without any of these symbols is given back the same.

const SUBS: { readonly [c: string]: string } = Object.freeze({ '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ᵣ': 'r' });
const subDigits = (s: string): string => { let o = ''; for (const c of s) o += SUBS[c]; return o; };
const isWord = (c: string | undefined): boolean => !!c && /[\p{L}\p{N}_]/u.test(c);
const OPEN = '([{', CLOSE = ')]}';

/** The index of the bracket that closes the one at i (round, square or curly, nested), or -1 when it is not closed. */
export function closeOf(s: string, i: number): number {
  const re = /[([{)\]}]/g;
  re.lastIndex = i;
  let depth = 0;
  for (let m = re.exec(s); m; m = re.exec(s)) {
    depth += OPEN.includes(m[0]) ? 1 : -1;
    if (depth === 0) return m.index;
  }
  return -1;
}
// for each opening bracket of s, the index of the bracket of the same kind that closes it (−1 when none), in one pass
function closers(s: string): Int32Array {
  const out = new Int32Array(s.length).fill(-1), open: number[] = [];
  for (const m of s.matchAll(/[([{)\]}]/g)) {
    const k = CLOSE.indexOf(m[0]);
    if (k === -1) open.push(m.index);
    else if (open.length && s[open[open.length - 1]] === OPEN[k]) out[open.pop() as number] = m.index;
  }
  return out;
}
/** Whether the brackets from i to j (the opening one and its closing one) hold a "," or ";" at their own level: two arguments. */
export function hasTopComma(s: string, i: number, j: number): boolean {
  const re = /[([{)\]},;]/g;
  re.lastIndex = i + 1;
  let depth = 0;
  for (let m = re.exec(s); m && m.index !== j; m = re.exec(s)) {
    const c = m[0];
    if (c === ',' || c === ';') { if (depth === 0) return true; } else depth += OPEN.includes(c) ? 1 : -1;
  }
  return false;
}
// the end of a run of re from i (i itself when there is none): sticky patterns, so that the scan stops where the run does
// ((QRF-46 of ChatGPT's review) a number with its exponent, 1E4, 2.5e−3: ∜1E4 was root(1, 4)E4, log₂ 1E3 log(1, 2)E3; the engine reads
// 2e3 and 2E3 as 2 × 10³. An e or E not followed by digits is not part of the number: ∜2e is root(2, 4)e)
// ((2.2.1, fix/reading-calc-221) and one written with its groups of three, 1 000 000 or 0.333 333 3: log₂ 1 000 was log(1, 2) 000)
const RUN_SPACE = /[ \u00a0]*/y, RUN_NUM = /(?:\d{1,3}(?:[ \u00a0\u202f\u2009]\d{3})+(?!\d)(?:\.\d*)?|\d*\.\d{3}(?:[ \u00a0\u202f\u2009]\d{3})*[ \u00a0\u202f\u2009]\d{1,3}(?!\d)|[\d.]+)(?:[eE][+\-−]?\d+)?/y, RUN_NAME = /(?:(?![⁰¹²³⁴⁵⁶⁷⁸⁹])[\p{L}\p{N}_])+/uy, RUN_SUB = /[₀-₉]*/y;
const runEnd = (re: RegExp, s: string, i: number): number => { re.lastIndex = i; return re.test(s) ? re.lastIndex : i; };
// the run of characters around place i, [start, end): each run is walked once, and kept while the next place asked for is in it (a row of operands is read
// with the whole rest of its run each time, elog1elog1…: NG-7, the square of the length)
function runsOf(before: RegExp, on: RegExp): (s: string, i: number) => readonly [number, number] {
  let of = '', run: readonly [number, number] = [0, 0];
  return (s, i) => {
    if (of === s && i >= run[0] && i <= run[1]) return run;
    let a = i;
    while (before.test(s.charAt(a - 1))) a--;
    of = s;
    return (run = [a, runEnd(on, s, i)]);
  };
}
const nameRun = runsOf(/[\p{L}\p{Nd}_]/u, RUN_NAME);
/** The operand that starts at i (spaces skipped): a group in brackets, a number, or a name with its arguments; [start, end) or null.
 *  (close: the closers of s, when the caller has them: the brackets in one step; known: where the operands of the logs or roots further on end, so that a long row of them is read once.)
 *  ((2.2.1, fix/nested-log-221, SY-1) and a root sign or a log with its base (√16, log₃ 9) with the operand after it: until then the operand
 *  of log₂ log₃ 9 was "log₃" alone, and the answer ∞ + 2.86i with no word) */
export function operandAt(s: string, i: number, close?: Int32Array, known?: ReadonlyMap<number, number>): [number, number] | null {
  const a = runEnd(RUN_SPACE, s, i), end = rootEnd(s, runEnd(RUN_SIGN, s, a), close, known);
  if (end === -1) return null;
  return [a, s.charAt(a) === '(' ? end : s.charAt(a) === '|' ? powersEnd(s, end, close, known) : factorsEnd(s, end, close, known)];
}
// ((2.2.1, fix/log-product-221, SY-3, the owner's decision of 12-22) what follows an operand with no space belongs to it: its powers and its factors
// with theirs: log₂ 2x is log₂(2x) and ∜16x is ∜(16x), as ln 2x and √2x (until then (log₂ 2)·x, with no word). Not after brackets (log₂(2)x) nor
// after a space (log₂ 2 x), as ln; "!" and the | that closes end it; "%" with something after it is the remainder (5%3), and ends it too. And a sign: log₂ −8. (y2.5: the name y2 takes the 2, and .5 goes on)
const RUN_SIGN = /[+\-−]*/y, FACTOR = /[\p{L}\p{N}([{√∛∜∞\\]|\.(?=\d)/uy, UNIT = /[‰°′″]|%(?=[ \u00a0]*(?:$|(?:mod|rem|div)(?![\p{L}\p{N}_])|[+\-−×*·⋅÷/)\]},;=<>≤≥≠^!⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]))/uy, WORD_OP = /(?:mod|to|and|or|xor|nand|nor|where)(?![\p{L}\p{N}_])/uy;
function factorsEnd(s: string, i: number, close?: Int32Array, known?: ReadonlyMap<number, number>): number {
  for (let at = i; ;) {
    const j = powersEnd(s, at, close, known), u = runEnd(UNIT, s, j);
    const end = u !== j ? u : (runEnd(FACTOR, s, j) !== j || s.charAt(j) === '|') && runEnd(WORD_OP, s, j) === j ? rootEnd(s, j, close, known) : -1;
    if (end === -1) return j;
    at = end;
  }
}
// ((SY-2, the owner's decision of 12-22) the powers right after an operand belong to it, a number, a letter or a function: log₂ 8² is log₂(8²), as
// ln 8² and log₂ x² (until then 9, log₂ x² being 2 log₂ x). Not after brackets: log₂(8)² is (log₂ 8)², as ln(8)²; nor after a space (8 ^ 2), as ln
const RUN_SUP = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]*/uy, RUN_POW = /(?:(?:\^|\*\*)[ \u00a0]*[+\-−]*)?/y;
/** Where the powers right after i end (i itself: none). */
export function powersEnd(s: string, i: number, close?: Int32Array, known?: ReadonlyMap<number, number>): number {
  for (let at = i; ;) {
    const j = runEnd(RUN_SUP, s, at), k = runEnd(RUN_POW, s, j);
    const end = k === j ? j : rootEnd(s, runEnd(RUN_SPACE, s, k), close, known);
    if (end === at || end === -1) return j;
    at = end;
  }
}
// (the end of what starts at a, with its signs of roots and logs, without its powers; −1: nothing there, also in known: a row of ∜ alone)
function rootEnd(s: string, a: number, close?: Int32Array, known?: ReadonlyMap<number, number>): number {
  let from = a;
  for (let m = prefixEnd(s, from); m !== from; m = prefixEnd(s, from)) {
    const end = known && known.get(from);
    if (end !== undefined) return end;
    from = runEnd(RUN_SPACE, s, m);
  }
  const op = operandOnly(s, from, close);
  return op ? op[1] : -1;
}
// ((2.2.1, C4, the owner's decision of 12-22) and the name of a function without brackets, with a power after it (sin²): the operand of log₂ sin x is
// sin x; it was "sin". Its brackets, when it has them, are read with the name (operandOnly))
/** The functions of one number that are read without brackets (ln x). */
export const BARE = oneOf(BARE_NAMES);
/** The power written after such a name with ^ (sin^2 x, sin^n(1), sin^-1 x): a number, a letter or simple brackets that nothing goes on. */
const LETTER = '\\\\?\\p{L}(?![\\p{L}\\p{N}_₀-₉])';
export const POWER = '(?:[\\-−]?\\d+(?:\\.\\d+)?(?![\\d.]|[eE][+\\-−]?\\d)|' + LETTER + '|\\((?:[ \\u00a0\\d.+\\-−*×·÷/]|' + LETTER + ')+\\))(?![ \\u00a0]*[\\^!%⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻])';
// is the name around place i one of the user's (a variable xlog or logx is read whole)?
const LETTER_RUN = /[\p{L}\p{Nd}_]/u;
// (each name looked for around i, not the whole run of letters: a long run with many names took the square of its length, NG-7)
export function ownWord(s: string, i: number): boolean {
  for (const n of givenNames()) for (let p = i - n.length + 1; p <= i; p++) {
    if (!s.startsWith(n, p) || LETTER_RUN.test(s.charAt(p + n.length))) continue;
    let a = p;
    while (/\d/.test(s.charAt(a - 1))) a--;
    if (!LETTER_RUN.test(s.charAt(a - 1))) return true;
  }
  return false;
}
// ((2.2.1, AB-1, D-130) which | open and close an absolute value, |x|, and which are the operator "or" (5|3). One opens where an operand is to come: at the
// start, after an operator, an opening bracket, a root or the name of a function (√|x|, ln |x|, sin²|x|). After an operand one closes the last that is
// open; with none open it may be a factor, 2|x| + 1, when one closes it, with no space inside
const BAR_HEAD = new RegExp('(?:[√∛∜]|' + CALL_START + '(?:log[₀-₉]+|' + BARE + '|' + oneOf(OTHER_NAMES.filter((n) => !INFIX_NAMES.includes(n))) + '))(?:⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\\^[ \\u00a0]*' + POWER + ')?$', 'u');
const NO_END = new RegExp('(?:^|[+\\-−×*·⋅÷/^,;:=<>≤≥≠≈([{&~√∛∜→]|(?<![\\p{L}\\p{N}_])(?:' + INFIX_NAMES.join('|') + '))$', 'u');
const NO_OPERAND = /^[ \u00a0]*(?:$|[+\-−×*·⋅÷/^)\]},;=<>≤≥≠!%⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻→]|(?:mod|rem|to|and|or|xor)(?![\p{L}\p{N}_]))/u;
// (whole numbers alone side by side are "or", 5|3|1; any other is a factor: 2|x|y, 2|-3|4)
const INT = /^(?:0[xX][\dA-Fa-f]+|0[bBoO]\d+|\d+)$/, INT_BEFORE = /(?<![\p{L}\p{N}_.)])(?:0[xX][\dA-Fa-f]+|0[bBoO]\d+|\d+)$/u, INT_AFTER = /^(?:0[xX][\dA-Fa-f]+|0[bBoO]\d+|\d+)(?![\p{L}\p{N}_.(])/u;
/** An absolute value: the places of its two bars; head: it is the operand of the root or name before it; norm: the two around another, ‖x‖. */
export type BarPair = { readonly a: number; readonly b: number; readonly head: boolean; readonly norm: boolean };
/** pairs: with b −1 the last of those typed is not closed yet (|x), as a bracket is not; plain: every | of the text is of an absolute value with something in it: none is
 *  the operator "or", a stray one or of a norm (the drawing has only those). unclear: the bars pair in two ways that are as good, and the value is another:
 *  |-2|-3|-4| is |−2| − 3·|−4| or |−2·|−3| − 4|; the pairs are then those of the first, and other those of the second. */
export type Bars = { readonly pairs: readonly BarPair[]; readonly plain: boolean; readonly unclear: boolean; readonly other: readonly BarPair[] };
/** A bar, with what stands around it: value: after an operand (it may close, or open a factor, 2|x|); next: 1 before a −, 2 before a + (none opens so where another way is left), 3 where no operand can follow. */
type Bar = { readonly i: number; readonly head: boolean; readonly value: boolean; readonly touch: boolean; readonly before: boolean; readonly after: boolean; readonly next: number };
const DEEP = 12; // (absolute values in one another: more are read from the left only)
// (5|3|1, whole numbers alone: "or"; a the bar that opens after a number, b the next one)
const orBits = (s: string, a: number, b: number): boolean => INT_BEFORE.test(s.slice(Math.max(0, a - 60), a)) && INT.test(s.slice(a + 1, b)) && INT_AFTER.test(s.slice(b + 1, b + 60));
// ((2.2.1, NG-9 and NG-10) the bars between the same two brackets, each as one that opens (true) or closes, so that all of them pair: 2||-3|-5| is 2·||−3| − 5| and |2|-3||
// is |2·|−3||. Until then from the left only: a bar after a value closed when one was open, and 2||-3|-5| was 2 "or" …, 1 without a word. Where there is more than one
// way, the one with the fewest that open after a value and right before a sign, a + twice a −: |x|+2|y| is |x| + 2·|y|, not |x·|+2|·y|, and |-1|+2|-3| is |−1| + 2·|−3|. null: there is none. From the
// right: least[k][open ones][was the one before an opening one] is the fewest from bar k on)
function pairings(s: string, bars: readonly Bar[]): boolean[][] | null {
  const n = bars.length, wide = (DEEP + 1) * 2, NONE = 1e9;
  // (bars with a space inside, | x |, tell by it which they are: from the left)
  if (n % 2 || bars.some((b) => !b.value && !b.touch && b.after && b.next !== 3)) return null;
  const least = new Float64Array((n + 1) * wide).fill(NONE);
  least[n * wide] = 0;
  const at = (k: number, open: number, up: boolean): number => least[k * wide + open * 2 + (up ? 1 : 0)];
  const opens = (k: number, open: number, up: boolean): number => {
    const b = bars[k], value = b.touch ? !up : b.value;
    if (open === DEEP || b.next === 3 || (value && b.after)) return NONE;
    return at(k + 1, open + 1, true) + (value && !b.before && !b.touch ? b.next : 0);
  };
  const closes = (k: number, open: number, up: boolean): number => {
    const b = bars[k];
    if (open === 0 || (b.touch ? up : !b.value) || b.head) return NONE;
    if (up && k > 0 && bars[k - 1].value && (b.before || orBits(s, bars[k - 1].i, b.i))) return NONE;
    return at(k + 1, open - 1, false);
  };
  for (let k = n - 1; k >= 0; k--) for (let o = 0; o <= DEEP; o++) for (const up of [false, true]) least[k * wide + o * 2 + (up ? 1 : 0)] = Math.min(opens(k, o, up), closes(k, o, up));
  if (least[0] >= NONE) return null;
  // (the first way closes as soon as it can; the second opens at the first bar where both are as good)
  const walk = (other: boolean): boolean[] | null => {
    const out: boolean[] = [];
    let open = 0, turned = !other;
    for (let k = 0; k < n; k++) {
      const up = !!out[k - 1];
      const a = opens(k, open, up), b = closes(k, open, up), both = a === b;
      const take: boolean = a < b || (both && !turned);
      if (both) turned = true;
      out.push(take); open += take ? 1 : -1;
    }
    return turned ? out : null;
  };
  const first = walk(false) as boolean[], second = walk(true);
  return second ? [first, second] : [first];
}
// the pairs of bars that are all told
function paired(bars: readonly Bar[], ways: readonly boolean[]): BarPair[] {
  const open: number[] = [], out: BarPair[] = [], end = new Map<number, number>();
  ways.forEach((up, k) => {
    if (up) { open.push(k); return; }
    const a = open.pop() as number;
    end.set(a, k);
    out.push({ a: bars[a].i, b: bars[k].i, head: bars[a].head, norm: bars[k].touch && bars[a + 1].touch && end.get(a + 1) === k - 1 && bars[a + 1].i === bars[a].i + 1 && bars[k].i === bars[k - 1].i + 1 });
  });
  return out;
}
// from the left, for bars that do not all pair (5|3, |x, x||y): one after a value closes the last that is open; with none open it may be a factor
function fromLeft(s: string, bars: readonly Bar[], shut: boolean): BarPair[] {
  const open: { a: number; head: boolean; or: boolean }[] = [], out: BarPair[] = [], shuts = new Map<number, number>();
  let or = -1; // (the second bar of a || b)
  for (let k = 0; k < bars.length; k++) {
    const { i, head, value, touch, before } = bars[k];
    if (i === or) continue;
    if (touch ? !shuts.has(bars[k - 1].i) : !value) { open.push({ a: i, head, or: false }); continue; }
    const from = open.pop();
    if (!from) { if (s.charAt(i + 1) === '|') or = i + 1; else if (!bars[k].after || (!bars[k].before && bars[k + 1] && bars[k + 1].next === 3)) open.push({ a: i, head: false, or: !bars[k].after }); continue; } // (2| y | too: nothing after the next)
    shuts.set(i, from.a);
    if (!from.or || (!before && !orBits(s, from.a, i))) out.push({ a: from.a, b: i, head: from.head, norm: shuts.get(i - 1) === from.a + 1 });
  }
  if (!shut) for (const o of open) if (!o.or) out.push({ a: o.a, b: -1, head: o.head, norm: false });
  return out;
}
const CONDITION = /[<>≤≥≠]|[=!]=|&&|(?<![\p{L}\p{N}_])(?:true|false)(?![\p{L}\p{N}_])/u;
export function barsOf(s: string): Bars {
  const out: BarPair[] = [], other: BarPair[] = [];
  if (!s.includes('|')) return { pairs: out, plain: true, unclear: false, other };
  let stray = false, unclear = false; // (stray: a closing bracket of none)
  const done = (bars: readonly Bar[], shut: boolean): void => {
    if (!bars.length) return;
    const ways = pairings(s, bars), list = ways ? paired(bars, ways[0]) : fromLeft(s, bars, shut);
    // (x||y||z is x · ‖y‖ · z, or "or" between three: in two ways; between conditions, x > 1||y > 2||z > 3, "or")
    const valued = new Set(bars.filter((b) => b.value).map((b) => b.i)), open = new Set(bars.filter((b) => b.next === 0 && !/^[ \u00a0]*\|/.test(s.slice(b.i + 1, b.i + 60))).map((b) => b.i));
    const chain = (p: BarPair): boolean => p.norm && valued.has(p.a) && open.has(p.b);
    const said = (p: BarPair): boolean => p.norm && valued.has(p.a) && CONDITION.test(s.slice(p.a, p.b));
    const without = (l: readonly BarPair[], drop: (p: BarPair) => boolean): BarPair[] => { const gone = new Set(l.filter(drop).map((p) => p.a)); return l.filter((p) => !gone.has(p.a) && !gone.has(p.a - 1)); };
    const kept = without(list, said);
    for (const p of kept) out.push(p);
    const two = ways !== null && ways.length > 1;
    if (two || kept.some(chain)) unclear = true;
    for (const p of two ? paired(bars, ways[1]) : without(kept, chain)) other.push(p);
  };
  const levels: Bar[][] = [[]];
  for (const m of s.matchAll(/[([{)\]}]|\|/g)) {
    const i = m.index;
    if (OPEN.includes(m[0])) { levels.push([]); continue; }
    if (m[0] !== '|') { if (levels.length > 1) done(levels.pop() as Bar[], true); else stray = true; continue; }
    const at = Math.max(0, i - 60), before = s.slice(at, i).trimEnd(), rest = s.slice(i + 1, i + 60), next = rest.trimStart(), sign = /^[| \u00a0]*([+\-−]?)/.exec(rest) as RegExpExecArray; // (of w||+ x|| too: past the bars that touch)
    const h = BAR_HEAD.exec(before), head = h !== null && !ownWord(s, at + h.index), touch = before.endsWith('|');
    levels[levels.length - 1].push({ i, head, touch, value: !head && !touch && !NO_END.test(before), before: before.length !== i - at, after: next.length !== rest.length,
      next: sign[1] === '+' ? 2 : sign[1] ? 1 : NO_OPERAND.test(next) ? 3 : 0 });
  }
  for (const l of levels) done(l, false);
  const count = out.reduce((n, p) => n + (p.b === -1 ? 1 : 2), 0);
  // (the inner bars of a norm go with the outer ones; |||x||| is the norm of |x|)
  const outer = (list: readonly BarPair[]): BarPair[] => { const norms = new Set<number>(); for (const p of Array.from(list).sort((x, y) => x.a - y.a)) if (p.norm && !norms.has(p.a - 1)) norms.add(p.a); return list.filter((p) => !norms.has(p.a - 1)); };
  const full = (p: BarPair): boolean => !p.norm && s.slice(p.a + 1, p.b === -1 ? undefined : p.b).trim() !== '';
  return { pairs: outer(out), plain: !stray && !unclear && count === s.split('|').length - 1 && out.every(full), unclear, other: outer(other) };
}
const POWER_ARG = new RegExp(CALL_START + '(?:' + BARE + ')\\^ *[\\-−]?\\d+(?:[.,]\\d+)? +(?=[\\d.,])', 'gu');
/** A text with the numbers that are powers of a function (sin^2 30) taken out, for the check of a space between two numbers. */
export const partPowers = (s: string): string => s.replace(POWER_ARG, '§ ');
const PREFIX = new RegExp('(?:[√∛∜]|log[₀-₉]+(?![\\p{L}_]))[⁰¹²³⁴⁵⁶⁷⁸⁹]*|(?:' + BARE + '|' + oneOf(REST_NAMES) + ')(?![\\p{L}_₀-₉])(?:(?!\\d)⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]*(?=[ \\u00a0]+[^ \\u00a0(+*/^×÷·,;)=<>!%])|(?:⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\\^[ \\u00a0]*' + POWER + ')(?=[ \\u00a0]*[\\p{L}\\d(√∛∜.|\\\\]))', 'uy');
// the bar that closes the absolute value that opens at i (−1: none does). Those of the last text are kept: it is asked at each of its bars, and 3,000 of
// log₂|x| took 75 s
let barText = '', barEnds: ReadonlyMap<number, number> = new Map();
function barAt(s: string, i: number): number {
  if (s !== barText) { barEnds = new Map(barsOf(s).pairs.map((p) => [p.a, p.b])); barText = s; }
  return barEnds.has(i) ? barEnds.get(i) as number : -1;
}
const prefixEnd = (s: string, i: number): number => runEnd(PREFIX, s, i);
function operandOnly(s: string, a: number, close?: Int32Array): [number, number] | null {
  const shut = (k: number): number => (close ? close[k] : closeOf(s, k));
  if (OPEN.includes(s.charAt(a)) && s.charAt(a) !== '') { const b = shut(a); return b === -1 ? null : [a, b + 1]; }
  const n = runEnd(RUN_NUM, s, a);
  if (n !== a) return [a, n];
  if (s.charAt(a) === '∞') return [a, a + 1];
  if (s.charAt(a) === '|') { const b = barAt(s, a); return b === -1 ? null : [a, b + 1]; } // (log₂|x|, ∜|x|)
  const b = s.charAt(a) === '\\' ? a + 1 : a, w = nameRun(s, b)[1]; // (an unknown, \y)
  if (w === b) return null;
  if (s.charAt(w) !== '(') return [a, w];
  const c = shut(w);
  return c === -1 ? null : [a, c + 1];
}
// the parts of a text outside quotes ("…" and '…' are the page's notes and names: never read as symbols)
// the parts of src, quoted ("…", '…') or not, each with its place in src (the parts are read where they are: L1, the review of 12-20)
type Part = { readonly s: string; readonly from: number; readonly quoted: boolean };
// ((2.2.1 stage 4, K7) the texts as the core's one reading has them (lex.scan, as the engine): a quote after a value is a unit, 5'3")
function partsOf(src: string): Part[] {
  const t = String(src || ''), out: Part[] = [];
  let s = '', from = 0;
  for (const k of scan(t)) {
    if (k.k !== 'text') { s += t.slice(k.a, k.b); continue; }
    out.push({ s, from, quoted: false }, { s: t.slice(k.a, k.b), from: k.a, quoted: true });
    s = ''; from = k.b;
  }
  out.push({ s, from, quoted: false });
  return out;
}

// edits of s, apart and in order (QCalc実装): each deletes `del` characters at `at` and puts `ins` there
type Edit = { readonly at: number; readonly del: number; readonly ins: string };
function apply(s: string, edits: Edit[]): string {
  if (!edits.length) return s;
  edits.sort((a, b) => a.at - b.at);
  let out = '', last = 0;
  for (const e of edits) { out += s.slice(last, e.at) + e.ins; last = e.at + e.del; }
  return out + s.slice(last);
}

const NEEDS = /[;≦≧¬₀-₉ₙᵣΓ∜ℯⅇⅈⅉ‖α-ορ-ωϕϑϵϱ‼ᴇ∏∑∂]|n[CP]r|cosec|lim/u;
// the small Greek letters but π (π is the constant): a letter alone is an unknown (D-058 ②, as corrected 12-19 22:05)
const GREEK = /[α-ορ-ωϕϑϵϱ]/u;

// ¬ (D-059 ②, the owner's approval of 12-19 22:1x; QCalc実装's notOfLogic): before brackets that hold a comparison or logic it is the
// logical not of the engine, !(…) (¬(1 > 2) = 1); before true or false too. Before a number, or brackets of numbers, it stays the engine's
// not of the bits (¬5 = −6: 2.0.0, IN05 of test-input200); before a letter it stays for the tool of logic (x ∨ ¬x). The signs and words of
// logic, the digits and the letters are counted once (prefix sums): whether the brackets of each ¬ hold one is a subtraction, so that
// ¬(¬(¬(…))) stays linear.
// ((QRF-47) ≦ ≧ too: readings looks at the text as typed, readSymbols after ≦ ≧ became ≤ ≥; the same ¬ the same way)
const LOGIC = /[<>≤≥≦≧=≠∧∨⊻⊕⇒⇔↔]|(?<![\p{L}\p{N}_])(?:and|or|xor|not|true|false)(?![\p{L}\p{N}_])/gu;
type NotAt = { readonly at: number; readonly op: number; readonly end: number; readonly kind: 'not-logic' | 'not-bits' };
function notsOf(s: string, close: Int32Array): NotAt[] {
  const out: NotAt[] = [], n = s.length;
  const logic = new Int32Array(n + 1), digit = new Int32Array(n + 1), letter = new Int32Array(n + 1);
  LOGIC.lastIndex = 0;
  for (let m = LOGIC.exec(s); m; m = LOGIC.exec(s)) logic[m.index + 1] = 1;
  for (let i = 0; i !== n; i++) {
    logic[i + 1] += logic[i];
    digit[i + 1] = digit[i] + (/\d/.test(s[i]) ? 1 : 0);
    letter[i + 1] = letter[i] + (/[\p{L}_]/u.test(s[i]) ? 1 : 0);
  }
  // (each ¬ found by a pattern, not by indexOf from i + 1: a mutant i − 1 found the same ¬ for ever, and the memory ran out)
  for (const g of s.matchAll(/¬/g)) {
    const i = g.index, k = runEnd(RUN_SPACE, s, i + 1);
    if (s[k] === '(') {
      const c = close[k];
      if (c === -1) continue;
      if (logic[c] - logic[k + 1] > 0) out.push({ at: i, op: k, end: c + 1, kind: 'not-logic' });
      else if (digit[c] - digit[k + 1] > 0 && letter[c] - letter[k + 1] === 0) out.push({ at: i, op: k, end: c + 1, kind: 'not-bits' });
      continue;
    }
    const d = runEnd(RUN_NUM, s, k);
    if (d !== k) { out.push({ at: i, op: k, end: d, kind: 'not-bits' }); continue; }
    const w = runEnd(RUN_NAME, s, k), word = s.slice(k, w);
    if (word === 'true' || word === 'false') out.push({ at: i, op: k, end: w, kind: 'not-logic' });
  }
  return out;
}

// log₂(x), log₂ x → log(x, 2): "log" not inside a longer name, subscript digits, spaces, then the operand (QCalc実装's logBase took brackets
// only; S1 reads log₂ 8 and log₂ sin(x) as textbooks write them)
const AFTER_LOG = /(?<![\p{L}_\\])(?:log[₀-₉]+[ \u00a0]*[\d.]*)+$/u;
const AFTER_NUM = /(?:^|[^\p{L}\p{Nd}₀-₉\p{M}_\\.])[\d.]+(?:[eE][+\-−]?\d+)?$/u; // (4e3log₂ 8, and x²2log₂ 8: the number after a power is one of its own, NG-11)
const LOG_START = new RegExp('(?<=\\p{L})' + CALL_START + '$', 'u'); // (xlog₂(8) is x · log₂ 8, as xln(8): it was x · log(0 × 8), −∞, with "₂" named as unknown)
function logBase(s: string): string {
  if (s.indexOf('log') === -1) return s;
  const close = closers(s), starts: Edit[] = [], ends: Edit[] = [], known = new Map<number, number>();
  for (const g of Array.from(s.matchAll(/log/g)).reverse()) {
    const i = g.index;
    const before = s.slice(Math.max(0, i - 64), i);
    if (isWord(s[i - 1]) && !/[⁰¹²³⁴⁵⁶⁷⁸⁹]$/.test(before) && !AFTER_NUM.test(before) && !AFTER_LOG.test(before) && (!LOG_START.test(before) || ownWord(s, i))) continue; // (log₂log₂ 8 too; 2log₂ 8 is 2 × log₂ 8, as 2ln 8; not x2log₂)
    const j = runEnd(RUN_SUB, s, i + 3);
    if (j === i + 3) continue;
    // ((2.2.1, C1) log₂²(8) is (log₂ 8)², as sin²(x): the power after its brackets; it was log(²(8), 2))
    const p = runEnd(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*/uy, s, j), up = p === j ? '' : '^(' + s.slice(j, p).normalize('NFKC') + ')';
    const base = subDigits(s.slice(i + 3, j)), k = runEnd(RUN_SPACE, s, p);
    if (s[k] === '(') {
      if (close[k] === -1) continue;
      known.set(i, close[k] + 1); starts.push({ at: i, del: k - i, ins: 'log' }); ends.push({ at: close[k], del: up ? 1 : 0, ins: ', ' + base + (up ? ')' + up : '') });
      continue;
    }
    const op = operandAt(s, k, close, known);
    known.set(i, op ? op[1] : -1);
    if (op) { starts.push({ at: i, del: op[0] - i, ins: 'log(' }); ends.push({ at: op[1], del: 0, ins: ', ' + base + ')' + up }); }
  }
  return apply(s, ends.concat(starts));
}
// ((SY-1) both from the right, the ends first: where two end at one place (log₂(log₃ 9)), the inner one closes first; where one ends and the
// next begins (log₂ 8log₃ 9), the end comes first)
// ∜(x) → root((x), 4), ∜16 → root(16, 4), ∜sin(x) → root(sin(x), 4) (QCalc実装's fourthRoot; a name with its brackets: S1)
function fourthRoot(s: string): string {
  if (s.indexOf('∜') === -1) return s;
  const close = closers(s), starts: Edit[] = [], ends: Edit[] = [], known = new Map<number, number>();
  for (const g of Array.from(s.matchAll(/∜/g)).reverse()) {
    const i = g.index, k = runEnd(RUN_SPACE, s, i + 1), op = operandAt(s, k, close, known); // (a bracket that does not close: null there)
    known.set(i, op ? op[1] : -1);
    if (op) { starts.push({ at: i, del: k - i, ins: 'root(' }); ends.push({ at: op[1], del: 0, ins: ', 4)' }); }
  }
  return apply(s, ends.concat(starts));
}
// ‖v‖ → norm(v), pairs from the left (a ‖ without its pair is left)
const norms = (s: string): string => (s.indexOf('‖') === -1 ? s : s.replace(/‖([^‖]*)‖/g, 'norm($1)'));
// ℯ ⅇ → e, ⅈ → i, apart from a number or a name next to it (2ℯ → 2 e: QCalc実装's letters)
function letters(s: string): string {
  if (!/[ℯⅇⅈⅉ]/u.test(s)) return s;
  return s.replace(/[ℯⅇⅈⅉ]/gu, (c: string, at: number, all: string) => (isWord(all[at - 1]) ? ' ' : '') + (c === 'ⅈ' || c === 'ⅉ' ? 'i' : 'e') + (isWord(all[at + 1]) ? ' ' : ''));
}

/**
 * The expression with the symbols the engine does not read (or reads as something else) written as it reads them. Changes nothing in a
 * text without them (the 800 problems, a number of 200,000 digits): see core/test/symbols.test.ts. Quoted text is left as it is.
 *   ≦ ≧ → ≤ ≥ (Japanese textbooks); ¬(a comparison or logic), ¬true → !(…), !true: the engine reads ¬ as ~, a NOT of the bits, which
 *   stays for a number (¬5 = −6), and a letter after ¬ is the logic tool's (approved 12-19 22:1x); ₙCᵣ ₙPᵣ ₙHᵣ → comb, perm,
 *   comb(n + r - 1, r); 5 nCr 2 → comb(5, 2); log₂ x, log₂(x) → log(x, 2); Γ( → gamma(; ∜x → root(x, 4); ℯ ⅇ ⅈ → e e i; ‖v‖ → norm(v);
 *   a small Greek letter but π (not μ of a unit, not in a run with other Greek letters) → \α, an unknown: the engine read α as the
 *   fine-structure constant, σ as Stefan–Boltzmann's, φ as the golden ratio … (D-058 ②; those constants by their names); before brackets
 *   a letter times the bracket, θ(x) too (D-061 ①: heaviside, dirac, totient by name), but ζ(s) → zeta, ψ(x) → digamma, β(a, b) → beta.
 * log without a base stays the natural logarithm, as the engine reads it (D-058 ①, as corrected): the page says so under the field.
 * defined: the names of the user's variables (definedVars of the page): their letters stay theirs.
 */
export function readSymbols(src: string, defined?: Iterable<string>): string {
  if (!src || !NEEDS.test(src)) return src;
  const keep = kept(src, defined);
  const open: string[] = [];
  return partsOf(src).map((p) => (p.quoted ? p.s : readPart(commas(p.s, open), keep, p.from))).join('');
}
// ((NG-15, high, 2.2.1) integrate(2x; x) → integrate(2x, x): the values of a call may be separated by ";" as by ",", the engine has both, but what the page
// reads before it (the variable of an integral, gcd (12; 8) with a space) knew "," alone: −∞ and 1 without a word. Every ";" right in ( ) is that; in [ ]
// it ends a row, and stays. open: the brackets open at the start of the part, kept over the texts in quotes)
function commas(s: string, open: string[]): string {
  return s.replace(/[;([{)\]}]/g, (c) => {
    if (c === ';') return open[open.length - 1] === '(' ? ',' : c;
    if (OPEN.includes(c)) open.push(c); else open.pop();
    return c;
  });
}
// the names of the user's variables as the page gives them once (useDefined, S2: the page passed definedVars on each call, read in a
// try/catch while start() had not declared it yet, FP-D1)
let namesOf: (() => Iterable<string>) | null = null;
/** The names of the user's variables, as the page gives them. */
export function givenNames(): Iterable<string> {
  if (!namesOf) return [];
  try { return namesOf() || []; } catch (e) { return []; }
}
/** The user's variables for readSymbols and readings when none are passed (the page: () => definedVars; null: none); their functions; is the value of one a whole number? */
export function useDefined(f: (() => Iterable<string>) | null, funcs?: (n: string) => boolean, whole?: (n: string) => boolean, body?: (n: string) => Body | null, value?: (n: string) => string | null): void { valueOf = value || null; namesOf = f; functionOf = funcs || null; wholeOf = whole || null; bodyOf = body || null; }
/** A function of the user's: as it was written, f(a, b), and its expression; body: the engine's own, in \x, \y and \z (so is expr without sig). */
export type Body = { readonly sig?: string; readonly expr: string; readonly body?: string };
let bodyOf: ((n: string) => Body | null) | null = null;
export const ownBody = (n: string): Body | null => (bodyOf === null ? null : bodyOf(n));
let functionOf: ((n: string) => boolean) | null = null, wholeOf: ((n: string) => boolean) | null = null;
let valueOf: ((n: string) => string | null) | null = null;
/** The value of a variable of the user's as the engine writes it to be read again (exact: √(2), 1/3), or null. */
export const ownValue = (n: string): string | null => (valueOf === null ? null : valueOf(n));
export const ownFunction = (n: string): boolean => functionOf !== null && functionOf(n);
export const ownWhole = (n: string): boolean => wholeOf !== null && wholeOf(n);
/** The first name of readSymbols (D-054 ③, QCalc実装): the same, without the user's variables. */
export function toEngine(expr: string): string { return readSymbols(String(expr)); }
// the small Greek letters to keep as typed: the user's variables (definedVars of the page: after β = 5, β is 5), and the letter defined at
// the start (β = 5, θ := 30°: the engine makes it a variable; \β = 5 would be an equation). Gives a test of (a letter or a run of a name,
// index in src): a run that is a name of the user's (αβ, θ1) stays whole.
function kept(src: string, defined?: Iterable<string>): (c: string, i: number) => boolean {
  const names = new Set(defined === undefined ? givenNames() : defined || []);
  const def = /^\s*([α-ορ-ωϕϑϵϱ])\s*(?::=|=(?!=))/u.exec(src), defAt = def ? def[0].indexOf(def[1]) : -1;
  return (c, i) => names.has(c) || i === defAt;
}
// n nCr r and n nPr r (QRF-46 of ChatGPT's review, R-2 of the reviewer's second review; the owner 12-20 09:4x): read as comb(n, r) and
// perm(n, r) only when both sides are numbers alone (digits and a decimal point), between the start or the end, a space, + − × ÷ (+ - * /)
// or a bracket. Otherwise (2^5 nCr 2, 6 nCr 2², 10 nCr 3!, x1 nCr 2, #1 nCr 2, 0x10 nCr 2, 1,000 nCr 2, 1E3 nCr 2) calculators read it in
// different ways, and a part of a number or a name was taken (xcomb(1, 2)): not read (ok false), stopSymbol stops it with how to write it.
// The operands: the runs of characters between such boundaries, each looked at once (linear, also beside 200,000 digits).
const NCR_RUN = /[^\s+\-−×÷*/()[\]{}]*/y;
type NcrAt = { readonly at: number; readonly end: number; readonly name: string; readonly ok: boolean; readonly k: 'C' | 'P' };
const ncrRun = runsOf(/[^\s+\-−×÷*/()[\]{}]/, NCR_RUN);
function ncrsOf(s: string): NcrAt[] {
  const out: NcrAt[] = [];
  for (const m of s.matchAll(/n([CP])r/g)) {
    // (spaces: charAt gives '' before the start and after the end, which stops them)
    let a = m.index;
    while (/[ \u00a0]/.test(s.charAt(a - 1))) a--;
    const a0 = ncrRun(s, a)[0], b = runEnd(RUN_SPACE, s, m.index + 3), b0 = ncrRun(s, b)[1];
    const n = s.slice(a0, a), r = s.slice(b, b0), k = m[1] as 'C' | 'P', num = /^\d+(?:\.\d+)?$/;
    out.push({ at: a0, end: b0, name: (k === 'C' ? 'comb(' : 'perm(') + n + ', ' + r + ')', ok: num.test(n) && num.test(r), k });
  }
  return out;
}
// the why of a stopped n nCr r (in the 10 languages: shown as "{0} cannot be used in a calculation: {1}")
const ncrWhy = (f: string): Names => deepFreeze({
  en: 'beside it is more than a number (a power, a factorial, a name or a part of a number), which calculators read in different ways: write ' + f,
  ja: '隣が数だけではありません（べき・階乗・名前・数の一部）。電卓によって読み方が違うので、' + f + ' と書いてください',
  de: 'daneben steht mehr als eine Zahl (eine Potenz, eine Fakultät, ein Name oder ein Teil einer Zahl), was Rechner unterschiedlich lesen: schreiben Sie ' + f,
  es: 'a su lado hay más que un número (una potencia, un factorial, un nombre o parte de un número), que las calculadoras leen de formas distintas: escribe ' + f,
  fr: 'à côté se trouve plus qu’un nombre (une puissance, une factorielle, un nom ou une partie de nombre), que les calculatrices lisent différemment : écrivez ' + f,
  it: 'accanto c’è più di un numero (una potenza, un fattoriale, un nome o parte di un numero), che le calcolatrici leggono in modi diversi: scrivi ' + f,
  'pt-BR': 'ao lado há mais que um número (uma potência, um fatorial, um nome ou parte de um número), que as calculadoras leem de formas diferentes: escreva ' + f,
  id: 'di sebelahnya ada lebih dari sekadar angka (pangkat, faktorial, nama, atau bagian dari angka), yang dibaca berbeda oleh kalkulator: tulis ' + f,
  ko: '옆에 수만 있지 않습니다(거듭제곱, 계승, 이름, 수의 일부). 계산기마다 읽는 방법이 다르므로 ' + f + '(으)로 쓰십시오',
  'zh-TW': '旁邊不只是數（次方、階乘、名稱或數的一部分），各計算機的讀法不同：請寫成 ' + f,
});
const named = (w: string): boolean => { for (const n of givenNames()) if (n === w) return true; return false; };
function readPart(s0: string, keep: (c: string, i: number) => boolean, from: number): string {
  let s = s0.replace(/[≦≧]/g, (c) => (c === '≦' ? '≤' : '≥'));
  // ((2.2.1, SL-1, SL-2) the signs of the ledger that the engine does not have, by its names for them: cosec 1 was cos(e km/ms) without a word)
  s = s.replace(/‼/g, '!!').replace(/(\d)ᴇ(?=[+\-−]?\d)/g, '$1E').replace(/[∏∑∂](?=[ \u00a0]*\()/g, (c, at: number) => (isWord(s0.charAt(at - 1)) ? ' ' : '') + (c === '∏' ? 'product' : c === '∑' ? 'sum' : 'diff'))
    .replace(/(?<![\p{L}\p{M}_\\])(?:cosec(h?)(?![\p{L}\p{Nd}_₀-₉])|lim(?=[ \u00a0]*\())/gu, (all: string, h: string | undefined) => (named(all) ? all : h === undefined ? 'limit' : 'csc' + h));
  if (s.indexOf('¬') !== -1) s = apply(s, notsOf(s, closers(s)).filter((x) => x.kind === 'not-logic').map((x) => ({ at: x.at, del: x.op - x.at, ins: '!' })));
  // ₙCᵣ ₙPᵣ ₙHᵣ (the Japanese textbooks' forms; a run of subscripts read from its start only: linear); after a name or a number, apart
  s = s.replace(/(?<![₀-₉ₙ])([₀-₉ₙ]+)([CPH])([₀-₉ᵣ]+)/gu, (all: string, n: string, k: string, r: string, at: number, whole: string) => {
    const N = subDigits(n), R = subDigits(r), pre = isWord(whole[at - 1]) ? ' ' : '';
    return pre + (k === 'C' ? 'comb(' + N + ', ' + R + ')' : k === 'P' ? 'perm(' + N + ', ' + R + ')' : 'comb(' + N + ' + ' + R + ' - 1, ' + R + ')');
  });
  // 5 nCr 2, 5 nPr 2 (the keys of other calculators; the engine read nanocoulombs): only those with numbers alone on both sides (QRF-46,
  // R-2: ncrsOf); the others are stopped by stopSymbol
  if (s.indexOf('n') !== -1) s = apply(s, ncrsOf(s).filter((x) => x.ok).map((x) => ({ at: x.at, del: x.end - x.at, ins: x.name })));
  s = norms(s); // ((SY-3) before the logs: log₂ 2‖v‖)
  s = logBase(s);
  // ((QRF-32 of ChatGPT's review) Γ( is the gamma function only when Γ begins a name: in a_Γ(x), xΓ(2), x1Γ(2) it is part of the user's
  // name (a_Γ(x) := … was sent as a_gamma(x)). The run of name characters before it: none, or digits alone (2Γ(5): 2 × Γ(5)))
  s = s.replace(/Γ(?=[ \u00a0]*\()/g, (g: string, at: number, whole: string) => (/[\p{L}\p{M}_\\][\p{N}]*$/u.test(whole.slice(Math.max(0, at - 64), at)) ? g : 'gamma'));
  s = fourthRoot(s);
  s = letters(s);
  // (the rules above never change the start "β =" of a definition: its place is the same in s)
  s = apply(s, greekCalls(s, keep, from).filter((g) => g.fn).map((g) => ({ at: g.at, del: 1, ins: g.name })));
  return greekUnknowns(s, keep, from);
}
// Whether the small Greek letter at i is read as an unknown (D-058 ②, 12-19), its run of letters having no other Greek letter:
//   - not after "\" or "'" (\α is one already), nor before a subscript digit (α₁: the engine has no reading of it yet: handoff);
//   - not μ before a Latin letter (μm, μs, μmol: the micro prefix of the units).
// Before "(" a letter is a letter times the bracket, as a(2 + 3): σ(12) was stefan × 12; θ(x) δ(x) φ(n) too from D-061 ① (the owner,
// 12-20 05:3x; they were the engine's heaviside, dirac and totient, now by those names), but for ζ ψ β, worked out as functions (greekCalls).
// Otherwise each one, alone or next to letters (αβ = α·β, αx = α·x, as the engine splits αx itself).
// The same way as the x key's letters (VAR_LETTERS: \θ) and the polar graphs (POLAR_VAR), which take \θ as θ.
const NAME_RUN = /[\p{L}\p{M}\p{N}_]+/gu, OTHER_GREEK = /(?![α-ορ-ωϕϑϵϱπ])\p{Script=Greek}/u;
function greekAt(s: string, i: number): boolean {
  const c = s[i], prev = s.charAt(i - 1), next = s.charAt(i + 1);
  if (prev === '\\' || prev === "'" || /[₀-₉]/.test(next)) return false;
  return !(c === 'μ' && /[A-Za-z]/.test(next));
}
// each small Greek letter read as an unknown, in the runs of a name (letters, digits, "_") without other Greek letters (each run read once:
// linear). A run with "_" is a name, as typed (H1, the review of 12-20: ε_0, μ_B, sin2θ_W, m_μ are the engine's constants, x_α the user's;
// \ε_0 was an unknown named ε_0); so is a run that is the name of one of the user's variables (αβ = 2, then αβ is theirs)
// R-1 (the reviewer's second review, the owner 12-20 09:4x): the names of the engine with a Greek letter that are typed without their
// underscore (the engine reads ε0 as ε_0, the electric constant; mμ the mass of the muon; σ0 … σ3 Pauli's matrices): kept as typed,
// wherever they are in a run of letters (2ε0, ε0μ0, ε0x: 2 × ε0, ε0 × μ0, ε0 × x), as 2.1.1 sent them. From the data of libqalculate
// 5.13.2 (variables, units, functions, prefixes: a name with a Greek letter and the flag s, without its underscore, and the other names
// of more than one character); tests/engine-names.cjs checks this list against that data.
export const ENGINE_GREEK: readonly string[] = Object.freeze(['ε0', 'μ0', 'µ0', 'μB', 'µB', 'Φ0', 'μN', 'µN', 'mτ', 'mμ', 'mµ', 'mα', 'λC', 'λCμ', 'ƛCμ',
  'λCn', 'λCp', 'λCτ', 'ƛCτ', 'σt', 'sin2θW', 'σ0', 'σ1', 'σ2', 'σ3', 'abΩ', 'statΩ', 'primeπ']);
// the places of a run that are in a name of the engine (every place of every name found: overlapping names, λCμ and λC, cover the same)
function engineNameAt(run: string): Uint8Array {
  const inName = new Uint8Array(run.length);
  for (const name of ENGINE_GREEK) for (let at = run.indexOf(name); at !== -1; at = run.indexOf(name, at + 1)) inName.fill(1, at, at + name.length);
  return inName;
}
function greekLetters(s: string, keep: (c: string, i: number) => boolean, from: number): number[] {
  const out: number[] = [];
  if (!GREEK.test(s)) return out;
  for (const m of s.matchAll(NAME_RUN)) {
    const run = m[0];
    if (!GREEK.test(run) || OTHER_GREEK.test(run) || run.includes('_') || keep(run, from + m.index)) continue;
    const inName = engineNameAt(run);
    let i = m.index;
    for (const c of run) {
      if (GREEK.test(c) && inName[i - m.index] === 0 && greekAt(s, i) && !keep(c, from + i)) out.push(i);
      i += c.length;
    }
  }
  return out;
}
// (keep: the user's letters; from: where s is in what was typed, for the letter of a definition)
function greekUnknowns(s: string, keep: (c: string, i: number) => boolean, from: number): string {
  return apply(s, greekLetters(s, keep, from).map((i) => ({ at: i, del: 0, ins: '\\' })));
}

// D-061 ① (the owner, 12-20 05:3x): a small Greek letter alone before brackets is a letter times the bracket (θ(x) = θ × (x), as D-058),
// but for the three the engine had no reading of (each an error until then): ζ(s), ζ(s, a) → zeta (Riemann's, Hurwitz's), ψ(x) → digamma,
// β(a, b) → beta. With other arguments (ψ(1, 2): digamma would take [1, 2]; β(2)) they are letters. Γ(x) → gamma is readPart's.
export const GREEK_FN: { readonly [c: string]: { readonly name: string; readonly args: readonly number[] } } = Object.freeze({
  'ζ': Object.freeze({ name: 'zeta', args: Object.freeze([1, 2]) }), 'ψ': Object.freeze({ name: 'digamma', args: Object.freeze([1]) }),
  'β': Object.freeze({ name: 'beta', args: Object.freeze([2]) }),
});
// the letters that look like a function of the books before brackets, said with their bracket: θ(x) Heaviside's step, δ(x) Dirac's delta,
// φ(n) Euler's totient (the engine's heaviside, dirac, totient), σ(n) τ(n) the divisor functions, μ(n) Möbius's, λ(x) (no function of
// the engine for those); and ζ ψ β when their arguments are not those of GREEK_FN
const GREEK_TIMES: { readonly [c: string]: string } = Object.freeze({ 'θ': 'heaviside', 'δ': 'dirac', 'φ': 'totient', 'σ': '', 'τ': '', 'μ': '', 'λ': '', 'ζ': '', 'ψ': '', 'β': '' });
const GREEK_CALL = /[θδφστμλζψβ](?=[ \u00a0]*\()/gu;
type GreekCall = { readonly at: number; readonly open: number; readonly close: number; readonly c: string; readonly fn: boolean; readonly name: string };
// for each opening bracket of s, the "," and ";" at its own level (the arguments less one), in one pass
function topCommas(s: string): Int32Array {
  const out = new Int32Array(s.length), open: number[] = [];
  for (const m of s.matchAll(/[([{)\]},;]/g)) {
    const c = m[0];
    if (c === ',' || c === ';') { if (open.length) out[open[open.length - 1]]++; } else if (OPEN.includes(c)) open.push(m.index); else open.pop();
  }
  return out;
}
// the small Greek letters of GREEK_TIMES alone (not in a run of letters, not after \ or ') before closed brackets, not the user's: fn when
// the letter is worked out as a function of GREEK_FN (name: its name), else a letter times the bracket (name: the engine's function of
// that look, or ''). The brackets and their arguments are counted once (linear, also for ζ(ζ(ζ(…))))
function greekCalls(s: string, keep: (c: string, i: number) => boolean, from: number): GreekCall[] {
  const out: GreekCall[] = [];
  if (!/[θδφστμλζψβ]/u.test(s)) return out;
  let close: Int32Array | null = null, commas: Int32Array | null = null;
  for (const m of s.matchAll(GREEK_CALL)) {
    const at = m.index, c = m[0];
    if (/[\p{L}\p{M}\\'_]/u.test(s.charAt(at - 1)) || keep(c, from + at)) continue;
    const open = runEnd(RUN_SPACE, s, at + 1), end = (close = close || closers(s))[open];
    if (end === -1) continue;
    const f = GREEK_FN[c], full = runEnd(RUN_SPACE, s, open + 1) < end;
    const fn = !!f && full && f.args.includes((commas = commas || topCommas(s))[open] + 1);
    out.push({ at, open, close: end, c, fn, name: fn ? f.name : GREEK_TIMES[c] });
  }
  return out;
}
// the letter and its bracket as said (a bracket longer than 24 characters as (…))
const callPart = (s: string, g: GreekCall): string => s.slice(g.at, g.open + 1) + (g.close - g.open - 1 > 24 ? '…' : s.slice(g.open + 1, g.close)) + ')';

/** One rule that read an expression differently from how it may look, for the line under the field (part: the text it is about). */
export type Reading = {
  readonly kind: 'greek' | 'greek-fn' | 'greek-times' | 'not-logic' | 'not-bits' | 'spaced-div' | 'lb-log' | 'ncr'; readonly part: string;
  /** greek-fn: the function the letter was worked out as (zeta, digamma, beta); greek-times: the engine's function of that look by its
   *  name (heaviside, dirac, totient), or '' (D-061 ①) */
  readonly name?: string;
};
// a number, a division written tight (no space around ÷ or /), its number, then a space and brackets, π or √: 6÷2 (1+2) is
// (6 ÷ 2)(1 + 2) = 9, from the left (the engine's adaptive reading). Without that space, or with spaces around ÷ (6 ÷ 2 (1 + 2)), the
// engine reads 6 ÷ (2(1 + 2)) = 1 and warns itself (measured 12-19; D-058 ④). (?<!…): a run of digits is tried from its first digit.
const SPACED_DIV = /(?<![\d.,\p{L}_)\]])\d[\d.,]*[÷/](?:\d[\d.,]*|π)[ \t]+[(π√]/gu;
const LB_LOG = /(?<![\p{L}\p{N}_])lb[ \t]*\(/gu;
/**
 * The readings of an expression as typed, for the page to say (D-058, and ¬ approved 12-19 22:1x): small Greek letters read as unknowns,
 * ¬ as "not" or as the NOT of the bits, a division before a space and brackets, lb( as the logarithm to base 2. Quoted text is skipped.
 * (log without a base and 6 ÷ 2(1 + 2) are said by the engine's own messages; 0⁰ by hasZeroPow on the answer.) Linear, as readSymbols.
 */
export function readings(src: string, defined?: Iterable<string>): readonly Reading[] {
  const greek: string[] = [], calls: Reading[] = [], said = new Set<string>(), nots: Reading[] = [], divs: Reading[] = [], lbs: Reading[] = [], ncrs: Reading[] = [];
  const keep = kept(src, defined);
  for (const { s, from, quoted } of partsOf(src)) {
    if (quoted) continue;
    const at = new Set<number>();
    // D-061 ①: a letter alone before brackets, said with its bracket (each letter once), not again in the list of unknowns
    for (const g of greekCalls(s, keep, from)) {
      at.add(g.at);
      if (said.has(g.c)) continue;
      said.add(g.c);
      calls.push({ kind: g.fn ? 'greek-fn' : 'greek-times', part: callPart(s, g), name: g.name });
    }
    for (const i of greekLetters(s, keep, from)) if (!at.has(i) && !greek.includes(s[i])) greek.push(s[i]);
    let close: Int32Array | null = null;
    const cl = (): Int32Array => (close = close || closers(s));
    if (s.indexOf('¬') !== -1) for (const x of notsOf(s, cl())) nots.push({ kind: x.kind, part: s.slice(x.op, x.end) });
    for (const m of s.matchAll(SPACED_DIV)) {
      const last = m.index + m[0].length - 1, op = operandAt(s, s[last] === '√' ? last + 1 : last, cl());
      divs.push({ kind: 'spaced-div', part: s.slice(m.index, op ? op[1] : last + 1) });
    }
    for (const m of s.matchAll(LB_LOG)) {
      const c = cl()[m.index + m[0].length - 1];
      lbs.push({ kind: 'lb-log', part: s.slice(m.index, c === -1 ? s.length : c + 1) });
    }
    // (K-3 of the reviewer's second review) n nCr r read as comb(n, r): said, as the other readings
    if (s.indexOf('n') !== -1) for (const x of ncrsOf(s)) if (x.ok) ncrs.push({ kind: 'ncr', part: s.slice(x.at, x.end), name: x.name });
  }
  const out: Reading[] = greek.length ? [{ kind: 'greek', part: greek.join(', ') }] : [];
  return out.concat(calls, nots, divs, lbs, ncrs);
}

/** Whether an answer of the engine has 0⁰ in it, left as it is: the page says why (D-058 ③, as corrected: 0⁰ has no set value). */
export function hasZeroPow(result: string): boolean {
  return /(^|[^\d.,\u202f\u2009])0⁰(?![\d⁰¹²³⁴⁵⁶⁷⁸⁹])/.test(String(result || ''));
}

// ---- symbols that stop a calculation ---------------------------------------------------------------------------------------------

const STOPS = new Map<string, Sym>();
for (const s of SYMBOLS) if (s.why) for (const c of s.chars) if (Array.from(c).length === 1 && /[^\x00-\x7f]/.test(c) && !STOPS.has(c)) STOPS.set(c, s);

/** The first symbol of the text that a calculation cannot use (D-054 ⑧, D-058 ④: ≈ ≒ ∀ ⊥ …), with the character, or null. Quoted text
 *  is not looked at. The page asks the tools of sets and logic first (they compute ∪, ⇒ …). */
export function stopSymbol(src: string): { readonly sym: Sym; readonly char: string } | null {
  for (const p of partsOf(src)) if (!p.quoted) for (const c of p.s) { const s = STOPS.get(c); if (s) return { sym: s, char: c }; }
  // ((QRF-46, R-2) n nCr r with more than numbers beside it: its symbol with the why of how to write it, and the text, 2^5 nCr 2)
  for (const p of partsOf(src)) if (!p.quoted && p.s.indexOf('n') !== -1) for (const x of ncrsOf(p.s)) if (!x.ok) {
    const sym = symbolById(x.k === 'C' ? 'combination' : 'permutation') as Sym;
    return { sym: Object.freeze(Object.assign({}, sym, { why: ncrWhy(x.k === 'C' ? 'comb(n, r)' : 'perm(n, r)') })), char: p.s.slice(x.at, x.end).trim() };
  }
  return null;
}

// ---- names, candidates and replacements --------------------------------------------------------------------------------------------

/** The text in the language, or English when it is not written yet. */
export function textIn(t: Names, lang: string): string {
  const v = (t as { readonly [k: string]: string | undefined })[lang];
  return v ? v : t.en;
}
/** The symbol with this id, or null. */
export function symbolById(id: string): Sym | null {
  for (const s of SYMBOLS) if (s.id === id) return s;
  return null;
}
// the Japanese readings in kana of the names in kanji (積分 is typed せきぶん before it is converted): for the search by name only
const KANA: { readonly [id: string]: string } = {
  'integral': 'せきぶん', 'double-integral': 'にじゅうせきぶん', 'derivative': 'びぶん どうかんすう', 'partial': 'へんびぶん', 'lim': 'きょくげん', 'sum': 'そうわ',
  'product': 'そうじょう', 'sqrt': 'へいほうこん', 'cbrt': 'りっぽうこん', 'pi': 'えんしゅうりつ', 'infinity': 'むげんだい', 'e': 'ねいぴあすう',
  'i': 'きょすうたんい', 'approx': 'ほぼひとしい', 'le': 'いか', 'ge': 'いじょう', 'neq': 'ひとしくない', 'less': 'みまん',
  'factorial': 'かいじょう', 'combination': 'くみあわせ', 'permutation': 'じゅんれつ', 'repeated-combination': 'ちょうふくくみあわせ', 'log': 'たいすう', 'ln': 'しぜんたいすう',
  'lg': 'じょうようたいすう', 'gamma-function': 'がんまかんすう', 'floor': 'がうすきごう きりすて', 'ceil': 'きりあげ', 'mod': 'あまり じょうよ', 'gcd': 'さいだいこうやくすう',
  'lcm': 'さいしょうこうばいすう', 'empty-set': 'くうしゅうごう', 'union': 'わしゅうごう', 'intersection': 'きょうつうぶぶん', 'subset': 'ぶぶんしゅうごう', 'complement': 'ほしゅうごう',
  'in': 'ぞくする', 'forall': 'すべての', 'exists': 'そんざいする', 'implies': 'ならば', 'iff': 'どうち', 'not': 'ひてい',
  'and': 'かつ', 'or': 'または', 'parallel': 'へいこう', 'perpendicular': 'すいちょく', 'angle': 'かく', 'triangle': 'さんかくけい',
  'congruent': 'ごうどう', 'similar': 'そうじ', 'arc': 'こ', 'vector-arrow': 'べくとる', 'dot': 'ないせき', 'cross': 'がいせき',
  'det': 'ぎょうれつしき', 'transpose': 'てんち', 'identity-matrix': 'たんいぎょうれつ', 'conjugate': 'きょうやくふくそすう', 'arg': 'へんかく', 're': 'じつぶ',
  'im': 'きょぶ', 'abs': 'ぜったいち', 'degree': 'ど かくど', 'radian': 'らじあん こどほう', 'sin': 'せいげん', 'cos': 'よげん',
  'tan': 'せいせつ', 'percent': 'ひゃくぶんりつ', 'divide': 'わりざん', 'times': 'かけざん じょうほう', 'plus': 'たしざん かほう', 'minus': 'ひきざん げんぽう',
  'equals': 'とうごう ひとしい', 'propto': 'ひれい', 'probability': 'かくりつ', 'expectation': 'きたいち', 'variance': 'ぶんさん', 'normal-dist': 'せいきぶんぷ',
  'binomial-dist': 'にこうぶんぷ', 'nabla': 'なぶら こうばい', 'naturals': 'しぜんすう', 'integers': 'せいすう', 'rationals': 'ゆうりすう', 'reals': 'じっすう',
  'complexes': 'ふくそすう', 'power': 'べきじょう るいじょう', 'fraction': 'ぶんすう', 'ratio': 'ひ', 'therefore': 'ゆえに', 'because': 'なぜならば',
  'norm': 'おおきさ', 'inverse': 'ぎゃくかんすう ぎゃくぎょうれつ',
};
const fold = (s: string): string => s.normalize('NFKC').toLowerCase().replace(/[\s()（）・、,]/g, '').replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
type Key = { readonly key: string; readonly sym: Sym; readonly rank: number };
type Index = { readonly keys: readonly string[]; readonly at: ReadonlyMap<string, readonly Key[]> };
const INDEX = new Map<string, Index>();
function indexOf(lang: string): Index {
  const had = INDEX.get(lang);
  if (had) return had;
  const at = new Map<string, Key[]>();
  const add = (text: string, sym: Sym, rank: number) => {
    const k = fold(text);
    if (!k) return;
    const list = at.get(k);
    if (list) list.push({ key: k, sym, rank }); else at.set(k, [{ key: k, sym, rank }]);
  };
  for (const s of SYMBOLS) {
    add(textIn(s.name, lang), s, 0); add(textIn(s.reading, lang), s, 1);
    if (lang !== 'en') { add(s.name.en, s, 2); add(s.reading.en, s, 2); }
    for (const a of s.aliases) add(a, s, 3);
    if (lang === 'ja' && KANA[s.id]) for (const k of KANA[s.id].split(' ')) add(k, s, 1);
    for (const l of s.latex) { const m = /^\\([A-Za-z]+)/.exec(l); if (m) add(m[1], s, 3); }
  }
  // the keys in the order of their UTF-16 code units (the default order of sort, the same as < in the binary search)
  const ix: Index = { keys: Array.from(at.keys()).sort(), at };
  INDEX.set(lang, ix);
  return ix;
}
/** Every key of the names in a language (a name, a reading, the English ones, other names and LaTeX names), with its symbol and rank. */
export function nameIndex(lang: string): readonly Key[] {
  const ix = indexOf(lang);
  return ix.keys.flatMap((k) => ix.at.get(k) as Key[]);
}
/** The symbols whose names begin with what was typed (at least 2 characters), best first, at most max: the first of the sorted keys
 *  not before it, then the keys that follow with the same beginning (within the 16 ms of §4: core/test/symbols.test.ts). Best: the key typed
 *  in full, then a name before a reading before an English name before other names, then the shorter key. */
export function findSymbols(typed: string, lang: string, max: number): readonly Sym[] {
  const q = fold(typed);
  if (Array.from(q).length < 2) return [];
  const { keys, at } = indexOf(lang);
  // (the first key not before q, in the order of the keys: about 2,700 comparisons, far within the 16 ms; a binary search's mutants
  // looped until the time of the test ran out)
  const lo = keys.findIndex((k) => k >= q);
  const found: Key[] = [];
  if (lo !== -1) for (const k of keys.slice(lo)) { if (!k.startsWith(q)) break; found.push(...(at.get(k) as Key[])); }
  // the exact name first, then the kind of name (rank), then the stage of school (S4, 12-20: raíz → √ of junior high before ∛ ∜), then
  // the shorter name
  const score = (f: Key): number => (f.key === q ? 0 : 10000) + f.rank * 1000 + STAGES.indexOf(f.sym.stage) * 100 + Math.min(f.key.length, 99);
  found.sort((a, b) => score(a) - score(b));
  const out: Sym[] = [];
  for (const f of found) { if (!out.includes(f.sym)) out.push(f.sym); if (out.length >= max) break; }
  return out;
}
const REPLACE: readonly (readonly [string, string])[] = SYMBOLS.flatMap((s) => s.ascii.map((a) => [a, s.chars[0]] as const));
/**
 * The replacement of what was just typed (D-054 ⑥, a setting turns it off): <= → ≤, >= → ≥, != → ≠, -> → →, when the text before the
 * caret ends with it. "!=" after a number, a name or a bracket is a factorial and "=" (5!=120): not replaced. Gives the new text before
 * the caret, or null.
 */
export function typedReplace(before: string): string | null {
  // ((QRF-50 of ChatGPT's review) not inside a note: the text before the caret ends in a text still open. ((2.2.1 stage 4, K7) read with
  // lex.scan: a quote right after a value is a unit (5'), not an open note; a text that ends the text closed ends with its quote, which no
  // replacement ends with)
  const ks = scan(before), z = ks[ks.length - 1];
  if (z && z.k === 'text') return null;
  for (const [a, c] of REPLACE) {
    if (!before.endsWith(a)) continue;
    const prev = before[before.length - a.length - 1] || '';
    if (a === '!=' && (isWord(prev) || prev === ')' || prev === ']')) return null;
    return before.slice(0, before.length - a.length) + c;
  }
  return null;
}
/** The character of a LaTeX command of the ledger (\leqq → ≦, \in → ∈, \partial → ∂), or null: for the textbook input (mltex.js). */
export function latexSymbol(cmd: string): string | null {
  for (const s of SYMBOLS) for (const l of s.latex) if (l === cmd && Array.from(s.chars[0]).length === 1) return s.chars[0];
  return null;
}

// ---- the page of symbol keys (D-054 S2, 12-20) ------------------------------------------------------------------------------------

/** The fields of the page of symbols, "mine" (pinned, then recent) first; the fields with keys (probability and misc have none). */
export const KEY_FIELDS = Object.freeze(['mine', 'arith', 'relation', 'number', 'set', 'logic', 'function', 'trig', 'explog', 'calculus', 'vector',
  'matrix', 'complex', 'combinatorics', 'geometry', 'greek', 'bracket'] as const);
export type KeyField = (typeof KEY_FIELDS)[number];
// [en, ja, de, es, fr, it, pt-BR, id, ko, zh-TW]: short, for the button of a field
const FIELD_NAMES: { readonly [f in KeyField | Field]: readonly string[] } = deepFreeze({
  mine: ['My symbols', 'よく使う記号', 'Meine Zeichen', 'Mis símbolos', 'Mes symboles', 'Miei simboli', 'Meus símbolos', 'Simbolku', '내 기호', '我的符號'],
  arith: ['Arithmetic', '計算', 'Rechnen', 'Aritmética', 'Arithmétique', 'Aritmetica', 'Aritmética', 'Aritmetika', '사칙연산', '四則運算'],
  relation: ['Relations', '関係', 'Relationen', 'Relaciones', 'Relations', 'Relazioni', 'Relações', 'Relasi', '관계', '關係'],
  number: ['Numbers', '数', 'Zahlen', 'Números', 'Nombres', 'Numeri', 'Números', 'Bilangan', '수', '數'],
  set: ['Sets', '集合', 'Mengen', 'Conjuntos', 'Ensembles', 'Insiemi', 'Conjuntos', 'Himpunan', '집합', '集合'],
  logic: ['Logic', '論理', 'Logik', 'Lógica', 'Logique', 'Logica', 'Lógica', 'Logika', '논리', '邏輯'],
  function: ['Functions', '関数', 'Funktionen', 'Funciones', 'Fonctions', 'Funzioni', 'Funções', 'Fungsi', '함수', '函數'],
  trig: ['Trigonometry', '三角関数', 'Trigonometrie', 'Trigonometría', 'Trigonométrie', 'Trigonometria', 'Trigonometria', 'Trigonometri', '삼각함수', '三角函數'],
  explog: ['Exp & log', '指数・対数', 'Exp & Log', 'Exp y log', 'Exp et log', 'Esp e log', 'Exp e log', 'Eksp & log', '지수·로그', '指數與對數'],
  calculus: ['Calculus', '解析', 'Analysis', 'Cálculo', 'Analyse', 'Analisi', 'Cálculo', 'Kalkulus', '해석', '微積分'],
  vector: ['Vectors', 'ベクトル', 'Vektoren', 'Vectores', 'Vecteurs', 'Vettori', 'Vetores', 'Vektor', '벡터', '向量'],
  matrix: ['Matrices', '行列', 'Matrizen', 'Matrices', 'Matrices', 'Matrici', 'Matrizes', 'Matriks', '행렬', '矩陣'],
  complex: ['Complex', '複素数', 'Komplex', 'Complejos', 'Complexes', 'Complessi', 'Complexos', 'Kompleks', '복소수', '複數'],
  combinatorics: ['Counting', '場合の数', 'Kombinatorik', 'Combinatoria', 'Combinatoire', 'Combinatoria', 'Combinatória', 'Kombinatorik', '경우의 수', '排列組合'],
  geometry: ['Geometry', '図形', 'Geometrie', 'Geometría', 'Géométrie', 'Geometria', 'Geometria', 'Geometri', '도형', '幾何'],
  greek: ['Greek', 'ギリシャ文字', 'Griechisch', 'Griego', 'Grec', 'Greco', 'Grego', 'Yunani', '그리스 문자', '希臘字母'],
  bracket: ['Brackets', 'かっこ', 'Klammern', 'Paréntesis', 'Parenthèses', 'Parentesi', 'Parênteses', 'Kurung', '괄호', '括號'],
  // (the fields without keys, for the dictionary: S3)
  probability: ['Probability', '確率', 'Wahrscheinlichkeit', 'Probabilidad', 'Probabilités', 'Probabilità', 'Probabilidade', 'Peluang', '확률', '機率'],
  misc: ['Other signs', 'そのほか', 'Weitere Zeichen', 'Otros signos', 'Autres signes', 'Altri segni', 'Outros sinais', 'Tanda lain', '기타 기호', '其他符號'],
});
/** The name of a field of the ledger or of the page of symbols in the language (English when it is not one of the 10). */
export function fieldName(f: string, lang: string): string {
  const n = (FIELD_NAMES as { readonly [k: string]: readonly string[] | undefined })[f];
  if (!n) return '';
  const i = LANGS.indexOf(lang as Lang);
  return n[i < 0 ? 0 : i];
}
// what a key types where the ledger's first character is not what the engine reads (measured 12-20 with the engine of the app): the
// forms of ∫ Σ ∏ lim d/dx ∂ (as the keys of the page Calculus), a pair with the caret between (|x| ⌊x⌋ ‖v‖ brackets), the names of the
// engine (transpose, trace, identity, conj, comb, perm, arcmin; ᵀ ≔ ‼ ′ were not read, tr was "turn", rank ranked the elements); null: no
// key (∬, Δ, #, ⁰, ₙHᵣ, P(A|B): no calculation of their own to type; the Greek capitals but Ω, omicron)
type KeyAs = { readonly ins?: string; readonly back?: number; readonly form?: string; readonly label?: string };
const KEY_AS: { readonly [id: string]: KeyAs | null } = deepFreeze({
  superscript: null, cardinality: null, 'double-integral': null, 'delta-capital': null, 'repeated-combination': null, rank: null, conditional: null,
  // (the Greek letters: the small ones but omicron, iota and upsilon, which look like o, i and v: one screen of 20 keys; the capitals in the
  // dictionary, Ω as the ohm among the units)
  'greek-omicron': null, 'greek-iota': null, 'greek-upsilon': null, 'greek-omega-capital': null, 'greek-theta-capital': null, 'greek-lambda-capital': null, 'greek-xi-capital': null, 'greek-pi-capital': null,
  'greek-phi-capital': null, 'greek-psi-capital': null,
  abs: { ins: '||', back: 1, label: '|x|' }, mod: { ins: ' mod ' }, floor: { ins: '⌊⌋', back: 1, label: '⌊x⌋' }, ceil: { ins: '⌈⌉', back: 1, label: '⌈x⌉' },
  'def-equal': { ins: ' := ', label: '≔' }, transpose: { ins: 'transpose()', back: 1, label: 'Aᵀ' }, trace: { ins: 'trace()', back: 1, label: 'tr' },
  'identity-matrix': { ins: 'identity()', back: 1, label: 'I' }, conjugate: { ins: 'conj()', back: 1, label: 'z̄' }, 'double-factorial': { ins: '!!', label: '‼' },
  combination: { ins: 'comb(, )', back: 3, label: 'ₙCᵣ' }, permutation: { ins: 'perm(, )', back: 3, label: 'ₙPᵣ' }, 'log-base': { ins: 'log(, 2)', back: 4, label: 'log₂' },
  norm: { ins: '‖‖', back: 1, label: '‖v‖' }, arcminute: { ins: 'arcmin', label: '′' }, arcsecond: { ins: 'arcsec', label: '″' },
  lim: { form: 'lim', ins: 'limit()', back: 1 }, sum: { form: 'sum', ins: 'sum()', back: 1 }, product: { form: 'prod', ins: 'product()', back: 1 },
  integral: { form: 'int', ins: 'integrate()', back: 1 }, derivative: { form: 'diff', ins: 'diff()', back: 1 }, partial: { form: 'diff', ins: 'diff()', back: 1 },
  braces: { ins: '{}', back: 1 }, brackets: { ins: '[]', back: 1 }, parens: { ins: '()', back: 1 },
});
/** A key of the page of symbols: its label, what it types (the caret `back` characters before the end), or the form it opens. */
export type SymKey = { readonly id: string; readonly label: string; readonly ins: string; readonly back: number; readonly form: string; readonly title: string };
const keyable = (s: Sym): boolean => s.kind !== 'notation' && s.via !== 'none' && KEY_AS[s.id] !== null;
/** The key of a symbol: what it types (the ledger's ins, or its first character; KEY_AS where the engine reads another form), its name
 *  and reading in the language as its title. */
export function keyOf(s: Sym, lang: string): SymKey {
  const o: KeyAs = KEY_AS[s.id] || {};
  const ins = o.ins !== undefined ? o.ins : s.ins || s.chars[0];
  const back = o.back !== undefined ? o.back : s.ins.endsWith('()') ? 1 : 0;
  const name = textIn(s.name, lang), reading = textIn(s.reading, lang), wide = /[\u3040-\u30ff\u3400-\u9fff]/u.test(name); // (full-width brackets in Japanese, Chinese)
  const title = reading && reading !== name ? name + (wide ? '（' : ' (') + reading + (wide ? '）' : ')') : name;
  return Object.freeze({ id: s.id, label: o.label || s.chars[0], ins, back, form: o.form || '', title });
}
const RECENT_MAX = 12, PINS_MAX = 20; // (a screen of the page: 4 rows of 5 under the row of the fields, as high as the other pages)
// the ids of a list kept by the page (its storage: anything), those of the ledger that have a key, without repeats, at most max
function idsOf(list: unknown, max: number): string[] {
  const out: string[] = [];
  if (!Array.isArray(list)) return out;
  for (const x of list) { const s = typeof x === 'string' ? symbolById(x) : null; if (s && keyable(s) && !out.includes(x) && out.length < max) out.push(x); }
  return out;
}
/** The keys of a field of the page of symbols (at most 20: one screen); "mine": the pinned ones, then the recent ones not pinned (at most 20). */
export function keysOf(field: string, mine: { readonly pins: unknown; readonly recent: unknown }, lang: string): readonly SymKey[] {
  if (field === 'mine') {
    const ids = idsOf(mine.pins, PINS_MAX);
    for (const id of idsOf(mine.recent, RECENT_MAX)) if (!ids.includes(id) && ids.length < PINS_MAX) ids.push(id);
    return ids.map((id) => keyOf(symbolById(id) as Sym, lang));
  }
  return SYMBOLS.filter((s) => s.field === field && keyable(s)).map((s) => keyOf(s, lang));
}
/** The recent symbols after one was used: it first, the list kept as ids of the ledger, at most 12. */
export function used(list: unknown, id: string): string[] {
  const s = symbolById(id);
  return idsOf(s && keyable(s) ? [id].concat(idsOf(list, RECENT_MAX)) : list, RECENT_MAX);
}
/** The pinned symbols after one was pinned or unpinned (pinned again: unpinned), at most 20 (a new one first). */
export function pinned(list: unknown, id: string): string[] {
  const now = idsOf(list, PINS_MAX);
  return now.includes(id) ? now.filter((x) => x !== id) : idsOf([id].concat(now), PINS_MAX);
}
/** (R-4 of the reviewer's second review) The pinned symbol that comes off when id is pinned (20 at most: the oldest), or null. */
export function pinDropped(list: unknown, id: string): string | null {
  const now = idsOf(list, PINS_MAX), after = pinned(now, id);
  return now.find((x) => x !== id && !after.includes(x)) || null;
}
/** The keys offered under the field for a name being typed (integral → ∫, せきぶん → ∫, le → ≤): the symbols found by their names that
 *  QCalc computes with (a sign only for writing, ∇, is not offered in the calculation field), at most max. */
export function candidates(typed: string, lang: string, max: number): readonly SymKey[] {
  return findSymbols(typed, lang, max * 4).filter(keyable).slice(0, max).map((s) => keyOf(s, lang));
}

