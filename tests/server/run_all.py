#!/usr/bin/env python3
"""The full test run of the repository (2.0.1, written again on 12-12; the run of 2.0.0 and before, with tests kept outside the
repository, was lost with its work area). What it runs, each a "job" with its log:

  ui      every tests/ui/test-*.js against the test server (tests/server/dev_server.py); those that take a language run in ja and en
  phase   tests/phase1–4 (the engine, the bridge, the state files, 200,000 digits, the 3D rotation, the timers), tests/ar,
          tests/state-gen, handoff/integration/audit.cjs (on the trees given by --audit), tests/refcheck (the engine alone)
  engine  ((2.2.1, fix/full-test-ci-221) run by hand until then) tests/phase1/engine-defs.py, tests/engine/engine-fixes.cjs (2.2.1: the patches), tests/engine/integrals.py (the antiderivatives), giac-store.py (every function of Giac),
          giac-order.py (the same in the other order, and the two compared), and the 800 problems for development (tests/eval800)
  sanitize  the calculation engine built with the sanitizers of GCC, from its sources, and run (tests/sanitize/ci.sh): on a PC, about an
          hour; only with --only sanitize

A job's count is the sum of its "N passed, M failed" line (the form of the tests of the page), or of its PASS/FAIL lines, or what it says it compared
(tests/ci/checks.py). A job that checked nothing, or fewer than its row of tests/ci/min-checks.tsv, fails. Nothing is counted as passed that did not run.

Usage, from the root of the repository, with the test server running:
  python3 tests/server/run_all.py --url http://127.0.0.1:8787/ --out /tmp/run [--jobs 2] [--only ui|phase|engine|sanitize] [--qemu PATH]
      [--list FILE]   (ci/full-test: only write the jobs that would run, in order, as JSON [{"name", "kind"}]; nothing is run)
      [--names FILE]  (ci/full-test: run only the jobs named in FILE, one a line; a name that is not a job stops the run)
The exit status is 0 only when every job ran and all its items passed (ci/full-test; it was always 0).
      [--sim URL --simg URL]   (the two simulation servers of test-intervalanswer210: DEV_QEMU=$PWD/tests/server/lossy_engine.py,
                                without and with DEV_GIAC)
"""
import argparse
import concurrent.futures
import glob
import json
import os
import re
import subprocess
import sys
import time

LANG_TESTS = None  # found from the files: those that take a language (or a list of them) as process.argv[3]
# ((2.1.0, release/2.1.0, fix/run-all-args) only a test that reads its third argument as a language: test-intervalanswer210 reads the
# URLs of two simulation servers there (tests/server/lossy_engine.py), and was given "ja", opened as a page, and waited until the time
# limit (3,246 s); it is given --sim and --simg when they are set, else its URL alone (its simulation parts are then left out by it)
LANG_ARG = re.compile(r'\bARGS\.lang\(')  # (tests/lib/testrun.cjs: one language. A test with a list, ARGS.langs, runs once with its whole list: given ja and en it had never looked at the other eight)
PARTS = {'test-staleshape222': 4, 'test-everyscreen230': 3}  # (the tests that take --part k/n: each part a job of its own, about a quarter of an hour)
EXTRA = {'test-intervalanswer210': ('sim', 'simg'), 'test-names220': ('before',)}  # (names220: the page and the engine of release/2.1.1)
# ((2.2.1, the full test of d545fd6f) the tests that read their server from BASE (those of lib-invariants.js, review8graph …) get it: until
# then they went to their own default (8877) and stopped at once (I1, I2-display, I4, K8, review8graph). I3 wants the engine made slow
# (tests/server/slow_engine.py, as tests/ci/invariants.sh starts it): --slow, or it is left out
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ci'))
import checks  # noqa: E402 (tests/ci/checks.py: the count and the least number of each)


