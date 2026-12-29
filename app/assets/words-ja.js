// The words of Japanese for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 5インチをcmに, 6フィート, 25平方メートルを坪に.
// How it is written: words-es.js. What core/src/spoken.ts reads, 5足す3, 200の15%, comes first. Its words stand without spaces (digits: its signs of large numbers), and the longest is read first.
(window.QCALC_WORDS = window.QCALC_WORDS || {}).ja = {
  digits: '万=万|億=億',
  pct: '\\s*(?:を\\s*(?:%|パーセント|百分率)(?:に|で)|は\\s*何\\s*(?:%|パーセント))', // (1/8 … %: asked for as a per cent, more-2b)
  pm: 'プラス[・ ]?マイナス', // (±, ER-13)
  ops: '足す,たす,プラス=+|引く,ひく,マイナス=−|掛ける,かける=×|割る,わる=÷|の=ofr|を,は何,って何,はなん=to|倍=fold|に,へ,に換算,に変換,にすると,で,は,ですか,いくつ=what',
  lead: 'ルート,平方根=√(|立方根=cbrt(|サイン=sin(|コサイン=cos(|タンジェント=tan(',
  post: 'の平方根,のルート=√(|の立方根=cbrt(|パーセント=%|の二乗,の2乗,二乗,2乗=^2|の三乗,の3乗,三乗,3乗=^3|の半分=×(1/2)|の階乗=!',
  units: 'メートル=m|キロメートル=km|センチメートル,センチ=cm|ミリメートル,ミリ=mm|平方メートル,平米=m^2|平方キロメートル=km^2|平方センチメートル=cm^2|立方メートル=m^3|立方センチメートル=cm^3|インチ=in|フィート,フット=ft|ヤード=yd|マイル=mi|海里=nautical_mile|坪=坪|'
    + 'グラム=g|キログラム=kg|ミリグラム=mg|トン=t|ポンド=lb|オンス=oz|リットル=L|ミリリットル=mL|デシリットル=dL|センチリットル=cL|ガロン=gal|合=合|升=升|大さじ=tbsp|小さじ=tsp|'
    + '秒=s|分=min|時間=h|日=day|週間=week|か月,ヶ月,カ月=month|年=year|ミリ秒=ms|ヘクタール=ha|エーカー=acre|度=deg|摂氏=°C|華氏=°F|'
    + 'キロワット=kW|キロワット時=kWh|カロリー=cal|キロカロリー=kcal|ドル=USD|ユーロ=EUR|円=JPY|ダース=dozen'
};
