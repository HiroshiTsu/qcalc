# 教科書入力（MathLive）：feature/mathlive（B-4、PoC-1、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ feature/mathlive（feature/math-display 726deb3 から。途中で fix/var-backslash をマージした）。
指示役の依頼（12-13 05:17、B-4：feature/mathlive と feature/math-display）。PoC-1 の結果：handoff/poc/mathlive/README.md（spike/mathlive）。
integration、release、main には入れていない。

## 変えたこと

| 場所 | 中身 |
|---|---|
| app/assets/mathlive/ | MathLive 0.111.4 の mathlive.min.js と LICENSE.txt（npm のパッケージのまま。SHA-256 9967efce…、3caebd18…）。mathlive-static.css は使わないので入れない。フォントは持たない（KaTeX のフォントで描く） |
| app/assets/mltex.js | MathLive の LaTeX をエンジンの式にする（spike で作ったもの）。直したこと：かっこのない引数は 1 つの字だけ（\frac14 は 1/4、\int_0^3 は 0 から 3、\frac14^2 は (1/4)²）。\mathit{t} を未知数 \t に、\mathnormal{s} を s に。∫ Σ Π lim d/dx の変数（x y z n 以外の 1 文字）は、式の中の同じ文字も未知数 \k にする（k がボルツマン定数、t がトン、i が虚数単位と読まれないように） |
| mathview.js | QMath.toTeX の opts.unk：\t と書いた未知数を \mathit{t} と描く（教科書入力に入れる時だけ。t と描くと、読み戻した時にトンになった） |
| app.js | 設定「教科書入力」（初めは切ってある。自然表示の次の行）。入れた時だけ mathlive.min.js と mltex.js を読む。QCalc のキーとツールバーのキーを MathLive の命令にする（分数は ÷ の長押し、◀ ▶ ⌫ AC は math-field の中、＝ の後の続きと ans は今までどおり）。下の入力欄に mltex.js の式を出す（* は ×、sqrt( は √(、1 つの数や文字だけのかっこは外す。√ の後のかっこは残す）。履歴の答えや ans を入れた時は math-field にも描く。空の箱がある時の ＝ は「空の箱を先に埋めてください」。教科書の形で描けない式（100 °F to °C など）は入力欄にだけ残り、＝ で計算する。読み上げは入力欄（aria-describedby で式の言葉）、math-field は読み上げから隠す。教科書入力の間は自然表示を出さない。試験用の window.qalcTextbookSet |
| style.css | math-field、MathLive のキーボードとメニューのボタンを出さない、下の入力欄を小さく灰色に |
| tech.js | 「使っている技術」に「教科書入力」（MathLive 0.111.4）の行：入れていれば使用中、切ってあれば「設定で切ってあります」、読めなかった時は使えない（理由） |
| 10 言語 | 文 7 個を 8 言語に（英語と日本語は app.js と tech.js） |
| make-licenses.py、licenses.js | MathLive（MIT、Copyright (c) 2017 - present Arno Gourdol）と、その全文 |
| tests | tests/ui/test-mathlive210.js（新しい）、tests/mathlive/roundtrip.js（アプリを通す形に）、edges.json に 15 例 |

## 試験で見つけて直したこと

- MathLive は 1 字の引数をかっこなしで書く（\int_0^3、\frac14）。mltex.js は 0 が ^3 を自分の累乗と読み、「上端だけの積分」の誤りになった。
- \t（x キーの長押しで選ぶ文字）は、描くと t になり、読み戻すとトンになった（2\t + 1 → 2 t + 1）。
- MathLive は \mathit{t} の直後に打った字を \mathnormal{s} と書く。mltex.js が知らない命令で止まった。
- √(2) のかっこを外すと √2^2 になり、エンジンは √(2²) と読む。√ の後のかっこは外さない。
- 教科書入力の上に、エンジンの読み方の行（入力欄と違う時に出る小さい行）も出ていた（同じ式が 3 つの形で並ぶ）。math-field が式を描いて
  いる間は出さない（描けない式の時は今までどおり出す）。
- 往復の試験で、打った式のほう（教科書入力ではない、今のアプリ）の誤答が見つかった：integrate(\t^2, \t, 0, 3) = −t³ など。
  fix/var-backslash で直した（handoff/integration/var-backslash.md）。このブランチにマージした。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac x86_64）

| 試験 | 結果 |
|---|---|
| tests/ui/test-mathlive210.js（新しい。ML01〜ML16 と、ページのエラー・MathLive のファイルの不足がないこと） | 17 項目すべて通る（最後の直しの後にもう一度流した） |
| tests/mathlive/roundtrip.js（refcheck の 700 例と edges.json の 101 例。アプリの入力欄の文字 → math-field → 読み戻した入力欄の文字。読み方が違う時は、アプリが出す答えで比べる） | 801 例：同じ読み方 711、読み方は違うが答えが同じ 85、教科書の形で描けない 5、**答えが変わった 0**、読めない 0。下の文が違うのは 7 例で、どれも打った式の「…の順に読み替えました」（教科書入力はエンジンの順で書くので出ない） |
| PoC-1 の時の往復（spike/mathlive） | 785 例で 699 / 76 / 3（答えが変わった、今の数式表示の誤り）/ 3（変換できない）/ 5。数式表示の誤りは fix/mathview-reading で直り、今は 0 |
| tests/mathlive/latency.js（MathLive の命令 36 回。PC の Chromium、CPU 1・4・8 倍遅く） | キーから描くまで：中央値 33 ms・33 ms・60 ms、最大 49 ms・103 ms・178 ms。mltex.js：中央値 0.5・1.7・3.3 ms。読み込み 94〜108 ms |
| 関係する UI 試験（tests/ui、マージした後に 1 回） | varorder210 10、input200 10、entry200 5、natdef122 14、latex200 4、latex122 10、mathdisplay210 13、giac210 16、tech210 10、lang122 30、i18nsplit200 4、steps122 13、prec200 7、rpn200 8、sharemark122 12、defint210 7、unknownfn210 7、ansprec201 15、state201 6、boot200 7、news200 14：すべて通る |
| APK（build-apk.sh、作業環境の試験用の鍵） | 23,721,220 バイト（feature/math-display の 23,479,345 から +241,875）。assets/mathlive/mathlive.min.js 847,547、LICENSE.txt 1,099、assets/mltex.js 22,131。apksigner で署名を確認。権限は INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA の 4 つで、新しいものなし |
| 画面（前：integration のページで自然表示、後：教科書入力。同じキーで 1/4 + √(x² + 1)） | ui-review/ml-before-*.png、ml-after-*.png（360 日本語、320 ドイツ語ダーク、640 英語）、ml-after-settings-360-ja.png。320 の幅で、自然表示は「… + 1」と右の端だけが見え、教科書入力は式の全部が見える |

## 未実施

- 実機（SH-M26、デバイス保護 ON）：キーの反応、TalkBack、MathLive の読み込みの時間（D-017：2.1.0 の版で）。
- 全体試験（D-011：最後に 1 回）。
- tests/phase4/precision.sh：エンジンも数値の計算も変えていない（入力の形だけ）。教科書入力でも、数字は文字のままエンジンに渡す
  （JavaScript の数にしない）。

## 残課題

- 教科書の形で描けない式（mod(3.7, 1.2)、100 °F to °C、|x|+|y|）は、math-field が空のまま入力欄に残る（往復の試験の no-tex 5 例）。
- 物理キーボードの / は MathLive の分数になり、続けて打つと分母の中に入る（→ で出る。MathLive の動き）。
- 1 文字の単位（t、m、s）と変数を見分けるのは、今までの入力欄と同じ決まり（\ のない t はトン）。x キーの文字は \t になる。
- sum(i^2, i, 1, 4) のように、i を変数に書いた式は、今の数式表示（mathview）でも engineForm でも変数と見ない（2.1.0 より前から）。
- MathLive の文（メニューなど）は使っていない。キーボードとメニューのボタンは隠している。

## コミット

| コミット | 内容 |
|---|---|
| ee239f7 | MathLive 0.111.4、mltex.js、tests/mathlive（spike/mathlive 53de34b のまま） |
| d4f2139 | mltex.js：MathLive の書き方を TeX どおりに読む（かっこのない引数、\mathit の未知数、∫ Σ Π lim d/dx の変数） |
| 853d34c | mathview.js：toTeX の opts.unk |
| 96284ab | 教科書入力（app.js、style.css、tech.js、10 言語） |
| 5c8a6a0 | ライセンス |
| 034c75f | 試験 |
| 63f4928 | fix/var-backslash のマージ（integration 47c72a1 の記録のコミットも入る） |
| fc41f15 | エンジンの読み方の行を出さない、日本語の文の空白 |
| （この後） | この記録、UI 改良の記録 26 と写真（ui-review/ml-*） |

担当解除：この作業の担当を外す（レビュー待ち）。
