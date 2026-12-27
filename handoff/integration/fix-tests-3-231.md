# fix/tests-3-231：生き残った変異（QCalc実装2、2026-12-27）

- 基点：feature/names-231 = d57eb4a9。CI（52023266802）の 5 つの組で生き残っていた、同じ意味ではない変異は 45（asks.ts 30、measures.ts 7、symbols.ts 5、vars.ts 3）。26〜34 は、理由つきの同じ意味の物（組ごとに 20〜25）も入れた数。

| 原因 | 数 | 直し |
|---|---|---|
| **試験はもうあったが、mutate がその試験を流していなかった**（endless、radiansOver、5 choose 2 の試験が TESTS の表に無い） | 33 | 表に足した |
| 試験が足りない | 5 | endless.test EN3（`2/3/1`、`−x/3`、200 文字と 201 文字）、converted.test CV-R1（目標にも rad がある時の引き算） |
| 重なった条件（消しても答えが同じ） | 7 | asks.ts の endless から外した（符号の扱い、0 の判定、小数の先読み、q > 1） |

- 同じ意味（equivalent）に足した物は 0。基準は下げていない。
- **未然に防ぐ直し**：core/test のどれかが名前で呼ぶ関数に、そのファイルの TESTS の試験が 1 つも無い時、mutate-core.mjs が名前を出して止まる（終了コード 2）。これで見つかった functions.ts、numbers.ts、engine.ts、symbols.ts の 4 つの漏れも表に足した。endless.test を表から外すと止まることを確かめた。
- endless の答えは変わらない：前の版と、でたらめな式 55 万で違い 0（true は 21,263）。

## 試験

| 試験 | 結果 |
|---|---|
| mutate：asks.ts 126〜146 行、measures.ts 41〜47 行、symbols.ts 646〜656 行、vars.ts 16〜60 行 | 24、8、25、32 の変異、生き残り 0 |
| core の試験 | 650、不合格 0 |
| ビルド、ratchet、parts | 合格 |

未実施：mutate の全部（2,950 ほど。CI が流す）、画面の試験、全体試験、実機。
