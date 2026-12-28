// The words of Chinese (Taiwan) for the calculations and units of every day (2.3.1, D-195), read by core/src/localwords.ts when it is the language of the page: 200的15%, 5英寸換成公分, 3加4, 16的平方根, 3萬5千.
// How it is written: words-es.js. 元 is the dollar of Taiwan here, and the page says so after = (D-203, 12-28: the language is that of Taiwan; 人民幣, 港元 and the other 元 are no word of the table and refused). Not here: 除 without 以 (which divides which), 斤. Its words stand without spaces (digits: its signs of large numbers), and the longest is read first.
(window.QCALC_WORDS = window.QCALC_WORDS || {})['zh-TW'] = {
  digits: '零=〇|兩=二|萬=万|億=億|兆=兆|千=千|百=百',
  pct: '\\s*(?:換成|換算成|換算為|轉成|轉換成|轉為|化成|化為)\\s*(?:%|百分比|百分數|百分率)', // (1/8 … %: asked for as a per cent, more-2b)
  pm: '正負|加減', // (±, ER-13)
  ops: '加,加上=+|減,減去=−|乘,乘以,乘上=×|除以=÷|的=ofr|換成,換算成,換算為,轉成,轉換成,轉為,等於多少,是多少,等於幾,是幾=to|倍=fold|多少,等於,是=what|每=rate|的平方是,次方=what',
  lead: '根號,平方根=√(|立方根=cbrt(|正弦=sin(|餘弦=cos(|正切=tan(|百分之=%',
  post: '的平方根=√(|的立方根=cbrt(|趴=%|的平方,平方=^2|的立方,立方=^3|的一半=×(1/2)|階乘,的階乘=!',
  units: '公尺,米=m|公里=km|公分,釐米,厘米=cm|公釐,毫米=mm|平方公尺,平方米=m^2|平方公里=km^2|平方公分=cm^2|立方公尺,立方米=m^3|立方公分=cm^3|英寸,英吋,吋=in|英尺,英呎,呎=ft|碼=yd|英里,英哩,哩=mi|海里,海浬,浬=nautical_mile|坪=坪|'
    + '公克,克=g|公斤,千克=kg|毫克=mg|公噸=t|磅=lb|盎司,盎斯=oz|公升,升=L|毫升=mL|加侖=gal|大匙=tbsp|小匙,茶匙=tsp|'
    + '秒,秒鐘=s|分鐘,分=min|小時,鐘頭=h|天,日=day|週,星期=week|個月=month|年=year|毫秒=ms|公頃=ha|英畝=acre|度=deg|攝氏,攝氏度=°C|華氏,華氏度=°F|'
    + '瓩=kW|度電=kWh|卡路里=cal|大卡=kcal|美元,美金=USD|歐元=EUR|日圓,日元,日幣=JPY|新台幣,新臺幣,台幣,臺幣,元=TWD|打=dozen',
  // (told: words of every day that are another thing after a number, a unit or the answer before; said after = as they are read, 2.3.1. ans only after a space: 5ans is of the key)
  told: { 里: '「里」在這裡是日本的里（約 3.927 km）。華里請輸入 0.5 km。' }
};
