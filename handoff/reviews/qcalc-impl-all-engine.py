# The requests of handoff/reviews/qcalc-impl-all.md to the calculation engine, each list in a new engine with an empty home.
# Usage: python3 -I handoff/reviews/qcalc-impl-all-engine.py <qalc-engine for the PC>
import json,subprocess,tempfile,time,os,sys
B=os.path.abspath(sys.argv[1])  # the calculation engine built for the PC
def run(reqs,limit=60,show=170,home=None):
    h=home or tempfile.mkdtemp(prefix='qr-'); env=dict(os.environ,HOME=h,XDG_DATA_HOME=h+'/d',XDG_CONFIG_HOME=h+'/c')
    p=subprocess.Popen([B],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,env=env,cwd=h)
    out=[]
    for i,r in enumerate(reqs):
        t=time.time()
        try:
            p.stdin.write((json.dumps(dict(r,id=i+1))+'\n').encode());p.stdin.flush()
        except BrokenPipeError: out.append((r,'DEAD',0));break
        while True:
            l=p.stdout.readline()
            if not l: out.append((r,'ENDED rc=%s'%p.wait(),time.time()-t));break
            if b'"event"' in l: continue
            out.append((r,l.decode('utf8','replace').strip(),time.time()-t));break
        if out[-1][1].startswith('ENDED'): break
    p.kill()
    for r,l,t in out:
        k=json.dumps({a:(b if len(str(b))<70 else str(b)[:40]+'…(%d)'%len(str(b))) for a,b in r.items()},ensure_ascii=False)
        print('  %-90s %5.1fs %s'%(k[:90],t,l[:show]))
    return h
C=lambda e,**k: dict({'cmd':'calc','expr':e,'timeout':5000,'opts':{'angle':'rad'}},**k)
S=lambda e: C(e,store=True)
T={
'self-reference var':[{'cmd':'define_var','name':'zq','value':'zq+1'},C('zq'),C('1+1')],
'self-reference func':[{'cmd':'define_func','name':'zf','expr':'zf(x)+1'},C('zf(1)'),C('1+1')],
'mutual':[{'cmd':'define_var','name':'za','value':'zb+1'},{'cmd':'define_var','name':'zb','value':'5'},{'cmd':'define_var','name':'za','value':'zb+1'},{'cmd':'define_var','name':'zb','value':'za+1'},C('za'),C('1+1')],
'ans kept':[S('7'),S('ans := 5'),S('1+1'),C('ans'),{'cmd':'define_var','name':'ans','value':'5'},{'cmd':'delete_def','name':'ans'}],
'save in var, preview':[{'cmd':'define_var','name':'zr','value':'save(7, "zz")'},C('zz'),C('zr'),C('zz'),{'cmd':'user_defs'}],
'save in nested func, preview':[{'cmd':'define_func','name':'zf','expr':'save(x, "zz")'},{'cmd':'define_func','name':'zg','expr':'zf(x)'},C('zf(3)'),C('zg(3)'),C('zz'),{'cmd':'user_defs'}],
'command':[S('command("id")'),C('command("id")')],
'char':[C('char(200)'),C('char(65)')],
}
for k,v in T.items(): print(k); run(v)
print('nesting without brackets')
for e in ['-'*19999+'1','√'*6000+'4','2**'*6000+'1','sin '*4900+'1','1+'*9999+'1','3'+'!'*19000,'~'*19000+'1','1/'*9999+'1','not '*4900+'1','2²'+'²'*9000,'|'*9000+'1','x'*20000,'5 to '*3000+'m','<'*9000+'1','"'*9999,'∑'*9000,'1,'*9999]:
    run([C(e),C('1+1')],show=110)
print('exact numbers with a long denominator')
for e in ['2^-100000','10^-100000','10^-300000','10^-1000000','2^-1000000','1/(10^500000+0)','3*10^-400000','5^-400000']:
    run([C(e),C('1+1')],show=110)
print('range of a graph stopped by force')
for e in ['(2^2^33)!','10^10^10','integrate(sin(x^x),1,1000)','(123456789^12345678) mod 7','factor(10^70+7)','nthprime(10^12)','(10^8)!','sum(1/x,1,10^9)']:
    run([{'cmd':'plot','exprs':['x'],'min':'0','max':e,'steps':10,'timeout':8000},C('1+1')],show=110)
