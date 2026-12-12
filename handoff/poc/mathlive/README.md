# PoC-1 教科書入力 MathLive（spike/mathlive、Claude 開発チャット、2026-12-13）

- 担当：Claude「QCalc実装」（開発チャット）。ブランチ spike/mathlive（integration/2.0.1-codex b464aa5 から）。
- 目的：MathLive の math-field を「教科書入力」として使えるかを確かめる（next-gen-plan.md §7 と §8 の PoC-1、D-014）。
  - 仮想キーボードは使わず、QCalc のキーから動かす。
  - MathLive の LaTeX は、自前の変換（mltex.js）で libqalculate の式にする。意味が変わらないかを、エンジンの読み方と答えの往復で比べる。
- アプリには組み込んでいない（index.html は変えていない。試験がページに読み込む）。採否はオーナーが決める（D-013）。

## 版

| 項目 | 値 |
|---|---|
| MathLive | 0.111.4（npm、2026-10-31、MIT）。mathlive-0.111.4.tgz の SHA-256 57d3f88a…。依存なし（0.111.0 から Compute Engine を使わない） |
| 置いたもの | app/assets/mathlive/mathlive.min.js、mathlive-static.css、LICENSE.txt |
| フォント | 持たない。MathfieldElement.fontsDirectory = null にすると、アプリの katex.min.css が持つ KaTeX のフォントで描く。自分のフォントで描いた絵と 1 画素も違わなかった（Chromium） |
| 変換 | app/assets/mltex.js（QalcLatex.toExpr）。このブランチで書いた |

## 変換（mltex.js）

- MathLive が書く LaTeX と、QMath.toTeX（mathview.js、今の数式表示）の LaTeX を、エンジンの式にする。
- 形がまとめているところ（分数、累乗、根、絶対値）には、かならずかっこを付ける。見たとおりに計算するため。
- 対応するもの：
  - 分数、根、累乗、添字、関数（\sin x のようなかっこなしも含む）、log の底、sin²x、sin⁻¹x
  - ∫（上端と下端、d x）、Σ、Π、lim（右から・左から）、d/dx と dⁿ/dxⁿ
  - 行列（bmatrix、pmatrix、vmatrix は det）、|x|、⌊x⌋、⌈x⌉
  - °、%、!、mod、→（to）、≤ ≥ ≠、ギリシャ文字、π、∞、e、i
  - 小数のカンマ（1{,}5）、°C と °F
- 読めない LaTeX（空の □、閉じていないかっこ、知らない命令）は誤りとして返す。何も計算しない。
- かっこなしの関数の引数（\sin 2x を sin(2x) とする）は推測なので、"unsure" に記録する（ページで知らせる案）。

## 往復の試験（tests/mathlive/roundtrip.js）

- 手順：打った式 → QMath.toTeX の TeX → math-field に入れて、MathLive が持つ LaTeX を読み戻す → mltex.js → エンジン。
- 比べるもの：エンジンの読み方（parsed）と答えを、打った式のものと比べる。
- 式：tests/refcheck の 700 例と、境目の例 86（tests/mathlive/edges.json：−2^2、2^3^2、6/2(1+2)、50+10%、mod、°F、単位、積分、
  Σ、lim、行列など）。

| 結果 | 数 | 内容 |
|---|---:|---|
| 同じ読み方 | 699 | |
| 読み方は違うが、答えが同じ | 76 | exp(10) と e^(10)、log10(2) と log(2, 10)、cbrt(−27) と root(−27, 3) など。書き方の違い |
| **答えが変わった** | **3** | 3 つとも、QMath.toTeX の絵が、エンジンの読み方と違っていたため（下）。mltex.js の誤りではない |
| 変換できない | 3 | 同じく QMath.toTeX の絵が違っていたため（下） |
| 絵がない | 5 | QMath.toTeX が描かない式（mod(3.7, 1.2)、100 °F to °C、|x|+|y|）。教科書入力には渡されない |

### 見つけた今の数式表示（mathview.js）の誤り（2.1.0 より前から）

今のアプリの「数式の表示」も、エンジンとは違う式を描いている。

| 打った式 | エンジンの読み方と答え | QMath.toTeX の絵 |
|---|---|---|
| 1/2 π（空白あり） | (1/2)·π = 1.5708 | 1/(2π)（0.159…） |
| 4/3 π r^3 | (4/3)·π·r³ | 4/(3πr³) |
| 2e3 | 2000 | 2·e3（e3 という名前） |
| sum(1/k^2, k, 1, 100)（変数を 2 番目に書く形） | ページが sum(…, 1, 100, k) に読み替える | 下端 100 = k、上端 1 |
| integrate(t^2, t, 0, 3)（同じ） | ページが integrate(…, 0, 3, t) に読み替える | 下端 t、上端 0、d3 |

