# PoC-2 数式の表示：KaTeX、MathJax 4、MathLive の静的表示（spike/math-display、Claude 開発チャット、2026-12-13）

- 担当：Claude「QCalc実装」（開発チャット）。ブランチ spike/math-display（integration/2.0.1-codex b464aa5 から）。
- 目的：今の KaTeX の表示に、MathJax 4 を必要な時だけ読み込む案と、MathLive の静的表示を比べる（next-gen-plan.md §7・§8 の PoC-2、D-014）。
  比べるもの：読み上げ（TalkBack）、長い式の改行、表示の時間、容量。
- 採用の基準（§8）：読み上げと長い式の改行がよくなる。普段の表示の速さが落ちない。中止の基準：容量や起動時間の増え方が大きすぎる。
- アプリには組み込んでいない（index.html と app.js は変えていない。試験がページに読み込む）。採否はオーナーが決める（D-013）。

## 結論（案）

| 項目 | 結果 |
|---|---|
| 長い式の改行 | **よくなる**。ページの幅 360 px で、KaTeX は 703 式のうち 52 式（7.4%）が横にはみ出す。MathJax 4 は 1 式（90 桁の数。数字の途中では折らない）だけ |
| 普段の表示の速さ | **落ちない**（KaTeX のまま）。MathJax は、描いた式が箱からはみ出した時だけ読み込んで、その式を描き直す案 |
| MathJax の速さ | 必要な部品だけ（startup.js、core、input/tex、output/chtml）なら KaTeX と同じくらい：703 式を 920 ms（KaTeX 738〜917 ms）。読み込みは 142 ms（CPU 8 倍遅くして 639 ms） |
| 読み上げ | **このままでは使えない**。MathJax の読み上げ（Speech Rule Engine）はずっとよい（「1 2」→「one half」、「2」→「the square root of 2」）が、(1) アプリのページ（file:///android_asset/index.html）では読み上げの worker が読み込めず、描くのが終わらない、(2) QCalc の 10 言語のうち日本語、繁体字中国語、インドネシア語、ポルトガル語（ブラジル）の規則がなく英語で読む、(3) 読み上げ付きの全部入り（tex-chtml.js）は 30 倍遅い |
| 容量 | 必要な部品だけで、アプリの中で約 3.0 MB、圧縮して約 2.0 MB（192 ファイル）。読み上げも入れると 9.8 MB、圧縮して 3.2 MB |
| 起動時間 | 変わらない（起動の時には読み込まない） |
| MathLive の静的表示 | 表示には**使わない**。はみ出しは 31 式（長い 6 式のうち 5 式）で、読み上げに式の形の情報（MathML や名前）がない |

- 案：長い式の改行のために、MathJax 4 の必要な部品だけを入れ、はみ出した式だけを描き直す（feature/math-display で作り直す）。
- 読み上げは別に決める（下の「読み上げの選び方」）。

## 版と環境

| 項目 | 値 |
|---|---|
| MathJax | 4.1.3（npm の mathjax、Apache-2.0）。mathjax-4.1.3.tgz の SHA-256 b7109f516f3d… |
| フォント | @mathjax/mathjax-newcm-font 4.1.3（npm、Apache-2.0）。SHA-256 87d7b869c6a2…。元の New Computer Modern は GUST Font License（CTAN。GPL v3 とフォントの例外の版もある）。どちらも QCalc（GPL v3 以降）と一緒に配れる。make-licenses.py には feature/ で足す |
| 置いたもの | app/assets/mathjax/：LICENSE、startup.js、core.js、input/tex.js、input/tex/extensions/、output/chtml.js、newcm/（chtml.js、chtml/dynamic、chtml/woff2）。パッケージのまま（変えていない）。tests/math-display/place-mathjax.sh で置ける |
| 置いて試したが入れていないもの | tex-chtml.js（全部入り）、a11y/、sre/（読み上げ）、ui/、MathML の入力。`place-mathjax.sh … --speech` で置ける |
| MathLive | 0.111.4（spike/mathlive の app/assets/mathlive をそのまま写して比べた。このブランチには入れていない） |
| 環境 | PC の Chromium（Playwright のヘッドレス、CPU 2 個）。試験用サーバー（tests/server/dev_server.py、x86 のエンジン）。CPU を遅くした測り方は Chromium の CPU スロットリング（4 倍、8 倍）。**実機（SH-M26）は測っていない**（D-017） |

