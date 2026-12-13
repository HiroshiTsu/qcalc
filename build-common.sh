# shellcheck shell=bash
# Shared by build-apk.sh and build-aab.sh (not run directly).
# Compiles the Java code to classes.dex and prepares the manifest.
#
# Android SDK platform files (from Android Studio's SDK Manager or
# `sdkmanager "platforms;android-36" "platforms;android-34"`); they are not part of this source:
#   ANDROID_JAR      android.jar of API 36, for compiling the Java code
#   AAPT2_JAR        android.jar of API 34, for aapt2 (the aapt2 of Ubuntu cannot read the
#                    resource table of API 35 and later; resources here need nothing newer)
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Android/Sdk}}"
ANDROID_JAR="${ANDROID_JAR:-$SDK/platforms/android-36/android.jar}"
AAPT2_JAR="${AAPT2_JAR:-$SDK/platforms/android-34/android.jar}"
# (1.18.3) Java 21 (the language of app/src), compiled with a JDK of 21 or later (27 is used) against Android's own core classes:
#   CORE_JAR         core-for-system-modules.jar of API 36 (in the same SDK platform), made into a module java.base for javac
#                    (--system), as the Android Gradle plugin does: javac allows no -bootclasspath for Java 9 and later
#   D8               d8 of the Android SDK Build-Tools (sdkmanager "build-tools;35.0.0"; D8 8.6.2), which turns the classes
#                    into classes.dex (dalvik-exchange, dx, reads Java 8 at most and is no longer used)
CORE_JAR="${CORE_JAR:-$SDK/platforms/android-36/core-for-system-modules.jar}"
D8="${D8:-$SDK/build-tools/35.0.0/d8}"
# (2.0.0, item 33) AR measuring (optional here; Gradle always has it):
#   ARCORE_AAR       the ARCore library, core-1.57.0.aar from Google's Maven repository
#                    (https://dl.google.com/dl/android/maven2/com/google/ar/core/1.57.0/core-1.57.0.aar, sha256 below). With it,
#                    app/src-ar is built in with ARCore's classes, resources, arm64-v8a libraries and the entries of its manifest.
#                    Without it the app has no AR measuring (the page says so), and the lines of app/AndroidManifest.xml between
#                    AR-BEGIN and AR-END (the camera, the AR screen) are left out.
ARCORE_AAR="${ARCORE_AAR:-}"
ARCORE_SHA256=df53bb8ea8e3a9f32e256b91909959d60b2e4c60d8fcc56b905b4c3e926f5c72
AR_DIR=""
# ((spike/ar-filament, PoC-5; only with ARCORE_AAR) the camera's picture of the AR screen drawn by Filament (Apache-2.0):
#   FILAMENT_AAR     filament-android-1.81.2.aar from Maven Central
#                    (https://repo1.maven.org/maven2/com/google/android/filament/filament-android/1.81.2/, sha256 below).
#                    With it, app/src-filament is built in with Filament's classes and arm64-v8a library, and app/filament/camera.filamat
#                    goes into assets/filament/. The AR screen then draws with Filament, or with OpenGL ES 2.0 when it cannot start.
FILAMENT_AAR="${FILAMENT_AAR:-}"
FILAMENT_SHA256=981f6c1439decfc0eb556741efe12da8da6b5c47f232d8f635f625dfa2e89db2
# ((spike/filament-viewer, PoC-6; needed beside FILAMENT_AAR on this branch) Filament's glTF loader for the realistic view:
#   GLTFIO_AAR       gltfio-android-1.81.2.aar from Maven Central (…/com/google/android/filament/gltfio-android/1.81.2/, sha256 below):
#                    its classes and arm64-v8a library; app/filament/floor.filamat goes into assets/filament/ too.
GLTFIO_AAR="${GLTFIO_AAR:-}"
GLTFIO_SHA256=633723f93dedc95bd692611f23017c3ad6b446f1005cb7a9d074b9895c4f2522
FIL_DIR=""
MIN_SDK=24
TARGET_SDK=36
PACKAGE=io.github.hiroshitsu.qcalc
A="$P/app"
OUT="$P/out"
ENGINE="$A/jniLibs/arm64-v8a/libqalcengine.so"
# ((2.1.0, feature/cas-giac, D-019) Giac, the symbolic calculations: a program of its own beside the engine, built in (made by
# build-giac.sh aarch64 … --install). NO_GIAC=1 builds without it: the app then works everything out with the engine, as up to 2.0)
GIAC="$A/jniLibs/arm64-v8a/libgiacengine.so"
VERSION_NAME=$(sed -n 's/^VERSION_NAME=//p' "$P/version.properties" | tr -d '\r')
VERSION_CODE=$(sed -n 's/^VERSION_CODE=//p' "$P/version.properties" | tr -d '\r')

