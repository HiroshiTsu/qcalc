# よくある英単語がどう読まれるか（QCalc実装4、12-23）

束 oo（7d621c66）の画面で、よくある英単語 243 を「2 単語」の形で 1 つずつ打った（角度はラジアン、設定は初期のまま）。「読み方」は、打っている間に画面に小さく出る行。決めるのはレビュー担当とオーナー。

| | 語の数 | 例 |
|---|---|---|
| ① 意味どおり（単位・数の名前・通貨・日付） | 68 | hundred、dozen、hours、miles、dollars |
| ② 断る（値は出ない） | 76 | two、apples、price、speed、per |
| ③ 答えと、何かの知らせが出る | 33 | energy、money、items |
| **④ 知らせなしに、別の意味で答える** | **64** | sixteen、light、cost、length、students |
| ⑤ NG-96（単位なのに関数と読む。後退） | 2 | second、seconds |

## 読み取れること

- ④ は、1 文字の単位・接頭語・定数（s 秒、t トン、a アール、b バーン、o バイト、e、i、n など）の積に分かれる。打っている間は読み方の行が出るが、＝ の後は何も出ない。
- ④ のうち、関数の名前で始まる語は関数になる：`cost` = cos(t)、`length` = len("gth") = 3、`resistance` = re(sistance)、`distance` は …tan(ce)。`loss` などは単位だけの積。
- ④ のうち、通貨になる語がある：`cars` = cARS（アルゼンチン・ペソの 100 分の 1）、`cats` = cATS。③ の `seats`・`pence`・`eleven` も通貨や外国の単位が混ざる。
- ③ の知らせは「もしかして therm？」のように、別の語をすすめるもの。何と読んだかは言わない。
- ② は「“w” is not a valid variable/function/unit.」のように、分かれた後の 1 文字を言うだけ。語の全体が読めないとは言わない。24 語は「値が足りない」（of、square、average など）。
- 語の中の 1 文字でも単位でないと断り、全部が単位の文字だと答える。結果は偶然で決まる（`fifteen` は断り、`sixteen` は答える）。

## 文の形で打ったもの

| 打った式 | 読み方 | 答え | 知らせ |
|---|---|---|---|
| `sixteen` | second × i × x tonnes × e × e × n | ≈ 7.389 056 098 930 65inx t·s | なし |
| `2 + sixteen` | 2 + (second × i × x tonnes × e × e × n) | ≈ 7.389 056 098 930 65inx t·s + 2 | なし |
| `365.25 light days to ly` | 365.25 link·gram·hectotonne × days | ≈ 0.000 000 776 648 401 653 031 d·ly·g² | なし |
| `light days` | link·gram·hectotonne × day | = 100 d·li·kg² | なし |
| `5 light years` | 5 link·gram·hectotonne × years | = 500 a_j·li·kg² | なし |
| `3 apples + 2 apples` | (3 × (are·picoliter × e seconds)) + (2 × (are·picoliter × e seconds)) | 断る | "p" is not a valid variable/function/unit. |
| `speed of light` | (second × e × e days) × byte × link·gram·hectotonne | 断る | "p" is not a valid variable/function/unit. |
| `10 km per hour` | 10 kilometers × (0 × e) hours | 断る | "p" is not a valid variable/function/unit. |
| `half of 10` | hectare·liter × byte × 10 | 断る | "f" is not a valid variable/function/unit. |
| `price × 2` | (0 × i × SpeedOfLight × e) × 2 | 断る | "pr" is not a valid variable/function/unit. |
| `2 items × 300 yen` | (2 × (i tonnes × e milliseconds)) × (300 JPY) | ≈ 1,630.969 097 075 43i kg·s·¥ | Did you mean "liters" (instead of "items")? |
| `5 sixteen` | 5 × (second × i × x tonnes × e × e × n) | ≈ 36.945 280 494 653 3inx t·s | なし |

