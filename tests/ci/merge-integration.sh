#!/usr/bin/env bash
# ((2.2.1, T3 of appendix C of handoff/plan/refactor-prevention-221.md, M1 to M4, the owner 12-22 06:1x) the branch merged with the
# integration branch here, in the runner only (nothing is pushed), so that what fails only when the two are together (a test that finds a
# button by its English words and the page in German, a budget passed by the two together, an id twice) is seen on the branch, before the
# reviewer merges it. Conflicts in the lists made from the code (function-map, parts) and the built scripts (app.js, qalc-core.js) are
# made again; any other conflict stops here: the branch cannot be merged as it is.
# Writes MERGED=1 to $GITHUB_ENV when there was something to merge (the later steps run only then).
set -euo pipefail
INTEGRATION="${INTEGRATION:?the branch to merge with (check.yml says it)}"
git config user.name "ci"
git config user.email "ci@localhost"
git fetch --no-tags --quiet origin "+refs/heads/$INTEGRATION:refs/remotes/origin/$INTEGRATION"
base="origin/$INTEGRATION"
if git merge-base --is-ancestor "$base" HEAD; then
  echo "merged: $INTEGRATION ($(git rev-parse --short "$base")) is already in this branch: nothing to check again"
  echo "MERGED=0" >> "${GITHUB_ENV:-/dev/null}"
  exit 0
fi
if ! git merge --no-ff --no-edit "$base" > /dev/null 2>&1; then
  made=" handoff/refactor/function-map.md handoff/refactor/parts.md app/assets/app.js app/assets/app-1.js app/assets/app-2.js app/assets/qalc-core.js app/assets/qalc-tex.js app/assets/qalc-voice.js app/assets/qalc-words.js app/assets/qalc-phrases.js app/assets/qalc-offers.js "
  left=$(git diff --name-only --diff-filter=U)
  if [ -z "$left" ]; then echo "::error::git could not merge $INTEGRATION ($(git rev-parse --short "$base")) into this branch, and not for a conflict in a file"; exit 1; fi
  other=""
  for f in $left; do case "$made" in *" $f "*) ;; *) other="$other $f";; esac; done
  if [ -n "$other" ]; then
    echo "::error::this branch and $INTEGRATION ($(git rev-parse --short "$base")) conflict in:$other - merge $INTEGRATION into the branch and solve them there"
    exit 1
  fi
  for f in $left; do git checkout --theirs -- "$f"; done
  git add -- $left
  git commit --quiet --no-edit
fi
npm run -s build:core > /dev/null
npm run -s build:app > /dev/null
node core/tools/function-map.mjs > /dev/null
node core/tools/parts.mjs > /dev/null
echo "merged: this branch + $INTEGRATION $(git rev-parse --short "$base") (the built scripts and lists made again)"
echo "MERGED=1" >> "${GITHUB_ENV:-/dev/null}"
