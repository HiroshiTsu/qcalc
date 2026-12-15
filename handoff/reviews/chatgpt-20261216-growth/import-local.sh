#!/usr/bin/env bash
# Run only on owner's authenticated local machine. No force, delete, merge or service settings changes.
set -euo pipefail
pkg=$(cd "$(dirname "$0")" && pwd)
repo=$(git -C "${1:?Usage: import-local.sh /path/to/qcalc /path/to/new-worktree-parent}" rev-parse --show-toplevel)
parent=$(realpath -m "${2:?new worktree parent required}")
base=69562cb53ccff6c5e77278b84292aa0f2d7fa08b
[[ $(git -C "$repo" remote get-url origin) =~ github\.com[:/]HiroshiTsu/qcalc(\.git)?$ ]] || { echo 'Unexpected origin'; exit 1; }
git -C "$repo" fetch origin release/2.1.1
git -C "$repo" cat-file -e "$base^{commit}"
# Require absent branches (local and remote); never overwrite existing work.
for b in store/growth-2612 feature/growth-2612-engagement; do
  if git -C "$repo" show-ref --verify --quiet "refs/heads/$b"; then echo "Existing local branch: $b"; exit 1; fi
  result=$(git -C "$repo" ls-remote --heads origin "refs/heads/$b")
  [[ -z "$result" ]] || { echo "Existing remote branch: $b"; exit 1; }
done
mkdir -p "$parent"
for d in "$parent/store-growth-2612" "$parent/feature-growth-2612"; do [[ ! -e "$d" ]] || { echo "Existing path: $d"; exit 1; }; done
for kind in store feature; do
  if [[ $kind == store ]]; then b=store/growth-2612; d="$parent/store-growth-2612"; paths=(store/growth-2612); else b=feature/growth-2612-engagement; d="$parent/feature-growth-2612"; paths=(handoff/growth-2612 tests/growth-2612); fi
  git -C "$repo" worktree add -b "$b" "$d" "$base"
  for p in "${paths[@]}"; do [[ ! -e "$d/$p" ]] || { echo "Path exists: $p"; exit 1; }; mkdir -p "$d/$(dirname "$p")"; cp -a "$pkg/$p" "$d/$p"; done
  if [[ $kind == feature ]]; then (cd "$d" && node --test tests/growth-2612/review-policy.test.cjs); fi
  git -C "$d" add -- "${paths[@]}"
  git -C "$d" diff --cached --stat
  # Explicit identity for both author and committer, no signoff or coauthor trailers.
  GIT_AUTHOR_NAME=HiroshiTsu GIT_AUTHOR_EMAIL=HiroshiTsu@users.noreply.github.com GIT_COMMITTER_NAME=HiroshiTsu GIT_COMMITTER_EMAIL=HiroshiTsu@users.noreply.github.com git -C "$d" -c commit.gpgsign=false commit --no-signoff -m "Prepare growth 2612 $kind proposals"
  [[ $(git -C "$d" rev-parse HEAD^) == "$base" ]]
  [[ $(git -C "$d" log -1 --format='%an <%ae>|%cn <%ce>') == 'HiroshiTsu <HiroshiTsu@users.noreply.github.com>|HiroshiTsu <HiroshiTsu@users.noreply.github.com>' ]]
  if git -C "$d" cat-file -p HEAD | grep -Eq '^(gpgsig|Co-Authored-By:|Claude-Session:)'; then echo 'Unexpected signature or trailer; not pushed'; exit 1; fi
  echo "Local commit prepared: $b. Review before running: git -C '$d' push -u origin '$b'"
done