check_inputs() {
  [ -n "$VERSION_NAME" ] && [ -n "$VERSION_CODE" ] || { echo "version.properties: VERSION_NAME / VERSION_CODE missing"; exit 1; }
  [ -f "$ENGINE" ] || { echo "engine not found: $ENGINE (run ./build-engine.sh)"; exit 1; }
  if [ -n "${NO_GIAC:-}" ]; then GIAC=""; echo "NO_GIAC: built without Giac"
  else [ -f "$GIAC" ] || { echo "Giac not found: $GIAC (run ./build-giac.sh aarch64 <dir> --install, or NO_GIAC=1 for a build without it)"; exit 1; }; fi
  [ -f "$ANDROID_JAR" ] || { echo "android.jar (API 36) not found: $ANDROID_JAR (set ANDROID_JAR)"; exit 1; }
  [ -f "$AAPT2_JAR" ] || { echo "android.jar (API 34) not found: $AAPT2_JAR (set AAPT2_JAR)"; exit 1; }
  [ -f "$CORE_JAR" ] || { echo "core-for-system-modules.jar (API 36) not found: $CORE_JAR (set CORE_JAR)"; exit 1; }
  [ -x "$D8" ] || { echo "d8 not found: $D8 (set D8; Android SDK Build-Tools)"; exit 1; }
  local v; v=$(javac -version 2>&1 | sed -n 's/^javac \([0-9]*\).*/\1/p')
  [ -n "$v" ] && [ "$v" -ge 21 ] || { echo "javac of JDK 21 or later needed (found: $(javac -version 2>&1 | tail -n 1))"; exit 1; }
  if [ -n "$ARCORE_AAR" ]; then
    [ -f "$ARCORE_AAR" ] || { echo "ARCore not found: $ARCORE_AAR (ARCORE_AAR)"; exit 1; }
    [ "$(sha256sum "$ARCORE_AAR" | cut -d' ' -f1)" = "$ARCORE_SHA256" ] || { echo "ARCORE_AAR is not core-1.57.0.aar (sha256 differs)"; exit 1; }
    ARCORE_AAR=$(readlink -f "$ARCORE_AAR")
  fi
  if [ -n "$FILAMENT_AAR" ]; then
    [ -n "$ARCORE_AAR" ] || { echo "FILAMENT_AAR is for the AR screen: ARCORE_AAR is needed too"; exit 1; }
    [ -f "$FILAMENT_AAR" ] || { echo "Filament not found: $FILAMENT_AAR (FILAMENT_AAR)"; exit 1; }
    [ "$(sha256sum "$FILAMENT_AAR" | cut -d' ' -f1)" = "$FILAMENT_SHA256" ] || { echo "FILAMENT_AAR is not filament-android-1.81.2.aar (sha256 differs)"; exit 1; }
    FILAMENT_AAR=$(readlink -f "$FILAMENT_AAR")
    [ -f "$GLTFIO_AAR" ] || { echo "gltfio not found: $GLTFIO_AAR (GLTFIO_AAR, needed beside FILAMENT_AAR on spike/filament-viewer)"; exit 1; }
    [ "$(sha256sum "$GLTFIO_AAR" | cut -d' ' -f1)" = "$GLTFIO_SHA256" ] || { echo "GLTFIO_AAR is not gltfio-android-1.81.2.aar (sha256 differs)"; exit 1; }
    GLTFIO_AAR=$(readlink -f "$GLTFIO_AAR")
  fi
}

