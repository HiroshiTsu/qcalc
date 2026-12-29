# fix/more-6o-232：英語の言葉で打つと、黙って意味のない答えになる物（EN-1、EN-2）

- 担当：QCalc実装6（2026-12-28）。基点：fix/more-6n-232 = c873fd57e。さがし方：英語でふつうに言う計算を 250 個ほど打ち、答えの単位がおかしい物（in⁵、m⁵ など）と、だまって違う数になる物を拾った。

| | 現象（前 → 後） | 重要度 | いつから | 原因 | 直し | 防げた所・試験 |
|---|---|---|---|---|---|---|
| EN-1 | `2 and 1/2 cups` = 1 → 2.5 cups。`1 and 3/4 inch in mm` = 1 → 44.45 mm | 高（黙って違う数） | 2.3.0 より前から | and を論理の and と読む。`2 and a half` は 2.3.2 で直した（VO-9）が、数字の分数が残っていた | phrases.ts の english：言葉を印に書きかえてから読む。何と読んだかは画面に出る | 言葉の試験は、答えの出ない物を数えるだけで、単位のおかしい答えを数えていなかった。tests/reading/english-ways.cjs：長さの単位の名前の全部 × square・sq・cubic・cu × 11 の形、分数 × 単位、2 つの単位で、量 × 量の x（5,702 件）。61 は 5,702 件とも違い、直した後 0 |
| | `1 acre in square feet` = 903,260,160 in⁵ → 43,560 ft²。`100 sq ft in m2`、`5 square miles in km2`、`5 cubic feet`（前は止まる）も | 中（単位がおかしい） | 同じ | in の後の square を、インチ × square( ) と読む | 同じ（ft^2 と書く） | 同じ |
| | `1/2 a cup` = 0.012 m⁵ → 0.5 cup、`3/4 a mile` | 中 | 同じ | a はアール | 同じ | 同じ |
| | `180 cm in feet and inches` = (1 in) and (0.0139 m³) → 5 ft + 10.87 in。`pounds and ounces`、`hours, minutes and seconds` も | 中 | 同じ | and を論理の and と読む | 「to +feet」（エンジンの、2 つの単位で出す形）。画面の変換先の確かめに「+」を足した | 同じ |
| | `3 x 4` = 12x → 12。`$5 x 3`、`5 cm x 3`、`4 x √16` も | 中（答えに x が残る） | 同じ | x は変数 | 全部の x が量と量の間にある時だけ ×。x を決めてある時、`x + 3 x 4`、`y = 3 x 4` は前のまま | 同じ |
| | `$1200 a month for a year`、`3 for 2`、`2 for $5` = for( ) の付いた答え → $14,400 分／「for は知らない言葉」 | 中 | 同じ | for をエンジンの関数と読む | 期間なら掛ける。ほかは止める | phrases.test PH9 |
| | `20 c to f`、`feet in a mile`、`how many seconds in a day`、`100 usd eur`、`round 3.14159 to 2 decimals`、`5 foot pounds in joules`、`8 ounces in ml`、`1 light year in km`、`5 kilowatt-hours in joules` | 中 | 同じ | 言葉が表に無い | 同じ | 同じ |
| EN-2 | `5 teaspoons in ml` = 635,000,000 mm⁷ → 25 mL。`1 fathom in feet`、`1 fortnight in days`、`5 furlongs in miles`、`1 barrel in gallons`、`60 rpm in hz`、`100 pascals in psi`、`30 mpg in km/l`、`1 btu in joules`、`3 million seconds in days` も | 中（単位がおかしい。よく打つ） | 同じ。IN-1（2.3.2 と 61）は短い名前だけだった | 「in」を「to」と読むのは、前と後ろの種類が両方分かる時だけ | tree.ts の meantTo：片方の種類が表に無くても、3 文字より長い単位の名前なら「to」。measures.ts に名前を足した。種類が分かって違う時（`5 kg in cm`）はインチのまま（D-181） | in-ways.cjs に、言葉の名前（単数・複数、珍しい単位）どうし 2,662 件を足した（全部で 4,056 件、違い 0） |
| EN-3 | ほかの言語の「2 と 1/2」：イタリア語 `2 e 1/2 euro` = 2.72 ユーロ（e = 2.718）→ 2.5 ユーロ、スペイン語 `2 y 1/2 euro` = y の付いた答え、`2 y 1/2 tazas`・`2 und 1/2 Stunden`・`2 et 1/2 heures`・`2 dan 1/2 jam` は止まる → 読む | 高（イタリア語・ポルトガル語。黙って違う数） | 2.3.0 より前から | e・y を文字と読む | localwords.ts：その言語の「と」の言葉が、数と分数の間にある時 | phrases.test PH10 |
| EN-4 | `20 degrees in fahrenheit` = 4.9 mK·m·rad → 68 °F。`20度を華氏に`・`20 grados en fahrenheit` など 9 言語は「単位のない数」と止まる → 68 °F | 中 | 2.3.0 より前から | 「度」はいつも角度 | phrases.ts：後ろが華氏・摂氏の時は、もう 1 つの目盛りの温度 | phrases.test PH9 |
| EN-5 | フランス語 `50 euros plus 20% de TVA` = 200 GW + ¥8925 → 60 ユーロ | 中 | 2.3.0 より前から | TVA をテラボルトアンペアと読む | 言い方の表（PH-1）を先に見る所に、TVA・IVA を足した | 9 言語で 340 の言い方を打って見つけた |
| DW-3 | 日本語の `1/2時間` = 138.9 μHz → 30 分、`1/2メートル`、`1/2の3倍` = 0.1667 → 1.5 | 高 | 2.3.1（61） | fix-dots-231.md | fix/dots-231 と同じ（spoken.ts の fractions） | spoken.test DW3 |
| US-5 | `s := 3` の後の `3 weeks` が 1,814,400 s（21 d のはず）、`m := 7` の後の体積・流量 12 件。US-1 の直しの途中で出た物で、公開した版には無い | 低 | fix/more-6n-232 の途中 | 答えの単位を読む時に、使う人の名前 s を変数と読んだ | answerunit.ts：答えの中の名前は、いつも単位 | own-units・spelled-units（読みの長い段）が見つけた |

