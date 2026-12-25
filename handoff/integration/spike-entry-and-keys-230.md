# spike/entry-and-keys-230：fix/entry-222 と feature/expr-keys-230 を合わせる（QCalc実装5、2026-12-24）

基点：fix/entry-222 6160da8e（mode-title-230 eb5c7c98 を含む）に、feature/expr-keys-230 9f2fa0e9 を取り込んだ。**stage/2.3.0-e には、この 1 本を入れれば両方が入る。**

## ぶつかった所と直し方
| 所 | 直し方 |
|---|---|
| app/assets/style.css（かんたん・換算でしまう物） | DEG の一覧の形（#sheet .quick-…）は両方のうち mode-title の物を残す。`html:is(.km-easy, .km-conv)` の行は `.toolbar, #keypad .pages-row` にする：expr-keys の「#keypad の中だけ」を取り（欄のキーのタブをしまわない）、`#chip-angle` は入れない（mode-title では、かんたん・換算でもチップを出す）。.keymodes の行は、段がなくなったので捨てる |
| app/assets/app.js、qalc-core.js、handoff/refactor/*.md | 作り直した |
| page/app/0080-elements-1.js | git は合わせられたが 1,501 行になった。mlChanged の 2 行を 1 行にまとめた（動きは同じ） |

## 重なって働く所（読んで、試験で確かめた）
- 指を離した後のクリック：expr-keys の「キーが出た直後は、ここで始まっていない指を捨てる」（qc-keys.js の EK.fresh）と、fix/entry-222 の「離した物と別の物に落ちたクリックを捨てる」（QC.press）は、別の場合を見るので両方残す。
- 教科書入力：欄（EK.box）に打つ物は、教科書の欄に行かない（insert の f === exprEl）。

## NG-653（中、feature/expr-keys-230 の素の木だけ。合わせた木では直っている）「次へ」が欄を 1 つ飛ばす
- 輪郭から回転体の表で「次へ」に触れると、0 → 2 → 4 → 6 と進む（合わせた木は 0 → 1 → 2 → 3）。欄が変わる時に「次へ」のキーを作り直すので、同じ触れ方のクリックが新しいキーに落ち、もう一度動く。NG-650 と同じ型。
- **expr-keys-230 だけを入れると残る。** 見張りは test-boxtap230 の BT02（素の木で不合格）。

## 試験（模擬の画面。CI、全体試験、実機は未確認）
- npm test 482・0、型 215、parts 2443（上限 2444）、tests/refactor/expr-keys-230.cjs 2・0。
- test-boxtap230（新しい）：グラフの式・範囲、定義、図形の大きさ、計算メモ、輪郭の欄 × 画面 × かんたん・関数電卓・換算 の 12 通り、本物のタッチ。欄の文字とカーソル、下のキー、電卓に戻った後の打ちかけの式。でたらめに使う 12 種 460 手も不合格 0。
- test-exprkeys230 14・0、test-modetap230 不合格 0。test-exprboxes230 の結果は下に書く。
