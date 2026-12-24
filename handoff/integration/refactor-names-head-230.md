# 定義の頭を 1 か所で読む（refactor/names-head-230、QCalc実装2、2026-12-24、2.3.0 用）

- 担当：QCalc実装2。基点：review/integ-221-b20 03ebca2b。計画：handoff/plan/names-230.md の段 1。移すだけで、直しは入れていない。
- 中身：core/src/names.ts（新）の `headOf`・`defines`・`rightOf`・`isAns`。移した所は lex.ts（defName、usesText）、engine.ts（definitionLength）、vars.ts（definitionOf）、tree.ts（parseIn）、0100（± の定義）、0500、0150 の 2 か所。
- 同じである確かめ：前と後の core を 191,346 の文（定義 15,160）で比べ、違い 0。ただし引数の中に = がある文（`f(a=1) := 2a`）だけは別：usesText が前は最初の = で切り `1) := 2a` を返した。今は右側の `2a` を返す。
- 試験：core 447/447、変異 names.ts 4/4、check.yml の node --test 126/126、still-read・same-doors・accepted・words-said・names-put・given-letters は悪い 0、test-histtable220 8/8。ratchet exprRegex 78 → 76。
- tests/refactor の history-review-220（12、22 番）は b20 でも同じに落ちる。b21 の a99c40de に試験の直しがある。
- 未実施：CI、全体試験、画面の試験のほかの物、実機、20 万桁の回帰試験。
- qalc-core.js は 489,139 バイト（b20 の上限 490,000）。
