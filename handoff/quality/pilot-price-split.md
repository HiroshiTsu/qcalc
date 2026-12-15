# パイロット：値段・割り勘を .ts の core に移す（refactor/pilot-price-split）

- 担当：Claude（開発チャット「QCalc実装」）。指示：レビュー担当 12-15 12:38（D-042、D-044〜D-046）。
- 基点：integration/2.0.1-codex の 2b7fb4f。
- 対象：app/assets/app.js の値段（openPriceTool）と割り勘（openSplitTool、splitExact）、数の読み方（boxNum とその周り）、新しい core（.ts と、tsc から作る .js）、試験（tests/refactor/）、型チェックと CI の準備（tsconfig.json、package.json、.github/workflows/check.yml）。
- 目的：設計（refactor-design 第 6 版）の手順が、1 つの道具で回るかを確かめる。網を先に作り、移すだけのコミットと動きを変えるコミットを分ける。
- 守ること：20 万桁、精度、10 言語、Pro の境目、保存の互換。core で JavaScript の Number にして精度を落とさない。文法は今の水準（`?.`・`??`・`#` なし）。GitHub の設定は触らない（ファイルを置くだけ）。
- 状態：移すだけ（refactor/pilot-price-split、301c924）、動きを変える直し（fix/pilot-price-split-reading、53fc73d）、ChatGPT の独立レビューへの直し（同じブランチ、29be52a〜aaa2803、下の「ChatGPT の独立レビュー」）まで済み。fix/ は refactor/ の上にある。担当はこの 2 つのブランチの統合（指示役）まで持ち、統合の後に解除する。

## 進み具合（新しい順）

| 日時 | コミット | 内容 | 試験 |
|---|---|---|---|
| 12-15 | （fix/pilot-price-split-reading、この記録と同じ） | **動きを変える**：値段・割り勘の欄を 3 つの答えで読み（QalcCore.numbers.readAmount：空欄・数・数でない）、全部の桁を 10 進の文字のまま計算する（QalcCore.shop の price・split・splitExact が 10 進の文字を受けて返す）。表示は fmtDigitsDec（10 進の文字から、Number を通さない）。直すのは P1〜P3（下の意図した変更と記録）。網に --out（今の答えを別のファイルに書く）を足した | 網：基準と 70 件が違い、70 件とも意図した変更 I1・I2 に当たることを 1 件ずつ分類して確かめてから基準を書き直した（1,329/1,329）。単体 19/19、型チェック 0、check:core 同じ、check6-strict 17/17、vm の 5 本、ブラウザ（dev_server 8891）6 本 36 項目、precision.sh（20 万桁）合格、precision.py 6 群合格 |
| 12-15 | 301c924 | **移すだけ**：app.js の boxNum・decOf・exprNum・exprIn は core を呼ぶだけに、exactDec・roundExact・unitsValue・roundFn は core へ（値段だけが使っていた）、値段の計算と式は QalcCore.shop.price、割り勘は QalcCore.shop.split と splitExact（言葉・表示の桁・履歴に残す値は app.js のまま）。お金は写し coreMoney()（{ dec }）で渡す。index.html は app.js の前に qalc-core.js を読む。試験の道具：check6-strict は木に qalc-core.js があれば読む、math3d.cjs の M02 は qalc-core.js が間にあってよい、apk.py に新しい並び | 網 1,329/1,329 同じ（移す前と同じ基準）、check6-strict 17/17、tests/phase3/storage.cjs・tests/stats/quantile-check.cjs・tests/state-gen/generation.cjs・tests/phase1/bridge.cjs・tests/refactor/math3d.cjs 全部合格、ブラウザ（dev_server 8890、実エンジン x86）：値段・割り勘・お金の 6 本 36 項目と、数の欄を使うほかの道具の 18 本 125 項目（下の表）、型チェック 0、単体 14/14、check:core 同じ |
| 12-15 | fee3d81 | **道具**：core/src（numbers.ts、shop.ts。app.js から写しただけで、まだ使わない）、単体の試験 14 本、tsconfig.json（strict、erasableSyntaxOnly）、package.json（typescript 6.0.3、@types/node 22.20.8 を版まで固定）と package-lock.json、core/build-core.mjs（tsc → window.QalcCore の 1 つのふつうの script、文法の水準、--check）、app/assets/qalc-core.js、.github/workflows/check.yml | 型チェック 0、単体 14/14、check:core 同じ、網 1,329/1,329、check6-strict 17/17 |
| 12-15 | 970ca8d | 網：tests/refactor/price-split.cjs と基準の答え price-split.golden.json（1,329 件）、index.html の script の並びを読む tests/lib/page-scripts.cjs | 2b7fb4f のコードで記録し、もう一度流して 1,329/1,329 同じ・終了コード 0（0.8 秒） |
| 12-15 | f5be83a | 設計の見直し 5 件（[design-review-impl-20261215.md](design-review-impl-20261215.md)） | コードを読んだ・Node で 1 件確かめた |

## ChatGPT の独立レビュー（12-15、handoff/reviews/chatgpt-20261215-refactor-review/）への対応

指示：レビュー担当 12-15 13:37（条件付き承認。ほかの道具に広げるのは下を直してから。fix/pilot-price-split-reading の続きで、この順に）。各指摘の詳しい記録は下の「指摘ごとの記録」。

