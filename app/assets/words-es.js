// The words of Spanish for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when the language of the page is Spanish: 15% de 200, 5 pulgadas a cm,
// 60 km por hora, raíz cuadrada de 16. "a,b,c=what it is|…"; also without the accents, as they are typed on a phone. Not here: what may be two (pesos of eight countries, "coma").
(window.QCALC_WORDS = window.QCALC_WORDS || {}).es = {
  pct: '\\s+(?:en|a|como)\\s+(?:%|(?:tanto )?por ciento|porciento|porcentaje)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: 'm[aá]s[ /]?menos|m[aá]s o menos', // (±, ER-13)
  ops: 'más,mas=+|menos=−|por,multiplicado por,multiplicada por,multiplicados por,multiplicadas por=per|veces=×|entre,sobre,dividido por,dividido entre,dividida por,dividida entre,divididos por,divididos entre,divididas por,divididas entre=÷|de,del=of|a,en=to|y,con=and|elevado a,elevado a la,elevada a,elevada a la,a la=^|'
    + 'cuánto es,cuanto es,cuánto son,cuanto son,cuál es,cual es,calcula,calcular=what',
  lead: 'raíz cuadrada de,raiz cuadrada de,la raíz cuadrada de,la raiz cuadrada de,raíz de,raiz de,la raíz de,la raiz de=√(|raíz cúbica de,raiz cubica de,raíz cubica de,raiz cúbica de,la raíz cúbica de,la raiz cubica de=cbrt(|'
    + 'seno de,el seno de=sin(|coseno de,el coseno de=cos(|tangente de,la tangente de=tan(|logaritmo natural de,el logaritmo natural de=ln(|factorial de,el factorial de=factorial(|'
    + 'mitad de,la mitad de=(1/2)×|doble de,el doble de=2×|triple de,el triple de=3×|un tercio de,la tercera parte de=(1/3)×|un cuarto de,la cuarta parte de=(1/4)×|negativo=−',
  post: 'por ciento,porciento,por cien=%|al cuadrado,cuadrado,cuadrados,cuadrada,cuadradas=^2|al cubo,cúbico,cúbicos,cubico,cubicos,cúbica,cúbicas=^3|factorial=!',
  ones: 'un,una,el,la',
  halves: 'medio,media',
  more: 'y media,y medio',
  small: 'el y o u e a en es no ya da mi si', // (words of the language that are units or names by chance: the el of 5 EL metros is no exalitre, WD-3)
  rates: 'a la,al,cada,por cada', // (10 € a la hora: for each of them, VO-5)
  cents: 'centavo,centavos,céntimo,céntimos,centimo,centimos',
  nums: 'uno=1|dos=2|tres=3|cuatro=4|cinco=5|seis=6|siete=7|ocho=8|nueve=9|diez=10',
  units: 'metro,metros=m|kilómetro,kilómetros,kilometro,kilometros=km|centímetro,centímetros,centimetro,centimetros=cm|milímetro,milímetros,milimetro,milimetros=mm|micrómetro,micrómetros,micra,micras=µm|'
    + 'pulgada,pulgadas=in|pie,pies=ft|yarda,yardas=yd|milla,millas=mi|milla náutica,millas náuticas,milla nautica,millas nauticas=nautical_mile|'
    + 'gramo,gramos=g|kilogramo,kilogramos,kilo,kilos=kg|miligramo,miligramos=mg|tonelada,toneladas=t|libra,libras=lb|onza,onzas=oz|onza líquida,onzas líquidas,onza liquida,onzas liquidas=fl_oz|'
    + 'litro,litros=L|mililitro,mililitros=mL|centilitro,centilitros=cL|decilitro,decilitros=dL|galón,galones,galon=gal|taza,tazas=cup|cucharada,cucharadas=tbsp|cucharadita,cucharaditas=tsp|pinta,pintas=liq_pt|'
    + 'segundo,segundos=s|minuto,minutos=min|hora,horas=h|día,días,dia,dias=day|semana,semanas=week|mes,meses=month|año,años=year|milisegundo,milisegundos=ms|'
    + 'hectárea,hectáreas,hectarea,hectareas=ha|acre,acres=acre|grado,grados=deg|grados celsius,grado celsius,grados centígrados,grado centígrado,grados centigrados,celsius,centígrados=°C|grados fahrenheit,grado fahrenheit,fahrenheit=°F|'
    + 'vatio,vatios,watts=W|kilovatio,kilovatios=kW|kilovatios hora,kilovatio hora=kWh|voltio,voltios=V|amperio,amperios=A|ohmio,ohmios=Ω|julio,julios=J|caloría,calorías,caloria,calorias=cal|kilocaloría,kilocalorías,kilocaloria,kilocalorias=kcal|'
    + 'caballos de fuerza,caballo de fuerza=hp|dólar,dólares,dolar,dolares=USD|euro,euros=EUR|libra esterlina,libras esterlinas=GBP|yen,yenes=JPY|real brasileño,reales brasileños=BRL|peso mexicano,pesos mexicanos=MXN|'
    + 'cien=hundred|mil=thousand|millón,millones,millon=million|billón,billones,billon=trillion|docena,docenas=dozen',
  long: true,
  // (told: words of every day that are another thing after a number, a unit or the answer before; said after = as they are read, 2.3.1. ans only after a space: 5ans is of the key)
  told: { pares: '«pares» se leyó como picoáreas (pa). Para 5 pares, escribe 5 × 2.',
    cda: '«cda» se leyó como centidías. Para cucharadas, escribe cucharadas.' }
};