## 手順

| 試験 | 中身 |
|---|---|
| tests/math-display/compare.js | tests/refcheck の 700 例と長い式 6 つを、QMath.toTeX（mathview.js）の TeX にして、幅 360 px の箱に一度に描く。描けた式 703。読み込みの時間、全部を描く時間、箱からはみ出した式、描けなかった式を数える |
| tests/math-display/single.js | 1 つの式だけを描く時間（プレビューや履歴の新しい行と同じ）。描き始めから絵が出るまで（requestAnimationFrame 2 回、約 33 ms が最小）。20 回描いて、初めの 5 回を除いた 15 回の中央値。CPU 1 倍・4 倍・8 倍 |
| tests/math-display/speech.js | 12 の式を KaTeX と MathJax（読み上げ付き）で描き、Chromium の accessibility tree（Android の WebView が TalkBack に渡すもの）から、読み上げで読まれる言葉を取り出す |
| tests/math-display/filepage.js | アプリと同じく file:// のページで MathJax を読み込む（全部入り、部品だけ、部品と MathML）。描けるか、改行されるか、読み上げに何が渡るか |

流し方：

```
tests/math-display/place-mathjax.sh <mathjax の package> <フォントの package> [--speech]
python3 tests/server/dev_server.py 8805 &          # このブランチの app/assets
node tests/math-display/compare.js http://127.0.0.1:8805/ cases.json out.json   # cases.json：refcheck.py shown --list
node tests/math-display/single.js http://127.0.0.1:8805/ out.json
node tests/math-display/speech.js http://127.0.0.1:8805/ en out.json             # en、de、ko、ja …
node tests/math-display/filepage.js app/assets
```

- compare.js と single.js の MathLive は、app/assets/mathlive（spike/mathlive）がある時だけ流せる。読み上げ付きの MathJax（mathjax-speech）と speech.js には `--speech` で置いた部品がいる。

## 測定値

### 全部の式を一度に描く（compare.js、703 式、幅 360 px）

| 描き方 | 読み込み | 703 式を描く | はみ出した式 | 描けなかった式 | 読み上げに渡るもの |
|---|---:|---:|---:|---:|---|
| KaTeX（今） | 0 | 738〜917 ms（4 回） | 52（長い 6 式のうち 3） | 0 | MathML（½ が「1 2」） |
| MathJax、部品だけ、改行あり | 100 ms | 920 ms | **1**（長い 6 式のうち 1：90 桁の数） | 0 | 描いた文字（「1 2 + √ 2 …」） |
| MathJax、部品だけ、改行なし | 109 ms | 912 ms | 62 | 0 | 同じ |
| MathJax、全部入り、読み上げあり | 141 ms | 30,073 ms | 1 | 0 | 少し後に、worker が作った読み上げ |
| MathJax、全部入り、読み上げの設定を切る | 149〜158 ms | 25,345〜32,242 ms（2 回） | 1 | 0 | なし |
| MathLive の静的表示 | 58〜103 ms | 635〜652 ms | 31（長い 6 式のうち 5） | 0 | 式の形の情報なし |

- 全部入り（tex-chtml.js）は、読み上げの設定を切っても遅い（1 式あたり約 45 ms）。速さを決めるのは改行ではなく（改行なしでも同じ）、全部入りに含まれる読み上げの部品の下ごしらえ（意味の付け足し）と、そのための大きさの測り直し。部品だけ（a11y なし）なら KaTeX と同じくらい。
- KaTeX がはみ出す 52 式の多くは、かっこの多い乱数の式（例：((28−(((16/14)/(29/16))×(31+(16/5))))×(77×(√(98.28))^0.5))）。KaTeX は \left( … \right) の中では改行できない。ほかは (x − 1)(x − 2)…(x − 12)、長い ∫、90 桁の掛け算。
- 絵：handoff/poc/math-display/long-formulas.png（KaTeX は横にスクロール、MathJax は箱の中で改行）。
- 結果のファイル：results/（compare の 2 回分、single、speech の 4 言語）。

### 1 つの式を描く（single.js、ミリ秒、15 回の中央値。描き始めから絵が出るまで。約 33 ms が最小）

