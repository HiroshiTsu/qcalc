# 第4段階の再開記録

Codex、codex/phase4-performance、基点 a4a20f2。担当B。アプリの変更は4325481まで。専用ブランチのpushは未承認。
公開履歴の確認時点で main d98bd38、chatgpt/refactoring 7418cb8、feature/2.0.1 55d2203。通信分離を同内容で取り込み、2.0.1のapp.js差分は変更後も git apply --check で競合なし。3D回転関数は tests/phase2/app.js.patch に残し、CAD、AR、3D、エンジン、課金には変更なし。

- b25030c で通信の分離、bb409b4 で正常・例外・タイムアウト時に待機情報を破棄。Java Engine.await は期限付きブロッキングでビジーループではない。長押し、経過時間表示、中断の再送は維持した。バックグラウンドのCPU、他のメモリリークは実機未検証。
- 476db94 で破損JSONの代替読込。6844126 で上限超過時は localStorage が成功してから旧ファイルを除去。先に巨大文字列をJavaへ渡さない。両方の容量が足りないと最新変更は保存できない。通常サイズで非同期ディスク書込に失敗すると旧ファイルが優先される場合がある。代替コピーが古い場合の世代判定は未対応。
- 4325481 で大容量UTF-8のデコード用配列を通常の保存上限までに制限。旧形式の長い文字列は従来の経路で再読込。不正UTF-8、旧版、異常終了、容量不足、並行保存、最大容量を再試験。第3段階の候補再現スクリプトはその時点の版に固定した。

## 比較結果

ホスト上の中央値。起動はChromeの新規ページでナビゲーション開始からエンジン版表示と入力欄準備まで、応答は 2+3*4 の入力から14の表示まで。10言語各1回。Android実機の起動時間とは異なる。

|測定|基準|第4段階|
|---|---:|---:|
|Chrome起動|867.5 ms|893.5 ms|
|初回プレビュー|308 ms|309 ms|
|1万応答後の残存タイマー|10,000|0|
|GC後のヒープ増分|2,960,152 B|93,472 B|
|通信CPU|57.518 ms|52.795 ms|
|最大容量の保存（同期含む）|57.30 ms|55.94 ms|
|最大容量の読込|64.49 ms|55.59 ms|
|最大容量試験のJVM最大RSS|122,272 KiB|102,940 KiB|

タイマーは同一処理の分離直後 b25030c と比較。Node 24、即時応答1万件、為替100件を含み交互に5回。CPUの範囲は重なり短縮の保証なし。保存はJavaの独立プロセス、-Xmx128m、日本語12,582,908バイト、交互に5回。起動・応答の改善は確認できず。

## 再実行

ルートから実行。QEMU と Playwright は第1段階の一時環境。なくなった場合は同等の実行環境を用意する。シェルスクリプトはLinuxとJDK21以上が対象。

```bash
QEMU=/tmp/qcalc-p1-tools/usr/bin/qemu-aarch64
node tests/phase1/bridge.cjs
node tests/phase3/bridge.cjs app/assets/engine-bridge.js
node tests/phase3/storage.cjs
bash tests/phase3/state.sh
sh tests/phase1/state.sh large
bash tests/phase4/measure.sh
bash tests/phase4/precision.sh "$QEMU"
python3 tests/phase2/precision.py "$QEMU"
# 画面を通した 20 万桁の比べ（2.3.1 から。前の版と今の版の dev_server を 1 つずつ立てる）と、mpmath での答え合わせ
BASE=<前の版の commit> bash tests/phase4/precision.sh "$QEMU"
node tests/phase4/precision-page.cjs http://127.0.0.1:8831/ http://127.0.0.1:8822/ /tmp/prec
python3 tests/phase4/precision-page.py /tmp/prec
baseline=$(mktemp)
git show b25030c:app/assets/engine-bridge.js > "$baseline"
node --expose-gc tests/phase2/timers.cjs "$baseline" baseline
node --expose-gc tests/phase2/timers.cjs app/assets/engine-bridge.js
QCALC_TIMINGS=1 NODE_PATH=/tmp/qcalc-p1-tools/node_modules CHROME=/usr/bin/google-chrome node tests/phase1/ui.cjs "$QEMU"
```

比較用のUI試験は a4a20f2 を一時展開したルートで同じ ui.cjs を絶対パスで実行。両版で10言語、履歴、CADサンプル、ARメニューに合格。全UIや実機描画の網羅ではない。

√2の20万桁・store=true は各3回交互にQEMUで実行。エンジンのSHA-256と出力が一致し整数平方根と全桁一致。計算プロセス最大RSS中央値は33,852→33,904 KiB、起動終了込み4.68→4.62秒。WebViewやJVMは含まない。ans再利用、再起動復元、結果とansの保存、特殊関数、丸め、巨大整数、ゼロ除算後の回復も合格。

## APK・残課題

[SH-M26手順](device.md)。4325481 の git archive を別フォルダに展開し build-apk.sh の DEBUG_PACKAGE を一時的に $PACKAGE.debug.phase4 に変更。リポジトリのビルド設定は未変更。JDK21、Build Tools 36.0.0、AAPT2_JAR はAPI36、検証済みARCore 1.57.0。署名、共有authority、計算エンジンとARCoreの同梱、tests/phase2/apk.py によるJS内容と順序（KaTeX、mathview、engine-bridge、app）を確認した。端末未接続のためインストールなし。保護ONでの起動、実機PSS、実AR、課金、Play AABは未確認。
次は端末所有者と専用IDの実機確認。候補の3D分離は担当外。担当Bのローカル作業完了、push承認待ち。
