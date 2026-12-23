# fix/engine-factorial-222：x!・gcd・lcm をエンジンで直し、書き換えを消す（R16、NG-410）【2.2.2】

- 担当：QCalc実装3。基点：束 uu 2ac06123（fix/engine-complex-forms-222、fix/capital-k-222 の上）。
- エンジンのパッチ `factorial-gcd`（ほかのパッチと独立）と、core/src/write.ts の書き換えの削除。コミットは分けてある。

| 番号 | 重さ・原因の種類 | 内容 |
|---|---|---|
| R16 | 中・E | エンジンの `factorial()` は整数だけで、`0.5!` は式のまま。`gcd(0, 4)`・`lcm(0, 4)` は断る。画面が式を書き換えて避けていた（NG-1〜3・7・18・23、GC-1、NG-91 の型） |
| NG-410 | 中・E（前から、知らせなし） | `limit(x!/x, ∞)`・`limit(x!/3^x, ∞)` が 0（正しくは ∞）、`limit(gamma(x)/x^x, ∞)` が ∞（正しくは 0）、`limit(x^x/gamma(x), ∞)` が 0（正しくは ∞） |
| NG-411 | 中・E（前から） | `limit(x!^(1/x)/x, ∞)` が 0（正しくは 1/e）。元は ln の極限。次の枝 fix/engine-interval-square-222 で直した（この 1 式だけは 0 のまま残る） |

1. 発生原因：エンジンが整数でない x! と 0 の gcd を受け付けない。極限は x! を知らず、Γ(x) を xˣ より速いと決めていた。
2. 根本原因：エンジンの足りない所を、画面が式の書き換え（`0.5!` → `gamma(0.5+1)`、gcd(0, n) を画面で計算）で埋めていた。「整数と分かるか」の判定が要り、入り口（where、グラフ、自分の関数、微分）ごとに抜けが出た。
3. 既存の試験で見つからなかった理由：書き換えた後の文字を見る試験だった。極限の x! は試験がなかった。
4. 暫定対策：なし。
5. 恒久対策（直した所）：**エンジンの FactorialFunction（整数でなければ gamma(x + 1)）、GcdFunction・LcmFunction（0 を受け付ける引数）、極限の limit_inf_cmp（x! は gamma(x + 1) と同じ、xˣ より遅い）**。write.ts の `withZero`・`hasFactorial`・`whole`・gamma への書き換え、`given`・`real`・`diff` の印、page の `definedVars.whole`、core の `isWhole`・`ownWhole` は消した（qalc-core.js 3,600 バイト減）。
6. 横展開：x! の入り口（式、where、自分の変数・関数、微分、積分、グラフ、表、道具、ベクトル、極限の端と極）。gcd・lcm は整数・分数・多項式・ベクトルと 0。
7. 再発防止試験：**tests/engine/factorial-gcd.py**（エンジンだけで、mpmath・分数と比べる。CI 60、全体試験 300）。エンジンの起動は tests/engine/app_engine.py の 1 か所にした（complex-forms.py は qemu のない arm64 で止まる形だった）。
8. 効果確認：2,432 件で誤り 0。直す前は 512 件で誤り 351。
9. 残存リスク：実機は未確認。`(1+i)!` と `(5 m)!` は今までどおり式のまま。自分の関数を何重にも重ねた微分は「大きすぎる」でなく値が出る（12⁴ 項で確かめた）。

.so：factorial-gcd を外して作ると、前の .so（d1885a5e…）と 1 バイトも違わない。新しい .so：sha256 a9b11b74e78001d78c74684573eb0a7c27ef23890d1abe5d5462d0e53eefeb57、13,365,000 バイト。

| 試験 | 結果 |
|---|---|
| engine-fixes.cjs、engine-defs.py、factorial-gcd.py、precision.sh（arm64 の .so、qemu） | 616/616、41/41、誤り 0、20 万桁 合格 |
| 20 万桁の 21 式（arm64、前の .so と） | 21 とも同じ |
| 本家の試験 17 本（PC 用、前後） | 17 とも同じ |
| 関数の全部とでたらめな式 15,600 の前後（PC 用） | 違い 14：factorial の 13（直した物）と meandev の 1（続けて聞いた時だけ。単独で聞くと前後で同じ） |
| npm test、typecheck、数の関門 | 314 合格、合格、合格 |
| tests/reading（cross 1,500、oracle 20,000、forms 8,000、letters、names、道 5 つ各 2,000、broken 20,000、answer-text、read-twice、still-read、unit-names、unit-prefixes、words-said） | 誤り 0 |
| tests/refactor：typed-before（4 つの形、45 万式）、gcd-product、reading-calc、k4b-readers ほか | 合格（下の 1 つのほか） |
| 画面の試験 owndefs・fxread・giacown・giactext・unread・bars・answerforms・nextvalue 221 | 合格 |

束 uu にもある不合格（この枝のせいではない）：画面の roundedrefs221 の RR09（`#8*3` が `= 6i + 3 × ∫…` の形）、tests/refactor/chatgpt-review-221.cjs の A5・A6（CI には入っていない）。

流していないもの：実機、全体試験、サニタイザー、APK・AAB。sweep221 は、この上の fix/engine-interval-square-222 で流した（127 合格）。
