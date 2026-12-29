#!/bin/bash
# QCalc 2.3.1 の、声の付いた紹介動画 11 本を、フォルダ ~/QCalc/videos-2.3.1-voice に集めます（約 180 MB）。
# もう一度実行しても大丈夫です（届いた物は、そのままにします）。
set -uo pipefail
D="$HOME/QCalc/videos-2.3.1-voice"
B=https://raw.githubusercontent.com/HiroshiTsu/qcalc/6722d05c117bcfcbb18f09712693ebcbfd6f1dff/store/video-2.3
mkdir -p "$D" && cd "$D" || { echo "✗ フォルダ $D を作れません"; exit 1; }
N=0; T=0
while read -r SUM NAME LANG_; do
  T=$((T + 1))
  if [ ! -f "$NAME" ] || ! echo "$SUM  $NAME" | sha256sum -c --status; then
    curl -fsSL --retry 3 -o "$NAME.part" "$B/$LANG_/video-voice.mp4" && mv "$NAME.part" "$NAME"
  fi
  if echo "$SUM  $NAME" | sha256sum -c --status 2> /dev/null; then N=$((N + 1)); echo "✓ $NAME"; else echo "✗ $NAME（届いていないか、中身が違います）"; fi
done << 'LIST'
104cb792657c4f7f41736bc73761a4f2fd4a1226fc4664c4c52277f4f761864f QCalc-2.3.1-voice-01-ja.mp4 ja
7d7456175eefd2e695943fe6ad0cc543147036422074d3c03860bfd2c1d732ee QCalc-2.3.1-voice-02-en-US.mp4 en-US
75310a25f813f3be884fae63d2a6a9a65a170621ff7f409774e6b736f629380f QCalc-2.3.1-voice-03-es-419.mp4 es-419
6c17290bf634cb13d37f5319acb8f4a93ae22b542a2d09ea4c99b18483e76b98 QCalc-2.3.1-voice-04-es-ES.mp4 es-ES
1694635c734ed7d78480dedbdf8968dfa0df7767197179784200c0c4aa8a9638 QCalc-2.3.1-voice-05-pt-BR.mp4 pt-BR
eaae22a964390a97c5ebceea12c398b6eee2562f4fe806c504ea853f2ca7fdf7 QCalc-2.3.1-voice-06-de.mp4 de
a1c3af4a7ab3e906d9c1cc53d1e9a401cdba51577d3af97b77e4eed2e056bb8e QCalc-2.3.1-voice-07-fr.mp4 fr
e7105f8a31694df83f00dbb38d52924d7f9ead4b47024d7633534b842bd13fa4 QCalc-2.3.1-voice-08-it.mp4 it
0d27739e2a4f0996df8a7ee6ea7e347de734ffa983da54f65b2b31a7b0406d2e QCalc-2.3.1-voice-09-id.mp4 id
fd5089c517f51ebc83c9e99a88d88d234e4058d22360aeae7a2c3bd56a793005 QCalc-2.3.1-voice-10-ko.mp4 ko
91a5c7dcb578c84f59520b9372464f39e7facba525c685166833bfd6d4510381 QCalc-2.3.1-voice-11-zh-TW.mp4 zh-TW
LIST
if [ "$N" = "$T" ]; then
  echo "✓ $T 本そろいました：$D"
  command -v xdg-open > /dev/null && xdg-open "$D" > /dev/null 2>&1 &
else
  echo "✗ $T 本のうち $N 本です。もう一度実行してください。"; exit 1
fi
