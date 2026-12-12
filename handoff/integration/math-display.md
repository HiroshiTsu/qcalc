# 数式の表示：10 言語の読み上げと、はみ出した式の MathJax 4（feature/math-display、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ feature/math-display（integration/2.0.1-codex 6eeeee8 から。fix/mathview-reading と feature/tech-status をマージしてから作り、
最後に integration 40e01c0（feature/cas-giac のマージ後）をマージした）。
指示役の依頼（12-13 05:17、B-4）とオーナーの答え（読み上げは「QCalc で 10 言語の読み上げ文を作る」、PoC-2 の「読み上げの選び方」の 2）。
PoC-2 の結果：handoff/poc/math-display/README.md（spike/math-display）。integration、release、main には入れていない。

## 変えたこと

| 場所 | 中身 |
|---|---|
| app/assets/mathjax/ | MathJax 4.1.3 の必要な部品だけ（spike と同じ、変えていない）：LICENSE、startup.js、core.js、input/tex.js と input/tex/extensions/、output/chtml.js、フォント newcm/（chtml.js、chtml/dynamic、chtml/woff2）。192 ファイル、3,013,423 バイト（deflate で約 2.0 MB）。npm の mathjax 4.1.3（SHA-256 b7109f516f3d…）と @mathjax/mathjax-newcm-font 4.1.3（SHA-256 87d7b869c6a2…）。読み上げの部品（a11y/、sre/）と全部入り（tex-chtml.js）は入れない（file:// のページで動かない、PoC-2） |
| mathview.js | QMath.speak(text, W)：描く時と同じ読み方（tokenize、parse）の式を、ページの言葉 W で読み上げの文にする。描いた TeX を .katex の data-tex に残す（MathML を作らなくなったため、試験が読む）。微分方程式の 2 階・3 階を y″・y‴ と描く（y′ と描いていた、2.1.0 より前から） |
| app.js | mathWords（読み上げの言葉、tr・trf で 10 言語）、mathInto（答えの行：KaTeX の絵は aria-hidden、言葉は .sr-only。MathML は作らない）、mjLoad・mjRedraw（はみ出した式を MathJax で描き直す）、fitLines の変更、window.qalcMathWords（試験用）、techApi.mathJax |
| style.css | 描き直す前に見えない所で描く箱（.mj-measure）、MathJax の行、.sr-only を行の左上に |
| tech.js | 「使っている技術」に「長い数式の表示」（MathJax 4.1.3）の行 |
| make-licenses.py、licenses.js | MathJax（Apache 2.0）と、そのフォント（Apache 2.0。もとの New Computer Modern は GUST Font License か GNU GPL v3（フォントの例外つき）） |
| 10 言語 | 読み上げの言葉 75 個と、技術の行の文 4 個を 8 言語に（日本語と英語は app.js と tech.js） |
| tests | tests/ui/test-mathdisplay210.js（新しい）、tests/mathview/reading.cjs に MV21〜MV23、tests/refcheck/app-shown.js（data-tex を読む） |

## 読み上げ（オーナーの選択 12-13）

- 答えの数式は、KaTeX の MathML を読み上げに渡していて、½ が「1 2」、√2 が「2」、x² が「x 2」と読まれた（PoC-2 の speech.js）。
- 今は QCalc の言葉で読む。例（英語、日本語）：

| 式 | 英語 | 日本語 |
|---|---|---|
| = 1/2 | equals 1 over 2 | イコール 2 分の 1 |
| = √(2) | equals the square root of 2 | イコール ルート 2 |
| integrate(x^2, 0, 1) | the integral from 0 to 1 of x squared d x | インテグラル 0 から 1 まで x の 2 乗 ディー x |
| sum(1/k^2, 1, ∞, k) | the sum of 1 over k squared for k from 1 to infinity | k が 1 から 無限大 までの k の 2 乗 分の 1 の和 |
| limit(1/x, 0, x, 1) | the limit of 1 over x as x approaches 0 from the right | x を右から 0 に近づけた時の x 分の 1 の極限 |
| [1 2; 3 4] | the 2 by 2 matrix; row 1: 1, 2; row 2: 3, 4 | 2 行 2 列の行列。1 行目 1、2。2 行目 3、4 |
| sqrt(x^2 + 1) | the square root of open bracket x squared plus 1 close bracket | ルート かっこ x の 2 乗 たす 1 かっことじ |
| cos(x)^3 | open bracket cosine of x close bracket cubed | かっこ コサイン x かっことじ の 3 乗 |

- 描いたかっこは「かっこ … かっことじ」。描いていなくても、どこまでかが分からない所（根の中の和、分数の分子・分母の関数、関数の引数の和、べきの底の関数）は、かっこと読む。
- 数は今の小数点で読む（ドイツ語の 1,5）。桁の区切りの空白は入れない（読み上げが別の数として読むため）。
- 10 言語：「= 1/2」は en「equals 1 over 2」、ja「イコール 2 分の 1」、de「gleich 1 durch 2」、es「igual a 1 entre 2」、fr「égale 1 sur 2」、it「uguale 1 fratto 2」、pt-BR「igual a 1 sobre 2」、id「sama dengan 1 per 2」、ko「이퀄 2 분의 1」、zh-TW「等於 2 分之 1」（MD04）。
- 入力欄の上の数式（#mathview）は前から aria-hidden（入力欄の文字を読む）。「全体を見る」の数式も前から aria-hidden。変えていない。

