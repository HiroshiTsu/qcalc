# 「%」の前の空白：言語ごとに 1 つの書き方（feature/next-40b、QCalc実装2、2026-12-27）

2.3.2 向け。文と、答えの見せ方だけ。**計算の値・エンジンへ渡す式・記録する値は変えていない。**

## 決まり
| 言語 | 書き方 | 根拠 |
|---|---|---|
| ドイツ語・フランス語 | 5 %（空白あり） | CLDR（Android・Chrome の数の書き方と同じ） |
| スペイン語 | 5 %（空白あり） | RAE の「Diccionario panhispánico de dudas」の porcentajes・símbolo：空白を入れる。CLDR も es は空白あり。中南米の es-419・es-MX は CLDR では空白なしだが、RAE の決まりは中南米も含むので、スペイン語は 1 つにした |
| 英語・日本語・イタリア語・インドネシア語・韓国語・繁体字中国語 | 5%（空白なし） | CLDR |
| ポルトガル語（ブラジル） | 5%（空白なし） | CLDR と、ブラジル上院の文章の手引き（4%、55%）・Ipea の手引き |

- **打つ物**（`15% von 200`、`50%²`、道具の欄の例）は、どの言語も空白なし。式の書き方で、文の決まりではない。
- 空白は、これまでと同じ普通の空白。改行しない空白（CLDR は U+00A0）にはしていない：コピーした値を変えないため。

## 直し方
- 答え：「' %'」を手で付けていた 40 行を、`QC.PCT`（qc-one.js の `QC.percentSign(言語)`）に。お金・換算・図形・統計・IT・CAD の道具と、つまみの「%」。
- 文：英語 63・日本語 55。ほかの 8 言語の文は 40 番と 40b でそろっていた（打つ例 1 つだけ）。
- 説明書：英語・日本語ほか 7 言語の 42 行。
- 道具の欄の例：「95 %」を「95%」に 19 行（どちらを打っても同じに読む）。

## 同じまざりを見つける試験
`tests/refactor/percent-sign.cjs`（check.yml に足した）：10 言語の文 75,118、説明書 16,140 行、スクリプト 81 本。①決まりが Node の Intl（CLDR）と同じか ②③文と説明書 ④手で付けた「%」が無いか。**直す前の木では 216 件で落ちる。**

## 値が変わっていないこと
お金の道具 10,613 件と割り勘 1,345 件の元の答えは書きかえず、「%」の前の空白だけを読み替えて比べた（tests/lib/percent-rule.cjs、理由 W41：読み替えた物 3,686 件と 192 件）。式（expr）と正確な値（exact）は読み替えない。**違い 0。**

## 試験（流したものだけ）
- 短い検査：合流だけの木（e97ab228 と 69edf6a7 を入れた所）で、check.yml の 53 段がすべて合格。「%」を入れた後は 52 段のうち型の数え 2 段（types・types-guard）で落ち、型の定義を足して直した。最後の流し直しの結果は feature-more-2b-231.md。
- 画面：unitdiff210・pnlfee210・roundedvalues210・emb200・mgmt200・sys200・prac200・prob200・ml200・nt200・num200・code200・mgd200・testd200・review5tools210・similar5-231・itmath200・priceexact210・nonfinite200・loan210・itfix200・moneytables210 が合格。期待値の「%」の前の空白を 23 本で変えた（理由は上の決まり）。
- 試験の待ち方を 2 本（roundedvalues210・review5tools210）で直した：履歴は 300 ミリ秒後に書かれ、混んだ機械では 567 ミリ秒かかった。固定の 400・700 ミリ秒でなく、書かれるまで待つ（合流だけの木でも同じ 2 か所で落ちていた。製品の誤りではない）。
- 流していない・終わっていない物：langinput210（420 秒で時間切れ）、itlast200（つなぐ先の番号違いで始まっていない）、ratchet-guard の全部、mutate-core、全体試験、20 万桁、実機。

