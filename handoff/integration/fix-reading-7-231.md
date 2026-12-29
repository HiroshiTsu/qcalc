# fix/reading-7-231：tests/reading の不合格の直しと、次元が同じ別の量

- 担当：QCalc実装7。基点：feature/names-231（e0df0635）。
- 触った所：core/src/tree.ts・vars.ts・write.ts・asks.ts・names.ts・symbols.ts、page/app の 0100（量の関所）・0090（知らせ）・0170（一覧）、tests/reading、10 言語の文。

## 黙って違う値・使えなくなっていた物（直した）

| 式 | 前 | 今 | 起きた所 |
|---|---|---|---|
| `255 to base 16` | 量の関所が止めていた（私の直しで入った不具合） | 0xFF | 0100：答えの形（関数の形の換算先）は関所の外 |
| 変数 g と m2 がある時の `gm2`、`foo(g, m2) := gR1^2 + gm2 R1^2` | g²（グラムの 2 乗）と読む。定義は断られる | g × m2 | tree.ts：数字の付いた自分の名前は、単位より先 |
| `m := 4` の時の `5 m to cm` | 2000 cm | 止めて「単位のない数」と言う | 0100：換算する物に自分の変数があれば、その値の量をエンジンに聞く |
| `B := 7` の時の `3 byte to byte` | 断る | 3 B | 0100：答えの中の B は、いつも単位 |
| 木が書いた文を 2 回目に読む時の `5 ys`・`5 zm`・`5 dz`（1 文字目が y・z の単位の全部） | 5 × y × s、断る | 同じ値 | write.ts：yoctosecond、dozen と書く |
| 答えの `ch`・`gr`・`zg²` を次の式で使う | 断る、z × g² | chain、grain、zeptogram² | vars.ts：unitsKept（² の付いた物を見落としていた） |
| 計算メモの `aπ`（a = 2） | a に値が入らない | 2π | tree.ts：π も、文字の後では 1 文字 |
| `LN(5)` | 断る | ln 5 | tree.ts。`LN01` は言葉のまま断る |
| `0.6 W/(m K) to W/m°C` | 断る | 0.6 W/(K·m) | tree.ts：斜線の下の m°C はかっこで書く |
| `lim x→0 sin(x)/x` | 「0 sin(x)/x は別の量の単位」と、意味の通らない文で断る | 「→」が読めないと言う | tree.ts |
| 単位の一覧の pouce（昔のフランスのインチ、27.07 mm） | 押すと 25.4 mm のインチと読む | 一覧に出さない | 0170 |

## 次元が同じでも別の量（SOUDAN-231.md の ChatGPT の指摘）

- **止める**：Hz と Bq・Ci・Rd、Gy・rad（放射線）と Sv・rem（`mSv/h` と `mGy/h` も）、VAr と W・VA。`3 thm to Bq` も止める（E = hν で出るのは振動数だけ。Hz へは知らせて渡す）。
- **知らせて渡す**（値は同じなので、道具でも使える）：N·m と J（「仕事として換算しました。トルクは別の量です」）、VA と W（「力率 1 として換算しました」）。
- 1/s と J/kg は、どちらの量にも使う単位なので、そのまま渡す。
- 試験：gate-quantity.cjs（量の種類は、画面の表を見ずに試験の側に手で書いた）、test-targetnote231.js。

## S-29

度の設定で `sin(π/6)` のように π を入れると「角度は度です。… ラジアンなら (π/6) rad と書いてください」と知らせる（10 言語、AK-U）。

## 期待値を変えた物（1 つずつ読んだ）

- still-read.json：149 の文を「断る」に移した。関数でない名前の後のかっこ 96、知らない言葉 41、2 通りに読める 12（`x2`、`kmx`、`mil`）。黙って違う値になる物は無い。
- accepted.tsv：7 つ。`3x4` は聞く、`sinxcosx`（前は sin(cos(x)·x)）・`fib(10)`・`ggT`・`kgV`・`runden` は断る、`lim x→0 …`。
- decided.cjs：`6 minus 2 per 4`（U-07 で聞く）、`nsum(k, k, 1, 3) / n`・`nnCr(5, 2) / n`（D-184 で断る）。
- unit-prefixes：ふつう付けない接頭語（kmi、hmin、Qbbl）は断る（U-10）。EL・rb・qm・hs・db は、別の意味に読んだと知らせる。TL は聞く。
- unit-names：ch・gr・Billion・Trillion は聞く。answer-text：pouce。words-known：z_0。spellings.tsv：doz は知らせる。
- tree-shadow は道具の直し：関所がエンジンに聞く文を、式の文と取り違えていた。

## core の大きさ

549,250 バイト（上限 550,000 のまま）。消した物：to の後の言葉を別に確かめていた所（その言葉だけを打った時の読み手に聞く形にまとめた）、使われない 1 行（ans・定数）、記号の表の空の ins、同じ長い書き方（hasOwnProperty）。
tree.ts の 1 行の決まりを 1 つずつ消して試す道具で、ほかにも試験が落ちない行が見つかったが、例を打つと読めなくなる物（`∫₀¹ exdx`、`2kpi`、`Taylor(…)`）だったので残した。

## 前の記録の訂正

fix-similar-7-231.md に「decided：不合格 0」と書いたが、decided.cjs は決まりの一覧で、それだけを流しても何も試さない。中身は reading-cross.cjs と tree-shadow.cjs が試す。

## 流した試験（12-26〜27、手元）

- check.yml の「The readers of an expression side by side」にある tests/reading の 64 の試験と、still-read・proved・bare-args を全部流した。67 のうち 64 は合格。残りの 3 つ（tree-shadow、words-known、engine-read）は、直してからその 3 つだけを流し直して合格。
- その直し（to の後の `_` の付いた言葉、kmh⁻¹ のかっこ）の後に流し直した物：npm test 590、accepted（12,486、変わった物 0）、read-twice、tree-oracle の unit、gate-quantity（31 組に 1 つ、3,556 組）、test-targetnote231（70）、test-pastegate231（74）：不合格 0。ほかの試験は、この直しの後には流し直していない。
- gate-quantity の全部の組（約 11 万）は流していない。GitHub の全体試験と実機もまだ。
- tests/refactor：基点 e0df0635 でも不合格の物が 16 ある（bars-221 の BV04、given-letters-221 の GL02、failed-not-kept-221、csv-hist-review7、history-review-220、chatgpt-review-221、giac-own-221 の GO13、function-names-221、tree-draw-221、i18n-ids、qc-num、qrf-sets-case、r2-fixes、result-fixes、math3d、typed-before）。基点と数は同じ。直していない。
