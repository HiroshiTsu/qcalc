# AQUOS sense8 SH-M26 / Android 16 実機手順（未実施）

保護ONのまま、端末所有者と一緒に行う。PCは信頼済みのものに限る。既存の本番版・デバッグ版への更新、データ消去、アンインストール、署名変更、設定の制限解除はしない。試験には架空データだけを使う。

## 接続

1. 設定で機種、Android 16、デバイス保護ONを確認・記録。既に許可されたUSBデバッグが使える場合だけデータ対応ケーブルで接続し、許可先のPCを確認する。
2. PCで `adb devices -l` を実行する。表示が device の対象だけを選ぶ。unauthorized や offline のままなら進まない。識別子は報告に貼らない。
3. USBが制限される場合は、端末と管理方針の両方が許可する場合に限り、信頼できる同一Wi-Fi上のワイヤレスデバッグを使う。`adb pair IP:ペアリング用ポート` を実行し、コードはプロンプトにだけ入力する。`adb connect IP:接続用ポート` の後に一覧を再確認。ポートは画面で別々に確認する。終了後に `adb disconnect IP:接続用ポート` で切断し、試験用ペアリングを解除する。
4. デバッグ不可・インストール制限の場合は停止。別IDで正規のPlay内部テスト版を用意できる場合のみ、オーナーの承認を得てそちらを使う。同じ本番IDでの上書き、提供元不明アプリの許可変更はしない。既存版の観察は候補版の合格に数えない。

## 新規インストール

この作業で作成したAPKはどちらも同じ debug ID、異なる署名。**同じ端末には一方だけ**を選ぶ。以下はLinux Bashで、本体版を選んだ例。端末とAPKの情報を確認し、既存のdebug IDが全ユーザーのいずれにも存在しないと確認できた場合だけ実行する。未確認なら停止。テスト用データが本番から自動復元されたように見える場合も操作を止める。

```bash
set -eu
serial='adb devices で確認した対象'
apk='/tmp/qcalc3.gzTRov/current/out/QCalc-2.0.0-debug.apk'
pkg=io.github.hiroshitsu.qcalc.debug
tools="$HOME/Android/Sdk/build-tools/36.0.0"
device() { adb -s "$serial" "$@"; }
device shell getprop ro.product.model
test "$(device shell getprop ro.build.version.sdk | tr -d '\r')" = 36
"$tools/apksigner" verify "$apk"
echo "90ebc4950247ae5cc0faf8a413a9d765dfc0a091c385e952cd8ce293439ccd11  $apk" | sha256sum -c -
"$tools/aapt2" dump badging "$apk" | grep -F "package: name='$pkg' "
device shell pm list users
packages=$(device shell pm list packages -u "$pkg")
test -z "$packages" || { echo '既存IDまたは照会エラーのため中止'; exit 1; }
adb -s "$serial" install "$apk"
device shell am start -n "$pkg/io.github.hiroshitsu.qcalc.MainActivity"
```

再ビルドでハッシュは変わる。異なるAPKを上の例に混ぜない。実際に選んだ検証済み成果物の値と照合する。既存IDの検出時は再インストールしない。

## 計測と判定

同じシェルで実行する。ログは初期化しない。共有前に式・個人情報・端末IDを除去する。プロセス再起動時はPIDを取得し直す。

```bash
umask 077
logs=$(mktemp -d)
pid=$(device shell pidof -s "$pkg" | tr -d '\r')
[[ "$pid" =~ ^[0-9]+$ ]]
device logcat --pid="$pid" -v threadtime -d 'QCalc:I' 'AndroidRuntime:E' '*:S' > "$logs/app.log"
device shell dumpsys meminfo "$pid" > "$logs/memory.txt"
```

- 起動時と計算中、計算後でアプリのPSSを比較する。エンジンは別プロセス。識別できない場合は未測定と記録し、アプリのPSSに含めない。
- 2+3*4=14、√2の20万桁とans、入力中断後の1+1=2、多言語履歴の再起動復元を検証する。20万桁は表示の目視だけでは判定せず、テストデータを全桁照合する。
- 2Dの直線、3Dの非対称な面 x+2y の初期向き・回転方向・拡大・背景復帰、WebGL描画、CADサンプル、ARの権限拒否と許可時の復帰、カメラ終了を確認。AR対応がない場合は未実施。試験後に保護ONと本番版に変更がないことを確認する。
- 容量不足・強制終了・破損注入はホストの一時領域専用。実機の空き領域を消費する異常系試験は行わない。

接続とインストールは [Android Developers のADB手順](https://developer.android.com/tools/adb)、ログは [Logcat](https://developer.android.com/tools/logcat) を参照。Googleの [USB保護の説明](https://support.google.com/android/answer/16778864?hl=ja) はPixel向けであり、SH-M26の利用可否は端末表示で判断する。
