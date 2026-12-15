# 変数を含む答えが小数だけの時に厳密な形を並べる（fix/variable-exact、D-031、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/variable-exact（integration/2.0.1-codex dbe3639 から）。B-9（PoC-12）の評価で
見つけ、オーナーの決定 D-031（12-13 15:31）で直した。integration、release、main には入れていない。

## 問題（B-9 の 13 問：N02-08〜17、I02、I08、I13）

「自動」の設定では、エンジン（qalc-engine.cc の calculate_dual_exact。qalc と同じく上限 5）が、大きい厳密な形を近似の前に出さない。
そのため変数を含む答えが小数だけになっていた：diff(e^(2x)·sin(9x), x, 2) = 36 × 7.389…^x × cos(9x) − 77 × 7.389…^x × sin(9x)、
∫ x³·e^(−x) dx = C − 0.3678…^x × x³ − …、∫ 1/(x⁴ + 1) dx = 0.7071… × arctan(1.4142…x + 1) − …。項が 1 つの N02-01〜07 は「8e^(2x) × cos(2x) ≈ …」と
両方が出ていた。

## 変えたこと（app.js、エンジンは変えていない）

- exactAgain(r, expr)：エンジンの答えがすべて通る fixIntegral の最初で呼ぶ（入力中の答え、＝、ほかの場所で打った式、計算メモ・その場の編集）。
- 条件：設定が「自動」、式に記号の関数（diff、derivative、integrate、taylor、laplace、ilaplace、dsolve、sum、product、limit）がある、式に小数を
  打っていない、答えが 1 つの形で、小数と変数（e、i 以外の 1 文字）を含む。
- その時、エンジンに「常に厳密」でもう一度聞き（5 秒まで）、厳密な形が出て、それに小数も 13 桁以上の数もなければ、「厳密 ≈ 近似」で
  並べる（Giac の答えで文字を含むものと同じ。D-028、D-029 の 13 桁の決まりと同じ）。不定積分は、今までどおり厳密な形だけ（fixIntegral）。
- 文言の追加はない。

| 式 | 前 | 後 |
|---|---|---|
| diff(e^(2x)·sin(9x), x, 2) | 36 × 7.38905609893065^x × cos(9x) − 77 × 7.38905609893065^x × sin(9x) | 36e^(2x) × cos(9x) − 77e^(2x) × sin(9x) ≈ 36 × 7.38905609893065^x × cos(9x) − … |
| ∫ x³·e^(−x) dx | C − 0.367879441171442^x × x^3 − … | −(x^3 + 3x^2 + 6x + 6) / e^x + C |
| ∫ 1/(x⁴ + 1) dx | 0.707106781186548 × arctan(1.4142135623731x + 1) − … | (2 × arctan(√(2) × x + 1) + 2 × arctan(√(2) × x − 1) − ln(\|x² − √(2) × x + 1\|) + ln(\|x² + √(2) × x + 1\|)) / (√(2) × 4) + C |
| ∫ 1/(x³ + 1) dx | 0.769800358919501 × arctan(…) − … | ln(\|x + 1\|) / 3 − ln(\|x² − x + 1\|) / 6 − arctan((1 − 2x) / √(3)) / √(3) + C |
| 小数を打った式、「常に近似」、14 階の微分（厳密な形に 14 桁の数） | — | 前と同じ（小数だけ） |

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac prod）

| 試験 | 前（integration dbe3639） | 後（このブランチ） |
|---|---|---|
| tests/ui/test-variableexact210.js（新しい） | 3/6（VE01、VE02、VE05） | **6/6** |
| tests/ui：test-casfirst210、test-casrules210、test-casverify210、test-defint210、test-giac210、test-giaceverywhere210、test-mathdisplay210、test-ansprec201、test-stalemsg210 | — | 7/7、8/8、12/12、7/7、16/16、9/9、13/13、15/15、4/4 |
| refcheck 700 | 194.1 秒 | 207.3 秒（ほかの試験と同時に流した）。**700 問とも表示が前と同じ** |

- 開発用 800 問は、D-031 のほかの直しとまとめて spike/cas-eval で流し直す（handoff/poc/cas-eval）。
- 写真（作業記録の UI 改良の記録 33）：ui-review/ve-before-360-ja.png → ve-after-360-ja.png、ve-before-320-de-dark.png → ve-after-320-de-dark.png、
  ve-before-640-en.png → ve-after-640-en.png（diff(e^(2x)·sin(9x), x, 2) と ∫ x³·e^(−x) dx の後の履歴）。
- 20 万桁の回帰試験は流していない：エンジンの計算と桁に触れていない（エンジンにもう一度聞いて、厳密な形を横に並べるだけ。小数の答えは前と同じ）。

## 未実施

- 実機（SH-M26）：エンジンにもう一度聞く分の時間。全体試験（最後に 1 回）。10 言語のページ（文言は変えていない）。

## コミット

| コミット | 内容 |
|---|---|
| d0b3f70 | app.js の exactAgain と tests/ui/test-variableexact210.js |
| （この記録のコミット） | この記録、作業記録の UI 改良の記録 33、ui-review の写真 6 枚 |

担当解除：この作業の担当を外す（レビュー待ち）。
