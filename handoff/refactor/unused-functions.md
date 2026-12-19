# app.js の使われない関数の一覧（12-19、core/tools/unused.mjs で作った。消す前にオーナーの承認を待つ）

- 根拠：構文の木で、その関数の名前が app.js のどこからも読まれていない（自分の中の再帰だけ）か、読むのが使われない関数だけ（繰り返して求めた）。名前が app.js の文字、ほかの script（it.js・cad.js ほか）、試験（tests/）にもない。
- 「手で確かめる」の表は、名前が文字・ほかの script・試験に出てくるもの（名前で呼ばれている、または試験が名前で取っている）：消してよいとは言えない。
- 消す時は、移すだけのコミットで 1 つずつ（部品を直して `npm run build:app`）、影響範囲の試験と全体試験。

## 使われない関数（1、合わせて 1 行）

| 関数 | 行 | 長さ | 部品 | 呼ぶのは（使われない関数だけ） |
|---|---|---|---|---|
| areaGExpr | 14020 | 1 | 0230-area.js | — |

## 手で確かめる（1）

| 関数 | 行 | 長さ | 部品 | 名前が出てくる所 |
|---|---|---|---|---|
| moneyScale | 25811 | 1 | 0440-everyday-calculations.js | qalc-core.js |

## core の関数でページが呼ばないもの（18）

- core の中の部品として使うもの、R5 以降で使うもの（valueForNext など）がある。消すかどうかは同じくオーナーの承認。

| 関数 | core の中で使う | 単体の試験 |
|---|---|---|
| QalcCore.history.FORMAT | core の中で 1 回 | ある |
| QalcCore.numbers.frac | core の中で 9 回 | ある |
| QalcCore.numbers.dec | core の中で 29 回 | ある |
| QalcCore.numbers.exactDec | core の中で 5 回 | ある |
| QalcCore.numbers.roundExact | core の中で 9 回 | ある |
| QalcCore.numbers.decText | core の中で 14 回 | ある |
| QalcCore.numbers.decAdd | core の中で 7 回 | ある |
| QalcCore.numbers.decMul | core の中で 8 回 | ある |
| QalcCore.numbers.decCmp | core の中で 4 回 | ある |
| QalcCore.numbers.decOfText | — | ない |
| QalcCore.numbers.exprText | core の中で 10 回 | ない |
| QalcCore.result.valueForNext | — | ある |
| QalcCore.shop.toMoney | core の中で 4 回 | ある |
| QalcCore.shop.toPeople | core の中で 3 回 | ある |
| QalcCore.shop.toAmountDec | core の中で 4 回 | ある |
| QalcCore.shop.toRate | core の中で 4 回 | ある |
| QalcCore.shop.toStep | core の中で 1 回 | ある |
| QalcCore.shop.roundFn | core の中で 1 回 | ない |
