#!/usr/bin/env python3
"""The plan of the full test on GitHub Actions (ci/full-test, D-050): which jobs of tests/server/run_all.py each runner runs.

The jobs are those run_all.py lists for this tree (--list): the phase tests in one group ("phase", one after another, as run_all.py
runs them: they measure times), the engines' long ones in "engine", "engine-old" and "engine-doors" (beside the version that is out) and the build with the sanitizers in "sanitize" (this one on an x64
runner: full-test.yml), the measures of the screens (test-uiaudit221) alone in "screens", the other tests of the page shared out among N groups ("ui-1" … "ui-N") by their seconds in the last full
test (tests/ci/timings.tsv; the longest first, each to the group with the least so far). The same tree and N always give the same plan,
so each runner works out its own part and the summary knows every job that should have run.

Usage, from the root of the repository:
  python3 tests/ci/plan.py --groups 8 --out plan.json            the whole plan (JSON)
  python3 tests/ci/plan.py --groups 8 --matrix                     the line matrix=… for $GITHUB_OUTPUT
  python3 tests/ci/plan.py --groups 8 --group ui-3 --names-out n   the names of the jobs of one group, one a line
  python3 tests/ci/plan.py --learn LOG …                           write timings.tsv anew from the logs of a whole run (gh api repos/…/actions/jobs/ID/logs)
"""
import argparse
import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_SECONDS = 120


def timings():
    t = {}
    with open(os.path.join(HERE, 'timings.tsv'), encoding='utf-8') as f:
        for line in f:
            if line.startswith('#') or line.startswith('job\t') or not line.strip():
                continue
            name, sec = line.rstrip('\n').split('\t')
            t[name] = int(sec)
    return t


def learn(logs):
    """(2.6.0, L62: 203 of 529 jobs had no seconds and counted 120, test-staleshape222 with its 3,933 among them: one runner took 72 minutes, others 27)"""
    p = os.path.join(HERE, 'timings.tsv')
    got = {}
    for f in logs:
        with open(f, encoding='utf-8', errors='replace') as h:
            for m in re.finditer(r'(?:^|Z )((?:UI|EN|SA|RC|SG|AU|P\d)-[\w.-]+) +\d+ +\d+ \S.* (\d+)s\s*$', h.read(), re.M):
                got[m.group(1)] = int(m.group(2))
    was, now = timings(), {j['name'] for j in jobs()}
    rows = {n: got.get(n, was.get(n)) for n in now}
    with open(p, encoding='utf-8') as h:
        head = [x for x in h if x.startswith('#') or x.startswith('job\t')]
    with open(p, 'w', encoding='utf-8') as h:
        h.writelines(head + ['%s\t%d\n' % (n, s) for n, s in sorted(rows.items()) if s is not None])
    print('%d jobs: %d from the logs, %d as they were, %d not known (%d s each): %s' % (len(now), sum(n in got for n in now), sum(n not in got and s is not None for n, s in rows.items()), sum(s is None for s in rows.values()), DEFAULT_SECONDS, ' '.join(sorted(n for n, s in rows.items() if s is None))))


