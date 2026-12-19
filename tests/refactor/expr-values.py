#!/usr/bin/env python3
"""Does the expression of a tool's row give the value the row shows? (2.2.0, D-060【３】: the evidence for the expressions written from
exact decimals in place of exprNum / exprIn.)

A row of a tool has a value (worked out by the page) and an expression (expr: what "Put the expression in the field" gives the engine,
and what the history keeps from it). Before 2.2.0 the numbers of an expression were written by exprNum, 12 significant digits of a
JavaScript number: 1,234,567,890,123 shares became 1234567890120 in the expression, so that the expression gave another answer than the
row. This takes the rows of tests/refactor/money-tools.cjs (--out), sends each expression to the engine and compares its answer with the
number shown, in that case's number format: they agree when they are within one unit of the last digit shown (a value rounded to the
digits shown, or rounded down as the tax is). Within 10⁻¹³ of the engine's answer but not one unit: "pageDigits", the value shown is
the one off (the page works it out with JavaScript numbers, about 15 significant digits), counted apart and not a failure.

Usage: python3 -I tests/refactor/expr-values.py <rows.json from money-tools.cjs --out> <out.json> <engine command …>
  → prints the counts and the first disagreements; exit 0 only when every expression was answered and agrees.
"""
import json
import os
import re
import subprocess
import sys
import tempfile
from decimal import Decimal, getcontext

getcontext().prec = 80
FORMATS = {'dot': ('.', ','), 'comma': (',', '.'), 'space': (',', ' ')}


def shown_number(text, fmt):
    """The number of a shown value ("+20,000円", "1.234,5 ×", "−12 %") in the number format, or None."""
    dec, grp = FORMATS[fmt]
    t = text.replace('\u202f', ' ').replace('\u00a0', ' ')
    if '≈' in t:  # "= (370/3) × π cm³ ≈ 387.463 cm³": the decimal
        t = t.split('≈')[-1]
    if ' : ' in t:  # a ratio "1 : 2.50": its second number
        t = t.split(' : ')[-1]
    x = re.search(r'× 10\^([−-]?\d+)|(?<=\d)E([+−-]?\d+)', t)  # "1.22 × 10^−8 %", the engine's "1.47786516695504E40"
    p10 = int((x.group(1) or x.group(2)).replace('−', '-')) if x else 0
    if x:
        t = t[:x.start()]
    m = re.search(r'[+−-]?\d[\d ' + re.escape(grp) + r']*(?:' + re.escape(dec) + r'\d+)?', t)
    if not m or '—' in t:
        return None, 0
    s = m.group(0).replace('−', '-').replace('+', '')
    s = s.replace(grp, '').replace(' ', '')
    # (a whole number shown with zeros at its end, 24,691,400,000,000,000: rounded to its significant digits, the unit of the last one)
    k = (len(s.split(dec)[1]) if dec in s else -(len(s) - len(s.rstrip('0'))) if s.strip('-0') else 0) - p10
    s = s.replace(dec, '.')
    try:
        return Decimal(s).scaleb(p10), k
    except Exception:
        return None, 0


def engine_number(text):
    t = (text or '').replace('−', '-').replace(' ', '')
    if '≈' in t:  # "(100/11)% ≈ 9.0909…%": the decimal
        t = t.split('≈')[-1]
    m = re.match(r'^(-?\d+(?:\.\d+)?(?:E[+-]?\d+)?)', t)
    return Decimal(m.group(1)) if m else None


def main():
    rows_file, out_file, cmd = sys.argv[1], sys.argv[2], sys.argv[3:]
    data = json.load(open(rows_file, encoding='utf-8'))
    todo = {}
    for key, case in data.items():
        fmt = key.split('/')[0].split('-')[-1]
        if fmt not in FORMATS or not isinstance(case, dict):
            continue
        for r in case.get('rows') or []:
            e, v = r.get('expr') or '', r.get('value') or ''
            n, k = shown_number(v, fmt)
            if e and n is not None:
                todo.setdefault(e, []).append((key, r.get('name'), v, str(n), k))
            elif e and re.search(r'\b[A-Z]{3}\b', e):
                pass
    home = tempfile.mkdtemp(prefix='expr-values-')
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, bufsize=1,
                         env=dict(os.environ, HOME=home))

    def ask(i, e):
        nonlocal p
        if p.poll() is not None:
            p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, bufsize=1,
                                 env=dict(os.environ, HOME=home))
        p.stdin.write(json.dumps({'id': i, 'cmd': 'calc', 'expr': e, 'opts': {'precision': 40, 'fraction': 'decimal'}, 'timeout': 5000},
                                 ensure_ascii=False) + '\n')
        p.stdin.flush()
        while True:
            line = p.stdout.readline()
            if not line:
                return None
            r = json.loads(line)
            if r.get('id') == i and 'event' not in r:
                return r

    result = {'expressions': len(todo), 'rows': sum(len(v) for v in todo.values()), 'agree': 0, 'disagree': [], 'unanswered': []}
    for i, (e, uses) in enumerate(sorted(todo.items())):
        if re.search(r'\b[A-Z]{3}\b', e):  # a currency: its rate is not the stub's (the tool's own test has it)
            result['currency'] = result.get('currency', 0) + len(uses)
            continue
        if re.search(r'(?:^|[^A-Za-z])x(?:[^A-Za-z]|$)', e):  # a formula in x (a fitted curve): not one value
            result['formulas'] = result.get('formulas', 0) + len(uses)
            continue
        u = re.search(r'\s((?:mm|cm|m|in)(?:\^[23])?|g)$', e)  # a value with its unit (the solid from a profile): in that unit
        r = ask(i + 1, '(' + e + ') to ' + u.group(1) if u else e)
        got = engine_number(r.get('result')) if r and r.get('ok') else None
        if got is None:
            result['unanswered'].append({'expr': e, 'reply': (r or {}).get('result') or (r or {}).get('error'), 'use': uses[0]})
            continue
        for key, name, v, n, k in uses:
            unit = Decimal(1).scaleb(-k)
            if abs(got - Decimal(n)) <= unit:
                result['agree'] += 1
            elif abs(got - Decimal(n)) <= abs(got) * Decimal('1e-13'):
                # the value shown is worked out by the page with JavaScript numbers (about 15 significant digits, less after 240 months of interest
                # added up one by one), the expression by the engine exactly: within 10⁻¹³ of it, the page's digits are the
                # ones off (not the expression's)
                result.setdefault('pageDigits', []).append({'case': key, 'row': name, 'shown': v, 'expr': e, 'engine': str(got)})
            else:
                result['disagree'].append({'case': key, 'row': name, 'shown': v, 'expr': e, 'engine': str(got)})
    p.stdin.close()
    json.dump(result, open(out_file, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(json.dumps({'expressions': result['expressions'], 'rows': result['rows'], 'agree': result['agree'], 'currency': result.get('currency', 0), 'formulas': result.get('formulas', 0), 'pageDigits': len(result.get('pageDigits', [])),
                      'disagree': len(result['disagree']), 'unanswered': len(result['unanswered'])}))
    for d in result['disagree'][:12]:
        print('  ', json.dumps(d, ensure_ascii=False)[:300])
    for d in result['unanswered'][:5]:
        print('  unanswered', json.dumps(d, ensure_ascii=False)[:300])
    sys.exit(0 if not result['disagree'] and not result['unanswered'] else 1)


if __name__ == '__main__':
    main()
