"""(2.3.1, D-228, RT-3) What an approximate answer gives to the next calculation (#n, M+) has all its digits, however small it is: of pi × 10^-5030 kg with 6,000 digits the last 26 were lost.
  python3 tests/engine/small-digits.py [engine]      Exit code 0: all as they are here (with the engine before: 1 is not)"""
import json, os, platform, re, shutil, subprocess, sys, tempfile
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
ENGINE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'app', 'jniLibs', 'arm64-v8a', 'libqalcengine.so')
ASK = [('pi*10^-5030 kg', 6000), ('pi*10^-5030 m', 50), ('sqrt(2)*10^-20000 s', 1000), ('pi*10^-9000 USD', 6000), ('2.5e-300001*pi m + 1e-300000*ln(3) m', 100), ('(pi+pi*i)*10^-7000 kg', 3000), ('pi*10^3 kg + ln(3) kg', 6000), ('5 JPY to USD', 50)]
digits = lambda s: len(re.sub(r'\D', '', re.sub(r'E[−-]?\d+', '', s)).lstrip('0'))  # (the significant ones, the zeros of 1.50 at the end not counted by the engine)
bad = n = 0
with tempfile.TemporaryDirectory() as home:
    exe = os.path.join(home, 'engine'); shutil.copyfile(ENGINE, exe); os.chmod(exe, 0o700)
    cmd = [exe] if platform.machine() in ('aarch64', 'arm64') else [shutil.which('qemu-aarch64-static') or 'qemu-aarch64', exe]
    text = ''.join(json.dumps({'id': i + 1, 'cmd': 'calc', 'expr': e, 'opts': {'precision': p, 'approx': 'approximate'}, 'store': True, 'timeout': 60000}) + '\n' for i, (e, p) in enumerate(ASK))
    out = subprocess.run(cmd, input=text, text=True, capture_output=True, timeout=600, env=dict(os.environ, HOME=home)).stdout
    got = {}
    for line in out.splitlines():
        r = json.loads(line)
        if r.get('id') and isinstance(r.get('input'), str): got[r['id']] = r['input']
    for i, (e, p) in enumerate(ASK):
        n += 1; k = digits(got.get(i + 1, '')); want = p * (2 if 'i)' in e else 1)
        if k < want - 2 and not re.search('π|sin|ln', got.get(i + 1, '')):  # (or it goes on exact)
            bad += 1; print('NG', e, 'with', p, 'digits: goes on with', k, got.get(i + 1, 'nothing')[:60])
print(json.dumps({'checks': n, 'failed': bad})); sys.exit(1 if bad else 0)
