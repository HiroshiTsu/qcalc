# 設定「常に近似」の値の比べ間違い（fix/approx-setting、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/approx-setting（integration/2.0.1-codex dbe3639 から）。B-9（PoC-12）の評価の時に
見つけ、オーナーの決定（12-13 15:31）で直した。integration、release、main には入れていない。

## 問題

- 設定「厳密計算と近似」の「常に近似（小数）」の値は 'approx'（ほかは 'auto'、'exact'）。app.js の Giac の答えを書き出すところ（casTry）は、
  これを 'always'（どの設定にもない値）と比べていた。そのため「常に近似」でも、Giac の答えだけは厳密な形がついた
  （∫₀^∞ 1/(x⁴ + 1) dx = 「π / (2 × √(2)) ≈ 1.11…」。エンジン自身の答えはこの設定で小数だけ）。
- 検算などでエンジンに渡す approx: 'always'（7 か所：casSame、casNum、casClose、casBoolNum、固有値の検算、casDefinite の数値、D-018 の数値）も、
  エンジン（qalc-engine.cc）は 'exact'、'approx'、'dual' しか知らないので「自動」として扱っていた。結果は同じだが（厳密な形と小数の両方を
  作ってから小数を取る）、意図と違う。

## 変えたこと（app.js）

- casTry の 2 か所：`opts.approx !== 'always'` → `opts.approx !== 'approx'`（設定の値で比べる）。
- エンジンへの 7 か所：`approx: 'always'` → `approx: 'approx'`（エンジンの近似の計算）。
- 試験 test-casfirst210 の CF05 の設定も 'always' → 'approx'（その名前の設定はなかった。期待値は同じ）。

| 設定と式 | 前 | 後 |
|---|---|---|
| 「常に近似」：∫₀^∞ 1/(x⁴ + 1) dx（Giac） | π / (2 × √(2)) ≈ 1.11072073453959 | 1.11072073453959 |
| 「常に近似」：ilaplace(1/(s + 1))（Giac） | 1 / e^t | 0.367879441171442^t（エンジン自身の diff(e^(−t)) と同じ書き方） |
| 「自動」「常に厳密」 | — | 前と同じ |

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac prod）

| 試験 | 前（integration dbe3639） | 後（このブランチ） |
|---|---|---|
| tests/ui/test-approxsetting210.js（新しい） | 4/5（AS01「常に近似」の Giac の答え） | **5/5** |
| tests/ui：test-casfirst210、test-casrules210、test-casverify210、test-defint210、test-giac210、test-giaceverywhere210、test-mathdisplay210、test-ansprec201、test-stalemsg210 | — | 7/7、8/8、12/12、7/7、16/16、9/9、13/13、15/15、4/4 |
| refcheck 700 | 194.1 秒 | 198.0 秒。**700 問とも表示が前と同じ** |

- 検算（B-7）の結果は変わらない：test-casverify210 12/12、AS04（∫ 1/(1 + eˣ) dx、固有値、∫₀^∞ sin x / x dx、533/6720 が verified。∫₀¹ 1/(x − ½) dx は
  今までどおり出さない）。
- 20 万桁の回帰試験は流していない：エンジンの計算と桁、ページの数の扱いに触れていない（エンジンに頼む計算の方式の名前を直しただけ）。
- 開発用 800 問は、ほかの直しとまとめて spike/cas-eval で流し直す（handoff/poc/cas-eval）。

## 未実施

- 実機（SH-M26）。全体試験（最後に 1 回）。

## コミット

| コミット | 内容 |
|---|---|
| 296c545 | app.js：'always' → 'approx' |
| 056057b | tests/ui/test-approxsetting210.js と test-casfirst210 の CF05 |
| d35f65c、0e681b5 | この記録（とコミットの番号） |

担当解除：この作業の担当を外す（レビュー待ち）。
