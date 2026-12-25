  // ------------------------------------------------------- exchange rates
  let ratesTime = 0;
  function fmtTime(sec) {
    if (!sec) return tr('t.unknown.50d8b4', 'unknown', '不明');
    const d = new Date(sec * 1000);
    const pad = (n) => String(n).padStart(2, '0');
    if (JA) return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    // the other languages: date in i18n-es.js …, such as "{d}/{m}/{y} {H}:{M}"
    const part = { y: d.getFullYear(), m: pad(d.getMonth() + 1), d: pad(d.getDate()), H: pad(d.getHours()), M: pad(d.getMinutes()) };
    return String(I18N.date || '{y}-{m}-{d} {H}:{M}').replace(/\{([ymdHM])\}/g, (all, k) => part[k]);
  }
  // ((2.3.0, NG-750) the engine says that its rates are old once after it started, to the preview: = gave €87.89 at a rate of 87 days before with no word, and
  // so did every line after it. Its message goes with each answer that has two currencies, while the rates are a week old or more
  Bridge.ratesTold = (/** @type {any} */ r, /** @type {string} */ expr) => {
    const days = Math.floor((clock.now() / 1000 - ratesTime) / 86400);
    if (!r || !r.ok || !r.messages || !ratesTime || days < 7 || !QalcCore.answer.exchanged(expr, r)) return r;
    // (the engine's own one, "87 day", in its place)
    r.messages = r.messages.filter((/** @type {any} */ m) => !isNote(m, 'rates')).concat([{ type: 'warning', text: 'It has been ' + days + ' days since the exchange rates last were updated.' }]);
    return r;
  };
  // the rates have come: what is open with an answer of the old ones is worked out again
  Bridge.ratesCame = () => { for (const k of ['convert', 'fxstock']) if (digitsRefresh[k]) digitsRefresh[k](); };