def count(text, code, name=''):
    """What a job did: (passed, failed, state). ((2.3.2, fix/more-5c-231) a job that ended with 0 and checked nothing was "1 passed"; now it fails, and one that checked fewer than its row "job <name>" of
    tests/ci/min-checks.tsv too; a row "-": judged by its exit status)"""
    n, f, skipped = checks.count(text)
    low = checks.rows().get('job ' + name, 1)
    if code != 0:
        return (n - f, f or 1, 'EXIT %d' % code) if n else (0, 1, 'STOPPED? exit %d' % code)
    if f:
        # (a fault known in a variant is a line FAIL with "[known: …]" in a test that ends with 0: tests/ui/lib-invariants.js)
        known = len(re.findall(r'^\s*FAIL\b.*\[known:', text, re.M))
        return n - f, f - min(f, known), 'OK'
    if low == '-':
        return n or 1, 0, 'EXIT 0'
    if not n:
        return 0, 1, 'NOTHING CHECKED'
    if n + skipped < low:
        return n, 1, 'ONLY %d OF %d' % (n + skipped, low)
    return n, 0, 'OK'


# (what a tool of node wrote last is not lost when it ends by process.exit)
WHOLE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'lib', 'whole-output.cjs')


def run(job, out):
    name, cmd, env, cwd, limit = job
    log = os.path.join(out, 'logs', re.sub(r'[^A-Za-z0-9._-]', '_', name) + '.log')
    t0 = time.time()
    try:
        r = subprocess.run(cmd, shell=True, cwd=cwd, env=dict(os.environ, NODE_OPTIONS=(os.environ.get('NODE_OPTIONS', '') + ' --require=' + json.dumps(WHOLE)).strip(), **env), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=limit)
        text, code = r.stdout.decode('utf-8', 'replace'), r.returncode
    except subprocess.TimeoutExpired as e:
        text, code = (e.stdout or b'').decode('utf-8', 'replace') + '\n[stopped by the time limit %d s]\n' % limit, 124
    with open(log, 'w', encoding='utf-8') as f:
        f.write('$ ' + cmd + '\n' + text)
    p, f, state = count(text, code, name)
    fails = [l[:200] for l in text.splitlines() if re.match(r'^\s*FAIL\b', l)][:20]
    if state != 'OK' and not fails and not (p and not f):  # (no FAIL line: how it ended, 'EN-against-old-settings STOPPED? exit 1' said nothing of what differed)
        fails = [l[:300] for l in text.splitlines() if l.strip()][-60:]
    return name, p, f, state, round(time.time() - t0), fails


