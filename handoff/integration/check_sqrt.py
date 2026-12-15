"""Compare a local plain-text copy of sqrt(2) with 200000 significant digits."""
import math
from pathlib import Path
import sys

if hasattr(sys, 'set_int_max_str_digits'):
    sys.set_int_max_str_digits(210000)
digits = str((math.isqrt(2 * 10**400000) + 5)//10)
expected = digits[0] + '.' + digits[1:]
if len(sys.argv) == 2 and sys.argv[1] == '--reference':
    print(expected)
    sys.exit()
if len(sys.argv) != 2:
    sys.exit('usage: python3 check_sqrt.py FILE')
actual = Path(sys.argv[1]).read_text(encoding='utf-8-sig').strip()
if actual != expected:
    index = next((i for i, (a,b) in enumerate(zip(actual, expected)) if a != b),
                 min(len(actual), len(expected)))
    sys.exit(f'FAIL: characters={len(actual)} expected={len(expected)} first difference={index+1}')
print('PASS 200000 digits')