| 日時 | コミット | 内容 | 試験 |
|---|---|---|---|
| 12-15 | 31eed1b | 試験の不具合：網の時間帯を試験の中で日本時間に固定（GitHub Actions の check が UTC で保存の 7 件を落とした。下の記録 CI-TZ） | 前の page-vm は TZ=UTC で 7 件違う（CI と同じ）。直した後は 4 つの時間帯で網 1,345 件 全部同じ。TZ=UTC で CI の全部の段と Node の試験 5 本が合格 |
| 12-15 | aaa2803 | 【1】QRF-01 の続き：「m × 10^e」で表示した長い値を丸めたとき（25 桁の値段を有効 2 桁で「1.4 × 10^24」）も「≈」。読めない表示は値と同じと言えないので「≈」（この記録を書くときに見つけた） | 網 1,345 件 全部同じ（足した 4 件 A3、丸めた 2 件は直す前のコードで落ちる）、大きさの試験 660 項目（履歴に残す確かめを全部の大きさに）、check6-strict |
| 12-15 | 4b1652f | 【3】CI に突然変異の試験 | （GitHub では未実施） |
| 12-15 | d8ed446 | 【2】QRF-06 の続き：分数（Fraction）と 10 進（Dec）も確かめた型にした。frac・dec だけが作る（分母は正、指数は整数）。roundExact は単位・丸め・分数を確かめ、だめなら RangeError | 単体 36/36（誤りの言葉まで）、突然変異 311 件 殺した 288・同じ動き 23・残り 0、網 1,341 件 同じ、大きさ、check6-strict、ビルドの見張り 12/12、check:core 同じ |
| 12-15 | eac90ef | 【3】ビルドの見張りの試験 tests/refactor/build-core-guard.mjs（許さない形 11、許す形 1）、package.json と CI に新しい試験 | 12/12 |
| 12-15 | 0ccf4b8 | 【3】build-core.mjs の import・export の扱いを正規表現から tsc の変換（構文木）に。新しい依存なし | 出力の qalc-core.js はバイト単位で同じ、check:core 同じ、単体・網・大きさ・check6-strict |
| 12-15 | 019e672 | 【3】17〜200,000 桁の生成器 tests/refactor/price-split-sizes.cjs（sfc32、種を表示）。期待値は試験の中の BigInt の分数で別に求める | 99 件 630 項目、種 3 つで合格、最も遅い 1 回 239 ms。期待値の丸めをわざと壊すと 42 項目が落ち終了コード 1 |
| 12-15 | fd558d2 | 試験のコードの**移すだけ**：ページを vm で動かす準備を tests/lib/page-vm.cjs へ | 網 1,341 件 移す前と同じ |
| 12-15 | 6f8d35b | 【3】突然変異の試験 tests/refactor/mutate-core.mjs（ライブラリなし、構文木の上で演算子を 1 つずつ変える）と、生き残りが求めた単体の試験 13 件 | 280 件 殺した 257・同じ動き 23（理由つき）・残り 0、単体 34/34 |
| 12-15 | de65045 | 【3】FieldPolicy：欄ごとに読めるもの（お金・率・数）。設定を変えたとき・保存した欄を開き直すとき（convertBox・toolSaved・numFmtTools）も同じ読み方 | 網：35 件が I6 に当たることを 1 件ずつ確かめて承認、足した 4 件 A2、1,341 件 全部同じ。単体 29/29、check6-strict |
| 12-15 | 4771063 | 【2】QRF-06：金額・人数・率・通貨の単位・割り勘の刻みの決まりを core が守る（確かめた型 Money・People・Rate・AmountDec・Step と、それを作る関数）。price と split は読んだ欄を受け、決まりを破った最初の欄を返す。app.js は言葉を出すだけ（順番は前と同じ） | 網 1,337 件 全部同じ（答えは変わらない）、単体 28/28（決まりごとの試験）、check6-strict 17/17 |
| 12-15 | 142965a | 【2】QRF-05：10 進の数の上限 LIMITS（有効 200,000 桁、全部で 400,000 桁、指数 ±400,000）。exactDec・decOf・parseDec は超えると null（1e999999999 もすぐ）、readAmount は bad（why: size）。200,000 桁は読む | 単体（上限の 3 本）、網 1,337 件 同じ |
| 12-15 | eb9056c | 【1】QRF-04：正確な API から Number の戻り値をなくした（roundExact は単位数だけ、unitsValue と moneyStep をなくし、decCmp は Sign）。core/test/api.test.ts が TypeScript の型検査で「numbers.ts・shop.ts の公開した関数は number を返さない」を確かめる（足したときに exactDec と decCmp を見つけた） | 単体 22/22、網 同じ |
| 12-15 | 53e0406 | 【1】QRF-04 の前の**移すだけ**：Number を使う boxNum・exprNum・exprIn を core/src/legacy.ts（window.QalcCore.legacy）へ。まだ移していない道具のため | 網・単体・check6-strict 同じ |
| 12-15 | 29be52a | 【1】QRF-01・02・03：keepResult は core の 10 進の値と表示の数を 10 進で比べる、fmtDigitsDec と digitsSeen と shownBefore は 10 進の文字、割り勘の行にも exact。groupedNum の区切りを線形に（20 万桁で画面が止まるのを見つけた）。網：元の基準（2b7fb4f）は書き換えず、認めた差分を price-split.approved.json に理由つきで持つ（I1 40、I2 30、I4 7、I5 197、追加 A1 8） | 網 1,337 件（元 1,329、変えた 247、足した 8）全部同じ、例外 0、古い承認 0、理由のない承認 0、終了コード 0。単体 21/21、型チェック 0、check:core 同じ、check6-strict 17/17。A1 の 8 件を前のコミット 53fc73d のコードで流すと、17 桁の値段は「=」で残り、丸める前の値は …358,000、割り勘は #n に表示の値を使う（直す前に落ちることを確かめた） |

### 指摘ごとの記録

QRF-01〜06 と FieldPolicy は不具合なので 9 項目で書く（4 が「直したこと」、5 が恒久対策、6 が横展開、7・8 が試験結果、9 が残るリスク）。品質の改善（道具）は、頼まれた 7 つ（直したこと・根本原因・恒久対策・横展開・試験結果・残るリスク・コミット）で書く。流した環境は、断りがなければ Node の vm（製品の JavaScript、エンジンなし）。ブラウザと実エンジンでの試験は下の【4】。実機は未実施（D-049：公開の前にオーナー）。

#### QRF-01（中〜高、原因の種類：主 D、副 N）値段の「≈」の判定が Number で、16 桁を超えると丸めを見落とす

