# \t と書いた変数の積分・和・極限が誤答になっていた（Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/var-backslash（integration/2.0.1-codex 47c72a1 から）。
feature/mathlive（B-4）の往復試験（tests/mathlive/roundtrip.js）で見つけた。自分で見つけた不具合なので直した。integration、release、main には入れていない。

## 問題（2.1.0 より前から。Giac が入ってからは、誤答が Giac の答えとして出る）

- x キーの長押しで選べる文字（t、k、a、b、c、θ）は、エンジンが単位や定数と読まないよう、\t のように「\」を付けて入る（varText）。
- engineForm（1.16.0 の G6）は、「変数が 2 番目」の書き方（integrate(f, t, 0, 3)、sum(f, k, 1, 10)）を、エンジンの順（f, 下端, 上端, 変数）に
  並べ替える。この時、2 番目が 1 文字（t）の時だけ変数と見ていて、\t は見ていなかった。\t はそのまま下端として読まれていた。
- 画面での答え（integration 47c72a1 のページ、Giac あり）：
  - integrate(\t^2, \t, 0, 3) = −t³（Giac で計算）。正しくは 9
  - sum(\k, \k, 1, 10) = 2k − k²（Giac で計算）。正しくは 55
  - sum(\i^2, \i, 1, 4) = −2 + i。正しくは 30
  - integrate(\t^2, \t) = +∞。正しくは t³/3 + C
  - limit(sin(\t)/\t, \t, 0) は計算されないまま（「limit() is incomplete」）。正しくは 1
- エンジンの順で、変数がエンジンにとって単位・定数の文字の時も、答えが変わっていた：integrate(t^2, 0, 3, t) = 3 t²（t をトンと読んだ、
  注意つき）、diff(t^3, t) はエラー（「must be an unknown variable」）。

## 直し方（app/assets/app.js の engineForm）

- 2 番目の引数が \t（「\」と 1 文字）の時も変数と見る（今までどおり、式の中に使われている時）。e と i は、\e、\i と書いた時だけ変数と見る
  （e と i だけなら、今までどおりネイピア数と虚数単位）。
- 変数がエンジンの順の場所にある時（integrate・sum・product の 4 番目、limit の 3 番目、diff の 2 番目）、その文字が x、y、z でなく、\ 付きか
  式の中で使われていれば、変数と式の中の同じ文字を \t にする（並べ替えはしないので、「…の順に読み替えました」は出さない）。
- 並べ替えた時の「…の順に読み替えました」は今までどおり出す。エンジンは変えていない。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac x86_64）

| 試験 | 前（integration 47c72a1 のページ） | 後 |
|---|---|---|
| tests/ui/test-varorder210.js（新しい。VO01〜VO09 と、ページのエラーがないこと） | 2 合格、8 不合格（上の誤答。VO08 の今までどおりの 7 式は合格） | 10 合格 |
| tests/refcheck（アプリの画面で 700 例） | 695 正しい、1 誤り（F23）、4 値なし（limit） | 同じ。700 例の全部で、履歴の表示と下の文が前と同じ |
| tests/ui：test-giac210、test-defint210、test-unknownfn210、test-steps122、test-natdef122、test-input200、test-latex122、test-entry200 | — | 全部合格（16、7、7、13、14、10、10、5） |

- tests/phase4/precision.sh は流していない：数値の計算と表示は変えていない（式の文字の読み方だけ）。
- 91 問（PoC-3）は流していない：エンジンと Giac に直接頼む試験で、アプリの engineForm を通らない。

## 未実施

- 全体試験（D-011：最後に 1 回）。SH-M26。

## 残課題

- integrate(a*x, a, 2, x) のように、下端の文字が式の中にもある時は、今までどおり「変数が 2 番目」と読む（1.16.0 からの決まり）。
- 計算の入力画面（∫、Σ、d/dx などの入力欄）は、変数の欄の文字を前から \t にして書く。その画面からの式は試験していない（VO09 は x キーの文字）。

## コミット

| コミット | 内容 |
|---|---|
| 8ad0f4d | app.js engineForm：\t と書いた変数、エンジンの順の変数を、未知数として読む |
| fb0044b | tests/ui/test-varorder210.js |
| （この記録） | handoff/integration/var-backslash.md |

担当解除：この作業の担当を外す（レビュー待ち）。
