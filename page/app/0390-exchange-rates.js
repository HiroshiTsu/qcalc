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
  // ((2.5.0, K-7) old rates in a line of the history and under the answer kept: one short mark. A tap on it says the whole warning, as Details does; the screen reader has the whole one at once)
  QC.give.oldRates = (/** @type {any} */ m, /** @type {boolean} */ whole) => {
    const d = isNote(m, 'rates') && /\d+/.exec(m.text); // num-ok: count (of the days)
    if (!d) return null;
    const long = el('span', { class: whole ? '' : 'sr-only', text: '⚠ ' + lineMessage(m) }), short = el('span', { class: 'or-short', 'aria-hidden': 'true', text: trf('t.rates-from-days-ago.7fb1d8', '⚠ Rates from {0} days ago', '⚠ {0} 日前のレート', d[0]) });
    return whole ? long : el('span', { class: 'old-rates', onclick: () => { if (!document.body.classList.contains('hselect')) { long.className = ''; short.hidden = true; } } }, short, long);
  };
  // the rates have come: what is open with an answer of the old ones is worked out again
  Bridge.ratesCame = () => { for (const k of ['convert', 'fxstock']) if (digitsRefresh[k]) digitsRefresh[k](); };


