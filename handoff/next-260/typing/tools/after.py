# the taps of each expression with the proposals (each token one tap; a number, one a digit). [x] = a new chip or button
A={1:{9:"5 [単位…] [ft] 3 [in] [→cm] =",14:"2 [単位…] [時間の組] [h] 35 [min] + 1 [h] 50 [min] =",31:"12 [単位…] [重さの組] [kg] + 350 [g] =",39:"2.5 [単位…] [m] × 3.6 [m] =",70:"500 [単位…] [データの組] [GB] [→GiB] =",71:"100 [単位…] [データの組] [MB] ÷ 20 [Mbit/s] =",76:"1 ÷ 3.2 [単位…] [ほかの組] [GHz] ="},
2:{33:"π × 4 xʸ [²] × 10 =",34:"√ 3 xʸ [²] + 4 xʸ [²] =",77:"0.99 × ( 1 − ( 1 − 0.9 ) xʸ [²] ) ="},
3:{35:"@関数 [round] 1234.567 , 1 =",47:"@関数 [log₂] 8 =",49:"10 @関数 [nCr] 3 =",64:"13 @関数 [mod] 5 =",72:"@関数 [log₂] 1000 =",73:"@関数 [gcd] 48 , 36 =",74:"@関数 [⌊x⌋] 7.8 ="},
4:{41:"x [x²] − 5 x + 6 [＝0を解く]",42:"2 x + 3 [＝] 11 =",43:"x + x→[y] [＝] 5 [もう1つの式] x − x→[y] [＝] 1 =",57:"x [x²] − 5 x + 6 [因数分解]",59:"x [x²] − 2 x − 3 [グラフ]",66:"@記号 分野 [集合] { @123 1 , 2 , 3 ▶ [∪] [{}] 3 , 4 =",75:"2 x − 3 [≤] 5 ="},
5:{2:"5980 − 3 [割] =",23:"100 [万] × 1.03 xʸ 10 =",24:"5 [億] × 3 % =",78:"250 [万] ÷ 86400 ="},
6:{8:"120 ÷ 150 = [%で]",21:"3200 ÷ 4800 = [%で]",26:"( 1250 − 980 ) ÷ 980 = [%で]"},
7:{18:"1234 + 5678 [1234に触れる] 1934 ="},
8:{62:"⌨ 0 x f f [＝計算]",63:"⌨ 0 b 1 0 1 1 [＝計算]",68:"12 ⌨ & 1 0 [＝計算]",69:"1 ⌨ < < 8 [＝計算]",36:"⌨ r : = 0.08 [＝計算] 1500 * r [＝計算]"}}
import re,json
def n(s):
    k=0
    for t in s.split(): k+= len(t) if re.fullmatch(r'[\d.]+',t) else 2 if t.startswith('x→') else 1
    return k
m=json.load(open('/tmp/ty/out.json'));m.update(json.load(open('/tmp/ty/out-some.json')))
R={a:{i:(m[str(i)]['n'],n(s),s) for i,s in d.items()} for a,d in A.items()}
if __name__=='__main__':
    for a,d in R.items(): print(a,sum(x[0] for x in d.values()),'→',sum(x[1] for x in d.values()),{i:x[:2] for i,x in d.items()})
