# QCalc 統合前の引き継ぎ

2026-12-12、Claude Code・Gemini・ChatGPT 共通。Codex は 442dc9a 起点の独立ブランチ codex/integration-review で資料と試験だけを担当。アプリの変更・既存ブランチへのマージなし。第4段階までGitHubへ保存済み。この資料の外部公開は未承認。

## 最初に確認すること

- 作業前に git fetch origin、git worktree list、git status と AGENTS.md を確認する。担当ファイルを共有し、他者の変更を上書きしない。既存の担当Bは通信・保存。3D、CAD、AR、課金、計算エンジンは引き渡し前に変更しない。専用ブランチのpushは承認後のみ。mainへの直接push、マージ、force pushは禁止。
- ここでのmainは origin/main d98bd38（2.0.0 / 53）。元のPCのmainは ad5328e のままなので取り違えない。ブランチ名だけで担当AIを推定しない。直近の非Codex先端は通信分離、タブレット画像、2.0.1、ストア画像・動画。未公開の作業は確認できない。
- [全22コミット](commits.md)・[先端IDと分岐](branches.tsv)・[ファイル一覧](files.tsv)・[全55組の比較](pairs.tsv)・[競合箇所](conflicts.tsv)・[試験結果](results.md)・[SH-M26の手順](device.md)。
- ファイル一覧は比較元を指定して読む。mainとの差分と、前段階または開発版2.0.0との差分が両方ある。件数はリネームを追加・削除に分ける。競合はGit 2.53の merge-tree を一時オブジェクト領域で実行した予測。参照は更新していない。自動適用できても機能の互換性は別途試験する。

## ブランチと重複

|先端|mainとの差分ファイル数|内容と扱い|
|---|---:|---|
|main d98bd38|0|公開用の基準|
|feature/2.0.0 7a8e364|240|WORK-IN-PROGRESS.md と ui-review/ 239件。appの差分なし。公開対象外|
|feature/2.0.1 55d2203|246|上記240件とレビュー依頼カウントの6件。version.properties はまだ2.0.0 / 53|
|chatgpt/refactoring 7418cb8|3|app.js、index.html、engine-bridge.js。b25030c の同一差分を採用済み|
|codex/phase1-baseline 15d102b|8|共同開発ルール、精度・通信・画面・保存試験|
|codex/phase2-quality c28c6be|16|日本語大容量ファイルの読込、精度・APK検査。通信・回転は候補|
|codex/phase3-refactoring a4a20f2|25|不正UTF-8の検出、異常系試験、同期例外時解放とJSON復元の候補|
|codex/phase4-performance 442dc9a|32|通信解放・JSON復元を本体に採用、容量超過時の旧データ保護と一時メモリ削減|
|store/tablet-2.0 826f2a4|343|7a8e364から103件、タブレット画像と制作スクリプト|
|store/feature-graphic-2.0 433b13b|254|同14件、ストア画像と制作スクリプト|
|store/video-2.0 c1b35fd|407|同167件、動画・字幕・ナレーション・制作ツール|

## 統合判断の順序（未実行）

1. d98bd38 → 15d102b → c28c6be → a4a20f2 → 442dc9a は一直線。第4段階に第1〜3段階は全て含まれる。mainと第4段階は競合0。製品コードの差分は app/assets/{app.js,index.html,engine-bridge.js} と StateStore.java。テスト内の履歴参照を使う場合は個別コミットを失う統合方式や浅いクローンに注意。
2. 7418cb8 と b25030c の安定patch-idは 256032cdbe007a77873d384c806c5b4815dd6c88 で一致し、assets の全内容も一致。第4段階との直接統合予測は engine-bridge.js が追加同士で1件競合。古い分離版や tests/phase2、phase3 の通信・保存パッチを重ねない。3D回転の tests/phase2/app.js.patch は候補のまま。
3. feature/2.0.1 と公開系の共通祖先は1.11.0の 6c32595。mainと5件、第4段階と7件競合する。後者は app/assets/{app.js,ar.js,cad.js,index.html,it.js}、StateStore.java、tests/ui/README.md。以前の「競合なし」は2.0.0以降の差分だけを当てた場合。履歴全体には当てはまらない。
4. 2.0.1担当が ab388bb → 55d2203 の2件だけを独立環境で検討する。差分は app/assets/{app.js,ar.js,cad.js,it.js}、tests/ui/{README.md,test-review201.js}。第4段階に対し git diff 7a8e364 55d2203 | git apply --check は成功。IT・CAD・AR、定規・分度器のレビュー依頼カウントは第4段階に未反映。担当者と試験用APIを揃え、test-review201.js、通信、保存、Pro、10言語、実機試験を再実施。候補の結合動作は未検証。
5. ストア3枝は7a8e364からの専用差分だけを検討する。第4段階との履歴全体では各3件（app.js、index.html、StateStore.java）競合。制作物と制作ツールを分けてレビューし、公開用に作業メモや ui-review/ を混入させない。

## 残課題と担当提案

- 保存担当が先に扱う課題は世代の逆転。[再現試験](audit.cjs)で通常サイズのネイティブ非同期書込だけを失敗させ、localStorageが2でも1を読むことを両版で確認。これはPCの模擬試験。旧確定データは残るが最新値を復元できない。破損時の代替読込だけでは解消しない。
- 案として、同じ論理キーの両コピーに永続的な単調増加の世代と削除記録を持たせ、有効で新しい方を選ぶ。両方失敗したらユーザーへ未保存を通知する。時計への依存や値と別の世代ファイルだけの更新を避ける。従来の生JSON、MainActivityやLangの直接参照、復元・初期化、保留書込、片側失敗、クラッシュ、削除復活を試験してから移行を決める。今回は実装なし。
- 端末担当は保護ONで実機試験。既存アプリや実データには触れない。起動時間・WebView長時間動作は下記資料の条件で再確認。試験結果と担当解除を記録してから次へ引き渡す。
