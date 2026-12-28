# fix/more-5f-232（QCalc実装5、12-28、2.3.2）

基点：fix/more-6o-232 = 736fc32d0。見つけたきっかけ：fix/more-5e-232 の text-examples.cjs が英語の説明書の「0.1 in base 2」を読んだ時の値。

### AF-1（中、原因の種類：主 S（仕様の抜け）、副 T（試験の抜け））`255 in hex` が 255 インチになる。答えの形を言葉で頼めない

1. 発生原因：式の欄に `255 in hex` と打つと、in をインチ、hex を余りと読み、7 yd + 3 in と答えた（「hex は外した」「in はインチ」の知らせは出る。2.3.0 から）。`255 in base 2` は base() の引数の誤り、`255を2進数に`・`0,75 als Bruch`・`90 graus em radianos` などは「知らない言葉」で止まった。
2. 根本原因：2.3.1 の percentAsked（`1/8 in Prozent`）は % だけで、同じ型のほかの形（進数・分数・小数・ローマ数字・ラジアン）を考えていなかった。
3. 既存の試験で見つからなかった理由：言葉の試験の文に、形を頼む言い方が % しか無かった。
4. 暫定対策：無し。
5. 恒久対策：(a) core/src/asform.ts の formAsked が、percentAsked と同じ所で「値」と「形」に分け、`255 to hex` と同じ道に渡す。(b) 前が値（数字・かっこ・0x1F・ans・#n・本人の名前）でない時は触らない（`5 km in hex`、`5 in decimal places`、`log 8 in base 2` は対数の底なので触らない）。(c) core/test/asform.test.ts。
6. 横展開：% は前から読む。度（`1.5 rad in degrees`）も前から読む。時刻（`3661 s in h:m:s`）と `log 8 in base 2` は読まない（下）。
7. 再発防止試験：asform.test.ts（88 の言い方。直す前は落ちる。読まない対照 20）。
8. 効果確認：88 の言い方 × 10 言語の画面のコードで 880、違い 0。実際の画面とエンジンで en・de・ja・ko・zh-TW・pt-BR の 20 式。changed.cjs（fix/more-5e-232 の上に同じコミットを乗せて流した）：42,177 の文で変わったのは新しい言い方の 46 だけ、理由なし 0。流していない：GitHub の全体試験と check、実機。
9. 残存リスク：ドイツ語の `90 Grad in Radiant` は、Grad が度かグラードかを今まで通り聞く。`5 km in hex` は今も「hex は外した」と 5 km × インチになる（実装8 の fix/more-8a-232 の型）。`log 8 in base 2` は base() の誤りで止まる。

## 期待値と上限を変えた所

- tests/reading/against-right.json に 6 件、since-230.tsv に 5 件：2.2.0・2.3.0 はインチや知らない文字の積と読んでいた。今の値は to で打った物と同じ。
- qalc-words.js の上限を 62,000 → 65,000 バイト（今 63732。最初の画面の後に読むファイル。qalc-core.js は変わらず）。

## 説明書（担当：fix/manual-232 の人へ）

言葉で打てる例に 1 つ足せる：英 `255 in hex`・`0.75 as a fraction`、日 `255を2進数に`・`0.75を分数に`。

## 流した物

npm test 742、build・map・parts・ratchet・typecheck・types、accepted（変化 0）、still-read、words-lang（217,528、誤り 0）、words-signs、manual-answers。
