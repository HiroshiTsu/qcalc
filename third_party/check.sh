#!/bin/bash
# The source archives of this folder against SHA256SUMS, both ways: every archive on the list is what the list says, and every archive here is
# on the list (2.3.1, WA-9: libqalculate's was not, so that a changed one would have been unpacked and built without a word). Exit 1 with the
# name otherwise. Run by fetch-sources.sh and tests/sanitize/build.sh before anything is unpacked, and by CI.
# Usage: bash third_party/check.sh [the folder, default this one]
set -uo pipefail
cd "${1:-$(dirname "$0")}" || exit 1
bad=0
sha256sum --quiet -c SHA256SUMS || bad=1
for f in *.tar.* *.tgz *.zip; do
  [ -e "$f" ] || continue
  cut -c67- SHA256SUMS | grep -qxF -- "$f" || { echo "$f: not in SHA256SUMS" >&2; bad=1; }
done
[ "$bad" = 0 ] || echo "third_party: a source archive is not the one QCalc is built from (above). Take it from the repository again: git checkout -- third_party" >&2
exit "$bad"
