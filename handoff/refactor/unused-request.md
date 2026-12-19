# 使われない関数を消すことの承認のお願い（12-19、QCalc実装 → オーナー）

レビュー担当 12-19 21:55【４】：消す前に一覧（名前、部品、根拠）を書き、オーナーの承認を待つ。一覧は [unused-functions.md](unused-functions.md)（core/tools/unused.mjs で作った。構文の木で、app.js の 1,508 の関数を調べた）。

## 消す候補（承認されたら、移すだけのコミットで 1 つずつ）

| 名前 | 置き場 | 根拠 | 消した後 |
|---|---|---|---|
| areaGExpr（1 行） | page/app/0230-area.js、app.js 14020 行 | app.js のどこからも読まれない。名前は文字・ほかの script・試験にもない | なし |
| moneyScale（1 行、app.js の包み） | page/app/0440-everyday-calculations.js、25811 行 | app.js のどこからも呼ばれない（値段の計算は core の shop.price の中で shop の moneyScale を直接使う）。一覧では、名前が qalc-core.js（core の同じ名前の関数）に出るので「手で確かめる」に入れた | core の shop.moneyScale は残す（shop.price が使う） |
| QalcCore.numbers.decOfText | core/src/numbers.ts | ページからも core の中からも試験からも使われない（decOf と同じ） | build-core の出力から 1 つ減る |

## 消さない（一覧に出るが使っている、または使う予定）

- core の関数でページが呼ばないもの 17（numbers.dec、frac ほか）：core の中の部品と単体の試験が使う。QalcCore.result.valueForNext は 2.2.0 の Result の作業で使う。

## お願い

- 上の 3 つを消してよいか（全部・一部・消さない）を決めてください。決めるまで消しません。

## 結果（12-19）

- オーナーの承認（12-19 22:1x、レビュー担当から）：3 つとも消す。core のほかの 17 は残す。
- refactor/remove-unused で 1 つずつ移すだけのコミットで消した：areaGExpr、ページの moneyScale、QalcCore.numbers.decOfText（build-core-guard の import の例は decOf に替えた）。unused-functions.md を作り直した（使われない関数 0）。
- 試験：npm test 69、build-core-guard 12/12、check:app、ratchet、price-split・price-split-sizes・check6-strict 終了コード 0、画面の test-calcarea200 7/7・test-priceshown210 9/9・test-splitexact210 7/7（サーバー 8917）。

## 2 回目のお願い（12-19、refactor/field-policy の後）

FieldPolicy の作業（[refactor-field-policy.md](../integration/refactor-field-policy.md)）で、ページは QalcCore.legacy.boxNum を使わなくなった（13 のお金の道具・統計・換算・タンク・物理の値は readAmount で読む）。

| 名前 | 置き場 | 根拠 | 消した後 |
|---|---|---|---|
| QalcCore.legacy.boxNum | core/src/legacy.ts | ページから呼ばれない（unused-functions.md の「core の関数でページが呼ばないもの」）。core の中では自分自身を呼ぶだけ。core/test/numbers.test.ts の 5 つの試験（boxNum と、readAmount を boxNum と比べる性質の試験）が使う | legacy.ts に残るのは exprNum・exprIn（【２】で扱う）。boxNum の試験は readAmount の試験（POLICY.any）に置き換える |

- 消してよいかを決めてください。決めるまで消しません。QalcCore.clock.fixed（試験の時計）は試験が使うので残します。

### 2 回目の答え（D-060【４】、12-20 02:5x）

- オーナーが「消す」と決めた。refactor/remove-boxnum で消した（記録は [refactor-remove-boxnum.md](../integration/refactor-remove-boxnum.md)）。

## 3 回目のお願い（12-20、D-060【３】の後）

D-060【３】（[refactor-expr-exact.md](../integration/refactor-expr-exact.md)）で、ページは QalcCore.legacy.exprNum と exprIn を呼ばなくなった（exprNum 173 か所、exprIn 8 か所）。打った数は打った 10 進（boxExpr、statPlain）で、正確に計算した値はその 10 進（decExpr）で書き、浮動小数点で求めた値（回帰の係数、r、R²、なめらかな輪郭の体積）だけをページの approxExpr で書く。ページの包み（0440 の exprNum・exprIn）は、【３】の作業として消した。

| 名前 | 置き場 | 根拠 | 消した後 |
|---|---|---|---|
| QalcCore.legacy.exprNum | core/src/legacy.ts | ページから呼ばれない（app.js に exprNum( が 0、ラチェットの数で確かめた）。core の中では呼ばれない | core/test/numbers.test.ts の「exprIn and exprNum」の試験を消す |
| QalcCore.legacy.exprIn | core/src/legacy.ts | 同じ（app.js に exprIn( が 0） | core/build-core.mjs の「作ったスクリプトが動くか」の確かめ（legacy.exprIn）を numbers.exprText に替える |
| ファイル core/src/legacy.ts | core/src | 上の 2 つを消すと中身がなくなる（core に JavaScript の数を使う関数がなくなる：QRF-04 の終わり） | page/types/globals.d.ts の legacy の行、core/test/deps.test.ts と api.test.ts の legacy.ts の扱い、qalc-core.js の QalcCore.legacy |

- 消してよいかを決めてください。ファイルの削除はオーナーの判断なので、決めるまで消しません（2 つの関数とファイルは今のまま残し、試験も残します）。

### 3 回目の答え（D-061、12-20 05:3x）

- オーナーが「消す」と決めた。refactor/remove-legacy で、QalcCore.legacy.exprNum・exprIn とファイル core/src/legacy.ts を消した（移すだけ：ページはもう呼んでいない）。記録は [refactor-expr-exact.md](../integration/refactor-expr-exact.md) の終わり。
