# fix/mutants-221（2.2.1、QCalc実装4）

基点：束 b16（84f45c44）。CI 51418153203 の変異の試験で生き残った物（vars.ts の unitsOfValues と inWord）を落とした。

- 試験：core/test/units-of-values.test.ts（UV01〜UV07、NG-831 と NG-241 の angleAsT・asX も）、core/test/given.test.ts（GV01〜GV11、NG-546〜553 を核だけで）。
- vars.ts：196 のうち 191 を落とし、残り 5 は同じ動き（EQUIVALENT に理由、うち 2 つを足した）。lex.ts：162 のうち 148、残り 14 は同じ動き（1 つ足した。QCalc実装 の inBrackets）。
- 製品のコードは、動きの変わらない条件を消しただけ（変異が生き残った所のうち、手前の枝で必ず済んでいる条件）。483,659 → 483,347 バイト。
- tree.ts と write.ts は mutate-core.mjs の対象に入っていない（CI でも調べていない）。手元の写しで、NG-546〜553 で変えた行だけを調べた：最初 104 のうち 37 が生き残り、試験を足して余分な条件を消した後は約 8（同じ動きか、長さの上限 24 の端）。write.ts の自分の行には変異できる所がない。ほかの人が変えた行は調べていない。
