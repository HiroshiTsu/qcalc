#!/bin/bash
# The unsigned AAB of the store (billing in), made twice from one commit in two fresh folders, compared, and checked.
#   bash tests/release/aab-make.sh COMMIT OUT_DIR [VERSION_CODE]      (needs: jdk27.sh run before into $JD, Gradle, the Android SDK)
#   SYMBOLS=… (engine-symbols.sh) JD=/dev/shm/jd GRADLE=… ANDROID_HOME=… BUNDLETOOL=… OLD_AAB=… WORK=/dev/shm/aab
# Nothing is signed here, and no key is read: the owner signs on his own PC.
set -euo pipefail
C=$(git rev-parse --verify "$1^{commit}"); OUT=$2; R=$(git rev-parse --show-toplevel); mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd)
JD=${JD:-/dev/shm/jd}; WORK=${WORK:-/dev/shm/aab}
export ANDROID_HOME=${ANDROID_HOME:-/home/claude/android-sdk} JAVA_HOME=$JD/root/usr/lib/jvm/java-27-openjdk-amd64
GRADLE=${GRADLE:-/tmp/gt/lib/gradle-9.9.4/bin/gradle}; BT=${BUNDLETOOL:-/home/claude/devtools/bt/bundletool-all.jar}
OLD=${OLD_AAB:-/home/claude/build-220.oNb6/app/build/outputs/bundle/release/app-release.aab}
echo "commit $C"; git show "$C:version.properties" | grep '^VERSION'
# (the exchange rates that come with the app are of the last 14 days: python3 make-rates.py; RATES_DAYS=60 for a trial)
D=$(mktemp -d); git -C "$R" archive "$C" make-rates.py page/app/0470-statistics-2.js app/assets/rates | tar -x -C "$D"; python3 "$D/make-rates.py" --check "${RATES_DAYS:-14}"; rm -rf "$D"
for n in 1 2; do
  S=$WORK/src$n; [ -e "$S" ] && { echo "$S is there already"; exit 3; }
  mkdir -p "$S"; git -C "$R" archive "$C" | tar -x -C "$S"; echo "sdk.dir=$ANDROID_HOME" > "$S/local.properties"
  T="bundleRelease"; [ $n = 1 ] && T="bundleRelease assembleDebug"
  (cd "$S" && "$GRADLE" --no-daemon --no-build-cache $T -Pqcalc.billing=true -Pqcalc.minifyDebug=true > "$OUT/build$n.log" 2>&1) || { tail -30 "$OUT/build$n.log"; exit 4; }
  grep -E "^BUILD" "$OUT/build$n.log"
  if [ $n = 1 ]; then
    cp "$S/app/build/outputs/bundle/release/app-release.aab" "$OUT/new.aab"; cp "$(find "$S/app/build/outputs/apk/debug" -name '*.apk' | head -1)" "$OUT/debug.apk"
    gzip -9nc "$S/app/build/outputs/mapping/release/mapping.txt" > "$OUT/mapping.txt.gz"
  else cmp "$S/app/build/outputs/bundle/release/app-release.aab" "$OUT/new.aab" && echo "the two are the same, byte for byte"; fi
done
# ((2.6.0, L71) SYMBOLS=…/arm64-v8a/libqalcengine.so, what engine-symbols.sh makes: the names of the engine's functions for Google Play; no phone is given them)
if [ -n "${SYMBOLS:-}" ]; then python3 "$R/tests/release/aab-symbols.py" "$OUT/new.aab" "$OUT/new-symbols.aab" $SYMBOLS; mv "$OUT/new-symbols.aab" "$OUT/new.aab"; fi
sha256sum "$OUT/new.aab" "$OUT/debug.apk"; stat -c '%s %n' "$OUT/new.aab" "$OUT/debug.apk"
cd "$WORK/src1"
python3 tests/release/aab-check.py "$OUT/new.aab" . --old "$OLD" --apk "$OUT/debug.apk" --bundletool "$BT" --aapt2 "$ANDROID_HOME/build-tools/37.0.0/aapt2"
python3 tests/phase2/apk.py "$OUT/debug.apk" .