def jobs():
    with tempfile.TemporaryDirectory() as d:
        out = os.path.join(d, 'jobs.json')
        # (--qemu and the URLs do not change the names; nothing is run)
        r = subprocess.run([sys.executable, 'tests/server/run_all.py', '--list', out, '--out', d], stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        if r.returncode != 0:
            sys.stdout.write(r.stdout.decode('utf-8', 'replace'))
            raise SystemExit('run_all.py --list failed')
        # (each kind by itself too, as its runner asks: a name made for one kind and used in another stopped the engines after an hour's wait, 12-24)
        for k in ('phase', 'engine', 'sanitize', 'screens', 'ui'):
            r = subprocess.run([sys.executable, 'tests/server/run_all.py', '--only', k, '--list', os.path.join(d, k + '.json'), '--out', d], stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
            if r.returncode != 0:
                sys.stdout.write(r.stdout.decode('utf-8', 'replace'))
                raise SystemExit('run_all.py --only ' + k + ' failed')
        with open(out, encoding='utf-8') as f:
            return json.load(f)


def plan(n):
    t = timings()
    js = jobs()
    groups = {k: [j['name'] for j in js if j['kind'] == k] for k in ('phase', 'engine', 'sanitize', 'screens')}
    # (2.3.0: the engine's jobs took 97 minutes of one runner, the last to end: three runners share them, about 35 each)
    old = [x for x in groups['engine'] if x.startswith('EN-against') or x == 'EN-tree-settings']
    doors = [x for x in groups['engine'] if x in ('EN-doors-old', 'EN-screen-old')]
    groups['engine'] = [x for x in groups['engine'] if x not in old and x not in doors]
    groups['engine-old'], groups['engine-doors'] = old, doors
    ui = [j['name'] for j in js if j['kind'] == 'ui']
    load = {'ui-%d' % (k + 1): 0 for k in range(n)}
    for g in load:
        groups[g] = []
    for name in sorted(ui, key=lambda x: (-t.get(x, DEFAULT_SECONDS), x)):
        g = min(load, key=lambda k: (load[k], int(k[3:])))
        groups[g].append(name)
        load[g] += t.get(name, DEFAULT_SECONDS)
    order = {j['name']: i for i, j in enumerate(js)}
    for g in groups:
        groups[g].sort(key=lambda x: order[x])
    rev = {name: g for g, names in groups.items() for name in names}
    commit = subprocess.run(['git', 'rev-parse', 'HEAD'], stdout=subprocess.PIPE).stdout.decode().strip()
    return {'commit': commit, 'groups': groups,
            'estimate': {g: (sum(t.get(x, DEFAULT_SECONDS) for x in names)) for g, names in groups.items()},
            'jobs': [{'name': j['name'], 'kind': j['kind'], 'group': rev[j['name']], 'estimate': t.get(j['name'], DEFAULT_SECONDS)} for j in js]}


def main():
    a = argparse.ArgumentParser()
    a.add_argument('--groups', type=int, default=8, help='how many runners share the tests of the page')
    a.add_argument('--out', default='')
    a.add_argument('--matrix', action='store_true')
    a.add_argument('--group', default='')
    a.add_argument('--names-out', default='')
    a.add_argument('--just', default='', help='these groups alone (engine,ui-1): after a mend of the tests, the app being the same')
    a.add_argument('--learn', nargs='+', default=[], metavar='LOG', help='the seconds of each job, from the logs of a whole run')
    o = a.parse_args()
    if o.learn:
        learn(o.learn)
        return 0
    if not 1 <= o.groups <= 40:
        raise SystemExit('--groups: 1 to 40')
    p = plan(o.groups)
    if o.just:
        want = [x.strip() for x in o.just.split(',') if x.strip()]
        if any(x not in p['groups'] for x in want):
            raise SystemExit('no such group: ' + ', '.join(x for x in want if x not in p['groups']))
        p['groups'] = {g: names for g, names in p['groups'].items() if g in want}
        p['estimate'] = {g: s for g, s in p['estimate'].items() if g in want}
        p['jobs'] = [j for j in p['jobs'] if j['group'] in want]
    if o.out:
        with open(o.out, 'w', encoding='utf-8') as f:
            json.dump(p, f, ensure_ascii=False, indent=1)
    if o.matrix:
        print('matrix=' + json.dumps({'group': list(p['groups'])}, separators=(',', ':')))
    if o.group:
        if o.group not in p['groups']:
            raise SystemExit('no group ' + o.group)
        names = p['groups'][o.group]
        if o.names_out:
            with open(o.names_out, 'w', encoding='utf-8') as f:
                f.write(''.join(x + '\n' for x in names))
        else:
            print('\n'.join(names))
    if not (o.out or o.matrix or o.group):
        for g, names in p['groups'].items():
            print('%-6s %3d jobs, about %5d s' % (g, len(names), p['estimate'][g]))
    return 0


if __name__ == '__main__':
    sys.exit(main())
