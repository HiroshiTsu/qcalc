# 次の作業の割り振り（2026-12-12、Claude レビュー担当）

これは次の版のトラック A（修正）と C（リファクタリング）の割り振り。12-12 22:46 の決定（D-013）で、次の版は新しいライブラリ（Giac、MathLive、MathJax 4、Filament）も入れ終えてから公開する。2.0.1 の修正だけを先には出さない。全体の計画と次世代版は handoff/plan/next-gen-plan.md、エージェントごとの指示書は handoff/agents/ にある。

基点はどれも integration/2.0.1-codex。リリースのブランチは、下の 1〜4 と新しいライブラリ（next-gen-plan.md §8）がそろってから作る。公開中の 2.0.0（main d98bd38）は変えない。

## 1. Claude（開発チャット）：保存の世代の修正（P1）

ブランチ：fix/state-generation（integration/2.0.1-codex から）。

- 問題：普通の大きさのデータで、ネイティブ（StateStore）の非同期書き込みだけが失敗すると、次の起動で古いファイルが新しい localStorage より先に読まれる（Codex の audit.cjs で両版とも再現）。
- 方針（Codex の案）：同じ論理キーのネイティブと localStorage の両方に、永続的に単調に増える世代と削除の記録を持たせ、有効で新しい方を読む。両方の書き込みに失敗したら、利用者に「保存できませんでした」と知らせる。時計に頼らない。値と別の世代ファイルだけを更新しない。
- 移行：今の生の JSON（世代なし）は世代 0 として読めること。MainActivity や Lang の直接参照、復元と初期化、保留中の書き込み、片側だけの失敗、強制終了、削除したものの復活を試験してから入れる。
- 試験：audit.cjs の再現が直ること、tests/phase3/state.sh と storage.cjs、20 万桁の ans の保存と再起動。

## 2. Claude（開発チャット）：全体の検証（最後に 1 回だけ）

全体試験（約 3,000 項目）は、保存の世代の修正、リファクタリング、ChatGPT のパッチ、新しいライブラリ（D-013）の全部を integration にまとめた後、AAB を作る直前に 1 回だけ流す（オーナーの指示、12-12 22:09、決定 D-011）。途中では、変えた所に関係する試験と 20 万桁の試験だけを流す。 指示役が integration にまとめてから依頼する。

- 全体試験（約 3,000 項目、これまでの数え方）。
- APK と AAB のビルド（versionName 2.1.0、versionCode 54、D-015。鍵はコミットしない）。
- 20 万桁の実計算（√2 と ans の保存・再起動、tests/phase4/precision.sh と tests/phase2/precision.py）。
- 結果は handoff/integration/ に書く。流していない試験は「未実施」と書く。

## 3. Claude「QCalc実装」（開発チャット）：次のリファクタリング（12-12 21:17 に Codex から担当を変更。1 の後で行い、次の版に一緒に入れる。指示書は handoff/agents/qcalc-impl.md）

ブランチ：refactor/math3d（integration/2.0.1-codex から）。動作は変えない。保存（store、StateStore.java）は 1 が終わるまで触らない。

- 3D の純粋な計算（rotAzEl、rotMul、rotAxis、rotFix）を、engine-bridge.js と同じ形で math3d.js に分ける。tests/phase2/app.js.patch（関数の位置を動かすだけの案）は取り込まない（下の再評価を参照）。
- 試験：rotation.cjs の 361 角度、3D と CAD の画面試験（test-cad3d200.js など）、WebGL の描画の前後比較。
- 次の候補：app.js の中で、画面や状態に触らない純粋な関数（数の表示、単位の変換表など）の一覧と、分ける順番の提案。動かすのは一覧の合意の後。

## 4. ChatGPT：独立したコードレビュー

- 対象：integration/2.0.1-codex の app/assets/engine-bridge.js、app.js の store.get・store.set と Bridge まわり、StateStore.java、2.0.1 のレビュー依頼（ab388bb、55d2203）。その後で 1 と 3 のブランチ。
- 書き方：handoff/reviews/chatgpt-YYYYMMDD.md に、ファイルと行、起きる場面、重要度、直し方。確かめた方法（読んだだけか、動かしたか）も書く。

## 5. オーナー：実機の試験

- AQUOS sense8（SH-M26）、Android 16、デバイス保護 ON のまま。今のアプリやデータには触れない専用の ID で行う（handoff/integration/device.md）。
- 20 万桁、保存と再起動、3D・CAD・AR、起動時間。結果を handoff/integration/ に書く。

## 3D 回転の分離案の再評価（P2、Claude レビュー担当）

