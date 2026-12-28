# fix/more-3g-231：同じ意味の式を違う書き方で打つと、違う値になる（WR、QCalc実装3、2026-12-28）

- 目的：1 つの意味を、人が書くいくつもの書き方で打って、同じ値になるかを比べる（VO-6 と同じ型。12-28 02:16 の頼み）。
- 基点：fix/more-6i-231（0b1ec9f5c）。次の版（2.3.2）へ。
- 直した所：core/src/tree.ts・texread.ts・spoken.ts・evidence.ts・localwords.ts・write.ts、page/app/0030-bridge.js・0090-elements-2.js、i18n 8 言語（1 文）、説明書 10 言語（1 行）。
- 探した方法：`tests/reading/same-ways.py` が意味（お金・量・「〜につき」・%・分数の、積・商・和・その 3〜4 段）を無作為に作り、値を分数で求め、1 つの意味を 6 通りに書く。`same-ways.cjs` が、画面のコードとエンジンに全部打って比べる（出た答えをもう一度打った値も）。小数点が「,」の画面、テキストブック入力の LaTeX、英語の言葉だけの文も。

## 見つけた型（直す前 → 後は、両方のコードで実際に打った答え。12-28）

知らせの欄：直す前に画面が何か言っていたか。「÷ の注意」は「式があいまいです。省略した掛け算は割り算より先に…」で、違う読み方を言い当ててはいない。

| 番号 | 重さ | 打った式 | 直す前 | 知らせ | 直した後 |
|---|---|---|---|---|---|
| WR-1 | 高 | `USD 100 ÷ USD 20/h` | 1.389 mHz（5/h） | なし | 5 h |
| | | `15 euros/25 euros/km` | 0.6 /km | なし | 600 m |
| | | `100 USD/USD 20` | 2000 | なし | 5 |
| | | `10 L ÷ ½ L/min`、`10 m ÷ (1/2) m/s` | 333.3 mHz、20 Hz | ÷ の注意 | 20 min、20 s |
| WR-2 | 高 | `10 J ÷ 2 N·m`、`10 N ÷ 2 kg·m/s²` | 5 m²、5 mHz·W/g | なし | 5、5 |
| | | `10 MB ÷ 200 MB·s⁻¹` | 50 mHz | なし | 50 ms |
| WR-3 | 高 | `(15 mL)÷3 min`、`(3 km + 5 km)/2 km/h`、`(6 m)²/2 m` | 5 mL·min、4 km²/h、18 m³ | なし | 5 mL/min、4 h、18 m |
| WR-4 | 中 | `5 $ ÷ 3 times (6)`（`times(` を関数と読んだ） | ¥43.6 | ÷ の注意 | ¥1568.8 |
| | | `100 minus (25)`、`2.5 euros over 8`、`(8%) of 200` | 断る（知らない言葉） | — | 75、€0.3125、16 |
| WR-5 | 高 | `4 L a minute`、`EUR 12.5 a liter`、`5 MB a second`、`5 a day` | 0.4 min·m⁵、223 ¥·m⁵、5 Ma·B·s、43200000 s·m²（a をアールと読んだ） | なし | 4 L/min、12.5 €/L、5 MB/s、5/日 |
| WR-6 | 中 | `5 W/m·K`、`5 J/kg K` | 5 K·N/s、5 J·K/kg | なし | 値は同じ。「“/m·K” divides by m only. To divide by all of it, type /(m·K)」と知らせる（10 言語） |
| WR-7 | 高 | `10 divided by 1/2`、`10割る1/2`（ほか 8 言語） | 5 | なし | 20 |
| | | `8 to the power of 1/3`（ほか 6 言語） | 2.667 | なし | 2 |
| | | `1/4 m divided by 30`、`15 percent of 1/4 MB` | 8.33 /km、37.5 /GB | なし | 8.33 mm、37.5 kB |
| WR-8 | 中 | `½ sec`、`2½ sec` | 0.5 | 「余分な演算子 "sec"」 | `12 sec` と同じに聞く |
| WR-9 | 高 | `6 m² divided by 2 m`、`60 m^2 divided by 1 m`、`5 m squared` | 18 m、3.6 km、25 m² | なし | 3 m、60 m、5 m² |
| WR-10 | 高 | `12 m ÷ 2 W/(m·K)`、`200 kg ÷ 30 kg/m3` | 6 /(K·W)、6.67 /m³ | なし | 12 m ÷ (2 W/(m·K))、6.67 m³ |
| WR-11 | 高 | `20m÷1.2 square meters` | 16.7 m³ | なし | 16.7 /m |
| | | `5 m² to square feet`、`5 L to cubic inches` | 53.8 × square(1 ft)、断る | — | 53.8 ft²、305 in³ |
| WR-12 | 中 | `A rem 10b`（VO-4 の直しから。fix/more-6i-231 の中だけ） | 1 を 10 b で割った余り | なし | A を 10 b で割った余り |
| WR-13 | 高 | `F := 10 N` の後の `F/2 m`、`100 km` の後の `ans/2 h`、`#1/2 h`、`x/5 s where x = 3 cm` | 5 N·m、50 km·h、50 km·h、6 mm·s（`100 km/2 h` は 50 km/h、`ans ÷ 2 h` も 50 km/h） | なし | 5 N/m、50 km/h、50 km/h、6 mm/s。中身が 9 の時は (9/2) h のまま |

