# test/mutants-7：mutate で生き残った 41（spoken 22、lex 13、engine 5、names 1）
担当：QCalc実装7。基点：feature/next-232 = 04aee11f8。**製品のコード（core/src、page、app）は触っていない。** 一覧：coord/2.2.0 の MUTANTS-65.txt。

| ファイル | 生き残り | 試験で見つかる様にした | equivalent | 足した試験 |
|---|---|---|---|---|
| spoken.ts | 22 | 21 | 1 | spoken.test.ts の MU-1〜5、MU-7 |
| lex.ts | 13 | 10 | 3 | lex.test.ts の LX-K、LX-L |
| engine.ts | 5 | 5 | 0 | all3.test.ts の MU-6 |
| names.ts | 1 | 1 | 0 | names.test.ts の NA-MU |

## equivalent にした 4 つ（値が変わらない理由。tests/refactor/mutate-core.mjs にも書いた）
- spoken.ts `l.length > 1` → `>=`：前の語が 1 つだけなら、それは数（after() === 'num'）。「point」ではないので、どちらも同じ。
- lex.ts `close < 0` → `<=`（size の行）：close は i + 1 から探すので、0 にならない。
- lex.ts `close > i + 1` の `>` → `>=` と `+` → `-`：close = i + 1 の時、次の字は閉じる引用符で、名前の始まりではない。前からある 2 行の文が、製品の行の変更（`!size &&`）で合わなくなっていたので、今の行に合わせた。

## 見つけた物（製品、低。直していない）
- **`two point one two three four five six seven eight nine million`（小数点の後が 9 けた以上＋million など）を読めない。** 画面は「two は見つかりません」と断るので、まちがった値は出ない。8 けたまでは 2123456.78 と正しく読む。
- 原因：spoken.ts 129 行の `l.slice(-9)` は、直前の 9 語だけで「point」を探す。9 けたあると外に出て、中では 2.1234567891000000 が作られ、関所（voice.ts）が止める。
- 直し方の案：`slice(-9)` をやめて、全部の語で探す。直した時は、試験 MU-7 の 1 行を 2123456.789 に変える（今の「止まる」を書いてある）。

## 確かめ
- mutate：spoken.ts 362、lex.ts 183、engine.ts 178、names.ts 49 の全部で、残り 0（ok）。41 の行は、1 つずつでも流し直した。
- npm test 850 合格・不合格 0、型の検査、ratchet。
- 流していない：ほかのファイルの mutate、画面の試験、全体試験、実機（製品のコードを変えていないため）。
