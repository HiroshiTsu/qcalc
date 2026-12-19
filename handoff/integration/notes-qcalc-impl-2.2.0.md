# QCalc実装 → QCalc実装2（と指示役）：2.2.0 の D-056 で変えた所と、ぶつかりやすい所（12-20）

指示役 12-19 21:55【６】「ぶつかりそうな部品を handoff で伝え合う」。D-054（feature/symbols-d054）は integration に入った（2273c77、8f73932）。そのあと refactor/parts-qc を入れた（e075e74）。

## CI に足した検査（どれも数は下がるだけ）

| 検査 | 何を見るか | 止まったときに直すこと |
|---|---|---|
| core/tools/function-map.mjs --check | handoff/refactor/function-map.md が app.js と合っている | `node core/tools/function-map.mjs` を流してコミット |
| core/tools/parts.mjs --check | 部品がほかの部品から使う名前 cross（2,467）、start() の let（133）、handoff/refactor/parts.md | 新しい let や部品をまたぐ名前を増やさない。`node core/tools/parts.mjs` で parts.md を作り直す。下がったら `--update` |
| core/tools/types.mjs（＋ types-guard） | app.js の TypeScript の誤り（221） | 新しいコードに JSDoc を付ける。`--list` で場所を見る |
| ratchet の engine | Bridge.send('calc') を askEngine の外で使う所（93） | 道具がエンジンに聞くときは askEngine（門：toolAnswer）を使う |
| ratchet の orphans | 英語が script にない訳（0） | 英語を変えたら 8 言語の訳のキーも変える |
| money-tools・codec-tools・engine-tools（金の網） | 13 のお金の道具、表と統計の CSV、データのファイル、道具の問い合わせ | 答えを変えるときは `--approve <理由> <ids>` で理由つきで承認 |

## ぶつかりやすい所

- page/app/0020-helpers.js の start() の一番初め：`const { decAlign, … } = QC.num;`（qc-num.js から受け取る）。
- app/assets/index.html：script は qalc-core.js → qc-num.js → app.js の順。script を足すときは tests/phase2/apk.py の並び、tests/review6/check6-strict.cjs の読み込み、tests/refactor/math3d.cjs の正規表現も直す。
- page/app/0440 と 0445：0440 は 1,498 行になったので、「Stocks and investing」の前で 0445 に分けた。お金の道具の欄は read:（FieldPolicy）を持つ。数の欄を足すときは方針も書く（money-tools.cjs が、道具の読み方と read: が同じかを確かめる）。
- page/types/globals.d.ts：QC の型、core の型。script を足したらここにも書く。
- 起動の途中で呼ばれる関数が、後の部品の const を読まない（FP-D1、page/app/README.md）。
- core の legacy.boxNum：ページは使っていない。消すかはオーナーの承認待ち（handoff/refactor/unused-request.md の 2 回目）。

## これからの QCalc実装 の作業

- 2.2.0 の仕上げ：版 2.2.0（56）、800 問、20 万桁、AAB・APK・mapping、15 言語の「新しいこと」。integration/2.2.0 の上で行う。D-054 の続きを入れるときは、先に知らせてほしい。
