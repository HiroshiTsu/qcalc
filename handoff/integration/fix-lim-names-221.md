# NG-130：`lim(k₂, 4, k₂)` の変数が分からない（レビュー担当、2026-12-23 14:15）

直した所：束 tt の上（core/src/vars.ts の OTHER_NAME、core/src/tree.ts の ALIAS）。重さ：低。原因の種類：同じ表が 2 つ（R4・R17 の型）。

1. 発生原因：`limit(k₂, 4, k₂)` は計算できるのに、`lim(k₂, 4, k₂)` は「k₂ は値ではありません」、`lim(rank^4, 1, rank)` は「^ を読めません」と断った。変数の名前を決める所（decidedNames）が、`lim` と `∂` を極限・微分と知らなかった。
2. 根本原因：関数の別の名前の表が、vars.ts の OTHER_NAME と tree.ts の ALIAS の 2 つあった。`lim` と `∂` は後の方にしかなかった。
3. 既存の試験で見つからなかった理由：でたらめな式の試験（tree-oracle --kind letters）は `lim` を作っていたが、CI の reading を束ごとに流し始めたのが今日からだった。
4. 暫定対策：なし（初めから根を直した）。
5. 恒久対策：表を OTHER_NAME の 1 つにし、tree.ts はそれを使う。**この 1 か所を直した。**
6. 横展開：ALIAS の残り（csc・gamma・comb・perm・re・im）は、変数を持つ関数ではない。変数を持つ関数の別の名前はこれで全部（vars-names-221 の VN01 がエンジンの表と比べる）。
7. 再発防止試験：tests/reading/decided.cjs に 3 行、vars-names-221 の VN01、tree-oracle --kind letters（種 1：断り 27 → 0）。
8. 効果確認：`lim(k₂, 4, k₂)` = 4、`lim(rank^4, 1, rank)` = 1、`lim(6×mean, 4, mean)` = 24（ページの読み方と PC のエンジン）。実機は未確認。
9. 残存リスク：名前を大文字で始めた形（Taylor）は、前からの残り（VN04）。

ほかに直した試験：qrf-sets-case.cjs が核を読まずに it.js を流していた（QRF-31・37 が「止まった」と出た。R7 で道具が核を使うようになったため）。typed-before.cjs の require を式を作る所の外へ出した（read-twice.cjs がその部分だけを切り出して流し、例外で止まっていた）。
