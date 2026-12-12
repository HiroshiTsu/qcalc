# 上限が ∞ の定積分で、不定積分を答えとして出していた（Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/definite-integral（integration/2.0.1-codex b464aa5 から）。
spike/cas-giac（PoC-3）の問題集で見つけた。integration、release、main には入れていない。

## 問題（2.1.0 より前から）

- integrate(sin(x)/x, 0, ∞) の答えが「Si(x) + C」になる（正しくは π/2）。
- integrate(1/(1+x^4), 0, ∞) の答えが、1/(1 + x⁴) の不定積分の式になる（正しくは π/(2√2)）。
- integrate(sin(x)/x, x, 0, ∞)（変数を 2 番目に書く形。ページがエンジンの順に読み替える）も同じ。
- 原因：libqalculate は、上限が ∞ の定積分を計算できないとき、不定積分を答える（PC の qalc コマンドでも同じ）。ページは、
  積分が残った答え（∫(…)）は「積分できませんでした」にしていたが、「+ C」の付いた不定積分はそのまま答えとして出していた。

## 直し方（app/assets/app.js の undoneMessage）

- 定積分（integrate の引数が 3 つ以上）の答えに、「+ C」があるか、積分の変数が残っていたら、答えにしないで「計算できませんでした
  （積分できませんでした）」を出す。前からある文なので、10 言語の訳はそのまま使える。
- 上端・下端に積分の変数が入っている式（integrate(x, 0, x) など）は、別の問いなので対象にしない。
- エンジンは変えていない。Giac を入れたら（feature/cas-giac）、ここで Giac に頼む案。

## 試験

| 試験 | 前（b464aa5 のページ、PC 用のエンジン engine-x86-ap） | 後 |
|---|---|---|
| tests/ui/test-defint210.js（新しい。DI01〜DI06 と、ページのエラーがないこと） | 4 合格、3 不合格（DI01「Si(x) + C」、DI02 不定積分の式、DI03「Si(x) + C」） | 7 合格 |
| test-latex200、test-latex122、test-steps122、test-entry200、test-prec200、test-news200、test-sharemark122、test-rpn200（integrate を使う UI 試験） | — | 全部合格（4、10、13、5、7、14、12、8） |
| test-news122 | — | 0 件（1.22 のカードは 2.0 のカードに置き換わったので、試験自身が飛ばす） |

- DI04〜DI06 は、今までどおり答える例：∫₀¹ x² = 1/3、∫₀^∞ e^(−x²) = √π/2、∫₀ˣ y dy = x²/2、∫ sin x = −cos(x) + C。
- tests/phase4/precision.sh は流していない：エンジンも数値の表示も変えていない（答えを出すかどうかだけ）。

## 未実施

- 全体試験（D-011：最後に 1 回）。SH-M26。
- 定積分を数値で求めなおすこと（libqalculate はこの 2 つを数値でも計算しなかった：∫₀¹⁰ sin x / x も ∫ のまま）。

## 残課題

- eigenvalues([[2,1],[1,2]]) が、知らない名前を単位として読み、単位の式を答える（PoC-3 の M03）。知らない関数名の扱いは
  別に決める（今回は直していない）。

## コミット

| コミット | 内容 |
|---|---|
| （1 つ目） | app.js：定積分の答えが不定積分なら、答えにしない |
| （2 つ目） | tests/ui/test-defint210.js |
| （この記録） | handoff/integration/definite-integral.md |

担当解除：この作業の担当を外す（レビュー待ち）。