- 直し方の案（別の fix/ ブランチで）：
  - 割り算の後の空白のある掛け算と、2e3 を、エンジンと同じ規則で読む。
  - 変数を 2 番目に書く形は、ページと同じ読み替え（G6）をしてから描く。

## 入力の反応（tests/mathlive/latency.js）

- 測り方：QCalc のキーに当たる MathLive の命令を 36 回送り（数字、x²、分数、√、sin、!、⌫、π、∫ など）、次の絵が描かれるまでの時間を測った。
  - フレームを 2 回待つので、30 ms ほどは必ずかかる。毎回 mltex.js で式にする時間も測った。
- Chromium（PC）で、遅くした場合（CPU 4 倍と 8 倍）も測った。実機は測っていない（D-017）。

| CPU | キーから描くまで：中央値 / 最大 | mltex.js：中央値 / 最大 | 最初のフォーカス |
|---|---|---|---|
| ×1 | 33 ms / 49 ms | 0.4 ms / 2.2 ms | 20〜22 ms |
| ×4 | 32〜47 ms / 119〜151 ms | 1.6〜2.1 ms / 5.6〜9.1 ms | 67〜110 ms |
| ×8 | 67〜81 ms / 230〜254 ms | 3.5〜3.8 ms / 13.5〜24.2 ms | 157〜235 ms |

- 基準の「100 ms 以内」：中央値はどれも満たした。最大は、遅くした場合に超えた（∫ などのひな形を入れた最初のキー）。
- 読み込み（mathlive.min.js と mltex.js）：56〜135 ms（PC の試験サーバーから）。教科書入力を初めて開いた時だけ読み込む案。

## 容量

| ファイル | 大きさ | 圧縮（deflate -9） |
|---|---:|---:|
| mathlive.min.js | 847,547 バイト | 229,368 バイト |
| mathlive-static.css | 13,205 バイト | 2,941 バイト |
| mltex.js | 約 19 KB | 約 6 KB |
| フォント | 0（KaTeX のものを使う） | 0 |

APK は約 240 KB 増える。

## 10 言語と読み上げ

- MathLive の自分の言葉（メニューなど）は 15 言語。QCalc の 10 言語のうち、インドネシア語がない。教科書入力ではメニューと
  キーボードの切り替えを出さないので、目に見える文はほとんどない。
- 読み上げ：math-field は role="textbox"（"math input field"）と、変わったところを伝える aria-live（assertive）を持つ。
  MathLive の読み上げの文は英語だけ（SSML）。QCalc の 10 言語で読むには、変換した式から、アプリの今の読み上げの文を作って渡す
  必要がある。TalkBack では試していない（実機）。aria-live が騒がしくないかも、実機で確かめる。

## PoC の基準との比較（next-gen-plan.md §8）

| 基準 | 結果 |
|---|---|
| 10 言語と TalkBack で使える | 一部：MathLive の文にインドネシア語がない。読み上げは英語だけなので、アプリが自分の文を渡す必要がある。TalkBack は未実施 |
| 変換の往復が全体試験と境目の例で一致 | refcheck の 700 例と境目の 86 例で、mltex.js が意味を変えた例は 0。答えが変わった 3 例と変換できない 3 例は、すべて今の数式表示（QMath.toTeX）の誤り。全体試験の式では未実施 |
| 入力の反応 100 ms 以内 | 中央値は満たす。最大は、遅くした CPU で超える |
| 増える容量を報告 | APK で約 240 KB |
| 中止の基準：意味が変わる例が直せない | 今のところない（数式表示の誤りは直せる） |
| 中止の基準：デバイス保護 ON で遅い | 未実施（実機、D-017） |

## 未実施

- QCalc のキーからの操作の組み込み（キーごとの命令の対応表と、カーソル、□ の移動）。今回は MathLive の命令を直接送って測った。
- 全体試験の式での往復。
- 実機（SH-M26、デバイス保護 ON）、TalkBack、10 言語の画面。

## 残った問題

- 2 文字の名前（xy）を、教科書の書き方どおり x·y として送る。今の線形の入力では xy は 1 つの名前になりうる。
  決まりを決める必要がある。
- 単位は、\mathrm{km} などの立体の文字だけを単位として送る。斜体の m や s は文字のまま（エンジンが単位として読む）。
- 小数のカンマの設定では、ページの区切り（; と ,）に合わせる必要がある（今の変換は小数点 . で送る）。

## ファイル

| ファイル | 内容 |
|---|---|
| app/assets/mathlive/ | MathLive 0.111.4（mathlive.min.js、mathlive-static.css、LICENSE.txt） |
| app/assets/mltex.js | LaTeX をエンジンの式にする |
| tests/mathlive/roundtrip.js、edges.json | 往復の試験 |
| tests/mathlive/latency.js | 入力の反応 |
| handoff/poc/mathlive/roundtrip.json | 往復の試験の結果（785 例） |

担当解除：この作業の担当を外す（レビュー待ち）。
