# fix/reasons-4-231：変わった答えの理由と、残りの不合格（QCalc実装4、2.3.1。基点 feature/names-231 84a6ebc0 ＋ U-15）

## 直した不具合

| 番号 | 場面 | 原因 | 直し | 試験 |
|---|---|---|---|---|
| U-16 | 教科書入力で、記号のキー lcm・sgn・arsinh・lb・z̄・Re・Im・ₙCᵣ・ₙPᵣ を押すと式が空になった（DK04） | 教科書の関所（U-12）の読み手が、MathLive の書き方 `\operatorname{\mathrm{lcm}}` を知らず、正しい式を止めていた | evidence.ts で、texread.ts と同じく 1 つの名前にする | evidence EV1 に、全部の関数の名前とこの書き方を足した（11,535 → 11,893）。deletekey230 10/10 |
| U-17 | 変数 x_2 がある時の `dist(x1, x2) := abs(x2 - x1)` が「bs は関数ではない」と断られ、関数が作られなかった（namewalk221 の seed 1） | x2 と x_2 は同じ名前と見る決まり（NG-628）を、定義する関数の引数にも使っていた | 引数の名前は変えない（symbols.ts withTwins） | own-names U-17、namewalk221 の seed 1 |
| U-18 | t と g が変数の時の `tg·t*price` が「値が足りない」、`5tg` が 5 になった | tg を tan の別の書き方と読んでいた（D-186） | 全部の字が自分の変数で、後ろに値が無ければ t × g。`tg 2` は聞く。`tg(2)` は tan。`5 ch` などの単位はそのまま | own-names U-17、against-joined |
| U-19 | `5 M to mol/L` が「別の量」と断られた | M は百万だけだった | 換算先が mol/体積 の時だけ、M を mol/L と読み、知らせる。ほかの場所の M は百万のまま。mM・µM は名指しして止まる | languages LA6 |

どこで防げたか：U-16 は、関所を足した時に画面の全部のキーの試験（deletekey230）を流していれば見えた。教科書の関所を触る時は deletekey230 を必ず流す。U-17・U-18 は、名前の組の試験（against-joined、namewalk221）を枝をまとめた後に流せば見える。

## 変わった答えの理由（against-old.cjs、2.2.0 と比べる。この枝の始めの版で全部流した）

| 組 | 文の数 | 理由の無かった物 | 結果 |
|---|---|---|---|
| table | 7,263 | 0 | |
| joined | 1,000 | 1 | 不具合。U-18 で直した |
| units | 818 | 3 | `pouce3`・`pouces2`・`pouces3`：今が正しい（フランス語の pouce は 25.4 mm と読み、知らせる。2.2.0 は 27.07 mm の古い pouce）。値を against-right.json に入れた |
| defs | @@DEFS@@ | 3 | 消した名前 `tax` は名指しして止まる（D-184）。`m = 5 kg`・`a = 2 m/s²`・`m*a to N` は、m が変数なので力にならず、断るのが正しい |
| saved | 7,263 | 10 | 2.2.0 が、言葉を文字に切った単位（`3 na·d` など）で残した行。名指しして止まるのが正しい。`rate(…)` は同じ 0 |
| settings（comma・deg・gra・base2・8・16） | 44,876 | 11 | `-e^(7*10^8)` の 3 つは同じ答え。2 進の換算 8 つ（`x = 5 km to m`、`100 Mbps to MB/s` など）は不具合で、担当は QCalc実装7（触っていない） |
| corpus・made | @@CORPUS@@ | | |

- own-units.cjs の 4 件（`c := 3` の後の `c` が光の速さ）は、試験の道具が、画面のする「定義が変わった」の合図を出していなかったため。画面の流れ（defs の手順）では 3 と答える。道具を直して 1,773 / 0。