| CPU | 描き方 | 読み込み（初めて） | 小さい式（½） | 中くらい（∫…= π² − 4） | 長い式（分数 30 項） |
|---|---|---:|---:|---:|---:|
| ×1 | KaTeX | 0 | 33.2 | 33.1 | 32.5 |
| ×1 | MathJax 部品だけ | 142 | 33.2 | 33.2 | 32.8 |
| ×1 | MathJax 全部入り・読み上げ | 428 | 33.2 | 66.4 | 214.8 |
| ×1 | MathLive | 111 | 33.1 | 33.2 | 32.6（はみ出す） |
| ×4 | KaTeX | 0 | 32.8 | 32.5 | 112.9 |
| ×4 | MathJax 部品だけ | 368 | 32.8 | 33.1 | 80.3 |
| ×4 | MathJax 全部入り・読み上げ | 1,021 | 50.9 | 123.2 | 374.6 |
| ×4 | MathLive | 139 | 32.7 | 32.6 | 62.8（はみ出す） |
| ×8 | KaTeX | 0 | 32.5 | 32.8 | 109.7 |
| ×8 | MathJax 部品だけ | 639 | 33.4 | 49.4 | 146.4 |
| ×8 | MathJax 全部入り・読み上げ | 1,385 | 82.8 | 164.5 | 575.9 |
| ×8 | MathLive | 286 | 32.8 | 48.1 | 128.2（はみ出す） |

- MathJax の部品だけなら、描き直す 1 式は KaTeX と同じくらいで描ける。初めの 1 回だけ、読み込みに 0.1〜0.6 秒かかる（はみ出した式を見つけた時。その間は KaTeX の絵を出したまま）。

### 読み上げ（speech.js、Chromium の accessibility tree）

| 式 | KaTeX（今、MathML） | MathJax（英語） | MathJax（ドイツ語） | MathJax（韓国語） |
|---|---|---|---|---|
| ½ | 1 2 | one half | ein halb | 2 분의 1 |
| x² | 𝑥 2 | x squared | x Quadrat | x 제곱 |
| √2 | 2 | the square root of 2 | Quadratwurzel aus 2 | 루트 2 |
| ∛8 | 8 3 | the cube root of 8 | Kubikwurzel aus 8 | 세제곱근 8 |
| sin⁻¹(x) | sin ⁡ − 1 ( 𝑥 ) | the inverse sine of x | der inverse Sinus von x | 역함수 싸인 의 x |
| ∫₀¹ x² dx | ∫ 0 1 𝑥 2 𝑑 𝑥 | the integral from 0 to 1 of x squared d x | das Integral von 0 bis 1 über x Quadrat d x | 인테그럴 0 에서 1 까지 x 제곱 |
| Σ k² (k = 1〜n) | ∑ 𝑘 = 1 𝑛 𝑘 2 | the sum from k equals 1 to n of k squared | Summe von k ist gleich 1 bis n über k Quadrat | 시그마 k 는 1 에서 n 까지 k 제곱 |
| 2 × 10⁻³ | 2 × 10 − 3 | 2 times 10 to the negative 3 power | 2 mal 10 hoch minus 3 | 2 곱하기 10 의 마이너스 3 제곱 |
| 2×2 の行列 | ( 1 2 3 4 ) | the 2 by 2 matrix Row 1: 1 2 Row 2: 3 4 | die 2 mal 2 Matrize Zeile 1: 1 2 Zeile 2: 3 4 | 2 행 2 열의 행렬 1행: 1 2 2행: 3 4 |

- 12 式の全部は speech.js の出力。どの式も、MathJax の方が意味の分かる読み方になる。今の KaTeX は、½ と「1 2」、√2 と「2」、x² と「x 2」を区別できない。
- 読み上げの言語（sre/mathmaps）：af、ca、da、de、en、es、euro、fr、hi、it、ko、nb、nemeth（点字）、nn、sv。QCalc の 10 言語のうち en、de、es、fr、it、ko はある。**ja、zh-TW、id、pt-BR はなく、英語で読む**（ja で確かめた）。
- TalkBack が Chromium の MathML をどう読むかは、実機で確かめていない（D-017）。

### アプリと同じ file:// のページ（filepage.js）

