# integration/2.2.0（2.2.0・versionCode 56 の統合、D-056）

- 担当：Claude（QCalc実装）。頼み：レビュー担当 12-19 18:07（D-056、オーナーの決定 12-19 18:01・18:05）。
- 基点：release/2.1.1 の 99d4fe8（公開した 2.1.1、アイコン E）。
- 段ごとに、入れたブランチ、試験、未実施をここに書く。版の番号（2.2.0 / 56）は最後の段で変える。

## 段 ①〜③（12-19）

| 段 | ブランチ | 記録 | このブランチで流した試験 |
|---|---|---|---|
| ① 20 万桁でかたまる | fix/hp200k-freeze（a2b1743 ほか） | handoff/integration/fix-hp200k-freeze.md | test-hp200k 6/6 |
| ② D-053 | fix/tool-unit-buttons（24538b2 ほか） | handoff/integration/fix-tool-unit-buttons.md | test-unitbuttons220 6/6 |
| ③ 評価の頼み方・最初の例・Pro の画面 | feature/retention-2612（9bc5584 と、QCalc実装2 の独立レビューへの対応 791ffce） | handoff/integration/feature-retention-2612.md、handoff/reviews/claude2-20261219-retention-2612/ | test-retention212 ja・en 6/6 |

- 合わせた後に流した試験：GitHub の check の手順を全部（型の確かめ、コアの作り直しと比べ、コアの試験、price-split、price-split-sizes、engineform-long、long-answer、regex-scan、regex-same、review-rules、build-core-guard、check6-strict。mutate-core はコアを変えていないので流していない）。すべて終了コード 0。
- 衝突：.github/workflows/check.yml だけ（①と③が同じ所に手順を足した）。両方を残した。
- 試験のエンジン：devtools/engine-x86-211（release/2.1.1 の bridge/qalc-engine.cc から 12-19 に作った PC 用。前の devtools/engine-x86 は 12-12 の古いもので、set_ans の試験が落ちる）。
