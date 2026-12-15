# Claude「QCalc実装」（開発チャット）へのリファクタリングの作業指示書

- 最終更新：2026-12-12（指示役）。「QCalc実装」は Claude の開発チャット（旧名「Qalculate Android版」）です。Codex に予定していた作業を、オーナーの指示（12-12 21:17）でこのチャットが担当します。
- 順番：先に handoff/agents/claude-dev.md の A-1（保存の世代の修正、fix/state-generation）を終えてプッシュし、その後でこのファイルの C-1 から始めます。
- 全体試験（約 3,000 項目）は、保存の世代の修正、リファクタリング、ChatGPT のパッチの全部を integration にまとめた後、AAB を作る直前に 1 回だけ流す（オーナーの指示、12-12 22:09、決定 D-011）。途中では、変えた所に関係する試験と 20 万桁の試験だけを流す。 ここのリファクタリングも次の版（2.0.1）に一緒に入れます。
- 基点：integration/2.0.1-codex の最新。Codex の第1〜4段階の成果は統合済みです（024ac18）。同じ作業は繰り返さないでください。

## 最初に読むもの

1. AGENTS.md、CLAUDE.md
2. handoff/plan/next-gen-plan.md の §2（トラック）、§3（済んだ作業）、§10（関門）
3. handoff/integration/next-tasks.md の 3、handoff/integration/claude-integration.md

## 前提

- 担当はトラック C（動作を変えないリファクタリング）と、試験・測定の仕組みです。Codex に予定していた作業を引き継ぎます（Codex の第1〜4段階の成果は統合済み）。
- 1 回の作業で終わる単位に区切り、終わるたびに結果を書いてコミットします。途中で止まっても、続きから始められるようにします。
- refactor/ のブランチでは、保存（app.js の store、StateStore.java）と Bridge（engine-bridge.js）に、fix/state-generation が integration に入るまで触りません（同じ所を 2 つのブランチで変えないため）。

## 先に確かめること

- ChatGPT が作ったパッチ 2 つ（mathview.js の整理と 5,141 件の比較の試験、通信の試験）は、指示役が refactor/chatgpt-patches に入れて試験しました（handoff/refactor/chatgpt-patches.md）。mathview.js と通信の試験は、ここを土台にし、同じ作業を繰り返さないでください。
- ChatGPT の PR #14（chatgpt/refactoring、通信の分離）は、統合版に改良版が入っているので取り込みません。
- 数値や表示に触れる変更では、next-gen-plan.md §5.1 の 20 万桁の回帰試験を前と後で流します。

## 作業（この順に）

### C-1 3D の計算を math3d.js に分ける（refactor/math3d）

- rotAzEl、rotMul、rotAxis、rotFix など、3D の純粋な計算を、engine-bridge.js と同じ形で app/assets/math3d.js に分ける。index.html の読み込み順も合わせる。
- tests/phase2/app.js.patch（関数の位置を動かすだけの案）は取り込まない（決定 D-009）。
- 試験：tests/phase2/rotation.cjs（361 角度）、3D と CAD の画面試験（test-cad3d200.js など）、C-3 の描画の前後比較。
- 結果：handoff/refactor/math3d.md（変えたファイルと行、試験の前後、未実施）

### C-2 app.js の分け方の一覧（コードは動かさない）

- app.js の中で、画面や状態に触らない純粋な関数（数の表示、単位の変換表、3D と 2D の計算、CAD の幾何など）を一覧にする。関数名、行、依存、使っている場所、試験の有無。
- 分ける順番を提案する（試験のしやすさ、変更の少なさ、効果の大きさで）。
- 結果：handoff/plan/app-js-modules.md。分割はこの一覧に指示役とオーナーが合意してから。

### C-3 3D 描画の前後比較の自動化

- tests/ui に、決まったカメラ・解像度・照明で 3D の見本（球、トーラス、回転体、液体の入った容器、透明の重なり、CAD の見本）を撮り、基準画像との差（差のある画素の割合、最大の差）を出す試験を作る。
- 同じ環境で 2 回撮って差が 0 になること（揺れがないこと）を先に確かめる。GPU や描画の方式が違う環境では基準を分ける。
- C-1 と、Claude 開発チャットの PoC-7（WebGL 2.0 の画質改善）の確認に使う。

### C-4 保存の世代の修正の後の測り直し

- fix/state-generation が integration に入ったら、tests/phase4/measure.sh を同じ条件（5 回の中央値）で流し、統合前の値（handoff/integration/claude-integration.md）と比べる。
- 結果：handoff/integration/ に追記する。

## 守ること

- 動作を変えない。コードの移動と動作の変更を同じコミットに入れない。
- main へのマージ、強制プッシュ、ブランチやファイルの削除はしない。
- 新しいライブラリは追加しない。
- 作業用のブランチ（refactor/）へのプッシュはよい。integration/ に入れるのは、試験と独立したレビュー（関門 G2）の後で、指示役が行う。
- コミットは HiroshiTsu <HiroshiTsu@users.noreply.github.com> の名前で、署名なし（git -c commit.gpgsign=false）。Co-Authored-By と Claude-Session の行は付けない。
- Play Console・YouTube・GitHub の設定などの外部サービスは、オーナーと一緒に操作するので触らない。
- 20 万桁、10 言語、無料と Pro の区分、Android 16 のデバイス保護 ON を保つ。
- 流していない試験は「未実施」と書く。

- 不具合の直しの流れ（D-043）：再現する試験を先に書き、直す前に落ちることを確かめる → 直す → 9 項目を記録 → 横展開の候補（同じ関数、同じ書き方、同じ種類の欄・CSV）を検索して一覧にする → 関係する試験に横展開の確認を足す。
- 新しい機能（D-043）：設計の前に handoff/quality/checklist-new-feature.md を読み、作り終えたら記録に写して答える。

## 報告の形

日本語で、ブランチとコミット、変えたこと、試験の前後の結果、未実施の試験、残った問題、次の一歩を書きます。