## はみ出した式の MathJax（PoC-2 の案）

- 答えの数式は今までどおり KaTeX で描く（速さは変わらない）。文字を小さくし（80% まで）、外側の演算子で折っても行の幅に入らない時だけ、MathJax を読み込んで、その式を行に分けて描き直す。
- 長い行の設定が「右端で折り返す」（初めの設定）の時だけ。「◯ 文字で折り返す」「折り返さない」はわざと横にスクロールするので描き直さない。
- 描き直すまでは KaTeX の絵のまま。MathJax は見えない所で行の幅に描いてから入れ替える。MathJax の行が線の幅より 3 px を超えて広い時は、狭い箱でもう 2 回まで描く（根の記号の幅を入れずに折るため。√(x⁷ + … + 8) が 294 px で 16 px はみ出した）。
- 画面の向きが変わって幅が変わった時は、その幅で描き直す（MD09）。小数点がコンマの時は引数の区切りを ; にする（KaTeX の commaMath と同じ）。
- 試験で見つけて直したこと：KaTeX の根や累乗の絵は、描いた所より 2 px 右まで支え（.vlist-s）がある。√2 で終わる式を「2 px はみ出す」と見ていて、今までも文字を 0.945 倍などに小さくしていた（2.1.0 より前から）。数式の行は 3 px まで許すようにした（MathJax で描き直すのも 3 px を超えた時だけ）。
- 読み込めなかった時は KaTeX の絵のまま（横にスクロール。前と同じ）。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac は PC 用のビルドを DEV_GIAC で）

| 試験 | 結果 |
|---|---|
| tests/ui/test-mathdisplay210.js（新しい。MD01〜MD12 と、ページのエラーがないこと） | 13 項目すべて通る（integration 40e01c0 をマージした後に流した） |
| tests/mathview/reading.cjs（MV21〜MV23 を足した） | 前 21 通る／2 落ちる（y″・y‴）、後 23 通る |
| 関係する UI 試験（Giac のある試験用サーバーで、マージした後） | giac210 16、tech210 10、latex200 4、latex122 10、steps122 13、natdef122 14、input200 10、entry200 5、prec200 7、lang122 30、i18nsplit200 4、news200 14、rpn200 8、sharemark122 12、defint210 7、unknownfn210 7、ansprec201 15、state201 6、boot200 7：すべて通る |
| tests/refcheck（アプリの画面で 700 例、411 px） | 画面に出る答え（文字と、描いた式の TeX）は、700 例すべて feature/cas-giac の時と同じ（読み上げの言葉は除いて比べた）。判定は 696 正しい、1 誤り（F23、libqalculate）、3 値なし（F07、H18、H19）。F08 が正しいに数えられたのは、app-shown.js が記録したエンジンの返事が、Giac の答えを計算した方（Si(10)）だったため（画面は同じ） |
| APK（build-apk.sh、デバッグの鍵） | 23,479,345 バイト（feature/cas-giac の 21,401,074 から +2,078,271）。assets/mathjax/ の 192 ファイル（3,013,423 バイト、圧縮 2,009,977）。apksigner で署名を確認。権限は INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA の 4 つで、新しいものなし |

## 未実施

- 実機（SH-M26、デバイス保護 ON）：TalkBack が .sr-only の言葉をどう読むか、MathJax の読み込みと描き直しの時間（D-017：2.1.0 の版で）。
- 全体試験（D-011：最後に 1 回）。
- tests/phase4/precision.sh：エンジンも数値も変えていない（描き方と読み上げの言葉だけ）。

## 残課題

- MathJax の字（New Computer Modern）は、アプリの字で描く KaTeX の答えと形が違う（細い）。描き直した式だけ字が変わる（PoC-2 の残った問題と同じ）。
- 長い根の中は、MathJax でも幅を少し（2 px まで）越えることがある（横にスクロール）。
- 読み上げの言葉は、累乗を「x to the power of 7」と読む（「x to the seventh」のような序数にはしていない）。韓国語の助詞（는、가）は、前の字に合わせて変えていない。
- New Computer Modern の GUST Font License の全文は licenses.js に入れていない（MathJax のフォントのパッケージは Apache 2.0 と書いている。GPL v3 の全文は前からある）。指示役に確かめてほしい。

## コミット

| コミット | 内容 |
|---|---|
| 466ce4a、c15e39a | fix/mathview-reading と feature/tech-status のマージ（作り始める前） |
| 6ea95c6 | app/assets/mathjax（MathJax 4.1.3 の部品だけ、変えていない） |
| 8bbfc03 | 微分方程式の y″・y‴ の描き方（MV21〜MV23） |
| 10f2278 | 10 言語の読み上げの言葉 |
| cba87f5、756d441 | はみ出した数式の MathJax での描き直しと、その直し |
| 978b935 | 使っている技術の「長い数式の表示」の行 |
| d5570eb | ライセンス |
| 567dc82 | 試験 test-mathdisplay210.js |
| b15b58d | integration 40e01c0（Giac）のマージ（8 言語のファイルの両方の文を残した。licenses.js は作り直したものと同じ） |
| a008bed | 描いた TeX を data-tex に、app-shown.js |
| 9b29b83、（この後） | この記録、UI 改良の記録 25 と写真（ui-review/md-*） |

担当解除：この作業の担当を外す（レビュー待ち）。
