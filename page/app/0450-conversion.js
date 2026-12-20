  // ---------------------------------------------------------- conversion (1.12.0, C2)
  // Two boxes, each with a unit: what is typed in one is converted into the other (both ways), with
  // ⇄ to swap them, the kinds of units as chips (the common ones; every kind of the engine under
  // "Other kinds"), the pairs used last, and the result as a row (tap: field, history, copy). All the
  // units of the engine, also the Japanese ones (尺, 坪, 升 …); currencies with the rates of the app
  // (when they were last updated is shown; they work offline); fuel economy (km/L, L/100 km, mpg).
  const FUEL = [['km/L', 'km/L', 1], ['L/100km', 'L/100 km', 0], ['mpgUS', 'mpg (US)', 0.425143707], ['mpgUK', 'mpg (UK)', 0.354006189]];
  const fuelTo = (x, u) => (u === 'L/100km' ? 100 / x : x * FUEL.find((f) => f[0] === u)[2]); // to km/L
  const fuelFrom = (k, u) => (u === 'L/100km' ? 100 / k : k / FUEL.find((f) => f[0] === u)[2]);
  // (feature/screen-digits: the currency of the device's region, as for the money tools; until this, of the language)
  const MY_CURRENCY = regionCurrency();
  const CONV_KINDS = () => [
    ['Length', tr('t.length.3bade3', 'Length', '長さ'), ['km'], ['mi']], ['Mass', tr('t.weight.69c0b8', 'Weight', '重さ'), ['kg'], ['lb']], ['Volume', tr('t.volume.3b18e8', 'Volume', '体積'), ['L'], ['gal']],
    ['Area', tr('t.area.2745de', 'Area', '面積'), ['m^2', 'm²'], JA ? ['坪'] : ['ft^2', 'ft²']], ['Temperature', tr('t.temperature.0a9062', 'Temperature', '温度'), ['oC', '°C'], ['oF', '°F']],
    ['Speed', tr('t.speed.2d2cb0', 'Speed', '速さ'), ['km/h', 'kph'], ['mph']], ['Time', tr('t.time.6c82e6', 'Time', '時間'), ['h'], ['min']],
    ['fuel', tr('t.fuel-economy.dc1bcc', 'Fuel economy', '燃費'), ['km/L'], ['L/100km']], ['Currency', tr('t.currency.e070de', 'Currency', '通貨'), [MY_CURRENCY], [MY_CURRENCY === 'USD' ? 'EUR' : 'USD']]
  ];
  const KIND_ALIASES = { Speed: ['Speed', 'Velocity'], Mass: ['Mass', 'Weight'] };
  const JP_UNIT_KIND = { 坪: 'Area', 反: 'Area', 畝: 'Area', 町歩: 'Area', 歩: 'Area', 寸: 'Length', 尺: 'Length', 間: 'Length', 丈: 'Length', 里: 'Length', 町: 'Length',
    合: 'Volume', 升: 'Volume', 斗: 'Volume', 石: 'Volume', 勺: 'Volume', 匁: 'Mass', 貫: 'Mass', 斤: 'Mass', 両: 'Mass' };
