#!/bin/bash
# The tools of the full test on a GitHub-hosted Ubuntu runner (ci/full-test, D-050). Nothing here goes into the app.
#
#   bash tests/ci/setup.sh            install (needs sudo: the runner has it)
#   GROUP=sanitize bash tests/ci/setup.sh   also what the build with the sanitizers needs (tests/sanitize/build.sh)
#   bash tests/ci/setup.sh --check    install nothing, only say what is there and what is missing (a local run)
#
# What: from Ubuntu's own archive (apt): Java 21 (the tests of the saved state compile Java), /usr/bin/time, the CJK fonts (the pages
# in Japanese, Korean and Chinese are measured), Inter with the rule of tests/ci/fontconfig/ (the page's system-ui and sans-serif are
# Inter, as where the expected widths were made: without it they were DejaVu Sans, wider, and 6 items of width failed in full-test #1),
# python3-venv, and qemu-user-static on a computer that is not arm64 (the engine and Giac are the app's arm64 programs). A venv with mpmath 1.4.1, its hash checked (tests/ci/requirements.txt; tests/refcheck). The
# Playwright of tests/ci/package-lock.json (npm ci, no install scripts) and its Chromium with the system libraries it needs. On
# Ubuntu 24.04, Chromium's own sandbox (kept by tests/phase1/ui.cjs) needs user namespaces, which AppArmor limits: allowed for this
# machine only (the runner is thrown away after the job). With $GITHUB_ENV, the paths are written there for the next steps.
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
CHECK=${1:-}
ARCH=$(uname -m)
VENV=${QCALC_CI_VENV:-$HOME/qcalc-ci-venv}
PKGS=(openjdk-21-jdk-headless time fonts-noto-cjk fonts-inter python3-venv)
FONT_RULE=56-qcalc-ci-inter.conf
case "$ARCH" in aarch64|arm64) ;; *) PKGS+=(qemu-user-static) ;; esac
if [ "${GROUP:-}" = sanitize ]; then PKGS+=(g++ make m4 patch xz-utils autoconf automake libtool pkg-config intltool gettext autopoint clang libclang-rt-dev); fi

if [ -d "$ROOT/tests/ci/node_modules" ]; then export NODE_PATH="$ROOT/tests/ci/node_modules${NODE_PATH:+:$NODE_PATH}"; fi
if [ -x "$VENV/bin/python3" ]; then export PATH="$VENV/bin:$PATH"; fi

if [ "$CHECK" = --check ]; then
  ok() { if eval "$2" >/dev/null 2>&1; then echo "ok       $1"; else echo "missing  $1"; fi; }
  J21=${QCALC_CI_JAVA_HOME:-/usr/lib/jvm/java-21-openjdk-$(dpkg --print-architecture 2>/dev/null)}
  ok "Java 21 ($J21; tests/ci/run-group.sh puts it first: the runner's own java is 17)" "'$J21/bin/javac' -version 2>&1 | grep -E '^javac (2[1-9]|[3-9][0-9])'"
  ok "/usr/bin/time" "test -x /usr/bin/time"
  ok "CJK fonts" "fc-list : family | grep -i cjk"
  ok "Inter for system-ui and sans-serif (tests/ci/fontconfig/$FONT_RULE)" "fc-match -f '%{family}' system-ui | grep -qx 'Inter' && fc-match -f '%{family}' sans-serif | grep -qx 'Inter'"
  ok "python3 with mpmath" "python3 -c 'import mpmath'"
  ok "node" "node --version"
  ok "typescript of the repository (npm ci)" "test -f '$ROOT/node_modules/typescript/package.json'"
  ok "playwright" "node -e \"require('playwright-core')\""
  ok "chromium of playwright" "node -e \"require('fs').accessSync(require('playwright-core').chromium.executablePath())\""
  case "$ARCH" in aarch64|arm64) echo "ok       the engine runs as it is (arm64)" ;; *) ok "qemu-aarch64-static" "command -v qemu-aarch64-static || command -v qemu-aarch64" ;; esac
  ok "git history (the tests compare with older commits: 7418cb8, c68b3a9, 15d102b, a4a20f2)" "git -C '$ROOT' cat-file -e 7418cb8 && git -C '$ROOT' cat-file -e c68b3a9 && git -C '$ROOT' cat-file -e 15d102b && git -C '$ROOT' cat-file -e a4a20f2"
  exit 0
fi

# (2.6.0, L62: in the full test of 2.3.1 this stood still, and the limit of its job is 350 minutes. All of it takes one minute: each step has five, and is tried once more)
LIMIT=${QCALC_CI_STEP_LIMIT:-300}
limited() { # limited [--root] COMMAND…: stopped when it takes too long, then once more
  local root=() n code=0
  [ "$1" = --root ] && { root=(sudo); shift; }
  for n in 1 2; do
    if "${root[@]}" timeout -k 15 "$LIMIT" "$@"; then return 0; else code=$?; fi
    echo "setup.sh: $([ $code = 124 ] || [ $code = 137 ] && echo "stopped after $LIMIT s" || echo "ended with $code") (time $n of 2): $*" >&2
    if [ ${#root[@]} -gt 0 ]; then sudo timeout -k 15 120 dpkg --configure -a || true; fi # (what was stopped half-way)
  done
  return $code
}
APT=(env DEBIAN_FRONTEND=noninteractive apt-get -qq -o Acquire::Retries=3 -o Acquire::http::Timeout=30 -o DPkg::Lock::Timeout=120)

echo "== apt: ${PKGS[*]}"
limited --root "${APT[@]}" update
limited --root "${APT[@]}" install -y --no-install-recommends "${PKGS[@]}"

echo "== mpmath in $VENV"
python3 -m venv "$VENV"
limited "$VENV/bin/python3" -m pip install -q --require-hashes --no-deps -r "$ROOT/tests/ci/requirements.txt"

echo "== Playwright (tests/ci/package-lock.json) and its Chromium"
(cd "$ROOT/tests/ci" && limited npm ci --ignore-scripts --no-audit --no-fund)
(cd "$ROOT/tests/ci" && limited npx --no-install playwright install --with-deps chromium)

echo "== the development tools of the root (package-lock.json: TypeScript, which tests/lib/i18n-catalog.cjs reads the texts with: test-lang122)"
(cd "$ROOT" && limited npm ci --ignore-scripts --no-audit --no-fund)

echo "== the fonts of the page: Inter for system-ui and sans-serif (/etc/fonts/conf.d/$FONT_RULE)"
sudo install -m 0644 "$ROOT/tests/ci/fontconfig/$FONT_RULE" "/etc/fonts/conf.d/$FONT_RULE"
sudo fc-cache -f >/dev/null
echo "system-ui: $(fc-match system-ui)  sans-serif: $(fc-match sans-serif)  monospace: $(fc-match monospace)"

if [ -f /proc/sys/kernel/apparmor_restrict_unprivileged_userns ]; then
  echo "== user namespaces for Chromium's sandbox (this machine only)"
  sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0
fi

if [ -n "${GITHUB_ENV:-}" ]; then
  echo "QCALC_CI_VENV=$VENV" >> "$GITHUB_ENV"
fi
bash "$0" --check
