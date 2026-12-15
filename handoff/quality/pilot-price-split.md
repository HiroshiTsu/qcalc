# パイロット：値段・割り勘を .ts の core に移す（refactor/pilot-price-split）

- 担当：Claude（開発チャット「QCalc実装」）。指示：レビュー担当 12-15 12:38（D-042、D-044〜D-046）。
- 基点：integration/2.0.1-codex の 2b7fb4f。
- 対象：app/assets/app.js の値段（openPriceTool）と割り勘（openSplitTool、splitExact）、数の読み方（boxNum とその周り）、新しい core（.ts と、tsc から作る .js）、試験（tests/refactor/）、型チェックと CI の準備（tsconfig.json、package.json、.github/workflows/check.yml）。
- 目的：設計（refactor-design 第 6 版）の手順が、1 つの道具で回るかを確かめる。網を先に作り、移すだけのコミットと動きを変えるコミットを分ける。
- 守ること：20 万桁、精度、10 言語、Pro の境目、保存の互換。core で JavaScript の Number にして精度を落とさない。文法は今の水準（`?.`・`??`・`#` なし）。GitHub の設定は触らない（ファイルを置くだけ）。
- 状態：移すだけ（refactor/pilot-price-split、301c924）と、動きを変える直し（fix/pilot-price-split-reading、この記録と同じコミット）まで済み。fix/ は refactor/ の上にある。担当はこの 2 つのブランチの統合（指示役）まで持ち、統合の後に解除する。

## 進み具合（新しい順）

| 日時 | コミット | 内容 | 試験 |
|---|---|---|---|
| 12-15 | （fix/pilot-price-split-reading、この記録と同じ） | **動きを変える**：値段・割り勘の欄を 3 つの答えで読み（QalcCore.numbers.readAmount：空欄・数・数でない）、全部の桁を 10 進の文字のまま計算する（QalcCore.shop の price・split・splitExact が 10 進の文字を受けて返す）。表示は fmtDigitsDec（10 進の文字から、Number を通さない）。直すのは P1〜P3（下の意図した変更と記録）。網に --out（今の答えを別のファイルに書く）を足した | 網：基準と 70 件が違い、70 件とも意図した変更 I1・I2 に当たることを 1 件ずつ分類して確かめてから基準を書き直した（1,329/1,329）。単体 19/19、型チェック 0、check:core 同じ、check6-strict 17/17、vm の 5 本、ブラウザ（dev_server 8891）6 本 36 項目、precision.sh（20 万桁）合格、precision.py 6 群合格 |
| 12-15 | 301c924 | **移すだけ**：app.js の boxNum・decOf・exprNum・exprIn は core を呼ぶだけに、exactDec・roundExact・unitsValue・roundFn は core へ（値段だけが使っていた）、値段の計算と式は QalcCore.shop.price、割り勘は QalcCore.shop.split と splitExact（言葉・表示の桁・履歴に残す値は app.js のまま）。お金は写し coreMoney()（{ dec }）で渡す。index.html は app.js の前に qalc-core.js を読む。試験の道具：check6-strict は木に qalc-core.js があれば読む、math3d.cjs の M02 は qalc-core.js が間にあってよい、apk.py に新しい並び | 網 1,329/1,329 同じ（移す前と同じ基準）、check6-strict 17/17、tests/phase3/storage.cjs・tests/stats/quantile-check.cjs・tests/state-gen/generation.cjs・tests/phase1/bridge.cjs・tests/refactor/math3d.cjs 全部合格、ブラウザ（dev_server 8890、実エンジン x86）：値段・割り勘・お金の 6 本 36 項目と、数の欄を使うほかの道具の 18 本 125 項目（下の表）、型チェック 0、単体 14/14、check:core 同じ |
| 12-15 | fee3d81 | **道具**：core/src（numbers.ts、shop.ts。app.js から写しただけで、まだ使わない）、単体の試験 14 本、tsconfig.json（strict、erasableSyntaxOnly）、package.json（typescript 6.0.3、@types/node 22.20.8 を版まで固定）と package-lock.json、core/build-core.mjs（tsc → window.QalcCore の 1 つのふつうの script、文法の水準、--check）、app/assets/qalc-core.js、.github/workflows/check.yml | 型チェック 0、単体 14/14、check:core 同じ、網 1,329/1,329、check6-strict 17/17 |
| 12-15 | 970ca8d | 網：tests/refactor/price-split.cjs と基準の答え price-split.golden.json（1,329 件）、index.html の script の並びを読む tests/lib/page-scripts.cjstests/refactor/price-split.cjs と基準の答え price-split.golden.json（1,329 件）、index.html の script の並びを読む tests/lib/page-scripts.cjs | 2b7fb4f のコードで記録し、もう一度流して 1,329/1,329 同じ・終了コード 0（0.8 秒） |
| 12-15 | f5be83a | 設計の見直し 5 件（[design-review-impl-20261215.md](design-review-impl-20261215.md)） | コードを読んだ・Node で 1 件確かめた |

