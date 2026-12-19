# refactor/page-types（2.2.0、D-056【２】型：checkJs と JSDoc）

- 担当：QCalc実装（Claude）。基点：origin/integration/2.2.0（96ca04b）。状態：済み、integration/2.2.0 にマージ。担当解除。
- 理由：指示役の 12-19 21:55【２】「JSDoc と checkJs」。architecture.md §5「型を厳しく（JSDoc と checkJs を app.js に）」。動きは変えない。
- 対象：tsconfig.page.json、page/types/globals.d.ts、core/tools/types.mjs と types-limits.json、tests/refactor/types-guard.mjs、新しい関数の JSDoc（0190、0440、0460）、page/app/0440 を 2 つに分けた（0445）、CI、function-map.md。

## 何をしたか

1. **app.js を TypeScript で調べる（checkJs）。**
   - tsconfig.page.json の中身：
     - app/assets/app.js と page/types/globals.d.ts を、DOM の型で調べる。
     - core の型は core/src から読む（`QalcCore.numbers` などは本物の型）。
     - 厳しい検査（strict、暗黙の any、null の検査）は、まだ入れない。
   - core/tools/types.mjs：app.js の誤りを数え、上限（types-limits.json）と比べる。上限は下がるだけ（ratchet と同じ）。
     - 新しい誤りが app.js に入ると CI が止まる。
     - globals.d.ts の誤りは、いつでも止める。
     - core/src の診断は数えない。core は npm run typecheck が厳しい設定で調べており、ここのゆるい設定では ok: true | false の絞り込みが効かないため。
   - 今の数は 224。内訳：
     - TS2339 が 174：JavaScript の書き方。形の違うオブジェクトを 1 つの変数で使う。
     - TS2345 が 19。
     - そのほか 31。
   - 誤りかもしれないものを読んだ：
     - 21049 の s.H：形によって H がある。
     - 6069 の CF.reveal：false か 'op'。
     - ほかの算術も同じ。
     - どれも JavaScript として意図どおりで、不具合は見つからなかった。
2. **JSDoc。** 2.2.0 で足した関数に型を書いた：boxAmount、askEngine、csvText、csvRead、csvAt、tableCsvChecked、statVal、statPlain。core の型（FieldPolicy、NumberFormat、ToolAnswer）を import して使う。数は 224 のまま（新しい誤りはない）。
3. **試験 tests/refactor/types-guard.mjs**（TG01〜TG03）：写しの上で確かめる。
   - TG01：今のままなら通る。
   - TG02：app.js に誤りを 1 つ足すと止まる。
   - TG03：宣言に誤りがあると止まる。
   - 最初は TG03 が落ちた（skipLibCheck で .d.ts を調べていなかった）。skipLibCheck を false にした。
4. **CI に足した。**
   - types.mjs、types-guard。
   - function-map.mjs --check。function-map.md は FieldPolicy・Codec・EngineGate の後に作り直していなかった。CI に入っていなかったので、ずれていた。作り直した。
5. **部品を分けた（移すだけ）。** page/app/0440 が 1,498 行になった（上限 1,500）。関数の境目（「Stocks and investing」の前）で 0445-everyday-calculations-2.js に分けた。app.js は同じバイトのまま。

## 試験

| 試験 | 結果 |
|---|---|
| core/tools/types.mjs | 224（上限 224） |
| tests/refactor/types-guard.mjs | 3/3 |
| check:app（分けた後も app.js が同じ） | same |
| CI と同じ手順（25 段、mutate-core 以外。core は変えていない） | fails=0 |

## 残り（次の段）

- 数を下げる：
  - 形の違うオブジェクトに JSDoc の型（@typedef）を付ける。
  - strictNullChecks を部品ごとに入れる。
- 画面の試験は流していない。JSDoc は注釈だけで、app.js の動きは変わらない（分けたのも同じバイト）。
