  // ---------------------------------------------------------------- Pro
  // QCalc Pro is a one-time purchase in Google Play. It unlocks a precision above
  // FREE_MAX_PRECISION digits, 3D graphs, the color themes and exporting the history (and the Pro
  // features of later versions). The app reports the state with QalcNative.proInfo():
  //   billing  'play'   Pro can be bought in Google Play
  //            'debug'  a test build: Pro is unlocked (it can be locked for testing in the Pro panel)
  //            'none'   a build without Google Play Billing: Pro cannot be bought, so nothing is locked
  //   pro      true when Pro is unlocked; legacy: unlocked because QCalc was used before Pro began
  //   price    the price from Google Play ("¥600"); state 'pending' while a payment is processed
  // The highest precision is the engine's limit (MAX_PRECISION in qalc-engine.cc).
  const MAX_PRECISION = 200000, FREE_MAX_PRECISION = 1000;
  let PRO = readPro();
  function readPro() {
    let o = null;
    try {
      if (window.QalcNative && QalcNative.proInfo) o = JSON.parse(QalcNative.proInfo());
      else if (window.QalcDev && QalcDev.proInfo) o = QalcDev.proInfo();
    } catch (e) { o = null; }
    return o && typeof o === 'object' ? o : { billing: 'none' };
  }
  function proOffered() { return PRO.billing === 'play' || PRO.billing === 'debug'; }
  function hasPro() { return !proOffered() || PRO.pro === true; }
  // ((1.22.0, the owner's choice of 12-06) the small "QCalc" in the pictures shared: until 1.21 the pictures of those with QCalc Pro had
  // none. So on a phone of an earlier version (settings or a history saved) that has Pro at the first start of 1.22, the setting starts
  // off, so that the pictures look as before; it is decided and saved once (qalc.mark122), and what is set afterwards stays. Without Pro,
  // and for a new user, it starts on (the default). A phone that already has the setting saved (a test build of 1.22) keeps it
  {
    if (store.get('qalc.mark122', null) === null) {
      const saved = store.get('qalc.settings', null);
      const earlier = saved !== null || store.get('qalc.history', null) !== null;
      const off = earlier && hasPro() && !(saved && own(saved, 'share_mark'));
      if (off) { S.share_mark = false; lastSaved.share_mark = false; store.persist('qalc.settings', S); }
      store.persist('qalc.mark122', off ? 'off' : 'on');
    }
  }
  // Which features need QCalc Pro: 'free' or 'pro' (proGate asks for Pro where a 'pro' key is used,
  // and the Pro panel lists it, PRO_INFO). Decided by the author for 1.12.0 (2026-11-19):
  // - Free: what is for learning and for everyday calculations. The calculator and its usability
  //   (Tools, the lists, the number format, the language, touch, reading out, large screens, the
  //   history's search, pins, notes and sums, the memory keys, the card of what is new), the
  //   everyday tools with their tables shown, conversion, the widget, tile and shortcuts,
  //   statistics, the solids of revolution and cross sections with their 2D pictures (mirror, disks
  //   and shells) and the theorem of Pappus. Sharing a picture with a small "QCalc" in a corner (D4)
  //   and the first calculation note (D5) will be free too.
  // - Pro: the features for work. As before the 3D graph (also "View in 3D" and the solid growing in
  //   3D), more than 1000 digits, the colour themes and exporting the history; now also saving the
  //   tables as CSV files ('tables': the loan and savings tables of C1, the quick-reference tables of
  //   D1; showing the C1 tables stays free); the heads of tanks (hemispherical, semi-elliptical,
  //   dished) and the quick-reference tables of tanks ('tank_heads', D1; the flat-ended tanks of
  //   1.11.0 stay free); a solid from a profile ('profile', D2). Still to come, each with its own
  //   key: STL files (D3), GIFs, pictures without the mark and in a higher resolution (D4), the
  //   second and later notes and exporting them (D5).
  // - A feature that was once free is never made Pro: the keys of 1.11.0 stay 'free'.
  // Those who used QCalc before Pro began have Pro for free (Pro.java); this does not change it.
  const PRO_GATES = {
    enclosed: 'free',      // the area enclosed by curves (1.10)
    tanks: 'free',         // the volume of liquid in tanks with flat ends (1.10)
    revolution: 'free',    // solids of revolution in the 2D graph (1.10; the 3D view is the 3D graph: Pro)
    regions: 'free',       // volumes of regions (1.10)
    sections: 'free',      // the volume from measured values (1.11)
    history_tools: 'free', // the history: search, pin, notes, sum of lines (1.12 A5)
    memkeys: 'free',       // the memory keys (1.12 A5)
    cross_sections: 'free', // solids with known cross sections, in 2D with the volume (1.12 B1; the 3D view: Pro)
    rev_lines: 'free',     // the lines of the method in 2D and the theorem of Pappus (1.12 B2; the angle in 3D: Pro)
    everyday: 'free',      // the everyday tools with their tables shown (1.12 C1)
    tables: 'pro',         // saving the tables as CSV files (1.12 C1, D1): Pro, as exporting the history
    convert: 'free',       // the conversion of units and currencies (1.12 C2)
    quick: 'free',         // the widget, the tile and the shortcuts of the icon (1.12 C3)
    stats: 'free',         // statistics: one or two columns, regression, the graph (1.12 C4)
    tank_heads: 'pro',     // the heads of tanks (hemispherical, semi-elliptical, dished) and the quick-reference tables of tanks (1.12 D1): Pro (work)
    profile: 'pro',        // a solid from a measured profile: volume, capacity, weight, surface, its table (1.12 D2): Pro (work)
    stl: 'pro',            // the solids saved as STL files for 3D printers (1.12 D3): Pro (work)
    share: 'free',         // sharing a picture of a graph, with a small "QCalc" in the corner (1.12 D4)
    share_pro: 'pro',      // the moving picture (GIF) of the 3D graph and of a slider, and pictures at full resolution (1.12 D4; sliders 1.15): Pro ((1.22.0) the mark is a setting for everyone now)
    sliders3d: 'pro',      // the sliders of the letters in the 3D graph (1.15; in 2D free): Pro
    notes_table: 'pro',    // calculation notes as a table: columns with a formula, totals and averages with units, a CSV file in and out (1.16; the numbers of the lines and "#3" are free): Pro
    trading: 'pro',        // stocks: the maintenance ratio of a margin account, the position size from a stop, the margin interest and lending fees by the day (1.16; the profit and loss, the average cost, the yields and growth, the foreign stocks are free): Pro, the tools of a trader on margin
    stats_fit: 'pro',      // statistics: choosing a curve other than the line for two columns (degree 2 to 4, exponential, power, log) with its prediction and graph (1.16; the line, the distributions, the histogram, the box plot, reading a CSV file, and the formulas and R² of the curves under "More" as in 1.15 are free): Pro
    physics_own: 'pro',    // physics formulas: your own formulas saved in the list (1.18 ②; the 46 formulas and using a formula of your own once are free): Pro
    practice_print: 'pro', // practice problems: 10 problems and their answers printed for a class, or saved as a PDF (1.18 ⑤; practising, hints, steps and the problems asked again are free): Pro
    rpn: 'pro',            // ((1.22.0, 7) RPN: Pro as proposed (work: the habit of the HP calculators of engineers and finance) — the owner's choice
    prog: 'free',          // ((1.22.0, 6) the programmer's page of keys (Bits) and its band: free for now, as study (Information, IT exams) — the owner's choice
    ar: 'free',            // ((2.0.0, item 33) AR measuring: the distance between 2 points and a height: free (proposal: always free)
    ar_work: 'pro',        // ((2.0.0, item 33) AR measuring of a floor's area and of a box (its volume and weight): Pro (work: rooms, parcels,
                           // stock), as proposed — the owner's choice of 12-07 23:58, before 2.0.0 is out; the distance and the height stay free
    prac_many: 'pro',      // ((2.0.0, put off before: the request of 12-07 15:00) the practical calculations of IT (item 23): more than 10 lines at
                           // once (addresses, networks, times): Pro, as proposed — the owner's choice of 12-07 23:58; up to 10 lines stay free
    cad: 'pro',            // ((2.0.0, group 4) the CAD tool: DXF, SVG, STL, OBJ and PLY read, cut and measured: Pro, tried once for free as 3D is (the owner's spec; cadOk)
    notes: 'pro'           // calculation notes: the second memo and more, and saving them as text or CSV (1.12 D5): Pro; the first memo, copying and sharing it are free
  };
  // the test page only (dev.js): a gate can be set to 'pro' to try the Pro sheet (qalc.dev.gates)
  try { if (window.QalcDev && !window.QalcNative) Object.assign(PRO_GATES, JSON.parse(localStorage.getItem('qalc.dev.gates') || '{}')); } catch (e) { }
  function proGate(k) {
    if (PRO_GATES[k] !== 'pro' || hasPro()) return true;
    const info = PRO_INFO()[k];
    proPrompt(info ? trf('t.is-a-qcalc-pro-feature.e851c6', '{0} is a QCalc Pro feature', '{0}は QCalc Pro の機能です', info[1]) : tr('t.this-is-a-qcalc-pro-feature.934428', 'This is a QCalc Pro feature', 'これは QCalc Pro の機能です'), k);
    return false;
  }
  function maxPrecision() { return hasPro() ? MAX_PRECISION : FREE_MAX_PRECISION; }
  // ---- 3D once for free (feature/ratings, the author's decision of 2026-11-22). Who has no Pro, in a build that sells
  // it, can open a 3D view once: the graph's 3D, "⟳ 3D" of a solid, "View in 3D" of the shapes and of a solid from a
  // profile, the sphere. It says so when it opens (a line above the graph, and a toast), and when that 3D view is closed
  // (back to 2D, back to the tool, the graph closed) the trial is over and the Pro sheet follows, with its photo and
  // line, as for any locked feature. Only looking at the 3D view: GIF, STL, pictures without the mark and the other Pro
  // features keep their own gates. Whether it was used is kept on this phone only (qalc.try3d: the day; installing
  // again may give it again). The test builds reset it in the Pro panel.
  const TRY3D = { on: false, used: false };
  const TRYCAD = { on: false }; // ((2.0.0) the free trial of the CAD tool (cadOk, below): its models may be seen in 3D while it lasts
  function try3dLeft() {
    if (!proOffered() || hasPro() || TRY3D.on) return false;
    return !store.get('qalc.try3d', '');
  }
  function can3d() { return hasPro() || TRY3D.on || (TRYCAD.on && !!(Q3.model && Q3.model.k === 'cad')); }
  // (a door that opens the 3D view only after more work, which may still fail: whether it may open)
  function may3d() { return can3d() || try3dLeft(); }
  // a door into the 3D view: true when it may open now (Pro, the trial going on, or the trial starting here)
  function open3dOk(what) {
    if (can3d()) return true;
    if (try3dLeft()) { startTry3d(); return true; }
    proPrompt(what, '3d');
    return false;
  }
  function startTry3d() {
    TRY3D.on = true; TRY3D.used = true;
    store.persist('qalc.try3d', QalcCore.clock.localDay(clock.date()));
    showTry3d();
    setTimeout(() => toast(tr('t.a-free-trial-of-3d-once-only.b81074', 'A free trial of 3D, once only. It ends when you close the 3D view.', '1 回だけの無料のお試しです。3D を閉じると終わります'), 6000), 300);
  }
  // the 3D view of the trial was closed: the trial is over, and the Pro sheet follows
  function endTry3d() {
    if (!TRY3D.on) return false;
    TRY3D.on = false;
    showTry3d();
    setTimeout(() => proPrompt(tr('t.the-free-trial-of-3d-is-over.da8079', 'The free trial of 3D is over. 3D graphs are a QCalc Pro feature', '3D のお試しは終わりました。3D グラフは QCalc Pro の機能です'), '3d'), 400);
    return true;
  }
  function showTry3d() { if (Q3.tryRow) Q3.tryRow.hidden = !TRY3D.on; }
  // ((2.0.0, group 4) the CAD tool once for free, as 3D (the owner's spec: CAD の取り込みと計測は Pro、3D と同じく 1 回だけ無料で試せる). Who has
  // no Pro, in a build that sells it, can open the tool once: it says so when it opens (a toast, and a line at the top of the tool), the 3D
  // view of its models is part of it, and when the tool is closed the trial is over and the Pro sheet follows. Kept on this phone only
  // (qalc.trycad: the day). CSV files and the notes as a table keep their own gates.
  function trycadLeft() { return proOffered() && !hasPro() && !TRYCAD.on && !store.get('qalc.trycad', ''); }
  // ((2.0.0, the review of 12-07 14:38, 2) the trial going on, kept with the time (qalc.trycadon): the page may be loaded again while the
  // phone's file picker is open (the activity made again); the file that comes then within 30 minutes reopens the tool, and the trial goes
  // on until the tool is closed. Nothing else starts it again)
  const trycadMark = () => store.persist('qalc.trycadon', clock.now());
  function trycadWasOn() { const t = Number(store.get('qalc.trycadon', 0)) || 0; return t > 0 && clock.now() - t < 1800000; }
  function cadOk() {
    if (hasPro() || TRYCAD.on) return true;
    if (trycadLeft()) {
      TRYCAD.on = true;
      store.persist('qalc.trycad', QalcCore.clock.localDay(clock.date()));
      trycadMark();
      setTimeout(() => toast(tr('t.a-free-trial-of-the-cad-tool.472749', 'A free trial of the CAD tool, once only. It ends when you close the tool.', 'CAD の道具の 1 回だけの無料のお試しです。道具を閉じると終わります'), 6000), 300);
      return true;
    }
    proPrompt(trf('t.is-a-qcalc-pro-feature.e851c6', '{0} is a QCalc Pro feature', '{0}は QCalc Pro の機能です', PRO_INFO().cad[1]), 'cad');
    return false;
  }
  function endTrycad() {
    if (!TRYCAD.on) return;
    TRYCAD.on = false;
    store.persist('qalc.trycadon', 0);
    setTimeout(() => proPrompt(tr('t.the-free-trial-of-the-cad.b3ec18', 'The free trial of the CAD tool is over. Opening and measuring CAD files is a QCalc Pro feature', 'CAD の道具のお試しは終わりました。CAD ファイルを開いて測るのは QCalc Pro の機能です'), 'cad'), 400);
  }
  // the 3D view was left (back to 2D, the graph closed): the end of a trial; with Pro, after a look of 10 s or more, a
  // moment for the review sheet (In-App Review, below)
  function left3d() {
    const t = Q3.shownAt || 0;
    Q3.shownAt = 0;
    if (endTry3d()) return;
    if (t && clock.now() - t >= 10000) reviewMoment('3d');
  }

  // ---- In-App Review (feature/ratings, the author's decision of 2026-11-22): Google Play's own review sheet, with the
  // Play In-App Review Library, which only the build for Google Play has (PlayReview.java, QalcNative.reviewAvailable;
  // the build without billing has neither). Asked for only when all of these hold (decided on 2026-11-21; 1 and 2 changed in
  // feature/retention-2612, the owner's request of 12-16: few kept QCalc 7 days and none was asked, so "kept using" is now days of use):
  //   1. installed 2 days ago or more (Android's time of the first installation; else the first start counted here)
  //   2. used on 2 different days or more, with 3 successes or more (an answer without an error, or a moment of 4 below; until
  //      12-16: opened 5 times, 30 minutes apart). (ChatGPT's proposal of 12-16, adopted: the successes too, not only the days)
  //   3. no error just before: no engine error or timeout and no error of the page in this session, the last
  //      calculation not an error, "Send a bug report or an idea" not opened in the last 7 days
  //   4. right after something worked: a 3D view looked at for 10 s or more and closed, a tool's result kept in the
  //      history, copied, shared or saved; (1.17.0, item 2 of the list, the owner's choice of 11-29 00:30) an answer of the
  //      history copied, lines selected copied (as text or a table) or sent on (⋯), the 5th answer of a day without an
  //      error, a next step used
  //   5. 30 days or more since it was last asked for (and at most 3 times in 365 days); not for 180 days after "Rate on
  //      Google Play"
  // Never in the session of the free 3D trial, in the first minute after the start, within a minute after the Pro
  // sheet, or while a sheet is open. No question first ("Do you like QCalc?"): Google's rules forbid asking only the
  // happy ones. Google Play decides whether the sheet is shown (and may not show it, by its own limits); the app learns
  // nothing (no stars, no text, not even whether it was shown), so nothing is shown as an error. What is counted is
  // kept on this phone only (qalc.review: first, opens, last, asked, rated, report). The test builds never ask by
  // themselves: the Pro panel has "Ask for the review sheet now", which ignores the conditions.
  const DAY_MS = 86400000;
  const REVIEW = { at: clock.now(), err: false, calcErr: false, proAt: 0, test: false };
  function reviewApi() {
    try { if (window.QalcNative && QalcNative.reviewAvailable) return QalcNative.reviewAvailable() ? QalcNative : null; } catch (e) { return null; }
    return window.QalcDev && QalcDev.requestReview ? QalcDev : null;
  }
  function reviewRec() { const r = store.get('qalc.review', null); return r && typeof r === 'object' ? r : {}; }
  (function countStart() {
    const r = reviewRec(), now = clock.now();
    if (!r.first) r.first = now;
    if (!r.last || now - r.last >= 30 * 60000 || now < r.last) { r.opens = (Number(r.opens) || 0) + 1; r.last = now; }
    store.persist('qalc.review', r);
  })();
  window.addEventListener('error', () => { REVIEW.err = true; });
  function installTime() {
    let t = 0;
    try { if (window.QalcNative && QalcNative.installTime) t = Number(QalcNative.installTime()) || 0; } catch (e) { t = 0; }
    try { if (!t && window.QalcDev && QalcDev.installTime) t = Number(QalcDev.installTime()) || 0; } catch (e) { t = 0; }
    return t;
  }
  // why the sheet may not be asked for now ('' when it may): for the tests and the Pro panel of the test builds
  function reviewWhy(now) {
    now = now || clock.now();
    const r = reviewRec(), since = installTime() || r.first || now;
    // ((2.2.1, G1 of handoff/growth-1221, D-088) 1 day since the install, not 2, with 2 days of use and 3 successes; or 10 successes,
    // also on the first day (one long first use). In 28 days of Play Console (12-21) 4 of 48 phones still used QCalc 7 days later, and
    // 2 days kept almost everyone from being asked; QCalc had 1 rating. Google Play's rules stay: after the app has worked, never
    // before the first use, Google Play keeps its own limit, no question before the sheet)
    const good = Number(r.good) || 0, many = good >= 10;
    if (now - since < DAY_MS && !many) return 'days';
    if (!many && ((Array.isArray(r.useDays) ? r.useDays.length : 0) < 2 || good < 3)) return 'use';
    if (REVIEW.err || REVIEW.calcErr) return 'error';
    if (r.report && now - r.report < 7 * DAY_MS) return 'report';
    const asked = (r.asked || []).filter((t) => now - t < 365 * DAY_MS);
    if (asked.length && now - asked[asked.length - 1] < 30 * DAY_MS) return 'month';
    if (asked.length >= 3) return 'year';
    if (r.rated && now - r.rated < 180 * DAY_MS) return 'rated';
    if (TRY3D.used) return 'trial';
    if (now - REVIEW.at < 60000) return 'start';
    if (REVIEW.proAt && now - REVIEW.proAt < 60000) return 'pro';
    if ($('#sheet').classList.contains('open')) return 'sheet';
    return '';
  }
  // something has just worked: ask for the sheet, a moment later, if everything above holds
  function reviewMoment(kind) {
    // (a moment that worked is a success of its day: a tool's result kept, copied…; the 5th answer was counted by countGoodAnswer)
    if (kind !== 'fifth' && kind !== 'tenth') { const r = reviewRec(); noteUse(r); store.persist('qalc.review', r); }
    if (!reviewApi() || (window.QalcNative && PRO.billing === 'debug')) return;
    setTimeout(() => { const api = reviewApi(); if (api && !reviewWhy()) askReview(api, kind); }, 1500);
  }
  function askReview(api, kind) {
    const r = reviewRec(), now = clock.now();
    r.asked = (r.asked || []).filter((t) => now - t < 365 * DAY_MS).concat([now]);
    store.persist('qalc.review', r);
    try { api.requestReview(kind || ''); } catch (e) { }
  }
  function reviewNote(k) { const r = reviewRec(); r[k] = clock.now(); store.persist('qalc.review', r); }
  // ((1.17.0, item 2 of the list, the owner's choice of 11-29 00:30) the answers of a day without an error: the 10th is a moment
  // that worked, for the review (until then only the 3D view and the results of the tools were: who uses the calculator alone
  // was never asked). Kept with the rest (qalc.review: day, eqs)
  // ((feature/retention-2612, 12-16) the 5th of a day (it was the 10th: few reached it), and a success: its day among the days of use
  // (the last 30, each once) and one more success (qalc.review: useDays, good))
  function noteUse(r) {
    const day = clock.date().toDateString();
    r.useDays = (Array.isArray(r.useDays) ? r.useDays.filter((d) => d !== day) : []).concat([day]).slice(-30);
    r.good = (Number(r.good) || 0) + 1;
  }
  function countGoodAnswer() {
    const r = reviewRec(), day = clock.date().toDateString();
    if (r.day !== day) { r.day = day; r.eqs = 0; }
    r.eqs = (Number(r.eqs) || 0) + 1;
    noteUse(r);
    store.persist('qalc.review', r);
    if (r.eqs === 5) reviewMoment('fifth');
    else if (r.eqs === 10) reviewMoment('tenth'); // ((2.2.1, G1) the 10 successes of one long first day reach the sheet
  }
  // the app reports the end of a request (only the test button says anything about it)
  function reviewDone(ev) {
    if (!REVIEW.test) return;
    REVIEW.test = false;
    toast(ev.state === 'done' ? tr('t.google-play-went-through-the.3ffe96', 'Google Play went through the request (it decides whether the sheet is shown)', 'Google Play が要求を処理しました（シートを出すかは Google Play が決めます）')
      : ev.state === 'none' ? tr('t.this-build-has-no-in-app.36fc9b', 'This build has no in-app review (the build for Google Play has it)', 'このビルドにはアプリ内レビューがありません（Google Play 版にあります）')
        : tr('t.google-play-did-not-take-the.369b52', 'Google Play did not take the request (as when the app is not installed from Google Play)', 'Google Play は要求を受けませんでした（Google Play から入れていないときなど）'), 6000);
  }
  // (1.16.0, the review of 11-24, C3) "… to mi" with one unit: the result in that unit as a decimal (≈ 3.106 86 mi), not split into
  // mixed units (3 mi + 188 yd + 2.39 in), as the converter gives it
  const TO_ONE = { test: (e) => { const a = /to|→|->/i.test(e) ? QalcCore.asks.asked(e) : null; return !!a && a.tree.k === 'to' && /^[\p{L}°µΩ'"][\p{L}\p{N}°µΩ²³⁴/·⋅^_'"]*$/u.test(a.tree.to.trim()); } }; // regex-ok: the name of a unit, not an expression
  // (1.16.0, fix/result-forms, the review of 11-24 (4), V1) an expression of decimal numbers only (123456.789, 2.5, 0.1 + 0.2,
  // 1.5 × 2.25): decimals, not fractions, when the setting is automatic (until then 123456.789 = 123,456 + 789/1000 and
  // 0.5 = 1/2); a fraction is the next step "As a fraction"
  const DEC_ONLY = /^[\s\d.+\-−×*^()]+$/;
  const decimalsOnly = (expr) => S.fraction === 'auto' && DEC_ONLY.test(String(expr || '')) && /\d\.\d/.test(String(expr || ''));
  // ((2.3.1, D-196) 1 ÷ 3 with its fraction, as 2/6 and 1/3 + 1/4: the engine is asked for it as a value (told, page/app/0030), and the forms are chosen by the same rules, plainerForms)
  const withFraction = (expr, o) => (o.fraction === 'auto' && o.approx === 'auto' && o.base === 10 && QalcCore.asks.endless(String(expr || '')) ? Object.assign(o, { told: true }) : o);
  const optsFor = (expr, base) => {
    const o = TO_ONE.test(String(expr || '')) ? Object.assign(base || engineOpts.shown(), { mixed_units: false }) : base || engineOpts.shown();
    return decimalsOnly(expr) ? Object.assign(o, { fraction: 'decimal' }) : withFraction(expr, o);
  };
  // (V2, V3) the forms of an answer: a fraction with a denominator of 5 digits or more is not the first form, its decimal is
  // (2^−20 ≈ 0.000000954; 1/1048576 is the next step "As a fraction"); at most two forms (10/4 = 5/2 = 2.5, not 5/2 = 2 + 1/2 = 2.5)
  // (1.16.0, the review of 11-24 (6), W1) the notes of the reading of the expression (the order of the arguments) go with its messages
  function addNotes(r, notes) {
    if (r && r.ok && notes && notes.length) r.messages = notes.map((text) => ({ type: 'warning', text })).concat(r.messages || []);
    return r;
  }
  // ((2.1.0, feature/defint-exact, D-029) a definite integral or a sum, the expressions that = asks Giac for an exact form
  // (casApproxOnly): its own exact form beside the decimal, also with a denominator of 5 digits or more (∫₀¹ x⁸·ln(1 + x) dx =
  // (2/9)·ln 2 − 1879/22680 ≈ …); a form with a number of 13 digits or more stays only a decimal, as Giac's (Σ 1/n², 1 … 30)
  const exactBeside = (expr, form) => {
    const e = String(expr || '');
    return QalcCore.asks.calls(e, 'integrate', 'sum').length > 0 && !QalcCore.asks.asked(e).decimal && !/\d{13,}/.test(form);
  };
  function plainerForms(r, expr) {
    // (W6) "limit() is incomplete and unreliable" with every limit, also a right one (limit(sin(x)/x, 0) = 1): not said when the
    // answer is a number (a limit not found is said as such: undoneMessage)
    if (r && r.ok && r.result) Object.assign(r, QalcCore.value.plainAnswer(String(expr || ''), QalcCore.answer.doubleRoot(String(r.result), engineOpts.shown().precision), !!r.approx)); // (0 for −0; 1E400001 is not near itself)
    { const said = r && r.ok && QC.equationNote(String(expr || ''), String(r.result || '')); if (said) r.messages = [{ type: 'warning', text: said }].concat(r.messages || []); }
    const all = String((r && r.result) || '');
    if (all && noted(r, 'limit') && /^[−+-]?(?:[\d.]+(?:E[−+-]?\d+)?|∞|\(\+∞\)|e|π)$/.test(lastForm(all).trim())) r.messages = r.messages.filter((m) => !isNote(m, 'limit'));
    if (!all || r.comparison || S.fraction !== 'auto' || /[\[\]]/.test(all)) return r;
    const parts = all.split(/( = | ≈ )/);
    if (parts.length < 3) return r;
    const forms = parts.filter((x, i) => i % 2 === 0), seps = parts.filter((x, i) => i % 2 === 1);
    const last = forms[forms.length - 1], lastSep = seps[seps.length - 1];
    if (/\d\s*\/\s*\d{5,}/.test(forms[0]) && !/\//.test(last) && !exactBeside(expr, forms[0])) {
      r.result = last;
      if (lastSep === ' ≈ ') r.approx = true;
      r.plainer = true; // ((2.1.0, feature/cas-rules) the exact form was there, only not shown: casApproxOnly
    } else if (forms.length > 2) r.result = forms[0] + lastSep + last;
    return r;
  }
  function engineOpts() {
    return {
      angle: S.angle, approx: S.approx, fraction: S.fraction, precision: Math.min(Number(S.precision) || DEFAULTS.precision, maxPrecision()), // num-ok: count
      max_decimals: Number(S.max_decimals), base: Number(S.base), notation: S.notation, units: S.units,
      mixed_units: !!S.mixed_units, complex: S.complex, grouping: false, structuring: S.structuring // (1.15.0: the groups of digits are made when shown, groupText)
    };
  }
  // ((2.2.1, M4-6) the settings of a value the page takes further (statistics, crossing points, the pieces of an area, a rate, a size
  // checked …): every decimal place, whatever "Maximum decimal places" shows. Until then, with 2 places, 1/300 was 0 in the statistics and
  // the rate of the won 0. (core/tools/ratchet.mjs, looseOpts)
  // ((2.2.1, GR-9) and in a form the page can read, whatever the calculator shows: base 10, plain numbers, decimals where an approximate
  // value is asked. With "As a fraction" the range 0.5 … 2.5 came as [1/2 5/2], in base 16 as [0x0.8 0x2.8]: no number was read, and the
  // area of x − 1 was 1 instead of 1.25, not cut at 1. What is asked by name in "more" stays)
  engineOpts.value = (...more) => {
    const own = engineOpts(), o = Object.assign({}, own, { max_decimals: -1, base: 10, notation: 'auto', fraction: '' }, ...more);
    if (!o.fraction) o.fraction = o.approx === 'approx' || own.fraction === 'decimal' ? 'decimal' : 'auto';
    return o;
  };
  // ((2.2.1, refactor/engine-opts-221, D-126) what a request is for is said by its name; engineOpts() itself is only used here (core/tools/ratchet.mjs,
  // bareOpts: 0):
  //   engineOpts.value({ … })   a value taken further: every decimal place, base 10, plain numbers
  //   engineOpts.tool({ … })    the answer of a tool with digits of its own (digitsText): every decimal place, the rest as the calculator shows it
  //   engineOpts.shown({ … })   as the calculator shows it, with its decimal places: a line, or an answer that is only read on the screen; in a
  //                             request that is not a line, with "// shown-only: <why>" on the line
  // Until then a tool that forgot max_decimals: -1 gave 0 m² for a circle of the radius 0.3 m with 0 decimal places (SH-1; OF-1, CV-4, HL-2)
  engineOpts.shown = (...more) => Object.assign(engineOpts(), ...more);
  engineOpts.withFraction = withFraction; // (for the other parts: a name less that they take from this one)
  engineOpts.line = optsFor; engineOpts.forms = plainerForms; // (an answer in the forms of the field, for the notes)
  engineOpts.tool = (...more) => Object.assign(engineOpts(), { max_decimals: -1 }, ...more);
  // The time limit of a calculation with "=" in seconds (setting "Time limit"). The engine accepts up
  // to one hour (MAX_CALC_TIMEOUT in qalc-engine.cc); the preview always stops after 1.5 s.
  const MIN_TIME_LIMIT = 1, MAX_TIME_LIMIT = 3600, DEFAULT_TIME_LIMIT = 20;
  function timeLimit() {
    return Math.max(MIN_TIME_LIMIT, Math.min(MAX_TIME_LIMIT, Math.round(Number(S.time_limit)) || DEFAULT_TIME_LIMIT));
  }
  const BASE_LABEL = { 10: tr('t.dec.ca3a45', 'DEC', '10 進'), 16: tr('t.hex.887bb1', 'HEX', '16 進'), 2: tr('t.bin.688325', 'BIN', '2 進'), 8: tr('t.oct.aa5816', 'OCT', '8 進'), 12: tr('t.duo.bd84b1', 'DUO', '12 進'), '-1': tr('t.roman.5eedf2', 'ROMAN', 'ローマ') };
  const BASE_NAME = {
    10: tr('t.decimal.45932d', 'decimal', '10 進数'), 16: tr('t.hexadecimal.c3c370', 'hexadecimal', '16 進数'), 2: tr('t.binary.7e57cf', 'binary', '2 進数'), 8: tr('t.octal.8eb277', 'octal', '8 進数'),
    12: tr('t.duodecimal.683509', 'duodecimal', '12 進数'), '-1': tr('t.roman-numerals.36ae8a', 'Roman numerals', 'ローマ数字')
  };