## ChatGPT の独立レビュー（12-15、handoff/reviews/chatgpt-20261215-refactor-review/）への対応

指示：レビュー担当 12-15 13:37（条件付き承認。ほかの道具に広げるのは下を直してから。fix/pilot-price-split-reading の続きで、この順に）。各指摘の詳しい記録は下の「指摘ごとの記録」。

| 日時 | コミット | 内容 | 試験 |
|---|---|---|---|
| 12-15 | 4771063 | 【2】QRF-06：金額・人数・率・通貨の単位・割り勘の刻みの決まりを core が守る（確かめた型 Money・People・Rate・AmountDec・Step と、それを作る関数）。price と split は読んだ欄を受け、決まりを破った最初の欄を返す。app.js は言葉を出すだけ（順番は前と同じ） | 網 1,337 件 全部同じ（答えは変わらない）、単体 28/28（決まりごとの試験）、check6-strict 17/17 |
| 12-15 | 142965a | 【2】QRF-05：10 進の数の上限 LIMITS（有効 200,000 桁、全部で 400,000 桁、指数 ±400,000）。exactDec・decOf・parseDec は超えると null（1e999999999 もすぐ）、readAmount は bad（why: size）。200,000 桁は読む | 単体（上限の 3 本）、網 1,337 件 同じ |
| 12-15 | eb9056c | 【1】QRF-04：正確な API から Number の戻り値をなくした（roundExact は単位数だけ、unitsValue と moneyStep をなくし、decCmp は Sign）。core/test/api.test.ts が TypeScript の型検査で「numbers.ts・shop.ts の公開した関数は number を返さない」を確かめる（足したときに exactDec と decCmp を見つけた） | 単体 22/22、網 同じ |
| 12-15 | 53e0406 | 【1】QRF-04 の前の**移すだけ**：Number を使う boxNum・exprNum・exprIn を core/src/legacy.ts（window.QalcCore.legacy）へ。まだ移していない道具のため | 網・単体・check6-strict 同じ |
| 12-15 | 29be52a | 【1】QRF-01・02・03：keepResult は core の 10 進の値と表示の数を 10 進で比べる、fmtDigitsDec と digitsSeen と shownBefore は 10 進の文字、割り勘の行にも exact。groupedNum の区切りを線形に（20 万桁で画面が止まるのを見つけた）。網：元の基準（2b7fb4f）は書き換えず、認めた差分を price-split.approved.json に理由つきで持つ（I1 40、I2 30、I4 7、I5 197、追加 A1 8） | 網 1,337 件（元 1,329、変えた 247、足した 8）全部同じ、例外 0、古い承認 0、理由のない承認 0、終了コード 0。単体 21/21、型チェック 0、check:core 同じ、check6-strict 17/17。A1 の 8 件を前のコミット 53fc73d のコードで流すと、17 桁の値段は「=」で残り、丸める前の値は …358,000、割り勘は #n に表示の値を使う（直す前に落ちることを確かめた） |

## 網（tests/refactor/price-split.cjs）

