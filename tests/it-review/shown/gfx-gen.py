import random,json,sys
R=random.Random(int(sys.argv[1])); N=int(sys.argv[2]); L=[]
def d(a=-9,b=9,k=2): return R.choice([str(R.randint(int(a),int(b))),'%.*f'%(R.randint(1,k),R.uniform(a,b))])
ang=lambda:R.choice([str(R.choice([30,45,60,90,120,135,180,270,-90,-45,15,36,72,360,0,450])),d(-360,360,1)])
def op2():
    k=R.choice(['T','R','R3','S1','S2','S4','H','F']); return {'T':'T %s %s'%(d(),d()),'R':'R '+ang(),'R3':'R %s %s %s'%(ang(),d(),d()),'S1':'S '+d(-3,3),'S2':'S %s %s'%(d(-3,3),d(-3,3)),'S4':'S %s %s %s %s'%(d(-3,3),d(-3,3),d(),d()),'H':'H %s %s'%(d(-2,2),d(-2,2)),'F':'F '+R.choice(['x','y','o','y=x','y=-x'])}[k]
def op3():
    k=R.choice(['T','Rx','Ry','Rz','R','S1','S3','F']); return {'T':'T %s %s %s'%(d(),d(),d()),'Rx':'Rx '+ang(),'Ry':'Ry '+ang(),'Rz':'Rz '+ang(),'R':'R %s %s %s %s'%(ang(),R.randint(1,4),d(-3,3),d(-3,3)),'S1':'S '+d(-3,3),'S3':'S %s %s %s'%(d(-3,3),d(-3,3),d(-3,3)),'F':'F '+R.choice(['xy','yz','zx','o'])}[k]
hexc=lambda:'#%06X'%R.getrandbits(24)
for i in range(N):
    L.append(['gfx','xf2',{'ops':'\n'.join(op2() for _ in range(R.randint(1,4))),'p':'\n'.join(d()+' '+d() for _ in range(R.randint(1,4)))}])
    L.append(['gfx','xf3',{'ops':'\n'.join(op3() for _ in range(R.randint(1,3))),'p':'\n'.join(' '.join([d(),d(),d()]) for _ in range(R.randint(1,3)))}])
    k=R.choice([2,3]); a=[d() for _ in range(k)]; b=[d() for _ in range(k)] if R.random()<.8 else [str(R.randint(-3,3)*int(float(x))) for x in a]; L.append(['gfx','vec',{'a':' '.join(a),'b':' '.join(b)}])
    k=R.choice([2,2,3]); v={'p':' '.join(d() for _ in range(k)),'a':' '.join(d() for _ in range(k)),'b':' '.join(d() for _ in range(k)),'eq':''}
    if k==2 and R.random()<.4: v['a']=v['b']=''; A,B,C=R.randint(-9,9) or 1,R.randint(-9,9),R.randint(-20,20); v['eq']='%dx %s %dy %s %d = 0'%(A,'+-'[B<0],abs(B),'+-'[C<0],abs(C))
    L.append(['gfx','pl',v])
    ty=R.choice(['n','p','c']); e=R.choice(['lin','smooth','in','out']); ts=' '.join('%.3g'%R.uniform(0,1) for _ in range(R.randint(1,4)))
    v={'n':{'a':d(-50,50),'b':d(-50,50)},'p':{'a':d()+' '+d(),'b':d()+' '+d()},'c':{'a':hexc(),'b':hexc()}}[ty]; v.update({'t':ts,'ease':e,'v':''}); 
    if ty=='c': v['sp']=R.choice(['srgb','light'])
    if ty=='n' and R.random()<.4 and float(v['a'])!=float(v['b']): v['v']='%.3f'%(float(v['a'])+R.random()*(float(v['b'])-float(v['a']))); v['ease']='lin'
    L.append(['gfx','lerp',v])
    k=R.choice([2,2,3]); L.append(['gfx','bez',{'p':'\n'.join(' '.join(d() for _ in range(k)) for _ in range(R.randint(2,7))),'t':R.choice(['0.5','0','1','%.3g'%R.random()])}])
    v={'ax':'%d %d %d'%(R.randint(1,4),R.randint(-3,3),R.randint(-3,3)),'th':ang(),'v':' '.join([d(),d(),d()]),'ax2':'','th2':'','st':''}
    if R.random()<.5: v['ax2']='%d %d %d'%(R.randint(-3,3),R.randint(1,3),R.randint(-3,3)); v['th2']=ang(); v['st']=R.choice(['',ts])
    L.append(['gfx','quat',v])
json.dump(L,open(sys.argv[3],'w'))
