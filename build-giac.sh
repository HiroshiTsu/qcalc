#!/bin/bash
# (2.1.0, feature/cas-giac) Giac and bridge/giac-engine.cc as one static executable, the app's symbolic calculations
# (app/jniLibs/arm64-v8a/libgiacengine.so), as build-engine.sh makes the calculation engine.
#   ./build-giac.sh <aarch64|x86_64> <work folder> [--install]
# Giac: third_party/giac-geogebra-e6a23b06.tar.xz (commit e6a23b06 of github.com/geogebra/giac, GeoGebra's mirror of Giac; made with
# git archive), unpacked into the work folder. GMP and MPFR: the ones the engine is built with (the prefix of build-engine.sh, PFX), so
# that both programs use the same versions. Compiler: zig 0.17.1 (pip install ziglang==0.17.1) for <arch>-linux-musl, as build-engine.sh.
# The definitions are those of Giac's CMakeLists.txt for Linux; HAVE_TGAMMAF (musl has tgammaf, not gammaf); VERSION, what Giac's
# version() says: the mirror and its commit (GeoGebra's own builds say "1.2.4-<revision>"). -Os (13.4 MB; -O2 was 19.5 MB with 0e1782df, PoC-3).
# x86_64: a build for the tests on a PC (tests/server/dev_server.py, DEV_GIAC). --install (aarch64): copied to app/jniLibs/arm64-v8a.
# k_csdk.c (AGPL) is not built.
set -euo pipefail
ARCH=${1:?aarch64 or x86_64}
W=$(mkdir -p "${2:?work folder}" && cd "$2" && pwd)
P=$(cd "$(dirname "$0")" && pwd)
GIAC_COMMIT=e6a23b066e3469e3b67e7288758dad65c84531f6
TARBALL=$P/third_party/giac-geogebra-${GIAC_COMMIT:0:8}.tar.xz
ZIG=${ZIG:-$(python3 -c 'import ziglang, os; print(os.path.join(os.path.dirname(ziglang.__file__), "zig"))')}
case "$ARCH" in
  x86_64) PFX=${PFX:?the prefix of GMP and MPFR built for x86_64} ;;
  aarch64) PFX=${PFX:-$P/prefix} ;;
  *) echo "aarch64 or x86_64" >&2; exit 2 ;;
esac
[ -f "$PFX/lib/libmpfr.a" ] && [ -f "$PFX/lib/libgmp.a" ] || { echo "no GMP/MPFR in $PFX (build-engine.sh first)" >&2; exit 1; }
grep -q " ${TARBALL##*/}\$" "$P/third_party/SHA256SUMS" && (cd "$P/third_party" && grep " ${TARBALL##*/}\$" SHA256SUMS | sha256sum -c --quiet -) || { echo "the Giac source does not match SHA256SUMS" >&2; exit 1; }
[ -d "$W/giac-geogebra-${GIAC_COMMIT:0:8}" ] || tar -xJf "$TARBALL" -C "$W"
# (the patches of QCalc, patches/giac-<commit>-*.patch, each put in once: NG-824)
for q in "$P"/patches/giac-${GIAC_COMMIT:0:8}-*.patch; do
  [ -f "$q" ] || continue
  m=$W/giac-geogebra-${GIAC_COMMIT:0:8}/.patched-$(basename "$q")
  [ -f "$m" ] || { patch -d "$W/giac-geogebra-${GIAC_COMMIT:0:8}" -p1 -N < "$q" && touch "$m"; }
done
SRC=$W/giac-geogebra-${GIAC_COMMIT:0:8}/src/giac
OUT=$W/obj-$ARCH-${GIAC_COMMIT:0:8}  # (the objects of each commit in their own folder: a newer Giac in the same work folder is not linked with the old ones)
mkdir -p "$OUT"
CXX="$ZIG c++ -target $ARCH-linux-musl"
CC="$ZIG cc -target $ARCH-linux-musl"
DEFS="-DHAVE_NO_HOME_DIRECTORY -DGIAC_GGB -DIN_GIAC -DHAVE_LIB_PTHREAD -DGIAC_GENERIC_CONSTANTS -DTIMEOUT -DSIZEOF_VOID_P=8 -DHAVE_LIBMPFR -DVERSION=\"geogebra-${GIAC_COMMIT:0:8}\" -DHAVE_SYS_TIMES_H -DHAVE_UNISTD_H -DHAVE_SYS_TIME_H -DHAVE_SYSCONF -DHAVE_TGAMMAF"
FLAGS=${FLAGS:-"-Os -ffunction-sections -fdata-sections -w"}
one() {
  f=$1; b=$(basename "${f%.*}")
  [ -f "$OUT/$b.o" ] && [ "$OUT/$b.o" -nt "$f" ] && return 0
  case "$f" in
    *.c) $CC $FLAGS $DEFS -I"$PFX/include" -I"$SRC/headers" -c "$f" -o "$OUT/$b.o" ;;
    *) $CXX $FLAGS -std=gnu++11 -fno-strict-aliasing $DEFS -I"$PFX/include" -I"$SRC/headers" -c "$f" -o "$OUT/$b.o" ;;
  esac
}
export -f one; export CXX CC FLAGS DEFS PFX SRC OUT
FILES="alg_ext.cc cocoa.cc csturm.cc derive.cc desolve.cc ezgcd.cc freeglut_stroke_roman.c gauss.cc gausspol.cc gen.cc global.cc help.cc
identificateur.cc ifactor.cc index.cc input_lexer.cc input_parser.cc intg.cc intgab.cc isom.cc lin.cc maple.cc mathml.cc misc.cc modfactor.cc
modpoly.cc moyal.cc opengl.cc pari.cc permu.cc plot.cc plot3d.cc prog.cc quater.cc risch.cc rpn.cc series.cc solve.cc sparse.cc subst.cc
sym2poly.cc symbolic.cc tex.cc threaded.cc ti89.cc tinymt32.cc TmpFGLM.cpp TmpLESystemSolver.cpp unary.cc usual.cc vecteur.cc"
for f in $FILES; do echo "$SRC/cpp/$f"; done | xargs -P "${JOBS:-2}" -I{} bash -c 'one {}'
$CXX $FLAGS -std=gnu++11 -fno-strict-aliasing $DEFS -DGIAC_ENGINE_SOURCE="\"geogebra/giac ${GIAC_COMMIT:0:8}\"" -I"$PFX/include" -I"$SRC/headers" \
  -c "$P/bridge/giac-engine.cc" -o "$OUT/giac-engine.o"
$CXX -static $OUT/giac-engine.o $(for f in $FILES; do echo "$OUT/$(basename "${f%.*}").o"; done) -L"$PFX/lib" -lmpfr -lgmp -lpthread -lm \
  -Wl,--gc-sections -Wl,-z,max-page-size=16384 -s -o "$W/giac-engine-$ARCH"
ls -la "$W/giac-engine-$ARCH"
sha256sum "$W/giac-engine-$ARCH"
if [ "${3:-}" = "--install" ] && [ "$ARCH" = aarch64 ]; then
  cp "$W/giac-engine-$ARCH" "$P/app/jniLibs/arm64-v8a/libgiacengine.so"
  echo "copied to app/jniLibs/arm64-v8a/libgiacengine.so"
fi
