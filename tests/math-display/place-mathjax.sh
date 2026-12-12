#!/bin/sh
# (2.1.0 PoC-2, spike/math-display) Places MathJax 4.1.3 in app/assets/mathjax, unchanged, from the two npm packages:
#   mathjax 4.1.3 (mathjax-4.1.3.tgz, SHA-256 b7109f516f3d…) and @mathjax/mathjax-newcm-font 4.1.3 (SHA-256 87d7b869c6a2…), both Apache-2.0.
# The parts the app would load (committed on this branch): LICENSE, startup.js, core.js, input/tex.js, input/tex/extensions/,
# output/chtml.js and the font (newcm/chtml.js, newcm/chtml/dynamic/, newcm/chtml/woff2/).
# With --speech, also the full tex-chtml.js with its speech (a11y/, sre/ with the Speech Rule Engine and its languages, ui/, the MathML
# input), which the tests of the speech need (speech.js, and the ways "mathjax-speech" of compare.js and single.js). These are not
# committed: a file:// page, as the app's, cannot start the worker of the speech (filepage.js).
# Usage: tests/math-display/place-mathjax.sh <the unpacked "package" folder of mathjax> <the same of the font> [--speech]
set -eu
MJ=$1
FONT=$2
OUT=$(dirname "$0")/../../app/assets/mathjax
mkdir -p "$OUT/input" "$OUT/output" "$OUT/newcm"
cp "$MJ/LICENSE" "$MJ/startup.js" "$MJ/core.js" "$OUT/"
cp "$MJ/input/tex.js" "$OUT/input/"
cp -R "$MJ/input/tex" "$OUT/input/"
cp "$MJ/output/chtml.js" "$OUT/output/"
cp "$FONT/chtml.js" "$OUT/newcm/"
cp -R "$FONT/chtml" "$OUT/newcm/"
if [ "${3:-}" = "--speech" ]; then
  cp "$MJ/tex-chtml.js" "$OUT/"
  cp -R "$MJ/a11y" "$MJ/sre" "$MJ/ui" "$OUT/"
  cp -R "$MJ/input/mml" "$OUT/input/"
  cp "$MJ/input/mml.js" "$MJ/input/tex-base.js" "$MJ/input/asciimath.js" "$OUT/input/"
  cp "$MJ/output/svg.js" "$OUT/output/"
fi
echo "placed in $OUT"
