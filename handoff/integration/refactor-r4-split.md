# refactor/r4-split（R4 app.js を分ける、2.2.0、12-19、QCalc実装）

- 担当：QCalc実装。基点：integration/2.2.0 c37c2e3（R3 の後）。D-056 ④、refactor-design.md 第 7 版 §6.1 の R4、modernization-plan の R4（「コードの移動だけ。動作は変えない」）。
- 担当解除：この記録と push で R4 を終える。

## 入れたもの

- page/app/：app.js を 58 の部品に分けた（一番長い部品 1,449 行、1,500 行以下）。分け方は app.js の区切りの注釈ごと、1,500 行を超える区切りはページの関数の一番上の文の始まり（前の注釈を含む）で切った。core/tools/split-app.mjs（最初の分割、記録として残す）。
- core/tools/build-app.mjs：部品を名前の順につないで app/assets/app.js を作る。`--check`（CI）：app.js がつないだものと同じか、各部品が 1,500 行以下か、改行で終わるか、つないだものが script として読めるか（読めない時は部品と行を言う）。`--resplit`：R4 の前に分かれたブランチが app.js を直した時、各部品の最初の行を目印に部品へ戻す。
- tests/refactor/build-app-guard.mjs（7 件：同じ、app.js を手で直す・1,500 行超え・script でない・改行なしを断る、--resplit で戻す、目印がない時は断る）を CI に。package.json に build:app・check:app。
- function-map.md に関数のある部品（ファイル）の列。page/app/README.md（直し方）、handoff/refactor/architecture.md（コードの形の 1 枚：置き場、core の部品、確かめる仕組み、直す順、まだのこと）、AGENTS.md に 1 行。

## 関門

| 条件 | 結果 |
|---|---|
| 動作を変えない | app/assets/app.js は前と同じバイト（git hash-object c9a7f6d1… が integration/2.2.0 c37c2e3 の app.js と同じ）。画面の試験は同じ物を読むので流していない（対象外） |
| CI 相当 | check.yml の全部の手順を手元で：終了コード 0（check:app、build-app-guard 7/7 を含む） |
| 全体試験 | オーナーが GitHub で（D-051） |

## 設計との違い・残り（次の版以降）

- 部品はまだそれだけで script ではない（ページの関数 start() の中の一続きの行）。共有の変数 133 を減らして、外に出せる部品から名前空間を持つ script にするのは次（architecture.md §5）。
- 第 7 版の R4 のほかの項目（型を厳しく、legacy.ts を 0 に、使われない関数を消す（オーナーの承認）、訳を文の ID に、Java・C++ の検査）は入れていない。
