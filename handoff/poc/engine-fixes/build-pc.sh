#!/bin/bash
# PC（x86-64）用のエンジンを、案のパッチを当てて、または当てずに作る。製品のビルド（build-engine.sh）は使わず、変えない。
#   bash handoff/poc/engine-fixes/build-pc.sh <作業の場所> [パッチの名前…｜all｜none]
# 要るもの：g++、autoconf、automake、libtool、intltool、libgmp-dev、libmpfr-dev、libflint-dev、libxml2-dev
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); root=$(cd "$here/../../.." && pwd); out=${1:?usage: build-pc.sh <dir> [patch…|all|none]}; shift
name=$(IFS=+; echo "${*:-all}"); mkdir -p "$out/$name"; out=$(cd "$out/$name" && pwd)
tar xf "$root/third_party/libqalculate-5.13.2.tar.xz" -C "$out"; cd "$out/libqalculate-5.13.2"
for p in "$root"/patches/libqalculate-5.13.2-*.patch; do patch -s -p1 < "$p"; done
case "$name" in
  none) ;;
  all) for p in "$here"/patches/*.patch; do patch -s -p1 < "$p"; done ;;
  *) for p in "$@"; do patch -s -p1 < "$here/patches/libqalculate-5.13.2-$p.patch"; done ;;
esac
NOCONFIGURE=1 ./autogen.sh > "$out/autogen.log" 2>&1
export CFLAGS=-O1 CXXFLAGS=-O1
./configure --prefix="$out/p" --enable-static --disable-shared --enable-compiled-definitions --disable-insecure --without-libcurl \
  --without-icu --without-gnuplot-call --with-readline=no --disable-nls CPPFLAGS=-DQALC_USE_ARB > "$out/configure.log" 2>&1
libs="-lflint -lmpfr -lgmp $(sed -n 's/^LIBS = //p' Makefile)"
make -j"$(nproc)" LIBS="$libs" > "$out/make.log" 2>&1; make install LIBS="$libs" > "$out/install.log" 2>&1
g++ -O1 -std=c++17 -I"$out/p/include" $(pkg-config --cflags libxml-2.0) -DQALC_ENGINE_VERSION='"5.13.2"' "$root/bridge/qalc-engine.cc" \
  -L"$out/p/lib" -lqalculate -lxml2 -lflint -lmpfr -lgmp -lpthread -lm -o "$out/engine"
echo "$out/engine"
