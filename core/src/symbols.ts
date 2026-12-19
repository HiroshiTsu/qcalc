// QCalc core: the ledger of mathematical symbols and the reading of the symbols typed or pasted (D-054 ①, 2.2.0; the table and the
// types of plan/symbols-d054). One entry a symbol: its characters, LaTeX, field and stage, what it is for QCalc (computed by the engine,
// by the tools of sets or logic, or a symbol for writing that a calculation cannot use, with why), its names in the languages, what a
// key or a candidate types. The keys of the symbol page, the candidates by name, the replacements while typing, the reasons and the
// dictionary are made from it. The calculation stays the engine's: the text is rewritten (strings in, strings out, no JavaScript Number),
// so a number of 200,000 digits goes through as it is.
// The texts of the dictionary (what it is for, the rule, examples) are not here: they are loaded when the dictionary opens (§4).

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
    name: { en: "plus sign", ja: "プラス（加法の記号）" }, reading: { en: "plus", ja: "たす" }, aliases: [], why: null },
  { id: "minus", chars: ["−","-"], ascii: [], latex: ["-"], field: "arith", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "minus sign", ja: "マイナス（減法の記号）" }, reading: { en: "minus", ja: "ひく" }, aliases: [], why: null },
  { id: "times", chars: ["×","*"], ascii: [], latex: ["\\times"], field: "arith", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "multiplication sign", ja: "かける（乗法の記号）" }, reading: { en: "times", ja: "かける" }, aliases: [], why: null },
  { id: "cdot", chars: ["·","⋅"], ascii: [], latex: ["\\cdot"], field: "arith", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "middle dot", ja: "中黒（乗法・内積の点）" }, reading: { en: "dot", ja: "かける（ドット）" }, aliases: [], why: null },
  { id: "divide", chars: ["÷"], ascii: [], latex: ["\\div"], field: "arith", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "division sign", ja: "わる（除法の記号）" }, reading: { en: "divided by", ja: "わる" }, aliases: [], why: null },
  { id: "slash", chars: ["/"], ascii: [], latex: ["/"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "slash", ja: "スラッシュ（割り算）" }, reading: { en: "over", ja: "わる" }, aliases: [], why: null },
  { id: "fraction", chars: ["⁄"], ascii: [], latex: ["\\frac{a}{b}"], field: "arith", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "fraction bar", ja: "分数の線" }, reading: { en: "over", ja: "ぶんの" }, aliases: [], why: null },
  { id: "plus-minus", chars: ["±"], ascii: [], latex: ["\\pm"], field: "arith", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "plus–minus sign", ja: "プラスマイナス" }, reading: { en: "plus or minus", ja: "ぷらすまいなす" }, aliases: [], why: null },
  { id: "minus-plus", chars: ["∓"], ascii: [], latex: ["\\mp"], field: "arith", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "minus–plus sign", ja: "マイナスプラス" }, reading: { en: "minus or plus", ja: "まいなすぷらす" }, aliases: [], why: { en: "It only has a meaning paired with a ± in the same formula.", ja: "同じ式の ± と組になって初めて意味をもつ。", de: "Es hat nur zusammen mit einem ± in derselben Formel eine Bedeutung.", es: "Solo tiene sentido junto con un ± en la misma fórmula.", fr: "Il n’a de sens qu’associé à un ± dans la même formule.", it: "Ha senso solo insieme a un ± nella stessa formula.", 'pt-BR': "Só tem sentido junto com um ± na mesma fórmula.", id: "Hanya bermakna jika berpasangan dengan ± dalam rumus yang sama.", ko: "같은 식의 ±와 짝을 이룰 때만 뜻이 있습니다.", 'zh-TW': "只有與同一式子中的 ± 成對時才有意義。" } },
  { id: "percent", chars: ["%"], ascii: [], latex: ["\\%"], field: "arith", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "percent sign", ja: "パーセント" }, reading: { en: "percent", ja: "ぱーせんと" }, aliases: [], why: null },
  { id: "permille", chars: ["‰"], ascii: [], latex: ["\\permil"], field: "arith", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "per mille sign", ja: "パーミル" }, reading: { en: "per mille", ja: "ぱーみる" }, aliases: [], why: null },
  { id: "power", chars: ["^"], ascii: [], latex: ["^{}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "power (exponent)", ja: "べき乗" }, reading: { en: "to the power of", ja: "の…じょう" }, aliases: [], why: null },
  { id: "squared", chars: ["²"], ascii: [], latex: ["^{2}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "superscript two (squared)", ja: "2 乗（上付きの 2）" }, reading: { en: "squared", ja: "にじょう" }, aliases: [], why: null },
  { id: "cubed", chars: ["³"], ascii: [], latex: ["^{3}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "superscript three (cubed)", ja: "3 乗（上付きの 3）" }, reading: { en: "cubed", ja: "さんじょう" }, aliases: [], why: null },
  { id: "superscript", chars: ["⁰","¹","⁴","⁵","⁶","⁷","⁸","⁹","⁻","ⁿ"], ascii: [], latex: ["^{}"], field: "arith", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "superscript digits", ja: "上付きの数字" }, reading: { en: "to the power", ja: "じょう" }, aliases: [], why: null },
  { id: "sqrt", chars: ["√"], ascii: [], latex: ["\\sqrt{}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "square root", ja: "平方根（ルート）" }, reading: { en: "square root of", ja: "ルート" }, aliases: [], why: null },
  { id: "cbrt", chars: ["∛"], ascii: [], latex: ["\\sqrt[3]{}"], field: "arith", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "cube root", ja: "3 乗根" }, reading: { en: "cube root of", ja: "さんじょうこん" }, aliases: [], why: null },
  { id: "fourth-root", chars: ["∜"], ascii: [], latex: ["\\sqrt[4]{}"], field: "arith", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "fourth root", ja: "4 乗根" }, reading: { en: "fourth root of", ja: "よんじょうこん" }, aliases: [], why: null },
  { id: "factorial", chars: ["!"], ascii: [], latex: ["!"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "factorial", ja: "階乗" }, reading: { en: "factorial", ja: "かいじょう" }, aliases: [], why: null },
  { id: "double-factorial", chars: ["‼"], ascii: [], latex: ["!!"], field: "combinatorics", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "double factorial", ja: "二重階乗" }, reading: { en: "double factorial", ja: "にじゅうかいじょう" }, aliases: [], why: null },
  { id: "abs", chars: ["|"], ascii: [], latex: ["\\left|\\right|"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "absolute value", ja: "絶対値" }, reading: { en: "absolute value of", ja: "ぜったいち" }, aliases: [], why: null },
  { id: "floor", chars: ["⌊","⌋"], ascii: [], latex: ["\\lfloor\\rfloor"], field: "function", stage: "univ", kind: "split", via: "engine", ins: "",
    name: { en: "floor", ja: "床関数（切り捨て）" }, reading: { en: "floor of", ja: "ゆかかんすう" }, aliases: [], why: null },
  { id: "ceil", chars: ["⌈","⌉"], ascii: [], latex: ["\\lceil\\rceil"], field: "function", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "ceiling", ja: "天井関数（切り上げ）" }, reading: { en: "ceiling of", ja: "てんじょうかんすう" }, aliases: [], why: null },
  { id: "mod", chars: ["mod"], ascii: [], latex: ["\\bmod"], field: "arith", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "modulo", ja: "剰余（mod）" }, reading: { en: "mod", ja: "もっど" }, aliases: [], why: null },
  { id: "decimal-mark", chars: [".",","], ascii: [], latex: [".","{,}"], field: "number", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "decimal mark", ja: "小数点" }, reading: { en: "point", ja: "てん" }, aliases: [], why: null },
  { id: "e-notation", chars: ["E","ᴇ"], ascii: [], latex: ["\\times10^{}"], field: "number", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "scientific notation", ja: "指数表記（E）" }, reading: { en: "times ten to the", ja: "かける 10 の" }, aliases: [], why: null },
  { id: "equals", chars: ["="], ascii: [], latex: ["="], field: "relation", stage: "elem", kind: "split", via: "engine", ins: "",
    name: { en: "equals sign", ja: "等号" }, reading: { en: "equals", ja: "いこーる" }, aliases: [], why: null },
  { id: "neq", chars: ["≠"], ascii: ["!="], latex: ["\\neq","\\ne"], field: "relation", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "not equal to", ja: "等しくない" }, reading: { en: "is not equal to", ja: "のっといこーる" }, aliases: [], why: null },
  { id: "approx", chars: ["≈","≒"], ascii: [], latex: ["\\approx"], field: "relation", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "approximately equal to", ja: "ほぼ等しい" }, reading: { en: "is approximately", ja: "にありーいこーる" }, aliases: [], why: { en: "\"Close\" has no exact test. QCalc writes ≈ before an answer that is rounded; in the field it is not a comparison.", ja: "「近い」には決まった判定がない。QCalc は丸めた答えの前に ≈ を書く。入力欄では比較にならない。", de: "„Ungefähr gleich“ lässt sich nicht genau prüfen. QCalc schreibt ≈ vor ein gerundetes Ergebnis; im Eingabefeld ist es kein Vergleich.", es: "«Aproximadamente» no tiene una prueba exacta. QCalc escribe ≈ delante de un resultado redondeado; en el campo no es una comparación.", fr: "« Environ égal » n’a pas de test exact. QCalc écrit ≈ devant un résultat arrondi ; dans le champ, ce n’est pas une comparaison.", it: "«Circa uguale» non ha una verifica esatta. QCalc scrive ≈ davanti a un risultato arrotondato; nel campo non è un confronto.", 'pt-BR': "“Aproximadamente” não tem um teste exato. O QCalc escreve ≈ antes de um resultado arredondado; no campo, não é uma comparação.", id: "“Kira-kira sama” tidak punya uji yang pasti. QCalc menulis ≈ di depan jawaban yang dibulatkan; di kolom input ini bukan perbandingan.", ko: "‘거의 같다’는 정확히 판정할 수 없습니다. QCalc는 반올림한 답 앞에 ≈를 씁니다. 입력란에서는 비교가 아닙니다.", 'zh-TW': "「約等於」沒有確定的判定。QCalc 在四捨五入的答案前寫 ≈；在輸入欄中它不是比較。" } },
  { id: "identical", chars: ["≡"], ascii: [], latex: ["\\equiv"], field: "relation", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "identical to", ja: "恒等・合同" }, reading: { en: "is identical to", ja: "ごうどう" }, aliases: [], why: { en: "Its three meanings are statements, not values.", ja: "3 つの意味はどれも主張で、値ではない。", de: "Seine drei Bedeutungen sind Aussagen, keine Werte.", es: "Sus tres significados son afirmaciones, no valores.", fr: "Ses trois sens sont des affirmations, pas des valeurs.", it: "I suoi tre significati sono affermazioni, non valori.", 'pt-BR': "Seus três significados são afirmações, não valores.", id: "Ketiga artinya adalah pernyataan, bukan nilai.", ko: "세 가지 뜻 모두 주장이며 값이 아닙니다.", 'zh-TW': "它的三種意思都是敘述，不是值。" } },
  { id: "less", chars: ["<"], ascii: [], latex: ["<"], field: "relation", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "less than", ja: "小なり" }, reading: { en: "is less than", ja: "しょうなり" }, aliases: [], why: null },
  { id: "greater", chars: [">"], ascii: [], latex: [">"], field: "relation", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "greater than", ja: "大なり" }, reading: { en: "is greater than", ja: "だいなり" }, aliases: [], why: null },
  { id: "le", chars: ["≤","≦"], ascii: ["<="], latex: ["\\leq","\\le","\\leqq"], field: "relation", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "less than or equal to", ja: "小なりイコール" }, reading: { en: "is at most", ja: "しょうなりいこーる" }, aliases: [], why: null },
  { id: "ge", chars: ["≥","≧"], ascii: [">="], latex: ["\\geq","\\ge","\\geqq"], field: "relation", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "greater than or equal to", ja: "大なりイコール" }, reading: { en: "is at least", ja: "だいなりいこーる" }, aliases: [], why: null },
  { id: "much-less", chars: ["≪"], ascii: [], latex: ["\\ll"], field: "relation", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "much less than", ja: "非常に小さい" }, reading: { en: "is much less than", ja: "ひじょうにちいさい" }, aliases: [], why: { en: "\"Much\" has no exact test.", ja: "「非常に」には決まった判定がない。", de: "„Sehr viel“ lässt sich nicht genau prüfen.", es: "«Mucho» no tiene una prueba exacta.", fr: "« Beaucoup » n’a pas de test exact.", it: "«Molto» non ha una verifica esatta.", 'pt-BR': "“Muito” não tem um teste exato.", id: "“Jauh” tidak punya uji yang pasti.", ko: "‘매우’는 정확히 판정할 수 없습니다.", 'zh-TW': "「遠大於、遠小於」沒有確定的判定。" } },
  { id: "much-greater", chars: ["≫"], ascii: [], latex: ["\\gg"], field: "relation", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "much greater than", ja: "非常に大きい" }, reading: { en: "is much greater than", ja: "ひじょうにおおきい" }, aliases: [], why: { en: "\"Much\" has no exact test.", ja: "「非常に」には決まった判定がない。", de: "„Sehr viel“ lässt sich nicht genau prüfen.", es: "«Mucho» no tiene una prueba exacta.", fr: "« Beaucoup » n’a pas de test exact.", it: "«Molto» non ha una verifica esatta.", 'pt-BR': "“Muito” não tem um teste exato.", id: "“Jauh” tidak punya uji yang pasti.", ko: "‘매우’는 정확히 판정할 수 없습니다.", 'zh-TW': "「遠大於、遠小於」沒有確定的判定。" } },
  { id: "propto", chars: ["∝"], ascii: [], latex: ["\\propto"], field: "relation", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "proportional to", ja: "比例" }, reading: { en: "is proportional to", ja: "ひれいする" }, aliases: [], why: { en: "It states a relation with an unknown constant.", ja: "未知の定数を含む関係の主張。", de: "Es beschreibt eine Beziehung mit einer unbekannten Konstante.", es: "Expresa una relación con una constante desconocida.", fr: "Il exprime une relation avec une constante inconnue.", it: "Esprime una relazione con una costante sconosciuta.", 'pt-BR': "Expressa uma relação com uma constante desconhecida.", id: "Menyatakan hubungan dengan konstanta yang tidak diketahui.", ko: "알 수 없는 상수를 포함한 관계를 나타냅니다.", 'zh-TW': "表示含有未知常數的關係。" } },
  { id: "def-equal", chars: ["≔"], ascii: [], latex: ["\\coloneqq",":="], field: "relation", stage: "univ", kind: "split", via: "engine", ins: "",
    name: { en: "defined as", ja: "定義" }, reading: { en: "is defined as", ja: "ていぎする" }, aliases: [], why: null },
  { id: "pi", chars: ["π"], ascii: [], latex: ["\\pi"], field: "number", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "pi", ja: "円周率" }, reading: { en: "pi", ja: "ぱい" }, aliases: [], why: null },
  { id: "e", chars: ["e","ℯ"], ascii: [], latex: ["e","\\mathrm{e}"], field: "number", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "Euler's number", ja: "ネイピア数" }, reading: { en: "e", ja: "いー" }, aliases: [], why: null },
  { id: "i", chars: ["i","ⅈ","j"], ascii: [], latex: ["i","\\mathrm{i}"], field: "complex", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "imaginary unit", ja: "虚数単位" }, reading: { en: "i", ja: "あい" }, aliases: [], why: null },
  { id: "infinity", chars: ["∞"], ascii: [], latex: ["\\infty"], field: "number", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "infinity", ja: "無限大" }, reading: { en: "infinity", ja: "むげんだい" }, aliases: [], why: null },
  { id: "naturals", chars: ["ℕ"], ascii: [], latex: ["\\mathbb{N}"], field: "set", stage: "hs", kind: "split", via: "none", ins: "",
    name: { en: "natural numbers", ja: "自然数全体" }, reading: { en: "N", ja: "えぬ" }, aliases: [], why: { en: "A set, not a value (whether it has 0 depends on the text).", ja: "集合で、値ではない（0 を含むかは書き手による）。", de: "Eine Menge, kein Wert (ob 0 dazugehört, hängt vom Text ab).", es: "Un conjunto, no un valor (si incluye el 0 depende del texto).", fr: "Un ensemble, pas une valeur (inclure 0 ou non dépend de l’ouvrage).", it: "Un insieme, non un valore (se contiene lo 0 dipende dal testo).", 'pt-BR': "Um conjunto, não um valor (se inclui o 0 depende do texto).", id: "Sebuah himpunan, bukan nilai (apakah memuat 0 tergantung bukunya).", ko: "값이 아니라 집합입니다(0을 포함하는지는 책마다 다릅니다).", 'zh-TW': "是集合，不是值（是否含 0 依書而定）。" } },
  { id: "integers", chars: ["ℤ"], ascii: [], latex: ["\\mathbb{Z}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "integers", ja: "整数全体" }, reading: { en: "Z", ja: "ぜっと" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "rationals", chars: ["ℚ"], ascii: [], latex: ["\\mathbb{Q}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "rational numbers", ja: "有理数全体" }, reading: { en: "Q", ja: "きゅー" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "reals", chars: ["ℝ"], ascii: [], latex: ["\\mathbb{R}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "real numbers", ja: "実数全体" }, reading: { en: "R", ja: "あーる" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "complexes", chars: ["ℂ"], ascii: [], latex: ["\\mathbb{C}"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "complex numbers", ja: "複素数全体" }, reading: { en: "C", ja: "しー" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "empty-set", chars: ["∅"], ascii: [], latex: ["\\emptyset","\\varnothing"], field: "set", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "empty set", ja: "空集合" }, reading: { en: "empty set", ja: "くうしゅうごう" }, aliases: [], why: { en: "A set, not a value.", ja: "集合で、値ではない。", de: "Eine Menge, kein Wert.", es: "Un conjunto, no un valor.", fr: "Un ensemble, pas une valeur.", it: "Un insieme, non un valore.", 'pt-BR': "Um conjunto, não um valor.", id: "Sebuah himpunan, bukan nilai.", ko: "값이 아니라 집합입니다.", 'zh-TW': "是集合，不是值。" } },
  { id: "in", chars: ["∈"], ascii: [], latex: ["\\in"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "element of", ja: "属する" }, reading: { en: "is an element of", ja: "ぞくする" }, aliases: [], why: null },
  { id: "not-in", chars: ["∉"], ascii: [], latex: ["\\notin"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "not an element of", ja: "属さない" }, reading: { en: "is not an element of", ja: "ぞくさない" }, aliases: [], why: null },
  { id: "ni", chars: ["∋"], ascii: [], latex: ["\\ni"], field: "set", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "contains as an element", ja: "要素として含む" }, reading: { en: "contains", ja: "ふくむ" }, aliases: [], why: { en: "A statement about a set.", ja: "集合についての主張。", de: "Eine Aussage über eine Menge.", es: "Una afirmación sobre un conjunto.", fr: "Une affirmation sur un ensemble.", it: "Un’affermazione su un insieme.", 'pt-BR': "Uma afirmação sobre um conjunto.", id: "Pernyataan tentang sebuah himpunan.", ko: "집합에 대한 주장입니다.", 'zh-TW': "關於集合的敘述。" } },
  { id: "subset", chars: ["⊂"], ascii: [], latex: ["\\subset"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "subset", ja: "部分集合" }, reading: { en: "is a subset of", ja: "ぶぶんしゅうごう" }, aliases: [], why: null },
  { id: "subseteq", chars: ["⊆"], ascii: [], latex: ["\\subseteq"], field: "set", stage: "univ", kind: "compute", via: "sets", ins: "",
    name: { en: "subset or equal", ja: "部分集合（等しい場合を含む）" }, reading: { en: "is a subset of", ja: "ぶぶんしゅうごう" }, aliases: [], why: null },
  { id: "proper-subset", chars: ["⊊"], ascii: [], latex: ["\\subsetneq"], field: "set", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "proper subset", ja: "真部分集合" }, reading: { en: "is a proper subset of", ja: "しんぶぶんしゅうごう" }, aliases: [], why: { en: "A statement about sets.", ja: "集合についての主張。", de: "Eine Aussage über Mengen.", es: "Una afirmación sobre conjuntos.", fr: "Une affirmation sur des ensembles.", it: "Un’affermazione su insiemi.", 'pt-BR': "Uma afirmação sobre conjuntos.", id: "Pernyataan tentang himpunan-himpunan.", ko: "집합들에 대한 주장입니다.", 'zh-TW': "關於集合之間的敘述。" } },
  { id: "supset", chars: ["⊃"], ascii: [], latex: ["\\supset"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "superset", ja: "含む（上位集合）" }, reading: { en: "contains", ja: "ふくむ" }, aliases: [], why: null },
  { id: "supseteq", chars: ["⊇"], ascii: [], latex: ["\\supseteq"], field: "set", stage: "univ", kind: "compute", via: "sets", ins: "",
    name: { en: "superset or equal", ja: "含む（等しい場合を含む）" }, reading: { en: "contains", ja: "ふくむ" }, aliases: [], why: null },
  { id: "union", chars: ["∪"], ascii: [], latex: ["\\cup"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "union", ja: "和集合" }, reading: { en: "union", ja: "かっぷ（または）" }, aliases: [], why: null },
  { id: "intersection", chars: ["∩"], ascii: [], latex: ["\\cap"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "intersection", ja: "共通部分" }, reading: { en: "intersection", ja: "きゃっぷ（かつ）" }, aliases: [], why: null },
  // (12-19, measured in the engine of 2.1.1: {1, 2} ∖ {2} is setdiff([1 2], 2); the plan ledger had it as notation)
  { id: "set-minus", chars: ["∖"], ascii: [], latex: ["\\setminus"], field: "set", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "set difference", ja: "差集合" }, reading: { en: "minus", ja: "さしゅうごう" }, aliases: ["setdiff"], why: null },
  { id: "complement", chars: ["∁","ᶜ"], ascii: [], latex: ["\\complement","\\overline{A}","A^{c}"], field: "set", stage: "hs", kind: "compute", via: "sets", ins: "",
    name: { en: "complement", ja: "補集合" }, reading: { en: "complement of", ja: "ほしゅうごう" }, aliases: [], why: null },
  { id: "cardinality", chars: ["#"], ascii: [], latex: ["\\#","n(A)"], field: "set", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "number of elements", ja: "要素の個数" }, reading: { en: "number of elements of", ja: "ようそのこすう" }, aliases: [], why: null },
  { id: "divides", chars: ["∣"], ascii: [], latex: ["\\mid"], field: "arith", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "divides", ja: "割り切る" }, reading: { en: "divides", ja: "わりきる" }, aliases: [], why: { en: "A statement; QCalc tests it with mod: b mod a = 0.", ja: "主張。QCalc では mod で調べる：b mod a = 0。", de: "Eine Aussage; QCalc prüft sie mit mod: b mod a = 0.", es: "Una afirmación; QCalc la comprueba con mod: b mod a = 0.", fr: "Une affirmation ; QCalc la vérifie avec mod : b mod a = 0.", it: "Un’affermazione; QCalc la verifica con mod: b mod a = 0.", 'pt-BR': "Uma afirmação; o QCalc a verifica com mod: b mod a = 0.", id: "Sebuah pernyataan; QCalc mengujinya dengan mod: b mod a = 0.", ko: "주장입니다. QCalc에서는 mod로 확인합니다: b mod a = 0.", 'zh-TW': "是敘述；QCalc 用 mod 檢查：b mod a = 0。" } },
  { id: "braces", chars: ["{","}"], ascii: [], latex: ["\\{\\}"], field: "bracket", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "braces", ja: "波かっこ" }, reading: { en: "braces", ja: "なみかっこ" }, aliases: [], why: null },
  { id: "brackets", chars: ["[","]"], ascii: [], latex: ["[]"], field: "bracket", stage: "jhs", kind: "split", via: "engine", ins: "",
    name: { en: "square brackets", ja: "角かっこ" }, reading: { en: "brackets", ja: "かくかっこ" }, aliases: [], why: null },
  { id: "parens", chars: ["(",")"], ascii: [], latex: ["\\left(\\right)"], field: "bracket", stage: "elem", kind: "compute", via: "engine", ins: "",
    name: { en: "parentheses", ja: "丸かっこ" }, reading: { en: "parentheses", ja: "かっこ" }, aliases: [], why: null },
  { id: "forall", chars: ["∀"], ascii: [], latex: ["\\forall"], field: "logic", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "for all", ja: "全称記号" }, reading: { en: "for all", ja: "すべての" }, aliases: [], why: { en: "A statement about every element of a set, which a calculator cannot test.", ja: "集合のすべての要素についての主張で、電卓では調べられない。", de: "Eine Aussage über jedes Element einer Menge, die ein Rechner nicht prüfen kann.", es: "Una afirmación sobre cada elemento de un conjunto, que una calculadora no puede comprobar.", fr: "Une affirmation sur chaque élément d’un ensemble, qu’une calculatrice ne peut pas vérifier.", it: "Un’affermazione su ogni elemento di un insieme, che una calcolatrice non può verificare.", 'pt-BR': "Uma afirmação sobre cada elemento de um conjunto, que uma calculadora não consegue verificar.", id: "Pernyataan tentang setiap anggota himpunan, yang tidak bisa diuji oleh kalkulator.", ko: "집합의 모든 원소에 대한 주장으로, 계산기로는 확인할 수 없습니다.", 'zh-TW': "關於集合中每個元素的敘述，計算機無法檢查。" } },
  { id: "exists", chars: ["∃"], ascii: [], latex: ["\\exists"], field: "logic", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "there exists", ja: "存在記号" }, reading: { en: "there exists", ja: "そんざいする" }, aliases: [], why: { en: "A statement about a set.", ja: "集合についての主張。", de: "Eine Aussage über eine Menge.", es: "Una afirmación sobre un conjunto.", fr: "Une affirmation sur un ensemble.", it: "Un’affermazione su un insieme.", 'pt-BR': "Uma afirmação sobre um conjunto.", id: "Pernyataan tentang sebuah himpunan.", ko: "집합에 대한 주장입니다.", 'zh-TW': "關於集合的敘述。" } },
  { id: "not-exists", chars: ["∄"], ascii: [], latex: ["\\nexists"], field: "logic", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "there does not exist", ja: "存在しない" }, reading: { en: "there is no", ja: "そんざいしない" }, aliases: [], why: { en: "A statement about a set.", ja: "集合についての主張。", de: "Eine Aussage über eine Menge.", es: "Una afirmación sobre un conjunto.", fr: "Une affirmation sur un ensemble.", it: "Un’affermazione su un insieme.", 'pt-BR': "Uma afirmação sobre um conjunto.", id: "Pernyataan tentang sebuah himpunan.", ko: "집합에 대한 주장입니다.", 'zh-TW': "關於集合的敘述。" } },
  { id: "not", chars: ["¬"], ascii: [], latex: ["\\neg","\\lnot"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "negation", ja: "否定" }, reading: { en: "not", ja: "ひてい" }, aliases: [], why: null },
  { id: "and", chars: ["∧"], ascii: [], latex: ["\\land","\\wedge"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "and (conjunction)", ja: "かつ（論理積）" }, reading: { en: "and", ja: "かつ" }, aliases: [], why: null },
  { id: "or", chars: ["∨"], ascii: [], latex: ["\\lor","\\vee"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "or (disjunction)", ja: "または（論理和）" }, reading: { en: "or", ja: "または" }, aliases: [], why: null },
  { id: "xor", chars: ["⊻","⊕"], ascii: [], latex: ["\\veebar","\\oplus"], field: "logic", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "exclusive or", ja: "排他的論理和" }, reading: { en: "xor", ja: "えっくすおあ" }, aliases: [], why: null },
  { id: "implies", chars: ["⇒"], ascii: [], latex: ["\\Rightarrow","\\implies"], field: "logic", stage: "hs", kind: "compute", via: "logic", ins: "",
    name: { en: "implies", ja: "ならば" }, reading: { en: "implies", ja: "ならば" }, aliases: [], why: null },
  { id: "iff", chars: ["⇔"], ascii: [], latex: ["\\Leftrightarrow","\\iff"], field: "logic", stage: "hs", kind: "compute", via: "logic", ins: "",
    name: { en: "if and only if", ja: "同値" }, reading: { en: "if and only if", ja: "どうち" }, aliases: [], why: null },
  { id: "arrow", chars: ["→"], ascii: ["->"], latex: ["\\to","\\rightarrow"], field: "logic", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "right arrow", ja: "右矢印" }, reading: { en: "to", ja: "やじるし" }, aliases: [], why: null },
  { id: "mapsto", chars: ["↦"], ascii: [], latex: ["\\mapsto"], field: "function", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "maps to", ja: "対応" }, reading: { en: "maps to", ja: "うつす" }, aliases: [], why: { en: "Describes a function; QCalc defines one as f(x) := x².", ja: "関数の書き方。QCalc では f(x) := x² で決める。", de: "Beschreibt eine Funktion; in QCalc definiert man sie als f(x) := x².", es: "Describe una función; en QCalc se define como f(x) := x².", fr: "Décrit une fonction ; dans QCalc, on la définit par f(x) := x².", it: "Descrive una funzione; in QCalc si definisce come f(x) := x².", 'pt-BR': "Descreve uma função; no QCalc ela é definida como f(x) := x².", id: "Menggambarkan fungsi; di QCalc fungsi didefinisikan sebagai f(x) := x².", ko: "함수를 나타내는 기호입니다. QCalc에서는 f(x) := x²처럼 정의합니다.", 'zh-TW': "表示函數的寫法；在 QCalc 中以 f(x) := x² 定義。" } },
  { id: "therefore", chars: ["∴"], ascii: [], latex: ["\\therefore"], field: "logic", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "therefore", ja: "ゆえに" }, reading: { en: "therefore", ja: "ゆえに" }, aliases: [], why: { en: "A word of reasoning.", ja: "推論の言葉。", de: "Ein Wort der Schlussfolgerung.", es: "Una palabra del razonamiento.", fr: "Un mot du raisonnement.", it: "Una parola del ragionamento.", 'pt-BR': "Uma palavra do raciocínio.", id: "Kata dalam penalaran.", ko: "추론에 쓰는 말입니다.", 'zh-TW': "推理用的詞。" } },
  { id: "because", chars: ["∵"], ascii: [], latex: ["\\because"], field: "logic", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "because", ja: "なぜならば" }, reading: { en: "because", ja: "なぜならば" }, aliases: [], why: { en: "A word of reasoning.", ja: "推論の言葉。", de: "Ein Wort der Schlussfolgerung.", es: "Una palabra del razonamiento.", fr: "Un mot du raisonnement.", it: "Una parola del ragionamento.", 'pt-BR': "Uma palavra do raciocínio.", id: "Kata dalam penalaran.", ko: "추론에 쓰는 말입니다.", 'zh-TW': "推理用的詞。" } },
  { id: "compose", chars: ["∘"], ascii: [], latex: ["\\circ"], field: "function", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "composition", ja: "合成" }, reading: { en: "composed with", ja: "ごうせい" }, aliases: [], why: { en: "Works on functions; QCalc writes g(f(x)).", ja: "関数に対する操作。QCalc では g(f(x)) と書く。", de: "Wirkt auf Funktionen; QCalc schreibt g(f(x)).", es: "Actúa sobre funciones; QCalc escribe g(f(x)).", fr: "Agit sur des fonctions ; QCalc écrit g(f(x)).", it: "Agisce sulle funzioni; QCalc scrive g(f(x)).", 'pt-BR': "Atua sobre funções; o QCalc escreve g(f(x)).", id: "Bekerja pada fungsi; QCalc menulis g(f(x)).", ko: "함수에 대한 연산입니다. QCalc에서는 g(f(x))로 씁니다.", 'zh-TW': "作用於函數；QCalc 寫成 g(f(x))。" } },
  { id: "inverse", chars: ["⁻¹"], ascii: [], latex: ["^{-1}"], field: "function", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "inverse", ja: "逆（逆関数・逆行列）" }, reading: { en: "inverse", ja: "いんばーす" }, aliases: [], why: null },
  { id: "sgn", chars: ["sgn"], ascii: [], latex: ["\\operatorname{sgn}"], field: "function", stage: "univ", kind: "compute", via: "engine", ins: "sgn()",
    name: { en: "sign function", ja: "符号関数" }, reading: { en: "sign of", ja: "ふごう" }, aliases: [], why: null },
  { id: "max", chars: ["max"], ascii: [], latex: ["\\max"], field: "function", stage: "hs", kind: "compute", via: "engine", ins: "max()",
    name: { en: "maximum", ja: "最大値" }, reading: { en: "max", ja: "まっくす" }, aliases: [], why: null },
  { id: "min", chars: ["min"], ascii: [], latex: ["\\min"], field: "function", stage: "hs", kind: "compute", via: "engine", ins: "min()",
    name: { en: "minimum", ja: "最小値" }, reading: { en: "min", ja: "みにまむ" }, aliases: [], why: null },
  { id: "gcd", chars: ["gcd"], ascii: [], latex: ["\\gcd"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "gcd()",
    name: { en: "greatest common divisor", ja: "最大公約数" }, reading: { en: "gcd", ja: "さいだいこうやくすう" }, aliases: [], why: null },
  { id: "lcm", chars: ["lcm"], ascii: [], latex: ["\\operatorname{lcm}"], field: "arith", stage: "jhs", kind: "compute", via: "engine", ins: "lcm()",
    name: { en: "least common multiple", ja: "最小公倍数" }, reading: { en: "lcm", ja: "さいしょうこうばいすう" }, aliases: [], why: null },
  { id: "gamma-function", chars: ["Γ"], ascii: [], latex: ["\\Gamma"], field: "function", stage: "univ", kind: "compute", via: "engine", ins: "Γ()",
    name: { en: "gamma function", ja: "ガンマ関数" }, reading: { en: "gamma", ja: "がんま" }, aliases: [], why: null },
  { id: "exp", chars: ["exp"], ascii: [], latex: ["\\exp"], field: "explog", stage: "univ", kind: "compute", via: "engine", ins: "exp()",
    name: { en: "exponential function", ja: "指数関数" }, reading: { en: "exp", ja: "えくすぽ" }, aliases: [], why: null },
  { id: "sin", chars: ["sin"], ascii: [], latex: ["\\sin"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "sin()",
    name: { en: "sine", ja: "正弦（サイン）" }, reading: { en: "sine", ja: "さいん" }, aliases: [], why: null },
  { id: "cos", chars: ["cos"], ascii: [], latex: ["\\cos"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "cos()",
    name: { en: "cosine", ja: "余弦（コサイン）" }, reading: { en: "cosine", ja: "こさいん" }, aliases: [], why: null },
  { id: "tan", chars: ["tan"], ascii: [], latex: ["\\tan"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "tan()",
    name: { en: "tangent", ja: "正接（タンジェント）" }, reading: { en: "tangent", ja: "たんじぇんと" }, aliases: [], why: null },
  { id: "cot", chars: ["cot"], ascii: [], latex: ["\\cot"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "cot()",
    name: { en: "cotangent", ja: "余接（コタンジェント）" }, reading: { en: "cotangent", ja: "こたんじぇんと" }, aliases: [], why: null },
  { id: "sec", chars: ["sec"], ascii: [], latex: ["\\sec"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "sec()",
    name: { en: "secant", ja: "正割（セカント）" }, reading: { en: "secant", ja: "せかんと" }, aliases: [], why: null },
  { id: "csc", chars: ["csc","cosec"], ascii: [], latex: ["\\csc"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "csc()",
    name: { en: "cosecant", ja: "余割（コセカント）" }, reading: { en: "cosecant", ja: "こせかんと" }, aliases: [], why: null },
  { id: "arcsin", chars: ["arcsin","asin"], ascii: [], latex: ["\\arcsin"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arcsin()",
    name: { en: "arcsine", ja: "逆正弦（アークサイン）" }, reading: { en: "arcsine", ja: "あーくさいん" }, aliases: [], why: null },
  { id: "arccos", chars: ["arccos","acos"], ascii: [], latex: ["\\arccos"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arccos()",
    name: { en: "arccosine", ja: "逆余弦（アークコサイン）" }, reading: { en: "arccosine", ja: "あーくこさいん" }, aliases: [], why: null },
  { id: "arctan", chars: ["arctan","atan"], ascii: [], latex: ["\\arctan"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arctan()",
    name: { en: "arctangent", ja: "逆正接（アークタンジェント）" }, reading: { en: "arctangent", ja: "あーくたんじぇんと" }, aliases: [], why: null },
  { id: "sinh", chars: ["sinh"], ascii: [], latex: ["\\sinh"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "sinh()",
    name: { en: "hyperbolic sine", ja: "双曲線正弦" }, reading: { en: "hyperbolic sine", ja: "はいぱぼりっくさいん" }, aliases: [], why: null },
  { id: "cosh", chars: ["cosh"], ascii: [], latex: ["\\cosh"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "cosh()",
    name: { en: "hyperbolic cosine", ja: "双曲線余弦" }, reading: { en: "hyperbolic cosine", ja: "はいぱぼりっくこさいん" }, aliases: [], why: null },
  { id: "tanh", chars: ["tanh"], ascii: [], latex: ["\\tanh"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "tanh()",
    name: { en: "hyperbolic tangent", ja: "双曲線正接" }, reading: { en: "hyperbolic tangent", ja: "はいぱぼりっくたんじぇんと" }, aliases: [], why: null },
  { id: "arsinh", chars: ["arsinh","asinh"], ascii: [], latex: ["\\operatorname{arsinh}"], field: "trig", stage: "univ", kind: "compute", via: "engine", ins: "arsinh()",
    name: { en: "inverse hyperbolic sine", ja: "逆双曲線正弦" }, reading: { en: "area hyperbolic sine", ja: "あーくはいぱぼりっくさいん" }, aliases: [], why: null },
  { id: "degree", chars: ["°"], ascii: [], latex: ["^{\\circ}","\\degree"], field: "trig", stage: "jhs", kind: "compute", via: "engine", ins: "",
    name: { en: "degree (angle)", ja: "度" }, reading: { en: "degrees", ja: "ど" }, aliases: [], why: null },
  { id: "arcminute", chars: ["′"], ascii: [], latex: ["^{\\prime}"], field: "trig", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "minute of arc (prime)", ja: "分（角度）・プライム" }, reading: { en: "minutes", ja: "ふん" }, aliases: [], why: null },
  { id: "arcsecond", chars: ["″"], ascii: [], latex: ["^{\\prime\\prime}"], field: "trig", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "second of arc", ja: "秒（角度）" }, reading: { en: "seconds", ja: "びょう" }, aliases: [], why: null },
  { id: "radian", chars: ["rad"], ascii: [], latex: ["\\,\\mathrm{rad}"], field: "trig", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "radian", ja: "ラジアン" }, reading: { en: "radians", ja: "らじあん" }, aliases: [], why: null },
  { id: "log", chars: ["log"], ascii: [], latex: ["\\log"], field: "explog", stage: "hs", kind: "split", via: "engine", ins: "log()",
    name: { en: "logarithm", ja: "対数" }, reading: { en: "log", ja: "ろぐ" }, aliases: [], why: null },
  { id: "ln", chars: ["ln"], ascii: [], latex: ["\\ln"], field: "explog", stage: "hs", kind: "compute", via: "engine", ins: "ln()",
    name: { en: "natural logarithm", ja: "自然対数" }, reading: { en: "natural log", ja: "えるえぬ" }, aliases: [], why: null },
  { id: "lg", chars: ["lg"], ascii: [], latex: ["\\lg"], field: "explog", stage: "hs", kind: "compute", via: "engine", ins: "lg()",
    name: { en: "common logarithm", ja: "常用対数" }, reading: { en: "log base ten", ja: "じょうようたいすう" }, aliases: [], why: null },
  { id: "lb", chars: ["lb"], ascii: [], latex: ["\\operatorname{lb}"], field: "explog", stage: "univ", kind: "compute", via: "engine", ins: "lb()",
    name: { en: "binary logarithm", ja: "2 を底とする対数" }, reading: { en: "log base two", ja: "にをていとするたいすう" }, aliases: [], why: null },
  { id: "log-base", chars: ["log₂","log₁₀"], ascii: [], latex: ["\\log_{}"], field: "explog", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "logarithm with a base", ja: "底のある対数" }, reading: { en: "log base", ja: "ろぐ…てい" }, aliases: [], why: null },
  { id: "lim", chars: ["lim"], ascii: [], latex: ["\\lim_{x\\to a}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "limit", ja: "極限" }, reading: { en: "limit", ja: "りみっと" }, aliases: [], why: null },
  { id: "sum", chars: ["∑","Σ"], ascii: [], latex: ["\\sum_{}^{}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "summation", ja: "総和（シグマ）" }, reading: { en: "sum", ja: "しぐま" }, aliases: [], why: null },
  { id: "product", chars: ["∏"], ascii: [], latex: ["\\prod_{}^{}"], field: "calculus", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "product", ja: "総乗（パイ）" }, reading: { en: "product", ja: "ぱい（そうじょう）" }, aliases: [], why: null },
  { id: "integral", chars: ["∫"], ascii: [], latex: ["\\int_{}^{}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "integral", ja: "積分" }, reading: { en: "integral", ja: "いんてぐらる" }, aliases: [], why: null },
  { id: "double-integral", chars: ["∬"], ascii: [], latex: ["\\iint"], field: "calculus", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "double integral", ja: "2 重積分" }, reading: { en: "double integral", ja: "にじゅうせきぶん" }, aliases: [], why: null },
  { id: "contour-integral", chars: ["∮"], ascii: [], latex: ["\\oint"], field: "calculus", stage: "adv", kind: "notation", via: "none", ins: "",
    name: { en: "contour integral", ja: "周回積分" }, reading: { en: "contour integral", ja: "しゅうかいせきぶん" }, aliases: [], why: { en: "Needs a path; QCalc has no path integrals.", ja: "道が要る。QCalc には線積分がない。", de: "Braucht einen Weg; QCalc hat keine Kurvenintegrale.", es: "Necesita un camino; QCalc no tiene integrales de línea.", fr: "Il faut un chemin ; QCalc n’a pas d’intégrales curvilignes.", it: "Serve un cammino; QCalc non ha integrali di linea.", 'pt-BR': "Precisa de um caminho; o QCalc não tem integrais de linha.", id: "Memerlukan lintasan; QCalc tidak punya integral garis.", ko: "경로가 필요합니다. QCalc에는 선적분이 없습니다.", 'zh-TW': "需要路徑；QCalc 沒有線積分。" } },
  { id: "derivative", chars: ["d/dx"], ascii: [], latex: ["\\frac{d}{dx}"], field: "calculus", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "derivative", ja: "微分（導関数）" }, reading: { en: "d by dx", ja: "でぃーでぃーえっくす" }, aliases: [], why: null },
  { id: "partial", chars: ["∂"], ascii: [], latex: ["\\partial"], field: "calculus", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "partial derivative", ja: "偏微分" }, reading: { en: "partial", ja: "らうんどでぃー" }, aliases: [], why: null },
  { id: "nabla", chars: ["∇"], ascii: [], latex: ["\\nabla"], field: "calculus", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "nabla (del)", ja: "ナブラ" }, reading: { en: "nabla", ja: "なぶら" }, aliases: ["del","gradient","勾配"], why: { en: "Works on functions of several variables; QCalc writes each partial derivative.", ja: "多変数の関数に対する操作。QCalc では偏微分を 1 つずつ書く。", de: "Wirkt auf Funktionen mehrerer Variablen; in QCalc schreibt man jede partielle Ableitung einzeln.", es: "Actúa sobre funciones de varias variables; en QCalc se escribe cada derivada parcial.", fr: "Agit sur des fonctions de plusieurs variables ; dans QCalc, on écrit chaque dérivée partielle.", it: "Agisce su funzioni di più variabili; in QCalc si scrive ogni derivata parziale.", 'pt-BR': "Atua sobre funções de várias variáveis; no QCalc, escreva cada derivada parcial.", id: "Bekerja pada fungsi beberapa variabel; di QCalc tulis setiap turunan parsial.", ko: "다변수 함수에 대한 연산입니다. QCalc에서는 편미분을 하나씩 씁니다.", 'zh-TW': "作用於多變數函數；QCalc 中逐一寫出偏導數。" } },
  { id: "delta-capital", chars: ["Δ"], ascii: [], latex: ["\\Delta"], field: "calculus", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Delta", ja: "デルタ（大文字）" }, reading: { en: "delta", ja: "でるた" }, aliases: [], why: null },
  { id: "vector-arrow", chars: ["⃗"], ascii: [], latex: ["\\vec{a}","\\overrightarrow{AB}"], field: "vector", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "vector arrow", ja: "ベクトルの矢印" }, reading: { en: "vector", ja: "べくとる" }, aliases: [], why: { en: "A mark on a name; QCalc writes the vector as a list: [1, 2].", ja: "名前に付ける印。QCalc ではベクトルを並びで書く：[1, 2]。", de: "Ein Zeichen an einem Namen; QCalc schreibt den Vektor als Liste: [1, 2].", es: "Una marca sobre un nombre; QCalc escribe el vector como lista: [1, 2].", fr: "Une marque sur un nom ; QCalc écrit le vecteur comme une liste : [1, 2].", it: "Un segno su un nome; QCalc scrive il vettore come lista: [1, 2].", 'pt-BR': "Uma marca sobre um nome; o QCalc escreve o vetor como lista: [1, 2].", id: "Tanda pada nama; QCalc menulis vektor sebagai daftar: [1, 2].", ko: "이름에 붙이는 표시입니다. QCalc에서는 벡터를 [1, 2]처럼 나열해 씁니다.", 'zh-TW': "加在名稱上的記號；QCalc 把向量寫成列：[1, 2]。" } },
  { id: "norm", chars: ["‖"], ascii: [], latex: ["\\left\\|\\right\\|"], field: "vector", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "norm", ja: "ノルム（大きさ）" }, reading: { en: "norm of", ja: "のるむ" }, aliases: [], why: null },
  { id: "dot", chars: ["dot"], ascii: [], latex: ["\\cdot"], field: "vector", stage: "hs", kind: "compute", via: "engine", ins: "dot()",
    name: { en: "dot product", ja: "内積" }, reading: { en: "dot product", ja: "ないせき" }, aliases: [], why: null },
  { id: "cross", chars: ["cross"], ascii: [], latex: ["\\times"], field: "vector", stage: "univ", kind: "compute", via: "engine", ins: "cross()",
    name: { en: "cross product", ja: "外積" }, reading: { en: "cross product", ja: "がいせき" }, aliases: [], why: null },
  { id: "transpose", chars: ["ᵀ","⊤"], ascii: [], latex: ["^{\\mathsf{T}}","^{T}"], field: "matrix", stage: "univ", kind: "compute", via: "engine", ins: "",
    name: { en: "transpose", ja: "転置" }, reading: { en: "transpose", ja: "てんち" }, aliases: [], why: null },
  { id: "det", chars: ["det"], ascii: [], latex: ["\\det"], field: "matrix", stage: "univ", kind: "compute", via: "engine", ins: "det()",
    name: { en: "determinant", ja: "行列式" }, reading: { en: "determinant", ja: "ぎょうれつしき" }, aliases: [], why: null },
  { id: "trace", chars: ["tr"], ascii: [], latex: ["\\operatorname{tr}"], field: "matrix", stage: "univ", kind: "compute", via: "engine", ins: "tr()",
    name: { en: "trace", ja: "トレース（跡）" }, reading: { en: "trace", ja: "とれーす" }, aliases: [], why: null },
  { id: "rank", chars: ["rank"], ascii: [], latex: ["\\operatorname{rank}"], field: "matrix", stage: "univ", kind: "split", via: "engine", ins: "rank()",
    name: { en: "rank", ja: "階数（ランク）" }, reading: { en: "rank", ja: "らんく" }, aliases: [], why: null },
  { id: "identity-matrix", chars: ["I"], ascii: [], latex: ["I","E"], field: "matrix", stage: "univ", kind: "split", via: "engine", ins: "I()",
    name: { en: "identity matrix", ja: "単位行列" }, reading: { en: "identity", ja: "たんいぎょうれつ" }, aliases: [], why: null },
  { id: "angle-brackets", chars: ["⟨","⟩"], ascii: [], latex: ["\\langle\\rangle"], field: "vector", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "angle brackets", ja: "山かっこ（内積）" }, reading: { en: "angle brackets", ja: "やまかっこ" }, aliases: [], why: { en: "QCalc writes dot(a, b).", ja: "QCalc では dot(a, b) と書く。", de: "QCalc schreibt dot(a, b).", es: "QCalc escribe dot(a, b).", fr: "QCalc écrit dot(a, b).", it: "QCalc scrive dot(a, b).", 'pt-BR': "O QCalc escreve dot(a, b).", id: "QCalc menulis dot(a, b).", ko: "QCalc에서는 dot(a, b)로 씁니다.", 'zh-TW': "QCalc 寫成 dot(a, b)。" } },
  { id: "tensor", chars: ["⊗"], ascii: [], latex: ["\\otimes"], field: "matrix", stage: "adv", kind: "notation", via: "none", ins: "",
    name: { en: "tensor product", ja: "テンソル積" }, reading: { en: "tensor", ja: "てんそるせき" }, aliases: [], why: { en: "Not in QCalc.", ja: "QCalc にはない。", de: "Nicht in QCalc.", es: "No está en QCalc.", fr: "Absent de QCalc.", it: "Non presente in QCalc.", 'pt-BR': "Não existe no QCalc.", id: "Tidak ada di QCalc.", ko: "QCalc에는 없습니다.", 'zh-TW': "QCalc 沒有此功能。" } },
  { id: "conjugate", chars: ["z̄"], ascii: [], latex: ["\\overline{z}","z^{*}"], field: "complex", stage: "hs", kind: "compute", via: "engine", ins: "z̄()",
    name: { en: "complex conjugate", ja: "共役複素数" }, reading: { en: "conjugate of", ja: "きょうやく" }, aliases: [], why: null },
  { id: "re", chars: ["Re"], ascii: [], latex: ["\\operatorname{Re}"], field: "complex", stage: "univ", kind: "compute", via: "engine", ins: "Re()",
    name: { en: "real part", ja: "実部" }, reading: { en: "real part of", ja: "じつぶ" }, aliases: [], why: null },
  { id: "im", chars: ["Im"], ascii: [], latex: ["\\operatorname{Im}"], field: "complex", stage: "univ", kind: "compute", via: "engine", ins: "Im()",
    name: { en: "imaginary part", ja: "虚部" }, reading: { en: "imaginary part of", ja: "きょぶ" }, aliases: [], why: null },
  { id: "arg", chars: ["arg"], ascii: [], latex: ["\\arg"], field: "complex", stage: "hs", kind: "compute", via: "engine", ins: "arg()",
    name: { en: "argument (of a complex number)", ja: "偏角" }, reading: { en: "argument of", ja: "へんかく" }, aliases: [], why: null },
  { id: "combination", chars: ["ₙCᵣ"], ascii: [], latex: ["\\binom{n}{r}","{}_{n}\\mathrm{C}_{r}"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "combinations", ja: "組合せ" }, reading: { en: "n choose r", ja: "えぬしーあーる" }, aliases: [], why: null },
  { id: "permutation", chars: ["ₙPᵣ"], ascii: [], latex: ["{}_{n}\\mathrm{P}_{r}"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "permutations", ja: "順列" }, reading: { en: "n P r", ja: "えぬぴーあーる" }, aliases: [], why: null },
  { id: "repeated-combination", chars: ["ₙHᵣ"], ascii: [], latex: ["{}_{n}\\mathrm{H}_{r}"], field: "combinatorics", stage: "hs", kind: "compute", via: "engine", ins: "",
    name: { en: "combinations with repetition", ja: "重複組合せ" }, reading: { en: "n H r", ja: "えぬえいちあーる" }, aliases: [], why: null },
  { id: "probability", chars: ["P"], ascii: [], latex: ["P(A)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "probability", ja: "確率" }, reading: { en: "probability of", ja: "かくりつ" }, aliases: [], why: { en: "Names a probability; QCalc computes the numbers that make it (comb, fractions).", ja: "確率の名前。QCalc はそれを作る数（comb、分数）を計算する。" } },
  { id: "conditional", chars: ["P(A|B)","P_A(B)"], ascii: [], latex: ["P(A\\mid B)","P_{A}(B)"], field: "probability", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "conditional probability", ja: "条件付き確率" }, reading: { en: "probability of A given B", ja: "じょうけんつきかくりつ" }, aliases: [], why: null },
  { id: "expectation", chars: ["E(X)"], ascii: [], latex: ["E(X)","\\mathbb{E}[X]"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "expected value", ja: "期待値" }, reading: { en: "expected value of", ja: "きたいち" }, aliases: [], why: { en: "Names a value; QCalc computes the sum that makes it.", ja: "値の名前。QCalc はそれを作る和を計算する。" } },
  { id: "variance", chars: ["V(X)"], ascii: [], latex: ["V(X)","\\operatorname{Var}(X)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "variance", ja: "分散" }, reading: { en: "variance of", ja: "ぶんさん" }, aliases: [], why: { en: "Names a value; QCalc's statistics compute it from data.", ja: "値の名前。QCalc の統計はデータから計算する。" } },
  { id: "mean-bar", chars: ["x̄"], ascii: [], latex: ["\\bar{x}","\\overline{x}"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "mean (bar)", ja: "平均（バー）" }, reading: { en: "x bar", ja: "えっくすばー" }, aliases: [], why: { en: "A mark on a name; QCalc computes mean(…) of data.", ja: "名前に付ける印。QCalc は mean(…) で平均を計算する。" } },
  { id: "normal-dist", chars: ["N(μ, σ²)"], ascii: [], latex: ["N(\\mu,\\sigma^2)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "normal distribution", ja: "正規分布" }, reading: { en: "normal distribution", ja: "せいきぶんぷ" }, aliases: [], why: { en: "Names a distribution; QCalc's statistics tools compute with it.", ja: "分布の名前。QCalc の統計の道具で計算する。" } },
  { id: "binomial-dist", chars: ["B(n, p)"], ascii: [], latex: ["B(n,p)"], field: "probability", stage: "hs", kind: "notation", via: "none", ins: "",
    name: { en: "binomial distribution", ja: "二項分布" }, reading: { en: "binomial distribution", ja: "にこうぶんぷ" }, aliases: [], why: { en: "Names a distribution.", ja: "分布の名前。" } },
  { id: "distributed", chars: ["∼"], ascii: [], latex: ["\\sim"], field: "probability", stage: "univ", kind: "notation", via: "none", ins: "",
    name: { en: "is distributed as; similar", ja: "分布に従う・相似" }, reading: { en: "tilde", ja: "にょろ" }, aliases: [], why: { en: "A statement.", ja: "主張。", de: "Eine Aussage.", es: "Una afirmación.", fr: "Une affirmation.", it: "Un’affermazione.", 'pt-BR': "Uma afirmação.", id: "Sebuah pernyataan.", ko: "주장입니다.", 'zh-TW': "是敘述。" } },
  // (12-19, measured: the engine reads r∠θ as a complex number in polar form, 5∠30° = 5 cis(30°); in a figure ∠ABC names an angle)
  { id: "angle", chars: ["∠"], ascii: [], latex: ["\\angle"], field: "geometry", stage: "jhs", kind: "split", via: "engine", ins: "∠",
    name: { en: "angle", ja: "角" }, reading: { en: "angle", ja: "かく" }, aliases: ["polar", "cis"], why: null },
  { id: "triangle", chars: ["△"], ascii: [], latex: ["\\triangle"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "triangle", ja: "三角形" }, reading: { en: "triangle", ja: "さんかっけい" }, aliases: [], why: { en: "Names a figure.", ja: "図形の名前。", de: "Benennt eine Figur.", es: "Nombra una figura.", fr: "Nomme une figure.", it: "Dà il nome a una figura.", 'pt-BR': "Dá nome a uma figura.", id: "Menamai sebuah bangun.", ko: "도형의 이름입니다.", 'zh-TW': "圖形的名稱。" } },
  { id: "perpendicular", chars: ["⊥"], ascii: [], latex: ["\\perp"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "perpendicular", ja: "垂直" }, reading: { en: "is perpendicular to", ja: "すいちょく" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "parallel", chars: ["∥"], ascii: [], latex: ["\\parallel"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "parallel", ja: "平行" }, reading: { en: "is parallel to", ja: "へいこう" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "congruent", chars: ["≅"], ascii: [], latex: ["\\cong"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "congruent", ja: "合同" }, reading: { en: "is congruent to", ja: "ごうどう" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "similar", chars: ["∽"], ascii: [], latex: ["\\backsim"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "similar", ja: "相似" }, reading: { en: "is similar to", ja: "そうじ" }, aliases: [], why: { en: "A statement about figures.", ja: "図形についての主張。", de: "Eine Aussage über Figuren.", es: "Una afirmación sobre figuras.", fr: "Une affirmation sur des figures.", it: "Un’affermazione su figure.", 'pt-BR': "Uma afirmação sobre figuras.", id: "Pernyataan tentang bangun.", ko: "도형에 대한 주장입니다.", 'zh-TW': "關於圖形的敘述。" } },
  { id: "arc", chars: ["⌒"], ascii: [], latex: ["\\overset{\\frown}{AB}"], field: "geometry", stage: "jhs", kind: "notation", via: "none", ins: "",
    name: { en: "arc", ja: "弧" }, reading: { en: "arc", ja: "こ" }, aliases: [], why: { en: "Names a part of a circle.", ja: "円の一部の名前。", de: "Benennt einen Teil eines Kreises.", es: "Nombra una parte de una circunferencia.", fr: "Nomme une partie d’un cercle.", it: "Dà il nome a una parte di una circonferenza.", 'pt-BR': "Dá nome a uma parte de uma circunferência.", id: "Menamai bagian dari lingkaran.", ko: "원의 일부의 이름입니다.", 'zh-TW': "圓的一部分的名稱。" } },
  { id: "ratio", chars: ["∶",":"], ascii: [], latex: [":"], field: "arith", stage: "elem", kind: "notation", via: "none", ins: "",
    name: { en: "ratio", ja: "比" }, reading: { en: "to", ja: "たい" }, aliases: [], why: { en: "A pair of numbers, not one value: QCalc writes a/b for its value.", ja: "2 つの数の組で、1 つの値ではない。値は a/b で計算する。", de: "Ein Zahlenpaar, kein einzelner Wert: Für den Wert schreibt QCalc a/b.", es: "Un par de números, no un solo valor: para su valor, QCalc escribe a/b.", fr: "Une paire de nombres, pas une seule valeur : pour sa valeur, QCalc écrit a/b.", it: "Una coppia di numeri, non un valore: per il suo valore QCalc scrive a/b.", 'pt-BR': "Um par de números, não um único valor: para o valor, o QCalc escreve a/b.", id: "Pasangan dua bilangan, bukan satu nilai: untuk nilainya QCalc menulis a/b.", ko: "하나의 값이 아니라 두 수의 쌍입니다. 값은 a/b로 계산합니다.", 'zh-TW': "是兩個數的組，不是一個值：其值在 QCalc 中寫成 a/b。" } },
  { id: "greek-alpha", chars: ["α"], ascii: [], latex: ["\\alpha"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter alpha", ja: "ギリシャ文字 アルファ" }, reading: { en: "alpha", ja: "アルファ" }, aliases: [], why: null },
  { id: "greek-beta", chars: ["β"], ascii: [], latex: ["\\beta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter beta", ja: "ギリシャ文字 ベータ" }, reading: { en: "beta", ja: "ベータ" }, aliases: [], why: null },
  { id: "greek-gamma", chars: ["γ"], ascii: [], latex: ["\\gamma"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter gamma", ja: "ギリシャ文字 ガンマ" }, reading: { en: "gamma", ja: "ガンマ" }, aliases: [], why: null },
  { id: "greek-delta", chars: ["δ"], ascii: [], latex: ["\\delta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter delta", ja: "ギリシャ文字 デルタ" }, reading: { en: "delta", ja: "デルタ" }, aliases: [], why: null },
  { id: "greek-epsilon", chars: ["ε"], ascii: [], latex: ["\\varepsilon"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter epsilon", ja: "ギリシャ文字 イプシロン" }, reading: { en: "epsilon", ja: "イプシロン" }, aliases: [], why: null },
  { id: "greek-zeta", chars: ["ζ"], ascii: [], latex: ["\\zeta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter zeta", ja: "ギリシャ文字 ゼータ" }, reading: { en: "zeta", ja: "ゼータ" }, aliases: [], why: null },
  { id: "greek-eta", chars: ["η"], ascii: [], latex: ["\\eta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter eta", ja: "ギリシャ文字 イータ" }, reading: { en: "eta", ja: "イータ" }, aliases: [], why: null },
  { id: "greek-theta", chars: ["θ"], ascii: [], latex: ["\\theta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter theta", ja: "ギリシャ文字 シータ" }, reading: { en: "theta", ja: "シータ" }, aliases: [], why: null },
  { id: "greek-iota", chars: ["ι"], ascii: [], latex: ["\\iota"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter iota", ja: "ギリシャ文字 イオタ" }, reading: { en: "iota", ja: "イオタ" }, aliases: [], why: null },
  { id: "greek-kappa", chars: ["κ"], ascii: [], latex: ["\\kappa"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter kappa", ja: "ギリシャ文字 カッパ" }, reading: { en: "kappa", ja: "カッパ" }, aliases: [], why: null },
  { id: "greek-lambda", chars: ["λ"], ascii: [], latex: ["\\lambda"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter lambda", ja: "ギリシャ文字 ラムダ" }, reading: { en: "lambda", ja: "ラムダ" }, aliases: [], why: null },
  { id: "greek-mu", chars: ["μ"], ascii: [], latex: ["\\mu"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter mu", ja: "ギリシャ文字 ミュー" }, reading: { en: "mu", ja: "ミュー" }, aliases: [], why: null },
  { id: "greek-nu", chars: ["ν"], ascii: [], latex: ["\\nu"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter nu", ja: "ギリシャ文字 ニュー" }, reading: { en: "nu", ja: "ニュー" }, aliases: [], why: null },
  { id: "greek-xi", chars: ["ξ"], ascii: [], latex: ["\\xi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter xi", ja: "ギリシャ文字 グザイ（クシー）" }, reading: { en: "xi", ja: "グザイ（クシー）" }, aliases: [], why: null },
  { id: "greek-omicron", chars: ["ο"], ascii: [], latex: ["o"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter omicron", ja: "ギリシャ文字 オミクロン" }, reading: { en: "omicron", ja: "オミクロン" }, aliases: [], why: null },
  { id: "greek-rho", chars: ["ρ"], ascii: [], latex: ["\\rho"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter rho", ja: "ギリシャ文字 ロー" }, reading: { en: "rho", ja: "ロー" }, aliases: [], why: null },
  { id: "greek-sigma", chars: ["σ"], ascii: [], latex: ["\\sigma"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter sigma", ja: "ギリシャ文字 シグマ" }, reading: { en: "sigma", ja: "シグマ" }, aliases: [], why: null },
  { id: "greek-tau", chars: ["τ"], ascii: [], latex: ["\\tau"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter tau", ja: "ギリシャ文字 タウ" }, reading: { en: "tau", ja: "タウ" }, aliases: [], why: null },
  { id: "greek-upsilon", chars: ["υ"], ascii: [], latex: ["\\upsilon"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter upsilon", ja: "ギリシャ文字 ウプシロン" }, reading: { en: "upsilon", ja: "ウプシロン" }, aliases: [], why: null },
  { id: "greek-phi", chars: ["φ"], ascii: [], latex: ["\\varphi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter phi", ja: "ギリシャ文字 ファイ" }, reading: { en: "phi", ja: "ファイ" }, aliases: [], why: null },
  { id: "greek-chi", chars: ["χ"], ascii: [], latex: ["\\chi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter chi", ja: "ギリシャ文字 カイ" }, reading: { en: "chi", ja: "カイ" }, aliases: [], why: null },
  { id: "greek-psi", chars: ["ψ"], ascii: [], latex: ["\\psi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter psi", ja: "ギリシャ文字 プサイ" }, reading: { en: "psi", ja: "プサイ" }, aliases: [], why: null },
  { id: "greek-omega", chars: ["ω"], ascii: [], latex: ["\\omega"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter omega", ja: "ギリシャ文字 オメガ" }, reading: { en: "omega", ja: "オメガ" }, aliases: [], why: null },
  { id: "greek-theta-capital", chars: ["Θ"], ascii: [], latex: ["\\Theta"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Theta", ja: "ギリシャ文字 シータ（大文字）" }, reading: { en: "Theta", ja: "シータ（大文字）" }, aliases: [], why: null },
  { id: "greek-lambda-capital", chars: ["Λ"], ascii: [], latex: ["\\Lambda"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Lambda", ja: "ギリシャ文字 ラムダ（大文字）" }, reading: { en: "Lambda", ja: "ラムダ（大文字）" }, aliases: [], why: null },
  { id: "greek-xi-capital", chars: ["Ξ"], ascii: [], latex: ["\\Xi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Xi", ja: "ギリシャ文字 グザイ（大文字）" }, reading: { en: "Xi", ja: "グザイ（大文字）" }, aliases: [], why: null },
  { id: "greek-pi-capital", chars: ["Π"], ascii: [], latex: ["\\Pi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Pi", ja: "ギリシャ文字 パイ（大文字）" }, reading: { en: "Pi", ja: "パイ（大文字）" }, aliases: [], why: null },
  { id: "greek-phi-capital", chars: ["Φ"], ascii: [], latex: ["\\Phi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Phi", ja: "ギリシャ文字 ファイ（大文字）" }, reading: { en: "Phi", ja: "ファイ（大文字）" }, aliases: [], why: null },
  { id: "greek-psi-capital", chars: ["Ψ"], ascii: [], latex: ["\\Psi"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Psi", ja: "ギリシャ文字 プサイ（大文字）" }, reading: { en: "Psi", ja: "プサイ（大文字）" }, aliases: [], why: null },
  { id: "greek-omega-capital", chars: ["Ω"], ascii: [], latex: ["\\Omega"], field: "greek", stage: "hs", kind: "split", via: "engine", ins: "",
    name: { en: "Greek letter Omega", ja: "ギリシャ文字 オメガ（大文字）" }, reading: { en: "Omega", ja: "オメガ（大文字）" }, aliases: [], why: null },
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
const RUN_SPACE = /[ \u00a0]*/y, RUN_NUM = /[\d.]+/y, RUN_NAME = /[\p{L}\p{N}_]+/uy, RUN_SUB = /[₀-₉]*/y;
const runEnd = (re: RegExp, s: string, i: number): number => { re.lastIndex = i; return re.test(s) ? re.lastIndex : i; };
/** The operand that starts at i (spaces skipped): a group in brackets, a number, or a name with its arguments; [start, end) or null.
 *  (close: the closers of s, when the caller has them: the brackets in one step.) */
export function operandAt(s: string, i: number, close?: Int32Array): [number, number] | null {
  const a = runEnd(RUN_SPACE, s, i);
  const shut = (k: number): number => (close ? close[k] : closeOf(s, k));
  if (OPEN.includes(s.charAt(a)) && s.charAt(a) !== '') { const b = shut(a); return b === -1 ? null : [a, b + 1]; }
  const n = runEnd(RUN_NUM, s, a);
  if (n !== a) return [a, n];
  const w = runEnd(RUN_NAME, s, a);
  if (w === a) return null;
  if (s.charAt(w) !== '(') return [a, w];
  const c = shut(w);
  return c === -1 ? null : [a, c + 1];
}
// the parts of a text outside quotes ("…" and '…' are the page's notes and names: never read as symbols)
// the parts of src, quoted ("…", '…') or not, each with its place in src (the parts are read where they are: L1, the review of 12-20)
type Part = { readonly s: string; readonly from: number; readonly quoted: boolean };
function partsOf(src: string): Part[] {
  let at = 0;
  return String(src || '').split(/("[^"]*"|'[^']*')/).map((s, i) => { const from = at; at += s.length; return { s, from, quoted: i % 2 === 1 }; });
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

const NEEDS = /[≦≧¬₀-₉ₙᵣΓ∜ℯⅇⅈ‖α-ορ-ωϕϑϵϱ]|n[CP]r/u;
// the small Greek letters but π (π is the constant): a letter alone is an unknown (D-058 ②, as corrected 12-19 22:05)
const GREEK = /[α-ορ-ωϕϑϵϱ]/u;

// ¬ (D-059 ②, the owner's approval of 12-19 22:1x; QCalc実装's notOfLogic): before brackets that hold a comparison or logic it is the
// logical not of the engine, !(…) (¬(1 > 2) = 1); before true or false too. Before a number, or brackets of numbers, it stays the engine's
// not of the bits (¬5 = −6: 2.0.0, IN05 of test-input200); before a letter it stays for the tool of logic (x ∨ ¬x). The signs and words of
// logic, the digits and the letters are counted once (prefix sums): whether the brackets of each ¬ hold one is a subtraction, so that
// ¬(¬(¬(…))) stays linear.
const LOGIC = /[<>≤≥=≠∧∨⊻⊕⇒⇔↔]|(?<![\p{L}\p{N}_])(?:and|or|xor|not|true|false)(?![\p{L}\p{N}_])/gu;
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
function logBase(s: string): string {
  if (s.indexOf('log') === -1) return s;
  const close = closers(s), edits: Edit[] = [];
  for (const g of s.matchAll(/log/g)) {
    const i = g.index;
    if (isWord(s[i - 1])) continue;
    const j = runEnd(RUN_SUB, s, i + 3);
    if (j === i + 3) continue;
    const base = subDigits(s.slice(i + 3, j)), k = runEnd(RUN_SPACE, s, j);
    if (s[k] === '(') {
      if (close[k] === -1) continue;
      edits.push({ at: i, del: k - i, ins: 'log' }, { at: close[k], del: 0, ins: ', ' + base });
      continue;
    }
    const op = operandAt(s, k, close);
    if (op) edits.push({ at: i, del: op[0] - i, ins: 'log(' }, { at: op[1], del: 0, ins: ', ' + base + ')' });
  }
  return apply(s, edits);
}
// ∜(x) → root((x), 4), ∜16 → root(16, 4), ∜sin(x) → root(sin(x), 4) (QCalc実装's fourthRoot; a name with its brackets: S1)
function fourthRoot(s: string): string {
  if (s.indexOf('∜') === -1) return s;
  const close = closers(s), edits: Edit[] = [];
  for (const g of s.matchAll(/∜/g)) {
    const i = g.index, k = runEnd(RUN_SPACE, s, i + 1);
    if (s[k] === '(') { if (close[k] !== -1) edits.push({ at: i, del: k - i, ins: 'root(' }, { at: close[k] + 1, del: 0, ins: ', 4)' }); continue; }
    const op = operandAt(s, k, close);
    if (op) edits.push({ at: i, del: k - i, ins: 'root(' }, { at: op[1], del: 0, ins: ', 4)' });
  }
  return apply(s, edits);
}
// ‖v‖ → norm(v), pairs from the left (a ‖ without its pair is left)
const norms = (s: string): string => (s.indexOf('‖') === -1 ? s : s.replace(/‖([^‖]*)‖/g, 'norm($1)'));
// ℯ ⅇ → e, ⅈ → i, apart from a number or a name next to it (2ℯ → 2 e: QCalc実装's letters)
function letters(s: string): string {
  if (!/[ℯⅇⅈ]/u.test(s)) return s;
  return s.replace(/[ℯⅇⅈ]/gu, (c: string, at: number, all: string) => (isWord(all[at - 1]) ? ' ' : '') + (c === 'ⅈ' ? 'i' : 'e') + (isWord(all[at + 1]) ? ' ' : ''));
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
  return partsOf(src).map((p) => (p.quoted ? p.s : readPart(p.s, keep, p.from))).join('');
}
// the names of the user's variables as the page gives them once (useDefined, S2: the page passed definedVars on each call, read in a
// try/catch while start() had not declared it yet, FP-D1)
let namesOf: (() => Iterable<string>) | null = null;
function givenNames(): Iterable<string> {
  if (!namesOf) return [];
  try { return namesOf() || []; } catch (e) { return []; }
}
/** The user's variables for readSymbols and readings when none are passed (the page: () => definedVars; null: none). */
export function useDefined(f: (() => Iterable<string>) | null): void { namesOf = f; }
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
function readPart(s0: string, keep: (c: string, i: number) => boolean, from: number): string {
  let s = s0.replace(/[≦≧]/g, (c) => (c === '≦' ? '≤' : '≥'));
  if (s.indexOf('¬') !== -1) s = apply(s, notsOf(s, closers(s)).filter((x) => x.kind === 'not-logic').map((x) => ({ at: x.at, del: x.op - x.at, ins: '!' })));
  // ₙCᵣ ₙPᵣ ₙHᵣ (the Japanese textbooks' forms; a run of subscripts read from its start only: linear); after a name or a number, apart
  s = s.replace(/(?<![₀-₉ₙ])([₀-₉ₙ]+)([CPH])([₀-₉ᵣ]+)/gu, (all: string, n: string, k: string, r: string, at: number, whole: string) => {
    const N = subDigits(n), R = subDigits(r), pre = isWord(whole[at - 1]) ? ' ' : '';
    return pre + (k === 'C' ? 'comb(' + N + ', ' + R + ')' : k === 'P' ? 'perm(' + N + ', ' + R + ')' : 'comb(' + N + ' + ' + R + ' - 1, ' + R + ')');
  });
  // 5 nCr 2, 5 nPr 2 (the keys of other calculators; the engine read nanocoulombs). (?<!…): a run of digits is tried from its first digit
  // only, not from each (200,000 digits: once, not 200,000 times)
  s = s.replace(/(?<![\d.])(\d+)\s*n([CP])r\s*(\d+)/g, (m, n: string, k: string, r: string) => (k === 'C' ? 'comb(' : 'perm(') + n + ', ' + r + ')');
  s = logBase(s);
  s = s.replace(/Γ(?=[ \u00a0]*\()/g, 'gamma');
  s = fourthRoot(s);
  s = letters(s);
  s = norms(s);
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
function greekLetters(s: string, keep: (c: string, i: number) => boolean, from: number): number[] {
  const out: number[] = [];
  if (!GREEK.test(s)) return out;
  for (const m of s.matchAll(NAME_RUN)) {
    const run = m[0];
    if (!GREEK.test(run) || OTHER_GREEK.test(run) || run.includes('_') || keep(run, from + m.index)) continue;
    let i = m.index;
    for (const c of run) {
      if (GREEK.test(c) && greekAt(s, i) && !keep(c, from + i)) out.push(i);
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
const GREEK_FN: { readonly [c: string]: { readonly name: string; readonly args: readonly number[] } } = Object.freeze({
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
  readonly kind: 'greek' | 'greek-fn' | 'greek-times' | 'not-logic' | 'not-bits' | 'spaced-div' | 'lb-log'; readonly part: string;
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
  const greek: string[] = [], calls: Reading[] = [], said = new Set<string>(), nots: Reading[] = [], divs: Reading[] = [], lbs: Reading[] = [];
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
  }
  const out: Reading[] = greek.length ? [{ kind: 'greek', part: greek.join(', ') }] : [];
  return out.concat(calls, nots, divs, lbs);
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
  const score = (f: Key): number => (f.key === q ? 0 : 1000) + f.rank * 100 + Math.min(f.key.length, 99);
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
/** The keys offered under the field for a name being typed (integral → ∫, せきぶん → ∫, le → ≤): the symbols found by their names that
 *  QCalc computes with (a sign only for writing, ∇, is not offered in the calculation field), at most max. */
export function candidates(typed: string, lang: string, max: number): readonly SymKey[] {
  return findSymbols(typed, lang, max * 4).filter(keyable).slice(0, max).map((s) => keyOf(s, lang));
}

