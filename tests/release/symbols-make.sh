#!/bin/bash
# The engine of a commit with its symbols, for SYMBOLS= of aab-make.sh (2.6.0, L71): built again from its sources, and only given out when the engine made is the one of app/jniLibs, byte for byte.
#   bash tests/release/symbols-make.sh COMMIT OUT_DIR        (needs: root, pip's ziglang as in build-engine.sh, autoconf and libtool, llvm-objcopy; 5 minutes, or 30 when the libraries are made too)
#   LIBS=/home/claude/qalc-android/prefix WORK=/home/claude/symbols-work
# It has to be built at /home/claude/qalc-android, where the engine has always been made: FLINT has the paths of its sources in its messages. The folder that may stand there is not touched:
# this one is laid over it, seen by this script alone (unshare). LIBS: GMP, MPFR, FLINT and libxml2 made there before, used again; libqalculate, which has QCalc's changes, is always made.
set -euo pipefail
C=$(git rev-parse --verify "$1^{commit}"); mkdir -p "$2"; OUT=$(cd "$2" && pwd); R=$(git rev-parse --show-toplevel)
AT=/home/claude/qalc-android; LIBS=${LIBS:-$AT/prefix}; W=${WORK:-/home/claude/symbols-work}
[ -e "$W" ] && { echo "$W is there already"; exit 3; }
mkdir -p "$W" "$AT"; git -C "$R" archive "$C" build-engine.sh fetch-sources.sh engine-symbols.sh patches bridge app/jniLibs/arm64-v8a third_party | tar -x -C "$W"
if [ -f "$LIBS/lib/libflint.a" ]; then
  cp -r "$LIBS" "$W/prefix"; rm -rf "$W"/prefix/lib/libqalculate* "$W/prefix/lib/pkgconfig/libqalculate.pc" "$W/prefix/include/libqalculate"
fi
mkdir -p "$W/build"; cp "$W/app/jniLibs/arm64-v8a/libqalcengine.so" "$W/shipped.so" # (build-engine.sh writes over the one in app/jniLibs)
W="$W" AT="$AT" unshare -m bash -euo pipefail -c '
  mount --bind "$W" "$AT"; cd "$AT"
  bash fetch-sources.sh > build/fetch.log 2>&1 || { tail -20 build/fetch.log; exit 4; }
  bash build-engine.sh > build/engine.log 2>&1 || { tail -30 build/engine.log; exit 4; }
  cmp bridge/qalc-engine shipped.so || { echo "the engine made from the sources is not the one of app/jniLibs"; exit 5; }
  echo "the engine made from the sources is the one of app/jniLibs, byte for byte"
  bash engine-symbols.sh "$AT/symbols"'
cp "$W/symbols/arm64-v8a/libqalcengine.so" "$W/symbols/native-debug-symbols.zip" "$OUT/"
sha256sum "$W/shipped.so" "$OUT/libqalcengine.so"
echo "SYMBOLS=$OUT/libqalcengine.so     ($W may be deleted)"
