#!/usr/bin/env python3
"""The answers of the page (run.cjs) beside those of make.py: every digit shown. See make.py."""
import json,re,sys
from mpmath import mpf
A=json.load(open(sys.argv[1]));B=json.load(open(sys.argv[2]))
L={'mm':.001,'cm':.01,'m':1,'km':1000,'in':.0254,'ft':.3048}
U={'L':(3,.001),'mL':(3,1e-6),'US gal':(3,.003785411784),'gal':(3,.003785411784)}
for k,x in L.items():
    U[k]=(1,x)
    for s,e in(('²',2),('³',3),('^2',2),('^3',3)):U[k+s]=(e,x**e)
U['%']=(0,1)
def val(t):
    m=re.match(r'^[=≈] ([\d.\u202f,]+) ft \+ ([\d.]+) in$',t)
    if m:return float(re.sub(r'[\u202f,]','',m[1]))*12+float(m[2]),'in'
    s=t.split('≈')[-1] if '≈' in t else t.split('=')[-1]
    s=s.replace('\u202f','').replace(',','').replace('−','-').strip()
    m=re.match(r'^(-?[\d.]+)(?:\s*(?:×|x)\s*10\^?([⁻\-0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)|E([-+]?\d+))?\s*(.*)$',s)
    if not m:return None
    e=m[2].translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹','-0123456789')) if m[2] else m[3] or 0
    return float(m[1])*10**int(e),m[4].strip()
n=bad=un=0
for c,r in zip(A,B):
    if 'err' in r or len(r.get('rows',[]))!=len(c['want']):un+=1;print('??',c['name'],r if 'err' in r else (len(r['rows']),len(c['want']),r['rows'],r['msg']));continue
    for t,(w,pw,si) in zip(r['rows'],c['want']):
        n+=1;v=val(t)
        if v is None: un+=1;print('un',c['name'],c['v'],c['unit'],t,r['msg']);continue
        x,u=v;w=float(w);si=float(si)
        if u=='' or u=='%':ref=w
        elif u in U:x*=U[u][1];ref=si;assert U[u][0]==pw or print('DIM',c,t)
        else:un+=1;print('unit',c['name'],t);continue
        sig=min(6,len(re.sub(r'[^\d]','',re.match(r'[\d.\u202f, ]+',t.split('≈')[-1].split('=')[-1].strip())[0]).lstrip('0'))) if re.match(r'[\d.\u202f, ]+',t.split('≈')[-1].split('=')[-1].strip()) else 6
        if abs(x-ref)>abs(ref)*(0.6*10**(1-sig)+1e-9) and not(u=='%' and abs(x-ref)<=.051):bad+=1;print('BAD',c['name'],c['v'],c['unit'],'dia' if c['dia'] else '',c['vu'],c['au'],'|',t,'| want',w,si)
print('cases',len(B),'values',n,'bad',bad,'unread',un)
