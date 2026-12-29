// The words of Indonesian for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 15% dari 200, 5 inci ke cm, 60 km per jam, akar dari 16.
// How it is written: words-es.js. Not here: ons (100 g, an ounce).
(window.QCALC_WORDS = window.QCALC_WORDS || {}).id = {
  pct: '\\s+(?:ke|dalam|jadi|menjadi|sebagai)\\s+(?:%|persen|persentase)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: 'plus[ -]?minus|kurang lebih|lebih kurang', // (±, ER-13)
  ops: 'tambah,ditambah=+|kurang,dikurangi,dikurang=−|kali,dikali,dikalikan,dikali dengan=×|bagi,dibagi,dibagi dengan=÷|per=rate|dari=of|ke,dalam,jadi,menjadi=to|dan=and|pangkat,dipangkatkan=^|berapa,berapakah,hitung=what',
  lead: 'akar kuadrat dari,akar dari,akar kuadrat,akar=√(|akar pangkat tiga dari,akar pangkat tiga,akar kubik dari=cbrt(|sinus dari=sin(|kosinus dari,cosinus dari=cos(|tangen dari=tan(|logaritma natural dari=ln(|faktorial dari=factorial(|'
    + 'setengah dari,separuh dari=(1/2)×|dua kali lipat dari=2×|sepertiga dari=(1/3)×|seperempat dari=(1/4)×',
  post: 'persen=%|kuadrat,persegi=^2|kubik=^3|faktorial=!',
  ones: 'satu',
  halves: 'setengah,separuh',
  small: 'kamu ada si', // (words of the language that are units or names by chance: the el of 5 EL metros is no exalitre, WD-3)
  rates: 'tiap,setiap',
  cents: 'sen',
  nums: 'dua=2|tiga=3|empat=4|lima=5|enam=6|tujuh=7|delapan=8|sembilan=9|sepuluh=10',
  units: 'meter=m|kilometer=km|sentimeter,senti=cm|milimeter,mili=mm|inci,inchi=in|kaki=ft|yard=yd|mil=mi|mil laut=nautical_mile|'
    + 'gram=g|kilogram,kilo=kg|miligram=mg|ton=t|pon=lb|liter=L|mililiter=mL|sentiliter=cL|desiliter=dL|galon=gal|cangkir=cup|sendok makan=tbsp|sendok teh=tsp|'
    + 'detik=s|menit=min|jam=h|hari=day|minggu=week|bulan=month|tahun=year|milidetik=ms|hektare,hektar=ha|derajat=deg|derajat celsius,celsius,celcius,derajat celcius=°C|derajat fahrenheit,fahrenheit=°F|'
    + 'kilowatt=kW|kilowatt jam=kWh|kalori=cal|kilokalori=kcal|dolar,dollar=USD|euro=EUR|yen=JPY|rupiah=IDR|seratus,ratus=hundred|ribu,seribu=thousand|juta,sejuta=million|miliar,milyar,semiliar=billion|triliun=trillion|lusin,selusin=dozen',
  // (told: words of every day that are another thing after a number, a unit or the answer before; said after = as they are read, 2.3.1. ans only after a space: 5ans is of the key)
  told: { hr: '“hr” di sini berarti jam. Untuk hari, ketik hari.',
    bln: '“bln” di sini berarti miliar (10⁹). Untuk bulan, ketik bulan.' }
};