## 決めた事（決めた事・理由・別の案）

1. **`3 x 4` は 12。** 理由：数と数の間に、空白を付けて打った x を、変数のつもりで打つ人はいない。前は `10 ft x 12 ft` だけ × と読んでいて、そろっていなかった。目で読んだ答えの表（accepted.tsv）の 1 行を 12x → 12 に変えた。別の案：2 通りを聞く（`3x4` は今も聞く）。
2. **`20 c to f` は温度。** 理由：小文字の c（光の速さ）を f に変える人はいない。大文字の `20 C to F` は S-14 の決まりのまま。別の案：聞く。
3. **`8 ounces in ml` は液量のオンス。** 理由：重さは体積に変えられない。別の案：止める。
4. **`1 and 5`、`5 and 3` は前のまま（論理の and）。** 理由：何をしたいか決まらない。別の案：聞く。
5. qalc-words.js の上限を 58,000 → 62,000 バイトに（今 60,400）。最初の画面の後に読む物で、オーナーの上限（core 550,000。今 538,900）は変えていない。

## 残る物

- `5 in cm`・`5k in miles`（数だけ + in + 単位）は、前と同じくインチの掛け算。D-181 の決まりなので変えていない。「5 in to cm か」と聞く形にするかは、レビュー担当に聞く。
- 読まない（止まる）物：`5 off $20`、`50 out of 200`、`what percent is 50 of 200`、`20% more than 50`、`log base 2 of 8`、`gcd of 12 and 18`、`a dozen eggs at $3`、`$20 plus 15% tip`。次の仕事の候補。
- `1/2kg`・`3/4in`（空白なし）は 1/(2 kg) のまま（`1/2x` と同じ決まり。2.3.0 から）。英語の `3/4in` は「4 分の 3 インチ」のつもりで打つ人が多いので、聞く形にするかをレビュー担当に聞く。
- ほかの 8 言語では、単位の言葉どうしの変換（5,232 件。`5 A en B` など）と、分数・「と」・平方を機械で打ち、違いは上の物だけだった。毎日の言い方も、9 言語で 340 個打ち、黙って違う物は EN-4・EN-5 だけだった。読めずに止まる物（`dos tercios de 90`、`wie viele … sind`、`小さじ5をmlに`、`180 cm en pies y pulgadas`、`1台斤`、`100제곱미터는 몇 평` など 60 個ほど）は、次の仕事の候補。

## 合流する人へ（2.3.1 の 64 と重なる所）

この枝には、fix/dots-231 と同じ DW-1〜DW-3 の直し（page/app/0050 の dotInComma、core/src/lex.ts の joinGroups、core/src/spoken.ts の fractions）が入っている。64 の先端（fix/last62-231 の wholeNumbers、fix/dw5-231、実装7 の書き直し）には別の直しがあるので、**ぶつかったら 64 の方を取り、私の 3 つは捨ててください。** そのあと tests/reading/dot-words.cjs と core/test/spoken.test.ts の DW3 を流して、違いが 0 か確かめる。localwords.ts の「2 y 1/2」（EN-3）は 64 には無いので、残す。

## 流した試験

この枝は fix/more-6p-232 に全部入っている。流した試験（english-ways・in-ways・unit-shown・price-ways を含む）と、流していない物は、fix-more-6p-232.md の終わりにまとめて書いた。
