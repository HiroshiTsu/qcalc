// About 200 expressions of the kinds met in programs, forms and logs: [a string that matches, the expression] (test-rxmake260.js, MK10)
module.exports = String.raw`
0	\d
42	\d+
-3	-?\d+
3.14	\d+\.\d+
+1.5e-3	[+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?
1,234,567	\d{1,3}(?:,\d{3})*
1,234.50	\d{1,3}(?:,\d{3})*(?:\.\d+)?
0042	0*[1-9]\d*
7	[0-9]
12	^\d{2}$
123456	^\d{6}$
12345	\d{4,6}
12345	\d{3,}
100	(?:100|[1-9]?\d)
87%	(?:100|[1-9]?\d)%
0x1F	0[xX][0-9a-fA-F]+
0b101	0b[01]+
#ff8800	#[0-9a-fA-F]{6}
#f80	#(?:[0-9a-fA-F]{3}){1,2}
rgb(1, 20, 255)	rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)
$1,200.00	\$\d{1,3}(?:,\d{3})*(?:\.\d{2})?
¥1,980	¥\d{1,3}(?:,\d{3})*
1980円	\d+円
1,980円	\d{1,3}(?:,\d{3})*円
1 000,50 €	\d{1,3}(?: \d{3})*,\d{2} €
1/2	\d+/\d+
XIV	[IVXLCDM]+
MMXXVI	M{0,4}(?:CM|CD|D?C{0,3})(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})
2026-12-31	\d{4}-\d{2}-\d{2}
2026-12-31	\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])
2026/1/5	\d{4}/\d{1,2}/\d{1,2}
12/31/2026	(?:0[1-9]|1[0-2])/(?:0[1-9]|[12]\d|3[01])/\d{4}
31.12.2026	\d{2}\.\d{2}\.\d{4}
2026年12月31日	\d{4}年\d{1,2}月\d{1,2}日
令和8年12月31日	(?:明治|大正|昭和|平成|令和)\d{1,2}年\d{1,2}月\d{1,2}日
20261231	(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])
2026-12-31	(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})
2026-12	\d{4}-(?:0[1-9]|1[0-2])
2026-W53	\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])
09:30	(?:[01]\d|2[0-3]):[0-5]\d
09:30:15	(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d
9:30 PM	(?:1[0-2]|0?[1-9]):[0-5]\d\s?(?:AM|PM)
9:30 pm	(?i)(?:1[0-2]|[1-9]):[0-5]\d ?[ap]m
2026-12-31T09:30:00Z	\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})
1h30m	(?:\d+h)?(?:\d+m)?
Jan 5, 2026	(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, \d{4}
Monday	(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day
03-1234-5678	0\d{1,4}-\d{1,4}-\d{4}
090-1234-5678	0[789]0-\d{4}-\d{4}
09012345678	0\d{9,10}
+81-90-1234-5678	\+\d{1,3}-\d{1,4}-\d{1,4}-\d{4}
(555) 123-4567	\(\d{3}\) \d{3}-\d{4}
555-123-4567	(?:\+1[-. ]?)?\(?\d{3}\)?[-. ]?\d{3}[-. ]?\d{4}
+442071234567	\+[1-9]\d{7,14}
440-0001	\d{3}-\d{4}
〒440-0001	〒?\d{3}-?\d{4}
12345-6789	\d{5}(?:-\d{4})?
SW1A 1AA	[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}
K1A 0B1	[A-Z]\d[A-Z] ?\d[A-Z]\d
name@example.com	[\w.+-]+@[\w-]+\.[\w.-]+
name@example.com	[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}
name@example.com	[^@\s]+@[^@\s]+\.[^@\s]+
name@example.co.jp	^[a-z0-9]+(?:[._-][a-z0-9]+)*@(?:[a-z0-9-]+\.)+[a-z]{2,}$
https://example.com/a?b=1	https?://[^\s]+
https://www.example.com/	https?://(?:www\.)?[\w-]+(?:\.[\w-]+)+(?:/[^\s]*)?
ftp://example.com/a	(?:https?|ftp)://\S+
example.com	(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}
www.example.com	(?:www\.)?example\.com
/blog/2026/hello-world	/blog/\d{4}/[a-z0-9-]+
?id=12&p=3	[?&](\w+)=([^&]*)(?:&\w+=[^&]*)*
192.168.0.1	\d{1,3}(?:\.\d{1,3}){3}
192.168.0.1	(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)
192.168.0.0/24	\d{1,3}(?:\.\d{1,3}){3}/(?:3[0-2]|[12]?\d)
00:1A:2b:3C:4d:5E	(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}
2001:db8:0:0:0:0:0:1	(?:[0-9a-f]{1,4}:){7}[0-9a-f]{1,4}
8080	(?:[1-9]\d{0,3}|[1-5]\d{4}|6[0-5]\d{3})
localhost:8080	(?:localhost|127\.0\.0\.1):\d{2,5}
user_01	\w+
user_01	[a-z][a-z0-9_]{2,15}
user-01	^[a-zA-Z0-9_-]{3,16}$
Passw0rd	(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}
Passw0rd!	(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^\w\s]).{8,}
abcd1234	(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}
abcd	(?!.*\d).+
AB-0123	[A-Z]{2}-\d{4}
ABC123	[A-Z]{3}\d{3}
A1B2	(?:[A-Z]\d)+
ABCD-EFGH-IJKL	[A-Z]{4}(?:-[A-Z]{4}){2}
550e8400-e29b-41d4-a716-446655440000	[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}
1234 5678 9012 3456	\d{4}(?:[ -]?\d{4}){3}
978-4-00-000000-0	97[89]-\d{1,5}-\d{1,7}-\d{1,7}-\d
4901234567894	\d{13}
v1.2.3	v?\d+\.\d+\.\d+
1.2.3-beta.1	\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?
ABC-123	[A-Z]{2,10}-\d+
豊橋 300 あ 12-34	\p{sc=Han}+ \d{3} [あ-ん] \d{2}-\d{2}
あいうえお	[ぁ-ん]+
アイウエオ	[ァ-ヶー]+
漢字	[一-龠々]+
漢字かな	[ぁ-んァ-ヶー一-龠々]+
ｱｲｳ	[ｦ-ﾟ]+
１２３	[０-９]+
山田 太郎	\S+[ 　]\S+
たろう	\p{sc=Hiragana}+
Ελλάδα	\p{Script=Greek}+
Ärger	\p{L}+
Ab	\p{Lu}\p{Ll}*
12	\p{N}+
hello	[a-z]+
HELLO	[A-Z]+
Hello	[A-Z][a-z]*
hello world	\w+\s\w+
  x	\s+x
x  	x\s+$
  x	^\s+x
x	^\s*x\s*$
hello	\bhello\b
the the	\b(\w+)\s+\1\b
aa	(.)\1
abba	(.)(.)\2\1
cat	cat|dog|bird
gray	gr[ae]y
colour	colou?r
jpg	\.?(?:jpe?g|png|gif)
photo.jpg	[^\\/:*?"<>|]+\.(?:jpg|jpeg|png|gif)
report.PDF	(?i).+\.pdf
archive.tar.gz	.+\.tar\.(?:gz|bz2|xz)
C:\Users\a.txt	[A-Za-z]:\\(?:[^\\/:*?"<>|]+\\)*[^\\/:*?"<>|]*
/usr/local/bin	(?:/[^/\0]+)+/?
index.html	\w+\.html?
main.min.js	.*\.min\.js
.gitignore	\.\w+
<p>	<[^>]+>
</div>	</?[a-z][a-z0-9]*[^>]*>
<b>x</b>	<(\w+)>.*?</\1>
<!-- a -->	<!--.*?-->
&amp;	&(?:[a-z]+|#\d+|#x[0-9a-f]+);
"abc"	"[^"]*"
"a\"b"	"(?:[^"\\]|\\.)*"
'abc'	(['"]).*?\1
(abc)	\([^()]*\)
[12]	\[\d+\]
{{name}}	\{\{\s*\w+\s*\}\}
${'$'}{HOME}	\$\{\w+\}
%s	%[-+ 0]*\d*(?:\.\d+)?[diouxXeEfgGcs]
// note	//.*
/* note */	/\*[\s\S]*?\*/
# note	#.*$
key = value	^\s*(\w+)\s*=\s*(.*)$
key: value	(\w+):\s*(.+)
[section]	^\[([^\]]+)\]$
a,b,,c	[^,]*(?:,[^,]*)*
"a","b"	"[^"]*"(?:,"[^"]*")*
a	b	[^\t]*\t[^\t]*
let x = 1;	(?:var|let|const)\s+[A-Za-z_$][\w$]*\s*=.*;
foo(	[A-Za-z_]\w*\s*\(
myVariable	[a-z]+(?:[A-Z][a-z]*)*
my_variable	[a-z]+(?:_[a-z]+)*
my-class	[a-z]+(?:-[a-z]+)*
MAX_VALUE	[A-Z]+(?:_[A-Z]+)*
import x	^import\s+\w+$
TODO: x	(?:TODO|FIXME)\b.*
SELECT a	(?i)select\s+.+
ERROR x	\b(?:ERROR|WARN|INFO)\b.*
[ERROR] x	^\[(ERROR|WARN)\] (.*)$
404	[45]\d\d
GET /a HTTP/1.1	(GET|POST|PUT|DELETE) (\S+) HTTP/[\d.]+
10:00 - 11:00	(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})
1.1.1	\d+(?:\.\d+)*
p. 12	(?:p|pp)\. ?\d+
第3章	第\d+章
第三章	第[一二三四五六七八九十百]+章
@name	(?<!\w)@\w+
#tag	#\w+
#タグ	[#＃][\w\p{L}]+
12kg	\d+(?=kg)kg
12 kg	\d+(?:\.\d+)? ?(?:kg|g|mg)
¥500	(?<=¥)\d+|¥500
30°C	-?\d+(?:\.\d+)?°[CF]
5' 11"	\d+' ?\d{1,2}"
35.6895, 139.6917	-?\d{1,2}\.\d+, ?-?\d{1,3}\.\d+
aaa	a{3}
aaaa	(?:aa)+
ababab	(ab)+
abc	a.c
abc	a[^0-9]c
a+b	a\+b
a.b	a\.b
yes	(?i)yes|no
true	true|false
ok	^(?:ok|ng)$
a	^.$
abc	^.{1,140}$
abcdef	.{3}.{3}
abc	(?s).+
a b c	\S+(?:\s+\S+)*
word	\b\w{4}\b
apple	\b[aeiou]\w*
running	\w+ing\b
unhappy	\bun\w+
2026	(?:19|20)\d\d
1999	199\d|200\d
01	0[1-9]|[1-9]\d
abc123	[a-z]+\d+
a1	(?=.*\d)[a-z\d]+
ab	(?!test).*
file	(?!.*\.tmp$).+
aaab	a+?b
aaab	(?>a+)b
aaab	a++b
tel: 1	(?<label>\w+): \d
x1y	x(?:\d|[a-z])y
AbC	(?i:abc)
a b	a\x20b
é	\u00e9
12-34-56	\d\d(?:-\d\d){2}
ab12	[[:alpha:]]+[[:digit:]]+
`.split('\n').filter(Boolean).map((l) => { const i = l.indexOf('\t', l.startsWith('a\tb') ? 2 : 0); return [l.slice(0, i), l.slice(i + 1)]; });
