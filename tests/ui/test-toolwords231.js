// QCalc 2.3.1 (WA-11; handoff/integration/fix-wa-android-231.md): the search of Tools finds a tool by its everyday word in each of the 10
// languages, whatever the language of the page. Until 2.3.0 the tools of 1.12 to 1.21 had no words in Italian, Portuguese and Indonesian
// ("percentuale", "empréstimo", "pinjaman" found nothing, also with the page in Italian or Portuguese).
//   TW01 each word finds its tool, with the page in English and in Japanese
//   TW02 a word of no tool finds none
//   TW-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-toolwords231.js
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('TW');
// tool: a word in en, ja, de, es, fr, ko, zh-TW, it, pt-BR, id
const WORDS = {
  convert: 'convert 換算 umrechnen convertir convertir 변환 換算 convertire converter konversi', stats: 'statistics 統計 Verteilung distribución distribution 분포 統計 statistica estatística statistik',
  price: 'discount 割引 Rabatt descuento remise 할인 折扣 sconto desconto diskon', percent: 'percentage 割合 Prozent porcentaje pourcentage 퍼센트 百分比 percentuale porcentagem persen',
  unitprice: 'cheaper 単価 Grundpreis unitario unitaire 단가 單價 unitario unitário satuan', split: 'split 割り勘 teilen dividir partager 더치페이 分攤 dividere dividir patungan',
  loan: 'loan ローン Kredit préstamo prêt 대출 貸款 prestito empréstimo pinjaman', savings: 'savings 積立 Sparen ahorro épargne 저축 儲蓄 risparmio poupança tabungan',
  pnl: 'stock 株 Aktie acción action 주식 股票 azioni ações saham', date: 'date 日付 Datum fecha date 날짜 日期 data data tanggal', time: 'time 時間 Zeit tiempo temps 시간 時間 ore horas waktu',
  flat: 'circle 円 Kreis círculo cercle 원 圓 cerchio círculo lingkaran', solids: 'sphere 球 Kugel esfera sphère 구 球 sfera esfera bola', tanks: 'tank タンク Füllstand tanque cuve 탱크 油槽 serbatoio tanque tangki',
  physics: 'physics 物理 Physik física physique 물리 物理 fisica física fisika', practice: 'exercise 練習 Übung ejercicios exercices 연습 練習 esercizi exercícios latihan', memo: 'notes メモ Notizen notas notes 메모 計算筆記 appunti anotações catatan'
};
(async () => {
  const b = await chromium.launch();
  for (const lang of ['en', 'ja']) {
    const H = await open(b, BASE, C, { lang }), p = H.page;
    await p.evaluate(() => window.qalcOpen('tools')); await sleep(900);
    const find = (w) => p.evaluate(async (w) => {
      const i = document.querySelector('.panel.open input'); i.value = w; i.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 150));
      return Array.from(document.querySelectorAll('.panel.open .tool-row')).filter((x) => x.offsetParent).map((x) => x.dataset.tool);
    }, w);
    const bad = []; let n = 0;
    for (const [id, t] of Object.entries(WORDS)) for (const w of t.split(' ')) { n++; const got = await find(w); if (!got.includes(id)) bad.push(w + ' for ' + id + ': ' + (got.slice(0, 4).join(',') || 'none')); }
    C.check('TW01', lang + ': ' + n + ' words of 17 tools in 10 languages, each finds its tool', n === 170 && !bad.length, bad.length ? bad : undefined);
    const none = await find('qwxyz'); C.check('TW02', lang + ': a word of no tool finds none', none.length === 0, none);
    await H.ctx.close();
  }
  C.check('TW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 3));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(1); });
