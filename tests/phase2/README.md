# 第2段階の記録（2026-12-12）

Codex、codex/phase2-quality、基点 origin/codex/phase1-baseline 15d102b。
担当は StateStore.java、tests/phase1/state.sh、tests/phase2/。保存修正と試験を完了。担当解除、push 未承認。
feature/2.0.1 55d2203 は app.js も変更している。第1段階の引き渡し条件に従い、JS は 7418cb8 の一時コピーで検証したパッチのみ。既存ブランチと本ブランチの app/assets は編集していない。

## 保存

2d780ee で試験を先行。修正前は「計」300万文字のJSONが9,000,002バイトで has=true、load=null。1fb3451 後は一致。
UTF-16コード単位で4,194,304まで書けるが、以前の読込は8 MiBまで。UTF-8は1単位当たり最大3バイト（補助文字は2単位で4バイト）。保存上限と超過時の旧ファイル除去は維持し、読込を最大12 MiBまで許可。既に書いた大容量ファイルも読める。readFully で二重の配列確保を避ける。低メモリ実機での最大サイズ読込は要確認。

- sh tests/phase1/state.sh large で連続更新、10言語の文字、絵文字、結合文字、数学記号、上限内・上限超過、削除に合格。ホストJVMで保存先だけ代替。アプリから巨大な履歴を作れるかは未確認。
- python3 tests/phase2/precision.py /tmp/qcalc-p1-tools/usr/bin/qemu-aarch64 で実行。zeta(3) はApéry級数、gamma(1/2) はMachin公式のπの平方根に120桁で一致。±1/8は小数2桁で±0.13、2(3+4)^2 は98、10^100000+1は全桁一致。ゼロ除算警告後に1+1=2。
- √2の20万桁をDecimalと照合。ans と別プロセスで set_ans した結果も一致。結果とansのJSONを別途 StateStore に渡してディスク往復を確認。実機の起動を通した一連の試験は未実施。QEMU子プロセス合計CPU 13.65秒、最大RSS 36,440 KiB（単発）。
- 第1段階 engine.py 10件、bridge.cjs、AR幾何7件が合格。保存修正版のデバッグAPKをビルド済み。Android 16・保護ON、全UI、実カメラ、課金、AAB、Playは未実施。保護設定は変更していない。

## 通信分離のレビュー

7418cb8 の git archive から build-apk.sh を実行。JDK21、SDK Build Tools 36.0.0、AAPT2_JAR は API36、ARCoreなし。apksigner verify 合格。
python3 tests/phase2/apk.py APKパス 展開ルート で index.html、KaTeX、mathview.js、engine-bridge.js、app.js の内容・重複・同期読込順を確認。tr 注入、QalcNative 優先、QalcDev 代替、MainActivity の receiveText / receiveEvent は維持。新規の window.QalcEngineBridge が欠けると起動できないため同梱試験を残す。Java Engine.await の lines.poll は期限付きブロッキング。中断再送と進捗表示は変更しない。

## 引き渡し待ちの変更案

次はリポジトリ直下でレビュー済みの参照を使う。パッチは専用コピーだけに適用。engine-bridge.js.patch は分離後のファイル向けで、15d102b の app.js 内の通信実装には適用しない。

```sh
set -eu
tmp=$(mktemp -d)
mkdir "$tmp/base"
git archive 7418cb8 app/assets app/jniLibs | tar -xC "$tmp/base"
cp -r "$tmp/base" "$tmp/probe"
root=$PWD
(cd "$tmp/probe" && git apply "$root"/tests/phase2/*.patch)
node --expose-gc tests/phase2/timers.cjs "$tmp/base/app/assets/engine-bridge.js" baseline
node --expose-gc tests/phase2/timers.cjs "$tmp/probe/app/assets/engine-bridge.js"
node tests/phase2/rotation.cjs "$tmp/base/app/assets/app.js" "$tmp/probe/app/assets/app.js"
(cd "$tmp/probe" && node "$root/tests/phase1/bridge.cjs")
# 第1段階と同じ NODE_PATH、CHROME、QEMU を設定して実行
(cd "$tmp/probe" && node "$root/tests/phase1/ui.cjs" "$QEMU")
```

- 通信は要求ごとに保険タイマーを保持し、応答時に解除。Node 24 で即時応答1万件（為替100件含む）、各3回中央値。残存タイマー10,000→0、GC後ヒープ増分2,960,152→85,944バイト、CPU 46.34→50.671 ms。CPU短縮は確認できず。仮想のネイティブ応答でありWebViewの性能ではない。壊れたJSONは従来通り最古の要求だけ失敗。
- 回転計算3関数を start の外、既存の無名関数の内側に移し、描画状態から分離。グローバル追加なし。361角度で旧結果と一致し、逆回転も合格。既存グローバル数の削減は保留。
- 両変更を適用したコピーで通信契約とChromeの10言語、CAD板、ARメニューが合格。実機描画、保護ON、処理中断、為替の実通信は引き渡し後に確認する。
