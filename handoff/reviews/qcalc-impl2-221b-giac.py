# (QCalc実装2's review of 12-22, handoff/reviews/qcalc-impl2-221b.md) a Giac engine under qemu, one request a line
# usage: python3 g.py <engine.so> <expr> ... ; an argument {...} is sent as is; "!state" asks the state; prints each reply
import json, subprocess, sys, tempfile
eng = sys.argv[1]
d = tempfile.mkdtemp(prefix='giacrv-')
p = subprocess.Popen(['qemu-aarch64-static', eng], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, cwd=d)
def send(o):
    p.stdin.write(json.dumps(o) + '\n'); p.stdin.flush()
    l = p.stdout.readline()
    return json.loads(l) if l else {'dead': True}
send({'id': 0, 'cmd': 'init'})
i = 0
for a in sys.argv[2:]:
    i += 1
    if a.startswith('{'): o = json.loads(a); o['id'] = i
    elif a == '!state': o = {'id': i, 'cmd': 'state'}
    else: o = {'id': i, 'cmd': 'eval', 'expr': a, 'timeout': 4000}
    r = send(o)
    if a == '!state': print('STATE', json.dumps(r, ensure_ascii=False)[:3000]); continue
    print(repr(a)[:70], '->', {k: (v[:200] if isinstance(v, str) else v) for k, v in r.items() if k not in ('id', 'ms')})
    if r.get('dead') or r.get('restart'): print('(engine ended)'); break
