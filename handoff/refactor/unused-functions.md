# app.js の使われない関数の一覧（12-19、core/tools/unused.mjs で作った。消す前にオーナーの承認を待つ）

- 根拠：構文の木で、その関数の名前が app.js のどこからも読まれていない（自分の中の再帰だけ）か、読むのが使われない関数だけ（繰り返して求めた）。名前が app.js の文字、ほかの script（it.js・cad.js ほか）、試験（tests/）にもない。
- 「手で確かめる」の表は、名前が文字・ほかの script・試験に出てくるもの（名前で呼ばれている、または試験が名前で取っている）：消してよいとは言えない。
- 消す時は、移すだけのコミットで 1 つずつ（部品を直して `npm run build:app`）、影響範囲の試験と全体試験。

## 使われない関数（0、合わせて 0 行）

| 関数 | 行 | 長さ | 部品 | 呼ぶのは（使われない関数だけ） |
|---|---|---|---|---|

## 手で確かめる（0）

| 関数 | 行 | 長さ | 部品 | 名前が出てくる所 |
|---|---|---|---|---|

## core の関数でページが呼ばないもの（42）

- core の中の部品として使うもの、R5 以降で使うもの（valueForNext など）がある。消すかどうかは同じくオーナーの承認。

| 関数 | core の中で使う | 単体の試験 |
|---|---|---|
| QalcCore.async.LANES | core の中で 3 回 | ある |
| QalcCore.clock.fixed | core の中で 8 回 | ある |
| QalcCore.engine.changesSomething | core の中で 2 回 | ある |
| QalcCore.fresh.settingsKey | core の中で 2 回 | ある |
| QalcCore.numbers.exactDec | core の中で 5 回 | ある |
| QalcCore.numbers.decAdd | core の中で 9 回 | ある |
| QalcCore.numbers.decMul | core の中で 8 回 | ある |
| QalcCore.history.FILE_COLUMNS | — | ある |
| QalcCore.history.ROW_FIELDS | core の中で 12 回 | ある |
| QalcCore.history.ROW_KINDS | core の中で 2 回 | ある |
| QalcCore.history.TRANSIENT | — | ある |
| QalcCore.history.FORMAT | core の中で 1 回 | ある |
| QalcCore.lex.scan | core の中で 13 回 | ある |
| QalcCore.lex.GIAC_APART | core の中で 2 回 | ある |
| QalcCore.result.valueForNext | — | ある |
| QalcCore.result.exactOperand | — | ある |
| QalcCore.result.approxOperand | core の中で 1 回 | ある |
| QalcCore.result.noOperand | — | ある |
| QalcCore.result.operandDecimal | — | ある |
| QalcCore.shop.toMoney | core の中で 4 回 | ある |
| QalcCore.shop.toPeople | core の中で 3 回 | ある |
| QalcCore.shop.toAmountDec | core の中で 4 回 | ある |
| QalcCore.shop.toRate | core の中で 4 回 | ある |
| QalcCore.shop.toStep | core の中で 1 回 | ある |
| QalcCore.shop.moneyScale | core の中で 1 回 | ある |
| QalcCore.shop.roundFn | core の中で 1 回 | ない |
| QalcCore.symbols.LANGS | core の中で 1 回 | ある |
| QalcCore.symbols.FIELDS | — | ある |
| QalcCore.symbols.STAGES | core の中で 1 回 | ある |
| QalcCore.symbols.SYMBOLS | core の中で 6 回 | ある |
| QalcCore.symbols.closeOf | core の中で 1 回 | ある |
| QalcCore.symbols.hasTopComma | — | ある |
| QalcCore.symbols.operandAt | core の中で 3 回 | ある |
| QalcCore.symbols.toEngine | core の中で 2 回 | ある |
| QalcCore.symbols.nameIndex | — | ある |
| QalcCore.symbols.findSymbols | core の中で 1 回 | ある |
| QalcCore.symbols.latexSymbol | — | ある |
| QalcCore.symbols.fieldName | — | ある |
| QalcCore.symbols.keyOf | core の中で 3 回 | ある |
| QalcCore.symbols.used | core の中で 7 回 | ある |
| QalcCore.symbols.pinned | core の中で 9 回 | ある |
| QalcCore.symbols.pinDropped | — | ある |
