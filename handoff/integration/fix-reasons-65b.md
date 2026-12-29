# fix/reasons-65b（QCalc実装5、12-29、2.3.2（65））

基点：fix/bs2-65 = cc0d4640e。頼み：11 回目の全体試験（engine-old）で理由の無かった 8 文と、check で切れた changed.cjs の出力（SOUDAN-231 の 09:25）。**製品は変えていない。**

## 理由の表（値を 1 つずつ見た。どれも今が正しい）

- against-last 3：`sin 30 degrees` = 1/2（2.3.1 は 30 rad）、`x where x = 100 F to C` = 37.78 °C、`√(9 m²) in cm` = 300 cm（2.3.1 は in をインチと読み 762000 mm³）。
- cells 1：`max([5 ft 3 in])` は 5 ft で同じ。次の × 3 が 5 yd → 15 ft（打った単位のまま、US-1）。
- saved 1：`5quarts`（2.2.0 が文字を単位として取っておいた値）。手で計算して同じ値、8.3026953E−73 s·g²·m²。**`cbrt(qt)²` の書き方は直していない**：2.2.0 の読めない言葉の古い変数でだけ見つかった形で、答えの単位の決まりを変えるほどの物ではないため。
- old-settings 2：base2 の `(npsi^2)*(3)`（3E−18 psi² = 3 npsi²）、base16 の `(0.814920390890472±5E-16)i / ((16±5E-14) s²)`（取っておく値の桁が多くなり、± が付いた。0.814920390890472/16 × 10⁶ = 50932.5244306545）。3 つ目の `1.34190441797742±5E-15` は BS-2 で直っている（base16 で確かめた）。

## WO-1（中、主 T）試験の道具の出力の最後が消える

1. 発生原因：pipe への process.stdout は、読む側に空き（64 KB）がある分だけ書き、残りは後で書く。process.exit() は残りを待たずに終わる。
2. 根本原因：終わり方を道具ごとに書いていて、「書き終えてから終わる」決まりが共通の所に無かった。changed.cjs の中の子の道具だけは、前にファイルへ書く様に直していたが、changed.cjs 自身と counted.mjs は同じ形のまま残っていた。
3. 見つからなかった理由：終了コードは正しく、出力が少ない時は起きない。道具の試験に、大きい出力と遅い読み手が無かった。
4. 暫定対策：無し。
5. 恒久対策：(a) tests/lib/whole-output.cjs：pipe への書き込みは、読み手を待つ。(b) 共通の所に入れた：tests/lib/testrun.cjs（画面の試験）、tests/ci/counted.mjs（自分と、始める道具と、その子。NODE_OPTIONS）、tests/server/run_all.py（同じ）。直接流す事が多い changed・against-old・against-last・against-right・since-230・cover は、頭でも読む。(c) 下の試験。
6. 横展開：process.exit を使う道具は約 200。1 つずつは直さず、上の共通の所で効かせた。counted.mjs も run_all.py も通さずに手で流す、ほかの道具は今までのまま。
7. 再発防止試験：`node tests/refactor/whole-output.cjs`（check.yml に入れた）。
8. 効果確認：1 秒遅れて読む相手に 20,000 行：無しでは 1,190 行、有りでは 20,000 行（道具そのもの、counted.mjs 経由、その子の 3 通り）。GitHub では未確認。
9. 残存リスク：読み手が止まると、道具も止まって待つ（job の時間の上限で終わる）。

## 流した物（書いていない物は流していない）

- 理由なし 0：against-last の 3 文、saved の 1 文、base2・base16 の 3 文（落ちた文だけ）。cells は全部（7,084 文）。against-right --check 0。
- npm test 851、型、ratchet、parts。tests/refactor の tests-run・checks-count・parts-by-text・read-by-page（13）、whole-output（3）。
- 流していない：changed（11 回目の残りの文は、まだ見ていない）、画面の試験、全体試験、実機、ビルド。
