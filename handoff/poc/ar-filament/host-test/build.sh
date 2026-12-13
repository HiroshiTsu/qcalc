#!/bin/bash
# Builds mattest against the host build of Filament 1.81.2 (NOOP backend)
set -e
F=/home/claude/dl/filament-src/filament
B=/home/claude/dl/filament-build
cd "$(dirname "$0")"
LIBS=$(find $B -name '*.a' ! -path '*SPIRV*' ! -path '*glslang*' ! -path '*spirv*' | sort)
clang++ -std=c++20 -O1 -I$F/filament/include -I$F/filament/backend/include -I$F/libs/utils/include -I$F/libs/math/include \
  -I$F/libs/filabridge/include -I$F/third_party/robin-map/tnt/../include mattest.cpp -o mattest \
  -Wl,--start-group $LIBS -Wl,--end-group -lpthread -ldl
