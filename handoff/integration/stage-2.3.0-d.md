# stage/2.3.0-d：2.3.0 の枝に b22 と 9 つの枝を足した（QCalc実装8、2026-12-24）

土台は stage/2.3.0-c 79a530d6。版の番号は 2.2.1／58（b22 のまま。2.3.0／59 は stage/2.3.0-e で変える）。

| 順 | 入れた枝 | ぶつかった所 |
|---|---|---|
| 1 | review/integ-221-b22 5442d501 | 編集の後の計算し直し（0150）：NG-736 の待たせる仕組みと、2.3.0 の「作り直す一覧」を両方残した |
| 2 | fix/engine-230 790d364f（NG-430〜441） | b22・c に先に入っていた古い形を、この枝の形にした。.so は下 |
| 3 | fix/exact-230-b20 8fc447c1 | **% は `9/(10^2)` のまま**（枝は `9/10^2`。エンジンに推測させない決まり） |
| 4 | fix/slider-letters-230 b3a11f28（NG-147） | import だけ |
| 5 | fix/own-units-230 9979e742（NG-844 など） | 試験の行だけ |
| 6 | fix/coulomb-c-221 dad0d626（NG-738〜740） | #n の値（0120）と M の表示（0410）：積分定数の `\C` と、値の ±（NG-234）を両方通す |
| 7 | refactor/names-head-230 68d1b81a | import だけ |
| 8 | feature/aria-230 0caed4c9（NG-630〜639） | 時間の表だけ |
| 9 | refactor/names-scope-230 d77fd2ae（段 1〜4、NG-357・358） | ∫ の dx の読み方（NG-146）を、移った先に残した |

- **core の大きさ：489,879 バイト（上限 494,000）。** まとめただけでは 494,439 で超えた。作る時に、いらない引用符（`"de":` → `de:`）を外すようにした（core/build-core.mjs。中身は作る前と全部同じと比べた）。
- **エンジン**：全部のパッチで元から作り直した。fix/engine-230 の bridge では、その枝の .so（7bae960d8a27）と 1 バイトも違わない。統合した bridge で **5e8fc5a1977b**（16 KB ページ）。

## NG-904（中、仕様の抜け）「換算」で ＝ を押した後の ans

1. 発生原因：＝ が、道具の「履歴に残す」と同じ道（keepResult）を通り、行を残すだけでエンジンの ans を変えなかった。7、2 km → mi、`ans × 4` が 28。
2. 根本原因：道具の行は ans にしない決まり（ans-tool-lines.md）を、電卓の ＝ キーがある新しい画面にもそのまま使った。
3. 試験で見つからなかった理由：新しい画面の試験は #n だけを見ていた。
4. 暫定対策：なし。
5. 恒久対策：keepAsAns（0070）。行を残し、エンジンにもその値を新しい ans として入れ（前の ans は ans2 へ）、行の桁で入れ直す。その間、ans を使う計算は待つ。行の印は isans（履歴のファイルの「種類」では `noans ans`）。
6. 横展開：道具の「履歴に残す」は 2.2.1 と同じ（ans にしない）。
7. 試験：test-ui230-doors U304（長さ・温度・燃費・通貨・ans の入った値・すぐ次の計算・開き直した後）、convert-ans-230.cjs CA1〜CA3。
8. 効果：`ans × 4 to mi` = 4.97096953789867 mi、ans3 は 7。PC の Chrome と qemu の実エンジン。実機は未実施。
9. 残り：古い版でこのファイルを読むと、ans でない行として読む。

## NG-150 を新しい画面でも

test-lowscreen230（かんたん・関数・換算・貼り付け × 文字の大きさ、34 の状態 × 4 つの高さ）と test-entrywalk230（画面を行き来する 360 歩）を作り、どちらも合格。stage/2.3.0-c（b22 の前）では lowscreen230 の 4 つが不合格になる。CI の ui-walk に入れ、時間の上限を 25 → 35 分にした。

## 流した試験

- 1 つ入れるたびに npm test（最後は 469/0）と、その枝の試験。check.yml の job「check」の段は全部合格。
- 名前の段を入れる前：same-doors 3,302・差 0、same-everywhere 誤り 0、engine-read 推測 0、accepted 12,486・違い 0、own-units 1,773・誤り 0、engine-fixes 642/642、great-answers 6/6、ans-in-itself 14/14、large-args 253・誤り 0、20 万桁の回帰 合格。
- 画面（名前の段を入れる前）：ui230 22、ui230-modes 59、ui230-doors 7、aria230 473、coulombs221 7、letternotice221 8、slidertyped221 5、lowscreen221 5、entrywalk221 4。

## 流していない

全体試験、doors-old、screen-old、against-old、変異、サニタイザー、Gradle、実機。上の画面の試験の、名前の段を入れた後の流し直し（stage/2.3.0-e で流す）。
