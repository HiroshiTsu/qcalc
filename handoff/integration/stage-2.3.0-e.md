# stage/2.3.0-e：2.3.0 の全部をまとめた枝（QCalc実装8、2026-12-24）

土台は stage/2.3.0-d 1eb4bc59。**版は 2.3.0／59。** D-164・D-165・D-167〜169。

| 順 | 入れた枝 | ぶつかった所・合わせ方 |
|---|---|---|
| 1 | fix/second2-221 688ad970 | なし |
| 2 | fix/letters-230 311d158f（cells-222 を含む） | M+ は 1 つの関数にまとめた：NG-566（＝ と同じ道、定義はその値）と NG-734（± のある値、積分・総和を先に計算）の両方。% は w.hundred（NG-573）の形にそろえ、roman・atom・base などにも広げた |
| 3 | fix/define-ans-222 4ad90bf5（NG-439） | 2.3.0 の NG-544（定義の ans を入れる所）を外し、NG-439 の 1 か所だけにした。近似の答えの桁が減らない |
| 4 | fix/whole-222 d6fbcbb5、fix/audit-222 2ee5066b、fix/messages-222 f60d0cfd | 見張りの上限は 2.3.0 の数に直した |
| 5 | fix/screen-230 55e610ec | **± のある値の渡し方を 1 つにした**：NG-234（uncertainty(a, b, 0)）と NG-734（ans・編集・M+）。NG-905（512 ± 1 の後の ans × 3）も同じ道を通る |
| 6 | feature/chips-230、feature/samples-230 db753869、feature/mode-title-230 eb5c7c98 | — |
| 7 | fix/doors-230 fb208090、fix/names-notes-230 67f5beab、fix/ui-gate-230 a7fc338e（NG-360） | 試験の表だけ |
| 8 | fix/screens-230 c06b4d6c（NG-151〜154・846） | 大きさを見張る部品 onSize を qc-num.js（QC.fn）へ移した。画面の大きさが変わった時にする事は、それぞれの部品が自分で登録する（onScreen） |
| 9 | docs/230 229b5da8、fix/conv-first-230 c80216e9 | 「試す」は左上の一覧を開く |
| 10 | fix/entry-222 42967f6a（NG-640〜652） | 指を離した後のクリックの扱いは、NG-650 と NG-360 の両方を残した |
| 11 | fix/engine-230 0b7a3feb（NG-442） | .so は下 |
| 12 | feature/expr-keys-230 9f2fa0e9 | css と型だけ |

### 2 回目（12-24 16:30）

| 順 | 入れた枝 | ぶつかった所・合わせ方 |
|---|---|---|
| 13 | fix/names-all-230 01ac43d3（NG-361・362・365、convert-own・mutants-230 を含む） | NG-907 と NG-365 は同じ誤り。names-all-230 の直しにそろえた |
| 14 | fix/look-230 e79bdaee | 画面の大きさの部品が 2 つになったので、look-230 の形（QC.ui の onSize・onScreen、する順番つき）だけを残した。「何個で黒字か」の訳の印も 1 つ（graph）に |
| 15 | fix/entry-222 6160da8e、fix/conv-first-230 8652f862 | 試験の書き方だけ |
| 16 | docs/230 376086e6 | 「新しいこと」は docs/230 の 6 行 |
| 17 | feature/expr-keys-230 216f9880 | なし |

core 483,012 バイト（上限 494,000）、部品のつながり 2,436（上限 2,444）。エンジンは 1 回目と同じ 452b15fe4af7（NG-712 の直し without_texts は bridge/qalc-engine.cc に入っている）。

- **エンジン**：パッチ 23 個で元から作り直した。fix/engine-230 の bridge では、その枝の .so（e34638c8b57c）と 1 バイトも違わない。統合した bridge で **452b15fe4af7**（13,405,384 バイト、16 KB ページ）。
- **core**：480,565 バイト（上限 494,000）。作る時に、いらない引用符と字下げを外す（中身は前と全部同じと比べた）。
- 部品のつながり 2,438（上限 2,444）。ansAgain を 0070 へ、addToolLine を 0150 へ、focusExpr を 0090 へ移した（移すだけ）。

## ここで見つけて直した物

- **NG-906（中、2.3.0 で入った誤り）= NG-573：`replace(600%, 2, 3)` が 0.6。** NG-240 が % を 10^2 で割る形で渡すので、2 を置き換えていた。QCalc実装4 と同時に直し、1 つにした。
- **NG-907（= NG-365、低、fix/letters-230 で入った誤り）：自分の公式の sin2θ で θ が見つからない。** names-put.cjs が使う部品が外されていて、見張りが動いていなかった。functions.quantities を直し、試験を Bridge.formulaOf に合わせた。
- 作る道具：build-core が失敗しても、前の app.js で試験が合格していた（自分の手順の誤り）。失敗したら止まるようにした。

## 流した試験

- 1 つ入れるたびに npm test（最後は 494/0）と、その枝の試験。check.yml の job「check」の 97 段：合格（最後の回で落ちた 2 段は、試験の側を直してその 2 段を流し直した：typed-before に NG-342・344 を「決めた変化」として足した。tree-draw は `5 = ` を除く形に）。
- エンジン：engine-fixes 642/642、great-answers 6/6、ans-in-itself 14/14、builtin-names（e・pi だけ、4,820 通り）違い 0、large-args 誤り 0、20 万桁の回帰 合格。
- 読み方：function-forms 2,511・誤り 0、reading-cross 825 の決まり・誤り 0、against-old --texts cells 理由なし 0（cells-222 を入れた時）。
- 画面：ui230 25、ui230-modes 59、ui230-doors 7、convfirst230 6、modetap230 36、defineans222 22、keptvalues230 9、next230 7、memkeys221 10、chosen230、ownformula230 5、shadow3d230 7、lowscreen221 5。

- **2 回目**：1 つ入れるたびに npm test（最後は 511/0）。check.yml の job「check」の全部の段：合格。names-put 74・誤り 0、measured-size-222 4/4。画面：modetap230 6、convfirst230 6、news220 10。残りの画面の試験と b22 との比べは、push の後に続けて流し、3 回目の記録に書く。

## 流していない（途中の物も）

全体試験、against-old の相手を b22 にした比べ（これから）、exprkeys230・exprboxes230・staleshape222（手元で最後まで流れていない）、aria230、entrywalk、doors-old、screen-old、変異、サニタイザー、Gradle、実機。

## 残り

- 3 回目（12-24 21:00）と最後（12-25 12:00、エンジンと Giac の .so の差し替え）。
