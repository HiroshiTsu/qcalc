# fix/one-value-232：1 つの値にかかる言葉が、後の足し算・引き算まで取る（OV-1）

- 担当：QCalc実装3（12-28 21:10〜21:50）。基点：feature/next-232 = cb1ca564a（merge/c-232 まで入った 8 回目の途中）。版：2.3.1（65）。

| 重さ | 打った物 | 前（知らせなし） | 後 |
|---|---|---|---|
| 高 | `cube root of 10 - 2`、`4th root of 16 + 1`、`cube root of 2^3 minus 2 minutes` | 2（∛8）、17^(1/4)、∛(8 − 2 min) | 読めないと止まる（かっこを付けると計算する） |
| 高 | `factorial of 3 + 1`、`square of 3 + 1`、`absolute value of 3 - 5`、`log of 100 + 1`、`reciprocal of 4 + 1` | 24、16、2、log 101、0.2 | 同じに止まる |

`cube root of 8 + 1` は 3、`square root of 9 + 16` は 19、スペイン語の `el factorial de 3 + 1` は 7 で、言い方で答えが違っていた。2.3.0・64 には無い（2.3.2 の EV-1 で読む様になった言葉）。

1. 発生原因：`phrases.ts` の `nth`（3〜6 乗根）と `say`（〜の階乗・2 乗・絶対値など）が、文の終わりまでを 1 つの値として読んだ。
2. 根本原因：DW-3 の決まり（言葉は横の値 1 つを取る。合計はかっこで聞く）を見る `summed` が、`change` と `partSaid` にだけ入っていた。
3. 試験で見つからなかった理由：everyday-ways は、値が 1 つの物だけを作る。words-signs は b でも 4 つ落ちていたが、その前から別の理由で不合格だった。
4. 暫定対策：なし。
5. 恒久対策：`several`（合計か、かけ算・割り算）を作り、1 つの値にかかる言葉は全部これを通す。割合など 2 つの値を取る言葉（`5 as a percentage of 20 + 5`）は今のまま。
6. 横展開：DF-3 の `byTerms`。空白の無い合計（`5 − half of 16+6`）も止める。
7. 再発防止試験：`core/test/sides.test.ts` の DF14。
8. 効果確認：`npm test` 812、typecheck、`define-same`・`--sides` 違い 0、everyday-ways 0。words-signs の英語（5,983 文）は、違う値 8 → 0。
9. 残存リスク：words-signs のほかの言語は、b と同じ種類の不合格が残る（たとえば `die Fakultät von … mal …`）。

流していない：check の全段、reading の全部、画面、実機。
