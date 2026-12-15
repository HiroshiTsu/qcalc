# パイロット：値段・割り勘を .ts の core に移す（refactor/pilot-price-split）

- 担当：Claude（開発チャット「QCalc実装」）。指示：レビュー担当 12-15 12:38（D-042、D-044〜D-046）。
- 基点：integration/2.0.1-codex の 2b7fb4f。
- 対象：app/assets/app.js の値段（openPriceTool）と割り勘（openSplitTool、splitExact）、数の読み方（boxNum とその周り）、新しい core（.ts と、tsc から作る .js）、試験（tests/refactor/）、型チェックと CI の準備（tsconfig.json、package.json、.github/workflows/check.yml）。
- 目的：設計（refactor-design 第 6 版）の手順が、1 つの道具で回るかを確かめる。網を先に作り、移すだけのコミットと動きを変えるコミットを分ける。
- 守ること：20 万桁、精度、10 言語、Pro の境目、保存の互換。core で JavaScript の Number にして精度を落とさない。文法は今の水準（`?.`・`??`・`#` なし）。GitHub の設定は触らない（ファイルを置くだけ）。
- 状態：移すだけのコミット（301c924）まで済み。動きを変えるコミットは fix/pilot-price-split-reading（この上に作る）。

## 進み具合（新しい順）

| 日時 | コミット | 内容 | 試験 |
|---|---|---|---|
| 12-15 | 301c924 | **移すだけ**：app.js の boxNum・decOf・exprNum・exprIn は core を呼ぶだけに、exactDec・roundExact・unitsValue・roundFn は core へ（値段だけが使っていた）、値段の計算と式は QalcCore.shop.price、割り勘は QalcCore.shop.split と splitExact（言葉・表示の桁・履歴に残す値は app.js のまま）。お金は写し coreMoney()（{ dec }）で渡す。index.html は app.js の前に qalc-core.js を読む。試験の道具：check6-strict は木に qalc-core.js があれば読む、math3d.cjs の M02 は qalc-core.js が間にあってよい、apk.py に新しい並び | 網 1,329/1,329 同じ（移す前と同じ基準）、check6-strict 17/17、tests/phase3/storage.cjs・tests/stats/quantile-check.cjs・tests/state-gen/generation.cjs・tests/phase1/bridge.cjs・tests/refactor/math3d.cjs 全部合格、ブラウザ（dev_server 8890、実エンジン x86）：値段・割り勘・お金の 6 本 36 項目と、数の欄を使うほかの道具の 18 本 125 項目（下の表）、型チェック 0、単体 14/14、check:core 同じ |
| 12-15 | fee3d81 | **道具**：core/src（numbers.ts、shop.ts。app.js から写しただけで、まだ使わない）、単体の試験 14 本、tsconfig.json（strict、erasableSyntaxOnly）、package.json（typescript 6.0.3、@types/node 22.20.8 を版まで固定）と package-lock.json、core/build-core.mjs（tsc → window.QalcCore の 1 つのふつうの script、文法の水準、--check）、app/assets/qalc-core.js、.github/workflows/check.yml | 型チェック 0、単体 14/14、check:core 同じ、網 1,329/1,329、check6-strict 17/17 |
| 12-15 | 970ca8d | 網：tests/refactor/price-split.cjs と基準の答え price-split.golden.json（1,329 件）、index.html の script の並びを読む tests/lib/page-scripts.cjstests/refactor/price-split.cjs と基準の答え price-split.golden.json（1,329 件）、index.html の script の並びを読む tests/lib/page-scripts.cjs | 2b7fb4f のコードで記録し、もう一度流して 1,329/1,329 同じ・終了コード 0（0.8 秒） |
| 12-15 | f5be83a | 設計の見直し 5 件（[design-review-impl-20261215.md](design-review-impl-20261215.md)） | コードを読んだ・Node で 1 件確かめた |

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

## 未実施

- GitHub の上での CI（Actions がまだ有効でない）。
- 全体試験・800 問（値段・割り勘と数の読み方に関係する試験だけを流した）。実機。
- 動きを変える直し（P1〜P3）：fix/pilot-price-split-reading で行う。P4（履歴の CSV）は段 2 の codec の範囲で、このパイロットでは直さない。
