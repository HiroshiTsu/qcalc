# fix/all-7-232：12-28 20:55 の一覧の「実装7」の分（D-227、2.3.1〔65〕）
担当：QCalc実装7。基点：merge/8-232 = b6c3d66ed（8 回目、D-226 入り。マージで取り込んだ）。計算エンジン（.so）は触っていない。
触った製品のコード：core/src/localwords.ts、phrases.ts、spoken.ts、voice.ts、tree.ts（2 行）、page/app/0090-elements-2.js。

## 一覧の結果
| 打った文 | 前 | 今 |
|---|---|---|
| `3^2 to the 4th` | 断る | (3²)⁴ = 6561 |
| `-5 factorial`、`3 - 5 factorial` | 断る | −(5!) = −120、−117 |
| `20% of 30 degrees` | 断る | 6° |
| `one plus pi/2`、`two times pi/2` | 断る | 2.5708、3.1416 |
| `20 percent off -5` | 断る | −4 |
| `7 times add(5)(2)`、`add(5)(2)` | 断る（後の方は、64 では 10） | 70、10 |
| `minus(5) squared` | 断る | (−5)² か −(5²) かを聞く |
| `3 horas y 2 mil minutos` | (3 h + 2000) × min（単位の合わない式） | 3 h + 2000 min |
| `jumlah 3, 4, dan 5`（10 言語の「3, 4, と 5」） | 断る | 12 |
| `兩小時半換成分鐘`（日本語の 二時間半を分に も） | 断る | 150 分 |
| 伊 `5 $ per 3`（€ £ ¥ も） | 黙って 5 ÷ 3 | 15（`5 euro per 3` と同じ） |
| `2^3 % de 200` | 黙って 2^(3 % × 200) = 64 | 16 |
| `$100 split 4 ways + 5`、`8 hours at $15 an hour + $20` | 断る | $25 + 5 の式、$140 |
| `five point zero five`、`sum of 1 to 100`（10 言語）、`√16 horas y 30 minutos`、`ms for 16,000` | 8 回目で済んでいた | 5.05、5050、4 h 30 min、断る（still-read 0） |

## 直している時に見つけた物（8 回目の先端で見た。OF-1 は 64 では断っていた）
- **OF-1（高、黙ってちがう値）：`fourth root of 16 plus 3` が 19 の 4 乗根、`log of 100 plus 1` が log(101)、`factorial of 5 plus 1` が 720。** 同じ画面の `square root of 9 plus 1` は 4、`natural log of 5 plus 1` は ln 5 + 1 で、そろっていなかった（64 は断っていた）。日・韓・中の `1+4の逆数`・`3-8の絶対値`・`(a)除以(b)的立方根` も同じ。今はどちらも出して聞く。かっこ・`3/4`・`60 km/h`・`3 h 20 min`・`2 x 10^5`・`10^5` は 1 つの値として読む。
- **SL-4（中）：`natural log of 5 squared`、`サイン30の階乗`、`ルート16の階乗` が、聞かずに片方で計算されていた**。64 でも同じ（聞くと決めた SL-3 が、合流で効かなくなっていた）。words-read の不合格 8、same-languages の 112 はこれと次の物。
- **SL-5（中）：`cube root of 30 degrees factorial`、`4th root of 16 factorial`、`log of 5 squared`** も聞く。
- ans-words の段が落ちていた：`what is ans pi` などを読む様にし、同じ値で書き方だけ違う 6 つは値で比べる様に試験を直した。止まる数の上限（英）は 26 → 16 に下げた。

## 不具合の記録（9 項目、OF-1・SL-4・SL-5 と一覧をまとめて）
1. 発生原因：「〜 of 値」の言い回しは、後ろの文を全部 1 つの値として読んでいた（phrases.ts の say・nth）。SL-4 は、聞く形（読み方が 2 つ）を「断られた」と見て、言い回しの読み手に渡していた（0090）。一覧の物は、語と記号・単位・負の数がまざる形を、それぞれの読み手が知らなかった。
2. 根本原因：「言葉がどこまで掛かるか」の決まりが、読み手ごとに別にある。主 S（仕様）、副 T（試験）。
3. 試験で見つからなかった理由：言い回しの試験（everyday-ways）は、値を 1 つだけ入れて比べていた。合流の後に words-read と same-languages を流していなかった。
4. 防げた所：設計（掛かる範囲を 1 か所で決める）と、合流の時の試験。
5. 影響：OF-1 は 8 回目の先端だけ（64 は断る）。SL-4 と `cube root of 30 degrees factorial` は 64 にもある。2.3.0 では動かしていない（未確認）。
6. 直し：掛かる範囲を決める関数を 1 つにした（localwords.ts の ofOne）。2 つに読める文は、`聞く形` のまま返す。
7. 同じ型を見た範囲：10 言語の約 20 万文を、8 回目の先端と比べた。読めなくなった 673 種類は、どれも OF-1 の「2 通り」。値が変わった 148 は、`1500円をドルに` の書き方の違い（値は同じ）と、`1500円足す(1+2)円` の直り。
8. 再発防止：words-read に 19 行、core/test/phrases.test.ts に OF-1 と PH13。GitHub の check の段（words-read・words-signs・same-languages）でも見られる。
9. 残り：下の「聞くまま・断るまま」。

## 聞くまま・断るまま（理由）
- `minus(5) squared`：(−5)² と −(5²) の 2 通り。値がちがう。
- `5 meters squared`、`2 years 6 m`：前に決めたとおり（5 m² か 25 m²、6 か月か 6 メートルか）。
- `10 + $100 split 4 ways`：10 も分けるのか決まらない。
- `sum of 5 to 1`：逆向き。0 か 15 か決まらない。
- `2小時半加30分鐘`：断るだけで、まちがった値は出ない。`2小時30分加30分鐘` で読める。言葉のファイルの残りが少ないので足していない。
- `16の4乗根足す3`：断るだけ。記号か、かっこで書ける。

## レビュー担当に見てほしい物
- **OF-1 は、`absolute value of 3 - 8` の様に意味がほぼ 1 つの文も聞く。** 理由：同じ形の `log of 100 - 1` は 2 通りに読まれるので、言葉ごとに分けない。別の案：絶対値だけは全部に掛ける。
- `leftover-231` の `7 times add(5)(2)` の期待値を「断る」から 70 に変えた。理由：一覧で直すと決まった物。

## 大きさ
core 499,614／550,000、voice 26,991／27,000、words 47,177／52,000、phrases 51,218／52,000、tex 48,256／52,000。上限は変えていない。

## 確かめ
- npm test 819 合格・不合格 0、型の検査、ratchet、parts。
- whole-value 10 言語 0、function-calls 0、accepted 変わり 0、same-languages 0、words-read 0。
- words-signs（10 言語）・ans-words・refs-words・everyday-ways・english-ways・price-ways・money-ways・leftover-231・words-said・refused-words・evidence・still-read・scale-words・angle-words・in-ways・same-doors は不合格 0。
- 最後に `multiplied by` の 1 語を ofOne に足した。その後に流し直したのは、npm test・words-signs（英語）・same-languages・words-read・ratchet・parts だけ。
- 8 回目を取り込む前にだけ流した：words-lang・word-operands・number-words・dot-words・app-says・manual-says・text-examples（どれも不合格 0）。
- 流していない：画面の試験、全体試験、against-old、own-since、20 万桁の回帰、AAB、実機。
