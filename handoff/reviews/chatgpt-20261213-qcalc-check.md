# ChatGPT 徹底レビュー（2026-12-13）の受け取りと指示役の再現

受け取り：オーナーから 12-13 16:17（QCalc-Claude-All-in-One-20261213.txt）。20 ファイルを取り出し、
handoff/reviews/chatgpt-20261213-qcalc/ に置いた。SHA256SUMS の 19 ファイルはすべて一致（sha256sum -c）。

## 指示役が実エンジンで再現したもの（integration a461379、試験用サーバー tests/server、libqalculate と Giac を qemu で）

tests/refcheck/app-shown.js で式を打ち、＝を押した結果。

| ID | 式（設定） | 出た答え | 正しくは |
|---|---|---|---|
| H05 | integrate(ln(1+x)/x,0,1)+sin(y)（RAD） | π²/12（+sin(y) が消える） | π²/12 + sin(y) |
| H05 の仲間 | 同じ積分 +1、2×、+5 | 「積分できませんでした」 | π²/12 + 1 など |
| H06 | integrate(ln(sin(x)),0,pi/2)（DEG） | −π·ln 2/2（ラジアンの答え） | 度での値（ChatGPT：−7.2204575104…） |
| H07 | integrate(1/x,1,-1)（RAD） | 0（Giac、「Giac で計算」） | 発散する（答えなし） |
| H08 | 7 → integrate(x^4*(1-x)^5,0,1) → ans2 | ans2 = 0.000793…（1/1260） | 7 |
| H09 | laplace(1 2*t,t,s) | 12/s²（「1 2」が 12 になる） | 12 にしない |
| H09 | sum(x,1,n,x,22) | (n² + n)/2（余分な引数を捨てる） | 誤り（式を確認） |
| M01 | partfrac(.,x) の後に 2+3*4 など | 後の式にも答えが返らない | 14 |

角度の設定はエンジン自身の計算では守られている（DEG で integrate(sin(x),0,90) = 180/π、limit(sin(x)/x,x,0) = π/180）。守られないのは Giac に渡す道だけ。
∫₀^∞ sin(x)/x dx は角度によらず π/2（尺度を変えても同じ）なので、DEG でも正しい。

## ChatGPT の再現スクリプトを今の integration で流した結果

verification/components.cjs を a461379 に（--fixed なし）。模擬のエンジン応答で、14 件すべての「修正前」の動きを再現した
（H01 undo、H02 badrow、H03 16,801,092 バイトの書き出し、H04 setAns なし、M02 giacCancel 0 回、M03 [1 1] が verified、
M04 approx always・max_decimals 0、M05 検算点 3 つ）。

## 指示役の判断

- 14 件はどれも実際のコードの分岐として成り立っている。H05〜H09 と M01 は実エンジンでも出る。ChatGPT の指摘に誤りは見つけていない。
- H05〜H07 は 12-13 に指示役がレビューして統合した feature/cas-giac、feature/cas-verify、feature/cas-rules で入った。レビューで見逃した。
- 公開版 2.0.0 は Giac を使わないので、H05〜H09、M02〜M05 はない。H01〜H04 と M01 の一部（通信例外）は公開版にもある。
- 修正の進め方は handoff/agents/claude-dev.md の B-10、決定は D-032。

## 追記（12-13 16:4x）：結果のログ 5 つ

.gitignore の *.log のため、results/ の 5 つのログ（current、combined、n13、previous-patches-on-a461379、replay）が d6a1586 に入っていなかった
（ChatGPT の第 2 回の資料で指摘）。手元の 5 つは SHA256SUMS と一致していたので、この 5 つだけを git add -f で追跡に加えた。
ほかのログをまとめて加えることはしない。

# 第 2 回（追加 11 件、A01〜A11）の受け取りと指示役の再現

受け取り：オーナーから 12-13 16:35（QCalc-Claude-Additional-20261213.txt）。中の extra.cjs、A11.patch、main.txt、new.txt、fixed.txt を
handoff/reviews/chatgpt-20261213-qcalc-additional/ に取り出した（原文も同じ所に置いた。SHA256SUMS は指示役が作ったもの）。

## extra.cjs を今の integration（da6efc8）で流した結果

11 件すべてが ChatGPT の new.txt と同じ出力で再現した（模擬のエンジン応答。A03、A07、A08、A09 は道具の計算が JavaScript なので、模擬でも製品の計算そのもの）。

## 指示役が実エンジンで確かめたもの（試験用サーバー、libqalculate と Giac を qemu で、tests/refcheck/app-shown.js）

