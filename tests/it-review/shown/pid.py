import os, sys, random, json, subprocess, tempfile; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); from shown import *
W=tempfile.mkdtemp(); subprocess.run(['gcc','-O3','-o',W+'/pid',H+'/pid.c','-lm'],check=True); R=random.Random(5); L=[]; I=[]
for i in range(60):
    K=round(R.uniform(.5,4),2); tau=round(R.uniform(.5,20),2); Lg=R.choice([0,round(tau*R.uniform(.05,.6),3)]); kp=round(R.uniform(.2,1.2)*tau/(K*max(Lg,tau*.2)),3); ki=R.choice([0,round(kp/tau*R.uniform(.3,1.5),4)]); kd=R.choice([0,round(kp*Lg*.3,4)]); sp=R.choice([1,5,-2]); lim=R.choice(['','0..%d'%(3*abs(sp))]) if sp>0 else ''
    L.append(['emb','pid',{'K':str(K),'tau':'%g s'%tau,'L':'%g s'%Lg,'kp':str(kp),'ki':str(ki),'kd':str(kd),'sp':str(sp),'lim':lim}]); lo,hi=(map(float,lim.split('..')) if lim else (-1e300,1e300)); I.append(' '.join(map(repr,[K,tau,Lg,kp,ki,kd,sp,lo,hi])))
json.dump(L,open(W+'/p.json','w')); subprocess.run(['node',H+'/ask.cjs',W+'/p.json',W+'/po.json'],stderr=subprocess.DEVNULL,check=True); O=json.load(open(W+'/po.json')); run=lambda f:[list(map(float,l.split())) for l in subprocess.run([W+'/pid',str(f)],input='\n'.join(I),capture_output=True,text=True).stdout.split('\n') if l]
A,B,F=run(1),run(20),run(320)
# (steps of the first form of the tool, 20 and 320 times finer)
U_={'s':1,'ms':1e-3,'min':60,'µs':1e-6}
import collections; worst=collections.defaultdict(list)
for l,o,a,b,f in zip(L,O,A,B,F):
    if 'err' in o or 'Unstable' in o['ans']: continue
    T=dict(o['rows']); g=lambda s:(lambda z:float(z[0])*U_.get(z[1],1))(val(s)); ov=float(val(T['Overshoot'])[0]); st=g(T['Settling time (±2 %)']) if T['Settling time (±2 %)']!='—' else None
    worst['overshoot'].append((abs(ov-f[0]),ov,b[0],f[0],l[2])); 
    if st is not None: worst['settle'].append((abs(st-f[1])/f[1] if f[1] else 0,st,b[1],f[1],l[2]))
    r=g(T['Rise time (10 → 90 %)']) if T['Rise time (10 → 90 %)']!='—' else None
    if r and f[2]: worst['rise'].append((abs(r-f[2])/f[2],r,b[2],f[2],l[2]))
for k,w in worst.items(): w.sort(key=lambda x:-x[0]); print(k,len(w),'median off',w[len(w)//2][0]); [print('   ',x) for x in w[:4]]
bad=sum(1 for x in worst['overshoot'] if x[0]>0.02)+sum(1 for k in ('settle','rise') for x in worst[k] if x[0]>0.002)
print('all right to 3 figures' if not bad else '%d not right'%bad); sys.exit(1 if bad else 0)