# ar_unpack <work dir>: with ARCORE_AAR, its manifest, classes, resources and arm64-v8a libraries in <work dir>/arcore (AR_DIR)
ar_unpack() {
  [ -n "$ARCORE_AAR" ] || return 0
  AR_DIR="$1/arcore"
  mkdir -p "$AR_DIR"
  (cd "$AR_DIR" && unzip -q -o "$ARCORE_AAR" AndroidManifest.xml classes.jar 'res/*' 'jni/arm64-v8a/*')
  [ -f "$AR_DIR/classes.jar" ] && [ -f "$AR_DIR/jni/arm64-v8a/libarcore_sdk_c.so" ] || { echo "ARCORE_AAR: classes or libraries missing"; exit 1; }
  [ -n "$FILAMENT_AAR" ] || return 0
  FIL_DIR="$1/filament"
  mkdir -p "$FIL_DIR"
  (cd "$FIL_DIR" && unzip -q -o "$FILAMENT_AAR" classes.jar 'jni/arm64-v8a/*')
  [ -f "$FIL_DIR/classes.jar" ] && [ -f "$FIL_DIR/jni/arm64-v8a/libfilament-jni.so" ] || { echo "FILAMENT_AAR: classes or library missing"; exit 1; }
  mkdir -p "$FIL_DIR/gltfio"
  (cd "$FIL_DIR/gltfio" && unzip -q -o "$GLTFIO_AAR" classes.jar 'jni/arm64-v8a/*')
  [ -f "$FIL_DIR/gltfio/classes.jar" ] && [ -f "$FIL_DIR/gltfio/jni/arm64-v8a/libgltfio-jni.so" ] || { echo "GLTFIO_AAR: classes or library missing"; exit 1; }
  [ -f "$A/filament/camera.filamat" ] && [ -f "$A/filament/floor.filamat" ] || { echo "app/filament/camera.filamat or floor.filamat missing"; exit 1; }
}