変えていない物：`10 ÷ 1/2` = 5（記号は左から）、`5 a meter` = 500 m³（アール）、`9/2 g` = (9/2) g、`60 km/h × 1/2 h`。

### 無作為の比べ（同じ種の同じ式を、直す前と後のコードに打った）

| 流した物 | 書き方の数 | 違う値：前 → 後 | 断る：前 → 後 |
|---|---|---|---|
| `--seed 1 --n 500`（記号と言葉の混ぜ書き） | 2994 | 315 → 0 | 730 → 217 |
| `--seed 2 --n 300 --tex`（テキストブック入力の LaTeX） | 1794 | 158 → 0 | 125 → 125 |
| `--seed 4 --n 200 --words 0.7`（英語の言葉） | 1200 | 42 → 0 | 603 → 440 |
| `--seed 7 --n 300 --comma`（小数点「,」の画面） | 1788 | 140 → 0 | 422 → 122 |

途中の版でも別の種で流して、見つけた型を足していった。その数はここに数えていない。

## 9 項目（WR-1〜WR-13 まとめて。重さ：高、原因の種類：主 P、副 R・S）

1. 発生原因：`tree.ts` の `quantity()`（割り算の後が「数と単位」か）が、数・単位の順と `$20` だけを見ていた。`perUnits()`（その後の単位）は `/単位` だけを見て、`·単位`・`/(単位)`・`m3` を見なかった。`isQuantity()` はかっこ・べき・和の中を見なかった。`a`・`squared`・`divided by 1/2` は、文の全部が言葉の時だけ働く `spoken.ts` の読み方と、`tree.ts` の読み方が違った。
2. 根本原因：「数と単位は 1 つの値」という決まり（NG-514、VO-6）が、形ごとの条件として足されてきて、「量」が 1 か所で決まっていなかった。言葉の読み方は 3 か所（spoken・localwords・tree）にあり、分数 `1/2` の扱いを言葉の側が持っていなかった。
3. 試験で見つからなかった理由：式ごとの正しい答えを持つ試験は、1 つの意味を 1 通りに書いていた。書き方どうしを比べる試験が無かった（M2）。`accepted.tsv` は `5 N·m / 2 N·m` = 2.5 m² を正しいとして持っていた。
4. 暫定対策：なし（そのまま恒久の直し）。
5. 恒久対策：(a) `quantity()`・`perUnits()`・`isQuantity()` が、お金の前後・分数・かっこ・べき・和・`·`・`/(…)`・`m3` を同じに見る。LaTeX の読み手（texread.ts）も同じ。`a`・`each` は木の字句で読む（文の全部が言葉でなくても）。言葉の ÷ と ^ の後の `1/2` は 1 つの分数。(b) `W/m·K` は知らせる。(c) core/test の WR01〜WR07・SK25、tests/ui/test-ways232.js（画面とテキストブック入力）、tests/reading/same-ways.cjs（無作為。check.yml に 60 の意味を入れた）。
6. 横展開：テキストブック入力（LaTeX）、小数点「,」、9 言語の言葉（10 dividido por 1/2、8 hoch 1/3）、変換の先（to square feet）を同じ道具で確かめた。
7. 再発防止試験：上の (c)。直す前の core に新しい試験を流すと WR01〜WR06・SK25 の 7 本が落ち（ほかの 119 本は合格）、直した後は core の 707 本が全部合格（WR07 は後から足した。直す前の答えは表の WR-13）。対照例（変えていない物）も入れた。
8. 効果確認：模擬の画面（Node）と本物のエンジン、Chromium の画面。実機では流していない。20 万桁：下の「流した試験」。
9. 残存リスク：下の「残した物」。

