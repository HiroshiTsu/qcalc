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
  function openRates() {
    const p = panel('rates', tr('t.update-exchange-rates.628322', 'Update exchange rates', '為替レートの更新'), (p) => {
      const info = el('div', { class: 'card' });
      const btn = el('button', { class: 'btn primary', text: tr('t.update-now.c4cbac', 'Update now', '今すぐ更新') });
      const result = el('div', { class: 'form-hint' });
      p.body.append(info, btn, result,
        el('div', { class: 'card muted', style: 'margin-top:14px', html: tr('t.currency-conversion-for.9ca06c', 'Currency conversion (for example <span class="mono">100 USD to EUR</span>) uses rates from the same sources as the official Qalculate! (the European Central Bank, Coinbase and others). Updating needs an internet connection.', '通貨の換算（例：<span class="mono">100 USD to JPY</span>）には、公式の Qalculate! と同じ取得元（欧州中央銀行、Coinbase など）のレートを使います。更新にはインターネット接続が必要です。') }));
      const show = () => { info.innerHTML = ''; info.append(el('div', { text: tr('t.last-updated.1133d9', 'Last updated: ', '最終更新：') + fmtTime(ratesTime) })); };
      btn.addEventListener('click', async () => { // await-ok(1): the button is disabled until the rates come back
        btn.disabled = true;
        result.textContent = tr('t.downloading.c177e4', 'Downloading…', 'ダウンロード中…');
        let r; // ((2.2.1, fix/busy-let-go-221) the button on again, and the reason said, after an exception too
        try { r = await Bridge.updateRates(); } catch (e) { r = { ok: false }; } finally { btn.disabled = false; }
        if (r.time) ratesTime = r.time;
        show();
        if (r.ok) {
          const failed = r.failed && r.failed.length ? r.failed : null;
          result.textContent = trf('t.updated-from-of-sources.ca5267', 'Updated from {0} of {1} sources.', '{0} / {1} 件の取得元から更新しました。', r.updated, r.total)
            + (failed ? trf('t.not-available.2a82ca', ' (Not available: {0})', '（取得できなかったもの：{0}）', failed.join(tr('t.x.d3bc9a', ', ', '、'))) : '');
        } else result.textContent = localMessage(r.error) || tr('t.could-not-update.ebc8ef', 'Could not update', '更新できませんでした');
        if (r.ok) { invalidateCatalogs(); exprChanged(); Bridge.ratesCame(); }
      });
      p.show = show;
    });
    p.show();
    return p;
  }