# fil_stage <stage dir>: with FILAMENT_AAR, its library in lib/arm64-v8a and the material in assets/filament
fil_stage() {
  [ -n "$FIL_DIR" ] || return 0
  cp "$FIL_DIR"/jni/arm64-v8a/*.so "$FIL_DIR"/gltfio/jni/arm64-v8a/*.so "$1/lib/arm64-v8a/"
  mkdir -p "$1/assets/filament"
  cp "$A/filament/camera.filamat" "$A/filament/floor.filamat" "$1/assets/filament/"
}

# ar_resources <work dir>: ARCore's resources compiled (<work dir>/arcore-res.zip, printed), or nothing without ARCore
ar_resources() {
  [ -n "$AR_DIR" ] || return 0
  aapt2 compile --dir "$AR_DIR/res" -o "$1/arcore-res.zip"
  echo "$1/arcore-res.zip"
}

# make_manifest <package> <output file> [application id]
# The source manifest has no package attribute (Gradle takes it from "namespace"); add it. The
# application id (the package as installed: ….debug for the test build) goes into ${applicationId}, as
# Gradle does (the authority of ShareProvider, 1.12.0).
make_manifest() {
  sed -e "s|<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">|<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\" package=\"$1\">|" \
    -e "s|\${applicationId}|${3:-$1}|g" \
    "$A/AndroidManifest.xml" > "$2"
  grep -q "package=\"$1\"" "$2" || { echo "could not add the package attribute to the manifest"; exit 1; }
  ! grep -q '\${applicationId}' "$2" || { echo "could not put the application id into the manifest"; exit 1; }
  # (2.0.0, item 33) without ARCore: no camera and no AR screen; with it: the entries of its manifest added, as Gradle merges them
  # (the packages and the intent it may look for, the version of Google Play Services for AR it needs, its install screen)
  # ((spike/filament-viewer) without Filament: no realistic view
  if [ -z "$FIL_DIR" ]; then
    sed -i '/<!--FIL-BEGIN-->/,/<!--FIL-END-->/d' "$2"
    ! grep -q 'RealViewActivity' "$2" || { echo "could not leave the realistic view out of the manifest"; exit 1; }
  fi
  if [ -z "$AR_DIR" ]; then
    sed -i '/<!--AR-BEGIN-->/,/<!--AR-END-->/d' "$2"
    ! grep -q 'android.permission.CAMERA\|ArMeasureActivity' "$2" || { echo "could not leave AR out of the manifest"; exit 1; }
  else
    python3 - "$2" "$AR_DIR/AndroidManifest.xml" <<'PY'
import re, sys
mine, lib = open(sys.argv[1], encoding='utf-8').read(), open(sys.argv[2], encoding='utf-8').read()
queries = re.search(r'<queries>.*?</queries>', lib, re.S).group(0)
inner = re.search(r'<application>(.*?)</application>', lib, re.S).group(1)
assert 'com.google.ar.core.min_apk_version' in inner and 'com.google.ar.core.InstallActivity' in inner
mine = mine.replace('    <application', '    ' + queries + '\n\n    <application', 1)
mine = mine.replace('    </application>', inner.rstrip() + '\n    </application>', 1)
open(sys.argv[1], 'w', encoding='utf-8').write(mine)
PY
    grep -q 'com.google.ar.core.InstallActivity' "$2" && grep -q '<queries>' "$2" || { echo "could not add ARCore's entries to the manifest"; exit 1; }
  fi
}

# build_dex <work dir>  ->  <work dir>/classes.dex
# With the class R that "aapt2 link --java <work dir>/gen" wrote (the ids of the resources that the
# widget uses, 1.12.0), as Gradle makes it.
# Only app/src: app/src-billing (the purchase of QCalc Pro, and Google Play's in-app review sheet) needs
# the Google Play Billing Library and the Play In-App Review Library and is built by Gradle with
# qcalc.billing=true (app/build.gradle). Without it Pro cannot be bought, the app locks nothing
# (Pro.java), and it never asks for the review sheet (Review.java).
# (2.0.0, item 33) With ARCore (AR_DIR): app/src-ar too, and ARCore's classes.
build_dex() {
  system_image "$1"
  mkdir -p "$1/classes"
  local src=("$A/src") cp="$ANDROID_JAR"
  if [ -n "$AR_DIR" ]; then src+=("$A/src-ar"); cp="$cp:$AR_DIR/classes.jar"; fi
  if [ -n "$FIL_DIR" ]; then src+=("$A/src-filament"); cp="$cp:$FIL_DIR/classes.jar:$FIL_DIR/gltfio/classes.jar"; fi
  find "${src[@]}" "$1/gen" -name '*.java' -print0 | xargs -0 javac -encoding UTF-8 -source 21 -target 21 \
    --system "$1/system" -classpath "$cp" -d "$1/classes"
  { find "$1/classes" -name '*.class' -print0; if [ -n "$AR_DIR" ]; then printf '%s\0' "$AR_DIR/classes.jar"; fi
    if [ -n "$FIL_DIR" ]; then printf '%s\0' "$FIL_DIR/classes.jar" "$FIL_DIR/gltfio/classes.jar"; fi; } |
    xargs -0 "$D8" --release --min-api $MIN_SDK --lib "$ANDROID_JAR" --output "$1"
  [ -f "$1/classes.dex" ] || { echo "d8 made no classes.dex"; exit 1; }
  [ ! -f "$1/classes2.dex" ] || { echo "d8 made more than one dex file"; exit 1; }
}

# system_image <work dir>  ->  <work dir>/system: Android's core classes (java.*, javax.*, …: core-for-system-modules.jar) as a
# module java.base in a runtime image, for javac --system (the Android Gradle plugin makes the same, JdkImageTransform): the
# classes with a module-info that exports each of their packages, a jmod, jlink, and the jrt-fs.jar of the JDK
system_image() {
  local s="$1/sysmod" jdk ver plat
  jdk=$(dirname "$(dirname "$(readlink -f "$(command -v javac)")")")
  ver=$(javac -version 2>&1 | sed -n 's/^javac //p' | tail -n 1)
  case "$(uname -m)" in aarch64|arm64) plat=linux-aarch64 ;; *) plat=linux-amd64 ;; esac
  mkdir -p "$s/classes"
  (cd "$s/classes" && jar xf "$CORE_JAR")
  { echo 'module java.base {'
    (cd "$s/classes" && find . -name '*.class' ! -name module-info.class | sed 's|^\./||; s|/[^/]*$||' | sort -u | tr / . | sed 's/.*/  exports &;/')
    echo '}'; } > "$s/module-info.java"
  javac --system=none --patch-module java.base="$s/classes" -d "$s/classes" "$s/module-info.java"
  # (JDK 26 and later: jlink takes java.base only from the same JDK build, which it reads in jdk/internal/misc/resources/release.txt;
  # that file of the JDK in use goes into the module, as the Android Gradle plugin does. JDK 25 has no such file and no such check)
  mkdir -p "$s/release"
  jimage extract --dir "$s/release" --include 'regex:/java.base/jdk/internal/misc/resources/release.txt' "$jdk/lib/modules" 2>/dev/null || true
  if [ -f "$s/release/java.base/jdk/internal/misc/resources/release.txt" ]; then
    mkdir -p "$s/classes/jdk/internal/misc/resources"
    cp "$s/release/java.base/jdk/internal/misc/resources/release.txt" "$s/classes/jdk/internal/misc/resources/"
  fi
  jmod create --module-version "$ver" --target-platform "$plat" --class-path "$s/classes" "$s/java.base.jmod"
  jlink --module-path "$s/java.base.jmod" --add-modules java.base --disable-plugin system-modules --output "$1/system"
  cp "$jdk/lib/jrt-fs.jar" "$1/system/lib/"
}
