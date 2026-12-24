# 計算メモで `x₁ = 5`：NG-356（fix/names-notes-230、QCalc実装2、2026-12-24、2.3.0 用）

- 基点：refactor/names-scope-230 d77fd2ae。直したのは core/src/names.ts の 1 か所（メモの名前になる字に、下付きの数字 ₀〜₉ を足した。名前の 2 字目から）。
- 前：`x₁ = 5` が「時間がかかりすぎて止めました」、`2x₁` は計算できない（2.2.0 も計算できない）。今：5、10。`値段₂ = 100`、`v₀ = 3 m/s`、`H₂O = 2` も同じ。`log₂ x` は前と同じ対数。
- NG-359（自分の公式の日本語の名前）は、fix/letters-230 fae5b5f2 の `functions.quantities` がもう読む（`値段 = 単価 × 個数` は 値段・単価・個数。その枝の関数を直接呼んで確かめた。画面では未確認）。ここでは直さない。
- 試験：doors-old に 4 行足した（合格）。流した物は板と下の一覧。
- 試験の道具の直し（製品は変えない）：tree-doors.cjs の `assign` は、2.2.0 のページにもある物を使う（段 2 で私が変えた時に、defs の比べで 2.2.0 側が落ちていた。CI 51493383318 の reading）。cover.cjs は own-units・sliders-drawn・names-put・own-angles も数える（write.ts 65.8 → 78.8 %、下限 71 → 78）。mutate-core.mjs の vars.ts と asks.ts の試験に own-names・given を足し、definitionRead の試験 ON4 を足した。
- 流した物：core 464/464、check.yml の node --test 126/126、画面 notenames210 3/3・notecsv210 7/7・notepaste210 6/6・notememos210 4/4・names230 5/5。未実施：CI、全体試験、実機。
