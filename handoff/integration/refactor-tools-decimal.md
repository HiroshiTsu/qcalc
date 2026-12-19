# refactor/tools-decimal：道具の表示の値も 10 進に（D-060【３】の続き、12-20）

- 理由：D-060 の決定文の③「道具の計算を 10 進に移す」のうち、式（refactor-expr-exact.md）の後に残った表示の値（JavaScript の数で計算：expr-values.py の pageDigits 82 行）。
- 状態：12-20 05:23 に一度止め（D-061 と文の ID を先に）、07:1x に続けた（連絡板の順番 4）。**済み**（このブランチ）。integration へは連絡板の順番（S2 の後）で入れる。
- 元：integration/2.2.0 1958cbd。

## このブランチにあるもの

| 中身 | 試験 |
|---|---|
| core/src/numbers.ts の decQuotText(a, b, n)：a ÷ b を n 桁で 0 の方へ切り、余りがあれば最後に 1 を足した文字（丸めると正確な丸めになる。QC.num.decDivText の、割る数が整数でない形） | core/test/numbers.test.ts の 2 つの試験（例 17 と、BigInt と比べる 2,000 件の性質の試験）28/28。mutate-core 824 件で残り 0（同じ値になる変異 5 つを理由つきで EQUIVALENT に足した） |

## 続けたこと（12-20 07:1x〜）

| コミット | 中身 |
|---|---|
| 0cc7aee | 移すだけ：boxDec を 0445 から 0440 へ（readBox・boxAmount・boxExpr の隣）。0440 の道具も 10 進で読むため。cross は 2467 のまま |
| （この記録のコミット） | 動きの変更：道具の値を 10 進で計算して表示する（下の表）。EX6 の承認、tests/refactor/tools-decimal.cjs |

- ページの fmtDigitsDec(key, x, auto, kind, small)：x は 10 進の文字、正確な 10 進 { m, e }、または商 { n, d }。商は core の decQuotText で、少なくとも 25 桁の有効数字と余りの印の 1 桁まで出し、画面の決まりで丸める（丸めは正確な丸めになる）。small（割合）は fmtDigits と同じく、0 でないのに 0 に丸まる時は有効数字 3 桁（decSmall：JavaScript の数の statNum と同じ書き方、10^−6 より小さいと「× 10^−」）。「丸める前の値」に記す値は、割り切れない商なら有効数字 20 桁（JavaScript の数では 15 桁）、割り切れれば終わりの 0 を除いた商。
- 10 進にした値：割合（A は B の何 %、増減率、差）、単価、株の損益（損益、損益率、税、税引後、売って受け取る額、損益ゼロの売値）、平均取得単価（平均、取得額の合計、買う額、買ったあとの平均）、維持率（維持率、評価損益、追証の株価と現在値からの %、耐えられる損失、建玉金額）、建てる株数（損失、許す損失、建てる額と資金の何倍・何 %、リスクリワード、利確での利益）、利回り（配当利回り、PER、PBR、ROE、全体の伸び）、金利・貸株料（費用、1 日あたり、1 株あたり）、外国株（評価額、外貨での額、損益とその内訳）、時給（給料：fmtMoney は商を取るようにした。使う所はここだけ）。
- JavaScript の数のまま残したもの（累乗を使うもの、決めたとおり）：ローン、積立（とその表）、CAGR（年平均の伸び率）、利回りの積立の表。値でない文（「A が安い」の比べ方、単価の差の文、勤務時間の時間）も今のまま。
- 比べ方（ラインとの比較、どちらが安いか）は前のまま（R5-01 で 10 進にしてあるものはそのまま）。

### EX6（money-tools.cjs の承認、125 件）

| 道具 | 件数 | 変わった値（例） | 理由 |
|---|---|---|---|
| margin、yield、fxstock、unitprice、pnl、possize、percent、avgcost、carry、time | 125 | 12345678901234567 を打った場合：10,288,065,751,028,810 % → 10,288,065,751,028,805.833 %、単価 2,469,135,780,246,914.0 → 2,469,135,780,246,913.4。1234567890123 の場合：税引後 +98,376,542,244,766.27 → .26、利息 284,119,733,617,347.90 → .94。1.5 の場合：PBR 0.000937 → 0.000938 | JavaScript の数（約 15〜16 桁）で計算した値の末尾が違っていた。新しい値は 10 進の正確な値を画面の決まりで丸めたもの。Python の Decimal で手計算して確かめた（例：(1234567890123 − 1000) × 100 の損益と 20.315 % の税 → 手取り 98,376,542,244,766.26。1.5 / 1600 = 0.0009375 ちょうどで、半分は切り上げ → 0.000938） |

### 試験（12-20、PC）

| 試験 | 結果 |
|---|---|
| money-tools.cjs | cases 10,613、differ 0（EX6 を承認した後）、threw 0、ok |
| expr-values.py（お金の道具の行 13,545、PC のエンジン） | pageDigits 82 → **17**（残りは積立だけ、決めたとおり JavaScript）、disagree 0、unanswered 0 |
| tests/refactor/tools-decimal.cjs（新） | 4/4：小さい % の書き方が前と同じ（9 件 × 3 形式）、割り切れない商は 20 桁で記す、ちょうど半分の切り上げ、0 で割るのは誤り |
| ratchet、parts、types、function-map | numbers 1015、shared 636（decSmall は groupedNum を通して NF を読まない）、cross 2467、lets 133、types 221 |
| UI（お金の道具の試験 11 本：avgtarget、intfields、keptapprox、margin、moneytables、pnlfee、tablemonths、toolnumlines、unitcount、unitdiff、unithist） | 67/67 |

- 画面（前と後）：ui-review/toolsdecimal-before-412-en.png（A = 12345678901234567、B = 120 の割合「10,288,065,751,028,810 %」）、ui-review/toolsdecimal-after-412-en.png（「10,288,065,751,028,805.833 %」）。タップ数は変わらない。ふつうの桁の入力では、画面は前と同じ（money-tools.cjs の 10,613 件のうち変わったのは 125 件で、すべて 13 桁・17 桁・1.5 の入力）。
- GitHub の check で見つかったこと（integration に入る前）：decSmall の正規表現 `\d*\.?\d*` が、数字の長い並びで 2 乗の時間になっていた（tests/perf/regex-scan.cjs：16,000 桁で 515 ms、4,000 桁の 16.4 倍）。小数点を `(?:\.(\d*))?` の組に入れて直した（scan：square 0、slow 0）。roundDigits と同じ書き方。
- 流していない試験：800 問・20 万桁・サニタイザー・全体試験（最後に 1 回）。エンジンには触れていない。