## 残した物
- 履歴に残っている前の版の行は、書いた時のまま（「25 %」）。直すと、保存した物を書きかえることになる。
- 答えを入力欄に入れる時の「33.333 %」は、式なので触っていない。
- 計算画面の答え（`1/8 to %` → 12.5%）は、数式の書き方として、どの言語も空白なし。文の決まりを式に広げるかは別の判断。

## 前・後・理由（文。理由はどれも「この言語は空白なし」）

### 英語（63 文）

| 番号 | 前 | 後 | 個数 |
|---|---|---|---|
| b0577c | {0} a month at {1} %: after 30 yea… | {0} a month at {1}%: after 30 yea… | 1 |
| 3a4a82 | …er, knuckle radius = 6 % of the diamet… | …er, knuckle radius = 6% of the diamet… | 1 |
| c81aab | After shrinking {0} % | After shrinking {0}% | 1 |
| 7df2e8 | … must be from 0 to 100 % | … must be from 0 to 100% | 1 |
| 7d15b7 | …ss per {1} (under 0.01 %) | …ss per {1} (under 0.01%) | 1 |
| f31775 | …ess per {1} (about {2} %) | …ess per {1} (about {2}%) | 1 |
| 7641ec | {0} less per {1} ({2} %) | {0} less per {1} ({2}%) | 1 |
| 9d6437 | 30,000,000 at 1 % for 35 years | 30,000,000 at 1% for 35 years | 1 |
| 4692e9 | 2,000,000 at 3 % for 5 years | 2,000,000 at 3% for 5 years | 1 |
| 28d168 | … must be from 0 to 100 % | … must be from 0 to 100% | 1 |
| f12a77 | 30,000 a month, 3 %, 20 years | 30,000 a month, 3%, 20 years | 1 |
| 87f417 | 1,000,000 at 5 % for 10 years | 1,000,000 at 5% for 10 years | 1 |
| b770b5 | Fees 0.1 %, tax-free | Fees 0.1%, tax-free | 1 |
| 9d56df | …ounded down (at 20.315 %, the income t… | …ounded down (at 20.315%, the income t… | 3 |
| 3cfa5a | …is trade alone (20.315 %: Japan\'s rat… | …is trade alone (20.315%: Japan\'s rat… | 3 |
| 7bee26 | …in % must be below 100 % | …in % must be below 100% | 1 |
| 316e44 | … must be from 0 to 100 % | … must be from 0 to 100% | 1 |
| 36c3b7 | 15.315 % and 5 % of th… | 15.315% and 5% of th… | 2 |
| a1c199 | {0} % of the profit… | {0}% of the profit… | 1 |
| 833287 | … must be from 0 to 100 % | … must be from 0 to 100% | 1 |
| 43bd9f | on the line ({0} %): any loss me… | on the line ({0}%): any loss me… | 1 |
| bc584d | the line: {0} % | the line: {0}% | 1 |
| b9bf0a | {0} % from now | {0}% from now | 1 |
| e430df | 3,000,000, 1 %, 1000 → stop … | 3,000,000, 1%, 1000 → stop … | 1 |
| f4af5f | … must be from 0 to 100 % | … must be from 0 to 100% | 1 |
| 444bca | {0} % of the capita… | {0}% of the capita… | 1 |
| 54729a | …00 + 30,000 a month, 5 %, 20 years | …00 + 30,000 a month, 5%, 20 years | 1 |
| 815cec | …st be from −100 to 100 % | …st be from −100 to 100% | 1 |
| 00a8ef | 3,000,000 at 2.8 % for 30 days | 3,000,000 at 2.8% for 30 days | 1 |
| b4754f | Lending fee 1.1 %, 2,500,000, 1… | Lending fee 1.1%, 2,500,000, 1… | 1 |
| ebcacc | … must be from 0 to 100 % | … must be from 0 to 100% | 1 |
| b94b9c | … makes the period 0.19 % longer, 30° 1… | … makes the period 0.19% longer, 30° 1… | 3 |
| c060ab | …d length {0} bits: {1} %) | …d length {0} bits: {1}%) | 1 |
| c89916 | … bits; compression {2} %) | … bits; compression {2}%) | 1 |
| 7e3054 | …{0} → {1} letters, {2} %) | …{0} → {1} letters, {2}%) | 1 |
| dd7254 | …ay be off by about 2–4 % at most (the … | …ay be off by about 2–4% at most (the … | 3 |
| 7ff1ba | …200 … 921600 baud · ±2 % | …200 … 921600 baud · ±2% | 1 |
| 9fa2ae | ✓ within ±1 % · △ within ±2… | ✓ within ±1% · △ within ±2… | 2 |
| a10280 | …r a step it reaches 63 % in about 1/α … | …r a step it reaches 63% in about 1/α … | 1 |
| f667fc | Rise time (10 → 90 %) | Rise time (10 → 90%) | 1 |
| 058ad4 | Settling time (±2 %) | Settling time (±2%) | 1 |
| 0cac3c | … the service level (95 %: 1.645). | … the service level (95%: 1.645). | 1 |
| 53c29c | …e tax rules of the 200 % method (the g… | …e tax rules of the 200% method (the g… | 1 |
| 9f6c1c | …s: current ratio ◎ 200 % or more, ○ 10… | …s: current ratio ◎ 200% or more, ○ 10… | 3 |
| 103b8b | …k(k − 1)/2N); about 50 % at k ≈ 1.18 √… | …k(k − 1)/2N); about 50% at k ≈ 1.18 √… | 1 |
| 793e95 | … in 2^{1}: P ≈ {2}; 50 % at about {3} … | … in 2^{1}: P ≈ {2}; 50% at about {3} … | 1 |
| 254ef3 | …}, 1024^{0} = {2}: {3} % more | …}, 1024^{0} = {2}: {3}% more | 1 |
| 116565 | …the storage (2:1 or 50 %, optional) | …the storage (2:1 or 50%, optional) | 1 |
| f6a46d | {0}: from 0 to 100 % | {0}: from 0 to 100% | 1 |
| ec700e | Compression: 2:1 or 50 % (the size aft… | Compression: 2:1 or 50% (the size aft… | 1 |
| 0a6c1c | Availability (99.95 %) or downtime … | Availability (99.95%) or downtime … | 1 |
| 307701 | …eries) multiply: 99.99 % × 99.95 % × 9… | …eries) multiply: 99.99% × 99.95% × 9… | 4 |
| 89da2b | Servers, waiting ≤ 5 % | Servers, waiting ≤ 5% | 1 |
| e07d15 | {0}: between 0 and 100 % | {0}: between 0 and 100% | 1 |
| 41f2d1 | A test (1 % ill) | A test (1% ill) | 1 |
| 31d6a9 | …ect rate from 0 to 100 % | …ect rate from 0 to 100% | 1 |
| 2f3aab | Pa at {0} %: {1} | Pa at {0}%: {1} | 1 |
| 0d5ca3 | … and cycles a line (40 % 4), or the CP… | … and cycles a line (40% 4), or the CP… | 1 |
| 8ea81f | …ios add up to {0} (100 % needed) | …ios add up to {0} (100% needed) | 1 |
| dfc3c3 | …fficiency: at most 100 % | …fficiency: at most 100% | 1 |
| cf2c03 | …cond ÷ speed. Near 100 % the waits gro… | …cond ÷ speed. Near 100% the waits gro… | 1 |
| 5ea502 | Over 100 %: the line can… | Over 100%: the line can… | 1 |
| f7591e | Y Y Y: 20 % off⏎Y N Y: 1… | Y Y Y: 20% off⏎Y N Y: 1… | 4 |

