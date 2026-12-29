// The words of Italian for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 15% di 200, 5 pollici in cm, 60 km per ora, radice quadrata di 16.
// How it is written: words-es.js.
(window.QCALC_WORDS = window.QCALC_WORDS || {}).it = {
  pct: '\\s+(?:in|a|come)\\s+(?:%|per ?cento|percentuale)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: 'pi[uù][ /]?meno|pi[uù] o meno', // (±, ER-13)
  ops: 'più,piu=+|meno=−|volte,moltiplicato per,moltiplicata per,moltiplicati per,moltiplicate per=×|per=by|diviso,divisa,diviso per,divisa per,divisi per,divise per,fratto,su=÷|di,del=of|in,a=to|e=and|elevato a,elevato alla,elevata a,elevata alla,alla=^|'
    + 'quanto fa,quanto è,quanto e,calcola,calcolare=what',
  lead: 'radice quadrata di,la radice quadrata di,radice di,la radice di=√(|radice cubica di,la radice cubica di=cbrt(|seno di,il seno di=sin(|coseno di,il coseno di=cos(|tangente di,la tangente di=tan(|'
    + 'logaritmo naturale di,il logaritmo naturale di=ln(|fattoriale di,il fattoriale di=factorial(|metà di,la metà di,meta di=(1/2)×|il doppio di,doppio di=2×|il triplo di,triplo di=3×|un terzo di=(1/3)×|un quarto di=(1/4)×',
  post: 'per cento,percento=%|al quadrato,quadrato,quadrati,quadrata,quadrate=^2|al cubo,cubo,cubi,cubico,cubici=^3|fattoriale=!',
  ones: 'un,una,uno,il,lo,la,l',
  halves: 'mezzo,mezza,mezz',
  more: 'e mezza,e mezzo',
  small: 'i l e o a ad da dal ha mi si chi ci all', // (words of the language that are units or names by chance: the el of 5 EL metros is no exalitre, WD-3)
  rates: 'all,al,alla,allo,ogni',
  cents: 'centesimo,centesimi',
  nums: 'due=2|tre=3|quattro=4|cinque=5|sei=6|sette=7|otto=8|nove=9|dieci=10',
  units: 'metro,metri=m|chilometro,chilometri=km|centimetro,centimetri=cm|millimetro,millimetri=mm|'
    + 'pollice,pollici=in|piede,piedi=ft|iarda,iarde=yd|miglio,miglia=mi|miglio nautico,miglia nautiche=nautical_mile|'
    + 'grammo,grammi=g|chilogrammo,chilogrammi,chilo,chili=kg|milligrammo,milligrammi=mg|tonnellata,tonnellate=t|libbra,libbre=lb|oncia,once=oz|'
    + 'litro,litri=L|millilitro,millilitri=mL|centilitro,centilitri=cL|decilitro,decilitri=dL|gallone,galloni=gal|tazza,tazze=cup|cucchiaio,cucchiai=tbsp|cucchiaino,cucchiaini=tsp|'
    + 'secondo,secondi=s|minuto,minuti=min|ora,ore=h|giorno,giorni=day|settimana,settimane=week|mese,mesi=month|anno,anni=year|millisecondo,millisecondi=ms|'
    + 'ettaro,ettari=ha|acro,acri=acre|grado,gradi=deg|gradi celsius,grado celsius,gradi centigradi,celsius=°C|gradi fahrenheit,grado fahrenheit,fahrenheit=°F|'
    + 'chilowatt=kW|chilowattora=kWh|caloria,calorie=cal|chilocaloria,chilocalorie=kcal|dollaro,dollari=USD|euro=EUR|sterlina,sterline=GBP|yen=JPY|'
    + 'cento=hundred|mille,mila=thousand|milione,milioni=million|miliardo,miliardi=billion|bilione,bilioni=trillion|dozzina,dozzine=dozen',
  long: true
};
