#!/usr/bin/env bash
# Read-only for the supplied source trees. No network, build, install, push or commit.
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
base=$(realpath "$1")
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
mkdir -p "$scratch/app/assets"
cp "$base"/app/assets/{app.js,cas.js,engine-bridge.js,math3d.js,i18n-*.js,index.html} "$scratch/app/assets/"
if [ "$#" -eq 3 ]; then
  before=$(realpath "$2")
  other=$(realpath "$3")
  test "$(git hash-object "$base/app/assets/app.js")" = 26717f5e2f4167b1685af2e0df23dc67f7012f3d
  test "$(git hash-object "$other/app/assets/app.js")" = fe9a85e60977bcf737b877fef5a0f806dc4e612e
  git merge-file -p "$base/app/assets/app.js" "$before/app/assets/app.js" "$other/app/assets/app.js" > "$scratch/app/assets/app.js"
elif [ "$#" -ne 1 ]; then
  echo 'Use a combined checkout or give the paths of a461379, 786ac03, and 1e93055 in that order.' >&2
  exit 1
fi
(
  cd "$scratch"; git init -q
  match_file(){
    id=$(git hash-object "$1")
    if [ "$id" != "$2" ]; then echo "STOP $1 $id. Review the new source before adapting these patches." >&2; exit 1;fi
    echo "PASS $1 $id"
  }
  match_file app/assets/app.js ecc6fb0e4482d3aa2cdba8b0f654b6537e11c6f7
  match_file app/assets/cas.js f8a0bd48db2101818fa4e8de374982d55c5be2da
  python3 "$pkg/verification/n13.py"
  node "$pkg/verification/display.cjs" .
  node "$pkg/verification/components.cjs" .
  for p in "$pkg"/proposals/*.patch;do
    git apply --check "$p"
    git apply "$p"
    echo "Applied $(basename "$p") to temporary copy"
  done
  match_file app/assets/app.js 6f4350a6a4ddf970511b00be3c0ece2d65b1abcf
  match_file app/assets/cas.js 16fd88e1481825172f879bfa4df21c5fb48a409b
  node --check app/assets/app.js
  node --check app/assets/cas.js
  node "$pkg/verification/display.cjs" .
  node "$pkg/verification/generation.cjs" .
  node "$pkg/verification/components.cjs" . --fixed
  echo 'PASS combined replay. Synthetic responses and JS only.'
)