def main():
    a = argparse.ArgumentParser()
    a.add_argument('--url', default='http://127.0.0.1:8787/')
    a.add_argument('--out', required=True)
    a.add_argument('--jobs', type=int, default=2)
    a.add_argument('--only', default='')
    a.add_argument('--qemu', default='/usr/bin/qemu-aarch64-static')
    a.add_argument('--chrome', default='')
    a.add_argument('--audit', default='', help='a folder with the exported trees a4a20f2, 442dc9a and fixed (handoff/integration/audit.cjs)')
    a.add_argument('--limit', type=int, default=5400)  # (the longest of a runner, 12-30: test-sweep221 with 2,377 s)
    a.add_argument('--user', default='', help='as root: an ordinary user for the tests that keep the sandbox of Chromium (tests/phase1/ui.cjs)')
    a.add_argument('--base', default='c68b3a9', help='the commit whose 3D rotation is compared (tests/phase2/rotation.cjs)')
    a.add_argument('--part', default='', help='k/n: only the k-th of n parts of the tests of the page (to run them in several sittings)')
    a.add_argument('--sim', default='', help='the test server with tests/server/lossy_engine.py as DEV_QEMU, no Giac (test-intervalanswer210)')
    a.add_argument('--simg', default='', help='the same with Giac (test-intervalanswer210)')
    a.add_argument('--giac', default='', help='the test server with Giac, for the tests that read GIAC_BASE (may be the same as --url)')
    a.add_argument('--before', default='', help='the test server with the page and the engine of release/2.1.1 (test-names220; its own default is port 8788)')
    a.add_argument('--slow', default='', help='the test server with tests/server/slow_engine.py as DEV_QEMU (test-i3-lastwins; without it left out)')
    a.add_argument('--list', default='', help='write the jobs as JSON to this file and run nothing (ci/full-test)')
    a.add_argument('--names', default='', help='a file with the names of the jobs to run, one a line (ci/full-test)')
    o = a.parse_args()
    root = os.getcwd()
    os.makedirs(os.path.join(o.out, 'logs'), exist_ok=True)
    jobs = []
    # (Codex's tests load playwright-core: where the playwright of the computer is, NODE_PATH)
    npath = {'NODE_PATH': os.pathsep.join(x for x in [os.environ.get('QCALC_NODE_PATH', '/opt/npm-tools/node_modules'), os.environ.get('NODE_PATH', '')] if x)}
    if o.chrome:
        npath['CHROME'] = o.chrome
    if o.only in ('', 'phase'):
        q = o.qemu
        jav = {'JAVA_TOOL_OPTIONS': '', '_JAVA_OPTIONS': ''}
        jobs += [
            ('P1-engine', 'python3 tests/phase1/engine.py ' + q, {}, root, 1800),
            ('P1-bridge', 'node tests/phase1/bridge.cjs 7418cb8', npath, root, 600),
            # (Codex's page test keeps Chromium's sandbox, which does not start as root: then as the user of --user)
            ('P1-ui', ("su %s -s /bin/bash -c 'cd %s && NODE_PATH=%s CHROME=%s node tests/phase1/ui.cjs %s'" % (o.user, root, npath['NODE_PATH'], o.chrome, q))
             if os.geteuid() == 0 and o.user else 'node tests/phase1/ui.cjs ' + q, npath, root, 1800),
            ('P1-state', 'sh tests/phase1/state.sh', jav, root, 900),
            ('P1-ar', 'd=$(mktemp -d) && javac -d "$d" app/src-ar/io/github/hiroshitsu/qcalc/ArGeom.java tests/ar/ArGeomTest.java && java -cp "$d" io.github.hiroshitsu.qcalc.ArGeomTest', jav, root, 600),
            ('P2-precision', 'python3 tests/phase2/precision.py ' + q, {}, root, 2400),
            # (the 3D rotation of the base of the branch against this tree: 361 angles, the same functions)
            ('P2-rotation', 'git show %s:app/assets/app.js > "$TMPDIR_ROT/base.js" && node tests/phase2/rotation.cjs "$TMPDIR_ROT/base.js" "$(test -f app/assets/math3d.js && echo app/assets/math3d.js || echo app/assets/app.js)"' % o.base, dict(npath, TMPDIR_ROT=o.out), root, 600),
            ('P2-timers', 'node --expose-gc tests/phase2/timers.cjs app/assets/engine-bridge.js', npath, root, 600),
            ('P3-bridge', 'node tests/phase3/bridge.cjs app/assets/engine-bridge.js', npath, root, 600),
            ('P3-storage', 'node tests/phase3/storage.cjs', {}, root, 600),
            ('P3-state', 'bash tests/phase3/state.sh', jav, root, 1200),
            ('P4-measure', 'bash tests/phase4/measure.sh', jav, root, 1800),
            ('P4-precision', 'bash tests/phase4/precision.sh ' + q, {}, root, 2400),
            ('SG-state-gen', 'bash tests/state-gen/state-gen.sh', jav, root, 900),
            ('RC-engine', 'python3 tests/refcheck/refcheck.py engine --out "%s/refcheck"' % o.out, {}, root, 2400),
        ]
        if o.audit:
            jobs.append(('AU-audit', 'node %s/handoff/integration/audit.cjs a4a20f2 442dc9a fixed' % root, {}, o.audit, 600))
    if o.only in ('', 'engine') or o.list:
        g = 'app/jniLibs/arm64-v8a/libgiacengine.so ' + o.qemu
        store = 'GIAC_STORE_OUT="%s/giac-%%s.json" python3 -I tests/phase1/giac-store.py %s' % (os.path.abspath(o.out), g)
        jobs += [
            ('EN-engine-defs', 'python3 -I tests/phase1/engine-defs.py', {}, root, 1800),
            ('EN-engine-fixes', 'node tests/engine/engine-fixes.cjs', {}, root, 600), # (2.2.1: the patches to libqalculate)
            ('EN-dose-unasked', 'node tests/engine/dose-unasked.cjs', {}, root, 600), # (2.3.1, D-197, D-228: no gray and no sievert where no dose is typed)
            ('EN-small-digits', 'python3 -I tests/engine/small-digits.py', {}, root, 600), # (2.3.1, D-228, RT-3)
            ('EN-integrals', 'python3 -I tests/engine/integrals.py --n 1500 --seed 1', {}, root, 3600), # (2.2.1, NG-115: differentiated, back to the expression)
            ('EN-complex-forms', 'python3 -I tests/engine/complex-forms.py --n 300 --seed 2', {}, root, 3600), # (2.2.2, NG-203: five forms, three angle units)
            ('EN-factorial-gcd', 'python3 -I tests/engine/factorial-gcd.py --n 300 --seed 2', {}, root, 3600), # (2.2.2, R16: x! of any number, gcd and lcm with a 0, limits)
            ('EN-limits', 'python3 -I tests/engine/limits.py --n 1000 --seed 2', {}, root, 3600), # (2.3.1, LM-1: limit() compared with the values far out)
            ('EN-cancel', 'python3 -I tests/engine/cancel.py --n 1000 --seed 2', {}, root, 3600), # (2.2.2, NG-402: terms of π² that cancel only as numbers)
            ('EN-powers', 'python3 -I tests/engine/powers.py --n 5000 --seed 2', {}, root, 3600), # (2.2.2, NG-506: powers and roots below 0)
            ('EN-against-old', 'sh tests/reading/old220.sh /tmp/qcalc-old220 && node --max-old-space-size=9000 tests/reading/against-old.cjs /tmp/qcalc-old220 --n 1000 --jobs 4 --report --show 400', {}, root, 3600), # (2.2.1, NG-326: every value that is another one than in 2.2.0 and has no proof yet is listed; no failure)
            ('EN-tree-settings', 'node tests/reading/tree-oracle.cjs --door settings --n 2000 --seed 1 && node tests/reading/tree-oracle.cjs --door settings --kind deg --n 1000 --seed 1', npath, root, 1800), # (2.3.0, NG-168: the answer as it is shown with the settings: −0x4 had lost its minus, and only the check of a push asked)
            ('EN-against-cells', 'sh tests/reading/old220.sh /tmp/qcalc-old220 && node tests/reading/against-old.cjs /tmp/qcalc-old220 --texts cells --jobs 4 --show 400', {}, root, 1800), # (2.3.0, NG-558 to 564: what stands in the cells of lists, rows and matrices)
            ('EN-against-defs', 'sh tests/reading/old220.sh /tmp/qcalc-old220 && node tests/reading/against-old.cjs /tmp/qcalc-old220 --texts defs --jobs 4', {}, root, 3600), # (2.2.1, NG-826: names given by the user and used after it, in 2.2.0 and today; the right value where it is known)
            ('EN-against-units', 'sh tests/reading/old220.sh /tmp/qcalc-old220u && node tests/reading/against-old.cjs /tmp/qcalc-old220u --texts units --jobs 4', {}, root, 3600), # (2.3.0, NG-567: every name of a unit with 2 or 3 right after it)
            ('EN-against-joined', 'sh tests/reading/old220.sh /tmp/qcalc-old220j && node tests/reading/against-old.cjs /tmp/qcalc-old220j --texts joined --jobs 4', {}, root, 3600), # (2.3.0, NG-574: names run together, in functions too)
            ('EN-against-old-settings', 'sh tests/reading/old220.sh /tmp/qcalc-old220s && node tests/reading/against-old.cjs /tmp/qcalc-old220s --texts table --jobs 4 --set comma,deg,gra,base2,base8,base16 && node tests/reading/against-old.cjs /tmp/qcalc-old220s --texts table --part 1/4 --jobs 4 --set decimal,exact,fraction,combined,sci,eng,digits,digits40,places,alwaysexact,approx', {}, root, 5400), # (2.2.1, NG-725: the same with other settings)
            ('EN-screen-old', 'sh tests/reading/old220.sh /tmp/qcalc-old220w && node tests/reading/screen-old.cjs /tmp/qcalc-old220w --part 1/5 --jobs 4 --minutes 9 --show 200', {}, root, 1200), # (2.2.1, the reviewer 12-24 04:37: the field, "=", ans, #n, M+ and a line edited on the screen itself, beside 2.2.0 and beside the functions in Node)
            ('EN-against-saved', 'sh tests/reading/old220.sh /tmp/qcalc-old220k && node tests/reading/against-old.cjs /tmp/qcalc-old220k --texts table --saved --jobs 4', {}, root, 3600), # (2.2.1, NG-725: the lines, functions and values that 2.2.0 kept)
            ('EN-own-since', 'd=$(mktemp -d) && git archive origin/release/2.3.0 app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C "$d" && node tests/reading/own-since.cjs "$d"', npath, root, 3600), # (2.3.2: no job had run it: a name the user made in the version before means the same)
            ('EN-against-last', 'C=fd2531b73d8c0a0b06b011f44226b76f2299a0be; git cat-file -e $C^{commit} 2>/dev/null || git fetch -q --no-tags --depth=1 https://github.com/HiroshiTsu/qcalc.git $C; d=$(mktemp -d) && git archive $C app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C "$d" && node tests/reading/against-last.cjs "$d" tests/reading/accepted.tsv tests/reading/manual-examples.tsv tests/reading/people.txt --jobs 4', npath, root, 3600), # (2.3.2: what is another answer than in the version that is out, 2.3.1, and why)
            ('EN-doors-old', 'sh tests/reading/old220.sh /tmp/qcalc-old220 && node tests/reading/doors-old.cjs /tmp/qcalc-old220', npath, root, 3600), # (2.2.1, NG-337: pasted, shared, typed by the keys, edited, spoken, in the page of both versions)
            ('EN-unit-prefixes', 'node tests/reading/unit-prefixes.cjs', {}, root, 3600), # (2.2.1, NG-403: every unit with every prefix, the engine and the page)
            ('EN-function-forms', 'node tests/reading/function-forms.cjs --every 1 && node tests/reading/function-forms.cjs --every 1 --deg', {}, root, 14400), # (2.2.1, NG-412 to NG-415: every function in every form)
            ('EN-accepted', 'node tests/reading/accepted.cjs', {}, root, 1800), # (2.2.1, D-155: 11,000 answers read by eye; any that changes)
            ('EN-manual', 'node tests/reading/manual-answers.cjs', {}, root, 900), # (2.2.1, docs/manual-221: the manual in ten languages, Learn, the examples, the dictionary of signs)
            ('EN-giac-store', store % 'forward', {}, root, 7200),
            # (the answers of the job before it, made here when it did not run)
            ('EN-giac-order', '{ [ -s "{0}/giac-forward.json" ] || {1}; } && {2} --reverse && python3 -I tests/phase1/giac-order.py app/jniLibs/arm64-v8a/libgiacengine.so "{0}/giac-forward.json" "{0}/giac-reverse.json" {3}'
             .replace('{0}', os.path.abspath(o.out)).replace('{1}', store % 'forward').replace('{2}', store % 'reverse').replace('{3}', o.qemu), {}, root, 10800),
            ('EN-eval800', 'bash tests/eval800/run.sh %s "%s/eval800"' % (o.url, os.path.abspath(o.out)), {}, root, 10800),
        ]
    if o.only == 'sanitize' or o.list:
        jobs.append(('SA-qalc-engine', 'bash tests/sanitize/ci.sh "%s/sanitize"' % os.path.abspath(o.out), {}, root, 14400))
    if o.only in ('', 'ui'):
        # ((2.2.1) the server with Giac, for the tests that leave a part out without it (i1-noeffects, giacrefused221, giactext221): --giac)
        giac = {'GIAC_BASE': o.giac} if o.giac else {}
        with open('tests/ci/not-run.tsv', encoding='utf-8') as t:  # (each with why)
            not_run = {l.split('\t')[0] for l in t if l.strip() and not l.startswith('#')}
        for f in sorted(glob.glob('tests/ui/test-*.js')):
            src = open(f, encoding='utf-8').read()
            name = os.path.basename(f)[:-3]
            if f in not_run:
                continue
            if name == 'test-i3-lastwins':
                if o.slow or o.list: jobs.append(('UI-' + name, 'node %s' % f, {'BASE': o.slow}, root, o.limit))
                continue
            if name in EXTRA:
                more = ' '.join(getattr(o, k) for k in EXTRA[name] if getattr(o, k))
                jobs.append(('UI-' + name, 'node %s %s %s' % (f, o.url, more), {}, root, o.limit))
                continue
            if name == 'test-upgrade221':  # (the data of each older version kept in tests/compat: until 2.3.2 only that of 2.2.0 was run here)
                for v in ('2.2.0', '2.2.1', '2.3.0'):
                    jobs.append(('UI-' + name + ('' if v == '2.2.0' else '-from-' + v), 'node %s' % f, {'FROM': v}, root, o.limit))
                continue
            if name == 'test-exprboxes230':  # (each of its four sizes of screen by itself: until 2.3.2 the address was taken for the name of a screen here, and none was opened)
                for k in '1234':
                    jobs.append(('UI-' + name + '-' + k, 'node %s %s --part %s' % (f, o.url, k), {'BASE': o.url}, root, o.limit))
                continue
            if name in PARTS:  # (2.6.0, L62: every screen, one after another: 3,933 s and 2,892 s of a runner in the full test of 2.5.1)
                for k in range(1, PARTS[name] + 1):
                    jobs.append(('UI-%s-%d' % (name, k), 'node %s %s --part %d/%d' % (f, o.url, k, PARTS[name]), {'BASE': o.url}, root, o.limit))
                continue
            if name == 'test-keyshide250':  # (2.5.0: every panel and sheet with a box, in four parts: a half took more than a quarter of an hour)
                for k in '1234':
                    jobs.append(('UI-' + name + '-' + k, 'node %s %s --part %s/4' % (f, o.url, k), {'BASE': o.url}, root, o.limit))
                continue
            langs = ['ja', 'en'] if LANG_ARG.search(src) else ['']
            for l in langs:
                jobs.append(('UI-' + name + ('-' + l if l else ''), 'node %s %s %s' % (f, o.url, l), dict({'BASE': o.url}, **giac), root, o.limit))
    # ((ci/full-test, D-050) the list of the jobs for the plan of GitHub Actions, and a run of some of them in one runner)
    if o.list:
        with open(o.list, 'w', encoding='utf-8') as f:
            # (test-uiaudit221 alone and without Giac, as the job "ui" of check.yml: Giac's answers are four screens more, with limits of their own)
            json.dump([{'name': j[0], 'kind': 'screens' if j[0] == 'UI-test-uiaudit221' else {'UI-': 'ui', 'EN-': 'engine', 'SA-': 'sanitize'}.get(j[0][:3], 'phase')} for j in jobs], f, ensure_ascii=False, indent=1)
        print('%d jobs listed in %s' % (len(jobs), o.list), flush=True)
        return 0
    if o.names:
        want = [l.strip() for l in open(o.names, encoding='utf-8') if l.strip()]
        known = {j[0] for j in jobs}
        unknown = [n for n in want if n not in known]
        if unknown:
            print('not jobs of this tree: ' + ', '.join(unknown), flush=True)
            return 2
        keep = set(want)
        jobs = [j for j in jobs if j[0] in keep]
    print('%d jobs' % len(jobs), flush=True)
    phase = [j for j in jobs if not j[0].startswith('UI-')]
    ui = [j for j in jobs if j[0].startswith('UI-')]
    if o.part:
        k, n = (int(x) for x in o.part.split('/'))
        ui = ui[k - 1::n]
    results = []
    with open(os.path.join(o.out, 'summary.tsv'), 'w', encoding='utf-8') as s:
        s.write('job\tpassed\tfailed\tstate\tseconds\n')
        # (the phase tests one at a time: they measure times and memory)
        for j in phase:
            r = run(j, o.out)
            results.append(r)
            s.write('%s\t%d\t%d\t%s\t%d\n' % r[:5]); s.flush()
            print('%-34s %5d %4d %-14s %5ds' % r[:5], flush=True)
        with concurrent.futures.ThreadPoolExecutor(o.jobs) as ex:
            for r in ex.map(lambda j: run(j, o.out), ui):
                results.append(r)
                s.write('%s\t%d\t%d\t%s\t%d\n' % r[:5]); s.flush()
                print('%-34s %5d %4d %-14s %5ds' % r[:5], flush=True)
    P = sum(r[1] for r in results)
    F = sum(r[2] for r in results)
    bad = [r for r in results if r[2] or not r[3].startswith(('OK', 'EXIT 0'))]
    with open(os.path.join(o.out, 'summary.md'), 'w', encoding='utf-8') as m:
        m.write('%d jobs: %d passed, %d failed\n\n' % (len(results), P, F))
        for r in bad:
            m.write('- %s: %d passed, %d failed, %s\n' % (r[0], r[1], r[2], r[3]))
            for l in r[5]:
                m.write('  - %s\n' % l)
    print('TOTAL %d jobs: %d passed, %d failed; %d jobs not all passed' % (len(results), P, F, len(bad)), flush=True)
    # ((2.2.1) the lines that failed in the log of the runner too: the results cannot be downloaded from everywhere)
    for r in bad:
        print('not all passed: %s: %d passed, %d failed, %s' % r[:4], flush=True)
        for l in r[5]:
            print('    ' + l, flush=True)
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
