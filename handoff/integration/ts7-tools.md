# 木を読む道具を TypeScript 7 に（D-256、QCalc実装2、2026-12-31、基点 8dc3c7802）

- **共通の入口は core/tools/ts.mjs だけ**。道具と試験は、パッケージに直接触らない（core/test/ts-door.test.ts が見張る）。7 の口は `typescript/sync`（別のプロセスが読む）と `typescript/ast`。
- 6.0.3 と違い、入口で合わせた所：① .js の JSDoc の型が、文に無い節として木に入る（`/** @type {T} */ (x)` が `x as T` になる）→ スクリプトも .ts として読ませる。② 配列の穴が、空の BindingElement になる（isOmittedExpression）。③ 構文の誤りは木に付いて来ない（parseDiagnostics は尋ねて作る）。④ 名前の判定は 1 つずつ尋ねると遅いので、まとめて尋ねる（scriptNames）。⑤ transformer が無い（下）。
- 確かめ：リポジトリの 907 ファイル、4,181,087 個の節で、種類・場所・親・主な部分が 6.0.3 と同じ。違いは 13 か所だけで、BOM で始まる文字列の `.text` から BOM が落ちる（7 の口の側の誤り。どの道具も使っていない）。
- 数：ratchet は 8,743 行の場所の一覧まで同じ。parts（cross 2444、lets 119）、function-map（1842）、i18n-ids、unused、build-app も、出る文が 1 字も変わらない。

## この枝（feature/ts7-tools）で移した物と、残した物
- 移した：core/tools の 9 本、core/test の 4 本、tests の 14 本。
- **6.0.3 のまま残した：core/build-core.mjs と core/tools/types.mjs。** 7 で書けるが、頼みの条件（1 バイトも変わらない、types の数が同じ）から外れるため。続きは feature/ts7-tools-all にあり、決まるまで入れない。
