# 木を読む道具を TypeScript 7 に（D-256、QCalc実装2、2026-12-31、基点 8dc3c7802）

- **共通の入口は core/tools/ts.mjs だけ**。道具と試験は、パッケージに直接触らない（core/test/ts-door.test.ts が見張る）。7 の口は `typescript/sync`（別のプロセスが読む）と `typescript/ast`。
- 6.0.3 と違い、入口で合わせた所：① .js の JSDoc の型が、文に無い節として木に入る（`/** @type {T} */ (x)` が `x as T` になる）→ スクリプトも .ts として読ませる。② 配列の穴が、空の BindingElement になる（isOmittedExpression）。③ 構文の誤りは木に付いて来ない（parseDiagnostics は尋ねて作る）。④ 名前の判定は 1 つずつ尋ねると遅いので、まとめて尋ねる（scriptNames）。⑤ transformer が無い（下）。
- 確かめ：リポジトリの 907 ファイル、4,181,087 個の節で、種類・場所・親・主な部分が 6.0.3 と同じ。違いは 13 か所だけで、BOM で始まる文字列の `.text` から BOM が落ちる（7 の口の側の誤り。どの道具も使っていない）。
- 数：ratchet は 8,743 行の場所の一覧まで同じ。parts（cross 2444、lets 119）、function-map（1842）、i18n-ids、unused、build-app も、出る文が 1 字も変わらない。

## この枝（feature/ts7-tools）で移した物と、残した物
- 移した：core/tools の 9 本、core/test の 4 本、tests の 14 本。
- **6.0.3 のまま残した：core/build-core.mjs と core/tools/types.mjs。** 7 で書けるが、頼みの条件（1 バイトも変わらない、types の数が同じ）から外れるため。続きは feature/ts7-tools-all にあり、決まるまで入れない。

## この枝（feature/ts7-tools-all）：6.0.3 を外した形（決めてほしい所が 2 つ）
1. **作られる 5 つのスクリプト（qalc-core・tex・voice・words・phrases.js）は、1 行目の注釈の版の字だけが変わる**：`(TypeScript 6.0.3)` → `(TypeScript 7.1.2)`。大きさは同じで、2 行目からは 1 バイトも変わらない。
2. **types の数が 199 → 158**（app.js のソースは同じ）。型を確かめる中身が Go で書き直されていて、checkJs の出し方が違う。減った主な物は TS2339 と TS2345、別の番号になった物は TS2739・TS2741・TS2810・TS2554・TS2488。道具の側では合わせられない。上限は 158 に下げた（ratchet は下がるだけ、の決まりの中）。わざと誤りを足すと止まる事は types-guard の 3 つで確かめた。
- build-core.mjs：7 には自分の transformer を入れる口が無い。7 が書き出した JavaScript を木として読み、export と import の文だけを、その場所で書き変える（文字の検索ではない）。許さない形の見張り build-core-guard は 12 個とも通る。誤りの行番号は、ソースの同じ文を探して出す（見つからない時は行番号なし）。
- 6.0.3 と typescript-7 の名前は package.json と package-lock.json から外し、`typescript` 7.1.2 だけにした。新しいライブラリはない。
- 流した試験：check.yml の「check」と「merged」の組の 114 の命令（npm test 912、typecheck、check:core、check:app、build-core-guard 12、build-app-guard、types-guard 3、i18n-ids-guard、ratchet-guard ほか）が全部通る。mutate-core は、作る変異 3,697 個の一覧が 6.0.3 と同じ事だけを見た（変異は流していない）。
- 流していない：mutate の本番、エンジンや画面が要る組（reading、ui、walk、shape、invariants）、GitHub の CI。
