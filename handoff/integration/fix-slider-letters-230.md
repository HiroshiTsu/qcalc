# NG-147（重大）：スライダー k が出るのに、2kx は k = 1000 で描かれる

枝 `fix/slider-letters-230`、基点は review/integ-221-b20（03ebca2b）。担当は QCalc実装7。

1. 起きること：グラフ（2D・3D とも）で `2kx` と打つと、スライダー k（1）が出るのに、k = 1000 で描かれる。「k を 1000 と読みました」の知らせも出ない。`2k`、`x+2k`、`sin(2kx)`、`2k x` も同じ。
2. 入った所：NG-839 の直し（40a17c5a、fix/names-230）。b19 と 2.2.0 にはない。
3. 原因：スライダーの値を、エンジンへ送る文に入れていた。その文では、数のすぐ後の k はもう 1000 に書き換わっている。字を見つける所（式の木）と、値を入れる所（書いた文）が違った。
4. 直し：値を木の上で入れる（core/src/write.ts の slidersPut）。計算メモ・自分の公式・スライダーは、同じ 1 つの関数 readWith で読む（`xa²` は x·a²）。`Mx`（マクスウェル）など、単位の語の中の字はスライダーにしない。
5. どこで防げたか：試験。NG-839 の時、字が見つかるかと、a・b の値だけを見て、k・M の値を見ていなかった。画面の試験 test-letternotice221 も流していなかった。
6. 再発防止：tests/reading/sliders-drawn.cjs（42 字 × 35 の形 × 2D・3D）を CI に入れた。直す前は 44 が違う。core/test の TR54。
7. 画面の試験：test-letternotice221 の LN04・LN05 を新しい動き（スライダーが出る字は知らせない。`a(x+1)`・`2k(x+1)` は今までどおり知らせる）に、LN07 を「Ar」に直した。

| 流した試験 | 結果 |
|---|---|
| sliders-drawn | 違い 0（スライダー 2,634、知らせ 44、描かない 188） |
| 画面 test-letternotice221、test-slidertyped221、test-graphlow221、test-notesd035210、test-notenames210 | 8・5・8・9・3、全部合格 |
| npm test（core）、typecheck、check:core・app・map・types、ratchet | 446 合格・不合格 0、ほかも合格 |
| accepted、same-everywhere、where-inside、names-put、same-doors | 違い 0 |
| tests/refactor の全部 | 不合格は基点にもある 6 つだけ（chatgpt-review-221、history-review-220、i18n-ids、qc-num、qrf-sets-case、typed-before） |

slider-typed-221 の ST-04 は、エンジンへ送る文の期待値を変えた（`(2)²x` → `((2)^2)*x`。木の上で入れるため。値は同じ）。

流していない：ほかの画面の試験、実機、20 万桁、変異。
