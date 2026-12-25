# fix/names-all-230（QCalc実装2、2026-12-24）：2.3.0-e のための 1 本

stage/2.3.0-d 1eb4bc59 の上に、次を全部取り込み、衝突を解いた物：fix/ui-gate-230、fix/convert-own-230、fix/doors-230 fb208090、fix/letters-230 311d158f、fix/names-notes-230、test/mutants-230。

- 衝突は試験の表と道具だけ（own-names.test.ts、doors-old.tsv、tree-doors.cjs、mutate-core.mjs、cover.cjs）。両方の行を残した。
- core は 483,012 バイト（2.3.0-e の作り方）。上限は 494,000 のまま。
- 取り込んで見つけた物：
  - names-put.cjs が動かなかった（letters-230 で ownPut が Bridge.formulaOf に変わった）→ 新しい口で聞くようにした。
  - NG-365（低）自分の公式の `sin2θ`・`cos3a` が「sin2θ」という量を聞いていた（formulaOf で θ が残る）→ functions.quantities を直した。
- 流した試験：core 500、check.yml の node --test 131、still-read・same-doors・accepted・words-said・own-units・names-put・given-letters・against-right は悪い 0、read-twice は d と同じ、cover は tree.ts 93.1 %・write.ts 83.6 %、check.yml の tests/refactor は typed-before（この環境では動かない）以外合格。
- 未実施：CI、全体試験、20 万桁（各枝では合格）、実機。
- 12-24 16:3x：stage/2.3.0-e 0ab7b51e を取り込んだ。quantities は両方の直しを含む方（英字の前の数も：cos3a）。