## 流した試験（手元、12-28。最後のコードで）

- check.yml の「check」の段：104 段が全部合格。core の試験 707 本合格。型の検査（TypeScript 6.0.3）合格。
- check.yml の「reading」の仕事：最後の直し（空白が 2 つの `a  mol`・`5  M  a  mol/L`、表の理由の追加）の前に全部を流し、落ちた 3 つ（explore、against-old の table と --saved）を直した。その後に、読み方に関わる段だけを流し直して全部合格（tree-oracle の 2 つ、tree-digits、read-twice、words-*、evidence、leftover、explore、cover、accepted、same-ways、against-old の table と --saved、same-doors、manual-answers など）。流し直していない段（doors、gate-quantity、same-everywhere、formulas など）は、直しの前のコードで合格。
- 流していない物：tree-shadow（2.2.1 の写しが手元に無い）、reading の仕事のエンジンの段（steps、giac-sici、builtin-names、cancel。エンジンは変えていない）、mutate・walk・invariants・shape・ui の仕事の全部、実機。
- 画面（Chromium、英語のほか試験ごとの言語）：15 本が全部合格（ways232 7・article231 74・textbookback230 3・pastetex231 19・textbook222 6・ownunits230 4・priceper231 4・orwords231 41・wordslang231 7・defineans222 22・stray231 4・freshanswers231 4・histwalk231 7・scales231 34・modetap230 6）。fieldgate231 は 15 分で時間切れになり、全体の結果は無い（全部の道具の全部の欄を打つ長い試験）。換算だけ（--only convert）は合格。
- 20 万桁：200,000 桁の N で `N m/2 s`・`N + 1`・`N J ÷ 2 N·m`・`(N m)/2 s`・`USD N ÷ USD 2/h` を、本物のエンジンで計算し、Python の整数の答えと全部の桁が同じ。読み方の変わらない式は、エンジンへ送る文が直す前と 1 字も違わない。エンジン（.so）は変えていない。
- 基点（fix/more-6i-231）でも落ちていた段：explore（`convert  m to ft`）、cover（91.7 %、下限 92.1 %）、against-old table（`5 dollars 50 cents` の理由が無い）。この枝で直した（cover は 92.4 %）。
- core の大きさ：基点 537,418 → 547,275 バイト（上限 550,000）。残りが少ないので、feature/next-words-file（言葉の読み手を別のファイルに分ける。506,967）を先に入れるのがよい。

## 決めた事（D-203。理由と別の案）

- 記号だけの読み方で変えたのは、割り算の後の「数と単位」の範囲だけ（`10 J ÷ 2 N·m`）。VO-6 と同じ決まりを、ほかの書き方にも当てた。`9/2 g` = (9/2) g、`60 km/h × 1/2 h`（2 h で割る、NG-547）、`10 ÷ 1/2` = 5、`2^1/3` は変えない。
- `·` は単位をつなぐ印。`*` と `×` は、割り算の前後に空白があり、自分の前後に無い時だけ同じ（`10 J ÷ 2 N*m` = 5）。全部詰めて打った `10J÷2N×m`（画面のキーで打つとこうなる）と、空白のある ` × ` は、今までどおり左から掛ける。`*` と `×` はどこでも同じに読む。
- `5 W/m·K` は値を変えず、知らせる。別の案：W/(m·K) と読む（core の TR5 が `5 J/kg K` を今の読み方で決めているので、オーナーの判断が要る）。
- `5 m squared` は 5 m²（前は 25 m²）。`5 km to the power of 2` は (5 km)² のまま。
- `accepted.tsv`：`5 N·m / 2 N·m` を 2.5 m² → 2.5。`still-read.json`：`not +∞ over y` は読めるようになったので「読む」側へ（over は ÷）。