### 日本語（55 文）

| 番号 | 前 | 後 | 個数 |
|---|---|---|---|
| b0577c | 毎月 {0}・年 {1} %：30 年後に {2}（入れ… | 毎月 {0}・年 {1}%：30 年後に {2}（入れ… | 1 |
| 3a4a82 | …径 = 直径、ナックルの半径 = 直径の 6 %）。 | …径 = 直径、ナックルの半径 = 直径の 6%）。 | 1 |
| c81aab | 収縮 {0} % のあとの体積 | 収縮 {0}% のあとの体積 | 1 |
| c81aab | 収縮 {0} % のあとの体積 | 収縮 {0}% のあとの体積 | 1 |
| 7df2e8 | 割引は 0〜100 % にしてください | 割引は 0〜100% にしてください | 1 |
| 7d15b7 | {1}あたり {0}安い（0.01 % 未満） | {1}あたり {0}安い（0.01% 未満） | 1 |
| f31775 | {1}あたり {0}安い（約 {2} %） | {1}あたり {0}安い（約 {2}%） | 1 |
| 7641ec | {1}あたり {0}安い（{2} %） | {1}あたり {0}安い（{2}%） | 1 |
| 28d168 | 年利は 0〜100 % にしてください | 年利は 0〜100% にしてください | 1 |
| 9d56df | …かり、1 円未満は切り捨てです（20.315 % のときは、証券会社の源泉徴… | …かり、1 円未満は切り捨てです（20.315% のときは、証券会社の源泉徴… | 3 |
| 3cfa5a | …：税はこの取引だけで計算します（20.315 % は上場株式の税率で、15.… | …：税はこの取引だけで計算します（20.315% は上場株式の税率で、15.… | 3 |
| 7bee26 | 割合の手数料は 100 % 未満にしてください | 割合の手数料は 100% 未満にしてください | 1 |
| 316e44 | 税率は 0〜100 % にしてください | 税率は 0〜100% にしてください | 1 |
| 36c3b7 | 利益の 15.315 % と 5 %（それぞれ切り捨… | 利益の 15.315% と 5%（それぞれ切り捨… | 2 |
| a1c199 | 利益の {0} %（切り捨て） | 利益の {0}%（切り捨て） | 1 |
| 833287 | 追証のラインは 0〜100 % にしてください | 追証のラインは 0〜100% にしてください | 1 |
| 43bd9f | ライン上（{0} %）：損失が出ると追証 | ライン上（{0}%）：損失が出ると追証 | 1 |
| bc584d | ライン {0} % | ライン {0}% | 1 |
| b9bf0a | 現在値から {0} % | 現在値から {0}% | 1 |
| f4af5f | 許す損失は 0〜100 % にしてください | 許す損失は 0〜100% にしてください | 1 |
| 444bca | 資金の {0} % | 資金の {0}% | 1 |
| 815cec | 年利回りは −100〜100 % にしてください | 年利回りは −100〜100% にしてください | 1 |
| ebcacc | 年率は 0〜100 % にしてください | 年率は 0〜100% にしてください | 1 |
| b94b9c | …n θ ≈ θ）。10° で周期は 0.19 %、30° で 1.7 %、6… | …n θ ≈ θ）。10° で周期は 0.19%、30° で 1.7%、6… | 3 |
| c060ab | （固定長 {0} ビットの {1} %） | （固定長 {0} ビットの {1}%） | 1 |
| c89916 | …（固定長なら {1} ビット、圧縮率 {2} %） | …（固定長なら {1} ビット、圧縮率 {2}%） | 1 |
| 7e3054 | （{0} → {1} 文字、{2} %） | （{0} → {1} 文字、{2}%） | 1 |
| dd7254 | …ます。両端合わせたずれの許容はおよそ 2〜4 %（受信側は 10 ビットそれ… | …ます。両端合わせたずれの許容はおよそ 2〜4%（受信側は 10 ビットそれ… | 3 |
| 7ff1ba | 1200 … 921600 · ±2 % | 1200 … 921600 · ±2% | 1 |
| 9fa2ae | ✓ ±1 % 以内・△ ±2 % 以内・… | ✓ ±1% 以内・△ ±2% 以内・… | 2 |
| a10280 | …])。ステップのあと約 1/α 標本で 63 % に達し（時定数 τ = −… | …])。ステップのあと約 1/α 標本で 63% に達し（時定数 τ = −… | 1 |
| f667fc | 立ち上がり時間（10 → 90 %） | 立ち上がり時間（10 → 90%） | 1 |
| 058ad4 | 整定時間（±2 %） | 整定時間（±2%） | 1 |
| 0cac3c | … × √調達期間（k はサービス率から、95 % なら 1.645）。 | … × √調達期間（k はサービス率から、95% なら 1.645）。 | 1 |
| 53c29c | …最後の年は残存価額まで。日本の税法の 200 % 定率法の決まり（保証率、改… | …最後の年は残存価額まで。日本の税法の 200% 定率法の決まり（保証率、改… | 1 |
| 9f6c1c | 目安：流動比率 ◎ 200 % 以上・○ 100 % 以上… | 目安：流動比率 ◎ 200% 以上・○ 100% 以上… | 3 |
| 103b8b | …/2N)、k ≈ 1.18 √N で約 50 %。 | …/2N)、k ≈ 1.18 √N で約 50%。 | 1 |
| 793e95 | … 件：P ≈ {2}、約 {3} 件で 50 % | … 件：P ≈ {2}、約 {3} 件で 50% | 1 |
| 254ef3 | …{1}、1024^{0} = {2}：{3} % 多い | …{1}、1024^{0} = {2}：{3}% 多い | 1 |
| 116565 | 保存先での圧縮（2:1 か 50 %、なくてもよい） | 保存先での圧縮（2:1 か 50%、なくてもよい） | 1 |
| f6a46d | {0}：0〜100 % です | {0}：0〜100% です | 1 |
| ec700e | 圧縮：2:1 か 50 %（圧縮後の大きさ） | 圧縮：2:1 か 50%（圧縮後の大きさ） | 1 |
| 0a6c1c | 稼働率（99.95 %）か停止時間（4 h / 年… | 稼働率（99.95%）か停止時間（4 h / 年… | 1 |
| 307701 | …要のあるサービス（直列）は掛け算：99.99 % × 99.95 % × 9… | …要のあるサービス（直列）は掛け算：99.99% × 99.95% × 9… | 4 |
| 89da2b | サーバー、待つ確率 5 % 以下 | サーバー、待つ確率 5% 以下 | 1 |
| e07d15 | {0}：0〜100 % の間です | {0}：0〜100% の間です | 1 |
| 41f2d1 | 検査（1 % が病気） | 検査（1% が病気） | 1 |
| 31d6a9 | 不良率は 0〜100 % です | 不良率は 0〜100% です | 1 |
| 2f3aab | {0} % での Pa：{1} | {0}% での Pa：{1} | 1 |
| 0d5ca3 | 命令の割合とサイクル数（1 行に 40 % 4 など）、または CPI… | 命令の割合とサイクル数（1 行に 40% 4 など）、または CPI… | 1 |
| 8ea81f | 割合の合計が {0} です（100 % にしてください） | 割合の合計が {0} です（100% にしてください） | 1 |
| dfc3c3 | 伝送効率は 100 % 以下です | 伝送効率は 100% 以下です | 1 |
| cf2c03 | …× 1 秒あたりの件数 ÷ 回線速度。100 % に近いほど待ちが延びます（… | …× 1 秒あたりの件数 ÷ 回線速度。100% に近いほど待ちが延びます（… | 1 |
| 5ea502 | 100 % 以上：回線で送りきれません… | 100% 以上：回線で送りきれません… | 1 |
| f7591e | Y Y Y: 20 % 引き⏎Y N Y: 10… | Y Y Y: 20% 引き⏎Y N Y: 10… | 4 |

