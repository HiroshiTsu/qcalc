#!/bin/bash
# Recreate the reviewed JS candidate outside all worktrees. Run at repo root.
set -euo pipefail
root=$PWD
probe=$(mktemp -d)
echo "Temporary candidate: $probe"
git archive a4a20f2 app build-apk.sh build-common.sh version.properties tests/phase3/storage.cjs | tar -xC "$probe"
git diff d98bd38 7418cb8 -- app/assets | (cd "$probe" && git apply -)
git show 7418cb8:app/assets/app.js > "$probe/original.js"
cd "$probe"
git apply "$root/tests/phase3/bridge.patch"
node "$root/tests/phase3/bridge.cjs" app/assets/engine-bridge.js
node "$root/tests/phase1/bridge.cjs"
git apply "$root/tests/phase2/app.js.patch"
node "$root/tests/phase2/rotation.cjs" original.js app/assets/app.js
git apply "$root/tests/phase3/storage.patch"
node tests/phase3/storage.cjs
node --check app/assets/app.js
node --expose-gc "$root/tests/phase2/timers.cjs" app/assets/engine-bridge.js
