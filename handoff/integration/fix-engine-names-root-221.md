# fix/engine-names-root-221：単位の名前の読み取りを根から（NG-124、NG-403〜406）

- 担当：QCalc実装3。基点：束 ss d89ba0d9、途中で束 tt b586fdb6 と refactor/answer-text-221 47854231 を取り込んだ。エンジンの 11 個目のパッチ `names`。

| 番号 | 重さ・原因の種類 | 内容（どれも前から） |
|---|---|---|
| NG-124 | 中・E | `3 aC` が 30 C（知らせなし）。libqalculate の単位の表で、abcoulomb の 2 つ目の略号が `aC` だった。大文字・小文字の問題ではなかった |
| NG-403 | **高**・S | `2 picoseconds` が 2π ÷ sin(…)、`5 picotesla` が 5π ÷ tan(…)、`picoton`、`exasecond` なども。画面に長い単位名の表がなく、pi・e・x と関数に切っていた。「coseconds を cosec(onds) と読みました」という知らせは出ていた |
| NG-404 | 中・S | 1 文字の記号 `℃ ℉ ㎏ ㎡ ㎤ ㎞ ㏄ ℧` などを外して計算していた（「無視して 20 として計算しました」と出ていた）。日本語の入力で出る字 |
| NG-405 | 低・S | `2 μΩ` の μ が文字の 'μ' に、`μBa`・`μBi`・`μBtu`・`μNp` が μB × …に。`3 Gcd` は gcd と読んで外していた |
| NG-406 | 中・E | `micronewton` が micron × e × …、`decarevolution` が decare × …（知らせなしのものがある）。エンジンが「接頭語＋単位」を語の全体で見るのは、1 文字の接頭語だけだった |

**決まり（エンジンと画面で同じ）**：① 語の全体が名前（大文字・小文字を区別しない名前は、違っていてもよい）→ ② 語の全体が接頭語＋単位（略号は 1 文字も違わないとき）→ ③ 途中で切る。

- 案の「大文字・小文字まで同じ物を必ず先に」とは、①で違う。`60 Mph` が 60 メガフォト、`100 php` が 100 ピコ馬力になるため。①が②に勝つ語 40 ほどは、試験の WHOLE に全部書いた（`Mph`、`Mil`、`php`、`myr`、`khr`、`kyd`、`Min`、`doz`、`ppt` など）。

1. 発生原因：上の表のとおり。
2. 根本原因：単位の名前を、エンジンはデータで、画面は手で書いた短い表で持っていた。画面の表に長い名前がなかった。
3. 既存の試験で見つからなかった理由：unit-names.cjs は名前だけを見ていて、接頭語を付けていなかった。
4. 暫定対策：なし。NG-123 の「答えの aC を attocoulomb に書き換える」は、要らなくなったので外した（lex.ts）。
5. 恒久対策（直した所）：
   - エンジン：Calculator-parse.cc の、名前が見つかった所 1 か所と、units.xml の略号 1 つ。
   - 画面：**core/src/units.ts**。エンジンのデータ（元の tar にパッチを当てた物）から core/tools/unit-table.mjs が作る。vars.ts の isUnit がこれを使う。手で書いた分のうち重なる物は消した。check.yml の `--check` が、データとずれたら止める。
   - 記号：tree.ts の unitSign 1 か所。
6. 横展開：名前の全部 × 接頭語の全部をエンジンと画面の両方で読ませ、長い名前で書いた値と比べた。上の NG-403〜406 はここで見つけた。
7. 再発防止試験：**tests/reading/unit-prefixes.cjs**（CI は 8 つに 1 つ、全体試験は全部）、core の TR27。
8. 効果確認：16,824 語で誤り 0（エンジン・画面とも）。
9. 残存リスク：
   - 実機は未確認。
   - `5 Kg` は K·g、`5 Km` は K·m のまま（前から、知らせなし）。kg・km と読むか、知らせるかはオーナーの判断。
   - `㎧`・`㎨`（割り算になる記号）と `㌔` は、今までどおり外して知らせる。
   - 核の大きさは 4 KB 増えた（407,273 バイト、上限 405,000 → 409,000）。

## .so の作り直しと、流したもの

- **names を外して作ると、10 個目までの .so と 1 バイトも違わない**（abfd73a4…、bridge が変わる前の元で）。新しい .so は、11 のパッチと 47854231 の bridge から作った：sha256 53a4c36a6d38150db6b8d98bdd3301146261faa73b529deded92f5a1be17ef82、13,363,832 バイト。

| 試験 | 結果 |
|---|---|
| engine-fixes.cjs、engine-defs.py（arm64 の .so、qemu） | 616/616、41/41（SD28 は、ほかの試験と同時に流した 1 回だけ不合格。単独では 3 回とも合格） |
| 20 万桁：precision.sh、21 式（arm64） | 合格、21 とも全部の文字が同じ |
| 本家の試験 17 本、関数の全部とでたらめな式 15,600 を前後で（PC 用、bridge が変わる前） | 前と同じ、違い 2（時刻の関数と、meandev の解けずに残った式の、絶対値の中の符号の向き。値は同じ） |
| 読み取りの試験 11 本（unit-names、unit-prefixes、answer-text、words-said、tree-oracle 4 種、tree-broken、answer-names、reading-cross --names） | 誤り 0 |
| npm test、画面の試験 15 本（単位・換算・語・lexkinds221） | 290、合格 |

- **束 ss からの不合格で、この枝の物ではない**：still-read の `x¬(1 > 2)`（NG-129）、read-twice.cjs（`require is not defined` で終わる）、reading-cross.cjs --n 1500（too few expressions compared）、tree-oracle --kind letters（`lim(rank^4, 1, rank)` を断る）。
- 流していないもの：実機、全体試験、サニタイザー、cover.cjs、formulas.cjs、APK・AAB。
