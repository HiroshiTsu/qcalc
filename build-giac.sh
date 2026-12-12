#!/bin/bash
# PoC-3 (spike/cas-giac): Giac and bridge/giac-engine.cc as one static executable, as build-engine.sh makes qalc-engine.
#   ./build-giac.sh <x86_64|aarch64> <work folder>
# Giac: github.com/geogebra/giac (the mirror of Giac that GeoGebra builds for Android; the upstream site, www-fourier.ujf-grenoble.fr,
# could not be reached from here), commit GIAC_COMMIT, cloned into <work>/giac when it is not there. GMP and MPFR: the ones the app's
# engine is built with (the prefix of build-engine.sh for aarch64; the PC engine's prefix for x86_64), so that both engines use the same
# versions. Compiler: zig (clang) for <arch>-linux-musl, as build-engine.sh. The definitions are those of Giac's CMakeLists.txt for
# Linux, and HAVE_TGAMMAF (musl has tgammaf, not gammaf).
set -euo pipefail
ARCH=${1:?x86_64 or aarch64}
W=$(mkdir -p "${2:?work folder}" && cd "$2" && pwd)
P=$(cd "$(dirname "$0")" && pwd)
GIAC_COMMIT=${GIAC_COMMIT:-0e1782dfcd9d9a79e626c00460a0f82808f9b4e9}
ZIG=${ZIG:-$(python3 -c 'import ziglang, os; print(os.path.join(os.path.dirname(ziglang.__file__), "zig"))')}
case "$ARCH" in
  x86_64) PFX=${PFX:-/home/claude/hostengine/prefix} ;;
  aarch64) PFX=${PFX:-$P/prefix} ;;
  *) echo "x86_64 or aarch64" >&2; exit 2 ;;
esac
[ -f "$PFX/lib/libmpfr.a" ] && [ -f "$PFX/lib/libgmp.a" ] || { echo "no GMP/MPFR in $PFX (build-engine.sh first)" >&2; exit 1; }
if [ ! -d "$W/giac/.git" ]; then
  git clone -q https://github.com/geogebra/giac "$W/giac"
fi
git -C "$W/giac" checkout -q "$GIAC_COMMIT"
SRC=$W/giac/src/giac
OUT=$W/obj-$ARCH
mkdir -p "$OUT"
CXX="$ZIG c++ -target $ARCH-linux-musl"
CC="$ZIG cc -target $ARCH-linux-musl"
DEFS='-DHAVE_NO_HOME_DIRECTORY -DGIAC_GGB -DIN_GIAC -DHAVE_LIB_PTHREAD -DGIAC_GENERIC_CONSTANTS -DTIMEOUT -DSIZEOF_VOID_P=8 -DHAVE_LIBMPFR -DVERSION="1.2.3" -DHAVE_SYS_TIMES_H -DHAVE_UNISTD_H -DHAVE_SYS_TIME_H -DHAVE_SYSCONF -DHAVE_TGAMMAF'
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
