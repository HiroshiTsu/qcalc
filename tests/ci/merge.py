#!/usr/bin/env python3
"""One table of the whole full test on GitHub Actions (ci/full-test, D-050), and its exit status.

  python3 tests/ci/merge.py --plan plan.json --results DIR --out OUT

plan.json is tests/ci/plan.py's plan (every job that should run, and its group). DIR holds one folder for each group that ran
(tests/ci/run-group.sh's OUT: group.txt, summary.tsv, exit.txt, env.txt, logs/). Each job of the plan is:
  合格    it ran and all its items passed (run_all.py's state OK or EXIT 0, no item failed)
  不合格  it ran and something failed, or it stopped
  未実施  it did not run: its group left no results (the runner did not start, was cancelled or stopped by the time limit), or the
          group's results do not have it
A job in the results that is not in the plan, or twice, is an error of the run. OUT gets summary.md (for the run's summary page),
summary.tsv and problems.md. The exit status is 0 only when every job of the plan ran and passed and nothing else is wrong.
"""
import argparse
import csv
import json
import os
import sys


def read_group(d):
    g = {'dir': d}
    for k in ('group', 'exit', 'env', 'names'):
        p = os.path.join(d, k + '.txt')
        g[k] = open(p, encoding='utf-8').read().strip() if os.path.exists(p) else None
    rows = []
    p = os.path.join(d, 'summary.tsv')
    if os.path.exists(p):
        with open(p, encoding='utf-8') as f:
            for r in csv.DictReader(f, delimiter='\t'):
                rows.append(r)
    g['rows'] = rows
    return g


def main():
    a = argparse.ArgumentParser()
    a.add_argument('--plan', required=True)
    a.add_argument('--results', required=True)
    a.add_argument('--out', required=True)
    a.add_argument('--title', default='QCalc full test (GitHub Actions)')
    o = a.parse_args()
    plan = json.load(open(o.plan, encoding='utf-8'))
    os.makedirs(o.out, exist_ok=True)
    groups = {}
    errors = []
    for root, dirs, files in os.walk(o.results):
        if 'group.txt' in files:
            g = read_group(root)
            if g['group'] in groups:
                errors.append('the group %s has two folders of results (%s, %s)' % (g['group'], groups[g['group']]['dir'], root))
            groups[g['group']] = g
    seen = {}
    for name, g in groups.items():
        for r in g['rows']:
            if r['job'] in seen:
                errors.append('the job %s is in the results twice (%s, %s)' % (r['job'], seen[r['job']][0], name))
            seen[r['job']] = (name, r)
    planned = {j['name'] for j in plan['jobs']}
    where = {j['name']: j['group'] for j in plan['jobs']}
    for job, (name, r) in seen.items():
        if job not in planned:
            errors.append('the job %s (group %s) is not in the plan' % (job, name))
        elif where[job] != name:
            errors.append('the job %s ran in the group %s, the plan gives it to %s (not counted)' % (job, name, where[job]))
    for name in plan['groups']:
        if name not in groups:
            errors.append('the group %s left no results: its jobs are 未実施' % name)
        elif groups[name]['exit'] == '125':
            errors.append('the group %s did not end (it was stopped or failed before run_all.py ended)' % name)
    table = []
    for i, j in enumerate(plan['jobs'], 1):
        g = j['group']
        if j['name'] in seen and seen[j['name']][0] == g:
            r = seen[j['name']][1]
            p, f, state, sec = int(r['passed']), int(r['failed']), r['state'], r['seconds']
            ok = f == 0 and p > 0 and (state.startswith('OK') or state.startswith('EXIT 0'))
            table.append((i, g, j['name'], '合格' if ok else '不合格', p, f, state, sec))
        else:
            why = 'グループの結果なし' if g not in groups else 'グループの結果にない'
            table.append((i, g, j['name'], '未実施', '', '', why, ''))
    count = {k: sum(1 for t in table if t[3] == k) for k in ('合格', '不合格', '未実施')}
    items_p = sum(t[4] for t in table if t[4] != '')
    items_f = sum(t[5] for t in table if t[5] != '')
    code = 0 if count['不合格'] == 0 and count['未実施'] == 0 and not errors else 1
    with open(os.path.join(o.out, 'summary.tsv'), 'w', encoding='utf-8') as f:
        f.write('n\tgroup\tjob\tresult\tpassed\tfailed\tstate\tseconds\n')
        for t in table:
            f.write('\t'.join(str(x) for x in t) + '\n')
    md = ['# ' + o.title, '',
          '- commit: `%s`' % plan.get('commit', '?'),
          '- **%s**：job %d（合格 %d、不合格 %d、未実施 %d）、項目 %d 合格・%d 不合格。終了コード %d' % (
              '全部合格' if code == 0 else '全部は合格していない', len(table), count['合格'], count['不合格'], count['未実施'], items_p, items_f, code),
          '- グループ：' + '、'.join('%s（%s）' % (n, ('終了コード ' + groups[n]['exit']) if n in groups else '結果なし') for n in plan['groups'])]
    env = next((g['env'] for g in groups.values() if g['env']), None)
    if env:
        md += ['', '<details><summary>試験の環境（最初のグループ）</summary>', '', '```', env, '```', '', '</details>']
    if errors:
        md += ['', '## 実行の問題', ''] + ['- ' + e for e in errors]
    bad = [t for t in table if t[3] != '合格']
    if bad:
        md += ['', '## 合格していない job（%d）' % len(bad), '', '| # | グループ | job | 結果 | 合格 | 不合格 | 状態 |', '|---|---|---|---|---|---|---|']
        md += ['| %s | %s | %s | %s | %s | %s | %s |' % t[:7] for t in bad]
    md += ['', '## 全部の job（%d）' % len(table), '', '| # | グループ | job | 結果 | 合格 | 不合格 | 状態 | 秒 |', '|---|---|---|---|---|---|---|---|']
    md += ['| %s | %s | %s | %s | %s | %s | %s | %s |' % t for t in table]
    text = '\n'.join(md) + '\n'
    with open(os.path.join(o.out, 'summary.md'), 'w', encoding='utf-8') as f:
        f.write(text)
    with open(os.path.join(o.out, 'problems.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(['- ' + e for e in errors] + ['- %s %s: %s %s' % (t[2], t[1], t[3], t[6]) for t in bad]) + '\n')
    print(md[3])
    return code


if __name__ == '__main__':
    sys.exit(main())
