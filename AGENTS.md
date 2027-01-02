# QCalc 共同開発

- 作業前に GitHub の先端、git status、git worktree list、対象ブランチの README、引き継ぎ資料を確認する。開発履歴と公開履歴は異なる。コミット数だけで統合範囲を判断しない。
- 1担当につき専用 worktree とブランチを使う。着手前に共有の作業記録で担当、基点、対象パス、目的、状態を照合し、担当を宣言する。ローカルの記録は他の環境に自動共有されない。別環境で同じファイルが作業中なら共同編集を止め、引き渡し後に最新差分を再確認する。未公開の変更や担当が不明なら、独立した試験を先行する。
- 他者の変更を破棄・上書きしない。force push、main への直接 push・マージは禁止。作業用のブランチ（fix/、feature/、refactor/、spike/）へは、変更と試験結果を引き継ぎ資料に書いたうえで push してよい。integration/ と release/ への push はオーナーの承認後に行う。
- 変更は責務ごとに小さく試験・コミットする。動作変更とコード移動は分ける。担当、理由、基点、対象、試験条件、結果、未実施、残課題、担当解除を記録する。試験の期待値を変える場合は理由と根拠も残す。
- 20万桁、精度、UI、10言語、課金境界、Android 16 のデバイス保護 ON を維持する。保護を解除しない。エンジンやパッチの変更はオーナー判断。不要な依存追加を避け、端末・Play Console の確認はオーナーと行う。
- 開発用 WORK-IN-PROGRESS.md と ui-review/ は公開用 main から除外する。UI変更時は既存手順に沿って問題、対策、前後の画面とタップ数を記録する。
- 基準試験と作業記録は [tests/phase1/README.md](tests/phase1/README.md) を参照する。
- 画面のコード app/assets/app.js は page/app/ の部品（1 つ 1,500 行以下）をつないで作る（2.2.0 の R4）。直すのは部品で、`npm run build:app` で app.js を作り、両方をコミットする。CI が同じかを確かめる。[page/app/README.md](page/app/README.md)
- コミットは全員 HiroshiTsu <HiroshiTsu@users.noreply.github.com> の名前で、署名なし（git -c commit.gpgsign=false）で作る。Co-Authored-By、Claude-Session などの行は付けない。
- 製品のブランチ（integration/、release/、main）に入れてよいライブラリは、オーナーが承認した ARCore、occt-import-js（OpenCASCADE）、Giac、MathLive、MathJax 4、Filament だけ（[handoff/plan/decisions.md](handoff/plan/decisions.md) の D-004、D-013、D-014）。承認済みのものも、まず spike/ で PoC の基準（容量、デバイス保護 ON、20 万桁、10 言語、既存機能、ライセンス）を通し、関門 G1・G2 を通ってから integration に入れる。SymPy、SymEngine、Cortex Compute Engine、Pyodide は製品に入れない。そのほかのライブラリは比較のための試作（spike/）にだけ置いてよい。アップロード鍵（keystore）とパスワードはコミットも表示もしない。AAB の Play へのアップロードはオーナーが行う。
- Codex と Claude の成果を統合した記録は [handoff/integration/claude-integration.md](handoff/integration/claude-integration.md) を参照する。

## 高精度計算の必須要件（全員、2026-12-12）

QCalc は最大 200,000 桁の高精度計算に対応している。どの変更でも次を守る。詳しくは [handoff/plan/next-gen-plan.md](handoff/plan/next-gen-plan.md) の §5.1。

- 最大 200,000 桁の計算精度を落とさない。
- libqalculate、GMP、MPFR、FLINT（旧 Arb）による今の高精度計算の土台を保ち、強くする。記号計算は Giac を別プロセスで加えて補う（置き換えない）。SymPy は PC の試験の答え合わせだけに使う。
- 数値を JavaScript の Number や GPU の浮動小数点数に変えて精度を失わない。エンジンとの受け渡しは文字列で行う。
- 数式の入力、解析、計算結果、履歴、保存、再編集のすべてで精度を保つ。
- 100 万桁以上の計算は、実現できるかを調べる（時間、メモリ、保存の上限を測る）。
- 速度、メモリ、誤差の保証、特殊関数の範囲を良くする。
- Android 16 のデバイス保護 ON を保つ。
- 数値や表示に触れる変更では、変更の前の版と後の版を 20 万桁の回帰試験（tests/phase4/precision.sh ほか）で比べ、精度が落ちていないことを示す。

## 不具合と再発防止（全員、2026-12-15、D-042・D-043）

詳しくは [handoff/quality/](handoff/quality/)。

