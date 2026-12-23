#!/usr/bin/env bash
# The libraries of the app beside the newest stable versions (D-152): run it in the root of the branch of the release when its contents are decided, and again
# before the first batch. It only reads. Not asked here (their sites): GMP, MPFR, libxml2; Giac has no versions, only commits.   bash handoff/plan/libs-newest.sh [ROOT]
cd "${1:-.}" || exit 1
newest() { local p=${1//./\/} s=; for b in https://dl.google.com/dl/android/maven2 https://repo1.maven.org/maven2 https://repo.maven.apache.org/maven2 https://repo1.maven.org/maven2; do
  s=$(curl -fsS -m 20 "$b/$p/$2/maven-metadata.xml" 2>/dev/null | grep -oE '<version>[0-9.]+</version>' | sed 's/<[^>]*>//g' | sort -V | tail -1); [ -n "$s" ] && break; done; echo "${s:-?}"; }
line() { [ -z "${3#\?}" ] && printf 'LOOK    %-60s %s (no answer: ask by hand)\n' "$1" "$2" || { [ "$2" = "$3" ] && printf 'newest  %-60s %s\n' "$1" "$2" || printf 'UPDATE  %-60s %s -> %s\n' "$1" "$2" "$3"; }; }
grep -oE "'[a-z][a-zA-Z.]+:[a-z-]+:[0-9.]+'" app/build.gradle | tr -d "'" | sort -u | while IFS=: read -r g a v; do line "$g:$a" "$v" "$(newest "$g" "$a")"; done
v=$(grep -oE "com.android.application' version '[0-9.]+" build.gradle | grep -oE '[0-9.]+$'); line 'Android Gradle Plugin' "$v" "$(newest com.android.application com.android.application.gradle.plugin)"
v=$(grep -oE 'gradle-[0-9.]+-' gradle/wrapper/gradle-wrapper.properties | grep -oE '[0-9][0-9.]+'); line Gradle "$v" "$(curl -fsS -m 20 https://services.gradle.org/versions/current | grep -oE '"version" *: *"[0-9.]+"' | grep -oE '[0-9][0-9.]+')"
lic() { grep -A1 "\"name\": \"$1\"" app/assets/licenses.js | grep -oE '"version": "[0-9.]+' | grep -oE '[0-9.]+$'; }
for x in KaTeX:katex MathLive:mathlive MathJax:mathjax occt-import-js:occt-import-js; do line "${x#*:}" "$(lic "${x%%:*}")" "$(npm view "${x#*:}" version 2>/dev/null)"; done
for p in typescript @types/node; do line "$p (tool)" "$(node -p "require('./package.json').devDependencies['$p']")" "$(npm view "$p" version 2>/dev/null)"; done
line 'playwright (tool)' "$(node -p "(p => ({ ...p.dependencies, ...p.devDependencies }).playwright)(require('./tests/ci/package.json'))")" "$(npm view playwright version 2>/dev/null)"
tag() { git ls-remote --tags "https://github.com/$1" 2>/dev/null | sed 's#.*refs/tags/v\{0,1\}##' | grep -E '^[0-9.]+$' | sort -V | tail -1; }
line libqalculate "$(lic libqalculate)" "$(tag Qalculate/libqalculate)"
line FLINT "$(grep -oE 'flint-[0-9.]+\.tar' fetch-sources.sh | head -1 | grep -oE '[0-9]+\.[0-9]+\.[0-9]+')" "$(tag flintlib/flint)"
line zig "$(grep -oE 'ziglang==[0-9.]+' build-engine.sh | head -1 | grep -oE '[0-9.]+$')" "$(pip index versions ziglang 2>/dev/null | head -1 | grep -oE '[0-9][0-9.]+')"
line 'Giac (commit)' "$(grep -oE 'GIAC_COMMIT=[0-9a-f]{8}' build-giac.sh | cut -d= -f2)" "$(git ls-remote https://github.com/geogebra/giac HEAD | cut -c1-8)"
for x in GMP:gmp_ MPFR:mpfr4_ libxml2:libxml2_; do printf 'LOOK    %-60s %s (ask its site)\n' "${x%%:*}" "$(grep -oE "get ${x#*:}[0-9.]+" fetch-sources.sh | grep -oE '[0-9][0-9.]*[0-9]' | tail -1)"; done
