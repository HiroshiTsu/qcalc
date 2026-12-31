#!/usr/bin/env bash
# occt-import-js built with Open CASCADE 8.0.2 (the ready ones of npm, up to 0.0.23, have 7.6.1 inside).
#   ./build.sh <work folder> [jobs]
# needs: git, cmake 3.20 or later, ninja, node, emscripten (3.1.6 of Ubuntu 24.04 is enough: apt-get install emscripten)
# gives: <work folder>/dist/occt-import-js.js and .wasm, with the licences beside them
# About 3 GB of disk, 2 GB of memory and 50 minutes on two cores.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
work=${1:?"usage: build.sh <work folder> [jobs]"}; jobs=${2:-$(nproc)}
mkdir -p "$work"; work=$(cd "$work" && pwd)
# the sources, by their commits (a commit is the hash of all its files, so nothing else can come)
OIJ_URL=https://github.com/kovacsv/occt-import-js   OIJ=41e470890ae0f9dc69ac50ffd5fc73e03576f4eb   # 0.0.24, main of 2024-12-03
OCCT_URL=https://github.com/Open-Cascade-SAS/OCCT   OCCT=83f9abe9477af36e4ca218e1468068aed052779f  # the tag V8_0_2
get() { # <folder> <url> <commit> [folders wanted]
  local d=$1 u=$2 c=$3; shift 3
  if [ "$(git -C "$d" rev-parse HEAD 2>/dev/null || true)" != "$c" ] || [ ! -e "$d/.git" ]; then
    mkdir -p "$d"; git -C "$d" init -q
    if [ $# -gt 0 ]; then git -C "$d" sparse-checkout set "$@"; fi
    git -C "$d" fetch -q --depth 1 --filter=blob:none "$u" "$c"
    git -C "$d" -c advice.detachedHead=false checkout -q FETCH_HEAD
  fi
  [ "$(git -C "$d" rev-parse HEAD)" = "$c" ]
}
get "$work/occt-import-js" "$OIJ_URL" "$OIJ"
get "$work/occt-import-js/occt" "$OCCT_URL" "$OCCT" src adm
cd "$work/occt-import-js"
if ! grep -q occt-include CMakeLists.txt; then git apply --whitespace=nowarn "$here/occt-import-js-occt8.patch"; fi
# the walls of some conical holes are lost by 8.0.2: mended in Open CASCADE a day after it (commit b98a5bf4)
if ! grep -q "Match the seam side" occt/src/ModelingAlgorithms/TKMesh/BRepMesh/BRepMesh_ModelPreProcessor.cxx; then git -C occt apply "$here/occt-8.0.2-cone-seam.patch"; fi
# the packages of Debian and Ubuntu keep the cache of emscripten closed, and some of its libraries (exceptions of wasm) are not in it
if [ -z "${EM_CONFIG:-}" ] && grep -qs '^FROZEN_CACHE = True' /usr/share/emscripten/.emscripten; then
  sed 's/^FROZEN_CACHE = True.*/FROZEN_CACHE = False/' /usr/share/emscripten/.emscripten > "$work/emconfig"
  printf "\nCACHE = '%s/emcache'\n" "$work" >> "$work/emconfig"
  export EM_CONFIG="$work/emconfig"
fi
emcc --version | head -1
emcmake cmake -S . -B "$work/build" -G Ninja -DCMAKE_BUILD_TYPE=Release
ninja -C "$work/build" -j "$jobs"
mkdir -p "$work/dist"
cp "$work"/build/Release/occt-import-js.{js,wasm} "$work/dist/"
cp LICENSE.md "$work/dist/license.occt-import-js.txt"; cp occt/LICENSE_LGPL_21.txt "$work/dist/license.occt.txt"; cp occt/OCCT_LGPL_EXCEPTION.txt "$work/dist/"
ls -l "$work/dist"
