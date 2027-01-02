// The 80 again, with the row (2.6.0, D-276): node handoff/next-260/typing/tools/after.js [ids] with the server at 8961. What a way is: tests/ui/lib-typing260.js. Written: /tmp/typing260-after.json
const L = require('../../../../tests/ui/lib-typing260.js'), C = require('./cases.js'), fs = require('fs');
const WAY = {
  9: '5 ›単位… ›ft 3 ›in ›→_cm =', 14: '2 ›単位… ›時間 ›h 35 ›min + 1 ›h 50 ›min =', 31: '12 ›単位… ›重さ ›kg + 350 ›g =', 39: '2.5 ›単位… ›m × 3.6 ›m =', 70: '500 ›単位… ›データ ›GB ›→_GiB =', 71: '100 ›単位… ›データ ›MB ÷ 20 ›単位… ›Mbit/s =', 76: '1 ÷ 3.2 ›単位… ›電気 ›GHz =',
  33: 'π × 4 xʸ ›² × 10 =', 34: '√ 3 xʸ ›² + 4 xʸ ›² =', 77: '0.99 × ( 1 − ( 1 − 0.9 ) xʸ ›² ) =',
  35: '@fn ›round 1234.567 , 1 =', 47: '@fn ›log₂ 8 =', 49: '10 @fn ›nCr 3 =', 64: '13 @fn ›mod 5 =', 72: '@fn ›log₂ 1000 =', 73: '@fn ›gcd 48 , 36 =', 74: '@fn ›⌊x⌋ 7.8 =',
  41: 'x ›x² − 5 x + 6 ›解く', 42: '2 x + 3 ›= 11 =', 43: 'x + ›y ›= 5 ›もう_1_つの式 x − !x y #.cf-next 1 "計算する', 57: 'x ›x² − 5 x + 6 ›因数分解', 59: 'x ›x² − 2 x − 3 ›グラフ', 66: '@sym 記号の分野 かっこ { @num 1 , 2 , 3 ▶ ›∪ ›{_} 3 , 4 =', 75: '2 x − 3 ›≤ 5 =',
  2: '5980 − 3 ›割 =', 23: '100 ›万 × 1.03 xʸ 10 =', 24: '5 ›億 × 3 % =', 78: '250 ›万 ÷ 86400 =', 8: '120 ÷ 150 = "％で', 21: '3200 ÷ 4800 = "％で', 26: '( 1250 − 980 ) ÷ 980 = "％で', 18: null,
  62: '#k-kbd ~0xff #.kb-eq', 63: '#k-kbd ~0b1011 #.kb-eq', 68: '12 #k-kbd ~&10 #.kb-eq', 69: '1 #k-kbd ~<<8 #.kb-eq', 36: '#k-kbd ~r:=0.08 #.kb-eq ~1500*r #.kb-eq'
};
(async () => {
  const only = process.argv[2] ? process.argv[2].split(',') : null, list = C.filter((c) => !only || only.includes(c[0])), b = await L.chromium.launch(), out = {}; let k = 0;
  const job = async () => { while (k < list.length) {
    const c = list[k++], way = WAY[c[0]] === undefined ? c[3] : WAY[c[0]], { ctx, p, D } = await L.open(b, process.env.BASE || 'http://127.0.0.1:8961/'); let e = '', g = {};
    try {
      if (c[0] === '18') { await D.run('1234 + 5678'); await L.sleep(500); const [x, y] = await p.evaluate(() => { const q = [...document.querySelectorAll('#mathview [data-qi]')].find((x) => x.textContent === '1234'), k = q && q.getBoundingClientRect(); if (k && k.left > 0) return [k.left + k.width / 2, k.top + k.height / 2]; const e = document.getElementById('expr'), r = e.getBoundingClientRect(); return [r.left + parseFloat(getComputedStyle(e).paddingLeft) + 18, r.top + r.height / 2]; }); await p.touchscreen.tap(x, y); D.n++; await L.sleep(300); await D.run('1934 ='); } else await D.run(way);
      g = await D.until(new RegExp(c[0] === '18' ? '7612' : c[4]), 9000);
    } catch (x) { e = x.message.slice(0, 120); }
    out[c[0]] = { n: await D.count(), ok: !!g.ok && !e, way: way || '1234 + 5678, a tap on 1234, 1934 =', was: way !== c[3] }; console.log(c[0].padStart(2), String(out[c[0]].n).padStart(3), out[c[0]].ok ? 'ok ' : 'BAD', c[2], '|', e || (g.last || g.expr || '').slice(0, 90)); await ctx.close();
  } };
  await Promise.all([job(), job(), job(), job()]); await b.close(); if (!only) fs.writeFileSync('/tmp/typing260-after.json', JSON.stringify(out)); const v = Object.values(out); console.log(v.length, 'ways', v.reduce((a, x) => a + x.n, 0), 'taps', v.filter((x) => !x.ok).length, 'bad');
})();
