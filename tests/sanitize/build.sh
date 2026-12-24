#!/bin/bash
# A test build of the engine (bridge/qalc-engine.cc) with the sanitizers of GCC (2.2.0, D-056 【２】): AddressSanitizer (memory: out of
# bounds, use after free, leaks) and UndefinedBehaviorSanitizer (integer overflow, bad shifts, null, misaligned access …), for the PC
# (x86-64, glibc) only. The libraries (GMP, MPFR, FLINT, libxml2, libqalculate 5.13.2 with QCalc's patches) are built from the same
# tarballs (third_party/) with the system's GCC, -O1 -g; the engine itself and libqalculate (2.3.0) with the sanitizers, the others without. Not for the app: the engine of
# the app is built by build-engine.sh (zig, static, Android).
# Usage: tests/sanitize/build.sh <work dir>     → <work dir>/qalc-engine-asan (a few minutes for the engine; the libraries once, ~40 min)
set -euo pipefail
P=$(cd "$(dirname "$0")/../.." && pwd)
W=$(mkdir -p "$1" && cd "$1" && pwd)
S=$W/src B=$W/build PREFIX=$W/prefix JOBS=$(nproc)
mkdir -p "$S" "$B" "$PREFIX"
step() { echo "=== $(date +%T) $*"; }
export CC=gcc CXX=g++ CFLAGS="-O1 -g" CXXFLAGS="-O1 -g"
export PKG_CONFIG_LIBDIR=$PREFIX/lib/pkgconfig PKG_CONFIG_PATH=$PREFIX/lib/pkgconfig
if [ ! -d "$S/libqalculate-5.13.2" ]; then
  step "sources"
  (cd "$P/third_party" && sha256sum --quiet -c SHA256SUMS)
  cd "$S"
  for f in "$P"/third_party/gmp_*.tar.xz "$P"/third_party/mpfr4_*.tar.xz "$P"/third_party/libxml2_*.tar.xz "$P"/third_party/flint-*.tar.gz "$P"/third_party/libqalculate-*.tar.xz; do tar xf "$f"; done
  for f in "$P"/patches/libqalculate-5.13.2-*.patch; do patch -s -d libqalculate-5.13.2 -p1 < "$f"; done
  mkdir -p gmp-6.3.0+dfsg/doc
  printf 'all:\n\t@:\n.DEFAULT:\n\t@:\n' > gmp-6.3.0+dfsg/doc/Makefile.in
fi
lib() { # lib <name> <source dir> <configure args…>
  local n=$1 d=$2; shift 2
  [ -f "$B/$n.done" ] && return 0
  step "$n"
  rm -rf "$B/$n" && mkdir -p "$B/$n" && cd "$B/$n"
  "$S/$d/configure" --prefix="$PREFIX" --enable-static --disable-shared "$@" > configure.log 2>&1 || { tail -40 configure.log; exit 1; }
  # (libqalculate's programs, qalc and unittest, link libqalculate.a, which needs FLINT: as build-engine.sh)
  local libs=''
  [ "$n" = libqalculate ] && libs="-lflint -lmpfr -lgmp $(sed -n 's/^LIBS = //p' Makefile)"
  make -j"$JOBS" ${libs:+"LIBS=$libs"} > make.log 2>&1 || { tail -60 make.log; exit 1; }
  make install ${libs:+"LIBS=$libs"} > install.log 2>&1 || { tail -30 install.log; exit 1; }
  touch "$B/$n.done"
}
lib gmp gmp-6.3.0+dfsg --enable-cxx
lib mpfr mpfr-4.2.2 --with-gmp="$PREFIX"
lib flint flint-3.6.0 --with-gmp="$PREFIX" --with-mpfr="$PREFIX" --disable-assembly
lib libxml2 libxml2-2.15.4 --without-python --without-zlib --without-lzma --without-iconv --without-icu --without-http --without-ftp
if [ ! -f "$B/libqalculate.done" ]; then
  [ -x "$S/libqalculate-5.13.2/configure" ] || (cd "$S/libqalculate-5.13.2" && NOCONFIGURE=1 ./autogen.sh > "$B/lq-autogen.log" 2>&1)
  export CPPFLAGS="-I$PREFIX/include -DQALC_USE_ARB" LDFLAGS="-L$PREFIX/lib"
  # (2.3.0, NG-433: libqalculate is watched too, not the engine's entry alone: x - pi = 2pi read memory that it had freed itself, and only a clang build of fuzz.sh said so. Its own programs run
  # while it is built (the definitions), so their leaks are not looked for)
  export CFLAGS="-O1 -g -fno-omit-frame-pointer -fsanitize=address,undefined" CXXFLAGS="-O1 -g -fno-omit-frame-pointer -fsanitize=address,undefined" ASAN_OPTIONS=detect_leaks=0
  lib libqalculate libqalculate-5.13.2 --enable-compiled-definitions --disable-insecure --without-libcurl --without-icu --without-gnuplot-call --with-readline=no --disable-nls
fi
step "engine with AddressSanitizer and UndefinedBehaviorSanitizer"
g++ -O1 -g -std=c++23 -fsanitize=address,undefined -fno-omit-frame-pointer \
  -I"$PREFIX/include" -I"$PREFIX/include/libxml2" -DQALC_ENGINE_VERSION='"5.13.2"' "$P/bridge/qalc-engine.cc" \
  -L"$PREFIX/lib" -lqalculate -lxml2 -lflint -lmpfr -lgmp -lpthread -lm -o "$W/qalc-engine-asan"
step "done"
ls -la "$W/qalc-engine-asan"
