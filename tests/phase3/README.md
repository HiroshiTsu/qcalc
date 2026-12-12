# 第3段階 品質記録

2026-12-12 Codex / codex/phase3-refactoring / 起点 c28c6be。
担当は StateStore.java、tests/phase3/。本体の保存修正と試験は完了。JS候補は引き渡し待ち、専用ブランチのpushは未承認。
公開された feature/2.0.1 55d2203 は app.js の26028〜27182付近と ar.js、cad.js、it.js を変更。chatgpt/refactoring 7418cb8 は app.js、index.html、engine-bridge.js を変更。3D関連の公開ブランチの直近は11月24日。未公開の同時作業は確認できないため、AGENTS.md と第1段階の計画に従い本体の app/assets は保留した。

## 本体

- Linux JDK25 で bash tests/phase3/state.sh。15d102b で保存した日本語、絵文字、記号を別JVMで読込。専用FIFOに書き始めてから子JVMを強制終了し、不完全なtmpを残した状態で旧確定版を再読込。/dev/full による書込失敗で旧版を維持し、次回保存成功。8スレッド×200回で別キーと共有キーを併用、最終値一致。12 MiB超は拒否。実端末での電源断やファイルシステム障害を保証する試験ではない。容量不足時は最新の変更が永続化されず、古い正規ファイルが新しいブラウザ側コピーより優先され得る。
- 最大長のJSON文字列（UTF-16 4,194,304単位、UTF-8 12,582,908バイト）を保存・再読込。-Xmx128m、/usr/bin/time のプロセス最大RSSは修正前127,356 KiB、後121,684 KiB。JVM、試験用文字列を含む単発値。機種上の消費量は未測定。
- 不正UTF-8を従来は置換して返すため試験失敗。厳密なデコードでnullを返すよう修正後に合格。元ファイルは変更せず、正当なU+FFFDも保持。JavaScriptの既存フォールバックが利用可能。
- 第1段階の state.sh large、engine.py 10件、bridge.cjs、AR幾何7件が合格。第2段階 precision.py も合格。20万桁の√2、ans、別プロセス復元、結果とansの実データのディスク往復を確認。特殊関数と丸めも合格。実機のWebView経由は未確認。

## 引き渡し後の候補

リポジトリ直下で bash tests/phase3/candidate.sh を実行する。表示された一時パスにだけ、分離版差分と変更案を適用。第2段階のタイマーパッチは第3段階の bridge.patch に置き換える。生成した assets は試験用候補APKのビルド元と全件一致。

- 分離版は起動時に tr を注入。Javaの receiveText と receiveEvent、要求ID、順不同応答、タイムアウトを維持。第2段階案では同期例外2件でタイマーが2件残った。request と release に登録・解除を集約し、正常、異常、例外、時間切れ、遅延応答で検証。Javaの期限付き lines.poll はブロッキング待機。長押し、進捗、キャンセルの反復は目的が異なり変更なし。バックグラウンド時の実機CPUは未測定。
- Node 24、tests/phase2/timers.cjs、1万即時応答、分離前後ではなく7418cb8と修正候補を交互に5回。中央値は残存タイマー10,000→0、GC後ヒープ増分2,960,152→93,472バイト、CPU 47.830→45.911 ms。CPUは範囲が重なり改善保証なし。
- 3Dは rotAzEl、rotMul、rotAxis を start の外側の閉域に移し、361角度・逆回転が一致。描画APIやグローバル追加なし。WebGL実描画とWebGPUは未検証。
- node tests/phase3/storage.cjs は本体で失敗する既知の再現試験。正しいUTF-8でもJSONが途中で切れると代替保存先を読めない。候補版は記録ごとにネイティブとブラウザを個別に解析し、正常値、null、false、両方破損も合格。古いコピーを復元する可能性は残る。

## 配布前確認

本体と候補の各版で Chrome 10言語の計算、保存、再読込、CADサンプル、ARメニューに合格。JDK21・SDK36、ハッシュ照合済みARCore 1.57.0でデバッグAPKをビルドし apksigner verify 合格。両版のHTMLとJSをソースと照合。候補の同期読込順は KaTeX、mathview、engine-bridge、app。本体は通信処理内蔵。全UI試験、実際のARカメラ、Play課金、AAB、実機は未実施。[SH-M26手順](device.md)参照。
