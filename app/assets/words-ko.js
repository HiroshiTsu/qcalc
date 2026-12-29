// The words of Korean for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 200의 15%, 5인치를 cm로, 3 더하기 4, 16의 제곱근, 3만 5천.
// How it is written: words-es.js. Its words stand without spaces (digits: its signs of large numbers), and the longest is read first.
(window.QCALC_WORDS = window.QCALC_WORDS || {}).ko = {
  digits: '만=万|억=億|조=兆|천=千|백=百|십=十',
  pct: '\\s*(?:를|을|은|는)\\s*(?:%|퍼센트|백분율)(?:로|으로)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: '플러스[· ]?마이너스', // (±, ER-13)
  ops: '더하기,플러스=+|빼기,마이너스=−|곱하기=×|나누기=÷|의=ofr|를,을,는몇,은몇,가몇,이몇=to|배=fold|로,으로,는,은,는얼마,은얼마,는얼마입니까,는얼마인가요,입니까=what',
  lead: '루트,제곱근=√(|세제곱근=cbrt(|사인=sin(|코사인=cos(|탄젠트=tan(',
  post: '의제곱근=√(|의세제곱근=cbrt(|퍼센트,프로=%|의제곱,제곱=^2|의세제곱,세제곱=^3|의절반,의반=×(1/2)|팩토리얼=!',
  units: '미터=m|킬로미터=km|센티미터,센티=cm|밀리미터,밀리=mm|제곱미터,평방미터=m^2|제곱킬로미터=km^2|세제곱미터,입방미터=m^3|인치=in|피트=ft|야드=yd|마일=mi|해리=nautical_mile|'
    + '그램=g|킬로그램,킬로=kg|밀리그램=mg|톤=t|파운드=lb|온스=oz|리터=L|밀리리터=mL|갤런=gal|테이블스푼,큰술=tbsp|티스푼,작은술=tsp|'
    + '초=s|분=min|시간=h|일=day|주=week|개월=month|년=year|밀리초=ms|헥타르=ha|에이커=acre|도=deg|섭씨=°C|화씨=°F|'
    + '킬로와트=kW|킬로와트시=kWh|칼로리=cal|킬로칼로리=kcal|달러=USD|유로=EUR|엔=JPY|원=KRW|다스=dozen'
};
