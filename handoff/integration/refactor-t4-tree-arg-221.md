# refactor/t4-tree-arg-221：試験が試す木を引数で受ける（付録 C の T4）

- 担当：QCalc実装2（レビュー担当 12-22 06:37【３】、オーナーの承認済み）。
- 理由：段 4 の見直しの R3（handoff/reviews/qcalc-impl2-221.md）。
  - 段 4 の試験は、試す木を作業フォルダで決めていた。
  - そのため「直す前に落ちる」を確かめるには、作業フォルダを前の木にして流すしかなく、試験の補助（tests/lib/page-vm.cjs）も前のものになっていた。
- 基点：integration/2.2.1 95489d63。
- 対象：
  - tests/lib/tree.cjs（新しい関数 treeOf）
  - tests/refactor/k7-readers.cjs、k4-waits.cjs、k4-stats-entry.cjs
  - core/tools/ratchet.mjs、ratchet-limits.json
  - tests/refactor/ratchet-guard.mjs
  - tests/phase1/README.md（確かめ方の 1 行）
- 重なり：
  - fix/full-test-harness-221（QCalc実装）は tests/phase1・phase3・state-gen だけを直しているので、重ならない。
  - fix/giac-settings-221 とも重ならない。
  - fix/lex-superscript-221 も ratchet-limits.json を直している（exprRegex・numbers の値）。この枝の新しい行（testTree）とは別の行。

## 変えたこと（コミットの順）

1. **29cd3771 見張りの試験を先に書いた（ratchet-guard）。**
   - RG73：tests/refactor の新しい試験が、作業フォルダを読む（path.resolve('app/assets')）と、ratchet が止まる。
     - この時点では止まらなかった（exit 0、期待は 1）。落ちることを確かめた。
   - RG74：同じ試験が tests/lib/tree.cjs の treeOf を使う場合は、数えない。
   - RG75：木を読まない試験の道具で、`// tree-ok:` の印を付けたものは、数えない。
   - それぞれの場合の写しに tests/refactor の試験を入れた。変更として tests/ の下にファイルを足せるようにした。
2. **521e79e5 treeOf と、ratchet の新しい種類 testTree を足した。**
   - treeOf(arg)：試す木を返す。最初の引数があればそれ、なければ作業フォルダ。
     - root・at・read・list を持つ。
     - 木がない（app/assets/app.js がない）ときは、そう書いて止まる。
   - testTree：tests/refactor の試験（.cjs・.mjs）のうち、tree.cjs を読み込んで treeOf を呼んでいないものを数える。
     - "tests" の名前で数える（testTexts と同じ）。
     - APP_KINDS に 1 行足した。3 つ目の項目で、数える名前を決められるようにした（ないときは app.js）。
   - 上限は今の数の 47 から始めた（ratchet-limits.json）。
3. **305fa25a 段 4 の 3 つの試験を treeOf にそろえた。**
   - page/app・core/src・app/assets を試す木から読む。補助の page-vm.cjs は、試験自身の木から読む（__dirname）。
   - testTree は 47 → 44。

## 試験（流したもの）

| 試験 | 条件 | 結果 |
|---|---|---|
| k7-readers | node --test、上の階から | 4/4 |
| k4-waits | node --test、上の階から | 6/6 |
| k4-stats-entry | node --test、上の階から | 11/11 |
| 同じ 3 つ | /tmp から、`node 今の木/tests/refactor/x.cjs 今の木` | 4/4、6/6、11/11 |
| k7-readers | /tmp から、前の木 ab36a460 | R1〜R3 が落ちる（1 合格、3 不合格）。見直しのときと同じ |
| k4-waits | /tmp から、前の木 c2e7a62d | W1〜W5 が落ちる（1 合格、5 不合格）。見直しのときと同じ |
| k4-stats-entry | /tmp から、前の木 483d441e | K1-1・K1-2 が落ちる（9 合格、2 不合格）。見直しのときと同じ |
| 木のない場所を渡す | /tmp/nowhere | 「tree: no QCalc tree at …」で止まる |
| ratchet | 上の階から | ok（testTree 44） |
| ratchet-guard の一部 | RG01・RG72〜RG75 | 直す前は RG73 だけ不合格。直した後は 5/5 |
| ratchet-guard --ids | | 72 件、ID は全部 1 回ずつ |
| tsc -p tsconfig.json | | 誤りなし |

## 未実施

- ratchet-guard の全部（72 件）：GitHub の CI（guard）に任せた。
- 画面の試験と全体試験：画面とエンジンに触っていないので、流していない。

## 残り

- tests/refactor のほかの 44 本は、まだ treeOf を使っていない。
  - 多くは `process.argv[2] || '.'` で木を受けている。
  - 直すと testTree の数が下がる（上限は下げるだけ）。
- ほかの引数を受ける試験は、treeOf(process.argv[3]) のように木の引数を渡す。
  - 例：typed-before（木を 2 つ受ける）、money-review220（Q 番号を受ける）、codec-tools（--update などを受ける）。

## 担当の解除

- push と CI の後に、板で担当を外す。integration にはレビュー担当が入れる。
