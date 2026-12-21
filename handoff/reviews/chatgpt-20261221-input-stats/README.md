# QCalc 2.2.0 独立レビューの検証手順

基点は HiroshiTsu/qcalc の 2fffed86e647a8f5269c6e1c4a285b9d52e6dee8。Node.js 24.24.0、Linux x64 で検証しました。GitHub 操作や配布物の更新は含みません。既存のテストは指定リポジトリに含まれています。テストの個人データは不要です。

## ファイル

- QCalc-2.2.0-Review-2fffed86.md は優先順・再現条件・残課題です。CLAUDE.md は担当者に渡す指示文です。
- proposal.patch は page/app/ の10部品だけを変更する試案です。生成物を含みません。適用前に個々の設計判断を確認してください。
- review-220.cjs は37件の独立試験です。既存 history-review-220.cjs のセットアップを読み込み、試験対象の関数を VM に公開します。テストファイルや生成物は書き換えません。A15 は統計パネルの描画直前で読取値を観測、A16 はリポジトリの実コードから式生成区間を取り出し、描画先を代替しています。関数名やソースの構造を変えた場合は抽出箇所も更新してください。
- bench.cjs は長い入力と履歴の短い計測、bench300.cjs は2つの作業ツリーを交互に測る300行の試験です。
- layout.cjs は Playwright と Chromium のある環境向けの補助案です。構文確認のみ。Android 実機試験を別途行ってください。
- logs/ は実行記録です。extra-original.txt には修正前の期待された失敗とスタックが入っています。core.txt の MODULE_TYPELESS_PACKAGE_JSON は Node の読み込み警告です。perf ファイルの compare は CSV 解析込み、bench300.txt の match は解析済みです。

## 再実行

信頼できる指定コミットのリポジトリ直下で、下記の PACK を ZIP の展開先の絶対パスにします。試案用には空きパスを使います。既存の作業ツリーには変更を加えません。

~~~bash
PACK=/absolute/path/to/unpacked-review
BASE=2fffed86e647a8f5269c6e1c4a285b9d52e6dee8
TMP="$(mktemp -d)"
git worktree add --detach "$TMP/original" "$BASE"
git worktree add --detach "$TMP/trial" "$BASE"
cd "$TMP/original"
node --test tests/refactor/input-review-220.cjs tests/refactor/history-review-220.cjs
node --test core/test/numbers.test.ts core/test/symbols.test.ts
node --test "$PACK/review-220.cjs"
# ここでは失敗が27件、成功が10件で終了コード1となることを確認する
node "$PACK/bench.cjs"
cd "$TMP/trial"
git apply --check "$PACK/proposal.patch" && git apply "$PACK/proposal.patch"
git diff --check
cat page/app/*.js | node --check
node --test tests/refactor/input-review-220.cjs tests/refactor/history-review-220.cjs
node --test "$PACK/review-220.cjs"
node "$PACK/bench.cjs"
cd "$TMP/original"
node "$PACK/bench300.cjs" "$TMP/trial"
~~~

試案の生成確認は、試案用ツリー内でプロジェクトの開発依存を準備して npm run build:app、npm run check:app を実行します。続けて型、依存、回帰、実エンジン試験を行います。UI補助案は Playwright を Node が読み込める環境で CHROME にブラウザ実行ファイルを指定し、リポジトリ直下から node "$PACK/layout.cjs" "$TMP/shots" で実行します。画面上の算術結果は固定の模擬値です。検算には使えません。
