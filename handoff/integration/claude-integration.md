# Codex の成果と 2.0.1 の統合記録（Claude、2026-12-12）

担当：Claude（レビュー担当のチャット）。ブランチ integration/2.0.1-codex、worktree は作業環境の /home/claude/wt-int。push はオーナーの承認待ち（このファイルの時点で未 push）。main へのマージなし。

## 基点と方法

- 基点は feature/2.0.1 55d2203（2.0.0 のアプリ + レビュー依頼の直し ab388bb・55d2203）。
- Codex の d98bd38..7e8cc02 の 23 コミットを、古い順にそのまま cherry-pick した（作者は Codex のまま）。競合 0。
- 履歴全体の merge は使わない。main d98bd38 は公開用の写しで、feature/2.0.1 との共通祖先が 1.11.0 の 6c32595 まで戻るため（Codex の予測では 7 件の競合）。アプリのコードは main = feature/2.0.0 と同じなので、差分の取り込みで足りる。

| Codex | 統合版 | 内容 |
|---|---|---|
| 3743bd7 / fcff9d7 / 4004170 / 15d102b | bd012f6 / 48b928a / b128f16 / 8838fb4 | 第1段階（基準試験、規則） |
| 2d780ee / 1fb3451 / 228f8f1 / c7611fc / 374cbb8 / c28c6be | c2a2069 / d4031fa / 0bf24cf / 90936ac / 98bce9e / 0797769 | 第2段階 |
| 232de0c / b9eabb5 / a2f793d / 4a83cac / a4a20f2 | cb53b64 / eb85aaa / 573eada / b2e789c / 0a17fc2 | 第3段階 |
| b25030c / bb409b4 / 476db94 / 6844126 / 4325481 / 23b460c / 442dc9a | 1239884 / 1eb6d0a / 96b631f / 96de4bb / c4c05ef / 11e1ad4 / 828238c | 第4段階 |
| 7e8cc02 | 5297dae | 統合前の引き継ぎ資料 |

## 取り込みが正しいことの確かめ

- app/ の差分を比べた。統合版 − 55d2203 は、Codex の d98bd38 → 442dc9a と行単位で同じ。統合版 − 442dc9a は、2.0.1 の 7a8e364 → 55d2203（app.js・it.js・cad.js・ar.js）と同じ。両方の変更が欠けずに入っている。
- engine-bridge.js、index.html、StateStore.java、AGENTS.md、CLAUDE.md は 442dc9a と同じ。

## 試験（この環境、2026-12-12）

| 試験 | 結果 |
|---|---|
| tests/phase1/bridge.cjs | 合格 |
| tests/phase3/bridge.cjs（例外、重なった要求、期限切れ、遅れた応答、同期の開発用） | 合格 |
| tests/phase3/storage.cjs（ネイティブと代替、JSON の復元、容量・上限超過・境界） | 合格 |
| tests/phase3/state.sh（旧版、復元、容量不足、並行、最大 12,582,908 バイト、上限超過、不正 UTF-8） | 合格 |
| tests/phase4/precision.sh（√2 の 20 万桁、基準版と同じハッシュ） | 合格 |
| tests/phase2/precision.py（特殊関数、丸め、解析、巨大整数、ans・再起動の 20 万桁、多言語の保存） | 合格 |
| tests/ui/test-review201.js（2.0.1 のレビュー依頼、RW01〜RW09） | 英語 10/10、日本語 10/10。比べた 2.0.1 単独も英語 10/10 |
| tests/ui/test-boot200.js | 7/7 |
| tests/ui/test-reload200.js（再読み込み後の CAD・AR の受け取り） | 6/6 |
| tests/ui/test-cadpro200.js | 6/6 |
| 起動の確かめ（英・日・独、2+3*4 → 14、√2） | 2.0.1 単独・統合版とも、ページのエラー 0 |

UI の試験は、開発チャットの試験サーバーの代わりに、作業環境の小さなサーバー（app/assets を配り、同じ木の arm64 エンジンを QEMU で動かす）で流した。サーバーはリポジトリに入れていない。

### 性能（この環境、各 5 回の中央値）

| 項目 | Codex 前（a4a20f2） | 統合版 | 差 |
|---|---:|---:|---:|
| 最大容量の保存 | 66.24 ms | 66.62 ms | +0.6% |
| 最大容量の読み込み | 73.09 ms | 64.03 ms | −12.4% |
| 最大容量試験の JVM 最大 RSS | 132,956 KiB | 111,704 KiB | −16.0% |
| √2・20 万桁（QEMU、3 回） | 1.63〜2.33 秒 | 1.63〜1.72 秒 | 差なし（同じ出力） |

### この環境では流していない試験（合格扱いにしない）

- 全体試験（約 3,000 項目）、10 言語の全画面、課金、AAB の作成（この環境に Android SDK がない）。
- Android 16 のデバイス保護 ON での実機試験、SH-M26 での確認、WebView の長時間動作、バックグラウンドの CPU と電池。
- tests/phase1/ui.cjs（10 言語の比較）と handoff/integration/startup.cjs の再計測。

## コードのレビュー（判定：APPROVE、CRITICAL・HIGH なし）

- engine-bridge.js：応答・期限切れ・送信時の例外のどれでも、待機の情報とタイマーを片付ける。前と同じく、送信時の例外は Promise の失敗になる。index.html で app.js より先に読む。app.js を読むページは index.html だけ。tr は 155 行目で決まり、Bridge を作るのはその後。
- app.js の store.get：ネイティブの JSON が壊れていたら localStorage の写しを読む（前は既定値に戻っていた）。store.set：400 万文字を超える値は、localStorage に書けてからネイティブの古いファイルを消す。書けなければ古いファイルを残す。
- StateStore.java：書き込みは一時ファイルから名前を変える方式のままなので、途中で切れたファイルは残らない。不正な UTF-8 は置き換えずに null を返し、ページが写しを読む。上限は文字数で前と同じ（400 万）。
- [LOW] 不正な UTF-8 のファイルで、localStorage の写しもないときは、前は一部が � に変わった内容を読めたが、今は既定値になる。書き込みが原子的なので、起きるのは外からの破損ぐらい。今のままでよい。

## 残課題（優先順）

- P0：Android 16 のデバイス保護 ON での実機試験、SH-M26、既存利用者の保存データ（device.md の手順。未実施）。
- P1：保存の世代の逆転（通常サイズでネイティブの非同期書き込みが失敗すると、古いファイルが新しい localStorage より先に読まれる。Codex が両版で再現。未実装）。最大容量の実機メモリ、WebView の長時間動作、バックグラウンドの CPU と電池、app.js の段階的な分割。
- P2：起動時間、課金・AAB、全体の UI 回帰試験、3D 回転の分離案（tests/phase2/app.js.patch、未取り込み）。
- 2.0.1 を出すときは、この統合版から release/2.0.1 を作り、開発チャットの全体試験と AAB を通す。version.properties はまだ 2.0.0 / 53。
- ストアの 3 つの枝（画像・動画）はアプリの変更を含まない。統合版には入れていない。
