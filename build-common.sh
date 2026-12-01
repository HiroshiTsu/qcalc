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
MIN_SDK=24
TARGET_SDK=36
PACKAGE=io.github.hiroshitsu.qcalc
A="$P/app"
OUT="$P/out"
ENGINE="$A/jniLibs/arm64-v8a/libqalcengine.so"
VERSION_NAME=$(sed -n 's/^VERSION_NAME=//p' "$P/version.properties" | tr -d '\r')
VERSION_CODE=$(sed -n 's/^VERSION_CODE=//p' "$P/version.properties" | tr -d '\r')

check_inputs() {
  [ -n "$VERSION_NAME" ] && [ -n "$VERSION_CODE" ] || { echo "version.properties: VERSION_NAME / VERSION_CODE missing"; exit 1; }
  [ -f "$ENGINE" ] || { echo "engine not found: $ENGINE (run ./build-engine.sh)"; exit 1; }
  [ -f "$ANDROID_JAR" ] || { echo "android.jar (API 36) not found: $ANDROID_JAR (set ANDROID_JAR)"; exit 1; }
  [ -f "$AAPT2_JAR" ] || { echo "android.jar (API 34) not found: $AAPT2_JAR (set AAPT2_JAR)"; exit 1; }
  [ -f "$CORE_JAR" ] || { echo "core-for-system-modules.jar (API 36) not found: $CORE_JAR (set CORE_JAR)"; exit 1; }
  [ -x "$D8" ] || { echo "d8 not found: $D8 (set D8; Android SDK Build-Tools)"; exit 1; }
  local v; v=$(javac -version 2>&1 | sed -n 's/^javac \([0-9]*\).*/\1/p')
  [ -n "$v" ] && [ "$v" -ge 21 ] || { echo "javac of JDK 21 or later needed (found: $(javac -version 2>&1 | tail -n 1))"; exit 1; }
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
}

# build_dex <work dir>  ->  <work dir>/classes.dex
# With the class R that "aapt2 link --java <work dir>/gen" wrote (the ids of the resources that the
# widget uses, 1.12.0), as Gradle makes it.
# Only app/src: app/src-billing (the purchase of QCalc Pro, and Google Play's in-app review sheet) needs
# the Google Play Billing Library and the Play In-App Review Library and is built by Gradle with
# qcalc.billing=true (app/build.gradle). Without it Pro cannot be bought, the app locks nothing
# (Pro.java), and it never asks for the review sheet (Review.java).
build_dex() {
  system_image "$1"
  mkdir -p "$1/classes"
  find "$A/src" "$1/gen" -name '*.java' -print0 | xargs -0 javac -encoding UTF-8 -source 21 -target 21 \
    --system "$1/system" -classpath "$ANDROID_JAR" -d "$1/classes"
  find "$1/classes" -name '*.class' -print0 | xargs -0 "$D8" --release --min-api $MIN_SDK --lib "$ANDROID_JAR" --output "$1"
  [ -f "$1/classes.dex" ] || { echo "d8 made no classes.dex"; exit 1; }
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
