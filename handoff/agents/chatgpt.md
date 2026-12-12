# ChatGPT への作業指示書

- 最終更新：2026-12-12（指示役）
- 対象：https://github.com/HiroshiTsu/qcalc の integration/2.0.1-codex ブランチ（c68b3a9 以降）

## 役割

独立したレビューと検証です。開発した担当とは別の目で、誤り、抜け、根拠のない主張を見つけます。コードは変えません（頼まれた時を除く）。

## 最初に読むもの

1. AGENTS.md、CLAUDE.md
2. handoff/plan/next-gen-plan.md（この計画の全体）、handoff/plan/decisions.md
3. handoff/integration/README.md、results.md、claude-integration.md、next-tasks.md

## 書き方と置き場所

- レビューは handoff/reviews/chatgpt-YYYYMMDD-<対象>.md に書きます。
- 直接コミットできない場合は、Markdown の全文をオーナーに渡してください。指示役が内容を変えずにコミットします。
- 指摘ごとに：重要度（CRITICAL、HIGH、MEDIUM、LOW）、ファイルと行、起きる場面（入力、状態、結果）、直し方、確かめた方法（読んだだけ、手元で動かした、計算した）を書きます。
- 版、ライセンス、仕様は公式の情報源（公式サイト、リポジトリ、公式ブログ）で確かめ、URL を書きます。確かめられなかったことは「未確認」と書きます。

## 作業（この順に）

### R-1 統合候補のコードレビュー

- 対象：app/assets/engine-bridge.js、app.js の store.get・store.set と Bridge まわり、app/src/io/github/hiroshitsu/qcalc/StateStore.java、2.0.1 のレビュー依頼の変更（ab388bb、55d2203）。
- 指示役のレビュー（handoff/integration/claude-integration.md）と違う結論があれば、理由を書く。

### R-2 保存の世代の修正のレビュー

- Claude 開発チャットが fix/state-generation をプッシュした後に行う。
- 見るところ：古い形（世代のない JSON）の読み込み、片方だけの書き込みの失敗、強制終了、削除したものの復活、時計に頼っていないこと、試験が実際に流れているか。

### R-3 技術情報の確認

- next-gen-plan.md の §6 の表（最新版、ライセンス、Android での使い方）と §6.2（デバイス保護）を、公式の情報で確かめる。
- 特に：SceneView のライセンス、Giac の GPL v3 を別プロセスで使う場合の扱い、デバイス保護が WebView（Chrome ではなく）にも効くか、MTE を有効にする条件。
- 結果：handoff/reviews/chatgpt-YYYYMMDD-tech.md

### R-4 全機能の一覧

- ソースから、QCalc の機能を一覧にする：機能、画面、主なファイルと行、無料か Pro か、それを確かめる試験（tests/ のファイル）。
- 次世代版の提案（第1版の §6〜§12）と比べ、「既にある」「一部ある」「ない」を分ける。
- 結果：handoff/plan/features.md

### R-5 数学の問題集（PoC-3・PoC-4 用）

- 代数（因数分解、方程式、連立、不等式、グレブナー基底）、微積分（微分、不定・定積分、広義積分、極限、級数）、微分方程式、線形代数、複素数、特殊関数から、答えが分かっている問題を 200 問ほど作る。
- 各問に、正しい答え、答えの根拠（導き方か出典）、「解がない」問題か「普通のエンジンでは解けない」問題かの区別を付ける。
- 20 万桁の試験用に、定数（π、e、√2、ln 2 など）の基準値の出典と、確かめ方（桁の一部や sha256 など）をまとめる。
- 結果：handoff/poc/problem-sets/（問題は機械で読める形、例えば JSON か CSV）

### R-6 競合・専門ソフトとの比較

- 第1版の §15 の表（Mathematica、Maple、MATLAB、GeoGebra、Desmos、Qalculate! など）について、QCalc に取り入れる価値のある機能と操作、Android での実用性、ライセンスの面を短くまとめる。
- 結果：handoff/plan/competitors.md

### R-7 PoC の報告のレビュー

- handoff/poc/ に結果が出たら、測り方、条件、数字、採否の案を確かめる（関門 G1）。

### R-8 数学の問題集（1,000 問、PoC-12 用、2026-12-13 の提案から）

- 91 問（handoff/integration/cas-giac/problems-prod.json）を基に、分野、難しさ、定義域、特異点、例外を広げる。各問題に正しい答えと、その根拠（導出、または mpmath の高い精度の値）を付ける。
- 評価だけに使う問題を分け、別のファイルにする。乱数で作る時は種を書く。置き場所：handoff/reviews/problems/。

### R-9 一般的な解き方の導出（PoC-11 用）

- D09・D12 と似た問題の解き方（項別積分と収束の条件、対称性と倍角、ベータ関数の微分）を、適用の条件と反例を付けて書く。答えだけを書き込む案は出さない。

### R-10 検算の結果の独立した確認（PoC-10・PoC-11 のレビュー）

- 開発チャットの検算と解き方の結果を、PC の SymPy と mpmath で独立に確かめる。製品に SymPy を入れる案は出さない（D-014）。

## 守ること

- 流していない試験を合格として扱わない。自分で動かしていない数字は「報告の値」と書く。
- 外部サービス（Play Console、YouTube、GitHub の設定）は操作しない。
- 推測と確認済みの事実を分けて書く。