- tests/phase2/app.js.patch は、統合版にもそのまま当たる（git apply --check 成功）。3 つの関数を start() の外へ動かすだけで、動作は変わらない（361 角度の試験で一致）。
- ただし、位置を動かすだけでは試験も保守もほとんど楽にならない。rotFix など近くの純粋な関数も残る。
- 判断：今回は取り込まない。3 の math3d.js への分割の中で、まとめて扱う。

## 状況（2026-12-12 時点）

| 項目 | 状況 |
|---|---|
| 統合版の push | 済み（integration/2.0.1-codex） |
| 保存・通信・20 万桁・2.0.1 のレビュー依頼の試験 | 合格（claude-integration.md） |
| 保存の世代（P1）、#n と ans、ans の桁、math3d.js（C-1） | レビュー済み、integration に統合（12-12、merge-20261212.md） |
| ans の復元が 20 万桁で遅い（MEDIUM-1）、正確な形のない 20 万桁の行（ln 2）は起動し直すと ans が戻らない（2.0.0 から） | 済み（fix/ans-restore、merge-20261213.md） |
| SH-M26 の実機の確認（PoC-0 の測定を含む） | 2.1.0 のリリース版を Play のテストのトラックで 1 回（D-017） |
| 3D の描画比較の安定化（LOW-3）、C-4、ans の復元（MEDIUM-1、ln 2、行を直した後） | レビュー済み、integration に統合（12-13、merge-20261213.md） |
| LOW-4（起動後の最初の＝が誤りだと待たせていた ans を捨てる） | 済み（merge-20261213b.md） |
| 今のアプリの誤答（上限 ∞ の定積分が「+ C」、固有値が単位の式。HIGH） | 済み（fix/definite-integral、fix/unknown-function、merge-20261213b.md） |
| 使っている技術の一覧とその場の表示（D-021） | 済み（feature/tech-status。Giac、MathLive、MathJax、Filament の行も入った） |
| Giac、誤答の直し 2 つ、表示の読み方、LOW-4、使っている技術の一覧 | レビュー済み、integration に統合（12-13 朝、merge-20261213b.md） |
| LOW-5（編集・計算メモ・道具は Giac に頼まない）、LOW-6（GC11 と R04 の試験の読み方） | 済み（fix/giac-everywhere、fix/giac-tests、merge-20261213c.md） |
| MathLive・MathJax 4（B-4、D-023） | 済み（feature/mathlive、feature/math-display、merge-20261213c.md） |
| 数学解析の正しさ（ChatGPT の提案、§5.2、PoC-10〜12） | 全部 2.1.0（D-024）。QCalc実装：B-7 → B-5 → B-8 → B-9。ChatGPT：R-8〜R-10 |
| B-7 検算 | レビュー済み、integration に統合（12-13 昼、merge-20261213d.md） |
| Filament（AR と リアルな 3D 表示、D-026、D-027） | 済み（feature/ar-filament、feature/filament-viewer、merge-20261213e.md）。FPS と Vulkan は SH-M26 のリリース版の確認で |
| ∫₀¹ k/x² dx が続けて流すと時々「積分できませんでした」 | 済み（前の計算のメッセージが残っていた。fix/stale-message、merge-20261213e.md） |
| B-8 解き方（PoC-11 合格、D-028） | 済み（feature/cas-rules、merge-20261213f.md） |
| D-029（定積分と和は厳密な形も並べる） | 済み（feature/defint-exact、merge-20261213g.md） |
| D-031 の直し | fix/approx-setting と fix/variable-exact は済み（merge-20261213h.md）。fix/anti-giac は H08 と同じ二重保存があるので、B-10 の H08 の後に統合 |
| B-9 800 問の評価（PoC-12） | 済み（spike/cas-eval c2c02ba：正答 717、誤答 0）。D-029 の後は正答 723。直し（D-031）の後に流し直す。最後の評価は評価担当が評価専用の 200 問で（D-025） |
| R-10（ChatGPT の独立した確認：検算と規則） | 依頼できる状態（cas-verify と cas-rules が integration に入った） |
| 新しいライブラリ（Giac、MathLive、MathJax 4、Filament） | 4 つとも integration に入った（D-013） |
| ChatGPT の独立レビュー 52 件と改善案 8 つ（D-032〜D-036） | QCalc実装 が B-10 の順番で直す。状況は review-tracker.md。直るまで 2.1.0 は公開しない |
| 全体試験、APK・AAB | 未実施（最後に 1 回） |
| SH-M26 の実機試験 | 未実施 |