## 決めるときの案

1. **3 文字以上の英字だけの語が、単位・定数・関数・自分の名前のどれでもないとき、2 つ以上に分かれるなら断る**（「“sixteen” は読めません。掛け算なら × か空白を入れてください」）。`kWh`・`mAh`・`xy`・`abc` のように今使えている並びに当たるので、残す並びを先に決める必要がある。
2. 答えは出し、いつも「sixteen を s × i × x × t × e × e × n と読みました」と知らせる。後退の心配が少ない。
3. 英語の数の名前（one〜ninety）と、`per`・`of`・`times`・`plus`・`light years` だけを覚える。1 か 2 と組み合わせられる。

## ④ の全部（知らせなしに別の意味）

| 語 | 読み方 | 答え（2 ×） |
|---|---|---|
| one | （出ない） | ≈ 5.436 563 656 918 09n B |
| six | 2 × (second × i × x) | = 2ix s |
| eight | 2 × (e × i gram·hectotonnes) | ≈ 543.656 365 691 809i kg² |
| nine | 2 × (nanoinch × e) | ≈ 0.000 000 005 436 563 656 918 09 in |
| ten | 2 × (tonne × e × n) | ≈ 5.436 563 656 918 09n t |
| fourteen | 2 × (femtobyte·AtomicMassUnit·rontotonne × e × e × n) | ≈2.45396327×10 −59 nB×g |
| sixteen | 2 × (second × i × x tonnes × e × e × n) | ≈ 14.778 112 197 861 3inx t·s |
| seventeen | 2 × (second × even(tonne × e × e × n)) | ≈ 2 × even(7.389 056 098 930 65n t) × s |
| eighteen | 2 × (e × i gram·hectotonnes × e × e × n) | ≈ 4017.107 384 637 53in kg² |
| nineteen | 2 × (nanoinch × e tonnes × e × e × n) | ≈ 0.000 000 040 171 073 846 375 3n t·in |
| zero | 2 × (z × e rontobytes) | ≈ 5.436 563 656 918 09 × 10⁻²⁷ |
| light | 2 link·gram·hectotonnes | = 200 li·kg² |
| earth | 2 × (e are·rontothermies) | ≈ 2.276 180 471 878 47 aJ·m² |
| moon | 2 × (millibyte·byte × n) | = 500 n ​ B |
| sun | 2 × (second·AtomicMassUnit × n) | = 2n s·u |
| mass | 2 milliare·second·seconds | = 2 ma·s² |
| heat | 2 × (hour × e attotonnes) | ≈ 5.436 563 656 918 09 × 10⁻¹⁸ |
| length | 2 × len("gth") | = 6 |
| height | 2 × (hour × e × i gram·hectotonnes) | ≈ 543.656 365 691 809i h·kg² |
| diameter | 2 × (day × i attometers) | = 2i am·d |
| distance | 2 × (day × i seconds × tan((SpeedOfLight × e) radians)) | ≈ 172,800i × tan((814.920 390 890 472 km) /  |
| acceleration | 2 × (acc × e liters × e rontoare·tonnes × i bytes × n) | ≈ 1.477 811 219 786 13 × 10⁻⁵¹ |
| voltage | 2 × (volt·attogram × e) | ≈ 5.436 563 656 918 09 aV·g |
| resistance | 2 × re(second × i seconds × tan((SpeedOfLight × e) radians)) | ≈ −2 × ℑ(tan((814.920 390 890 472 km) / ms)) |
| momentum | 2 × (millibyte·meter × e nanotonne·micrometers) | ≈ 5.436 563 656 918 09 × 10⁻¹⁸ |
| angle | 2 × (ANG·liter × e) | ≈ 5.436 563 656 918 09 L·ANG |
| cost | 2 × cos(tonne·radian) | = 2 × cos(1 t) |
| tax | 2 × (tonne·are × x) | = 2x a·t |
| income | 2 × (inch·centibyte·meter × e) | ≈ 0.001 380 887 168 857 19 B·m² |
| loss | 2 liter·byte·second·seconds | = 2 B·L·s² |
| deposit | 2 × (day × e picobyte·SIT) | ≈ 0.000 002 799 027 185 526 74 bit·s·¥ |
| payment | 2 × (picoare·yoctometer × e nanotonnes) | ≈ 5.436 563 656 918 09 × 10⁻⁴³ |
| cash | 2 centiare·second·hours | = 72 a·s² |
| share | 2 second·hectoares | = 200 a·s |
| age | 2 × (attogram × e) | ≈ 5.436 563 656 918 09 ag |
| students | 2 × (second·tonne·microday × e nanotonne·seconds) | ≈ 0.000 000 000 469 719 099 957 723 t²·s³ |
| books | 2 barn·byte·byte·kiloseconds | = 2000 s·b·B² |
| cars | 2 cARS | ≈ ¥0.002 073 |
| pieces | 2 × (pi × e × SpeedOfLight × e seconds) | ≈ 13,918,407.101 683 8 km |
| children | 2 × (chain × i liter·drams × e × n) | ≈ 0.109 366 263 773 49in dr·m⁴ |
| men | 2 × (meter × e × n) | ≈ 5.436 563 656 918 09n m |
| cats | 2 cATS | ≈ ¥0.2594 |
| dogs | 2 decibyte·gram·seconds | = 0.2 B·g·s |
| eggs | 2 × (e gram·gram·seconds) | ≈ 5.436 563 656 918 09 s·g² |
| bottles | 2 × (barn·byte·tonne·tonne·liter × e seconds) | ≈ 5.436 563 656 918 09 × 10⁻³¹ |
| glass | 2 gram·liter·attosecond·seconds | = 2 ag·L·s² |
| glasses | 2 × (gram·liter·attosecond·second × e seconds) | ≈ 5.436 563 656 918 09 ag·L·s³ |
| bag | 2 barn·attograms | = 2 ag·b |
| bags | 2 barn·attogram·seconds | = 2 ag·s·b |
| steps | 2 × (second·tonne × e picoseconds) | ≈ 0.000 000 000 005 436 563 656 918 09 t·s² |
| kilos | 2 kiloseconds | = 33 min + 20 s |
| plus | 2 picoliter·microseconds | = 2 aL·s |
| minus | 2 minute·microseconds | = 120 ms² |
| by | 2 × (barn × y) | = 2y b |
| equals | 2 × (e quectoAtomicMassUnit·attoliter·seconds) | ≈ 5.436 563 656 918 09 × 10⁻⁴⁸ |
| is | 2 × (i seconds) | = 2i s |
| than | 2 × (thermie·are × n) | = (20,934/25)n MJ·m² |
| many | 2 × (milliare × n × y) | = 2ny ma |
| much | 2 milliAtomicMassUnit·chains | = 0.002 ch·u |
| result | 2 × re(second·microliter·tonne) | = 0.000 002 t·L·s |
| calculate | 2 × (calorie·centiAtomicMassUnit·liter·attotonne × e) | ≈ 377.715 89 fJ²·g²/TPa |
| data | 2 decatonne·ares | = 20 a·t |
| amount | 2 attometer·byte·AtomicMassUnit·nanotonnes | ≈ 3.321 078 14 × 10⁻⁴⁵ |
| size | 2 × (second × i × z × e) | ≈ 5.436 563 656 918 09iz s |

## ③ の全部（答えと知らせ）

| 語 | 読み方 | 知らせ |
|---|---|---|
| three | 2 × (thermie × re(e)) | Did you mean "therm" (instead of "three")? |
| eleven | 2 × (e BGN × e × n) | Did you mean "element" (instead of "eleven")? |
| thirteen | 2 × (thermie × i rontotonnes × e × e × n) | To avoid division by zero, the following must be true: n != 0. |
| thirty | 2 × (thermie × i rontotonnes × y) | To avoid division by zero, the following must be true: y != 0. |
| third | 2 × (thermie × i rods) | Did you mean "therm" (instead of "third")? |
| double | 2 × (decibyte·microbarn·liter × e) | Did you mean "ruble" (instead of "double")? |
| sound | 2 second·byte·AtomicMassUnit·nanodays | Did you mean "round" (instead of "sound")? |
| energy | 2 × (e nanoergs × y) | Did you mean "b_energy" (instead of "energy")? |
| density | 2 × (day × e nSIT × y) | Did you mean "identity" (instead of "density")? |
| depth | 2 × (day × e picothermies) | Did you mean "zepto" (instead of "depth")? |
| radius | 2 × (radian × i microseconds) | Did you mean "radians" (instead of "radius")? |
| interest | 2 × int(e × re(second·tonne)) | Did you mean "ttest" (instead of "erest")? |
| loan | 2 × (liter·byte·are × n) | Did you mean "load" (instead of "loan")? |
| budget | 2 × (bushel·decigram × e tonnes) | Did you mean "bitget" (instead of "budget")? |
| balance | 2 × (barn·attoliter·are × n × SpeedOfLight × e) | To avoid division by zero, the following must be true: n != 0. |
| money | 2 × (millibyte × n × e × y) | Did you mean "month" (instead of "money")? |
| sale | 2 × (second·attoliter × e) | Did you mean "save" (instead of "sale")? |
| ratio | 2 × (rontoare·tonne × i bytes) | Did you mean "atto" (instead of "ratio")? |
| decade | 2 × (decaday × e) | Did you mean "decare" (instead of "decade")? |
| items | 2 × (i tonnes × e milliseconds) | Did you mean "liters" (instead of "items")? |
| boxes | 2 × (barn·byte × x × e seconds) | Did you mean "moles" (instead of "boxes")? |
| pages | 2 × (picoare·gram × e seconds) | Did you mean "ares" (instead of "pages")? |
| spoon | 2 × (second·picobyte·byte × n) | Did you mean "s_ton" (instead of "spoon")? |
| plate | 2 × (turn·tonne × e) | Did you mean "planet" (instead of "plate")? |
| rooms | 2 rontobyte·byte·milliseconds | Did you mean "roods" (instead of "rooms")? |
| seats | 2 × (second × e ATS) | Did you mean "statΩ" (instead of "seats")? |
| squared | 2 × square(day) | Did you mean "square" (instead of "squared")? |
| cubed | 2 × cube(day) | Did you mean "cube" (instead of "cubed")? |
| pence | 2 × (PEN × SpeedOfLight × e) | Did you mean "pouce" (instead of "pence")? |
| grade | 2 × (gradian·day × e) | Did you mean "trace" (instead of "grade")? |
| marks | 2 × (milliare × rk(second)) | Did you mean "yards" (instead of "marks")? |
| test | 2 × (tonne × e second·tonnes) | Did you mean "ttest" (instead of "test")? |
| level | 2 × (BGN × e liters) | Did you mean "even" (instead of "level")? |

## ② 断る語

two four five seven twelve fifteen twenty forty fifty half quarter pair triple speed gravity weight force power work volume area width perimeter velocity pressure temperature current charge frequency wavelength torque price total tip sum average discount rate salary profit value date time century apple apples people person women tickets times divided over of and or not per from square cube root what how answer solve find convert file error count number max mean median mode

## ① 意味どおりの語

hundred thousand million billion trillion dozen percent day days week weeks month months year years hour hours minute minutes today tomorrow yesterday now words cups feet foot inch inches yard yards mile miles meter meters metre litre liter liters gallon gallons pound pounds ounce ounces ton tons gram grams kilo acre acres knot knots celsius fahrenheit kelvin dollar dollars euro euros yen cents bytes bits score points min