- 変数・ans・#n の中身（WR-13）：木が「中に単位の付いた値が入っているか」を聞く（core の symbols.ts の ownValue・keptValue）。最後の数個の式の読みを覚えておく仕組み（parse の Kept）に、聞いた答えも入れた。値が変わったら読み直す（入れる前は、同じ文を 2 回打つと前の読み方のままだった。WR07 と画面の WA04 で確かめた）。履歴の行は、その行の ans で読む。
- 試験の表：`against-right.json` に 29 式の計算を足した（単位の式。`5 dollars 50 cents` は MO-1 の分で、理由が無く基点でも落ちていた）。`people.txt` に、ここで見つけた型と、まだ通っていなかった所の式を足し、答えを 1 行ずつ読んで `accepted.tsv` に入れた（前からある式で答えが変わったのは `5 N·m / 2 N·m` の 1 つだけ）。`cover.cjs` は same-ways も流す。

## 残した物（黙って違う値ではない）

- `1 1/2 m` は聞く（`1½`・`1+1/2` は読む）。`12 sec` は聞く。
- `5 W/mK` は、ミリケルビンと読む（SI のとおり）。`5 W/m²K`・`5 W/m°C` は分母が両方。
- `× 1/4 m ÷ …` のように、量の後の空白のある `× 1/4 m` は 4 m で割る（NG-547 の決まり）。
- エンジンが答えに `ka`（キロアール）と書くと（`50000 a × 3 s` = 150 ka·s）、その行を #1 で使えず「“ka” は知らない言葉」と断る（ans は使える）。前からある、低。`5 MB a second / 60` の 2.2.0 の答えがこの形なので、表には入れていない（core の試験にはある）。

## feature/next-232 に合わせた枝：fix/more-3g-232（12-28）

- 中身：feature/next-232（ab0baf8b、5 回目）＋ fix/more-3g-231（a7fb918e）＋ fix/more-6m-232（3979da9b、IN-1 を含む）＋ IN-1 と一緒に要る試験のファイル（fix/last-231 の 503db3e9・19f4a635 から against-right.json、test-inch200.js、in-ways.cjs、tree.test.ts、against-old.cjs、against-right.cjs、worked.py）。
- ぶつかった所：tree.ts（÷ の後の「数と単位」。paid と given の両方）、spoken.ts（`a rem` の sign と EACH）、evidence.ts → voice.ts（lineOfVoice が移っていたので、私の差分を移った先へ）、people.txt・accepted.tsv・against-right.json（両方の行を残し、同じキーの 5 行は next-232 の側）。受け入れ済みの 12,676 式で、変わった答えは 0。
- 合わせて直した物：`20  C  in  F`（空白が 2 つ）と、改行しない空白の `90 m in h` が、前のまま掛け算に読まれていた（explore が見つけた。低）。
- 試験の側：cover.cjs は、数える仕組み（counted.mjs）の中では「何も確かめていない」と必ず落ちる形だった（next-232 でも同じ）。確かめた数を 1 行書くようにした。tree.ts の下限は 91.2 → 92.1（測った値 92.7）。shadow-why・SAVED_OK に理由を 1 つずつ。`5 a day × 7 days` は、スペイン語とイタリア語の a とぶつかるので people.txt から外した。
- 流した物（手元）：core の試験 740 本、check の段 111 のうち 110 が合格。残りの 1 つは「仕事の時間」の段で、この PC でほかの試験と一緒に流したため 855 秒（上限 900 秒の 95 %）になった。読みの段は、3g-231 を合わせただけの形（6m-232 の前）で 78 段を全部流し、落ちた 7 段のうち 5 つ（shadow・words-lang・explore・cover・--saved）を直して、直した後の形（6m-232 も入った後）で流し直して、全部合格した：words-lang・words-said・in-ways・same-ways・evidence・read-twice・leftover・explore・tree-shadow・against-old の table と --saved・tree-oracle の 20,000 本と forms・accepted（cover は 6m-232 を入れる前の形で）。names（reading-cross --names）は、ほかの試験と重ならない時に流すと 0 件で合格（前の 9 件は時間切れ）。against-old の table には、6m-232 が足した式の正しい値を 22 個、手で計算して入れた。engine-rates の RE03 は next-232 でも同じに落ちる（為替のファイルの時刻。この枝とは関係が無い）。
- 流していない物：mutate・walk・ui の仕事の全部、全体試験、実機。
- 大きさ：core 533,767（上限 550,000）、qalc-words.js 51,479（6m-232 が決めた目安 52,000）。
