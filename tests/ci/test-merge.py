#!/usr/bin/env python3
"""The test of tests/ci/merge.py (ci/full-test, 12-15): made-up results of every kind, and what the table and the exit status must be.

    python3 tests/ci/test-merge.py

Each case is a plan and the folders of results that tests/ci/run-group.sh leaves (group.txt, exit.txt, summary.tsv, logs/). Exit
status 0 only when every case gives the results and the exit status expected.
"""
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
MERGE = os.path.join(HERE, 'merge.py')


def group(root, name, rows, exit_code='0', logs=None):
    d = os.path.join(root, 'results', name)
    os.makedirs(os.path.join(d, 'logs'))
    open(os.path.join(d, 'group.txt'), 'w').write(name + '\n')
    open(os.path.join(d, 'exit.txt'), 'w').write(exit_code + '\n')
    with open(os.path.join(d, 'summary.tsv'), 'w') as f:
        f.write('job\tpassed\tfailed\tstate\tseconds\n')
        for r in rows:
            f.write('\t'.join(str(x) for x in r) + '\n')
    for job, text in (logs or {}).items():
        open(os.path.join(d, 'logs', job + '.log'), 'w').write(text)


def run(case, plan_jobs, groups, want_results, want_code):
    root = tempfile.mkdtemp(prefix='merge-' + case + '-')
    plan = {'commit': 'test', 'groups': sorted({g for _, g in plan_jobs}), 'jobs': [{'name': n, 'group': g} for n, g in plan_jobs]}
    json.dump(plan, open(os.path.join(root, 'plan.json'), 'w'))
    os.makedirs(os.path.join(root, 'results'))
    for g in groups:
        group(root, *g)
    p = subprocess.run([sys.executable, MERGE, '--plan', os.path.join(root, 'plan.json'), '--results', os.path.join(root, 'results'),
                        '--out', os.path.join(root, 'out')], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    got = {}
    path = os.path.join(root, 'out', 'summary.tsv')
    if os.path.exists(path):
        for line in open(path, encoding='utf-8').read().splitlines()[1:]:
            c = line.split('\t')
            got[c[2]] = c[3]
    ok = got == want_results and p.returncode == want_code
    print('%s %-34s exit %s (want %s) %s' % ('PASS' if ok else 'FAIL', case, p.returncode, want_code, '' if ok else json.dumps(got, ensure_ascii=False) + ' want ' + json.dumps(want_results, ensure_ascii=False)))
    if not ok:
        print('    ' + p.stdout.replace('\n', '\n    ')[:2000])
    return ok


SKIP_LOG = "SKIP NW01–NW09: the card of 1.22 is replaced by the card of 2.0 (test-news200.js)\n0 passed, 0 failed\n"
cases = [
    ('all passed', [('A', 'g1'), ('B', 'g1')], [('g1', [('A', 3, 0, 'OK', 1), ('B', 1, 0, 'EXIT 0', 1)])],
     {'A': '合格', 'B': '合格'}, 0),
    ('an item failed', [('A', 'g1'), ('B', 'g1')], [('g1', [('A', 3, 1, 'OK', 1), ('B', 1, 0, 'OK', 1)], '1')],
     {'A': '不合格', 'B': '合格'}, 1),
    ('stopped', [('A', 'g1')], [('g1', [('A', 0, 1, 'STOPPED? exit 1', 1)], '1')], {'A': '不合格'}, 1),
    # a test that says it is retired (SKIP …, no items): 対象外, not 合格 and not a failure (test-news122.js, test-news200.js)
    ('retired (SKIP, no items)', [('A', 'g1'), ('N', 'g1')], [('g1', [('A', 2, 0, 'OK', 1), ('N', 0, 0, 'OK', 0)], '0', {'N': SKIP_LOG})],
     {'A': '合格', 'N': '対象外'}, 0),
    # no items and no SKIP: nothing was checked, so it did not pass
    ('no items, no SKIP', [('A', 'g1')], [('g1', [('A', 0, 0, 'OK', 0)], '0', {'A': '0 passed, 0 failed\n'})], {'A': '不合格'}, 1),
    ('no items, no log', [('A', 'g1')], [('g1', [('A', 0, 0, 'OK', 0)], '0')], {'A': '不合格'}, 1),
    # a SKIP line but an item failed or passed: the items decide
    ('SKIP and a failed item', [('A', 'g1')], [('g1', [('A', 0, 1, 'OK', 0)], '1', {'A': SKIP_LOG})], {'A': '不合格'}, 1),
    ('SKIP of some items, others passed', [('A', 'g1')], [('g1', [('A', 2, 0, 'OK', 0)], '0', {'A': 'SKIP AB03 (no camera)\n2 passed, 0 failed\n'})],
     {'A': '合格'}, 0),
    # SKIP but stopped: not 対象外
    ('SKIP but stopped', [('A', 'g1')], [('g1', [('A', 0, 0, 'STOPPED? exit 1', 0)], '1', {'A': SKIP_LOG})], {'A': '不合格'}, 1),
    ('a group without results', [('A', 'g1'), ('B', 'g2')], [('g1', [('A', 1, 0, 'OK', 1)])], {'A': '合格', 'B': '未実施'}, 1),
]
results = [run(*c) for c in cases]
print(json.dumps({'cases': len(cases), 'passed': sum(results), 'ok': all(results)}))
sys.exit(0 if all(results) and len(results) == len(cases) else 1)
