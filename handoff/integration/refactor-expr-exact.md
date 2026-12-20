# refactor/expr-exact：式の数を exprNum・exprIn から、打った 10 進と正確な計算へ（D-060【３】、12-20）

- オーナーの決定：D-060【３】「legacy の exprNum・exprIn（181 か所）を 0 に：2.2.0 でする。前後の答えを比べる網（golden net）で、移すだけのコミットと動きを変えるコミットを分け、答えが変わる所は理由と根拠を記録する。」（12-20 02:5x）
- 元：integration/2.2.0 52110d2。

## 何が問題だったか

道具の行には、表示する値（value）と式（expr）がある。式は「式を入力欄へ」でエンジンに渡り、履歴にも残る。その式の数を、exprNum（JavaScript の数の有効 12 桁）と exprIn（JavaScript の数のいちばん短い 10 進）で書いていた。そのため、13 桁より長い数を打つと式の数が切れ、式の答えが行の値と違った。

- 例：株数に 1234567890123 と打つと、式は `(1200 − 1000) × 1234567890120`。
- 例：正規分布の平均に 0.1234567890123456789 と打つと、式は 0.12345678901234568。

## やり方（3 つに分けた）

| 種類 | どう書くか | 場所 |
|---|---|---|
| 打った数 | 打った 10 進のまま（readAmount の dec。ページの boxExpr、統計は statPlain）。桁は全部 | お金の 13 の道具の箱、輪郭の点（位置・直径）、密度、収縮率、分布の母数・範囲・分位、予測の x |
| 打った数から正確に計算した値 | BigInt の 10 進 { m, e } で計算し、いちばん短い 10 進で書く（decExpr）。足し算・掛け算・お金の単位への切り捨て（floorMoneyDec）・整数への切り捨て（floorDivDec） | 手数料、損益、税、買う株数、建てる株数、損切りまでの幅、利確までの幅、金利の額、建玉の損益 |
| 浮動小数点で求めた値 | 前と同じ有効 12 桁（approxExpr：exprNum と同じ式を、用途の分かる名前で）。値の行は「≈」 | 回帰の係数（統計の決まり R4-07・N2-01）、相関係数 r、決定係数 R²、なめらかな輪郭の体積・表面積・容量・重さ |

