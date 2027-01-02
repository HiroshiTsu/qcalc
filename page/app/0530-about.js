  // --------------------------------------------------------------- about
  let engineName = '', engineError = '';
  // ((2.0.0, group 6) the policy in the ten languages of the app, each at its anchor; English at the top)
  const PRIVACY_URL = 'https://hiroshitsu.github.io/qcalc/privacy.html' + (['ja', 'de', 'es', 'fr', 'ko', 'zh-TW', 'it', 'pt-BR', 'id'].indexOf(LANG) >= 0 ? '#' + LANG : '');
  const SOURCE_URL = 'https://github.com/HiroshiTsu/qcalc';
  const PLAY_URL = 'https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc';
  const PLAY_APP_URL = 'market://details?id=io.github.hiroshitsu.qcalc'; // the same page in the Play Store app (Links.STORE_APP)
  const FEEDBACK_TO = 'hiroshitsu.apps@gmail.com';
  // "Rate on Google Play" (feature/ratings): the page of QCalc in the Play Store app, where the stars and a review are
  // given; MainActivity opens the same page in the browser when no app can open it (Links.fallback). Without the app
  // (the browser, the test page), the page on the web. No library: the Play Store's own page, not the in-app review.
  function rateApp() {
    reviewNote('rated'); // (In-App Review: not for 180 days after this)
    if (window.QalcNative && QalcNative.openUrl) QalcNative.openUrl(PLAY_APP_URL);
    else window.open(PLAY_URL, '_blank');
  }
  // "Tell someone about QCalc": the share sheet with one line and the address of QCalc on Google Play
  function shareApp() {
    const t = tr('t.qcalc-a-scientific.16fc92', 'QCalc, a scientific calculator for Android: ', 'QCalc（Android の関数電卓）：') + PLAY_URL;
    if (window.QalcNative && QalcNative.shareText) QalcNative.shareText(t);
    else if (window.QalcDev && QalcDev.shareText) QalcDev.shareText(t);
    else copyText(t);
  }
  // "Send a bug report or an idea": a draft in the mail app (mailto:, opened by MainActivity with
  // ACTION_SENDTO) with the version, the Android version, the phone and the language, nothing else
  function sendFeedback(app) {
    reviewNote('report'); // (In-App Review: not for 7 days after this)
    const v = (app && app.version) || '';
    const lang = (LANG_NAMES.find((x) => x[0] === LANG) || [LANG, LANG])[1];
    const subject = trf('t.qcalc-bug-report-or-idea.ba7e8f', 'QCalc {0}: bug report or idea', 'QCalc {0}：不具合・要望', v);
    const body = [tr('t.version.cecdc4', 'Version: ', '版：') + v, 'Android: ' + ((app && app.android) || ''), tr('t.phone.42ce41', 'Phone: ', '端末：') + ((app && app.device) || ''),
      tr('t.language.7fb50b', 'Language: ', '言語：') + lang + ' (' + LANG + ')', '', tr('t.please-write-what-happened.700817', '(Please write what happened, or your idea, here.)', '（ここに、起きたことや要望を書いてください）'), ''].join('\n');
    openUrl('mailto:' + FEEDBACK_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body));
  }
  function openAbout() {
    const p = panel('about', tr('t.about-this-app.f7f9e1', 'About this app', 'このアプリについて'), (p) => {
      let app = {};
      try { app = JSON.parse(window.QalcNative ? QalcNative.appInfo() : '{}'); } catch (e) { }
      p.body.append(
        el('div', { class: 'card' },
          el('div', { style: 'font-weight:700;font-size:17px', text: 'QCalc' }),
          el('div', { class: 'muted', text: tr('t.version.03283e', 'Version ', 'バージョン ') + (app.version || '') + tr('t.engine.d2842d', ' / engine ', ' ／ 計算エンジン ') + (engineName || 'libqalculate') }),
          el('div', { class: 'muted', text: (app.device || '') + (app.android ? tr('t.android.dc0c7a', ' (Android ', '（Android ') + app.android + tr('t.x.e7064f', ')', '）') : '') }),
          // ((2.3.2, item 46) how long this start took, so that it can be read on a phone)
          (() => { const t = QC.start.times(); return !t.engine ? null : el('div', { class: 'muted start-times', style: 'font-size:13px;margin-top:4px', text: trf('t.this-start-in-milliseconds.d5ce98', 'This start, in milliseconds: app {0}, WebView {1}, page {2}, keys shown {3}, ready to calculate {4}', '今回の起動（ミリ秒）：アプリ {0}、WebView {1}、ページ {2}、キーの表示 {3}、計算できるまで {4}', t.app, t.web, t.page, t.ui, t.engine) }); })()),
        // 1.12.0 (M4, decisions 65 and 66): telling someone about QCalc, and a bug report or an idea
        // sent by mail directly (not as a one-star review). The mail has only the version, the phone
        // and the language; nothing of the history or the settings. The person sends it or not.
        // (feature/ratings) "Rate on Google Play" first: the page of QCalc in the Play Store app
        el('div', { class: 'card' },
          el('div', {}, el('a', { href: '#', class: 'rate-app', text: tr('t.rate-on-google-play.1b86d3', 'Rate on Google Play', 'Google Play で評価'), onclick: (e) => { e.preventDefault(); rateApp(); } })),
          el('div', {}, el('a', { href: '#', class: 'share-app', text: tr('t.tell-someone-about-qcalc.34d1e1', 'Tell someone about QCalc', 'QCalc を人に教える'), onclick: (e) => { e.preventDefault(); shareApp(); } })),
          el('div', {}, el('a', { href: '#', class: 'send-feedback', text: tr('t.send-a-bug-report-or-an-idea.61caf1', 'Send a bug report or an idea', '不具合・要望を送る'), onclick: (e) => { e.preventDefault(); sendFeedback(app); } })),
          el('div', { class: 'muted', style: 'font-size:13px;margin-top:4px', text: trf('t.the-mail-goes-to-with-only.15c0b6', 'The mail goes to {0} with only the version, the phone and the language. You decide whether to send it.', 'メールの宛先は {0} です。下書きに入るのは、版・端末・言語だけです。送るかどうかは自分で決められます。', FEEDBACK_TO) })),
        el('div', { class: 'card', html: tr(
          't.all-calculations-are-done-by.3ff0c4', 'All calculations are done by <b>libqalculate</b>, the calculation engine of the open-source calculator Qalculate!. QCalc builds its official source code for Android (arm64) and adds a user interface for phones. It is not made by the developers of Qalculate!.<br><br>' +
          'Expressions are written in the same way as in Qalculate!.',
          '計算はすべて、オープンソースの電卓 Qalculate! の計算エンジン <b>libqalculate</b> が行います。QCalc は、その公式ソースコードを Android（arm64）向けにビルドして組み込んだ、スマホ向けの電卓です。Qalculate! の開発者が作ったアプリではありません。<br><br>' +
          '式の書き方は Qalculate! と同じです。') },
          el('div', { style: 'margin-top:6px' }, el('a', { href: '#', text: tr('t.examples-and-tips.8ac652', 'Examples and tips', '使い方と例を見る'), onclick: (e) => { e.preventDefault(); openExamples(); } })),
          // (1.12.0, H)
          el('div', {}, el('a', { href: '#', class: 'manual-link', text: tr('t.user-manual.91222f', 'User manual', '取扱説明書'), onclick: (e) => { e.preventDefault(); openManual(''); } }))),
        el('div', { class: 'card', html: tr(
          // ((2.0.0, group 6, the review of 12-07) QCalc itself collects nothing; AR measuring uses Google Play Services for AR under Google's policy)
          't.privacy-qcalc-itself.5b57cd', '<b>Privacy</b><br>QCalc itself collects no personal data and sends nothing anywhere. Only when you use AR measuring, Google Play Services for AR handles data under Google’s privacy policy (below). QCalc uses the internet only to download exchange rates (from three sources such as the European Central Bank), and sends no information about you then either. The history and the settings are kept on your device and are never sent to the developer.',
          '<b>プライバシー</b><br>QCalc 自体は個人情報を集めず、どこにも送りません。AR 計測を使うときだけ、Google Play Services for AR が Google のプライバシーポリシーに従ってデータを扱います（下記）。QCalc がインターネットを使うのは為替レートの取得（欧州中央銀行など 3 か所からのダウンロード）だけで、そのときもあなたの情報は送りません。計算の履歴や設定は端末の中に保存し、開発者に送ることはありません。') },
          // ((2.0.0, item 33) AR measuring: Google's rules for apps with ARCore (the notice, also in the tool) and what Google collects then
          el('div', { class: 'muted ar-about', style: 'font-size:13px;margin-top:6px', text: tr('t.ar-measuring-only-when-you.c896f8', 'AR measuring (only when you use it) runs on Google Play Services for AR (ARCore), which is provided by Google and governed by the Google Privacy Policy; Google may collect information about the device and how ARCore is used. The camera is used only while measuring; QCalc does not save or send the pictures.', 'AR 計測（使うときだけ）は Google Play Services for AR（ARCore）で動きます。Google が提供し、Google のプライバシーポリシーが適用されます。このとき Google が、端末の情報や ARCore の使われ方を集めることがあります。カメラは測っている間だけ使い、QCalc は画像を保存も送信もしません。') }),
          el('div', { style: 'margin-top:6px' }, el('a', { href: '#', text: tr('t.privacy-policy.7ceacd', 'Privacy policy', 'プライバシーポリシー'), onclick: (e) => { e.preventDefault(); openUrl(PRIVACY_URL); } })),
          // the terms of use: shown when they have been read by a lawyer (TERMS_READY, A7)
          TERMS_READY ? el('div', {}, el('a', { href: '#', text: tr('t.terms-of-use.8a069e', 'Terms of use', '利用規約'), onclick: (e) => { e.preventDefault(); openTerms(); } })) : null),
        el('div', { class: 'card' },
          el('div', { text: tr('t.license-gnu-gpl-v2-or-later.78f0e6', 'License: GNU GPL v2 or later (the same as libqalculate)', 'ライセンス：GNU GPL v2 以降（libqalculate と同じ）') }),
          el('div', { class: 'muted', style: 'font-size:13px', text: tr('t.the-calculation-engine-also.3e5a06', 'The calculation engine also contains GMP, MPFR, libxml2 and more. Because MPFR is LGPL v3 or later, the engine as a whole is distributed under the GNU GPL v3 or later.', '計算エンジンには GMP・MPFR・libxml2 なども組み込んでいます。MPFR が LGPL v3 以降のため、エンジン全体は GNU GPL v3 以降の条件で配布しています。') }),
          // ((2.0.0, item 32) the library under the LGPL 2.1 for STEP and IGES files, loaded only for them
          el('div', { class: 'muted', style: 'font-size:13px', text: tr('t.the-cad-tool-reads-step-and.f43bba', 'The CAD tool reads STEP and IGES files with occt-import-js and Open CASCADE Technology (GNU LGPL v2.1), loaded only for those files; their source is given under “Open source licenses”.', 'CAD の道具は、STEP・IGES ファイルを occt-import-js と Open CASCADE Technology（GNU LGPL v2.1）で読みます（そのファイルを開いたときだけ読み込みます）。ソースの入手先は「オープンソースライセンス」にあります。') }),
          // ((2.1.0, feature/cas-giac) Giac, a program of its own under the GPL v3
          el('div', { class: 'muted', style: 'font-size:13px', text: tr('t.the-symbolic-calculations.3fa5e6', 'The symbolic calculations (integrals, limits and sums the engine cannot work out, eigenvalues, Laplace transforms…) are done by Giac (GNU GPL v3 or later), a program of its own beside the engine; its source is given under “Open source licenses”.', '記号計算（エンジンが求められない積分・極限・和、固有値、ラプラス変換など）は、エンジンとは別のプログラムの Giac（GNU GPL v3 以降）が行います。ソースの入手先は「オープンソースライセンス」にあります。') }),
          el('div', { style: 'margin-top:6px' }, el('a', { href: '#', text: tr('t.open-source-licenses.6d319d', 'Open source licenses', 'オープンソースライセンス'), onclick: (e) => { e.preventDefault(); openLicenses(); } })),
          // ((2.1.0, feature/tech-status) what QCalc is built with and what this phone lets it use
          el('div', {}, el('a', { href: '#', class: 'tech-link', text: tr('t.technologies-in-use.c5bef2', 'Technologies in use', '使っている技術'), onclick: (e) => { e.preventDefault(); openTech(); } })),
          el('div', {}, el('a', { href: '#', text: tr('t.qcalc-source-code-github.43c3c4', 'QCalc source code (GitHub)', 'QCalc のソースコード（GitHub）'), onclick: (e) => { e.preventDefault(); openUrl(SOURCE_URL); } })),
          el('div', {}, el('a', { href: '#', text: tr('t.qalculate-website.b01101', 'Qalculate! website', 'Qalculate! 公式サイト'), onclick: (e) => { e.preventDefault(); openUrl('https://qalculate.github.io/'); } })))
      );
    });
    return p;
  }
  // The license texts (licenses.js, made by make-licenses.py) are loaded only when this panel opens.
  function loadLicenses() {
    return new Promise((resolve, reject) => {
      if (window.QCALC_LICENSES) { resolve(window.QCALC_LICENSES); return; }
      const s = document.createElement('script');
      s.src = 'licenses.js';
      s.onload = () => (window.QCALC_LICENSES ? resolve(window.QCALC_LICENSES) : reject(new Error('licenses')));
      s.onerror = () => { s.remove(); reject(new Error('licenses')); };
      document.head.append(s);
    });
  }
  function openLicenses() {
    return panel('licenses', tr('t.open-source-licenses.6d319d', 'Open source licenses', 'オープンソースライセンス'), (p) => {
      QC.listing(p.body, { wait: tr('t.loading.33ce41', 'Loading…', '読み込み中…'), failed: tr('t.could-not-load-the-license.b1c6a2', 'Could not load the license texts.', 'ライセンス文を読み込めませんでした。'), again: tr('t.try-again.042c86', 'Try again', 'もう一度読み込む') }, loadLicenses, (L) => {
        const made = [];
        made.push(el('div', { class: 'card', text: tr('t.qcalc-contains-the-following.d59c4f', 'QCalc contains the following open source software. Tap an item under a name to read the full license text. The complete source code of QCalc and of its calculation engine is published on GitHub.', 'QCalc には、次のオープンソースソフトウェアが含まれています。各ソフトウェアのライセンス全文は、名前の下の項目をタップすると表示されます。QCalc と計算エンジンの完全なソースコードは GitHub で公開しています。') }));
        for (const c of L.components) {
          const card = el('div', { class: 'card lic' },
            el('div', { style: 'font-weight:700', text: c.name + (c.version ? ' ' + ((JA && c.version_ja) || c.version) : '') }),
            el('div', { class: 'muted', text: (JA && c.license_ja) || c.license }),
            c.copyright ? el('div', { class: 'muted', style: 'font-size:12px', text: c.copyright }) : null,
            // ((2.0.0, item 32) how a library under the LGPL is used and where its source is: occt-import-js and Open CASCADE)
            c.source ? el('div', { class: 'muted lic-src', style: 'font-size:12px', text: (JA && c.source_ja) || c.source }) : null,
            c.url ? el('div', { style: 'font-size:13px' }, el('a', { href: '#', text: c.url, onclick: (e) => { e.preventDefault(); openUrl(c.url); } })) : null);
          for (const t of c.texts) {
            const pre = el('pre', { class: 'lic-text' });
            const d = el('details', {}, el('summary', { text: (JA && L.titles_ja && L.titles_ja[t]) || L.titles[t] }), pre);
            d.addEventListener('toggle', () => { if (d.open && !pre.textContent) pre.textContent = L.texts[t]; });
            card.append(d);
          }
          made.push(card);
        }
        return made;
      });
    });
  }

