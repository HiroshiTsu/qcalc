// The words of French for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 15% de 200, 5 pouces en cm, 60 km par heure, racine carrée de 16.
// How it is written: words-es.js. Not here: livre (500 g, a pound), milles (of the land, of the sea).
(window.QCALC_WORDS = window.QCALC_WORDS || {}).fr = {
  pct: '\\s+(?:en|à|comme)\\s+(?:%|pour ?cent|pourcentage)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: 'plus ou moins|plus/moins', // (±, ER-13)
  ops: 'moins=−|fois,multiplié par,multiplie par,multipliée par,multipliés par,multipliées par=×|par=each|sur,divisé par,divise par,divisée par,divisés par,divisées par=÷|de,du,des=of|en,à,vers=to|et=and|puissance,exposant,élevé à la puissance,à la puissance=^|'
    + 'combien font,combien fait,calculer,calcule,calculez=what',
  lead: 'racine carrée de,racine carree de,la racine carrée de,la racine carree de,racine de,la racine de=√(|racine cubique de,la racine cubique de=cbrt(|sinus de,le sinus de=sin(|cosinus de,le cosinus de=cos(|tangente de,la tangente de=tan(|'
    + 'logarithme naturel de,le logarithme naturel de=ln(|factorielle de,la factorielle de=factorial(|moitié de,moitie de,la moitié de,la moitie de=(1/2)×|double de,le double de=2×|triple de,le triple de=3×|un tiers de,le tiers de=(1/3)×|un quart de,le quart de=(1/4)×',
  post: 'pour cent,pourcent=%|au carré,au carre,carré,carrés,carre,carres=^2|au cube,cube,cubes=^3|factorielle=!',
  ones: 'un,une,le,la,l',
  halves: 'demi,un demi,une demi',
  more: 'et demie,et demi',
  small: 'l d a au en et c ma ta pas y as quart si', // (words of the language that are units or names by chance: the el of 5 EL metros is no exalitre, WD-3)
  rates: 'à l,à la,au,de l,chaque,par',
  cents: 'centime,centimes',
  nums: 'deux=2|trois=3|quatre=4|cinq=5|six=6|sept=7|huit=8|neuf=9|dix=10',
  units: 'mètre,mètres,metre,metres=m|kilomètre,kilomètres,kilometre,kilometres=km|centimètre,centimètres,centimetre,centimetres=cm|millimètre,millimètres,millimetre,millimetres=mm|'
    + 'pouce,pouces=in|pied,pieds=ft|verge,verges=yd|mille marin,milles marins,mille nautique,milles nautiques=nautical_mile|'
    + 'gramme,grammes=g|kilogramme,kilogrammes,kilo,kilos=kg|milligramme,milligrammes=mg|tonne,tonnes=t|once,onces=oz|'
    + 'litre,litres=L|millilitre,millilitres=mL|centilitre,centilitres=cL|décilitre,décilitres,decilitre,decilitres=dL|gallon,gallons=gal|tasse,tasses=cup|cuillère à soupe,cuillères à soupe,cuillere à soupe,cuilleres à soupe=tbsp|cuillère à café,cuillères à café,cuillere à café,cuilleres à café=tsp|'
    + 'seconde,secondes=s|minute,minutes=min|heure,heures=h|jour,jours=day|semaine,semaines=week|mois=month|an,année,années,annee,annees=year|ans=ans|milliseconde,millisecondes=ms|'
    + 'hectare,hectares=ha|acre,acres=acre|degré,degrés,degre,degres=deg|degrés celsius,degré celsius,degres celsius,celsius=°C|degrés fahrenheit,degré fahrenheit,degres fahrenheit,fahrenheit=°F|'
    + 'kilowatt,kilowatts=kW|kilowatt heure,kilowatts heure=kWh|calorie,calories=cal|kilocalorie,kilocalories=kcal|dollar,dollars=USD|euro,euros=EUR|livre sterling,livres sterling=GBP|yen,yens=JPY|'
    + 'cent,cents=hundred|mille=thousand|million,millions=million|milliard,milliards=billion|douzaine,douzaines=dozen',
  long: true,
  // (told: words of every day that are another thing after a number, a unit or the answer before; said after = as they are read, 2.3.1. ans only after a space: 5ans is of the key)
  told: { ans: '« ans » est la réponse précédente. Pour les années, tapez an ou années.',
    quart: '« quart » est ici le quart américain (0,946 L). Pour 1/4, tapez 1/4.',
    quarts: '« quarts » est ici le quart américain (0,946 L). Pour 3/4, tapez 3/4.',
    cent: '« cent » est ici le cent américain (0,01 USD). Pour des centimes d’euro, tapez 0,05 EUR.',
    cents: '« cents » est ici le cent américain (0,01 USD). Pour des centimes d’euro, tapez 0,05 EUR.',
    cs: '« cs » est ici la centiseconde. Pour les cuillères à soupe, tapez cuillères à soupe.' }
};
