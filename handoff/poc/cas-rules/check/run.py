# the rules (rules.giac) defined in a Giac, then qcalc_defint for each line of the tests file: "f,x,a,b"
import json, subprocess, sys
G = '/home/claude/giacbuild/prod/giac-engine-x86_64'
src = open(sys.argv[1]).read()
blocks, cur = [], ''
for l in src.split('\n'):
    if l.startswith('q') and cur: blocks.append(cur); cur = l
    else: cur += ('\n' if cur else '') + l
if cur.strip(): blocks.append(cur)
p = subprocess.Popen([G], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
def ask(o):
    p.stdin.write(json.dumps(o) + '\n'); p.stdin.flush(); return json.loads(p.stdout.readline())
ask({'id': 0, 'cmd': 'init'})
for i, b in enumerate(blocks):
    r = ask({'id': i + 1, 'cmd': 'eval', 'expr': b.replace('\n', ' '), 'timeout': 5000})
    if not r.get('ok'): print('def failed', b[:40], r)
for i, t in enumerate(l.strip() for l in open(sys.argv[2]) if l.strip() and not l.startswith('#')):
    r = ask({'id': 100 + i, 'cmd': 'eval', 'expr': 'qcalc_defint(%s)' % t, 'timeout': 20000})
    print(t, '=>', (r.get('result') if r.get('ok') else 'ERR ' + str(r.get('error')))[:120], r.get('ms'), 'ms')
p.stdin.write(json.dumps({'id': 999, 'cmd': 'exit'}) + '\n'); p.stdin.flush()
