# fix/result-callers-221：CAD と AR で測った値を履歴に残せない（KR-1、高、2.2.1）

- 担当：QCalc実装4。基点：review/integ-221-u 11dce0e0。review/integ-221-v にも同じ不具合がある。公開中の 2.2.0 にはない。
- 番号：はじめ RC-1 と書いたが、RC-1〜RC-5 は refactor/reading-cross-221 で使われていたので KR-1 に改めた。
- 場面：CAD（図面の計測、立体の体積・重さ）と AR で、測った値の行をタップする。前：題が「undefined」になり、「式を入力欄に入れる」「履歴に残す」「結果をコピー」が何もしない。後：2.2.0 と同じに動く。

1. 発生原因：refactor/result-value-221（0cdd7107）が resultSheet を、並びで渡す形から名前で渡す形に変えた。cad.js の 2 か所と ar.js の 1 か所は、並びのままだった。
2. 根本原因：型の検査は、道具のスクリプトから A.… で呼ぶ所を見ない（A は any）。番人 results も、`resultSheet(…)` だけを見て `A.resultSheet(…)` を見ていなかった。
3. 既存の試験で見つからなかった理由：画面の試験 cadm200（CM04）・ar200 なら見つかるが、リファクタリングと束 u の確認では流していなかった。QCalc実装4 も、束 u を合わせた後に流し直さずに fix/tool-rest-221 を push した。
4. 暫定対策：なし。
5. 恒久対策：3 か所を名前で渡す形にした。値は { asShown: … }（表示の数がそのまま値。前と同じ動き）。
6. 横展開：全部のスクリプトで resultSheet・keepResult を探し、残りは 0。
7. 再発防止試験：番人 results が A.・QApp. 付きの呼び方も数える（直す前の 3 か所を見つける）。tests/refactor/ratchet-guard.mjs の RG113b。
8. 効果確認：cadm200 8/8、ar200 8/8、cadstep200 7/7、ratchet-guard 105/105。
9. 残存リスク：ほかの page の関数の形を変えたときも、A.… の呼び方は型の検査に見えない。実機と全体試験は流していない。
