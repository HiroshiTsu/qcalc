# refactor/clock（R5 Clock、2.2.0、12-19、QCalc実装）

- 指示：レビュー担当 12-19 21:55【１】の Clock。基点：integration/2.2.0 f341c5c。
- core/src/clock.ts：`system()`（端末の時刻：Date.now()、new Date()）と `fixed(ms)`（試験用：by・to で動かす）。app.js の初めに `const clock = QalcCore.clock.system();`、ページの 97 か所の Date.now() と new Date()（中が空）を clock.now()・clock.date() にした（構文の木で置き換え、--resplit で部品に戻した）。動きは同じ（同じ Date を読む）。
- ラチェットに clock（app.js で時計を通らない時刻の読み、上限 0）と守りの試験 RG13。
- app.js の一部を切り出して動かす試験 2 本（tests/state-gen/generation.cjs、tests/phase3/storage.cjs）に clock を渡した（同じ Date の上）。
- 同じブランチで見つけた試験の道具の誤り：fix/result-rounding の後、mutate-core の numbers.ts と result.ts の変異が rounding.test.ts を流していなかった（CI の変異の段が落ちる）。試験の一覧に足し、同じ動きの変異 9 件に理由を書いた（564 件、見逃し 0）。

## 試験

| 試験 | 結果 |
|---|---|
| npm test（clock.test を含む 71）、check:core、check:app、ratchet、ratchet-guard 13/13 | 合格 |
| price-split、price-split-sizes、history-csv、r2-fixes、result-fixes、long-answer、check6-strict、review-rules、state-gen 20/20、phase3 storage、stats quantile | 終了コード 0 |
| 画面（8918）：test-boot200 7、test-datetool210 6、test-retention212 ja 6・en 6、test-state201 6、test-histexport220 5 | 36/36 |
| mutate-core | 564 件、見逃し 0 |
| 未実施 | 全体試験（GitHub、最後に 1 回）。app.js の一部を文字で切り出すほかの試験（run_all.py の P2-rotation ほか）は全体試験で確かめる |
