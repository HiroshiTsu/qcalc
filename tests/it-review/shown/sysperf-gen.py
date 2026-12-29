import random,json,sys
R=random.Random(int(sys.argv[1])); N=int(sys.argv[2]); L=[]
I=lambda a,b:str(R.randint(a,b)); D=lambda a,b,k=2:R.choice([str(R.randint(int(a),int(b))),'%.*f'%(R.randint(1,k),R.uniform(a,b))])
def rel(d):
    if d==0 or R.random()<.3: return '0.%s'%R.choice(['9','95','8','99','7','999','85'])
    k=R.choice(['s','p','k']); 
    if k=='s': return '('+' '.join(rel(d-1) for _ in range(R.randint(2,3)))+')'
    if k=='p': return '('+' | '.join(rel(d-1) for _ in range(R.randint(2,3)))+')'
    n=R.randint(2,4); return '%d/%d(0.%s)'%(R.randint(1,n),n,R.choice(['9','8','95']))
for i in range(N):
    u=R.choice(['/h','/min','/s']); mu={'/h':3600,'/min':60,'/s':1}[u]; lam=R.randint(1,60); rho=R.uniform(.05,.97); ts=rho/(lam/mu); t=R.choice([('%.3g'%ts)+' s',('%.3g'%(ts/60))+' min',('%.3g'%(ts*1000))+' ms']) if 1e-3<ts<1e5 else '%.4f s'%ts
    L.append(['sysperf','mm1',R.choice([{'lam':'%d%s'%(lam,u),'ts':t},{'lam':D(0.1,5,2),'ts':'%.3f'%R.uniform(0.01,0.19)},{'lam':'%s min'%I(2,60),'ts':'%.2f min'%R.uniform(.1,1.9)}])])
    L.append(['sysperf','erl',{'a':D(0.1,60,2),'c':I(1,80),'tgt':R.choice(['','1 %','0.1 %','5 %','2 %']),'ts':''}])
    L.append(['sysperf','rel',{'s':' '.join(rel(2) for _ in range(R.randint(1,3))),'vals':''}])
    k=R.randint(1,3); L.append(['sysperf','mtbf',R.choice([{'mtbf':' '.join(I(100,9999) for _ in range(k)),'mttr':' '.join(I(1,90) for _ in range(k)),'t':'','log':''},{'mtbf':'','mttr':'','t':'','log':'\n'.join(I(50,900)+' '+I(1,20) for _ in range(R.randint(1,6)))}])])
    p=[R.randint(1,9) for _ in range(R.randint(2,5))]; s=sum(p); L.append(['sysperf','cpu',{'f':R.choice(['2 GHz','500 MHz','3.2 GHz','1.2 GHz',D(100,999,1)+' MHz']),'mix':'\n'.join('%d/%d %s'%(x,s,I(1,20)) for x in p) if R.random()<.0 else '\n'.join('%s %s'%(x,I(1,20)) for x in R.choice([['0.5','0.3','0.2'],['0.25','0.35','0.4'],['0.1','0.2','0.3','0.4'],['0.55','0.45']])),'n':''}])
    L.append(['sysperf','cache',{'h':'0.%d'%R.randint(50,99),'tc':D(1,20,1),'tm':I(30,300),'h2':R.choice(['','0.8','0.65']),'t2':R.choice(['12','25']),'tgt':''}])
    L.append(['sysperf','disk',{'rpm':R.choice(['5400','7200','6000','7500','10000','15000']),'seek':D(1,15,1),'by':R.choice(['track','rate']),'tr':I(50,500) ,'size':I(512,999999)}])
    if L[-1][2]['by']=='track': L[-1][2]['tr']=I(200000,2000000)
    lv=R.choice(['0','1','5','6','10']); n={'0':R.randint(2,8),'1':2,'5':R.randint(3,12),'6':R.randint(4,12),'10':2*R.randint(2,6)}[lv]; L.append(['sysperf','raid',{'lv':lv,'n':str(n),'size':I(1,20)+' '+R.choice(['TB','GB','TiB']),'r':'0.%d'%R.randint(80,99)}])
    L.append(['sysperf','xfer',{'size':D(1,900,1)+' '+R.choice(['kB','KB','MB','GB','TB','KiB','MiB','GiB','B']),'speed':D(1,900,1)+' '+R.choice(['kbps','Mbps','Gbps','MB/s']),'eff':R.choice(['100 %','80 %','70 %','62.5 %'])}])
    L.append(['sysperf','util',{'size':R.choice([I(10,9999),I(1,99)+' kB']),'cnt':I(1,999)+R.choice(['/s','/min','/h']),'speed':D(1,900,1)+' '+R.choice(['kbps','Mbps'])}])
    L.append(['sysperf','media',{'w':I(1,8000),'h':I(1,8000),'bits':R.choice(['24','8','1','16','32']),'colors':'','fps':R.choice(['','30','24']),'sec':'','ratio':R.choice(['','1/10','1/50'])}])
    if L[-1][2]['fps']: L[-1][2]['sec']=I(1,600)
json.dump(L,open(sys.argv[3],'w'))
