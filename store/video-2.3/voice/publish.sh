#!/bin/bash
# The branch store/voice-2.3.1: this folder and the subtitles only (some 100 kB; the branch of the films is 500 MB, too much for the owner's computer to fetch). Made from what is committed here.
#   bash store/video-2.3/voice/publish.sh        then: git push origin store/voice-2.3.1
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"; I=$(mktemp -u); export GIT_INDEX_FILE=$I
git ls-tree -r HEAD store/video-2.3 | grep -E $'\tstore/video-2.3/(voice/|[^/]*/subtitles\\.srt$)' | git update-index --index-info
TREE=$(git write-tree); unset GIT_INDEX_FILE; rm -f "$I"; P=$(git rev-parse -q --verify refs/heads/store/voice-2.3.1 || git rev-parse -q --verify refs/remotes/origin/store/voice-2.3.1 || true)
C=$(git -c user.name=HiroshiTsu -c user.email=HiroshiTsu@users.noreply.github.com -c commit.gpgsign=false commit-tree "$TREE" ${P:+-p "$P"} -m "Narration of 2.3.1: what the owner's computer needs, from store/video-2.3 $(git rev-parse --short HEAD) [skip ci]")
git update-ref refs/heads/store/voice-2.3.1 "$C"; echo "store/voice-2.3.1 = $(git rev-parse --short "$C")"; git ls-tree -r -l "$C" | awk '{s+=$4} END{print NR " files, " s " bytes"}'
