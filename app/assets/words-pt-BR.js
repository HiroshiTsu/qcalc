// The words of Portuguese for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 15% de 200, 5 polegadas em cm, 60 km por hora, raiz quadrada de 16.
// How it is written: words-es.js. (bilhão is 10⁹ in Brazil)
(window.QCALC_WORDS = window.QCALC_WORDS || {})['pt-BR'] = {
  pct: '\\s+(?:em|para|como)\\s+(?:%|por ?cento|porcentagem|percentual|percentagem)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: 'mais[ /]?menos|mais ou menos', // (±, ER-13)
  ops: 'mais=+|menos=−|vezes,multiplicado por,multiplicada por,multiplicados por,multiplicadas por=×|por=each|sobre,dividido por,dividida por,divididos por,divididas por=÷|de,do,da=of|em,para=to|e=and|elevado a,elevado à,elevada a,elevada à=^|'
    + 'quanto é,quanto e,quanto são,qual é,calcule,calcular=what',
  lead: 'raiz quadrada de,a raiz quadrada de,raiz de,a raiz de=√(|raiz cúbica de,raiz cubica de,a raiz cúbica de=cbrt(|seno de,o seno de=sin(|cosseno de,o cosseno de=cos(|tangente de,a tangente de=tan(|'
    + 'logaritmo natural de,o logaritmo natural de=ln(|fatorial de,o fatorial de=factorial(|metade de,a metade de=(1/2)×|dobro de,o dobro de=2×|triplo de,o triplo de=3×|um terço de,um terco de=(1/3)×|um quarto de=(1/4)×',
  post: 'por cento,porcento=%|ao quadrado,quadrado,quadrados,quadrada,quadradas=^2|ao cubo,cúbico,cúbicos,cubico,cubicos=^3|fatorial=!',
  ones: 'um,uma,o,a',
  halves: 'meio,meia',
  more: 'e meia,e meio',
  small: 'o a as da das em no num um e', // (words of the language that are units or names by chance: the el of 5 EL metros is no exalitre, WD-3)
  rates: 'ao,à,cada,a cada,por cada',
  cents: 'centavo,centavos,cêntimo,cêntimos',
  nums: 'dois=2|duas=2|três=3|tres=3|quatro=4|cinco=5|seis=6|sete=7|oito=8|nove=9|dez=10',
  units: 'metro,metros=m|quilômetro,quilômetros,quilometro,quilometros,quilómetro,quilómetros=km|centímetro,centímetros,centimetro,centimetros=cm|milímetro,milímetros,milimetro,milimetros=mm|'
    + 'polegada,polegadas=in|pé,pés=ft|jarda,jardas=yd|milha,milhas=mi|milha náutica,milhas náuticas,milhas nauticas=nautical_mile|'
    + 'grama,gramas=g|quilograma,quilogramas,quilo,quilos=kg|miligrama,miligramas=mg|tonelada,toneladas=t|libra,libras=lb|onça,onças,onca,oncas=oz|'
    + 'litro,litros=L|mililitro,mililitros=mL|centilitro,centilitros=cL|decilitro,decilitros=dL|galão,galões,galao,galoes=gal|xícara,xícaras,xicara,xicaras=cup|colher de sopa,colheres de sopa=tbsp|colher de chá,colheres de chá,colher de cha,colheres de cha=tsp|'
    + 'segundo,segundos=s|minuto,minutos=min|hora,horas=h|dia,dias=day|semana,semanas=week|mês,meses=month|ano,anos=year|milissegundo,milissegundos=ms|'
    + 'hectare,hectares=ha|acre,acres=acre|grau,graus=deg|graus celsius,grau celsius,graus centígrados,celsius=°C|graus fahrenheit,grau fahrenheit,fahrenheit=°F|'
    + 'quilowatt,quilowatts=kW|quilowatt hora,quilowatts hora=kWh|caloria,calorias=cal|quilocaloria,quilocalorias=kcal|dólar,dólares,dolar,dolares=USD|euro,euros=EUR|real,reais=BRL|libra esterlina,libras esterlinas=GBP|iene,ienes=JPY|'
    + 'cem=hundred|mil=thousand|milhão,milhões,milhao,milhoes=million|bilhão,bilhões,bilhao,bilhoes=billion|trilhão,trilhões,trilhao,trilhoes=trillion|dúzia,dúzias,duzia,duzias=dozen',
  // (told: words of every day that are another thing after a number, a unit or the answer before; said after = as they are read, 2.3.1. ans only after a space: 5ans is of the key)
  told: { pares: '“pares” foi lido como picoares (pa). Para 5 pares, digite 5 × 2.' }
};
