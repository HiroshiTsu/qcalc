# SH-M26・Android 16 第4段階の実機準備（未接続）

デバイス保護はON。既存アプリに更新をかけない。試験用IDは io.github.hiroshitsu.qcalc.debug.phase4、共有用authorityも .debug.phase4.share として確認済み。APKはテスト署名。Play配布・課金の試験には使用しない。ファイルは一時領域なので消失時は再ビルドとハッシュ再確認が必要。

接続は [第3段階の接続手順](../phase3/device.md#接続) を参照。**インストールは下の第4段階用だけ**を使う。許可されたADBが使えない場合は操作を中止する。制限を解除しない。管理方針が許可する場合のみワイヤレスデバッグを使い、どちらも許可されない場合はオーナー管理の別IDによるPlay内部テストを検討する。

Linux Bashで adb devices -l の対象を1台選択。機種・OS・ユーザーを確認し、別プロファイルを含め試験IDが未使用のときだけ実行。再インストール、消去、署名変更を行わない。

```bash
set -eu
adb devices -l
read -rp '対象のシリアル: ' serial
device() { adb -s "$serial" "$@"; }
pkg=io.github.hiroshitsu.qcalc.debug.phase4
apk=/tmp/q4.e7PkCc/build/out/QCalc-2.0.0-debug.apk
tools="$HOME/Android/Sdk/build-tools/36.0.0"
test "$(device shell getprop ro.product.model | tr -d '\r')" = SH-M26
test "$(device shell getprop ro.build.version.sdk | tr -d '\r')" = 36
echo "a4931f8a17e14ca10dc6cd52397cdf00bb4db6e725113b853a093970f0ba51ca  $apk" | sha256sum -c -
"$tools/apksigner" verify "$apk"
"$tools/aapt2" dump badging "$apk" | grep -F "package: name='$pkg' "
device shell pm list users
listed=$(device shell pm list packages -u "$pkg")
test -z "$listed" || { echo '試験IDが存在するか照会エラーのため中止'; exit 1; }
device install "$apk"
device shell am start -n "$pkg/io.github.hiroshitsu.qcalc.MainActivity"
```

同一シェルで下記を実行。実在の履歴は取り込まず、架空の式だけで試験する。資料を共有する前に識別情報・数式を除去する。

```bash
umask 077
logs=$(mktemp -d)
pid=$(device shell pidof -s "$pkg" | tr -d '\r')
[[ "$pid" =~ ^[0-9]+$ ]]
device logcat --pid="$pid" -v threadtime -d 'QCalc:I' 'AndroidRuntime:E' '*:S' > "$logs/app.log"
device shell dumpsys meminfo "$pid" > "$logs/app-memory.txt"
```

初回起動、20万桁の√2とans、式の中断と再計算、履歴・絵文字の再起動復元、画面復帰、既存の3D・CAD・ARを確認。再起動後はPIDを取得し直す。アプリPSSと計算子プロセスの測定を混同しない。保護ONと既存データ保持を確認。容量不足、強制終了、破損の注入はホストの隔離試験に限定する。