1. 発生原因：値段の kept が履歴に `value: Number(x)` を渡し、keepResult（app.js）が `Number(exact.value)` と表示の数を相対 1e-12 で比べて「≈（表示で丸めた）」を決めた。13,580,246,791,358,023.7 を …024 と表示しても差が 1e-12 未満で「=」。#n の値（exact.input）は正確だった。
2. 根本原因：keepResult は 2.1.0 の Number の結果のために書かれた。パイロットで core を 10 進の文字にしたとき、受け手（履歴）を直す範囲に入れていなかった（入口と出口の型の決まりがなかった）。
3. 見つからなかった理由：M3（表示と #n の値だけを見て、「=」「≈」の印と丸める前の値を見ていなかった）。網に「表示の桁を減らした行を履歴に入れる」件がなかった。
4. 直したこと：keepResult は exact.value が文字なら parseDec・decEq で表示の数と全桁比べる。値段の kept の value は 10 進の文字。コミット 29be52a。
5. 恒久対策：(a) core の公開関数は number を返さない（QRF-04 の api.test.ts）。履歴に渡す exact.value は文字。(b) 比べられないときは「=」にしない（aaa2803、下の QRF-01b）。(c) 網の shown/* 12 件（A1・A3）。
6. 横展開：keepResult の Number の比べ方は、まだ移していない単価の比較（exact.value が Number）だけに残る。R3 で単価を移すときに消す。
7. 再発防止試験：網 shown/price.en.17digits.dec0 ほか A1 の 8 件。直す前のコード（53fc73d）で流すと、17 桁の値段は approx false（「=」）、丸める前は …358,000、割り勘は input なしで落ちる。正常な対照：shown/price.en.plain（19.99、丸めなし「=」）。
8. 効果確認：前 「=」・丸める前 13,580,246,791,358,000、後 「≈」・13,580,246,791,358,023.7。網 1,337 件（その時点）全部同じ、単体 21/21、check6-strict 17/17。
9. 残るリスク：単価の比較の Number の道（R3 まで）。

#### QRF-01b（中、原因の種類：主 D）「m × 10^e」で表示した長い値を丸めても「=」（29be52a の直しの穴）

1. 発生原因：表示の数が「1.4 × 10^24」のように 10 進として読めないとき、keepResult は比べずに「=」にした。25 桁の値段を有効 2 桁で表示すると「=」で履歴に残った。
2. 根本原因：「読めないときは何もしない」の書き方（黙った失敗）。前の Number の比べ方でも NaN で同じだった。
3. 見つからなかった理由：M1（網の表示の件が 17 桁まで。「× 10^」の表示になる長さを流していなかった）。大きさの試験は全部の桁を表示する件だけで、読めないまま「=」が合ってしまっていた。
4. 直したこと：「m × 10^e」は 10 進として読み、読めない表示は「≈」。コミット aaa2803。
5. 恒久対策：(a) 同じだと示せたときだけ「=」。(b) なし（印だけの問題で、#n の値は正確）。(c) 網 A3 の 4 件、大きさの試験の履歴に残す確かめを全部の大きさ（17〜200,000 桁）に。
6. 横展開：同じ「読めないときは飛ばす」は Number の道（単価）にもある（isFinite で飛ばす）。R3 で単価を移すときに直す。
7. 再発防止試験：網 shown/price.en.25digits.sig2、shown/split.de.25digits.sig3（直す前は approx false で落ちる）。正常な対照：同じ値の全部の桁（…plain の 2 件、「=」）。
8. 効果確認：前「1.4 × 10^24」で「=」、後「≈」。ほかの 1,341 件は同じ（10 言語・保存と読み込みを含む）。
9. 残るリスク：割り勘を有効 3 桁で表示すると、切り上げと切り捨ての行が同じ「4,12 × 10^23」になり、行をタップしても丸める前の値は出ない（shownBefore の決まり：同じ表示の 2 つの値はどちらとも言えない）。

#### QRF-02（中、原因の種類：主 N、副 D）digitsSeen が Number で、丸める前の値が長い数で桁を失う

1. 発生原因：fmtDigitsDec が digitsSeen に `v: Number(t), n: Number(p)` を積み、行をタップしたときの「丸める前の値」（shownBefore）が 16 桁で切れた。
2. 根本原因：digitsSeen は Number の表示（fmtDigits）のために作られ、10 進の文字の値を足したときも Number に戻して積んだ。
3. 見つからなかった理由：M3、M1（丸める前の値を 16 桁を超える数で見ていなかった）。
4. 直したこと：fmtDigitsDec は v・n を 10 進の文字のまま積み、shownBefore は文字なら decEq で全桁比べ、丸める前の値を全部の桁で出す。groupedNum の 3 桁区切りを線形の時間に（正規表現の先読みは長さの 2 乗：6 万桁で 2.3 秒、20 万桁で画面が止まった）。コミット 29be52a。
5. 恒久対策：(a) 10 進の値は文字のまま持つ。(b) なし。(c) 網の shown/* の before、大きさの試験（20 万桁で 1 回 5 秒未満）。
6. 横展開：Number の fmtDigits を使うほかの道具は R3。groupedNum の線形化は全部の道具の表示に効くので、前の正規表現と同じ文字になることを 12,084 通り（0〜3,000 桁の全部の長さと 6 万桁までの 80 通り × 区切り 4 種）で確かめた（違い 0）。
7. 再発防止試験：網 shown/price.en.17digits.dec0 の before。正常な対照：shown/price.en.plain（before なし）。
8. 効果確認：前 …358,000、後 13,580,246,791,358,023.7。20 万桁の値段・割り勘は最も遅い 1 回 0.24 秒。
9. 残るリスク：Number の fmtDigits を使う道具（R3）。

#### QRF-03（中、原因の種類：主 R、副 D）割り勘の行に exact がなく、表示の値を履歴の計算に使う

1. 発生原因：割り勘の「切り上げ」「切り捨て」の行には exact がなく、履歴に入れると表示の文字を読み直して #n にした。表示の桁を減らすと #n が変わった。
2. 根本原因：2.1.0 の A07 で値段に exact を付けたとき、割り勘に横展開しなかった（M5）。
3. 見つからなかった理由：M5、M3。
4. 直したこと：割り勘の 2 つの行に exact（input・value は 10 進の文字、round { m, step, cur }）。コミット 29be52a。
5. 恒久対策：(a) 行を作る core が正確な値を返し、行はそれを exact に持つ。(b) なし。(c) 網 I5 の 197 件（割り勘の全部の件、save/split.en は CSV → 読む → #n まで）。
6. 横展開：exact のない結果の行を持つほかの道具は、R3 で網を作るときに数える（未確認）。
7. 再発防止試験：網 I5（直す前は exact なし）。正常な対照：値段の行（前から exact あり）。
8. 効果確認：前 exact なし、後 { input 6.67, round 切り上げ 0.01 USD } ほか。53fc73d で割り勘の input が null なことを確かめた。
9. 残るリスク：「集めすぎ」の行（式のない行）は exact を持たない。

#### QRF-04（中、原因の種類：主 N）正確な API と Number の API が分かれていない（roundExact が Number を返す）

1. 発生原因：core/src/numbers.ts の roundExact が `Number(r * U[0]) / Number(U[1])` を返し、unitsValue も Number を返した。boxNum・exprNum・exprIn（Number で読む・書く）が正確な関数と同じモジュールにあった。
2. 根本原因：app.js から「そのまま移す」とき、Number を返す便利な形も写した。描画用の Number と計算の値を分ける決まりがなかった。
3. 見つからなかった理由：M6（core の試験は答えの値だけを見て、戻り値の型を確かめていなかった）。
4. 直したこと：**移すだけ**（53e0406）：boxNum・exprNum・exprIn を core/src/legacy.ts（window.QalcCore.legacy）へ。動きの変更（eb9056c）：roundExact は単位数 { r }（BigInt）だけ、unitsValue と使っていない moneyStep をなくし、decCmp は Sign（−1・0・1）。
5. 恒久対策：(a) core/test/api.test.ts が TypeScript の型検査器で「numbers.ts・shop.ts の公開した関数は number を返さない」を確かめる（Sign は名前で許す。e・dec・length は桁数や添字なので許す）。足したときに exactDec と decCmp を見つけた。(b) なし。(c) 同じ試験が CI で毎回。
6. 横展開：legacy.ts を使うのはまだ移していない道具だけ（boxNum は 16 の道具から 33 か所）。R3 で道具を移すたびに減らし、使う所がなくなったら legacy.ts をなくす案を出す。
7. 再発防止試験：api.test.ts（直す前のコードでは exactDec・decCmp・roundExact で落ちる）。
8. 効果確認：単体 22/22、網・check6-strict 同じ（移すだけのコミットの前後で同じ）。
9. 残るリスク：legacy の Number（まだ移していない道具に P1・P2 と同じ型の問題が残る）。

#### QRF-05（中、原因の種類：主 N、副 V）指数・桁数・BigInt の大きさに上限がない

1. 発生原因：numbers.ts が指数を `Number(m[4])` にして 10 の累乗の BigInt を作った。「1e999999999」で何分も止まり、電話のメモリを使い切るおそれ。
2. 根本原因：入力の文法だけを決め、計算の資源の上限を決めていなかった。
3. 見つからなかった理由：M1（巨大な指数の試験がなかった）。
4. 直したこと：LIMITS（有効数字 200,000 桁、書いた桁は全部で 400,000、指数 ±400,000）。exactDec・decOf・parseDec は超えるとすぐ null、readAmount は「数でない（why: size）」。数えるのは先頭と末尾の 0 を除いた有効数字なので、20 万桁の数は読む。コミット 142965a。
5. 恒久対策：(a) 上限の内側でしか BigInt を作らない。(b) 超えた入力は欄の誤り。(c) 単体：1e999999999 がすぐ null、200,000 桁が読める、200,001 桁は size、0.000…1（20 万桁）が読める。突然変異の試験が上限の境目を確かめる。
6. 横展開：app.js にも 10 の累乗の BigInt を作る所が約 15 か所ある（統計の和、表示の丸め、ローンなど）。指数は検査済みの桁数から来るか（未確認の所を含む）、R3 で道具を移すときに core の LIMITS を通す。エンジン（libqalculate）の上限は別（時間の見張り）。
7. 再発防止試験：単体「limits」の 3 本、大きさの試験の 200,000 桁。
8. 効果確認：前は「1e999999999」で止まる、後はすぐ「数でない」。単体 25/25（その時点）、網 同じ。
9. 残るリスク：app.js 側の BigInt の累乗（上の 6）。

#### QRF-06（中、原因の種類：主 V、副 N）Decimal・Rational・金額・人数・比率・通貨の単位の決まりを core が守らない

1. 発生原因：core の price・split は何でも受け、決まり（人数は 1 以上の整数、税は 100 % 未満 …）は app.js の画面の処理にだけあった。分数は `as Fraction` の決めつけで、単位 0 は BigInt の割り算の誤り、数でない単位は TypeError、知らない丸めは黙って切り上げになった。
2. 根本原因：決まりが画面の処理に散らばり、core の型が「確かめた値」を表していなかった。4771063 は金額・人数・率・刻みだけで、Decimal と Rational を落としていた（この記録を書く前に読み直して見つけた）。
3. 見つからなかった理由：M6（core の試験は正しい入力だけ）。
4. 直したこと：4771063：shop.ts に確かめた型 Money（小数の桁 0〜4）・People（1 以上の整数）・AmountDec（0 以上）・Rate（0〜100 %、税は 100 未満）・Step（0 より大）と、それだけを作る関数。price・split は読んだ欄を受け、決まりを破った最初の欄を返す（app.js は言葉を出すだけ、順番は前と同じ）。d8ed446：numbers.ts の Fraction は frac(n, d) だけが作り（分母は正、マイナスは分子へ、分母 0 は RangeError）、Dec は dec(m, e) だけが作る（m は BigInt、e は整数）。roundExact は単位が 0 より大きい 10 進、丸めが 3 通り、分数が BigInt で分母が正のときだけ計算し、ほかは RangeError。
5. 恒久対策：(a) 型：確かめていない値を渡すと型チェックで止まる（@ts-expect-error の試験で、手作りの分数と 10 進がはねられることを毎回確かめる）。(b) 実行時：決まりを破った値は RangeError・TypeError で止め、推し量らない。(c) 単体の境目の試験（0 人、1.5 人、税 100、刻み 0、お金の桁 5、分母 0、単位 0・−1・x、丸め "nearest"、数の組 [1, 2]）。
6. 横展開：ほかの道具の決まりは R3 で core に移すときに型を作る。app.js の自前の 10 進（{ m, e } を作る所）は R3。
7. 再発防止試験：単体（決まりごと、誤りの言葉まで確かめる）。数の組 [1, 2] が分母の確かめを通ってしまう穴は、この試験で見つけて直した。
8. 効果確認：単体 36/36、突然変異 311 件 残り 0、網 1,341 件 同じ（答えは変わらない）、check6-strict。
9. 残るリスク：core の外（app.js）の 10 進と分数。

#### FieldPolicy（中、原因の種類：主 V、副 L）値段に「10%」、人数に「1500円」を数として読む

1. 発生原因：readAmount は boxNum と同じく、どの欄でも %・割・円・億万千・株を読んだ。値段の「10%」は 10、人数の「1500円」は 1500 人になった。
2. 根本原因：数の読み方が欄の意味を知らなかった（1 つの読み方を全部の欄で共有）。
3. 見つからなかった理由：M1（網はふだんの入力を「それらしい欄」にだけ入れていた）。
4. 直したこと：POLICY.money（円・億万千）・rate（%・割）・count（億万千）・any（今までどおり、まだ移していない道具）。値段・合計は money、税・割引は rate、人数は count。保存した欄を別の数の書き方で開き直すとき（toolSaved）、設定を変えたとき（numFmtTools）、欄を書き直すとき（convertBox）も、欄の決まり（fields の read）で読む。コミット de65045。
5. 恒久対策：(a) 欄ごとの決まりを fields に持つ。(b) 数でない欄は計算を止め、欄に印。(c) 網 I6 の 35 件、単体の FieldPolicy の試験。
6. 横展開：ほかの道具の欄は POLICY.any（今までどおり）。R3 で道具を移すときに欄ごとに決める。
7. 再発防止試験：網 I6（直す前は数として計算）。正常な対照：1500円・1億（値段）、10%・3割（税）、1.5万（人数）は数。
8. 効果確認：前 値段「10%」で 9.09、後「値段は 1500 のような数にしてください」。網 1,341 件 全部同じ、単体 29/29、check6-strict。
9. 残るリスク：ほかの道具の欄（R3）。

#### CI-TZ（中、原因の種類：主 S）網の保存の 7 件が、GitHub Actions（UTC）だけで落ちる

1. 発生原因：GitHub Actions の check（run 49458318370・49462384350・49462481558・49465223332・49466086252・49472409877。refactor/ と fix/ の 6 回）で、網の save/price.ja ほか 7 件の CSV の日時が 12:00 ではなく 03:00 になり、網の段で落ちた（後の段は流れなかった）。
2. 根本原因：試験の時計（Date.now）は固定したが、時間帯はその計算機のものを使った。基準の答えは日本時間で記録した。
3. 見つからなかった理由：M4（1 つの環境だけ）。この作業環境はコマンドに TZ=Asia/Tokyo を付けて動かすので（計算機そのものは UTC）、手元ではいつも日本時間で流れていた。
4. 直したこと：tests/lib/page-vm.cjs が process.env.TZ を Asia/Tokyo にし、Date と Intl に効いたことを確かめる（効かなければ試験を止める）。workflow の TZ は変えていない。コミット 31eed1b。
5. 恒久対策：(a) 時刻と時間帯を両方とも試験の中で固定する。(b) 固定できないときは比べずに止める。(c) 網を TZ=UTC・America/Los_Angeles・Pacific/Kiritimati・Asia/Tokyo で流した。CI（UTC）で毎回。
6. 横展開：page-vm を使う網と大きさの試験は直った。CI のほかの段と Node の試験（storage.cjs、quantile-check.cjs、generation.cjs、bridge.cjs、math3d.cjs、check6-strict）を TZ=UTC で流し、全部合格（時間帯に頼っていない）。ブラウザの試験（tests/ui）は Chromium が試験の process の時間帯に従う。全体試験 full-test #1（run 49474557042、integration/2.0.1-codex d2bdeef）で落ちた 7 件（test-cadstep200・test-tablemonths210・test-cadfix200・test-cadm200・test-cad3d200・test-prog122 の各 1 項目、P3-state）を、同じコードで TZ=UTC と TZ=Asia/Tokyo の両方で流すと、全部合格（UI は x86 のエンジン・Giac あり、P3-state は JDK）。時間帯が原因の失敗はなかったので、直すものはない。7 件の本当の原因は runner の環境と思われるが、FAIL の行は run の artifact にあり、この作業環境からは取れない（ネットワークの決まり）ので未確認。
7. 再発防止試験：網（CI）。前の page-vm を TZ=UTC で流すと differ 7（直す前は落ちる）。
8. 効果確認：前 TZ=UTC で 03:00・7 件違う、後 4 つの時間帯で全部同じ。突然変異 311 件 残り 0（TZ=UTC）。GitHub の上の check は run 49476290952（f1afbd7、UTC の runner）で全部の段が合格（型チェック、check:core、単体、網、大きさ、ビルドの見張り、突然変異、check6-strict）。
9. 残るリスク：ほかの時刻を使う試験（ブラウザ）。

#### 品質の改善（レビュー 3 節）

| 項目 | 直したこと | 根本原因 | 恒久対策 | 横展開 | 試験結果 | 残るリスク | コミット |
|---|---|---|---|---|---|---|---|
| 意図した変更の一覧 | 割り勘の余裕をなくした影響（I7）と keepResult の比べ方の変更（I8）を一覧に、具体的な値つきで足した。足した件 A1〜A3 も | 動きの変更を、網の差分が出た件だけで書いていた（差分の出ない変更を書き漏らした） | 動きを変えるコミットは、網の差分の有無にかかわらず一覧に 1 行書く。差分の出ない変更には件を足して確かめる（A2） | R3 の各段で同じ | 上の一覧 | 差分の出ない変更の書き漏らしは、人の確かめに頼る | 29be52a、de65045、aaa2803 |
| 元の golden を保つ | price-split.golden.json（2b7fb4f）は書き換えない。承認した差分だけを price-split.approved.json に理由つきで持つ。`--write` をなくした | 基準を書き直すと、元の答えとの違いが追えなくなる | `--approve <理由> <件>` だけが承認を足す。理由のない承認・古い承認は不合格 | R3 の網も同じ形 | 1,345 件（元 1,329、変えた 267、足した 16） | 承認するときの確かめは人 | 29be52a |
| 厳しい判定 | 網：全部の ID、重なりなし、欠けなし、余分なし、例外 0、古い承認 0、理由のない承認 0、終了コード。大きさの試験・ビルドの見張り・突然変異も、件数がそろい失敗 0 のときだけ終了コード 0 | 出力の文字だけで合格にしていた試験があった（M6） | 全部の試験が要約の JSON と終了コードを持ち、CI は終了コードで判定 | ほかの試験の道具は R3 で同じ形に | 全部 終了コード 0 | — | 29be52a、019e672、eac90ef、6f8d35b |
| 突然変異の試験 | tests/refactor/mutate-core.mjs：ライブラリなし。numbers.ts・shop.ts の演算子を構文木の上で 1 つずつ変え、単体の試験が落ちるか。同じ動きになる変化は理由つきの一覧に | 試験が「正しい入力の答え」だけで、境目と誤りの道を見ていなかった | CI で毎回（約 2 分）。残り 0 のときだけ合格。生き残りは試験を足すか、理由を書いて一覧へ | R3 で移す core のファイルを FILES に足す | 311 件、殺した 288、同じ動き 23、残り 0（92.6 %） | 演算子の変化だけ（呼び出しを消す・定数を変える等はしない） | 6f8d35b、d8ed446、4b1652f |
| 17〜20 万桁の生成器 | tests/refactor/price-split-sizes.cjs：sfc32（種を表示、--seed）で 17〜200,000 桁 × ja・en・de × 値段（足す・抜く）・割り勘。期待値は試験の中の BigInt の分数で別に求め、正確な値・表示の全桁・式・履歴に残した値・時間を比べる | 網の数が 17 桁まで、期待値も前の版の答えだった | CI で毎回。期待値をわざと壊すと落ちることを確かめた | R3 の道具にも同じ生成器を使う | 99 件 660 項目、種 3 つ、最も遅い 1 回 0.24 秒 | 3 言語だけ（10 言語は網）。丸めた表示の件は網（A3） | 019e672、aaa2803 |
| TypeScript の変換 | build-core.mjs の import・export の扱いを、tsc の emit に足した変換（構文木）に。正規表現をなくした。新しい依存なし | tsc の出力の文字を正規表現で書き換えていた | 知らない形は場所つきで止める（11 の形の試験）。出力は前とバイト単位で同じ | — | ビルドの見張り 12/12、check:core 同じ | TypeScript の版を上げると変換の API が変わりうる（package.json で固定、上げるときはこの試験） | 0ccf4b8、eac90ef |

### 工数の見積もり直し（パイロットの実績から）

実績（12-15、チャットの時刻。機械が試験を流す時間は別に書く）：

| 作業 | 時間 | 中身 |
|---|---|---|
| パイロット（最初の作業） | 12:38〜13:22、約 45 分 | 設計の見直し 5 件、網（1,329 件）、TypeScript の core と道具・CI のファイル、移すだけのコミット（ブラウザ 24 本）、動きの直し P1〜P3、記録 |
| レビューの直し【1】〜【3】 | 13:37〜14:50 ごろ、約 75 分 | QRF-01〜06、FieldPolicy、golden の管理、厳しい判定、突然変異、生成器、AST の変換、記録（コミット 15） |
| 【4】の試験（機械の時間） | 下の【4】に書く | 影響範囲のブラウザ 48 本、800 問、20 万桁 |

分かったこと：

- レビューの直しは最初の作業より長かった（約 1.7 倍）。最初に「そのまま移す」とき、Number を返す形や決めつけ（as Fraction）まで写したことが、指摘の多くの元だった。次からは、移すときに api.test.ts（number を返さない）・突然変異・大きさの試験が最初から効くので、同じ種類の指摘は減る見込み。
- 道具 2 つ分の固有の作業（網の件、移す、直す、記録）は約 1 時間。残りは共有の土台（core のビルド、網の仕組み、page-vm、生成器、突然変異、見張り）で、次の道具では作り直さない。
- 2 コアの機械では、ブラウザの試験・800 問・20 万桁は並べられない（800 問は 1 問 90 秒の上限があり、遅くすると答えが変わる）。

見積もり（設計 refactor-design.md 3 節の段ごと。1 日 = チャットの作業 4〜5 時間 + 影響範囲の試験 1 回、と置く。前提が違えば比例して変わる）：

| 段 | 設計の目安 | パイロットからの見積もり | 根拠 |
|---|---|---|---|
| 0 網 | 3〜4 日 | 1.5〜2 日 | 残りの道具 23（値段・割り勘のほか）。網の仕組みはでき、道具ごとの件を足すだけ（1 つ 15〜20 分） |
| 1 qnum（欄の読み方） | 3〜5 日 | 5〜7 日 | 数の欄を Number で読む道具 16（boxNum 33 か所）。単純な道具 1 つ約 1 時間（パイロットの半分、土台は使い回す）、統計・ローン・時刻・平均単価は 2〜3 時間。レビューの直しに 1.3 倍 |
| 2 codec（CSV・JSON） | 3〜4 日 | 2〜3 日（実績なし） | パイロットで触っていない。P4（CSV の桁区切り）を含む |
| 3 result・identity | 3〜4 日 | 1〜2 日 | keepResult の 10 進の比べ方はできた。残りは insertText・番号の付け直し |
| 4 engine-gate | 1〜2 日 | 0.5〜1 日 | 実績なし。移すだけが中心 |
| 5 Number 275 か所 | 1 日 + 3〜5 日 | 2〜3 日（段 1 と並べて） | 段 1 で道具を移すと多くが消える |
| 6 型の検査 | 2〜3 日（検討） | 済み（CI を有効にするのはオーナーと） | tsconfig・tsc・CI はパイロットで作った |
| 合計 | 19〜31 日（段 6 を入れて 21〜34 日） | 12〜18 日 | 1 人。レビューの待ち時間と、公開の前の全体試験（GitHub Actions、D-050）を除く |

確かでないこと：実績は道具 2 つ（値段・割り勘、どちらも小さい）だけ。統計（2,000 行）・ローン（表）・時刻は大きく、段 2・4 は実績がない。今週はチャットの使える量が少なく、1 日の作業時間がこの前提より短くなりうる。

### 【4】統合の前の試験（D-050：影響範囲の試験）

指示（レビュー担当 12-15 14:19、D-050）により、全体試験は流さず、変えた関数を呼ぶ所の一覧とその試験を流した。800 問と 20 万桁の試験は、数の読み方に触ったので流した。全体試験は公開の前に 1 回、GitHub Actions で流す（QCalc実装2 が準備）。

影響範囲の一覧（2b7fb4f からこのブランチで変えた関数と、app.js でそれを呼ぶ所。呼ぶ所は app.js を読んで数えた）：

| 変えた関数（変え方） | 呼ぶ所 | 流した試験 |
|---|---|---|
| readAmount・FieldPolicy・LIMITS（新しい読み方） | 値段・割り勘の欄 | 網（1,345 件）、大きさの試験、単体、test-priceexact210・test-priceshown210・test-splitexact210・test-splitunits210・test-anstool210・test-toolnum210・test-review5tools210 |
| exactDec・roundExact・decOf・parseDec・decEq・frac・dec（core の正確な計算。決まりの確かめを足した） | shop.ts（値段・割り勘）、app.js の decOf（ローン・信用取引・輪郭から回転体の表示の和）、keepResult・shownBefore（decEq） | 単体、突然変異、網、test-loan210・test-margin210・test-roundedvalues210・test-moneytables210・test-tablemonths210 |
| boxNum・exprNum・exprIn（legacy.ts へ移しただけ。動きは同じ） | 16 の道具（boxNum 33 か所、exprNum 65 か所、exprIn 3 か所） | その道具を開く UI の試験（下の表の道具の行） |
| groupedNum（線形の時間に。文字は前と同じ：12,084 通りで確かめた） | fmtDigits・fmtMoney（全部の道具の数）、プログラマー向けのキーの 10 進、履歴の丸めの注（shownRoundNote）、単価・ローン・信用取引 | test-prog122、test-keptapprox210、道具の試験 |
| fmtDigitsDec・digitsSeen・shownBefore（10 進の文字の道を足した。Number の道は同じ） | 値段・割り勘（文字の道）、統計ほか（Number の道） | 網の shown/*、統計の試験（test-stat*） |
| keepResult（文字の道を 10 進で比べる。Number の道は同じ） | resultSheet（全部の道具の「履歴に残す」）、物理の公式、回転体 | test-unithist210・test-csvkept210・test-keptapprox210、道具の試験 |
| boxReading・convertBox・toolSaved・numFmtTools（欄の決まり read。ほかの道具は POLICY.any で今までどおり） | 保存した欄を開き直す、数の書き方を変える | 網 boxes/*、test-toolnum210・test-toolnumlines210・test-comma200・test-intfields210・test-toolcsv210 |
| index.html（app.js の前に qalc-core.js） | 全部のページ | どの UI の試験も読む。tests/phase2/apk.py の並び（301c924） |
| 保存の互換 | 履歴の CSV、バックアップ、道具の欄 | 網 save/*・boxes/*、test-backup210・test-backupdigits210・test-csvkept210・test-histcsvrefs210 |
| 10 言語・数の書き方 | 全部 | 網（10 言語それぞれの数の書き方と通貨、ja の 3 つ・en の 2 つの書き方）、UI の試験の ja・en、test-lang122・test-langinput210 |

結果（12-15 15:0x の時点）：

- Node：tests/phase3/storage.cjs、tests/stats/quantile-check.cjs、tests/state-gen/generation.cjs（20/20）、tests/phase1/bridge.cjs、tests/refactor/math3d.cjs（4/4）、tests/review6/check6-strict.cjs、網（1,345 件）、大きさの試験（99 件 660 項目）、単体（36/36）、突然変異（311 件 残り 0）、ビルドの見張り（12/12）：全部 終了コード 0。
- ブラウザ（上の一覧の UI の試験 48 本。言語を取る試験は ja と en で 52 回。dev_server、Chromium、x86 のエンジンを直接、Giac なし、HEAD aaa2803〜1bb89d1：app/ は aaa2803 と同じ）：404 項目 合格、8 項目 失敗。失敗は test-ansprec201 の AP01・AP04〜AP07・AP09（再起動のあとの ans の 20 万桁）と test-news210 の NW03（ja・en、記号の積分の 1/1260 は Giac が出す）。**元のコード 2b7fb4f を同じ条件（同じエンジン、Giac なし）で流しても、同じ 8 項目が同じように落ちる**ので、このブランチの変更ではなく試験の環境の違い（2.1.0 の全体試験は arm64 のエンジンを qemu で、Giac ありで 15/15・合格）。結果の記録：作業環境の impact-run2/done.jsonl。
- 800 問（handoff/reviews/problems/development-800.json、HEAD f1afbd7、dev_server に Giac・x86 のエンジン、2.1.0 の公開の前と同じ道具 run-eval.js・grade.py と同じ式の候補 cand800.json）：**800/800 correct**、ページの誤り 0、698 秒。2.1.0 の時の結果と 800 問すべてで、判定・表示の文字・打った式が同じ（違い 0）。候補ファイルなし（問題集の式そのもの）で流した回は correct 761・form 21・none 18 で、違う 39 問はすべて打った式の違い（「x^4-1」と「(x^4-1) to factors」、式のない連立 18 問）。同じ式の 761 問は 2.1.0 と表示の文字まで同じ。
- 20 万桁（HEAD f1afbd7、arm64 のエンジンを qemu-aarch64-static で。エンジンと bridge はこのブランチで変えていない）：tests/phase4/precision.sh **PASS 200000 digits**（√2 の 20 万桁、基準 a4a20f2 のエンジンと 3 回とも出力が同じ、1 回 2.5〜2.7 秒・最大 31 MiB）。tests/phase2/precision.py **6 群すべて PASS**（特殊関数・丸め・読み取り・整数、√2・ans・再起動の 20 万桁、最新・UTF-8・20 万桁・削除、渡したデータ、多言語、大きさと上限）。

## 網（tests/refactor/price-split.cjs）

- 製品の JavaScript を Node の vm で動かす（check6-strict と同じやり方。エンジン・Android・ブラウザなし）。読む script は index.html の並び（tests/lib/page-scripts.cjs）なので、core の .js を足しても読み忘れない。時計は固定（履歴の時刻と CSV が毎回同じ）。
- 中身：(1) 値段の 6 つの欄（税抜・税込の向きを含む）と割り勘の 2 つの欄に、D-043 の意地悪な入力の基本セット（空欄、0、−0、1.2.3、2個3個、2 3、1e-3、10⁹⁰、10⁻⁹⁰、13 桁、17 桁、0.1、全角、小数点「,」、区切り 3 通り）とふだんの入力（1500、19.99、3割、1億、1500円、10%、2980）を、ja（3 つの数の書き方）と en（2 つ）で。0.1 を 3 つ、端数の 3 通り、割り勘の単位の全部。(2) 10 言語（それぞれの数の書き方と地域の通貨）で、例のボタンと小数のある値段・合計の行を全部。(3) 保存と読み込み：行を履歴に入れる → CSV → 新しいページで読む → #n で次の計算 → もう一度 CSV、表示の桁を有効 2 桁にしても #n が同じ（R6-06）、道具の欄を別の数の書き方で開き直す（toolSaved、4 通り × 13 の値）。
- 判定（29be52a から）：元の基準 price-split.golden.json（2b7fb4f の答え）は書き換えない。意図して変えた・足した件は price-split.approved.json に、今の答えと理由（下の意図した変更の一覧の ID）を 1 件ずつ持つ（`--approve <理由> <件の一覧>`）。全部の件があり（missing 0）、余分がなく（extra 0）、全部が「元の基準か承認した答え」と同じで（differ 0）、例外がなく（threw 0）、古い承認（今は元と同じ・今はない件）も理由のない承認もないときだけ終了コード 0。`--out` は今の答えを別のファイルに書くだけ（基準は変えない）。ページを vm で動かす準備は tests/lib/page-vm.cjs（fd558d2 で移した）。

## 網が記録した、今（2.1.0）の動きの問題（直すのは動きを変えるコミット）

| # | 何が起きるか | 例（基準の答えの件） | 種類 |
|---|---|---|---|
| P1 | 「2 3」を 23 と読む（空白をどこでも消す） | ja-dot/price.price/2 3 → 25円、ja-dot/split.n/2 3 → 23 人で割る | V |
| P2 | 17 桁の値段で桁が落ち、表示と #n が食い違う | ja-dot/price.price/12345678901234567：式は 12345678901234568、表示 13,580,246,791,358,020円、#n の値 13580246791358024 | N |
| P3 | 割り勘の行の式（タップで履歴に入る）が有効 12 桁に切られる | en-dot/split.total/1234567890123：表示 411,522,630,041.00、式は ceil(1234567890120 / 3 / 0.01) × 0.01（計算すると 411,522,630,040.00） | N |
| P4 | 履歴の CSV を書く → 読む → 書くで、結果の列の桁区切りが消える（#n の値は同じ） | save/price.ja：「1,648円」→「1648円」。ja と de で起き、en（1,000 未満）では起きない | P（履歴の CSV。値段・割り勘に限らない。段 2 の codec の範囲） |

## 移すだけのコミット（301c924）で流したブラウザの試験

boxNum は 76 か所で使われているので、値段・割り勘のほかに、数の欄と数の書き方を使う道具の試験も流した（dev_server 8890、Chromium、実エンジン x86、引数は URL だけ）。全部 終了コード 0。

| 試験 | 合格 | 試験 | 合格 |
|---|---|---|---|
| test-priceexact210 | 6/6 | test-avgtarget210 | 6/6 |
| test-priceshown210 | 9/9 | test-review5tools210 | 9/9 |
| test-splitexact210 | 7/7 | test-roundedvalues210 | 17/17 |
| test-splitunits210 | 5/5 | test-statfmt210 | 12/12 |
| test-moneytables210 | 5/5 | test-tablemonths210 | 6/6 |
| test-review6-top210 | 4/4 | test-toolcsv210 | 6/6 |
| test-toolnum210 | 5/5 | test-unitcount210 | 6/6 |
| test-toolnumlines210 | 8/8 | test-unitdiff210 | 7/7 |
| test-comma200 | 4/4 | test-unithist210 | 5/5 |
| test-intfields210 | 7/7 | test-datetool210 | 6/6 |
| test-loan210 | 5/5 | test-ampm12210 | 7/7 |
| test-margin210 | 4/4 | test-pnlfee210 | 5/5 |

## core の形（パイロットで決めたこと）

- 置き場：core/src/*.ts（消すだけで JavaScript になる書き方だけ）、試験は core/test/*.test.ts（node --test で .ts をそのまま）。core/package.json で core/ だけを ES モジュールにした（リポジトリの上に "type": "module" を置くと、tests/ の CommonJS の試験が動かなくなるため）。
- 作り方：core/build-core.mjs が tsc（package.json で版を固定）の出力をメモリで受け、モジュールごとに window.QalcCore.<名前> に包んで app/assets/qalc-core.js（1 つのふつうの script）にする。許すのは export function、export const、core/src の別のモジュールからの名前つきの import だけ（0ccf4b8 から、tsc の emit に足した変換が構文木の上で扱う。正規表現は使わない。ほかの形は場所つきで止める：tests/refactor/build-core-guard.mjs）。できた script を TypeScript の構文の木で調べ（ES2020、`?.`・`??`・`#`・import・export がない）、vm でふつうの script として動かす。`--check` はコミットした .js と同じかを見る（CI）。/tools/ は .gitignore にあるので core/ に置いた。
- 設定は写しで渡す：数の書き方は boxNum(t, nf || NF) の nf、お金は coreMoney()（{ dec } の凍ったオブジェクト）。core は S・NF・MONEY を読まない。
- 表示の桁（fmtDigits と digitsSeen）、言葉（tr）、履歴に残す値（kept）は app.js に残した（design-review-impl の 2）。

## 型チェックと CI の準備（ファイルを置いただけ。GitHub の設定は触っていない）

- tsconfig.json：strict、erasableSyntaxOnly、verbatimModuleSyntax、target・lib es2020、module nodenext、noEmit（作るのは build-core.mjs）。対象は core/src と core/test。
- package.json：typescript 6.0.3、@types/node 22.20.8（版まで固定）、package-lock.json（npm の公式の置き場と integrity つき）。npm run typecheck・build:core・check:core・test・test:net・test:sizes・test:build-guard・test:mutation。製品には入らない（/node_modules/ は .gitignore に足した）。
- .github/workflows/check.yml：push と pull_request で、npm ci --ignore-scripts → 型チェック → check:core → 単体 → 網 → 17〜20 万桁の大きさの試験 → ビルドの見張り → 突然変異の試験 → check6-strict。permissions は contents: read だけ、actions/checkout と actions/setup-node は完全な SHA で固定（v7.0.1 3d3c42e5…、v7.2.0 8fccf151…。12-15 に git ls-remote で確かめた）、Node 22.23.5、persist-credentials: false、鍵やシークレットなし、10 分で止める。
- オーナーと一緒にすること：Actions を有効にする、「SHA で固定していない actions を止める」設定をオンにする。（12-15 から Actions で check が動いている。check は 874ed51 まで網の保存の 7 件で落ち（時間帯、下の CI-TZ）、f1afbd7 の run 49476290952 で全部の段が合格。）

## 動きを変える直し（fix/pilot-price-split-reading）

### 意図した変更の一覧（網の基準を書き直した理由）

| # | 変わること | 網の件数 | 例 |
|---|---|---|---|
| I1 | 数字と数字の間の空白は、3 桁ごとの区切りのときだけ認める。「2 3」は数でない（その欄の今までの誤りの言葉で知らせる） | 40（値段の 6 欄・割り勘の 2 欄 × 5 つの数の書き方） | ja-dot/price.price/2 3：25円 → 「値段は 1500 のような数にしてください」。ja-dot/split.n/2 3：23 人で割る → 「人数は 1 以上の整数にしてください」 |
| I2 | 13 桁・17 桁の数も全部の桁で計算し、式にも全部の桁を書く | 30 | ja-dot/price.price/12345678901234567：13,580,246,791,358,020円・式 …568 → 13,580,246,791,358,023円・式 …567。en-dot/split.n/12345678901234567：1 人 0.00・集めすぎ −10,000.00 → 0.01・123,456,789,002,345.67 |
| I3 | 空白だけの欄は空欄（「入れてください」の言葉。税と割引は 0）。今までは「数でない」の言葉 | 0（網の入力にない） | 値段「   」：「値段は 1500 のような数に…」→「値段を入れてください」 |
| I4 | （QRF-01）値段の行の exact.value（履歴に渡す正確な値）は 10 進の文字。今までは Number | 7（I2 と重なる） | en-comma/price.price.remove/12345678901234567：exact 11223344455667788（Number で小数が落ちた）→ 11223344455667788.18 |
| I5 | （QRF-03）割り勘の「切り上げ」「切り捨て」の行にも exact（#n は表示の文字を読み直さない） | 197（割り勘の全部の件、save/split.en を含む） | en-comma/split.n/1 500：exact なし → { input 6.67, round 切り上げ 0.01 USD } |
| I6 | （FieldPolicy、de65045）欄ごとに読めるものを決める。値段・合計に 10%・3割、人数に 1500円 は数でない（その欄の誤りの言葉） | 35 | en-comma/price.price.remove/10%：10 と読んで 9.09 → 「The price must be a number, such as 1500」 |
| I7 | （レビュー 3 節）割り勘の切り上げ・切り捨ての余裕（1e-9 単位）をなくした。正確な分数で切る | 0（元の基準の件では差が出ない）。足した A2 の 4 件で確かめる | 300.000000000015 を 3 人・0.01：2b7fb4f では 1 人 100.00（合計に 0.000000000015 足りない）→ 100.01（集めすぎ 0.03）。299.999999999985 の切り捨て：100.00 → 99.99。合計 1 を 10¹² 人・1 円：1 人 0 円・集めすぎ −1 円 → 1 人 1 円 |
| I8 | （QRF-01、レビュー 3 節）keepResult は表示の数と正確な値を 10 進で全桁比べる（Number と相対 1e-12 をやめた）。「m × 10^e」の表示も 10 進として読み、読めない表示は「≈」（aaa2803） | 2（足した shown の丸めた 2 件） | shown/price.en.17digits.dec0：53fc73d では「=」・丸める前 …358,000 → 「≈」・丸める前 13,580,246,791,358,023.7。shown/price.en.25digits.sig2：「1.4 × 10^24」が「=」→「≈」 |
| A1 | 足した件：17 桁を表示で丸めた値段・割り勘の行を履歴に入れる（「=」か「≈」、丸める前の値、#n の値） | 8 | shown/price.en.17digits.dec0 ほか |
| A2 | 足した件：割り勘の余裕の境目（I7） | 4 | margin/split.en.just-above ほか |
| A3 | 足した件：25 桁を「m × 10^e」で表示した値段・割り勘（丸めた・全部の桁、英語とドイツ語） | 4 | shown/price.en.25digits.sig2 ほか |

網は 1,345 件（元の基準 1,329、承認して変えた 267、足した 16）。ほかの 1,062 件（10 言語の表示、保存と読み込み、道具の欄の書き直し、ふだんの入力）は元の基準と同じ。

### 不具合の記録（9 項目）

#### P1（中、原因の種類：主 V、副 L）「2 3」を 23 と読む

1. 発生原因：値段・割り勘の欄に「2 3」（数字の間に空白）を入れると、boxNum（app.js）が最初に空白を全部消すので 23 と読み、23 円・23 人で計算した。
2. 根本原因：数の読み方が「空白は区切りの書き方なので消してよい」という前提で書かれ、空白が 3 桁ごとの区切りかどうかを確かめていなかった。個数の欄だけは R6-15 で直したが、boxNum 本体は直していなかった（共通の処理を直さずに道具ごとに直した）。
3. 既存の試験で見つからなかった理由：M1（ふつうの入力だけ）。値段・割り勘の試験に空白の入った不正な数がなかった。R6-15 の試験は単価の個数の欄だけ（M5）。
4. 暫定対策：fix/pilot-price-split-reading（この記録と同じコミット）。
5. 恒久対策：(a) readAmount は空白を 3 桁ごとの区切りのときだけ認め、それ以外は「数でない」を返す（空欄として扱う道がない）。(b) 値段・割り勘は「数でない」で計算を止め、欄に印を付ける。(c) 網 tests/refactor/price-split.cjs の I1 の 40 件と、単体 readAmount の試験。
6. 横展開：boxNum を使うほかの道具（76 か所）はまだ空白を消して読む。R3（道具を 1 つずつ移す）で readAmount に替える。道具の欄の書き直し（toolSaved・convertBox）も boxNum で読む。担当：QCalc実装、版は R3 の段。
7. 再発防止試験：網の ja-dot/price.price/2 3 ほか 40 件（直す前は数として計算、後は誤り）、単体「readAmount: a space between digits only between groups of three」。正常な対照：「1 500」「1 500,5」「1500 円」「10 %」は数。
8. 効果確認：直す前 25円（23 × 1.1）、後は誤りの言葉。2b7fb4f と 301c924 で前、この直しで後。流した環境：Node の vm（製品の JS）、ブラウザ（実エンジン x86）。実機は未実施。
9. 残存リスク：ほかの道具の欄（上の 6）。「1 500」のように区切りとして正しい空白は、意図と違っても数になる（1500）。

#### P2（高、原因の種類：主 N）17 桁の値段で桁が落ち、表示と #n が食い違う

1. 発生原因：値段の欄の数を boxNum が JavaScript の Number で返し（12345678901234567 → 12345678901234568）、式も表示も #n もその Number から作った。表示は fmtDigits が 16 桁で丸め（…020円）、#n は丸めた単位数（…024）で、3 つが互いに違った。
2. 根本原因：2.1.0 の A07 で計算は分数（BigInt）にしたが、入口（boxNum が Number を返す）と出口（fmtDigits が Number を受ける）が Number のままだった。精度の決まり（12-12）より前の部分。
3. 既存の試験で見つからなかった理由：M1。A07 の試験は 13 桁（1000000000001）までで、Number の 16 桁を超える数を流していなかった。M3（表示だけ）もある。
4. 暫定対策：fix/pilot-price-split-reading。
5. 恒久対策：(a) readAmount は 10 進の文字を返し、shop.price は文字を受けて文字を返す。表示は fmtDigitsDec（文字から）。(b) なし（誤った値を作らない形にした）。(c) 網の I2、単体「price: every digit of a long price」。
6. 横展開：ほかのお金の道具（ローン、積立、損益、平均単価など）は boxNum の Number のまま。R3 で移す。
7. 再発防止試験：網 ja-dot/price.price/12345678901234567 ほか、単体の上の試験。正常な対照：1000000000001（A07）と 1,234.50 × 1.19。
8. 効果確認：前 13,580,246,791,358,020円（#n 13580246791358024）、後 13,580,246,791,358,023円（#n も同じ 13580246791358023）。環境は P1 と同じ。
9. 残存リスク：ほかのお金の道具。表示の桁を「有効 n 桁」にしたときの上限（JS_DIGITS）はそのまま。

#### P3（中、原因の種類：主 N）割り勘の式が有効 12 桁に切られ、とても大きな数で割ると 0 になる

1. 発生原因：割り勘は合計・人数を Number で計算し（切り上げに 1e-9 の余裕）、式は exprNum（有効 12 桁）で書いた。1234567890123 の式は 1234567890120 になり、行をタップして履歴で計算すると表示と違う額になった。人数が 10¹⁶ ほどのとき、1 人分（8×10⁻¹¹ 単位）が余裕 1e-9 に負けて 0、「集めすぎ」が −10,000 になった。
2. 根本原因：式の書き方を統計の決まり（有効 12 桁）と共通にしていた。切り上げ・切り捨てを Number と余裕で行っていた。
3. 既存の試験で見つからなかった理由：M1、M3（表示の値だけを見て、行の式を計算し直していなかった）。
4. 暫定対策：fix/pilot-price-split-reading。
5. 恒久対策：(a) shop.split は合計・人数・単位を 10 進の文字で受け、切り上げ・切り捨てを BigInt で正確に行い、式に全部の桁を書く。(b) なし。(c) 網の I2、単体「split: every digit」。
6. 横展開：exprNum（有効 12 桁）を式に使うほかの道具（統計の回帰など）は統計の決まりなので、そのまま。単価の比較（単価の式）は Number のまま（R3）。
7. 再発防止試験：網 en-dot/split.total/1234567890123、en-dot/split.n/12345678901234567 ほか。正常な対照：10000 を 3 人、100.01 を 3 人、0.3 を 3 人。
8. 効果確認：前 式 ceil(1234567890120 / 3 / 0.01) × 0.01、後 ceil(1234567890123 / 3 / 0.01) × 0.01。前 1 人 0.00・集めすぎ −10,000.00、後 0.01・123,456,789,002,345.67。環境は P1 と同じ。
9. 残存リスク：人数がとても多いときの「ぴったり」の行（1 人ずつの額）は長くなる。

## 未実施

- （GitHub の上での CI は動いた：check は run 49476290952 で合格。）
- 全体試験（D-050：段ごとには流さない。公開の前に 1 回、GitHub Actions で）。実機（D-049：公開の前にオーナー）。
- 【4】のうち test-ansprec201 の 6 項目と test-news210 の NW03 は、この環境（x86 のエンジンを直接、Giac なし）では元のコードでも落ちる。arm64 のエンジン（qemu）と Giac ありの環境でのブラウザの試験は、このブランチでは流していない（公開の前の全体試験で流れる）。
- P4（履歴の CSV の桁区切り）：段 2 の codec の範囲で、このパイロットでは直さない（値段・割り勘に限らない）。
- 値段・割り勘のほかの道具の欄（boxNum のまま。P1・P2 と同じ型が残る）：R3 で移す。
- fix/ のブラウザの試験は値段・割り勘・お金の 6 本だけ（ほかの 18 本は移すだけのコミットで流した。fix/ はほかの道具に触れていない）。
