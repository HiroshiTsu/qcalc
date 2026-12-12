# 数式の表示が、エンジンと違う読み方で描いていた（Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/mathview-reading（integration/2.0.1-codex b464aa5 から）。
spike/mathlive（PoC-1）の往復の試験で見つけた。integration、release、main には入れていない。

## 問題（2.1.0 より前から）

数式の表示（mathview.js の QMath.toTeX。入力欄の上の表示と、履歴の式）が、エンジンの計算とは違う式を描いていた。答えは
エンジンの読み方で出るので、見た式と答えが合わなかった。

| 打った式 | エンジン（とページ）の読み方 | 前の表示 |
|---|---|---|
| 1/2 π | (1/2)·π = 1.5708 | 1/(2π) |
| 6/2 (1+2) | (6/2)·(1+2) = 9 | 6/(2(1+2)) |
| 4/3 π r^3 | (4/3)·π·r³ | 4/(3πr³) |
| 2e3、1.5e−2 | 2 × 10³、1.5 × 10⁻² | 2·e3（e3 という名前）、1.5e − 2 |
| sum(1/k^2, k, 1, 100) | ページが sum(…, 1, 100, k) に読み替える（G6） | 下端 100 = k、上端 1 |
| integrate(t^2, t, 0, 3)、integrate(t^2, t) | ページが integrate(…, 0, 3, t) などに読み替える | 下端 t、上端 0、d3 |
| limit(sin(x)/x, x, 0)、product(k, k, 1, 5) | 同じく読み替える | 0 → x、下端 5 = k |

エンジンの規則（libqalculate 5.13.2 で確かめた）：

- 「/」の両側に空白がないとき、割る数の後の空白は掛け算を区切る。1/2 π、1/2 x、x/2 y は (1/2)·π などになる。
- 空白がないとき、または「/」の両側に空白があるときは、今までどおり。1/2π、1 / 2 π、1/ 2x は 1/(2π) などになる。
- 2e3、1.5e2、2e−3 は 10 の累乗の数。2e は 2·e。

## 直し方（app/assets/mathview.js だけ）

- 構文の読み取り：「/」と「÷」の両側に空白がないときは、割る数の中で、空白の後の掛け算を取らない（expr の tight）。
- 字句：2e3 などの小文字の e と + の指数も、数として読む（今までは E だけ）。描くときは 2 × 10³。
- 描画：integrate、sum、product、limit の 2 番目の引数が、式で使われている 1 文字の名前（e、i を除く）のときは、ページの
  読み替え（app.js の G6）と同じ順で描く。
- 字句の位置（入力欄の数式の上での編集に使う）は変えていない。

## 試験

| 試験 | 前（b464aa5 の mathview.js） | 後 |
|---|---|---|
| tests/mathview/reading.cjs（新しい。MV01〜MV20） | 7 合格、13 不合格（MV01〜06、MV10、MV11、MV13〜17） | 20 合格 |
| tests/ui：test-natdef122、test-entry200、test-calcarea200、test-inch200、test-input200、test-latex200、test-latex122、test-steps122、test-comma200、test-conv200（数式の表示を使うもの） | — | 全部合格（14、5、7、5、10、4、10、13、4、12） |
| tests/refcheck（アプリの画面で 700 例を打って＝、app-shown.js と refcheck.py shown） | 695 正しい、1 誤り（F23、libqalculate）、4 値なし（F07、F08、H18、H19、limit）。194 秒 | 同じ（695、1、4）。700 例の全部で、エンジンの答え、履歴の表示（文字と KaTeX の TeX）が前と同じ。197 秒 |

- MV07〜09、MV12、MV18〜20 は、今までどおりの例（変えていないことの確かめ）。
- refcheck の前と後は、同じ試験用サーバー（x86 のエンジン、engine-x86-ap）で、前は spike/math-display の画面（b464aa5 の app.js と mathview.js）、後はこのブランチの画面。
- tests/refcheck/app-shown.js を直した（別のコミット）：12-12 に書き直した試験用サーバー（tests/server）では、ページが /engine に送らず、答えも server-sent events で来るので、送った式とエンジンの答えを取れず、1 例ごとに 45 秒待っていた（700 例で約 9 時間）。ページの中で QalcDev.send と QalcBridge.receiveText を包んで読むようにした。3 例で 137 秒 → 1.7 秒。
- tests/phase4/precision.sh は流していない：エンジンも数値も変えていない（描く式だけ）。

## 未実施

- 全体試験（D-011：最後に 1 回）。SH-M26。

## コミット

| コミット | 内容 |
|---|---|
| （1 つ目） | mathview.js |
| （2 つ目） | tests/mathview/reading.cjs |
| （3 つ目） | tests/refcheck/app-shown.js（今の試験用サーバーで答えを読む） |
| （この記録） | handoff/integration/mathview-reading.md |

担当解除：この作業の担当を外す（レビュー待ち）。