### 説明書

| 言語 | 行 | 前 | 後 |
|---|---|---|---|
| en | 609 | …:example: 30 of 120 → 25 %. From 80 to 100 → u… | …:example: 30 of 120 → 25%. From 80 to 100 → u… |
| en | 615 | … (59.6 and 49.8 per 100 g, 16.4 % less)… | … (59.6 and 49.8 per 100 g, 16.4% less)… |
| en | 629 | …ith an example (30,000,000 at 1 % for 35 years)… | …ith an example (30,000,000 at 1% for 35 years)… |
| en | 630 | …:example: 30,000,000 at 1 % for 35 years (equal… | …:example: 30,000,000 at 1% for 35 years (equal… |
| en | 632 | …:mistake: Typing 0.01 for 1 % gives 0.01 %. Type … | …:mistake: Typing 0.01 for 1% gives 0.01%. Type t… |
| en | 637 | …:example: 30,000 a month, 3 %, 20 years → 9,849,0… | …:example: 30,000 a month, 3%, 20 years → 9,849,0… |
| en | 651 | …count]]. The tax rate is 20.315 % (Japan's) unless yo… | …count]]. The tax rate is 20.315% (Japan's) unless yo… |
| en | 654 | … on this trade alone. At 20.315 %, the income taxes (… | … on this trade alone. At 20.315%, the income taxes (… |
| en | 671 | …e line of the margin call is 20 % unless you type ano… | …e line of the margin call is 20% unless you type ano… |
| en | 672 | …bought at 1000, now 900 → 23.33 %, margin call at 866… | …bought at 1000, now 900 → 23.33%, margin call at 866… |
| en | 685 | …:example: 3,000,000 capital, 1 %, buy at 1000, stop … | …:example: 3,000,000 capital, 1%, buy at 1000, stop … |
| en | 693 | … EPS 150, BPS 1600 → yield 3.00 %, PER 13.33 ×, PBR 1… | … EPS 150, BPS 1600 → yield 3.00%, PER 13.33 ×, PBR 1… |
| en | 694 | …→ 1,800,000 in 6 years → +10.29 % a year… | …→ 1,800,000 in 6 years → +10.29% a year… |
| en | 701 | …:example: 3,000,000 at 2.8 % for 30 days → 6,904… | …:example: 3,000,000 at 2.8% for 30 days → 6,904… |
| en | 1210 | … (single precision is already 2 % off), and the examp… | … (single precision is already 2% off), and the examp… |
| en | 1243 | …:example: A test with 1 % ill, 90 % found and… | …:example: A test with 1% ill, 90% found and … |
| en | 1280 | …nets using 836 addresses; 99.95 % availability is 4 h… | …nets using 836 addresses; 99.95% availability is 4 h… |
| en | 1295 | …115200 baud: an error of −3.549 % (too large); a 1 kH… | …115200 baud: an error of −3.549% (too large); a 1 kH… |
| ja | 263 | …の間の % は割り算の余りです：`5%3` = 2。3 の 5 % は × を付けます：`5% × 3` … | …の間の % は割り算の余りです：`5%3` = 2。3 の 5% は × を付けます：`5% × 3` … |
| ja | 610 | …:example: 120 のうち 30 → 25 %。80 から 100 へ → 25 % … | …:example: 120 のうち 30 → 25%。80 から 100 へ → 25% 増… |
| ja | 616 | …い（100 g あたり 59.6 円と 49.8 円、16.4 % 安い）… | …い（100 g あたり 59.6 円と 49.8 円、16.4% 安い）… |
| ja | 633 | …ake: 年利に「1%」でなく「0.01」と入れると、0.01 % になります。% の数を入れます。… | …ake: 年利に「1%」でなく「0.01」と入れると、0.01% になります。% の数を入れます。… |
| ja | 652 | …課税（NISA）]] を選びます。税率の初期値は 20.315 % で、変えられます。… | …課税（NISA）]] を選びます。税率の初期値は 20.315% で、変えられます。… |
| ja | 655 | …:note: 税はこの取引だけで計算します。20.315 % のときは、証券会社の源泉徴収と同じく、… | …:note: 税はこの取引だけで計算します。20.315% のときは、証券会社の源泉徴収と同じく、… |
| ja | 672 | …:step: 追証のラインの初期値は 20 % で、変えられます。… | …:step: 追証のラインの初期値は 20% で、変えられます。… |
| ja | 673 | …3000 株を買建・現在値 900 円 → 維持率 23.33 %、追証の株価 866.67 円（現在値か… | …3000 株を買建・現在値 900 円 → 維持率 23.33%、追証の株価 866.67 円（現在値か… |
| ja | 694 | …S 150 円・BPS 1600 円 → 配当利回り 3.00 %、PER 13.33 倍、PBR 1.2… | …S 150 円・BPS 1600 円 → 配当利回り 3.00%、PER 13.33 倍、PBR 1.2… |
| ja | 695 | …00 万円が 6 年で 180 万円 → 年平均 +10.29 %… | …00 万円が 6 年で 180 万円 → 年平均 +10.29%… |
| ja | 1212 | … − √1000000 は桁落ちで桁が減り（単精度ではもう 2 % ずれる）、例の「式を変える」なら桁が残… | … − √1000000 は桁落ちで桁が減り（単精度ではもう 2% ずれる）、例の「式を変える」なら桁が残… |
| ja | 1245 | …:example: 1 % が病気、見つける率 90 %、誤って陽… | …:example: 1% が病気、見つける率 90%、誤って陽性… |
| ja | 1282 | …）：4 つのサブネットで 836 アドレス。稼働率 99.95 % は、1 年に 4 時間 22 分 48… | …）：4 つのサブネットで 836 アドレス。稼働率 99.95% は、1 年に 4 時間 22 分 48… |
| ja | 1297 | … 16 MHz で 115200 baud：誤差 −3.549 %（大きすぎ）。16 MHz で 1 kH… | … 16 MHz で 115200 baud：誤差 −3.549%（大きすぎ）。16 MHz で 1 kH… |
| it | 651 | …ount]]. L'aliquota è del 20,315 % (quella del Giappon… | …ount]]. L'aliquota è del 20,315% (quella del Giappon… |
| it | 671 | …el richiamo dei margini è il 20 % a meno che non ne s… | …el richiamo dei margini è il 20% a meno che non ne s… |
| it | 1295 | …5200 baud: un errore del −3,549 % (troppo grande); un… | …5200 baud: un errore del −3,549% (troppo grande); un… |
| pt-BR | 615 | …to (59,6 e 49,8 por 100 g, 16,4 % a menos)… | …to (59,6 e 49,8 por 100 g, 16,4% a menos)… |
| pt-BR | 651 | …count]]. A alíquota é de 20,315 % (a do Japão), a men… | …count]]. A alíquota é de 20,315% (a do Japão), a men… |
| pt-BR | 672 | …mada de margem em 866,67 (−3,70 % a partir de agora)… | …mada de margem em 866,67 (−3,70% a partir de agora)… |
| pt-BR | 1295 | … 115200 baud: um erro de −3,549 % (grande demais); um… | … 115200 baud: um erro de −3,549% (grande demais); um… |
| id | 651 | …ccount]]. Tarif pajaknya 20,315 % (tarif Jepang) kecu… | …ccount]]. Tarif pajaknya 20,315% (tarif Jepang) kecu… |
| id | 1295 | …z dan 115200 baud: galat −3,549 % (terlalu besar); ti… | …z dan 115200 baud: galat −3,549% (terlalu besar); ti… |
| ko | 1294 | …16 MHz에서 115200 baud: 오차 −3.549 %(너무 큼). 16 MHz에서 1 k… | …16 MHz에서 115200 baud: 오차 −3.549%(너무 큼). 16 MHz에서 1 k… |

### 答え（例）

| 場所 | 言語 | 前 | 後 |
|---|---|---|---|
| 割合「30 は 120 の」 | 日本語 | 25 % | 25% |
| 同じ | ドイツ語 | 25 % | 25 %（同じ） |
| ボーレートの誤差 | 英語 | −3.549 % | −3.549% |
| 3D の「見え方」のつまみ | ドイツ・スペイン・フランス語 | 80% | 80 % |