| ID | 式（設定） | 出た答え | 判断 |
|---|---|---|---|
| A10 | laplace(√pi*t,t,s) | i × √p / s²（π が p と i に分かれる。「Giac で計算」） | 誤答。実エンジンで出る |
| A10 の対照 | laplace(√(pi)*t,t,s) | √π / s² | 正しい |
| A11 の前提 | diff(x^2*sin(30),x)（RAD） | 2 × sin(30) × x ≈ −1.976…x（最初の答えが小数だけで、exactAgain が厳密な形を足した） | ChatGPT の前提（最初の答えが小数だけ）は実エンジンでも成り立つ |
| A11 の前提 | 同じ式（DEG） | x | 角度で厳密な形が変わる。履歴の編集で今の設定（DEG）を使うと「x ≈ −1.976…x」になる（模擬で再現。編集の操作は app-shown.js で流せないので未実施） |
| A04 | 7 → max(#1;2)（小数点がコンマ） | 「#1 のすぐ後に「,」があります」で送られない | 再現。max(#1; 2) は 7 |

## 指示役の判断

- 11 件はどれもコードの分岐として成り立っている。ChatGPT の指摘に誤りは見つけていない。
- A10 は実エンジンで誤答になる（π が p·i）。ChatGPT の優先（A01、A02、A03、A11）に A10 も加える。
- A01〜A09 は公開版 2.0.0 にもある。A10、A11 は開発版だけ。
- 25 件の対応状況は handoff/integration/review-tracker.md で管理する。進め方は handoff/agents/claude-dev.md の B-10（D-033 で A01〜A11 を加えた）。

# 第 3 回（13 件、R3-01〜R3-13）の受け取りと指示役の再現

受け取り：オーナーから 12-13 16:53（QCalc-Claude-Review3-20261213.txt）。中の check3.cjs、baseline.log、trial.log を
handoff/reviews/chatgpt-20261213-qcalc-review3/ に取り出した。3 つとも資料に書かれた SHA-256 と一致（67bdbaa8…、6a7403e4…、709d22e6…）。

## check3.cjs を今の integration（d140884）で流した結果

--trial なしで流した出力（reviewer-run-d140884.log）は、ChatGPT の baseline.log と 1 文字も同じ。13 件とグラフ 3,000 件の比較
（正の整数 0/1,000、ごく小さい重み 1,000/1,000、−3〜5 の整数 7/1,000 の不一致）がすべて再現した（模擬。計算メモ、表、グラフの
計算は JavaScript なので、模擬でも製品の処理そのもの。エンジンに送る式は記録だけで、答えは使っていない）。

## 指示役が実エンジンで確かめたもの（試験用サーバー、libqalculate を qemu で、tests/refcheck/app-shown.js）

| ID | 送られる式 | 実エンジンの答え | 判断 |
|---|---|---|---|
| R3-07 | (2 + 3 (m)) / (1 (cm))（換算の道具で 2 + 3、m → cm） | 300 + 200 m^−1（「単位の合わない足し算」の注意つき） | 誤答。正しくは 500 |
| R3-07 | 2 + 3 m to cm（履歴に残る式） | 300 cm + 2 | 誤答。正しくは 500 cm |
| R3-07 の対照 | ((2 + 3) (m)) / (1 (cm)) | 500 | 正しい |
| R3-07 の対照 | (1/3 (m)) / (1 (cm)) | 100/3 | 正しい（割り算は先に結びつく） |
| R3-04 | (5 (2)) * 4（計算メモの「距離 * 4」が m = 2 で置き換わった式） | 40 | 誤答。正しくは 20 m（(5 m) * 4 は 20 m） |

## 指示役の判断

- 13 件はどれも製品のコードの分岐として成り立っている。ChatGPT の指摘に誤りは見つけていない。
- R3-04 と R3-07 は実エンジンで誤答になる。R3-05、R3-06 はグラフの計算（JavaScript）の誤答で、模擬が製品の計算そのもの。
- R3-02、R3-09 は利用者のデータが失われる（R3-09 は読み込んだ表の行と列。元の CSV ファイルは変わらない）。
- 13 件はどれも公開版 2.0.0 にもある（両版で観測が同じ）。
- --trial の試案は原因の切り分けに使ったもので、製品にそのまま当てない（ChatGPT の注意のとおり）。

# 追記（12-13 17:0x）：不具合はどこにあるか（QCalc のコードか、ライブラリか）

38 件はどれも QCalc 自身のコード（app.js、cas.js、it.js、保存の Java、エンジンとのつなぎ bridge/qalc-engine.cc）の不具合で、
libqalculate と Giac は送られた式を正しく計算している（R3-07 は QCalc がかっこなしの式を送り、libqalculate は注意つきでそのとおりに計算した）。

ライブラリ側の動きとして 1 つ記録する：Giac（libgiacengine.so、geogebra/giac 0e1782df）は、区間の中に極がある発散する積分に 0 を返す
（主値。発散するとは言わない）。H07 の直しでは、Giac の答えが 0 でも極の判定を先にすること。

| Giac に直接送った式 | 結果 | Giac の付記 |
|---|---|---|
| integrate(1/x,x,1,-1) | 0 | // ∫ ~= -4.15888308336 |
| integrate(1/x,x,-1,1) | 0 | なし |
| integrate(1/(x-1/2),x,0,1) | 0 | なし |
| integrate(1/(x-1/2),x,1,0) | 0 | // ∫ ~= -4.15888308352 |

（正しくは、どれも通常の広義積分としては発散する。QCalc の検算は integrate(1/x,-1,1) では答えを止めたが、区間が逆の時に見逃した＝H07）

# 第 4 回（14 件 R4-01〜R4-14、改善案 I-01〜I-08）の受け取りと指示役の再現

受け取り：オーナーから 12-13 17:17（QCalc-Claude-Review4-20261213.txt と QCalc-UI-Review4-20261213.html）。check4.cjs、baseline.log、
trial.log、操作見本の HTML を handoff/reviews/chatgpt-20261213-qcalc-review4/ に置いた。4 つとも資料の SHA-256 と一致（添付の HTML は
本文の中のものと同じ）。

## check4.cjs を今の integration（9f5b4d6）で流した結果（Node 22.23.4）

14 件のうち 13 件と I-01 の観測は ChatGPT の baseline.log と 1 文字も同じ。R4-11 だけ、誤りの出る桁数の組が違った：

| | (−2)^3 が −8 にならない桁数 | ln(1) が 0 にならない桁数 |
|---|---|---|
| ChatGPT（Node 24.24.0） | 6、16、22、25、30 | 12、22、24、25、26、29、30 |
| 指示役（Node 22.23.4） | 5、6、16、18、21、22、24、25 | 5、6、12、18、26、29 |

どちらでも誤りは出る。出る桁数が JavaScript の実行環境で変わるのは、原因の Number(x.m) * Math.pow(10, x.e) が正しく丸められず、
Math.pow の精度が実装によって違うため（ChatGPT の原因の説明を裏づける）。Android の WebView でも別の組になり得るので、直しは
Math.pow に頼らない形にし、試験は 1〜30 桁のすべてで確かめる。

## 期待値の独立検算（R4-02、Python の整数と分数で厳密に）

| n、p、q | P(X ≤ k) ≥ q となる最小の k |
|---|---|
| 1、1、1e-13 | 1 |
| 100、0.5、1e-13 | 15 |
| 10001、0.5、0.5 | 5000 |
| 10000、0.5、0.999999999999 | 5352 |

ChatGPT の期待値と同じ。R4-14 の期待（四分位がどちらも 0 なら、正の値は 1 でも 1e-13 でも外れ値）は Tukey の定義どおり。

## 指示役の判断

- 14 件はどれも製品のコードの分岐として成り立っている（統計、確率分布、IT 道具の計算は JavaScript なので、模擬でも製品の計算そのもの）。
  ChatGPT の指摘に誤りは見つけていない。14 件とも公開版 2.0.0 にもある（ChatGPT の両版の比較）。
- R4-01 は、履歴に残した統計の 2 つの値が「2 / 8」という割り算になり、#n で使うと誤答になる（(2 / 8)+1 = 1.25）。
- 改善案 I-01〜I-08 の判断はオーナーが決める（review-tracker.md の改善案の表）。

## 第 5 回（12-13 21:40 受領、A03-a、A03-b、R5-01〜R5-12、J5-01〜J5-06）：指示役の再現

- 資料：handoff/reviews/chatgpt-20261213-qcalc-review5/。文書に埋め込まれた 7 つ（check5.cjs、baseline.log、trial.log、main.log、試作 HTML、
  check-ui.cjs、ui.log）は SHA-256 がすべて一致。添付の試作 HTML は埋め込みと同じ。
- **模擬（Node v22.23.4 の VM、製品の JavaScript）**：check5.cjs を integration c87ad56（ChatGPT と同じコミット）、main d98bd38、
  c87ad56 の試案（--trial）で流した。出力は 3 つとも ChatGPT の記録とバイト単位で同じ（reviewer-run-*.log、SHA-256 も同じ）。
  13 判定（A03-a、A03-b、R5-01〜R5-11）は統合版で不一致、試案で一致。R5-12 は観測（式 100 / 3 × 1、結果 33.3、#n×3 → (33.3)*3）。
  試作 HTML の check-ui.cjs も「100100 splits OK」で同じ。
- **実画面（Chromium と試験用サーバー）**：tests/ui/test-review5-top210.js（A03-a、A03-b、R5-01、R5-02）。結果は下に追記する。
- 実機（SH-M26）・実エンジンでの確認はまだ。これらの道具の答えは JavaScript で計算し、libqalculate は使わない（R5-12 の #n の展開の後は
  エンジン）。
- 判定（指示役）：14 件とも QCalc のコードの問題で、ライブラリの問題はない。A03-a・A03-b・R5-09 は 2.1.0 の開発版で入った（A03 の変換、
  main にはない形）。ほかは main からある。
