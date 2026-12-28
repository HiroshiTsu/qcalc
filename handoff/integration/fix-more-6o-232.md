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

## 決めた事（決めた事・理由・別の案）

1. **`3 x 4` は 12。** 理由：数と数の間に、空白を付けて打った x を、変数のつもりで打つ人はいない。前は `10 ft x 12 ft` だけ × と読んでいて、そろっていなかった。目で読んだ答えの表（accepted.tsv）の 1 行を 12x → 12 に変えた。別の案：2 通りを聞く（`3x4` は今も聞く）。
2. **`20 c to f` は温度。** 理由：小文字の c（光の速さ）を f に変える人はいない。大文字の `20 C to F` は S-14 の決まりのまま。別の案：聞く。
3. **`8 ounces in ml` は液量のオンス。** 理由：重さは体積に変えられない。別の案：止める。
4. **`1 and 5`、`5 and 3` は前のまま（論理の and）。** 理由：何をしたいか決まらない。別の案：聞く。
5. qalc-words.js の上限を 58,000 → 60,000 バイトに（今 59,375）。最初の画面の後に読む物で、オーナーの上限（core 550,000。今 538,883）は変えていない。

## 残る物

- `5 in cm`・`5k in miles`（数だけ + in + 単位）は、前と同じくインチの掛け算。D-181 の決まりなので変えていない。「5 in to cm か」と聞く形にするかは、レビュー担当に聞く。
- 読まない（止まる）物：`5 off $20`、`50 out of 200`、`what percent is 50 of 200`、`20% more than 50`、`log base 2 of 8`、`gcd of 12 and 18`、`a dozen eggs at $3`、`$20 plus 15% tip`。次の仕事の候補。
- ほかの 9 言語の同じさがし（言葉で打って単位のおかしい答え）は、まだしていない。
