# 第1段階の比較基準と引き継ぎ

2026-12-12、Codex、codex/phase1-baseline。基点 origin/main d98bd38（2.0.0 / 53）。
担当は tests/phase1/ と共通ルールの AGENTS.md、CLAUDE.md。目的は分割前後の比較。実装ファイルは未変更、試験と資料の作業は完了、push 未承認。
main に両ルールファイルはなく、feature/2.0.1 の WORK-IN-PROGRESS.md を参照した。12月8日のメモの「main 未反映」はその時点の記録。現在の版と実装は Git で照合する。
この資料はローカル作業の記録であり、別環境での排他を保証しない。

## 再実行

Linux、リポジトリ直下で実行。QEMU 10.2.1、Node 24、Playwright Core 1.66.0、Chrome、JDK、Python 3 を使用した。
QEMU と Playwright Core は一時領域のみ。ARM64 Linux で直接起動可能ならエミュレータ引数を省略する。
比較対象にはレビュー済みの信頼できる Git 参照のみを指定する。

```sh
QEMU=/tmp/qcalc-p1-tools/usr/bin/qemu-aarch64
export NODE_PATH=/tmp/qcalc-p1-tools/node_modules CHROME=/usr/bin/google-chrome
python3 tests/phase1/engine.py "$QEMU"
node tests/phase1/bridge.cjs 7418cb8
node tests/phase1/ui.cjs "$QEMU"
sh tests/phase1/state.sh
classes=$(mktemp -d)
javac -d "$classes" app/src-ar/io/github/hiroshitsu/qcalc/ArGeom.java tests/ar/ArGeomTest.java &&
java -cp "$classes" io.github.hiroshitsu.qcalc.ArGeomTest
```

分離版の UI は git archive 7418cb8 の app/assets と app/jniLibs を一時展開し、そのルートから同じ ui.cjs を絶対パスで実行した。Chrome は一時プロファイルで、外部通信を遮断し、為替自動更新を行わず QalcDev 経由で実エンジンを使用。初回は試験側が為替 API を提供せず、編集中は隠れる履歴行の可視化を待って失敗。プレビューは可視、履歴は保存と DOM 復元を条件に修正した。

|対象|結果と範囲|
|---|---|
|同梱エンジン SHA-256 8ba16fa535484a742b6344e19ca6b71af1c5158c0b8976dcfe220c3e2bb5b845|10/10。優先順位、複素数、行列式、単位、2D座標、3D格子、√2の15・1000・1001・200000有効桁。整数平方根から丸めた全桁と比較。Pro制御は対象外|
|通信 d98bd38 / 7418cb8|両方合格。順不同、重複、不正JSON、イベント、為替更新可否、複数式・1時間の仮想タイマー|
|画面 d98bd38 / 7418cb8|各10/10言語で言語属性、2+3*4 の14の表示、履歴保存と再読込。日本語ではCADの板の穴4個、英語ではARの4モードも確認。翻訳全文や実カメラは対象外|
|AR幾何|既存 AG01〜07 全件合格|
|StateStore|ホストJVMで Context の保存先だけ代替。連続更新、20万桁と日本語、ファイル再読込、削除が合格|

性能の初回値は起動・終了込みの子プロセス経過時間。簡単な4式は0.432～0.484秒、√2の20万桁は3.749秒。全子プロセス中の最大RSSは34,552 KiB。参照値生成時間を除く。単発のQEMU値で、端末値や合否閾値には使わない。比較時は同じ環境で各版を交互に5回以上実行し中央値と最大値を残す。

### 失敗した境界試験

`sh tests/phase1/state.sh large` は終了コード1。300万文字の「計」を含むJSON文字列を保存すると9,000,002バイトのファイルが残り、has は true、load は null。StateStore.java の保存判定はUTF-16長で4 Mi文字、読込判定はUTF-8で8 MiB。通常の履歴は最大300件、ブラウザ側の代替保存もある。実際の入力上限・復元経路で到達できるか、両保存先の容量超過時の挙動は要検証。修正前に旧データの保持方針を決める。

## Android 16 受入試験（全項目未実施）

ADB 接続端末なし。専用の arm64 API 36 端末で機種、OSビルド、WebView、配布経路、版、Pro状態、保護設定名とON表示を記録する。通常構成と保護ON構成を区別し、保護は解除しない。開発接続が使えない場合は端末上の記録のみで実施する。

1. テスト用データで初回起動と旧版からの更新を確認。履歴、設定、変数、入力中の式が維持されること。
2. 無料版の1000桁境界とProの20万桁を確認。√2のコピーを桁区切り正規化後に engine.py の参照値と比較。ans、再起動、中断後の 1+1、バックアップからの復元も確認。
3. 2Dの y=x、3Dの z=x+2y を表示し、拡大・回転と復帰を確認。CADサンプル、AR対応端末で権限拒否と許可、距離・高さ、背景移行とカメラ終了を確認。
4. 各言語の式表示、履歴、端末回転を確認。初回起動と20万桁の完了時間、測定可能ならアプリとエンジンのメモリを別々に記録する。未測定は空欄にしない。
5. 各項目に期待値、実測、判定、再現手順を残す。保護ONでの起動失敗、桁欠落、結果差、保存消失があれば統合を保留する。

既存の全UI試験、refcheck全件、実端末、Play、AAB検査は未実施。[分割計画](plan.md)も参照。

## 判定と意地悪な入力（2026-12-15、D-043）

- 期待値は表示の文字で比べる。自動の判定は終了コードで行い、全部の ID・項目がそろって例外がないときだけ成功にする（例：tests/review6/check6-strict.cjs）。
- 意地悪な入力の基本セット（全部の数の欄に流す）：空欄、0、−0、1.2.3、2個3個、2 3、1e-3、10⁹⁰、10⁻⁹⁰、13 桁以上の整数、0.1 を 3 つ、全角の数字、小数点「,」の書き方。
- 保存と読み込みの基本セット：書く → 読む → #n・ans で次の計算 → もう一度書く、で 1 回目と 2 回目のファイルと値が同じ。
- 直す前に落ちることは、今の試験を前の木で流して確かめる：`node <今の木>/tests/refactor/x.cjs <前の木>`（2.2.1、T4）。試験は tests/lib/tree.cjs の treeOf で木を受け、補助（tests/lib）は今の木から読む。作業フォルダを前の木にして流すと、補助も前のものになる。tests/refactor の新しい試験は treeOf を使う（見張りの testTree が数える）。

