import random,json,sys
R=random.Random(int(sys.argv[1])); N=int(sys.argv[2]); L=[]
I=lambda a,b:str(R.randint(a,b)); D=lambda a,b,k=2:R.choice([str(R.randint(int(a),int(b))),'%.*f'%(R.randint(1,k),R.uniform(a,b))])
for i in range(N):
    r,c=R.randint(2,4),R.randint(2,4); L.append(['mgmt','game',{'m':'\n'.join(' '.join(I(-9,9) for _ in range(c)) for _ in range(r))}])
    r,c=R.choice([(2,2),(2,2),(2,3),(3,3),(3,2)]); L.append(['mgmt','game2',{'m':'\n'.join(' '.join(I(-5,9)+','+I(-5,9) for _ in range(c)) for _ in range(r)),'rn':' '.join('ABC'[:r]),'cn':' '.join('XYZ'[:c])}])
    r,c=R.randint(2,4),R.randint(2,4); p=[R.randint(1,9) for _ in range(c)]; s=sum(p); pr=R.choice(['',' '.join('%d/%d'%(x,s) for x in p),{2:'0.35 0.65',3:'0.2 0.5 0.3',4:'0.1 0.2 0.3 0.4'}[c]]); L.append(['mgmt','decide',{'m':'\n'.join(' '.join(I(-50,99) for _ in range(c)) for _ in range(r)),'names':' '.join('KLMN'[:r]),'p':pr,'a':D(0,1,2) if R.random()<.8 else '0.5'}])
    L.append(['mgmt','eoq',{'D':I(100,99999),'S':D(10,9999,1),'H':D(1,500,2),'days':R.choice(['365','240','360','250']),'L':R.choice(['',I(1,30)]),'sd':R.choice(['',D(1,40,1)]),'svc':R.choice(['','95 %','99 %','90 %','97.5 %'])}])
    k=R.randint(3,10); L.append(['mgmt','abc',{'x':'\n'.join('P%d %s'%(j,D(1,5000,1)) for j in range(k)),'cut':R.choice(['70 90','80 95'])}])
    t=[]
    for j in range(R.randint(1,6)): o=R.randint(1,20); m=o+R.randint(0,10); t.append('T%d %d %d %d'%(j,o,m,m+R.randint(0,15)))
    te=sum((int(x.split()[1])+4*int(x.split()[2])+int(x.split()[3]))/6 for x in t); L.append(['mgmt','three',{'x':'\n'.join(t),'due':R.choice(['',str(round(te+R.randint(-5,6)))])}])
    L.append(['mgmt','evm',{'bac':I(1000,9000),'pv':I(100,900),'ev':I(100,900),'ac':I(100,900)}])
    L.append(['mgmt','fp',{'x':'\n'.join(k+' '+' '.join(I(0,9) for _ in range(3)) for k in ['EI','EO','EQ','ILF','EIF'][:R.randint(1,5)]),'tdi':R.choice([I(0,70),' '.join(I(0,5) for _ in range(14))]),'prod':R.choice(['',D(1,30,1)])}])
    L.append(['mgmt','cocomo',{'kloc':D(1,500,1),'mode':R.choice(['org','semi','emb']),'eaf':R.choice(['1','1.15','0.85',D(0.5,1.9,2)])}])
    L.append(['mgmt','bep',R.choice([{'by':'total','s':I(3000,9000),'v':I(100,2900),'f':D(100,5000,1),'q':'','tp':R.choice(['',I(1,900)])},{'by':'unit','s':D(10,99,2),'v':D(1,9,2),'f':I(100,99999),'q':R.choice(['',I(1,5000)]),'tp':R.choice(['',I(1,9000)])}])])
    L.append(['mgmt','dep',{'c':I(1000,9999999),'n':I(2,12),'sal':R.choice(['0','0',I(1,900)]),'m':R.choice(['sl','db']),'r':R.choice(['','%.3f'%R.uniform(0.05,0.9)])}])
    k=R.randint(1,7); L.append(['mgmt','npv',{'cf':'-'+I(500,5000)+' '+' '.join(I(-100 if R.random()<.2 else 50,2000) for _ in range(k)),'r':D(0,25,2)+' %'}])
    L.append(['mgmt','fin',{'sales':I(1000,99999),'op':I(-900,9000),'net':I(-900,5000),'assets':I(5000,99999),'eq':I(1000,4999),'ca':I(100,9999),'cl':I(100,9999),'fa':I(100,9999)}])
json.dump(L,open(sys.argv[3],'w'))
