# 式を自分で読む所の一覧（S5 の元。基点 refactor/one-parser-giac-221 ca845c1b、2026-12-23）

- 調べ方：page/app/*.js（60 本）と app/assets の自作の .js を、①関数の名前（parse・read・lex・token・scan）、②名前や小数を読む正規表現（ratchet の exprRegex と同じ決まり。行はその時点のもの）、③QalcCore の、木でなく文字を読む関数（forms・symbols・vars・lex）を呼ぶ所、の 3 つで拾い、中を見た。
- **エンジンや Giac に送る計算の式を、電卓と別に解釈して値を出す「2 つ目の読み手」は、木の道ではもう残っていない**（この枝で途中式も木からにした）。残りは次の 4 つに分かれる。

## A. 古い道（切り替え Bridge.READ が 'old' のとき、または木が断ったときだけ使う）→ S5 ④で消した（2026-12-23）

| 所 | 中身 |
|---|---|
| page/app/0100-giac-1.js engineFormOld・engineFormOutside（664〜715 行） | forms.readForms、vars.apart・readCalls、forms.gammas、日付・% of・factorial・gcd などの置き換え |
| page/app/0030-bridge.js 54〜64 行 | 送る前の readForms（木で書いた文字は通さない） |
| page/app/0090-elements-2.js 27〜28 行 | symbols.readSymbols |
| app/assets/mathview.js tokenize・parse（50〜500 行） | 描画・キャレットの古い読み手 |
| app/assets/mltex.js tokenize・convertTokens | LaTeX の古い読み手。**途中まで打った式（2+）は今もここを使う**ので、消す前に texread.ts で読めるようにする |
| core/src/forms.ts・symbols.ts の読み替え | 上の 5 つがなくなれば、名前の一覧とキーの一覧だけが残る |

## B. 木の道でも、打った式の文字を見て「種類」や「言葉」を決める所 → S5 ②③で木から決めるようにした。もとは（値は変わらないが、書き方によって気づかない）

| 所（行） | 決めていること | 木で置き換える物 |
|---|---|---|
| 0100-giac-1.js 11〜72、403、544〜638、716〜723 | Giac に頼む種類、もう一度正確に計算するか、「計算できません」の言葉 | call の名前と引数（write.variables） |
| 0090-elements-2.js 205〜290 | 打った後の知らせ（関数のべき、30° らしい角度、(−8)^(1/3)、5!!） | pow・call・post の節 |
| 0050-number-format.js 187〜245 | 「3 2」「1.234」などの知らせと、小数点「,」の読み替え | 読み替えは木の前に要る（残す）。知らせは木から |
| 0060-pro.js 282・304、0150-a-line-of-the.js 56、0120-giac-3.js 480・490・677 | 単位への変換か、角度の関数があるか、乱数・今の時刻を含むか | to・call・name の節 |
| 0140-next-steps-and-details-2.js stepSplit・stepRaw・command | 途中式の種類（方程式・微分・積分・因数分解）。式そのものは、この枝で木から書いた文字を読む | rel・call の節 |
| 0190-sliders.js 12〜31 | スライダーにする文字と、その置き換え | write.variables と名前の節 |
| 0210-integrals-for-lengths-areas.js absBars、0240・0250・0270・0320 の vars.put・putAll・uses | x、y に式を入れる、使っているか調べる | 木の置き換え（write.ts の putIn） |
| 0270-regions-given-by-formulas.js parseIneqs・splitAtE | 「かつ」と不等号で条件に分ける | rel の節（「かつ」の言葉は残る） |
| 0110-giac-2.js scanBox・isName・parseMatrix・1383 行の where、outerParens・topArgs | 入力の枠のかっこ、行列のます目、引数の切り分け | matrix・where・call の節 |
| 0120-giac-3.js 157・342〜382・806〜848、0170-catalogs.js 404〜411・677 | 履歴から入れるときの前後、入力中の名前 | キャレットの前の字句（lex.scan）。木では途中の式を読めないので、字句のまま残す |
| 0480-tools-1.js 429〜437、0490-tools-2.js 723・772 | 集合・論理・計算のどれか、カードの見本 | 集合・論理は別の言葉（C）。見本は木から |

## C. 別の言葉を読む所（電卓の式ではない。残す）

| 所 | 言葉 |
|---|---|
| it.js setTokens・setParse・parseElems／logTokens・logParse | 集合、論理式 |
| it.js autoParse・rxParse・machParse・graphParse・pertParse・pdaParse・tmParse | オートマトン、正規表現、状態機械、グラフ、PERT |
| it-trace.js lex・parseExpr・parse | 擬似言語（÷ は整数の商もある） |
| it-circ.js prTokens・prParse・domParse | 述語論理。× を省く書き方は「ここから読めません」と断る |
| it-syn.js infixTokens・postTokens・bnfParse | 逆ポーランド・BNF。読み方を教える道具なので、× を省けない読み手のまま |
| it-sys.js relParse、it-test.js consParse、it-prac.js 940 | 信頼性の図（「-」は直列）、条件の組、時間割 |
| it-mgmt.js linParse・lpParse・treeParse | 線形計画。**1/2x を ½・x と読む（電卓は 1/(2x)）**。1/(2x) は 1 次式でないので値の誤りではないが、書き方が電卓と違う。変えるかは判断が要る |
| it-la.js matParse、it-num.js baseParse・decParse、0110 parseBlock、0440 readBox、0445 parseDate・parseHM、0550 readContext | 表・数・日付・時刻・CSV（数は QalcCore.numbers） |
| cad.js・cadp.js・math3d.js | 図面のファイル |

## D. エンジンの答え・読み返しの文字を読む所（打った式ではない。残す）

0090 402〜1059 行（答えの組み版）、0100 420〜476・812・892、0120 382〜507・965、0130 72〜74、0400 257〜399、0430 329、0490 466・707、cas.js fromGiac、realview.js。エンジンの answer を木のまま受け取れるようになるまで、文字で読むしかない。

## S5 の順番の案

1. mltex.js の「途中まで打った式」を texread.ts へ（A の最後の利用者をなくす）。
2. A を消す。核（forms・symbols）が大きく縮む見込み。
3. B の 0100 と 0090（決めることが多く、書き方の漏れが起きやすい）を木から決める。
4. B の残り。exprRegex は page/app で 128。D の分（約 50）は残る。
