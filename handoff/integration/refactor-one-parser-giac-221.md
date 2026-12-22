# S4：Giac への文字・道具の f(x)・知らせを、同じ木から作る（refactor/one-parser-giac-221）

- 担当：QCalc実装3。計画：handoff/plan/one-parser-221.md。基点：refactor/one-parser-221 3222347c（取り込み済み）。

## 作ったもの

| 所 | 前 | 今 |
|---|---|---|
| Giac への文字（app/assets/cas.js） | cas.js の中の 2 つ目の読み手 | QalcCore.tree の木から。変数の場所は write.ts の variables |
| 道具の f(x)（app/assets/it.js の fxParse） | it.js の中の 3 つ目の読み手 | 木から。計算とエンジンへの文字（engFx）は、今までどおり同じ所で作る |
| 1 文字の知らせ（「a」を単位のアールと読んだ） | 書かれた文字を読み直す（vars.ts の lettersRead・inCalls） | 木から（write.ts の letters）。古い 2 つは消した |

## 確かめたこと

| 試験 | 結果 |
|---|---|
| tests/cas-text/engines.cjs（電話の版の Giac を qemu で。2,500〜6,000 式 × 4 組と、和・積分など） | 食い違い 0。「確かでないので送らない」式は 2,500 式で 279 → 5 前後 |
| tests/cas-text/transforms.cjs | 合格 |
| tree-oracle（道具の f(x)、20,000 × 2） | 違い 2。どちらも読み方でなく小数（double）の誤差で、1 つは足した floor をやめて消えた。もう 1 つは cos(x⁴⁰) の桁落ち。同じ 3,000 式で「読めない」は 697 → 263 |
| tree-oracle（計算、20,000 と 12,000） | 誤り 0 |
| reading-cross（6,000） | 新しい違い 0 |
| test-letternotice221 | 8/8（LN02・03・07 も合格） |
| 画面の試験 22 本（Giac、道具、定積分、角度、定義、calculus-sweep221） | 合格。cascheck210 の CC05 は、エンジンへの文字の見方を試験の側で直した（where の書き方が S2 で変わったため。木の枝で前から不合格） |
| npm test、regex-scan、long-runs、check.yml の node の試験 | 合格（typed-before は 2.1.1 の資産が要るため流していない） |

核の大きさは約 385,700 バイト。上限を 405,000 → 390,000 に下げた。ratchet の exprRegex も 1 つ減った（cas.js 4 → 3）。

## 木の誤りを 2 つ直した

- `5!!=16` を 5! ≠ 16（正しい）と読んでいた（tree.ts、TR19）。「!!」のすぐ後の「=」は等号。
- **`integrate(tln t, t)` が t·l·n·t（1000/3 n t³ mL）になっていた**（write.ts の runOn、TR22）。2.2.0 と前の道は t·ln(t)。xln x は前から正しい。

## 期待値を変えた試験と理由

- cas-text：エンジンにも、画面と同じく木から書いた文字を渡す。送らなかった 11 式は、読み方が決まったので「合う」の側へ。
- fxread221 の FX04：sin^-1(x) は電卓と同じ arcsin(x) と読めるようになったので、ln^-1(x)（電卓も断る）に替えた。
- reading-forms-221：`x 2^2/3 x` は、断っていたのが電卓と同じ 4/3 に。review-impl4-221：かっこの付き方だけ（値は同じ）。
- f(x) の「)」の閉じ忘れは、電卓と同じく補って読む（前は「)」がありませんと断った）。

## 残り

- it-num.js（道具「計算の誤差」）に、もう 1 つ小さい読み手 exParse がある。× を省けない厳しい読み方で、読めなければ断るので、違う値は見つかっていない。S5 で木にするのがよい。
- 全体試験、実機は未実施。
