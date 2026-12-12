# QCalc 共同開発

- 作業前に GitHub の先端、git status、git worktree list、対象ブランチの README、引き継ぎ資料を確認する。開発履歴と公開履歴は異なる。コミット数だけで統合範囲を判断しない。
- 1担当につき専用 worktree とブランチを使う。着手前に共有の作業記録で担当、基点、対象パス、目的、状態を照合し、担当を宣言する。ローカルの記録は他の環境に自動共有されない。別環境で同じファイルが作業中なら共同編集を止め、引き渡し後に最新差分を再確認する。未公開の変更や担当が不明なら、独立した試験を先行する。
- 他者の変更を破棄・上書きしない。force push、main への直接 push・マージは禁止。専用ブランチの push も変更と試験結果を報告し、オーナーの承認後に行う。
- 変更は責務ごとに小さく試験・コミットする。動作変更とコード移動は分ける。担当、理由、基点、対象、試験条件、結果、未実施、残課題、担当解除を記録する。試験の期待値を変える場合は理由と根拠も残す。
- 20万桁、精度、UI、10言語、課金境界、Android 16 のデバイス保護 ON を維持する。保護を解除しない。エンジンやパッチの変更はオーナー判断。不要な依存追加を避け、端末・Play Console の確認はオーナーと行う。
- 開発用 WORK-IN-PROGRESS.md と ui-review/ は公開用 main から除外する。UI変更時は既存手順に沿って問題、対策、前後の画面とタップ数を記録する。
- 基準試験と作業記録は [tests/phase1/README.md](tests/phase1/README.md) を参照する。
- コミットは全員 HiroshiTsu <HiroshiTsu@users.noreply.github.com> の名前で、署名なし（git -c commit.gpgsign=false）で作る。Co-Authored-By、Claude-Session などの行は付けない。
- 新しいライブラリは ARCore と occt-import-js（OpenCASCADE）以外は追加しない。アップロード鍵（keystore）とパスワードはコミットも表示もしない。AAB の Play へのアップロードはオーナーが行う。
- Codex と Claude の成果を統合した記録は [handoff/integration/claude-integration.md](handoff/integration/claude-integration.md) を参照する。
