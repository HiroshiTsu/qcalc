# i や小数のある不定積分を Giac にも聞く（fix/anti-giac、D-031、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/anti-giac（integration/2.0.1-codex dbe3639 から）。B-9（PoC-12）の評価で見つけ、
オーナーの決定 D-031（12-13 15:31）で直した。integration、release、main には入れていない。

## 問題（B-9 の I07）

∫√(1 − x²) dx をエンジンは「0.5 × √(1 − x²) × x − 0.5i × ln(ix + √(1 − x²)) + C」と答える（arcsin を複素数の対数で書き、係数も小数。
「常に厳密」でも同じ）。値は |x| < 1 で正しいが、教科書の (x·√(1 − x²) + arcsin x)/2 + C とは見えない。

## 変えたこと（app.js）

- casAntiOdd(r, expr)：式が integrate(f) または integrate(f, x) だけ、設定が「自動」、f に i も小数も打っていない、エンジンの不定積分に i か
  小数がある。
- その時、＝（casK が fallback の時）と、ほかの場所（withGiac：計算メモ、その場の編集）で casTry の "anti" を使う：Giac の不定積分に i も
  小数もなく、B-7 の検算（casCheck：simplify(diff(F) − f) = 0 か、5 点での値）が verified の時だけ、Giac の答えを「Giac で計算」で出す。
  それ以外はエンジンの答えのまま。
- 文言の追加はない。

| 式 | 前 | 後 |
|---|---|---|
| ∫√(1 − x²) dx | 0.5 × √(1 − x²) × x − 0.5i × ln(ix + √(1 − x²)) + C | (√(1 − x²) × x + arcsin(x)) / 2 + C（Giac で計算、検算済み） |
| ∫ x²·sin x dx、∫ 1/cos x dx（エンジンの厳密な答え） | — | 前と同じ（Giac に聞かない） |
| ∫ 0.5·√(1 − x²) dx（小数を打った）、∫ (√(1 − x²) + i) dx（i を打った） | — | 前と同じ（Giac に聞かない） |
| Giac の答えが検算で合わない時（試験でわざと asin(x)/2 にした） | — | エンジンの答えのまま |

- fix/variable-exact と一緒になると、I02、I08、I13（小数の不定積分）は、先にエンジンの厳密な形になるので、こちらは働かない。このブランチ
  だけでは、その 3 つも Giac の答え（検算済み）になる。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac prod）

| 試験 | 前（integration dbe3639） | 後（このブランチ） |
|---|---|---|
| tests/ui/test-antigiac210.js（新しい） | 3/6（AG01、AG04、AG05） | **6/6** |
| tests/ui：test-casfirst210、test-casrules210、test-casverify210、test-defint210、test-giac210、test-giaceverywhere210、test-mathdisplay210、test-ansprec201、test-stalemsg210 | — | 7/7、8/8、12/12、7/7、16/16、9/9、13/13、15/15、4/4 |
| refcheck 700 | 194.1 秒 | 207.0 秒（ほかの試験と同時に流した）。**700 問とも表示が前と同じ** |

- 開発用 800 問は、D-031 のほかの直しとまとめて spike/cas-eval で流し直す。
- 写真（作業記録の UI 改良の記録 34）：ui-review/ag-before-360-ja.png → ag-after-360-ja.png、ag-before-320-de-dark.png → ag-after-320-de-dark.png、
  ag-before-640-en.png → ag-after-640-en.png（∫√(1 − x²) dx の後の履歴）。
- 20 万桁の回帰試験は流していない：エンジンの計算と桁に触れていない。

## 未実施

- 実機（SH-M26）。全体試験（最後に 1 回）。

## コミット

| コミット | 内容 |
|---|---|
| bf8afed | app.js の casAntiOdd と casTry の "anti"、tests/ui/test-antigiac210.js |
| （この記録のコミット） | この記録、作業記録の UI 改良の記録 34、ui-review の写真 6 枚 |

担当解除：この作業の担当を外す（レビュー待ち）。