| 読み込み方 | 結果 |
|---|---|
| 全部入り（tex-chtml.js） | **描き終わらない**（15 秒待っても）。sre/speech-worker.js を worker で読めない（net::ERR_UNKNOWN_URL_SCHEME。file:// のページは worker をファイルから始められない） |
| 部品だけ（startup.js が input/tex と output/chtml を読む） | 描ける。幅 200 px の箱で改行され、はみ出さない。読み上げには描いた文字（「1 2 + √ 2 + 𝑥 3 4 …」） |
| 部品と a11y/assistive-mml | 描ける。読み上げには MathML（KaTeX と同じ「1 2 + 2 + 𝑥 3 4 …」） |

- アプリのページは file:///android_asset/index.html（MainActivity の START_PAGE）。Android の WebView も、file:// のページから worker を始めることはできない（Chromium と同じ決まり）と考えられるが、実機では確かめていない。

## 容量

| 中身 | ファイル | 大きさ | 圧縮（deflate -9） |
|---|---:|---:|---:|
| MathJax の部品だけ（案） | 192 | 3,013,423 バイト | 2,044,529 バイト |
| うちフォント（newcm：woff2 105 個、範囲ごとのデータ 40 個） | 146 | 2,283,831 | — |
| MathJax 全部（読み上げ、15 言語を含む） | — | 9,775,564 | 3,181,542 |
| うち読み上げ（sre/） | — | 4,683,997 | 623,997 |
| MathLive（参考、spike/mathlive） | 3 | 861,851 | 232,649 |

- フォントの範囲のデータと woff2 は、使う文字の分だけ読み込まれる（初めて使う時）。アプリの容量には全部が入る。
- Giac（D-019、+6.3 MB）と合わせると、次の版はダウンロードで約 +8.3 MB。

## 採用の基準との比較

| 基準 | 結果 | 判定 |
|---|---|---|
| 長い式の改行がよくなる | はみ出し 52 → 1（703 式、360 px） | 満たす |
| 読み上げがよくなる | MathJax の読み上げはよいが、file:// のページで動かない。4 言語は英語になる | このままでは満たさない |
| 普段の表示の速さが落ちない | KaTeX のまま。MathJax ははみ出した式だけ | 満たす（案のとおり作れば） |
| 容量 | +2.0 MB（圧縮） | オーナーの判断 |
| 起動時間 | 変わらない（遅れて読み込む） | 満たす |

## 読み上げの選び方（オーナーと指示役に決めてもらうこと）

1. MathJax の読み上げを使う：worker を file:// でなく始める必要がある。案は (a) ページを https://appassets.androidplatform.net（WebViewAssetLoader）から読む（ページの保存場所 localStorage が変わるので、保存した履歴と設定を移す作業がいる。大きい変更）、(b) worker を Blob から作り、読み上げの規則の JSON も Java から渡す（MathJax の中の読み込み方を変える。実機での試しがいる）。どちらでも ja、zh-TW、id、pt-BR は英語になる。全部入りは遅い（長い式 0.2〜0.6 秒）。
2. QCalc で読み上げの文を作る：mathview.js が持つ式の形（分数、累乗、根、∫、Σ、lim、行列）から、10 言語の言葉で aria-label を作る（ライブラリを足さない。KaTeX の MathML の代わり）。今の「× 10 の n 乗」（app.js の sr-only）と同じやり方を広げる。
3. 今のまま（KaTeX の MathML）。

開発チャットの案は 2（10 言語そろう、容量が増えない、file:// で動く）。

## 残った問題

- 実機（SH-M26、デバイス保護 ON）での速さ、TalkBack の読み方は測っていない（D-017。2.1.0 の版で確かめる）。
- MathJax の改行の位置は、かっこの多い式では読みにくいことがある（long-formulas.png の A：「((28」だけの行ができる）。
- MathJax の字（New Computer Modern）は KaTeX の字と少し違う。描き直した式だけ字の形が変わる。
- 教科書入力の絵（mathview.js の \htmlClass、\htmlData。カーソルと箱）は KaTeX だけのもの。MathJax で描くのは、答えと履歴の行だけにする。
- ダーク表示、文字の大きさ（端末の設定 200%）、10 言語の小数のコンマ（commaMath）との組み合わせは、feature/ で作る時に確かめる。
- 全体試験（D-011）、APK・AAB は流していない。

## 担当の解除

- PoC-2 の作業はここで区切る（2026-12-13）。feature/ に進むかと読み上げの選び方は、指示役とオーナーの判断を待つ。