- 直線の輪郭（円錐台を重ねたもの）は、外側の体積だけでなく、内側の容量、収縮後、材料、重さ、表面積、高さも、点の式で書くようにした。前から外側の体積は、エンジンが正確に計算していた。
- core に JavaScript の数を使う関数を戻さないため、approxExpr はページ（0440）に置いた。ラチェットでは exprNum のかわりに数える。
- QalcCore.legacy.exprNum と exprIn は、ページから呼ばれなくなった（app.js の exprNum( と exprIn( は 0）。core の 2 つの関数とファイル legacy.ts を消すかは、オーナーの判断を待つ（[unused-request.md](../refactor/unused-request.md) の 3 回目のお願い）。ファイルを消すことは、決まりでオーナーの判断になっている。

## コミット

| コミット | 種類 | 中身 |
|---|---|---|
| 52c5e64 | 網 | tests/refactor/expr-values.py（行の式をエンジンで計算し、行の値と比べる）、tests/ui/test-exprrows220.js（輪郭と統計の行を書き出す）、試験用サーバーだけにあるフック（window.QalcDev.rows、3 行） |
| 9e68d09 | 移すだけ | approxExpr（exprNum と同じ式）を作り、統計と輪郭の exprNum をそれに替えた。行は 23 件 357 行すべて同じ。ラチェットの数も同じ（1181） |
| 15674e5 | 動きの変更 | お金の道具（0440、0445）。打った数は boxExpr、計算した値は 10 進で計算して decExpr。money-tools.cjs の 273 件を EX1 として承認 |
| （このコミット） | 動きの変更 | tests/review6/check6-strict.cjs の dist に PT を足した。輪郭（直線は点の式）、統計（分布の母数・範囲・分位を打った 10 進で、予測の x を statPlain で、表にない値の並びは行の番号の数字で）、ページの exprNum・exprIn の包みを消す。ラチェットで statPlain を数えない（文字を返すので） |

## 答えが変わった所（理由と根拠）

| ID | どこ | 何が変わったか | 理由 | 根拠 |
|---|---|---|---|---|
| EX1 | お金の 13 の道具 | 273 件。変わったのは expr（と exact.input）だけで、1234567890123 と 12345678901234567 を打った場合だけ。式に 13 桁・17 桁の数がそのまま入る | exprNum が 12 桁で切っていた | expr-values.py：式の答えが行の値と合わない行が 308 → 0 |
| EX2 | 輪郭（直線） | 内側の容量、収縮後、材料、重さ、表面積、高さの式が、近似の数（318.248571796 cm^3 など）から点の式（π × …）になった。長い点の輪郭では、外側の体積の式の数が切れなくなった（1234567890120 → 1234567890123.5） | 直線の輪郭は点から正確に計算できる。外側の体積は前から正確だった | test-exprrows220：32 行の式が変わった（下の表）。expr-values.py：どの行も式の答えが値と合う |
| EX3 | 輪郭（直線、長い点） | 外側の体積の値（エンジンの答え）が 1.47786516694252E40 から 1.47786516695504E40 mm³ に変わった | エンジンに渡る点の数が 12 桁で切れていた。今は打った数で計算する | 打った数で計算した値。mpmath で確かめられる（π × Σ…） |
| EX4 | 統計の分布 | 正規分布の平均 0.1234567890123456789 が式に全部の桁で入る（前は 0.12345678901234568）。ポアソンの λ 3.1415926535897932 も同じ（前は 3.141592653589793） | exprIn は JavaScript の数のいちばん短い 10 進で、17 桁を超える数字を落とした | test-exprrows220：分布の 9 行 |
| EX5 | 建てる株数（possize） | 株数を、⌊資金 × 許す損失 % ÷（\|エントリー − 損切り\| × 単元）⌋単元として正確に計算する。前は 10⁻⁹ の余裕を足していたので、商が 2.9999999999 単元のとき 3 単元になり、損切りでの損失が許す額を超えた | R5-02 と同じ種類の誤り（余裕で切り上がる） | 網の範囲では変わった件数 0（その境目の入力が網にない）。株数の式 floor(…) は前から正確で、表示と式がそろった |

test-exprrows220 で式が変わった 32 行（前後の記録は [refactor-expr-exact/](refactor-expr-exact/) の rows-before.json・rows-after.json・rows-diff.json）：輪郭の直線（軸、コップ、花瓶、コップ＋密度、長い点）の容量・材料・重さ・表面積・高さ・収縮後、なめらかな輪郭の高さ（点の式）、正規分布の 5 行、ポアソンの 4 行。値（表示）が変わったのは EX3 の 1 行だけ。

## 試験

| 試験 | 結果 |
|---|---|
| money-tools.cjs（10,613 件） | 273 件が変わり、EX1 として承認。そのあと全部同じ |
| expr-values.py（お金の道具の行 13,545） | 前：式の答えと行の値が違う 308 行（すべて 13 桁か 17 桁の入力）。後：0 行。ほかに 82 行は、ページが JavaScript の数で計算した値の方が 15 桁目より先でずれている（pageDigits：式は正確） |
| expr-values.py（輪郭と統計の行 327） | 前も後も違う行 0。回帰の式（x を含む）78 行は 1 つの値ではないので比べない |
| test-exprrows220（23 件 357 行） | 移すだけのコミットで全部同じ。最後のコミットで 32 行の式が変わった（上の表） |
| price-split、engine-tools、codec-tools、check6-strict、build-app-guard | 同じ |
| 画面：お金の道具 22 本（24 件） | 163/163 |
| 画面：統計と輪郭 19 本（21 件：csvresults210、dataguide210、fitkept210、residuals220、review6-top210、roundedvalues210、statcsv210、statcsvpoint210、statfmt210、statguard210、statnum210、statprop210、statrange210、statsreview6、statstol210、stattwo210、vtable122、realview210、langinput210） | 166/166 |
| ラチェット | numbers 1181 → 1015（exprNum の 173 か所がなくなり、statPlain 19 か所を数えなくなった）。shared・cross・types は増えていない |
| CI と同じ 28 段 | 27 段は通り、28 段目の check6-strict が落ちた：試験の道具が runDist の一部を切り出して動かすので、新しい PT（打った母数）がなかった。道具の dist に PT（試験の母数をその文字で）を足して、全部通った（SUMMARY complete、failed なし）。fails=0 |

## 不具合の記録（9 項目）

### EX-D1（中）道具の式が、13 桁より長い数を 12 桁で切っていた

1. 発生原因：道具の行の式を、exprNum（JavaScript の数の有効 12 桁）と exprIn（JavaScript の数のいちばん短い 10 進）で書いた。13 桁以上の数を打つと式の数が切れ、式の答えが行の値と違った。履歴に入れた式も同じ。
2. 根本原因：式を作る関数が、打った文字ではなく JavaScript の数を受け取った。打った 10 進（readAmount の dec）を式まで運ぶ形になっていなかった（QRF-04 の残り）。
3. 既存の試験で見つからなかった理由：網（money-tools.cjs）は式の文字を記録していたが、式をエンジンで計算して行の値と比べる試験がなかった。13 桁と 17 桁の入力は網にあったので、式が切れていること自体は記録されていた。
4. 暫定対策：なし。
5. 恒久対策：上の「やり方」。打った数は打った 10 進で、計算した値は BigInt の 10 進で書く。浮動小数点で求めた値だけを approxExpr で書く。
6. 横展開：exprNum・exprIn の 181 か所を全部見た（お金の道具、輪郭、統計）。値段と割り勘は、前から core の正確な計算（refactor/pilot-price-split）。
7. 再発防止試験：tests/refactor/expr-values.py（式の答え＝行の値）、test-exprrows220.js、money-tools.cjs の EX1。ラチェットは exprNum・approxExpr を数え、増えたら CI で落ちる。
8. 効果確認：上の試験の表（308 → 0）。
9. 残存リスク：行の値（表示）は、まだ JavaScript の数で計算している（ラチェットの numbers 1015）。15 桁を超える所では表示の方がずれる（pageDigits 82 行）。式は正確なので、「式を入力欄へ」で正確な値が出る。

## 未実施

- 実機での確認：オーナーと。
- QalcCore.legacy の 2 つの関数とファイルの削除：オーナーの判断を待つ。

## D-061：QalcCore.legacy を消した（12-20 05:3x の承認）

- refactor/remove-legacy：core/src/legacy.ts（exprNum・exprIn）を消した。移すだけ（ページは前のコミットから呼んでいない）。
- 合わせて直した所：core/build-core.mjs の「作ったスクリプトが動くか」を numbers.exprText に替えた。core/test/numbers.test.ts の exprIn・exprNum の試験を消した。core/test/deps.test.ts は legacy.ts を除かなくなった（core のすべてのモジュールで JavaScript の数を見る）。page/types/globals.d.ts の legacy の行、注釈 3 か所。
- qalc-core.js のモジュールは 11 から 10（QalcCore.legacy はない）。
- 試験：CI と同じ 28 段 fails=0（npm test、check:core、build-core-guard、types、mutate-core、check6-strict ほか）。画面 4 本（toolnum210、statnum210、pnlfee210、residuals220）21/21（サーバー 8943）。