- 製品の JavaScript を Node の vm で動かす（check6-strict と同じやり方。エンジン・Android・ブラウザなし）。読む script は index.html の並び（tests/lib/page-scripts.cjs）なので、core の .js を足しても読み忘れない。時計は固定（履歴の時刻と CSV が毎回同じ）。
- 中身：(1) 値段の 6 つの欄（税抜・税込の向きを含む）と割り勘の 2 つの欄に、D-043 の意地悪な入力の基本セット（空欄、0、−0、1.2.3、2個3個、2 3、1e-3、10⁹⁰、10⁻⁹⁰、13 桁、17 桁、0.1、全角、小数点「,」、区切り 3 通り）とふだんの入力（1500、19.99、3割、1億、1500円、10%、2980）を、ja（3 つの数の書き方）と en（2 つ）で。0.1 を 3 つ、端数の 3 通り、割り勘の単位の全部。(2) 10 言語（それぞれの数の書き方と地域の通貨）で、例のボタンと小数のある値段・合計の行を全部。(3) 保存と読み込み：行を履歴に入れる → CSV → 新しいページで読む → #n で次の計算 → もう一度 CSV、表示の桁を有効 2 桁にしても #n が同じ（R6-06）、道具の欄を別の数の書き方で開き直す（toolSaved、4 通り × 13 の値）。
- 判定：基準の答えの全部の件があり、全部同じで、余分がなく、例外がないときだけ終了コード 0。`--write` で基準を書き直す（意図した変更として記録したときだけ）。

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
- 作り方：core/build-core.mjs が tsc（package.json で版を固定）の出力をメモリで受け、モジュールごとに window.QalcCore.<名前> に包んで app/assets/qalc-core.js（1 つのふつうの script）にする。許すのは export function、export const、core/src の別のモジュールからの名前つきの import だけ。できた script を TypeScript の構文の木で調べ（ES2020、`?.`・`??`・`#`・import・export がない）、vm でふつうの script として動かす。`--check` はコミットした .js と同じかを見る（CI）。/tools/ は .gitignore にあるので core/ に置いた。
- 設定は写しで渡す：数の書き方は boxNum(t, nf || NF) の nf、お金は coreMoney()（{ dec } の凍ったオブジェクト）。core は S・NF・MONEY を読まない。
- 表示の桁（fmtDigits と digitsSeen）、言葉（tr）、履歴に残す値（kept）は app.js に残した（design-review-impl の 2）。

## 型チェックと CI の準備（ファイルを置いただけ。GitHub の設定は触っていない）

- tsconfig.json：strict、erasableSyntaxOnly、verbatimModuleSyntax、target・lib es2020、module nodenext、noEmit（作るのは build-core.mjs）。対象は core/src と core/test。
- package.json：typescript 6.0.3、@types/node 22.20.8（版まで固定）、package-lock.json（npm の公式の置き場と integrity つき）。npm run typecheck・build:core・check:core・test・test:net。製品には入らない（/node_modules/ は .gitignore に足した）。
- .github/workflows/check.yml：push と pull_request で、npm ci --ignore-scripts → 型チェック → check:core → 単体 → 網 → check6-strict。permissions は contents: read だけ、actions/checkout と actions/setup-node は完全な SHA で固定（v7.0.1 3d3c42e5…、v7.2.0 8fccf151…。12-15 に git ls-remote で確かめた）、Node 22.23.5、persist-credentials: false、鍵やシークレットなし、10 分で止める。
- オーナーと一緒にすること：Actions を有効にする、「SHA で固定していない actions を止める」設定をオンにする。CI はまだ一度も GitHub で動いていない（手元で同じコマンドを流しただけ）。

## 動きを変える直し（fix/pilot-price-split-reading）

### 意図した変更の一覧（網の基準を書き直した理由）

| # | 変わること | 網の件数 | 例 |
|---|---|---|---|
| I1 | 数字と数字の間の空白は、3 桁ごとの区切りのときだけ認める。「2 3」は数でない（その欄の今までの誤りの言葉で知らせる） | 40（値段の 6 欄・割り勘の 2 欄 × 5 つの数の書き方） | ja-dot/price.price/2 3：25円 → 「値段は 1500 のような数にしてください」。ja-dot/split.n/2 3：23 人で割る → 「人数は 1 以上の整数にしてください」 |
| I2 | 13 桁・17 桁の数も全部の桁で計算し、式にも全部の桁を書く | 30 | ja-dot/price.price/12345678901234567：13,580,246,791,358,020円・式 …568 → 13,580,246,791,358,023円・式 …567。en-dot/split.n/12345678901234567：1 人 0.00・集めすぎ −10,000.00 → 0.01・123,456,789,002,345.67 |
| I3 | 空白だけの欄は空欄（「入れてください」の言葉。税と割引は 0）。今までは「数でない」の言葉 | 0（網の入力にない） | 値段「   」：「値段は 1500 のような数に…」→「値段を入れてください」 |

ほかの 1,259 件（10 言語の表示、保存と読み込み、道具の欄の書き直し、ふだんの入力）は同じ。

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

- GitHub の上での CI（Actions がまだ有効でない）。
- 全体試験・800 問（値段・割り勘と数の読み方に関係する試験だけを流した）。実機。
- P4（履歴の CSV の桁区切り）：段 2 の codec の範囲で、このパイロットでは直さない（値段・割り勘に限らない）。
- 値段・割り勘のほかの道具の欄（boxNum のまま。P1・P2 と同じ型が残る）：R3 で移す。
- fix/ のブラウザの試験は値段・割り勘・お金の 6 本だけ（ほかの 18 本は移すだけのコミットで流した。fix/ はほかの道具に触れていない）。
