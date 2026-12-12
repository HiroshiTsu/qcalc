# SHARP AQUOS sense8（SH-M26）Android 16 受入試験票

**全項目未実施**。ADB 接続なし。デバイス保護は開始前から終了後まで ON。保護や管理制限に阻まれたらその項目を未実施と記録する。通常使用の本番版・従来の debug 版で代行しない。試験データは架空のものに限る。

## 試験専用APK

第4段階で署名検査済みのファイルは作業PCの一時領域にあり、[第4段階の手順](../../tests/phase4/device.md)にパス、SHA-256、ADBでの対象選択とログ取得方法がある。本番 io.github.hiroshitsu.qcalc と異なる io.github.hiroshitsu.qcalc.debug.phase4、共有authorityは同ID末尾に .share。APKや秘密鍵をGitに入れない。ラベルだけでなくIDを照合する。

再作成時はリポジトリ直下から次を実行する。前提はJDK 21、SDK 36、Build Tools 36.0.0、既存手順で入手したARCore 1.57.0。配布物のハッシュをbuild-common.shが検査する。

```bash
set -euo pipefail
root=$PWD
tmp=$(mktemp -d)
git archive 442dc9a app build-apk.sh build-common.sh version.properties | tar -xC "$tmp"
cd "$tmp"
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
export ANDROID_HOME="$HOME/Android/Sdk"
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/build-tools/36.0.0:$PATH"
export AAPT2_JAR="$ANDROID_HOME/platforms/android-36/android.jar"
export D8="$ANDROID_HOME/build-tools/36.0.0/d8"
export ARCORE_AAR="${ARCORE_AAR:?ARCoreの絶対パスを指定}"
sed -i 's/^DEBUG_PACKAGE="\$PACKAGE.debug"$/DEBUG_PACKAGE="$PACKAGE.debug.phase4"/' build-apk.sh
grep -Fx 'DEBUG_PACKAGE="$PACKAGE.debug.phase4"' build-apk.sh
bash build-apk.sh
apk="$tmp/out/QCalc-2.0.0-debug.apk"
apksigner verify "$apk"
aapt2 dump badging "$apk" | grep -F "package: name='io.github.hiroshitsu.qcalc.debug.phase4' "
aapt2 dump xmltree "$apk" --file AndroidManifest.xml | grep -F 'io.github.hiroshitsu.qcalc.debug.phase4.share'
python3 "$root/tests/phase2/apk.py" "$apk" .
sha256sum "$apk"
```

再作成すると署名・ハッシュが変わる。新しい値を記録し、既存の署名と混同しない。許可済み接続に限り `adb devices -l` で対象を選び、[専用手順](../../tests/phase4/device.md)の機種・API・既存ID照合を行う。全ユーザーで当該IDが未使用と確認できた場合だけ `adb -s "$serial" install "$apk"`。既に存在する場合は中止。更新、消去、上書き、保護解除を行わない。USB不可なら許可されたワイヤレスADB、またはオーナー承認済みの別IDのPlay内部テストを検討する。[ADB公式手順](https://developer.android.com/tools/adb)

## 計測

対象端末、OSビルド、WebView版、アプリID・版・ハッシュ、保護状態、温度、輝度、充電状態、通信条件を記録。プロセス再生成時はPIDを再取得する。ログやCSVに端末IDや実データを残さない。

1. **精度と速度**。試験版の小数点をピリオド、桁区切りなし、有効桁200000に設定。√2を3回確定。入力確定から結果表示までとコピー完了までを別に計時し中央値を記録。ans、アプリを開き直した後のansも比較。完全な結果をテスト専用のローカルテキストに保存できたときだけPCへ移し、`python3 handoff/integration/check_sqrt.py FILE` を実行する。先頭・末尾の目視で代用しない。省略表示、コピー不可、書式差は数値不一致と区別する。
2. **メモリ**。下記を起動直後、計算中は1秒間隔、完了直後、5分後に取得。CPU時間とメモリの計測を別試行に分ける。アプリ、同一UIDの計算子プロセス、識別できるWebViewレンダラーを分ける。PSSとRSSを合算しない。子プロセス未特定や読取制限は未測定。サンプル最大値は瞬間最大値の下限。
3. **長時間**。ウォームアップ後、10分を1周として60分間、数式変更、履歴スクロール、2D/3D往復、ホーム画面移動、復帰を同じ順で6周。各周で同じ画面に戻り2分静置してPSS、応答時間、再描画、状態欠落、ANRを記録。最後に10分静置して再測定。増加が続けば同条件で再試行しヒープを調査。
4. **バックグラウンド・電池**。非充電で画面・通信条件と温度を揃え、計算なしの待機と計算終了後ホームに戻した待機を各30分以上、順序を替えて3組。前後のバッテリー残量、取得可能なら電荷量と対象UIDのCPU累積時間・推計消費量の差を比較。充電が必要なUSB計測は電池比較から除外。許可されたワイヤレス接続または切断中に試験。統計リセット禁止。端末全体の残量差だけをアプリ消費量と扱わない。
5. **機能**。WebGLの非対称面 x+2y の回転方向・拡大・復帰、CAD板サンプルの穴4個とレイヤー切替、ARの4モード、カメラ拒否・許可、背景移行時のカメラ解放を確認。10言語で 2+3*4=14、履歴再表示、言語保持、記号と絵文字のメモ復元を確認。試験版だけのバックアップを作り、試験版のみに復元。破損・強制終了・ディスク満杯の注入はホストに限定。

```bash
pkg=io.github.hiroshitsu.qcalc.debug.phase4
device() { adb -s "$serial" "$@"; }
device shell ps -A -o USER,PID,PPID,RSS,NAME | grep -E 'qcalc|libqalcengine|sandboxed_process'
pid=$(device shell pidof -s "$pkg" | tr -d '\r')
[[ "$pid" =~ ^[0-9]+$ ]] || exit 1
device shell dumpsys meminfo "$pid"
device shell dumpsys cpuinfo | grep -E 'qcalc|libqalcengine'
device shell dumpsys battery
device shell dumpsys batterystats "$pkg"
```

測定方法は [Android Developersのdumpsys解説](https://developer.android.com/tools/dumpsys)を参照。PIDの帰属を確かめてから子プロセスにもmeminfoを実行する。結果は「版・条件／項目／期待値／実測／合否・未実施／再現手順」の形式で記録し、保護ONと本番データ保持を終了時にも確認する。