- 不具合を直したら、[defect-record-template.md](handoff/quality/defect-record-template.md) の 9 項目を記録に書く。個人の責任ではなく、設計・仕様・試験のどこで防げたかを書き、追えないことは「未確認」と書く。
- 新しい機能・道具は、[checklist-new-feature.md](handoff/quality/checklist-new-feature.md) を記録に写して答える。理由のない「いいえ」は統合しない。
- 数の欄は共通の読み方の関数で読み、「空欄」「数」「数でない」を分ける。数でないものを空欄として扱わず、代わりにその欄の誤りとして知らせる。
- 保存する値は表示の文字ではなく内部の形にし、表示は読み込んだ後に作る。保存と読み込みには「書く → 読む → #n・ans で次の計算」の試験を付ける。#n が指す値は表示の桁の設定で変えない。
- 枝を渡す前に `node tests/ci/here.mjs` を流す（GitHub の check と同じ 110 の段を、手元で約 6 分。2027-01-02）。落ちた段は、渡す前に直す。
- 自動の試験は終了コードで判定し、全部の項目がそろって例外がないときだけ成功にする（例：tests/review6/check6-strict.cjs）。出力の文字だけで合格にしない。
- 作り直し（リファクタリング）は、移すだけのコミットと動きを変えるコミットを分け、移す前後で同じ試験が通ることを示す。

## ライブラリーの更新（全員、2026-12-23、D-152・D-153）

- 使っているライブラリーは、いつも全部、最新の安定版にする（D-153、2.2.1 から）。リリースを予定する時に必ず更新する。更新は、その版の作業の最初に行う（最後に入れると、確かめ直しが最初からになる）。出す前にもう一度調べる。
- 中身を決めた時と、AAB を作る前に `node tests/release/newest.mjs` を流し、「OLD」と「NOT ASKED」を全部見て、表を版の計画に書く（D-256。前の `handoff/plan/libs-newest.sh` の代わり）。わざと上げない物は、理由と一緒に tests/release/newest-held.tsv に書く。alpha・beta・rc は使わない。承認されていない新しいライブラリーは足さない。
- 1 つのライブラリーにつき 1 コミット。版、SHA-256、licenses.js、README を同じコミットで直し、そのライブラリーを使う機能を、前の版と並べて確かめる。
- 更新すると悪くなる時は、上げずに理由を記録し、オーナーに知らせる。安全上の修正は、次の版を待たずに知らせる。

## 担当（2026-12-12 から）

- オーナー（HiroshiTsu）：承認、Play Console、実機（AQUOS sense8 SH-M26、Android 16 のデバイス保護 ON）の試験、AAB のアップロード。
- Claude（開発チャット「QCalc実装」、旧名「Qalculate Android版」）：機能の追加と不具合の修正、全体試験（約 3,000 項目）、APK・AAB のビルド。2026-12-12 からは、動作を変えないリファクタリング（app.js の分割）、試験の自動化、性能の測定も担当する（[handoff/agents/qcalc-impl.md](handoff/agents/qcalc-impl.md)）。
- Claude（指示役・レビュー担当）：作業の振り分け、技術選定の案、進捗の管理、統合、レビュー、品質の関門、ストアと告知の作業。
- Codex：当面は割り当てなし（2026-12-12 からリファクタリングは QCalc実装 が担当）。指示役が新しく書くまで、handoff/agents/codex.md の作業は行わない。
- ChatGPT：独立したコードレビュー。GitHub のソース、AGENTS.md、CLAUDE.md、引き継ぎ資料、試験結果を読み、結果を handoff/reviews/ に書く。
- 今の作業の割り振りは [handoff/integration/next-tasks.md](handoff/integration/next-tasks.md) にある。
- 全体の計画（2.0.x の安定化と次世代版）は [handoff/plan/next-gen-plan.md](handoff/plan/next-gen-plan.md)、エージェントごとの作業指示書は [handoff/agents/](handoff/agents/)、決めたことの記録は [handoff/plan/decisions.md](handoff/plan/decisions.md) にある。結果と判断は GitHub に書き、チャットにだけ残さない。

## ブランチ

- 新機能と不具合の修正は feature/ と fix/、リファクタリングは refactor/ に分ける。1 つのブランチやコミットに両方を混ぜない。
- 次世代版の試作は spike/<名前>、設計は plan/ に置き、integration・release・main には入れない。結果は handoff/poc/<名前>/ に書く。
- 統合は integration/ で行う。全体試験、AAB、実機試験、レビューが済んでから release/ を作る。main へは、オーナーの承認後にだけ入れる。
- 試験は、流したものだけを結果に書く。流していない試験を合格として扱わない。

## 次の版の公開（2026-12-12 決定 D-013）

- 2.0.1 の修正だけを先に公開しない。修正、リファクタリング、新しいライブラリ（Giac、MathLive、MathJax 4、Filament）を integration にまとめ終えてから、全体試験を 1 回だけ流して公開する。
