#!/bin/sh
# 2.2.0 as it is out (2fffed86: its page and its engine), for against-old.cjs: sh tests/reading/old220.sh DIR
set -e
C=2fffed86e647a8f5269c6e1c4a285b9d52e6dee8
[ -x "$1/app/jniLibs/arm64-v8a/libqalcengine.so" ] && exit 0
git cat-file -e "$C^{commit}" 2>/dev/null || git fetch -q --no-tags --depth=1 https://github.com/HiroshiTsu/qcalc.git "$C"
mkdir -p "$1"
git archive "$C" app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C "$1"
chmod +x "$1/app/jniLibs/arm64-v8a/libqalcengine.so"
