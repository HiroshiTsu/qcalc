# refactor/result-value-221：次の計算に渡る値の決め方を、呼ぶ所ごとに書く（D-126、2.2.1）

- 担当：QCalc実装3。基点：review/integ-221-q（b9cea27a）に fix/own-value-221 a38a71a9 を合わせたもの。新しい文はない。画面の動きは変えていない。

| 防ぐ型 | これまでの例 | 仕組み |
|---|---|---|
| ① 画面の書き方の文字と、エンジンの書き方の文字の取り違え | PF-1（0.048 m が 48 m）、KS-1（1/8 が 0 と 125） | resultSheet・keepResult は名前付きの引数だけ。文字は shown（画面の書き方）か engine（エンジンの書き方）のどちらかで渡す |
| ② 丸めて見せた文字が、次の計算の値になる | NK-1、CV-4 | value を必ず書く。{ ask: 式 }＝エンジンに聞く、{ input }＝丸める前の値、{ asShown: '理由' }＝見せた値のまま |
| ③ 見せるための設定で、値を聞く | OF-1、HL-2、CV-4 | 進数・表記・分数を決めて、小数の桁を決めない聞き方を止める。見せるだけの所には `// shown-only: 理由` を書く |

- コミット：
  1. 引数を名前付きにする（動きは同じ）。0510 と、呼び出し 21 か所の行。
  2. 見張り：core/tools/ratchet.mjs の results（①②）と mixedOpts（③）。どちらも 0 で、増やせない。ratchet-guard に RG110〜RG117。
  3. 総当たり：残した行の文字が、#n で渡る値と合うかも見る。
- 見張りの力の確かめ：物理の engine を shown に書き換えると、総当たりの full 版（「,」）が 8 つの違いを出して落ちる。
- 試験：npm test、ratchet-guard 104/104、price-split（1,345 例が同じ）、price-split-sizes、check6-strict、総当たり（短い版）19/19、nextvalue 9/9 と、下の「画面の試験」は合格。
- 画面の試験（どれも合格）：steps122・steps200、priceshown210、roundedvalues210、notecsv210、notesd035210、intwords221、failed-kept221、k8-rows、refsgate221、i2-stats、i2-display、convertanswer221、convwhole210、conv200、shapesizes221、grapharea221。断面と回転体の行は、「,」で残して文字を見た。3D の体積の行は、残す所を手では流していない。
- 残り：グラフ・図形・体積の行（0230〜0370）は asShown（見せた桁のまま渡す）で、これまでと同じ。全桁を渡すように変えるかは、動きの変更なので 2.2.2 の一覧に書いた。
