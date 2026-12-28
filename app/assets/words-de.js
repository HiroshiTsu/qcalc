// The words of German for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 15% von 200, 5 Zoll in cm, 60 km pro Stunde, Wurzel aus 16.
// How it is written: words-es.js. Not here: Pfund (500 g, a pound).
(window.QCALC_WORDS = window.QCALC_WORDS || {}).de = {
  pct: '\\s+(?:in|als|zu)\\s+(?:%|prozent|prozentsatz|prozentwert)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: 'plus[ -]?minus|plus oder minus', // (±, ER-13)
  ops: 'mal,multipliziert mit=×|pro,je=rate|durch,geteilt durch,dividiert durch=÷|von,vom=of|in,zu,nach=to|und=and|hoch=^|'
    + 'wie viel ist,wieviel ist,was ist,berechne=what',
  lead: 'quadratwurzel aus,quadratwurzel von,die quadratwurzel aus,wurzel aus,wurzel von,die wurzel aus=√(|kubikwurzel aus,kubikwurzel von,dritte wurzel aus=cbrt(|sinus von,der sinus von=sin(|kosinus von,cosinus von=cos(|tangens von=tan(|'
    + 'natürlicher logarithmus von=ln(|fakultät von=factorial(|hälfte von,die hälfte von=(1/2)×|das doppelte von=2×|das dreifache von=3×|ein drittel von=(1/3)×|ein viertel von=(1/4)×',
  post: 'prozent=%|zum quadrat,im quadrat=^2|fakultät=!',
  ones: 'ein,eine,einen,einem,einer,der,die,das,den',
  halves: 'halbe,halber,halbes,halben,ein halber,eine halbe,ein halbes,einen halben,einer halben',
  small: 'im dem ins am um sind es ca da das ab zu', // (words of the language that are units or names by chance: the el of 5 EL metros is no exalitre, WD-3)
  rates: 'am,im,in der,jede,jeder,jedes,jeden',
  cents: 'cent,cents',
  nums: 'eins=1|zwei=2|drei=3|vier=4|fünf=5|sechs=6|sieben=7|acht=8|neun=9|zehn=10',
  units: 'meter,metern=m|kilometer,kilometern=km|zentimeter,zentimetern=cm|millimeter,millimetern=mm|quadratmeter=m^2|quadratkilometer=km^2|quadratzentimeter=cm^2|kubikmeter=m^3|kubikzentimeter=cm^3|'
    + 'zoll=in|fuß,fuss=ft|yard,yards=yd|meile,meilen=mi|seemeile,seemeilen=nautical_mile|'
    + 'gramm=g|kilogramm,kilo,kilos=kg|milligramm=mg|tonne,tonnen=t|unze,unzen=oz|'
    + 'liter,litern=L|milliliter=mL|zentiliter=cL|deziliter=dL|gallone,gallonen=gal|tasse,tassen=cup|esslöffel=tbsp|teelöffel=tsp|'
    + 'sekunde,sekunden=s|minute,minuten=min|stunde,stunden=h|tag,tage,tagen=day|woche,wochen=week|monat,monate,monaten=month|jahr,jahre,jahren=year|millisekunde,millisekunden=ms|'
    + 'hektar=ha|grad=deg|grad celsius,celsius=°C|grad fahrenheit,fahrenheit=°F|'
    + 'kilowatt=kW|kilowattstunde,kilowattstunden=kWh|kalorie,kalorien=cal|kilokalorie,kilokalorien=kcal|dollar=USD|euro,euros=EUR|pfund sterling=GBP|yen=JPY|'
    + 'hundert,einhundert=hundred|tausend,eintausend=thousand|million,millionen=million|milliarde,milliarden=billion|billionen=trillion|dutzend=dozen',
  long: true,
  // (told: words of every day that are another thing after a number, a unit or the answer before; said after = as they are read, 2.3.1. ans only after a space: 5ans is of the key)
  told: { Cent: '„Cent“ ist hier der US-Cent (0,01 USD). Für Euro-Cent tippe 0,05 EUR.',
    Mo: '„Mo“ ist hier das Megabyte. Für Monate tippe Monate.',
    Fr: '„Fr“ ist hier das Franklin (Ladung). Für Franken tippe CHF.',
    Tg: '„Tg“ ist hier das Teragramm. Für Tage tippe Tage.' }
};
