  // ---- Stocks and investing (1.16.0, feature/trading-tools; the owner's request of 11-24): calculations with what is
  // typed only. No prices are fetched, nothing is advised, no permission or library is needed. Each tool has the note
  // "A calculation for reference, not investment advice" (investLine) with what it assumes. The money is that of the
  // region (MONEY), the shares whole numbers. QCalc Pro ('trading'): the maintenance ratio of a margin account, the
  // position size from a stop and the interest and lending fees by the day (the tools of a trader who trades on margin);
  // the profit and loss, the average cost, the yields and growth and the foreign stocks stay free.
  function investLine(premise) {
    return el('div', { class: 'caution invest-note', role: 'note' }, el('span', { class: 'caution-i', 'aria-hidden': 'true', text: 'ⓘ' }),
      el('span', { class: 'caution-t', text: joinSentences(tr('t.a-calculation-for-reference.5041a9', 'A calculation for reference, not investment advice.', '計算の目安で、投資の助言ではありません。'), premise) }));
  }
  // the digits of the investing screens: money in the smallest unit of the currency, prices and averages with 2 decimals
  // (or those of the currency; a price below 1 at least 3 significant digits), % and ratios with 2
  const INVEST = ['pnl', 'avgcost', 'margin', 'possize', 'yield', 'carry', 'fxstock'];
  const priceAuto = () => ({ m: 'dec', n: Math.max(2, MONEY().dec), zeros: MONEY().dec > 0, least: true });
  const pctAuto = { m: 'dec', n: 2, zeros: true };
  const money = (id, v) => fmtDigits(id, v) + unitWord();
  const signed = (s, v) => (v > 0 ? '+' : '') + s;
  // ((2.2.0, D-060【３】 continued) the same for an exact decimal { m, e }, or a quotient { n, d } of two (fmtDigitsDec), and its sign
  const moneyD = (id, d) => fmtDigitsDec(id, d) + unitWord(), signedD = (s, d) => (d.m > 0n ? '+' : '') + s, HUNDRED = { m: 100n, e: 0 }, ONE = { m: 1n, e: 0 };
  // ((2.2.0, QRF-35, QRF-43) a count of shares from an exact decimal (a whole number), with every digit: 2^53 + 1 shares were 2^53
  const sharesD = (d) => seenExact(groupedNum(decText(d)), decText(d)) + tr('t.x.da39a3', '', ' 株');
  // a money amount rounded down to the smallest unit of the currency, as an expression
  const floorMoneyE = (e) => (MONEY().dec ? `floor((${e}) × ${Math.pow(10, MONEY().dec)}) / ${Math.pow(10, MONEY().dec)}` : `floor(${e})`);
  // an exact decimal { m, e } in an expression: its shortest text in the engine's form ("−1.5")
  /** @param {{ m: bigint, e: number }} d @returns {string} */
  const decExpr = (d) => QalcCore.numbers.exprText(QalcCore.numbers.decText(/** @type {any} */ (d))); // (QC.num's decimals are not branded as the core's Dec)
  // ((2.2.0, D-060【３】) the exact decimals { m, e } of the expressions: a fee, a profit, a tax, the shares worked out from the boxes as
  // they were typed (boxDec), with BigInt, and written as one number (decExpr) where exprNum wrote 12 digits of the JavaScript number.
  // n / d (d above 0, none: 1) rounded down to the smallest unit of the money: floorMoney exactly
  const D0 = { m: 0n, e: 0 }, decAbs = (d) => (d.m < 0n ? decNeg(d) : d), decPct = (d) => decMul(d, { m: 1n, e: -2 });
  // (and ⌊n / d⌋, a whole number: d above 0)
  const decFrac = (n, d) => { const sh = n.e - d.e; return QalcCore.numbers.frac(sh >= 0 ? n.m * 10n ** BigInt(sh) : n.m, d.m * (sh < 0 ? 10n ** BigInt(-sh) : 1n)); };
  const floorMoneyDec = (n, d) => ({ m: QalcCore.numbers.roundExact(decFrac(n, d || { m: 1n, e: 0 }), 'down', (MONEY().dec ? '0.' + '0'.repeat(MONEY().dec - 1) + '1' : '1')).r, e: -MONEY().dec });
  const floorDivDec = (n, d) => ({ m: QalcCore.numbers.roundExact(decFrac(n, d), 'down', '1').r, e: 0 });
  // a sign and a decimal for an expression: " + 5", " − 5", nothing for 0
  const signedDecE = (d) => (d.m ? (d.m > 0n ? ' + ' : ' − ') + decExpr(decAbs(d)) : '');
  // a fee: an amount (500) or a share of the trade ("0.1%"); { amtD, pctD } or null when it is not a number
  function feeOf(t) {
    const s = String(t || '').trim();
    if (!s) return { amtD: D0, pctD: D0 };
    const d = boxDec(s, FP.fee);
    if (!decIs(d, '>=', 0)) return null;
    // ((2.1.0, fix/pnl-fee, R5-08) 割 is a share of the trade too (read 1割 as 10): it was the amount 10
    // ((2.2.0, D-060【３】) amtD, pctD: the amount and the % as typed (exact decimals), for the expressions
    return /[%％]$|割(?:引き?)?$/.test(s) ? { amtD: D0, pctD: d } : { amtD: d, pctD: D0 };
  }
  // ((2.1.0, fix/int-fields, B-10 R5-07) a count (shares, a trading unit): a whole number from 1, exactly as typed. Within 1e-9 of a
  // whole number was taken: "0.0000000001" shares passed (0 shares in the average, 10,000,000,000 a share in the cost of carry), and
  // "100.00000000000001" is the double of 100. (1.5万 is the number 15000)
  // ((2.2.1, NG-708) of the decimal typed, any number of digits: 9007199254740993 shares were "not a whole number", 0.00001万 is not one)
  const shareCount = (d) => decIs(d, '>=', 1) && decWhole(d);

  // ((2.1.0, fix/int-fields, B-10 J5-05, D-038) a % or 割 in a box of a count (people, shares, a trading unit, days): refused with its
  // own message; a box reads 3割 as 30 and 30% as 30 (readAmount, POLICY.any) for the boxes of rates and discounts (人数「3割」 was 30 people)
  const countRatio = (t) => /[%％]|割/.test(String(t == null ? '' : t));
  const countMsg = (label, eg, bad) => ({ msg: trf('t.a-count-such-as-not-a.eff336', '{0}: a count such as {1}, not a percentage', '{0}は {1} のような数で書いてください（% や「割」は使えません）', label, eg), bad });

  // (1) profit and loss with the fees of buying and selling, the tax (20.315 %: Japan's income tax, the special income
  // tax for reconstruction and the resident tax on gains from listed stocks; another rate can be typed) or none (NISA)
  function openPnlTool() {
    return simpleTool('pnl', tr('t.stock-profit-and-loss.806fd9', 'Stock profit and loss', '株の損益と税'), {
      invest: true,
      chips: [[tr('t.1000-1200-100-shares.fc10a1', '1000 → 1200, 100 shares', '1000 円で買い 1200 円で売る・100 株'), { buy: '1000', sell: '1200', n: '100', feeBuy: '', feeSell: '', account: 'taxed' }],
        [tr('t.fees-0-1-tax-free.b770b5', 'Fees 0.1%, tax-free', '手数料 0.1%・NISA'), { buy: '2500', sell: '2350', n: '200', feeBuy: '0.1%', feeSell: '0.1%', account: 'nisa' }]],
      fields: [
        { k: 'buy', read: FP.money, label: tr('t.bought-at-a-share.ea61e9', 'Bought at (per share)', '買値（1 株）'), def: '', ph: tr('t.e-g-1000.422348', 'e.g. 1000', '例：1000') },
        { k: 'sell', read: FP.money, label: tr('t.sold-at-a-share.4b5432', 'Sold at (per share)', '売値（1 株）'), def: '', ph: tr('t.e-g-1200.446472', 'e.g. 1200', '例：1200') },
        { k: 'n', read: FP.shares, label: tr('t.shares.d15dcb', 'Shares', '株数'), def: '', ph: tr('t.e-g-100.f48d83', 'e.g. 100', '例：100') },
        { k: 'feeBuy', read: FP.fee, label: tr('t.fee-when-buying.b58440', 'Fee when buying', '買うときの手数料'), def: '', ph: tr('t.0-500-or-0-1.b8f5f7', '0, 500 or 0.1%', '0、500、0.1%') },
        { k: 'feeSell', read: FP.fee, label: tr('t.fee-when-selling.091c78', 'Fee when selling', '売るときの手数料'), def: '', ph: tr('t.0-500-or-0-1.b8f5f7', '0, 500 or 0.1%', '0、500、0.1%') },
        { k: 'account', label: tr('t.tax.9be70f', 'Tax', '税'), opts: [['taxed', tr('t.taxed.4fb734', 'Taxed', '課税')], ['nisa', tr('t.tax-free-account.05c5ef', 'Tax-free account', '非課税（NISA）')]], def: 'taxed' },
        { k: 'tax', read: FP.rate, label: tr('t.tax-rate.f8e36b', 'Tax rate (%)', '税率（%）'), def: '20.315', ph: '20.315', when: (v) => v.account === 'taxed' }
      ],
      hint: tr('t.profit-sold-bought-shares.9d56df', 'Profit = (sold − bought) × shares − the fees. A fee can be an amount or a % of the trade. The tax is taken from a profit only, rounded down (at 20.315%, the income taxes of 15.315% and the resident tax of 5% each rounded down, as a broker withholds them); "Break-even" is the price at which selling leaves no loss after the fees.', '損益 ＝（売値 − 買値）× 株数 − 手数料。手数料は額でも、売買代金の % でも入れられます。税は利益にだけかかり、1 円未満は切り捨てです（20.315% のときは、証券会社の源泉徴収と同じく、所得税と復興特別所得税の 15.315% と住民税の 5% を別々に切り捨てて足します）。「損益ゼロの売値」は、手数料を引いても損が出ない売値です。'),
      caution: tr('t.the-tax-is-worked-out-on.3cfa5a', 'The tax is worked out on this trade alone (20.315%: Japan\'s rate for listed stocks, its parts of 15.315% and 5% rounded down one by one); losses offset in the year are not taken into account.', '前提：税はこの取引だけで計算します（20.315% は上場株式の税率で、15.315% と 5% を別々に切り捨て）。年間の損益通算は考えません。'),
      run: async (v) => {
        if (!v.buy || !v.sell || !v.n) return { msg: tr('t.enter-the-prices-and-the.dce3ee', 'Enter the prices and the number of shares', '買値・売値・株数を入れてください') };
        const bD = boxDec(v.buy, FP.money), sD = boxDec(v.sell, FP.money), nD = boxDec(v.n, FP.shares), fb = feeOf(v.feeBuy), fs = feeOf(v.feeSell), rateD = v.account === 'taxed' ? boxDec(v.tax, FP.rate) : D0;
        if (!decIs(bD, '>', 0)) return { msg: tr('t.the-price-bought-at-must-be.fa8571', 'The buying price must be a number above 0', '買値は 0 より大きい数にしてください'), bad: 'buy' };
        if (!decIs(sD, '>=', 0)) return { msg: tr('t.the-price-sold-at-must-be-a.a5fc96', 'The selling price must be a number', '売値は数にしてください'), bad: 'sell' };
        if (countRatio(v.n)) return countMsg(tr('t.shares.d15dcb', 'Shares', '株数'), '100', 'n');
        if (!shareCount(nD)) return { msg: tr('t.the-shares-must-be-a-whole.c886d8', 'The number of shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n' };
        if (!fb) return { msg: tr('t.a-fee-is-an-amount-500-or-a.53c657', 'A fee is an amount (500) or a % (0.1%)', '手数料は 500 のような額か、0.1% のような割合にしてください'), bad: 'feeBuy' };
        if (!fs) return { msg: tr('t.a-fee-is-an-amount-500-or-a.53c657', 'A fee is an amount (500) or a % (0.1%)', '手数料は 500 のような額か、0.1% のような割合にしてください'), bad: 'feeSell' };
        // ((2.1.0, fix/pnl-fee, B-10 R5-08) a fee of 100 % of the trade or more: refused (the break-even price divides by 1 − the fee
        // when selling: 100 % gave an empty row, 110 % −1,000); an amount of 100 is another thing and is taken
        if (decIs(fb.pctD, '>=', 100)) return { msg: tr('t.a-fee-in-must-be-below-100.7bee26', 'A fee in % must be below 100%', '割合の手数料は 100% 未満にしてください'), bad: 'feeBuy' };
        if (decIs(fs.pctD, '>=', 100)) return { msg: tr('t.a-fee-in-must-be-below-100.7bee26', 'A fee in % must be below 100%', '割合の手数料は 100% 未満にしてください'), bad: 'feeSell' };
        if (!decIs(rateD, '>=', 0) || !decIs(rateD, '<', 100)) return { msg: tr('t.the-tax-rate-must-be-from-0.316e44', 'The tax rate must be from 0 to 100%', '税率は 0〜100% にしてください'), bad: 'tax' };
        // (1.16.0, the owner's note of 11-24, L2) at 20.315 % the income tax with the special income tax for reconstruction
        // (15.315 %) and the resident tax (5 %) are each rounded down, as a broker withholds them: a profit of 19 yen pays 2, not 3
        // ((2.2.0, QRF-44) the rate of Japan (its two parts, each rounded down) only for 20.315 exactly as typed: 20.315000000000001 was taken
        // for it within 10^-9 (a tax of 2 for 3); the rate shown as typed
        const jp = decCmp(rateD, { m: 20315n, e: -3 }) === 0;
        // ((2.2.0, D-060【３】) the expressions from the boxes as typed; the fees, the profit and the tax worked out as exact decimals
        const bE = boxExpr(v.buy, FP.money), sE = boxExpr(v.sell, FP.money), nE = boxExpr(v.n, FP.shares);
        const feeBD = decAdd(fb.amtD, decMul(decPct(fb.pctD), bD, nD)), feeSD = decAdd(fs.amtD, decMul(decPct(fs.pctD), sD, nD));
        const plD = decAdd(decMul(decAdd(sD, decNeg(bD)), nD), decNeg(feeBD), decNeg(feeSD));
        const taxD = v.account !== 'taxed' || decCmp(plD, D0) <= 0 ? D0 : jp ? decAdd(floorMoneyDec(decMul(plD, { m: 15315n, e: -5 })), floorMoneyDec(decMul(plD, { m: 5n, e: -2 }))) : floorMoneyDec(decMul(plD, decPct(rateD)));
        const plE = `(${sE} − ${bE}) × ${nE}${feeBD.m ? ' − ' + decExpr(feeBD) : ''}${feeSD.m ? ' − ' + decExpr(feeSD) : ''}`;
        // ((2.2.0, D-060【３】 continued) the values shown worked out from the same decimals: what was paid, after tax, the break-even price
        const costD = decAdd(decMul(bD, nD), feeBD), netD = decAdd(plD, decNeg(taxD));
        const beD = { n: decAdd(decMul(bD, nD), feeBD, fs.amtD), d: decMul(nD, decAdd(ONE, decNeg(decPct(fs.pctD)))) };
        // ((2.1.0, I-04) the % of a profit or loss not shown as 0 only when the amount is not shown as 0: a difference of prices worked out in
        // JavaScript can leave a few units of its 16th digit where it is 0)
        const rows = [
          { name: tr('t.profit-or-loss.43e48d', 'Profit or loss', '損益'), small: tr('t.before-tax-after-the-fees.fa3483', 'before tax, after the fees', '税引前・手数料を引いたあと'), value: signedD(moneyD('pnl', plD), plD), expr: plE },
          { name: tr('t.profit-or-loss-in.ead000', 'Profit or loss in %', '損益率'), small: tr('t.of-what-was-paid-with-the.fb8fd7', 'of what was paid (with the fee)', '買った額（手数料込み）に対して'), value: signedD(fmtDigitsDec('pnl', { n: decMul(plD, HUNDRED), d: costD }, pctAuto, null, /[1-9]/.test(fmtDigitsDec('pnl', plD))) + QC.PCT, plD), expr: `(${plE}) / (${bE} × ${nE}${feeBD.m ? ' + ' + decExpr(feeBD) : ''}) to %` }];
        if (v.account === 'taxed') rows.push({ name: tr('t.tax.9be70f', 'Tax', '税'), small: plD.m > 0n ? (jp ? tr('t.15-315-and-5-of-the-profit.36c3b7', '15.315% and 5% of the profit, each rounded down', '利益の 15.315% と 5%（それぞれ切り捨て）') : trf('t.of-the-profit-rounded-down.a1c199', '{0}% of the profit, rounded down', '利益の {0}%（切り捨て）', groupedNum(decText(rateD)))) : tr('t.none-on-a-loss.8dace6', 'none on a loss', '損失のため 0'), value: moneyD('pnl', taxD), expr: plD.m > 0n ? (jp ? floorMoneyE(`(${plE}) × 15.315%`) + ' + ' + floorMoneyE(`(${plE}) × 5%`) : floorMoneyE(`(${plE}) × ${boxExpr(v.tax, FP.rate)}%`)) : '' });
        rows.push({ name: tr('t.after-tax.8e9873', 'After tax', '税引後の損益（手取り）'), value: signedD(moneyD('pnl', netD), netD), expr: taxD.m ? `${decExpr(plD)} − ${decExpr(taxD)}` : plE },
          { name: tr('t.received-from-the-sale.70ef9f', 'Received from the sale', '売って受け取る額'), small: tr('t.after-the-fee-and-the-tax.ee909a', 'after the fee and the tax', '手数料と税を引いたあと'), value: moneyD('pnl', decAdd(decMul(sD, nD), decNeg(feeSD), decNeg(taxD))), expr: `${sE} × ${nE}${feeSD.m ? ' − ' + decExpr(feeSD) : ''}${taxD.m ? ' − ' + decExpr(taxD) : ''}` },
          { name: tr('t.break-even-price.f05a5b', 'Break-even price', '損益ゼロの売値'), small: tr('t.the-fees-paid-back.55ea6e', 'the fees paid back', '手数料の分を取り戻す売値'), value: beD.d.m ? fmtDigitsDec('pnl', beD, priceAuto()) : '', expr: `(${bE} × ${nE}${feeBD.m ? ' + ' + decExpr(feeBD) : ''}${fs.amtD.m ? ' + ' + decExpr(fs.amtD) : ''}) / (${nE}${fs.pctD.m ? ' × (1 − ' + decExpr(fs.pctD) + '%)' : ''})` });
        return { rows };
      }
    });
  }
  // the buys typed one to a line ("1000 100", "1000 × 100", "1000円 100株"): [{ p, n }] or the number of the line that is wrong.
  // ((2.1.0, B-10 A03-a) a line read in a number format given, that of now unless told: buyLine, { p, n } or null)
  // ((2.6.0, T1) the parts of a line, the price and the shares (or what there is), for buyLine and for the two boxes of a row)
  function buyParts(line, nf) {
    nf = nf || NF;
    const s = String(line).replace(/[円株$€£¥]|shares?|Aktien|acciones|actions|주|股/gi, ' ').replace(/(?<=\d)\s+,\s*(?=\d)/g, ' ').trim(); // (1250円,100株: the comma between them)
    const parts = s.split(/\s*[×xX*@]\s*|\s+|\t/).filter(Boolean);
    // (2.4.0, Q-9) 1,250円, ¥1,250 and 1,250株 are one number, with nothing said of the other: they were 1 × 250 shares. 1000,100 without a sign is the price and the shares
    const one = s !== String(line).trim() && /^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s);
    return parts.length === 1 && nf.dec !== ',' && /,/.test(s) && !one ? s.split(/\s*,\s*/) : parts;
  }
  function buyLine(line, nf) {
    const parts = buyParts(line, nf);
    const pD = parts.length === 2 ? boxDec(parts[0], FP.money, nf) : null, nD = parts.length === 2 ? boxDec(parts[1], FP.shares, nf) : null;
    // ((2.1.0, fix/int-fields, R5-07, J5-05) the shares a whole number exactly as typed, in the format the line is read in; no % or 割)
    // ((2.2.0, D-060【３】) pE, nE: the price and the shares as typed, for the expressions)
    return decIs(pD, '>', 0) && !countRatio(parts[1]) && shareCount(nD) ? { p: decText(pD), n: decText(nD), pE: boxExpr(parts[0], FP.money, nf), nE: boxExpr(parts[1], FP.shares, nf), pD, nD } : null;
  }
  function buyLines(t) {
    const out = [], lines = String(t || '').split(/\r?\n|;/).map((s) => s.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      const r = buyLine(lines[i]);
      // (lacks: a line with the price or the shares alone, 'n' or 'p' the one that is not there)
      if (!r) return { bad: i + 1, lacks: /^×/.test(lines[i]) ? 'p' : decIs(boxDec(lines[i], FP.money), '>', 0) ? 'n' : '' };
      out.push(r);
    }
    return { buys: out };
  }
  // ((2.6.0, T1, D-272) the buys as rows of two boxes, a price and the shares: in one box the "," of 1,250 and the space between the two numbers were hard to tell apart. The lines stay what
  // is read, kept and sent (the box of several lines, ta, now behind a name: several lines typed or pasted at once); a row writes its own line only, the others stay as they were typed.
  // A price alone is written without its groups ("1,250" alone is a price of 1 and 250 shares in a line)
  // (io, given by the frame of the tools: its button, a number in the form of the page, the one door of pasted tables)
  /** @param {any} row @param {any} ta @param {{ button: any, dec: any, tableIn: any }} io */
  function buyPairs(row, ta, io) {
    const wrap = /** @type {any} */ (el('div', { class: 'buy-pairs' })), body = el('div', { class: 'buy-rows' });
    wrap._f = row._f;
    let seen = null, /** @type {any[]} */ L = [];
    const plain = (d) => io.dec(decText(d)), same = (a, b) => !!a && !!b && decCmp(a, b) === 0;
    const lineOf = (p, n) => {
      const a = boxDec(p, FP.money), b = boxDec(n, FP.shares);
      if (!p) return n ? '× ' + (b ? plain(b) : n) : ''; // (without its groups too: × 1,000 was read again as 1 and 000)
      if (!n) return a ? plain(a) : p;
      const t = p + ' ' + n, r = buyLine(t);
      return a && b && !(r && same(r.pD, a) && same(r.nD, b)) ? plain(a) + ' ' + plain(b) : t;
    };
    const pairOf = (line) => {
      const q = buyParts(line);
      return /^\s*×/.test(line) ? ['', q.join(' ')] : q.length === 2 ? q : q.length === 1 ? [q[0], ''] : [line, ''];
    };
    const write = () => { ta.value = seen = L.map((x) => x.line).filter(Boolean).join('\n'); ta.dispatchEvent(new InputEvent('input', { bubbles: true })); };
    // ((E9) what is pasted, through the one door of tables (tableIn): 1.234,5 where the decimal sign is "." was a price of 1.234; what reads in two ways is asked. null: nothing goes in
    const table = async (/** @type {string} */ t) => {
      // ("1000 100; 900 200", or a line for each: two numbers with a space are a price and the shares. Not where every line could be one number, 1 250: asked)
      const parts = t.split(/[;\n]/).map((l) => l.trim()).filter(Boolean), two = !t.includes('\t') && parts.every((l) => /^\S*\d\S*\s+\S*\d\S*$/.test(l)) && parts.some((l) => !/^\d{1,3}\s+\d{3}$/.test(l));
      const lines = io.tableIn.rowsOf(two ? parts.map((l) => l.replace(/\s+/, '\t')).join('\n') : t);
      if (lines.length > 1 && !/\d/.test(lines[0])) lines.shift(); // (the headings)
      const T = await io.tableIn.lines(lines, true);
      if (T) io.tableIn.tell(T);
      return T && T.rows.filter((r) => r.some((c) => c));
    };
    const lineOfRow = (/** @type {string[]} */ r) => (r.length > 2 ? r.join(' ').trim() : lineOf(r[0] || '', r[1] || ''));
    // (the box of several lines: the same door, and the lines go in where the cursor is)
    ta.addEventListener('paste', async (e) => { // await-ok(1): as above
      const t = (e.clipboardData || /** @type {any} */ (window).clipboardData).getData('text');
      if (!io.tableIn.fits(t)) return;
      e.preventDefault();
      const a = ta.selectionStart, z = ta.selectionEnd, was = ta.value, rows = await table(t);
      if (!rows || ta.value !== was || !ta.isConnected) return;
      ta.setRangeText(rows.map(lineOfRow).join('\n'), a, z, 'end'); ta.dispatchEvent(new InputEvent('input', { bubbles: true }));
    });
    // the numbers of the rows (those of the lines), the button at the end of each, and an empty row after the last
    const paint = () => {
      let no = 0;
      for (const x of L) {
        const on = !!x.line, k = on ? ++no : no + 1;
        x.no.textContent = String(k);
        x.p.setAttribute('aria-label', trf('t.buy-price-per-share.3b33a1', 'Buy {0}: price per share', '{0} 行目の株価', k)); x.n.setAttribute('aria-label', trf('t.buy-number-of-shares.588f00', 'Buy {0}: number of shares', '{0} 行目の株数', k));
        x.del.setAttribute('aria-label', trf('t.delete-buy.4edd4e', 'Delete buy {0}', '{0} 行目を消す', k)); x.lot.setAttribute('aria-label', trf('t.buy-100-shares.401bdc', 'Buy {0}: 100 shares', '{0} 行目の株数を 100 株にする', k));
        x.lot.hidden = !(x.p.value.trim() && !x.n.value.trim()); x.del.hidden = !on || !x.lot.hidden;
      }
      if (!L.length || L[L.length - 1].line) { add(L.length, ''); paint(); }
    };
    const add = (at, line) => {
      const [p0, n0] = line ? pairOf(line) : ['', ''], box = (v, ph) => /** @type {any} */ (el('input', { inputmode: 'decimal', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'next', value: v, placeholder: ph }));
      const x = { line, no: el('span', { class: 'buy-no', 'aria-hidden': 'true' }), p: box(p0, tr('t.e-g-1000.422348', 'e.g. 1000', '例：1000')), n: box(n0, tr('t.e-g-100.f48d83', 'e.g. 100', '例：100')),
        lot: io.button({ class: 'area-chip buy-lot', text: tr('t.100-shares.d46657', '100 shares', '100株') }, () => { x.n.value = '100'; typed(); next(x).p.focus({ preventScroll: true }); }),
        del: io.button({ class: 'area-chip buy-del', text: '✕' }, () => { const k = L.indexOf(x); L.splice(k, 1); x.row.remove(); write(); paint(); L[Math.min(k, L.length - 1)].p.focus(); }), row: /** @type {any} */ (null) };
      const typed = () => { x.line = lineOf(x.p.value.trim(), x.n.value.trim()); x.p.removeAttribute('aria-invalid'); x.n.removeAttribute('aria-invalid'); write(); paint(); };
      x.p.dataset.bk = 'money'; x.n.dataset.bk = 'shares'; // (qc-kinds.js)
      const next = (y) => L[Math.min(L.indexOf(y) + 1, L.length - 1)];
      for (const b of [x.p, x.n]) {
        b.addEventListener('input', typed);
        b.addEventListener('focus', () => b.select());
        b.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); (b === x.p ? x.n : next(x).p).focus(); } });
        // (the price and the shares in one box, "1000 100": each goes to its own when the box is left)
        b.addEventListener('change', () => { const q = pairOf(x.p.value.trim()); if (!x.n.value.trim() && !boxDec(x.p.value, FP.money) && q[1] && buyLine(x.p.value.trim())) { x.p.value = q[0]; x.n.value = q[1]; typed(); } });
        // (several lines, or cells of a table: each line a row)
        b.addEventListener('paste', async (e) => { // await-ok(1): the table the user pasted, after the sheet of tableIn
          const t = (e.clipboardData || /** @type {any} */ (window).clipboardData).getData('text');
          if (!io.tableIn.fits(t)) return;
          e.preventDefault();
          const rows = await table(t);
          if (!rows || !L.includes(x) || !b.isConnected) return;
          const k = L.indexOf(x), keep = L.map((y) => y.line);
          if (rows.every((r) => r.length < 2)) { // (one number, or one column: into this column, from this row on)
            rows.forEach((r, n) => { const q = pairOf(keep[k + n] || ''); q[b === x.p ? 0 : 1] = r[0] || ''; keep[k + n] = lineOf(q[0], q[1]); });
          } else keep.splice(x.line ? k + 1 : k, x.line ? 0 : 1, ...rows.map(lineOfRow));
          fill(keep.filter(Boolean)); write();
        });
      }
      x.row = el('div', { class: 'buy-row' }, x.no, x.p, x.n, el('span', { class: 'buy-end' }, x.lot, x.del));
      L.splice(at, 0, x); body.insertBefore(x.row, body.children[at] || null);
    };
    const fill = (lines) => { L = []; body.textContent = ''; for (const t of lines) add(L.length, t); paint(); };
    // (the lines changed from outside the rows: the box of several lines, an example, another number format, the values kept)
    wrap._sync = () => { if (ta.value === seen) return; seen = ta.value; fill(seen.split(/\r?\n|;/).map((s) => s.trim()).filter(Boolean)); };
    ta._mark = (k, lacks) => { let no = 0; for (const x of L) { const on = !!x.line && ++no === k; for (const [b, w] of [[x.p, 'p'], [x.n, 'n']]) if (on && (!lacks || lacks === w)) b.setAttribute('aria-invalid', 'true'); else b.removeAttribute('aria-invalid'); } };
    wrap.append(el('div', { class: 'buy-row buy-head', 'aria-hidden': 'true' }, el('span', {}), el('span', { text: tr('t.price-a-share.f746c7', 'Price (per share)', '株価') }), el('span', { text: tr('t.shares.d15dcb', 'Shares', '株数') }), el('span', {})), body,
      el('details', { class: 'sec-more buy-many' }, el('summary', { text: tr('t.type-or-paste-several-at.917113', 'Type or paste several at once ▾', 'まとめて入れる・貼り付ける ▾') }), row));
    return wrap;
  }
  // (2) the average cost of several buys, and the other way round: how many shares at which price make a target average
  function openAvgCostTool() {
    return simpleTool('avgcost', tr('t.average-cost.8b719d', 'Average cost', '平均取得単価'), {
      invest: true,
      chips: [[tr('t.1000-100-900-200.fadb18', '1000 × 100, 900 × 200', '1000 円 100 株・900 円 200 株'), { mode: 'avg', buys: '1000 100\n900 200', fees: '' }],
        [tr('t.100-at-1200-average-1000-by.182589', '100 at 1200 → average 1000 by buying at 900', '1200 円 100 株 → 900 円で買って平均 1000 円'), { mode: 'target', n0: '100', a0: '1200', goal: '1000', find: 'n', p: '900', lot: '100' }]],
      fields: [
        { k: 'mode', label: tr('t.find.df251b', 'Find', '求めるもの'), opts: [['avg', tr('t.the-average-of-the-buys.fc0a99', 'The average of the buys', '買いの平均')], ['target', tr('t.how-to-reach-an-average.f9e78d', 'How to reach an average', '目標の平均にするには')]], def: 'avg' },
        { k: 'buys', bk: 'pairs', area: true, pairs: buyPairs, label: tr('t.buys-price-and-shares-one-to.a43f32', 'Buys: price and shares, one per line', '買い：株価と株数（1 行に 1 回）'), def: '', ph: tr('t.1000-100-900-200.8217b4', '1000 100\n900 200', '1000 100\n900 200'), when: (v) => v.mode === 'avg' },
        { k: 'fees', read: FP.money, label: tr('t.fees-in-all.2fb959', 'Total fees', '手数料の合計'), def: '', ph: '0', more: true, when: (v) => v.mode === 'avg' },
        { k: 'n0', read: FP.shares, label: tr('t.shares-held.d88627', 'Shares held', '持っている株数'), def: '', ph: tr('t.e-g-100.f48d83', 'e.g. 100', '例：100'), when: (v) => v.mode === 'target' },
        { k: 'a0', read: FP.money, label: tr('t.their-average-cost.abd18f', 'Their average cost', '今の平均取得単価'), def: '', ph: tr('t.e-g-1200.446472', 'e.g. 1200', '例：1200'), when: (v) => v.mode === 'target' },
        { k: 'goal', read: FP.money, label: tr('t.target-average.4cabb4', 'Target average', '目標の平均'), def: '', ph: tr('t.e-g-1000.422348', 'e.g. 1000', '例：1000'), when: (v) => v.mode === 'target' },
        { k: 'find', label: tr('t.given.6839d8', 'Given', '決めるもの'), opts: [['n', tr('t.price-shares.5cab01', 'Price → shares', '買値 → 株数')], ['p', tr('t.shares-price.b1b2b0', 'Shares → price', '株数 → 買値')]], def: 'n', when: (v) => v.mode === 'target' },
        { k: 'p', read: FP.money, label: tr('t.buy-at-a-share.94cc21', 'Buy at (per share)', '買値（1 株）'), def: '', ph: tr('t.e-g-900.b63028', 'e.g. 900', '例：900'), when: (v) => v.mode === 'target' && v.find === 'n' },
        { k: 'x', read: FP.shares, label: tr('t.shares-to-buy.5d600c', 'Shares to buy', '買う株数'), def: '', ph: tr('t.e-g-200.1db6e3', 'e.g. 200', '例：200'), when: (v) => v.mode === 'target' && v.find === 'p' },
        { k: 'lot', read: FP.shares, label: tr('t.trading-unit-shares.9e8bcf', 'Trading unit (shares)', '単元（株）'), def: '100', ph: '100', chips: () => ['1', '100'], when: (v) => v.mode === 'target' && v.find === 'n' }
      ],
      hint: tr('t.average-price-shares-all-the.26031c', 'Average = (price × shares + …) / all the shares. To reach a target T from N shares at A, buying at P: N × (A − T) / (T − P) shares, rounded up to the trading unit.', '平均 ＝（株価 × 株数 ＋ …）÷ 株数の合計。N 株・平均 A から目標 T にするには、買値 P で N ×（A − T）÷（T − P）株（単元で切り上げ）。'),
      caution: tr('t.the-average-here-is-what-was.e72592', 'The average here is what was paid per share (with the fees typed); a broker\'s average for tax may be worked out another way.', '前提：ここでの平均は 1 株あたりに払った額（入れた手数料を含む）です。税のための取得価額の計算は、証券会社で違うことがあります。'),
      run: async (v) => {
        if (v.mode === 'avg') {
          if (!v.buys.trim()) return { msg: tr('t.enter-the-buys-a-price-and.51fd5f', 'Enter the buys: a price and a number of shares on each line', '買いを、1 行に株価と株数で入れてください') };
          const L = buyLines(v.buys), feesD = v.fees === '' ? D0 : boxDec(v.fees, FP.money);
          if (L.bad && L.lacks) return { msg: L.lacks === 'n' ? trf('t.line-enter-the-number-of.d17f7d', 'Line {0}: enter the number of shares', '{0} 行目：株数を入れてください', L.bad) : trf('t.line-enter-the-price.e485eb', 'Line {0}: enter the price', '{0} 行目：株価を入れてください', L.bad), bad: 'buys', line: L.bad, lacks: L.lacks };
          if (L.bad) return { line: L.bad, msg: trf('t.line-write-a-price-and-the.4ca804', 'Line {0}: write a price and a number of shares, such as 1000 100', '{0} 行目：1000 100 のように、株価と株数を書いてください', L.bad), bad: 'buys' };
          if (!decIs(feesD, '>=', 0)) return { msg: tr('t.the-fees-must-be-a-number.0ba671', 'The fees must be a number', '手数料は数にしてください'), bad: 'fees' };
          const feesE = v.fees === '' ? '' : boxExpr(v.fees, FP.money), feesOn = feesD.m !== 0n;
          const e = `(${L.buys.map((q) => q.pE + ' × ' + q.nE).join(' + ')}${feesOn ? ' + ' + feesE : ''}) / (${L.buys.map((q) => q.nE).join(' + ')})`;
          // ((2.2.0, D-060【３】 continued) the average and the sum shown from the decimals of the lines (buyLine) and of the fees
          const paidD = decAdd(...L.buys.map((q) => decMul(q.pD, q.nD)), feesD), cntD = decAdd(...L.buys.map((q) => q.nD));
          // ((2.1.0, fix/unit-history, R5-12) the average before rounding, for the history: #n × 300 is 280000, not 279999)
          const ex = { input: `(${L.buys.map((q) => q.pE + '×' + q.nE).join('+')}${feesOn ? '+' + feesE : ''})/(${L.buys.map((q) => q.nE).join('+')})`, value: quotNum({ n: paidD, d: cntD }) };
          return { rows: [{ name: tr('t.average-cost.8b719d', 'Average cost', '平均取得単価'), small: trf('t.buys.a2880a', '{0} buys', '{0} 回の買い', L.buys.length), value: fmtDigitsDec('avgcost', { n: paidD, d: cntD }, priceAuto()), expr: e, exact: ex },
            { name: tr('t.shares-in-all.b568da', 'Total shares', '株数の合計'), value: sharesD(cntD), expr: L.buys.map((q) => q.nE).join(' + ') },
            { name: tr('t.paid-in-all.8246a8 (buying)', 'Total paid', '取得額の合計'), small: feesOn ? tr('t.with-the-fees.23fafc', 'with the fees', '手数料を含む') : '', value: moneyD('avgcost', paidD), expr: `${L.buys.map((q) => q.pE + ' × ' + q.nE).join(' + ')}${feesOn ? ' + ' + feesE : ''}` }] };
        }
        if (!v.n0 || !v.a0 || !v.goal) return { msg: tr('t.enter-the-shares-held-their.857199', 'Enter the number of shares held, their average price and the target', '持っている株数、今の平均、目標の平均を入れてください') };
        const ND = boxDec(v.n0, FP.shares), AD = boxDec(v.a0, FP.money), TD = boxDec(v.goal, FP.money);
        if (countRatio(v.n0)) return countMsg(tr('t.shares-held.d88627', 'Shares held', '持っている株数'), '100', 'n0');
        if (!shareCount(ND)) return { msg: tr('t.the-shares-must-be-a-whole.c886d8', 'The number of shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n0' };
        if (!decIs(AD, '>', 0)) return { msg: tr('t.the-average-must-be-a-number.a8ea3f', 'The average must be a number above 0', '平均は 0 より大きい数にしてください'), bad: 'a0' };
        // ((2.2.0, QRF-35) the average, the target and the price compared, and the shares and the bound worked out, from the decimals typed
        // (boxDec): an average of 1200.00000000000001 was 1,200 in JavaScript, and 200 shares were said to reach 1,000 (300 do)
        if (!decIs(TD, '>', 0) || decCmp(TD, AD) === 0) return { msg: tr('t.the-target-must-be-a-number.84aed2', 'The target must be a number above 0, other than the average now', '目標は 0 より大きく、今の平均と違う数にしてください'), bad: 'goal' };
        const down = decCmp(TD, AD) < 0;
        if (v.find === 'n') {
          if (!v.p) return { msg: tr('t.enter-the-price-to-buy-at.1247f0', 'Enter the price to buy at', '買値を入れてください') };
          const PD = boxDec(v.p, FP.money), lotD = v.lot === '' ? ONE : boxDec(v.lot, FP.shares);
          if (!decIs(PD, '>', 0)) return { msg: tr('t.the-price-must-be-a-number.890cc4', 'The price must be a number above 0', '買値は 0 より大きい数にしてください'), bad: 'p' };
          if (countRatio(v.lot)) return countMsg(tr('t.trading-unit-shares.9e8bcf', 'Trading unit (shares)', '単元（株）'), '100', 'lot');
          if (!shareCount(lotD)) return { msg: tr('t.the-trading-unit-must-be-a.6dc787', 'The trading unit must be a whole number, such as 100', '単元は 100 のような整数にしてください'), bad: 'lot' };
          if (down ? decCmp(PD, TD) >= 0 : decCmp(PD, TD) <= 0) return { msg: down ? tr('t.to-bring-the-average-down-to.549e18', 'To bring the average down to the target, buy below the target', '平均を目標まで下げるには、目標より安い買値にしてください') : tr('t.to-bring-the-average-up-to.9658d0', 'To bring the average up to the target, buy above the target', '平均を目標まで上げるには、目標より高い買値にしてください'), bad: 'p' };
          // ((2.1.0, fix/avg-target, R5-02) whole units that reach the target, with the decimals as typed: ⌈N(A − T) / ((T − P) × unit)⌉
          // (a margin of 10⁻⁹ took 1.000000000003 as 1: 3 at 100 to 90 buying at 60.0000000001 said 1 share, whose average is 90.000000000025)
          // (the units: ⌈N × (A − T) / ((T − P) × lot)⌉, whole numbers of the decimals aligned)
          const [qa, qb] = decAlign(decMul(ND, decAdd(AD, decNeg(TD))), decMul(decAdd(TD, decNeg(PD)), lotD));
          const ua = qa < 0n ? -qa : qa, ub = qb < 0n ? -qb : qb, units = ua / ub + (ua % ub !== 0n ? 1n : 0n);
          // ((2.2.0, D-060【３】) the boxes as typed, and the shares to buy exactly (units × the trading unit)
          const NE = boxExpr(v.n0, FP.shares), AE = boxExpr(v.a0, FP.money), TE = boxExpr(v.goal, FP.money), PE = boxExpr(v.p, FP.money), lotE = v.lot === '' ? '1' : boxExpr(v.lot, FP.shares);
          const xrD = decMul({ m: units, e: 0 }, lotD), xrE = decExpr(xrD), costD = decMul(xrD, PD);
          // ((2.2.0, D-060【３】 continued) the cost and the average after it from the decimals typed
          return { rows: [{ name: tr('t.shares-to-buy.5d600c', 'Shares to buy', '買う株数'), small: decIs(lotD, '>', 1) ? trf('t.rounded-up-to-shares.223282', 'rounded up to a multiple of {0} shares', '{0} 株単位で切り上げ', groupedNum(decText(lotD))) : '', value: sharesD(xrD), expr: `ceil(${NE} × (${AE} − ${TE}) / (${TE} − ${PE}) / ${lotE}) × ${lotE}` },
            { name: tr('t.cost-of-the-buy.c1cbf3', 'Cost of the buy', '買う額'), value: moneyD('avgcost', costD), expr: `${xrE} × ${PE}` },
            { name: tr('t.average-after-it.a043c4', 'Average after it', '買ったあとの平均'), value: fmtDigitsDec('avgcost', { n: decAdd(decMul(ND, AD), costD), d: decAdd(ND, xrD) }, priceAuto()), expr: `(${NE} × ${AE} + ${xrE} × ${PE}) / (${NE} + ${xrE})` },
            { name: tr('t.shares-after-it.a9c5b7', 'Shares after it', '買ったあとの株数'), value: sharesD(decAdd(ND, xrD)), expr: '' }] };
        }
        if (!v.x) return { msg: tr('t.enter-the-shares-to-buy.9ac86a', 'Enter the shares to buy', '買う株数を入れてください') };
        const XD = boxDec(v.x, FP.shares);
        if (countRatio(v.x)) return countMsg(tr('t.shares-to-buy.5d600c', 'Shares to buy', '買う株数'), '100', 'x');
        if (!shareCount(XD)) return { msg: tr('t.the-shares-must-be-a-whole.c886d8', 'The number of shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'x' };
        // ((2.2.0, QRF-35) the bound of the price from the decimals: T × (N + X) − N × A, over X)
        const bound = decAdd(decMul(TD, decAdd(ND, XD)), decNeg(decMul(ND, AD)));
        const noPrice = { msg: tr('t.with-these-shares-no-price.afe931', 'With these shares no price above 0 reaches the target: buy more shares', 'この株数では、0 より大きい買値で目標に届きません。株数を増やしてください'), bad: 'x' };
        if (bound.m <= 0n) return noPrice;
        // ((2.1.0, fix/avg-target, R5-02) the price shown reaches the target when it is put back: the boundary (T(N + X) − N·A) / X with the
        // decimals as typed, rounded down ("at or below") or up ("at or above") at the digits shown, not to the nearest (86.666… for 90
        // was 86.67, and 1 at 100 with 3 at 86.67 is 90.0025; 773 of 2,000 such prices missed). The row says from what it was rounded; the
        // cost, the average after it and the history use the price shown. None above 0 at those digits: said so
        const X_ = decOf;
        const CN = QalcCore.numbers, exactT = CN.decQuotText(CN.dec(bound.m, bound.e), CN.dec(XD.m, XD.e), 40), shownE = ruleDigits(exactT, ['avgcost', priceAuto()], down ? 'down' : 'up');
        if (!/[1-9]/.test(shownE) || shownE[0] === '-') return noPrice;
        const shownD = shownE.indexOf('.') < 0 ? 0 : shownE.length - shownE.indexOf('.') - 1, onIt = decCmp(decMul(X_(shownE), XD), bound) === 0;
        const more = roundDigits(exactT, 'dec', shownD + 4, false, 0, true, 'down'), moreText = groupedNum(more) + (decCmp(decMul(X_(more), XD), bound) === 0 ? '' : '…');
        const NE = boxExpr(v.n0, FP.shares), AE = boxExpr(v.a0, FP.money), XE = boxExpr(v.x, FP.shares); // ((2.2.0, D-060【３】) as typed
        // ((2.2.0, D-060【３】 continued) the cost and the average after it from the decimals typed and the price shown
        const costD = decMul(XD, X_(shownE));
        return { rows: [{ name: down ? tr('t.buy-at-or-below.8bdd5e', 'Buy at or below', 'この株価以下で買う') : tr('t.buy-at-or-above.b4ebd7', 'Buy at or above', 'この株価以上で買う'), small: onIt ? '' : down ? trf('t.rounded-down-from-to-reach.36ba1f', 'rounded down from {0} to reach the target', '{0} から切り捨て（目標に届くように）', moreText) : trf('t.rounded-up-from-to-reach-the.df6079', 'rounded up from {0} to reach the target', '{0} から切り上げ（目標に届くように）', moreText), value: seenExact(groupedNum(shownE), shownE), expr: shownE },
          { name: tr('t.cost-of-the-buy.c1cbf3', 'Cost of the buy', '買う額'), value: moneyD('avgcost', costD), expr: `${XE} × ${shownE}` },
          { name: tr('t.average-after-it.a043c4', 'Average after it', '買ったあとの平均'), value: fmtDigitsDec('avgcost', { n: decAdd(decMul(ND, AD), costD), d: decAdd(ND, XD) }, priceAuto()), expr: `(${NE} × ${AE} + ${XE} × ${shownE}) / (${NE} + ${XE})` },
          { name: tr('t.shares-after-it.a9c5b7', 'Shares after it', '買ったあとの株数'), value: sharesD(decAdd(ND, XD)), expr: '' }] };
      }
    });
  }
  // (3) the maintenance ratio of a margin account (Japan's 委託保証金維持率) and the price at which it falls to the
  // margin call (20 % unless another is typed):
  //   ratio = (cash + collateral + profit or loss counted − costs) / (entry price × shares) × 100
  //   the margin-call price c: entry − s × (M − t × C) / n, with s = 1 bought (the price falls), −1 sold short (it rises),
  //   M = cash + collateral − costs (+ the other positions' profit or loss), C the value of the positions at entry, t the
  //   ratio of the margin call. Unrealized gains count only when chosen (many brokers leave them out).
  function openMarginTool() {
    return simpleTool('margin', tr('t.margin-maintenance-ratio.75d12a', 'Margin: maintenance ratio', '信用取引：維持率と追証'), {
      invest: true,
      chips: [[tr('t.1-000-000-cash-bought-3-000.932ae8', '1,000,000 cash, bought 3,000 shares at 1000', '保証金 100 万円・1000 円で 3000 株買建'), { cash: '1000000', coll: '', side: 'long', entry: '1000', n: '3000', now: '900', cost: '', th: '20' }],
        [tr('t.sold-short-1000-at-2500.b7cd36', 'Sold short 1000 at 2500', '2500 円で 1000 株売建'), { cash: '800000', coll: '', side: 'short', entry: '2500', n: '1000', now: '2700', cost: '5000', th: '20' }]],
      fields: [
        { k: 'cash', read: FP.money, label: tr('t.cash-as-margin.1ac886', 'Cash as margin', '保証金（現金）'), def: '', ph: tr('t.e-g-1000000.8e8a44', 'e.g. 1000000', '例：1000000') },
        { k: 'coll', read: FP.money, label: tr('t.stocks-as-margin-after-the.2ac5be', 'Stocks as margin (after the haircut)', '代用有価証券（掛目をかけた額）'), def: '', ph: '0' },
        { k: 'side', label: tr('t.position.cf1c85', 'Position', '建玉'), opts: [['long', tr('t.bought.6ea4a0', 'Bought', '買建')], ['short', tr('t.sold-short.07518a', 'Sold short', '売建')]], def: 'long' },
        { k: 'entry', read: FP.money, label: tr('t.price-at-entry.85b182', 'Price at entry', '建値（1 株）'), def: '', ph: tr('t.e-g-1000.422348', 'e.g. 1000', '例：1000') },
        { k: 'n', read: FP.shares, label: tr('t.shares.d15dcb', 'Shares', '株数'), def: '', ph: tr('t.e-g-3000.a8b542', 'e.g. 3000', '例：3000') },
        { k: 'now', read: FP.money, label: tr('t.price-now.039df3', 'Price now', '現在値'), def: '', ph: tr('t.e-g-900.b63028', 'e.g. 900', '例：900') },
        { k: 'cost', read: FP.money, label: tr('t.costs-interest-fees.870e06', 'Costs (interest, fees…)', '諸経費（金利・手数料など）'), def: '', ph: '0' },
        { k: 'th', read: FP.rate, label: tr('t.margin-call-below.9cf0a3', 'Margin call below (%)', '追証のライン（%）'), def: '20', ph: '20', chips: () => ['20', '25', '30'] },
        { k: 'gains', label: tr('t.unrealized-gains.5dd935', 'Unrealized gains', '評価益'), opts: [['no', tr('t.not-counted.4f7375', 'Not counted', '含めない')], ['yes', tr('t.counted.319a2b', 'Counted', '含める')]], def: 'no', more: true },
        { k: 'oPl', more1: '−', read: FP.money, label: tr('t.other-positions-profit-or.70f3ca', 'Other positions: profit or loss', 'ほかの建玉の評価損益'), def: '', ph: '0', more: true },
        { k: 'oAmt', read: FP.money, label: tr('t.other-positions-value-at.7794c8', 'Other positions: value at entry', 'ほかの建玉の建玉金額'), def: '', ph: '0', more: true }
      ],
      hint: tr('t.ratio-cash-stocks-as-margin.69257e', 'Ratio = (cash + stocks as margin ± profit or loss − costs) / (entry price × shares). The margin-call price is where the ratio reaches the line: below the entry for a buy, above it for a short.', '維持率 ＝（保証金 ＋ 代用有価証券 ± 評価損益 − 諸経費）÷（建値 × 株数）。追証の株価は維持率がラインになる株価で、買建は建値より下、売建は上です。'),
      caution: tr('t.the-way-a-broker-counts.b7ae2c', 'How gains, the haircut and the costs are counted, and when the check is made (the close), differ from broker to broker; ask your broker.', '前提：評価益や掛目、諸経費の扱いと判定の時刻（大引け）は証券会社で違います。証券会社の画面で確かめてください。'),
      run: async (v) => {
        if (!v.cash || !v.entry || !v.n || !v.now) return { msg: tr('t.enter-the-cash-the-entry.636160', 'Enter the cash, the entry price, the number of shares and the current price', '保証金、建値、株数、現在値を入れてください') };
        const D_ = (t) => (t === '' ? D0 : boxDec(t, FP.money));
        const cashD = boxDec(v.cash, FP.money), collD = D_(v.coll), eD = boxDec(v.entry, FP.money), nD = boxDec(v.n, FP.shares), nowD = boxDec(v.now, FP.money), costD = D_(v.cost), thD = v.th === '' ? { m: 20n, e: 0 } : boxDec(v.th, FP.rate), oPlD = D_(v.oPl), oAmtD = D_(v.oAmt);
        if (!decIs(cashD, '>=', 0)) return { msg: tr('t.the-cash-must-be-a-number.c2e77d', 'The cash must be a number', '保証金は数にしてください'), bad: 'cash' };
        if (!decIs(collD, '>=', 0)) return { msg: tr('t.the-stocks-as-margin-must-be.4a1eab', 'The value of the stocks used as margin must be a number', '代用有価証券は数にしてください'), bad: 'coll' };
        if (!decIs(eD, '>', 0)) return { msg: tr('t.the-entry-price-must-be-a.277a57', 'The entry price must be a number above 0', '建値は 0 より大きい数にしてください'), bad: 'entry' };
        if (countRatio(v.n)) return countMsg(tr('t.shares.d15dcb', 'Shares', '株数'), '100', 'n');
        if (!shareCount(nD)) return { msg: tr('t.the-shares-must-be-a-whole.c886d8', 'The number of shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n' };
        if (!decIs(nowD, '>=', 0)) return { msg: tr('t.the-price-now-must-be-a.495f96', 'The price now must be a number', '現在値は数にしてください'), bad: 'now' };
        if (!decIs(costD, '>=', 0)) return { msg: tr('t.the-costs-must-be-a-number.1de0f1', 'The costs must be a number', '諸経費は数にしてください'), bad: 'cost' };
        if (!decIs(thD, '>', 0) || !decIs(thD, '<', 100)) return { msg: tr('t.the-line-of-the-margin-call.833287', 'The line of the margin call must be from 0 to 100%', '追証のラインは 0〜100% にしてください'), bad: 'th' };
        if (!oPlD) return { msg: tr('t.the-profit-or-loss-must-be-a.3711d7', 'The profit or loss must be a number', '評価損益は数にしてください'), bad: 'oPl' };
        if (!decIs(oAmtD, '>=', 0)) return { msg: tr('t.the-value-must-be-a-number.442176', 'The value must be a number', '建玉金額は数にしてください'), bad: 'oAmt' };
        const sg = v.side === 'short' ? -1 : 1, gains = v.gains === 'yes';
        // ((2.2.0, D-060【３】) the expressions from the boxes as typed; the profit or loss of the position as an exact decimal
        const E0 = (t, p) => (t === '' ? '' : boxExpr(t, p));
        const cashE = boxExpr(v.cash, FP.money), eE = boxExpr(v.entry, FP.money), nE = boxExpr(v.n, FP.shares), nowE = boxExpr(v.now, FP.money), thE = v.th === '' ? '20' : boxExpr(v.th, FP.rate);
        const collE = collD.m ? E0(v.coll, FP.money) : '', costE = costD.m ? E0(v.cost, FP.money) : '', oAmtE = oAmtD.m ? E0(v.oAmt, FP.money) : '';
        const countedD = (d) => (gains || d.m < 0n ? d : D0);
        const plD = decMul({ m: BigInt(sg), e: 0 }, decAdd(nowD, decNeg(eD)), nD);
        // ((2.2.0, D-060【３】 continued) the values shown from the decimals typed (the comparisons with the line stay those of R5-01)
        const cD = decAdd(decMul(eD, nD), oAmtD), baseD = decAdd(cashD, collD, decNeg(costD), countedD(oPlD)), mD = decAdd(baseD, countedD(plD));
        const lineD = decMul(decPct(thD), cD), roomD = decAdd(baseD, decNeg(lineD));
        // ((2.1.0, fix/margin-line, R5-01) the ratio against the line, and the room to the line, with the decimals: exactly on the line is
        // "on the line", not below it, in the first row and in the margin-call price alike. ((2.2.0, QRF-34) from the same decimals as the
        // values shown, typed (boxDec): until then from the JavaScript numbers of the boxes made decimals again, so that 10000000000000200
        // − 10000000000000001 was 200 for the line and 199 for the ratio shown, 19.90 % said "on the line")
        const vsLine = decCmp(mD, lineD); // (−1 below, 0 on the line, 1 above)
        const roomSign = decCmp(baseD, lineD); // (the room to the line at the price of no loss)
        const ratioE = `(${cashE}${collE ? ' + ' + collE : ''}${signedDecE(countedD(plD))}${costE ? ' − ' + costE : ''}${signedDecE(countedD(oPlD))}) / (${eE} × ${nE}${oAmtE ? ' + ' + oAmtE : ''}) to %`;
        const lineT = groupedNum(roundDigits(decText(thD), 'dec', 3, false));
        const rows = [{ name: tr('t.maintenance-ratio.8df313', 'Maintenance ratio', '委託保証金維持率'), small: vsLine < 0 ? tr('t.below-the-line-a-margin-call.66702e', 'below the line: a margin call', 'ラインを下回っています（追証）') : vsLine === 0 ? trf('t.on-the-line-any-loss-means-a.43bd9f', 'on the line ({0}%): any loss means a margin call', 'ライン上（{0}%）：損失が出ると追証', lineT) : trf('t.the-line.bc584d', 'the line: {0}%', 'ライン {0}%', lineT), value: fmtDigitsDec('margin', { n: decMul(mD, HUNDRED), d: cD }, pctAuto) + QC.PCT, expr: ratioE },
          { name: tr('t.profit-or-loss-of-the.ac8cef', 'Profit or loss of the position', '建玉の評価損益'), small: !gains && plD.m > 0n ? tr('t.the-gain-is-not-counted.3c08e3', 'the gain is not counted', '評価益は維持率に含めない') : '', value: signedD(moneyD('margin', plD), plD), expr: `${sg > 0 ? `(${nowE} − ${eE})` : `(${eE} − ${nowE})`} × ${nE}` }];
        // the price of the margin call: on the side of a loss (with gains counted, a gain may also hold the ratio up)
        if (roomSign < 0 && !gains) rows.push({ name: tr('t.margin-call-price.a97b58', 'Margin-call price', '追証の株価'), small: tr('t.below-the-line-whatever-the.874573', 'below the line whatever the price (the costs and losses are larger than the margin allows)', '株価によらずラインを下回ります（諸経費と損失が保証金を超えています）'), value: '—', expr: '' });
        else {
          // ((R5-01) on the line at the price of no loss: the entry price itself; else e − s × room / n, as a quotient of decimals
          // (e × n − s × room) / n
          const cNum = roomSign === 0 ? decMul(eD, nD) : decAdd(decMul(eD, nD), decNeg(decMul({ m: BigInt(sg), e: 0 }, roomD)));
          if (sg > 0 && decCmp(decMul(eD, nD), roomD) <= 0) rows.push({ name: tr('t.margin-call-price.a97b58', 'Margin-call price', '追証の株価'), small: tr('t.none-even-at-0-the-ratio.47c996', 'none: even at 0 the ratio stays above the line', 'なし：株価が 0 でもラインを下回りません'), value: '—', expr: '' });
          else {
            const moveN = decAdd(cNum, decNeg(decMul(nowD, nD))); // ((c − now) / now, × n above and below)
            rows.push({ name: tr('t.margin-call-price.a97b58', 'Margin-call price', '追証の株価'), small: nowD.m > 0n ? trf('t.from-now.b9bf0a', '{0}% from now', '現在値から {0}%', (moveN.m > 0n ? '+' : '') + fmtDigitsDec('margin', { n: decMul(moveN, HUNDRED), d: decMul(nowD, nD) }, pctAuto)) : '', value: fmtDigitsDec('margin', { n: cNum, d: nD }, priceAuto()), expr: `${eE} ${sg > 0 ? '−' : '+'} (${cashE}${collE ? ' + ' + collE : ''}${costE ? ' − ' + costE : ''}${signedDecE(countedD(oPlD))} − ${thE}% × (${eE} × ${nE}${oAmtE ? ' + ' + oAmtE : ''})) / ${nE}` });
          }
          rows.push({ name: tr('t.loss-it-can-still-take.4b1a04', 'Loss it can still absorb', '追証まで耐えられる損失'), small: tr('t.from-the-price-now.abd38b', 'from the price now', '現在値から'), value: moneyD('margin', vsLine <= 0 || decCmp(mD, lineD) <= 0 ? D0 : decAdd(mD, decNeg(lineD))), expr: '' });
        }
        rows.push({ name: tr('t.value-of-the-positions.f0ae2a', 'Value of the positions', '建玉金額'), small: tr('t.at-the-entry-price.92cc5a', 'at the entry price', '建値で'), value: moneyD('margin', cD), expr: `${eE} × ${nE}${oAmtE ? ' + ' + oAmtE : ''}` });
        return { rows };
      }
    });
  }
  // (4) the position size from the capital, the risk of a trade (% of the capital), the entry and the stop: the shares
  // in whole trading units, the loss at the stop; with a take-profit price, the risk:reward ratio
  function openPosSizeTool() {
    return simpleTool('possize', tr('t.position-size-from-a-stop.65a900', 'Position size from a stop', '損切りから株数'), {
      invest: true,
      chips: [[tr('t.3-000-000-1-1000-stop-950.e430df', '3,000,000, 1%, 1000 → stop 950', '資金 300 万円・1%・1000 円で買い 950 円で損切り'), { capital: '3000000', risk: '1', entry: '1000', stop: '950', tp: '1150', lot: '100' }],
        [tr('t.short-at-2000-stop-2080.45d2bd', 'Short at 2000, stop 2080', '2000 円で売り・2080 円で損切り'), { capital: '1000000', risk: '2', entry: '2000', stop: '2080', tp: '1800', lot: '100' }]],
      fields: [
        { k: 'capital', read: FP.money, label: tr('t.capital.2bd8d2', 'Capital', '資金'), def: '', ph: tr('t.e-g-3000000.b746e6', 'e.g. 3000000', '例：3000000') },
        { k: 'risk', read: FP.rate, label: tr('t.risk-of-a-trade.165277', 'Risk per trade (%)', '1 回で許す損失（資金の %）'), def: '1', ph: '1', chips: () => ['0.5', '1', '2'] },
        { k: 'entry', read: FP.money, label: tr('t.entry-price.b30218', 'Entry price', 'エントリーの株価'), def: '', ph: tr('t.e-g-1000.422348', 'e.g. 1000', '例：1000') },
        { k: 'stop', read: FP.money, label: tr('t.stop-loss-cut.73e5aa', 'Stop (loss cut)', '損切りの株価'), def: '', ph: tr('t.e-g-950.25e201', 'e.g. 950', '例：950') },
        { k: 'tp', read: FP.money, label: tr('t.take-profit-optional.d6c14f', 'Take profit (optional)', '利確の株価（なくても可）'), def: '', ph: tr('t.e-g-1150.5f20a9', 'e.g. 1150', '例：1150') },
        { k: 'lot', read: FP.shares, label: tr('t.trading-unit-shares.9e8bcf', 'Trading unit (shares)', '単元（株）'), def: '100', ph: '100', chips: () => ['1', '100'] }
      ],
      hint: tr('t.shares-capital-risk-entry.4cb10c', 'Shares = capital × risk % / |entry − stop|, rounded down to the trading unit. A stop below the entry is a buy, above it a short. Risk:reward = 1 : |take profit − entry| / |entry − stop|.', '株数 ＝ 資金 × 許す損失 % ÷｜エントリー − 損切り｜（単元で切り捨て）。損切りがエントリーより下なら買い、上なら売りです。リスクリワード ＝ 1 :｜利確 − エントリー｜÷｜エントリー − 損切り｜。'),
      caution: tr('t.without-the-fees-and-with.cf8d7b', 'Without the fees, and with the stop filled at its price (a gap can make the loss larger).', '前提：手数料は考えず、損切りはその株価で約定するとします（窓をあけると損失は大きくなります）。'),
      run: async (v) => {
        if (!v.capital || !v.entry || !v.stop) return { msg: tr('t.enter-the-capital-the-entry.dc414c', 'Enter the capital, the entry and the stop', '資金、エントリー、損切りを入れてください') };
        const capD = boxDec(v.capital, FP.money), rD = boxDec(v.risk, FP.rate), eD = boxDec(v.entry, FP.money), stD = boxDec(v.stop, FP.money), tpD = boxDec(v.tp, FP.money), lotD = v.lot === '' ? ONE : boxDec(v.lot, FP.shares);
        if (!decIs(capD, '>', 0)) return { msg: tr('t.the-capital-must-be-a-number.eae403', 'The capital must be a number above 0', '資金は 0 より大きい数にしてください'), bad: 'capital' };
        if (!decIs(rD, '>', 0) || !decIs(rD, '<=', 100)) return { msg: tr('t.the-risk-must-be-from-0-to.f4af5f', 'The risk must be from 0 to 100%', '許す損失は 0〜100% にしてください'), bad: 'risk' };
        if (!decIs(eD, '>', 0)) return { msg: tr('t.the-entry-price-must-be-a.277a57', 'The entry price must be a number above 0', 'エントリーの株価は 0 より大きい数にしてください'), bad: 'entry' };
        if (!stD) return notNumber('stop', tr('t.stop-loss-cut.73e5aa', 'Stop (loss cut)', '損切りの株価'), v.stop);
        if (!decIs(stD, '>=', 0) || decIs(stD, '=', eD)) return { msg: tr('t.the-stop-must-be-a-price.f827e6', 'The stop must be a price other than the entry', '損切りは、エントリーと違う株価にしてください'), bad: 'stop' };
        if (countRatio(v.lot)) return countMsg(tr('t.trading-unit-shares.9e8bcf', 'Trading unit (shares)', '単元（株）'), '100', 'lot');
        if (!shareCount(lotD)) return { msg: tr('t.the-trading-unit-must-be-a.6dc787', 'The trading unit must be a whole number, such as 100', '単元は 100 のような整数にしてください'), bad: 'lot' };
        const long = decIs(stD, '<', eD);
        if (v.tp !== '' && !tpD) return notNumber('tp', tr('t.take-profit-optional.d6c14f', 'Take profit (optional)', '利確の株価（なくても可）'), v.tp);
        if (v.tp !== '' && (!decIs(tpD, '>', 0) || decIs(tpD, long ? '<=' : '>=', eD))) return { msg: long ? tr('t.for-a-buy-the-take-profit.e38de8', 'For a buy the take-profit price must be above the entry', '買いの利確の株価は、エントリーより上にしてください') : tr('t.for-a-short-the-take-profit.540d0b', 'For a short the take-profit price must be below the entry', '売りの利確の株価は、エントリーより下にしてください'), bad: 'tp' };
        // ((2.2.0, D-060【３】) the shares exactly: ⌊capital × risk % / (|entry − stop| × unit)⌋ units, with the decimals as typed (a margin of
        // 10⁻⁹ took a quotient of 2.9999999999 units as 3, a loss at the stop above the one allowed); the expressions from the boxes as typed
        const perD = decAbs(decAdd(eD, decNeg(stD))), unitsD = floorDivDec(decMul(capD, decPct(rD)), decMul(perD, lotD)), shD = decMul(unitsD, lotD);
        // ((2.2.0, QRF-43) the shares as the exact whole number (shD), shown with every digit (sharesD), and the checks of none and of more
        // than the capital from the decimals: 2^53 + 1 shares were shown 2^53 beside a loss of 2^53 + 1)
        const capE = boxExpr(v.capital, FP.money), rE = boxExpr(v.risk, FP.rate), lotE = v.lot === '' ? '1' : boxExpr(v.lot, FP.shares), shE = decExpr(shD), perE = decExpr(perD);
        if (shD.m === 0n) return { msg: trf('t.one-trading-unit-already.3405b5', 'One trading unit already loses {0} at the stop, more than the {1} allowed', '1 単元でも損切りで {0} の損失になり、許す損失 {1} を超えます', moneyD('possize', decMul(perD, lotD)), moneyD('possize', decMul(capD, decPct(rD)))) };
        // ((2.2.0, D-060【３】 continued) the values shown from the same decimals
        const posD = decMul(shD, eD), overCap = decCmp(posD, capD) > 0;
        const rows = [{ name: tr('t.shares.d15dcb', 'Shares', '株数'), small: long ? tr('t.a-buy-the-stop-below.b32cb5', 'a buy (the stop below)', '買い（損切りは下）') : tr('t.a-short-the-stop-above.0f2185', 'a short (the stop above)', '売り（損切りは上）'), value: sharesD(shD), expr: `floor(${capE} × ${rE}% / ${perE} / ${lotE}) × ${lotE}` },
          { name: tr('t.loss-at-the-stop.c668b9', 'Loss at the stop', '損切りでの損失'), small: trf('t.allowed.e62880', 'allowed: {0}', '許す損失 {0}', moneyD('possize', decMul(capD, decPct(rD)))), value: moneyD('possize', decMul(shD, perD)), expr: `${shE} × ${perE}` },
          { name: tr('t.value-of-the-position.d929f5', 'Value of the position', '建てる額'), small: overCap ? trf('t.times-the-capital-margin.149194', '{0} times the capital (margin)', '資金の {0} 倍（信用取引）', fmtDigitsDec('possize', { n: posD, d: capD }, pctAuto, null, true)) : trf('t.of-the-capital.444bca', '{0}% of the capital', '資金の {0}%', fmtDigitsDec('possize', { n: decMul(posD, HUNDRED), d: capD }, { m: 'dec', n: 1, zeros: true }, null, true)), value: moneyD('possize', posD), expr: `${shE} × ${boxExpr(v.entry, FP.money)}` }];
        if (v.tp !== '') {
          const rewD = decAbs(decAdd(tpD, decNeg(eD))), rewE = decExpr(rewD);
          rows.push({ name: tr('t.risk-reward.49da03', 'Risk : reward', 'リスクリワード'), value: '1 : ' + fmtDigitsDec('possize', { n: rewD, d: perD }, pctAuto, null, true), expr: `${rewE} / ${perE}` },
            { name: tr('t.profit-at-the-take-profit.0333fc', 'Profit at the take profit', '利確での利益'), value: '+' + moneyD('possize', decMul(shD, rewD)), expr: `${shE} × ${rewE}` });
        }
        return { rows };
      }
    });
  }
  // (5) the dividend yield, PER and PBR (and ROE) from the price, the dividend, EPS and BPS; compound growth with a monthly
  // saving; the growth a year between two values
  function openYieldTool() {
    return simpleTool('yield', tr('t.yield-per-pbr-growth.00136d', 'Yield, PER, PBR, growth', '利回り・PER・PBR・複利'), {
      invest: true,
      chips: [[tr('t.price-2000-dividend-60-eps.1e0f8b', 'Price 2000, dividend 60, EPS 150, BPS 1600', '株価 2000 円・配当 60 円・EPS 150・BPS 1600'), { mode: 'value', price: '2000', div: '60', eps: '150', bps: '1600' }],
        [tr('t.1-000-000-30-000-a-month-5.54729a', '1,000,000 + 30,000 a month, 5%, 20 years', '100 万円＋月 3 万円・年 5%・20 年'), { mode: 'grow', start: '1000000', monthly: '30000', rate: '5', years: '20', comp: 'year' }],
        [tr('t.1-000-000-1-800-000-in-6.2007e8', '1,000,000 → 1,800,000 in 6 years', '100 万円が 6 年で 180 万円'), { mode: 'cagr', from: '1000000', to: '1800000', years: '6' }]],
      fields: [
        { k: 'mode', label: tr('t.find.df251b', 'Find', '求めるもの'), opts: [['value', tr('t.yield-per-pbr.7430c4', 'Yield, PER, PBR', '利回り・PER・PBR')], ['grow', tr('t.compound-and-saving.653849', 'Compound and saving', '複利・積立')], ['cagr', tr('t.growth-a-year.4395be', 'Annual growth', '年平均の伸び率')]], def: 'value' },
        { k: 'price', read: FP.money, label: tr('t.price-a-share.f746c7', 'Price (per share)', '株価'), def: '', ph: tr('t.e-g-2000.ab44ea', 'e.g. 2000', '例：2000'), when: (v) => v.mode === 'value' },
        { k: 'div', read: FP.money, label: tr('t.dividend-a-year-a-share.aba376', 'Annual dividend (per share)', '年間配当（1 株）'), def: '', ph: tr('t.e-g-60.d64e45', 'e.g. 60', '例：60'), when: (v) => v.mode === 'value' },
        { k: 'eps', more1: '−', read: FP.money, label: tr('t.eps-earnings-a-share.a8ce2c', 'EPS (earnings per share)', 'EPS（1 株あたり利益）'), def: '', ph: tr('t.e-g-150.cd29eb', 'e.g. 150', '例：150'), when: (v) => v.mode === 'value' },
        { k: 'bps', read: FP.money, label: tr('t.bps-book-value-a-share.a97f1e', 'BPS (book value per share)', 'BPS（1 株あたり純資産）'), def: '', ph: tr('t.e-g-1600.768600', 'e.g. 1600', '例：1600'), when: (v) => v.mode === 'value' },
        { k: 'start', read: FP.money, label: tr('t.at-the-start.d94fc7', 'Starting amount', '最初の額'), def: '', ph: '0', when: (v) => v.mode === 'grow' },
        { k: 'monthly', read: FP.money, label: tr('t.each-month.b34569 (saving)', 'Each month', '毎月の積立'), def: '', ph: '0', when: (v) => v.mode === 'grow' },
        { k: 'rate', read: FP.rate, label: tr('t.return-a-year.86b867', 'Annual return (%)', '年利回り（%）'), def: '', ph: tr('t.e-g-5.803175', 'e.g. 5', '例：5'), when: (v) => v.mode === 'grow' },
        { k: 'years', bk: 'pos', read: FP.count, label: tr('t.years.96f997', 'Years', '年数'), def: '', ph: tr('t.e-g-20.56551a', 'e.g. 20', '例：20'), when: (v) => v.mode === 'grow' || v.mode === 'cagr' },
        { k: 'comp', label: tr('t.compounded.9d069c', 'Compounded', '複利の回数'), opts: [['year', tr('t.once-a-year.d7efa2', 'Once a year', '年 1 回')], ['month', tr('t.monthly.d31edb', 'Monthly', '毎月')]], def: 'year', when: (v) => v.mode === 'grow' },
        { k: 'from', more1: '−', read: FP.money, label: tr('t.value-at-the-start.3a1356', 'Value at the start', '最初の値'), def: '', ph: tr('t.e-g-1000000.8e8a44', 'e.g. 1000000', '例：1000000'), when: (v) => v.mode === 'cagr' },
        { k: 'to', more1: '−', read: FP.money, label: tr('t.value-at-the-end.c8e5c5', 'Value at the end', '最後の値'), def: '', ph: tr('t.e-g-1800000.ecd21a', 'e.g. 1800000', '例：1800000'), when: (v) => v.mode === 'cagr' }
      ],
      hint: tr('t.yield-dividend-price-per.5cce5e', 'Yield = dividend / price; PER = price / EPS; PBR = price / BPS; ROE = EPS / BPS. Compounded once a year, a month grows by (1 + r)^(1/12); monthly, by 1 + r/12. Annual growth = (end / start)^(1 / years) − 1.', '配当利回り ＝ 配当 ÷ 株価、PER ＝ 株価 ÷ EPS、PBR ＝ 株価 ÷ BPS、ROE ＝ EPS ÷ BPS。年 1 回の複利では 1 か月に (1 + r)^(1/12) 倍、毎月の複利では 1 + r/12 倍とします。年平均の伸び率 ＝（最後 ÷ 最初）^(1 ÷ 年数) − 1。'),
      caution: tr('t.before-tax-and-costs-the.01f974', 'Before tax and costs; the return is taken as the same every year, which real prices are not.', '前提：税と費用は引いていません。利回りは毎年同じとしますが、実際の値動きはそうなりません。'),
      run: async (v) => {
        if (v.mode === 'value') {
          if (!v.price) return { msg: tr('t.enter-the-price-and-the.7152ff', 'Enter the price, and the dividend, EPS or BPS', '株価と、配当・EPS・BPS のどれかを入れてください') };
          const PD = boxDec(v.price, FP.money);
          if (!decIs(PD, '>', 0)) return { msg: tr('t.the-price-must-be-a-number.890cc4', 'The price must be a number above 0', '株価は 0 より大きい数にしてください'), bad: 'price' };
          const rows = [], dv = v.div !== '', eps = v.eps !== '', bps = v.bps !== '';
          const PE = boxExpr(v.price, FP.money), dvE = boxExpr(v.div, FP.money), epsE = boxExpr(v.eps, FP.money), bpsE = boxExpr(v.bps, FP.money); // ((2.2.0, D-060【３】) as typed
          // ((2.2.0, D-060【３】 continued) the yields and the ratios from the decimals typed
          const dvD = boxDec(v.div, FP.money), epsD = boxDec(v.eps, FP.money), bpsD = boxDec(v.bps, FP.money);
          if (dv && !decIs(dvD, '>=', 0)) return { msg: tr('t.the-dividend-must-be-a.89dc3a', 'The dividend must be a number', '配当は数にしてください'), bad: 'div' };
          if (eps && !epsD) return { msg: tr('t.eps-must-be-a-number.f9edf5', 'EPS must be a number', 'EPS は数にしてください'), bad: 'eps' };
          if (bps && !bpsD) return { msg: tr('t.bps-must-be-a-number.52273e', 'BPS must be a number', 'BPS は数にしてください'), bad: 'bps' };
          if (dv) rows.push({ name: tr('t.dividend-yield.628862', 'Dividend yield', '配当利回り'), value: fmtDigitsDec('yield', { n: decMul(dvD, HUNDRED), d: PD }, pctAuto, null, true) + QC.PCT, expr: `${dvE} / ${PE} to %` });
          if (eps) rows.push({ name: 'PER', small: decIs(epsD, '<=', 0) ? tr('t.no-meaning-with-a-loss.c95ffa', 'no meaning with a loss', '赤字のため意味がありません') : tr('t.times-the-earnings.3fc4e9', 'times the earnings', '利益の何倍か'), value: decIs(epsD, '>', 0) ? fmtDigitsDec('yield', { n: PD, d: epsD }, pctAuto, null, true) + tr('t.x.b2cdf6', ' ×', ' 倍') : '—', expr: decIs(epsD, '>', 0) ? `${PE} / ${epsE}` : '' });
          if (bps) rows.push({ name: 'PBR', small: tr('t.times-the-book-value.ae9316', 'times the book value', '純資産の何倍か'), value: decIs(bpsD, '>', 0) ? fmtDigitsDec('yield', { n: PD, d: bpsD }, pctAuto, null, true) + tr('t.x.b2cdf6', ' ×', ' 倍') : '—', expr: decIs(bpsD, '>', 0) ? `${PE} / ${bpsE}` : '' });
          if (eps && decIs(bpsD, '>', 0)) rows.push({ name: 'ROE', small: 'EPS / BPS', value: fmtDigitsDec('yield', { n: decMul(epsD, HUNDRED), d: bpsD }, pctAuto, null, true) + QC.PCT, expr: `${epsE} / ${bpsE} to %` });
          if (!rows.length) return { msg: tr('t.enter-the-dividend-eps-or.d54276', 'Enter the dividend, EPS or BPS too', '配当・EPS・BPS のどれかも入れてください') };
          return { rows };
        }
        if (v.mode === 'cagr') {
          if (!v.from || !v.to || !v.years) return { msg: tr('t.enter-the-two-values-and-the.a6eb8d', 'Enter the two values and the number of years', '最初の値、最後の値、年数を入れてください') };
          const aD = boxDec(v.from, FP.money), bD = boxDec(v.to, FP.money), yD = boxDec(v.years, FP.count);
          if (!decIs(aD, '>', 0)) return { msg: tr('t.the-value-at-the-start-must.f20dbe', 'The starting value must be above 0', '最初の値は 0 より大きくしてください'), bad: 'from' };
          if (!decIs(bD, '>=', 0)) return { msg: tr('t.the-value-at-the-end-must-be.f5f1a3', 'The final value must be a number', '最後の値は数にしてください'), bad: 'to' };
          if (!decIs(yD, '>', 0)) return { msg: tr('t.the-years-must-be-above-0.5266d6', 'The years must be above 0', '年数は 0 より大きくしてください'), bad: 'years' };
          const g = (Math.pow(quotNum({ n: bD, d: aD }), 1 / boxAmount(v.years, FP.count)) - 1) * 100, aE = boxExpr(v.from, FP.money), bE = boxExpr(v.to, FP.money), yE = boxExpr(v.years, FP.count);
          return { rows: [{ name: tr('t.growth-a-year.4395be', 'Annual growth', '年平均の伸び率'), small: 'CAGR', value: signed(fmtDigits('yield', g, pctAuto, null, true) + QC.PCT, g), expr: `((${bE} / ${aE})^(1 / ${yE}) − 1) to %` },
            { name: tr('t.growth-in-all.93a6ba', 'Total growth', '全体の伸び'), value: signedD(fmtDigitsDec('yield', { n: decMul(decAdd(bD, decNeg(aD)), HUNDRED), d: aD }, pctAuto, null, true) + QC.PCT, decAdd(bD, decNeg(aD))), expr: `(${bE} / ${aE} − 1) to %` }] };
        }
        const s0D = v.start === '' ? D0 : boxDec(v.start, FP.money), mD = v.monthly === '' ? D0 : boxDec(v.monthly, FP.money), rateD = boxDec(v.rate, FP.rate), n = monthsOf(boxDec(v.years, FP.count));
        if (v.rate === '' || !v.years || (v.start === '' && v.monthly === '')) return { msg: tr('t.enter-the-amount-at-the.1fce5a', 'Enter the starting or monthly amount, the return and the number of years', '最初の額か毎月の積立、年利回り、年数を入れてください') };
        if (!decIs(s0D, '>=', 0)) return { msg: tr('t.the-amount-at-the-start-must.c9dc9e', 'The starting amount must be a number', '最初の額は数にしてください'), bad: 'start' };
        if (!decIs(mD, '>=', 0)) return { msg: tr('t.the-amount-each-month-must.eedaae', 'The monthly amount must be a number', '毎月の積立は数にしてください'), bad: 'monthly' };
        if (!decIs(rateD, '>', -100) || !decIs(rateD, '<', 100)) return { msg: tr('t.the-return-must-be-from-100.815cec', 'The return must be from −100 to 100%', '年利回りは −100〜100% にしてください'), bad: 'rate' };
        if (!n) return { msg: tr('t.the-years-must-be-a-number.09bff3', 'The term must come to a whole number of months: 20 or 2.5 years', '年数は 20 や 2.5 のように、月数が整数になる値にしてください'), bad: 'years' };
        // ((NG-709) what was put in exactly; the growth with the computer's numbers, about 15 digits)
        const s0 = v.start === '' ? 0 : boxAmount(v.start, FP.money), m = v.monthly === '' ? 0 : boxAmount(v.monthly, FP.money), R = boxAmount(v.rate, FP.rate), paidD = (k) => decAdd(s0D, decMul(mD, decOf(k)));
        const i = v.comp === 'month' ? R / 100 / 12 : Math.pow(1 + R / 100, 1 / 12) - 1;
        // ((2.3.0, NG-744) beside it in whole numbers, for the digits of a large amount)
        const bM = fxOf(mD), bI = v.comp === 'month' ? FX1 + fxOf(rateD) / 1200n : fxRoot12(FX1 + fxOf(rateD) / 100n);
        let bal = s0, paid = s0, bB = bI === null ? null : fxOf(s0D);
        const gain = (k) => grown('yield', bal, paid, bB, fxOf(paidD(k)));
        const rowsT = [], rawT = []; // ((2.1.0, fix/money-tables, R5-06) all the digits, for the CSV)
        for (let k = 1; k <= n; k++) { bal = bal * (1 + i) + m; paid += m; if (bB !== null) bB = fxMul(bB, bI) + bM; if (k % 12 === 0 || k === n) { rowsT.push([yearLabel(k), fmtDigitsDec('yield', paidD(k)), gain(k), bigMoney('yield', bal, bB)]); rawT.push([Math.ceil(k / 12), paid, bal - paid, bal]); } }
        const RE = boxExpr(v.rate, FP.rate), s0E = v.start === '' ? '0' : boxExpr(v.start, FP.money), mE = v.monthly === '' ? '0' : boxExpr(v.monthly, FP.money); // ((2.2.0, D-060【３】) as typed
        const iE = v.comp === 'month' ? `${RE}% / 12` : `(1 + ${RE}%)^(1/12) − 1`;
        const expr = i ? `${s0E} × (1 + ${iE})^${n} + ${mE} × ((1 + ${iE})^${n} − 1) / (${iE})` : `${s0E} + ${mE} × ${n}`;
        return { rows: [{ name: tr('t.at-the-end.b7bc73', 'Final amount', '最後の額'), value: bigMoney('yield', bal, bB) + unitWord(), expr },
          { name: tr('t.put-in.947627', 'Total deposits', '入れた額'), value: moneyD('yield', paidD(n)), expr: m ? `${s0E} + ${mE} × ${n}` : '' },
          { name: tr('t.gain.96dd91', 'Gain', '増えた額'), value: signed(gain(n) + unitWord(), bal - paid), expr: '' }],
          table: { title: tr('t.year-by-year.fe5412', 'Year by year', '年ごと'), name: 'growth', wrap1: true, head: [tr('t.year.879e32', 'Year', '年'), tr('t.put-in.947627', 'Total deposits', '入れた額'), tr('t.gain.96dd91', 'Gain', '増えた額'), tr('t.amount.43dc85', 'Amount', '額')], rows: rowsT, raw: rawT } };
      }
    });
  }
  // (6) the interest on a margin buy, or the lending fee of a short, by the day: amount × rate a year × days / 365 (or 360)
  function openCarryTool() {
    return simpleTool('carry', tr('t.margin-interest-and-lending.738625', 'Margin interest and lending fee', '金利・貸株料（日割り）'), {
      invest: true,
      chips: [[tr('t.3-000-000-at-2-8-for-30-days.00a8ef', '3,000,000 at 2.8% for 30 days', '300 万円・年 2.8%・30 日'), { kind: 'interest', amount: '3000000', rate: '2.8', days: '30', basis: '365' }],
        [tr('t.lending-fee-1-1-2-500-000-14.b4754f', 'Lending fee 1.1%, 2,500,000, 14 days', '貸株料 年 1.1%・250 万円・14 日'), { kind: 'lend', amount: '2500000', rate: '1.1', days: '14', basis: '365' }]],
      fields: [
        { k: 'kind', label: tr('t.for.f78806', 'For', '種類'), opts: [['interest', tr('t.interest-bought.871e7b', 'Interest (bought)', '買方金利')], ['lend', tr('t.lending-fee-short.e8d754', 'Lending fee (short)', '貸株料（売建）')]], def: 'interest' },
        { k: 'amount', read: FP.money, label: tr('t.value-of-the-position.d929f5', 'Value of the position', '建玉金額'), def: '', ph: tr('t.e-g-3000000.b746e6', 'e.g. 3000000', '例：3000000') },
        { k: 'rate', read: FP.rate, label: tr('t.rate-a-year.755f63', 'Annual rate (%)', '年率（%）'), def: '', ph: tr('t.e-g-2-8.8aae63', 'e.g. 2.8', '例：2.8') },
        { k: 'days', read: FP.count, label: tr('t.days.f6bb0f', 'Days', '日数'), def: '', ph: tr('t.e-g-30.606d7c', 'e.g. 30', '例：30') },
        { k: 'basis', label: tr('t.days-in-a-year.39d3f8', 'Days in a year', '1 年の日数'), opts: [['365', '365'], ['360', '360']], def: '365' },
        { k: 'n', read: FP.shares, label: tr('t.shares-for-a-share.d7a33c', 'Shares (for the amount per share)', '株数（1 株あたりを出す）'), def: '', ph: tr('t.e-g-3000.a8b542', 'e.g. 3000', '例：3000'), more: true }
      ],
      hint: tr('t.cost-value-rate-a-year-days.d94d3d', 'Cost = value × rate a year × days / days in a year, rounded down. The days are those your broker counts (often from the settlement day of the opening to that of the closing).', '費用 ＝ 建玉金額 × 年率 × 日数 ÷ 1 年の日数（切り捨て）。日数は証券会社の数え方によります（建てた日と返した日の受渡日の間など）。'),
      caution: tr('t.rates-and-the-way-days-are.189dd4', 'Rates and the way days are counted differ from broker to broker and can change.', '前提：金利・貸株料の率と日数の数え方は、証券会社や時期で違います。'),
      run: async (v) => {
        if (!v.amount || v.rate === '' || !v.days) return { msg: tr('t.enter-the-value-the-rate-and.740766', 'Enter the value, the rate and the number of days', '建玉金額、年率、日数を入れてください') };
        const aD = boxDec(v.amount, FP.money), rateD = boxDec(v.rate, FP.rate), dD = boxDec(v.days, FP.count), B = v.basis === '360' ? 360 : 365, nD = v.n === '' ? null : boxDec(v.n, FP.shares);
        if (!decIs(aD, '>', 0)) return { msg: tr('t.the-value-must-be-a-number.34bafa', 'The value must be a number above 0', '建玉金額は 0 より大きい数にしてください'), bad: 'amount' };
        if (!decIs(rateD, '>=', 0) || !decIs(rateD, '<', 100)) return { msg: tr('t.the-rate-must-be-from-0-to.ebcacc', 'The rate must be from 0 to 100%', '年率は 0〜100% にしてください'), bad: 'rate' };
        if (countRatio(v.days)) return countMsg(tr('t.days.f6bb0f', 'Days', '日数'), '30', 'days');
        if (!shareCount(dD)) return { msg: tr('t.the-days-must-be-a-whole.902509', 'The number of days must be a whole number above 0', '日数は 1 以上の整数にしてください'), bad: 'days' };
        if (countRatio(v.n)) return countMsg(tr('t.shares.d15dcb', 'Shares', '株数'), '100', 'n');
        if (v.n !== '' && !shareCount(nD)) return { msg: tr('t.the-shares-must-be-a-whole.c886d8', 'The number of shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n' };
        // ((2.2.0, D-060【３】) the expressions from the boxes as typed; the cost (rounded down) as an exact decimal for the row of a share
        const AE = boxExpr(v.amount, FP.money), RE = boxExpr(v.rate, FP.rate), dE = boxExpr(v.days, FP.count);
        const costD = floorMoneyDec(decMul(aD, decPct(rateD), dD), { m: BigInt(B), e: 0 });
        const e = `${AE} × ${RE}% × ${dE} / ${B}`;
        const rows = [{ name: v.kind === 'lend' ? tr('t.lending-fee.3492be', 'Lending fee', '貸株料') : tr('t.interest.3a1201', 'Interest', '金利'), small: trf('t.days-rounded-down.b35c95', '{0} days, rounded down', '{0} 日分（切り捨て）', groupedNum(decText(dD))), value: moneyD('carry', costD), expr: floorMoneyE(e) },
          { name: tr('t.a-day.4286c1 (rate)', 'A day', '1 日あたり'), value: fmtDigitsDec('carry', { n: decMul(aD, decPct(rateD)), d: { m: BigInt(B), e: 0 } }, priceAuto()) + unitWord(), expr: `${AE} × ${RE}% / ${B}` }];
        if (nD) rows.push({ name: tr('t.a-share.7275eb', 'Per share', '1 株あたり'), small: v.kind === 'lend' ? tr('t.the-price-must-fall-this.ec8cd0', 'how much further the price must fall to break even', '損益ゼロまでに必要な値下がり') : tr('t.the-price-must-rise-this.0cfc8d', 'how much further the price must rise to break even', '損益ゼロまでに必要な値上がり'), value: fmtDigitsDec('carry', { n: costD, d: nD }, priceAuto()) + unitWord(), expr: `${decExpr(costD)} / ${boxExpr(v.n, FP.shares)}` });
        return { rows };
      }
    });
  }
  // (7) a foreign stock in the money of the region, with the exchange rates of the app (the converter's, updated as set
  // in the settings) or a rate typed: its value now, and with the price and the rate when it was bought, the profit or
  // loss split into the part of the price and the part of the exchange rate
  const FX_CURS = ['USD', 'EUR', 'GBP', 'CNY', 'HKD', 'KRW', 'TWD', 'AUD', 'CAD', 'CHF', 'SGD', 'INR', 'JPY'];
  // ((2.2.0, D-060【３】) the rate as the engine gave it (a decimal text above 0, for the expressions), or ''
  // ((2.3.1, NG-176) by "to", as a typed conversion and the line of the history: the engine then takes both currencies from the same source of rates. The ratio of the two goes through the euro, with
  // the rates of two sources, which may be of two days: 100 PEN was 4612.23 JPY in the converter and 4641.88 JPY in the history. The ratio only says whether both are currencies that it knows.
  // 1E25 of it: an amount of money has 4 decimals, whatever the digits asked for)
  /** @param {string} cur @param {string} home @param {any[]} [notes] takes what the engine says beside it, which it says once: the rates are old @returns {Promise<string>} */
  async function fxRateText(cur, home, notes = []) {
    // ((2.2.0, fix/engine-gate-tools) through the gate (askEngine), as the unit price's amounts
    const opts = engineOpts.value({ approx: 'approx', grouping: false, base: 10, notation: 'auto', fraction: 'decimal', units: 'none', precision: 30 });
    const rate = (t) => (/^[\d.]+(E[-+]?\d+)?$/.test(t) && decIs(QalcCore.numbers.parseDec(t), '>', 0) ? t : '');
    const r = await askEngine(`(1 (${cur})) / (1 (${home}))`, opts, 3000), ratio = rate(r.kind === 'value' ? r.last.replace(/−/g, '-') : '');
    notes.push(...r.messages);
    if (!ratio) return '';
    const w = await askEngine(`1E25 ${cur} to ${home}`, opts, 3000), m = notes.push(...w.messages) >= 0 && w.kind === 'value' ? /(\d[\d.]*)(?:E([-+−]?\d+))?/.exec(w.last) : null;
    return (m && rate(m[1] + 'E' + (Number((m[2] || '0').replace('−', '-')) - 25))) || ratio; // num-ok: count (the exponent)
  }
  function openFxStockTool() {
    // (the money of the region by its code, the yen as 円 in Japanese)
    const home = MONEY().cur, def = home === 'USD' ? 'EUR' : 'USD', homeName = JA && home === 'JPY' ? '円' : home;
    // ((2.1.0, B-10 R5-10: ChatGPT's fifth review) the names of the examples made from the currency they put: "10 shares at 150 USD" put
    // EUR where the money of the region is the dollar; in Japanese the rates in the money of the region (円 only for the yen)
    const defName = JA ? { USD: 'ドル', EUR: 'ユーロ' }[def] || def + ' ' : def;
    // ((2.4.0, TL-2) the currency of the stock in the name of its rate: a rate typed for the dollar was taken for the pound when the currency was changed, under "Rate now (1 = … 円)", which names none
    const rateName = (/** @type {unknown} */ c) => trf('t.rate-now-1.d10ffe', 'Rate now (1 {1} = … {0})', '今のレート（1 {1} = … {0}）', homeName, /^[A-Za-z]{3}$/.test(String(c || '').trim()) ? String(c).trim().toUpperCase() : def);
    return simpleTool('fxstock', tr('t.foreign-stocks-in-your-money.633222', 'Foreign stocks in your money', '外国株を自国通貨で'), {
      invest: true,
      chips: [[trf('t.10-shares-at-150.ed9a48', '10 shares at 150 {0}', '150 {0}の株を 10 株', defName), { cur: def, price: '150', n: '10', rate: '', bought: '', boughtRate: '' }],
        [trf('t.bought-at-120-rate-140-now.46f3c6', 'Bought at 120 (rate 140), now 150 (rate 155)', '120 {0}（140 {1}）で買い、今 150 {0}（155 {1}）', defName, homeName), { cur: def, price: '150', n: '10', rate: '155', bought: '120', boughtRate: '140' }]],
      fields: [
        { k: 'cur', bk: 'currency', label: tr('t.currency-of-the-stock.85c4d6', 'Currency of the stock', '株の通貨'), def, ph: 'USD', chips: () => FX_CURS.filter((c) => c !== home).slice(0, 3),
          pick: { name: tr('t.choose-a-currency.be859f', 'Choose a currency', '通貨を選ぶ'), open: (now, put) => { loadCatalog('units').then(() => pickUnit({ kind: 'Currency', now: now.trim().toUpperCase(), only: true }, (it) => put(it.name)), () => {}); } } },
        { k: 'price', read: FP.money, label: tr('t.price-now-in-it.85ce8e', 'Price now (in that currency)', '現在の株価（外貨）'), def: '', ph: tr('t.e-g-150.cd29eb', 'e.g. 150', '例：150') },
        { k: 'n', read: FP.shares, label: tr('t.shares.d15dcb', 'Shares', '株数'), def: '', ph: tr('t.e-g-10.a68658', 'e.g. 10', '例：10') },
        { k: 'rate', bk: 'pos', read: FP.money, label: rateName(def), labelFor: (v) => rateName(v.cur), def: '', ph: tr('t.the-app-s-rate.8b1b3b', 'the app\'s rate', 'アプリのレート') },
        { k: 'bought', read: FP.money, label: tr('t.bought-at-in-it.9ee796', 'Bought at (in that currency)', '買値（外貨）'), def: '', ph: tr('t.e-g-120.43aa0b', 'e.g. 120', '例：120'), more: true },
        { k: 'boughtRate', bk: 'pos', read: FP.money, label: tr('t.rate-when-bought.eba81f', 'Rate when bought', '買ったときのレート'), def: '', ph: tr('t.e-g-140.00e9d4', 'e.g. 140', '例：140'), more: true }
      ],
      hint: tr('t.value-price-shares-rate-with.4c7af7', 'Value = price × shares × rate. With the price and the rate when bought: profit = shares × (price × rate − bought × rate then), of which shares × (price − bought) × rate then comes from the price and the rest from the exchange rate.', '評価額 ＝ 株価 × 株数 × レート。買値と買ったときのレートを入れると、損益 ＝ 株数 ×（株価 × レート − 買値 × 当時のレート）。うち株価の分は 株数 ×（株価 − 買値）× 当時のレート、残りが為替の分です。'),
      caution: tr('t.with-the-exchange-rates-of.919000', 'With the exchange rates of the app (not a broker\'s, which adds a spread), without fees or tax.', '前提：アプリの為替レート（証券会社の為替手数料は含みません）で、手数料と税は考えません。'),
      run: async (v) => {
        const cur = String(v.cur || '').trim().toUpperCase();
        if (!/^[A-Z]{3}$/.test(cur)) return { msg: tr('t.write-the-currency-as-its.89cc57', 'Write the currency as its code, such as USD', '通貨は USD のようなコードで書いてください'), bad: 'cur' };
        if (cur === home) return { msg: tr('t.choose-a-currency-other-than.cd2a8c', 'Choose a currency other than your own', '自国通貨と違う通貨を選んでください'), bad: 'cur' };
        if (!v.price || !v.n) return { msg: tr('t.enter-the-price-and-the.4d4876', 'Enter the price and the shares', '株価と株数を入れてください') };
        const pD = boxDec(v.price, FP.money), nD = boxDec(v.n, FP.shares);
        if (!decIs(pD, '>=', 0)) return { msg: tr('t.the-price-must-be-a-number.23c622', 'The price must be a number', '株価は数にしてください'), bad: 'price' };
        if (countRatio(v.n)) return countMsg(tr('t.shares.d15dcb', 'Shares', '株数'), '10', 'n');
        if (!decIs(nD, '>', 0)) return { msg: tr('t.the-shares-must-be-a-number.10964f', 'The number of shares must be above 0', '株数は 0 より大きい数にしてください'), bad: 'n' };
        const typed = v.rate !== '';
        if (typed && !decIs(boxDec(v.rate, FP.money), '>', 0)) return { msg: tr('t.the-rate-must-be-a-number.efa4bd', 'The rate must be a number above 0', 'レートは 0 より大きい数にしてください'), bad: 'rate' };
        let rE = typed ? boxExpr(v.rate, FP.money) : '';
        if (!typed) { rE = await fxRateText(cur, home); if (!rE) return { msg: trf('t.no-exchange-rate-for-type.b5ec4c', 'There is no exchange rate for {0}: type the rate', '{0} の為替レートがありません。レートを入れてください', cur), bad: 'cur' }; }
        const homeDec = { m: 'dec', n: MONEY().dec, zeros: true }, pE = boxExpr(v.price, FP.money), nE = boxExpr(v.n, FP.shares);
        // ((2.2.0, D-060【３】 continued) the values from the decimals: the price and the shares typed, the rate typed or the engine's text
        const rD = QalcCore.numbers.parseDec(rE.replace('−', '-'));
        const rateT = groupedNum(roundDigits(decText(rD), 'dec', 4, false));
        /** @type {any[]} */
        const rows = [{ name: tr('t.value-now.ed14dc', 'Value now', '評価額'), small: typed ? trf('t.at-the-rate-typed-1.5b4931', 'at the rate typed: 1 {0} = {1} {2}', '入れたレート：1 {0} = {1} {2}', cur, rateT, homeName) : trf('t.1-the-app-s-rate.5f8a74', '1 {0} = {1} {2} (the app\'s rate, {3})', '1 {0} = {1} {2}（アプリのレート、{3}）', cur, rateT, homeName, fmtTime(ratesTime)),
          value: fmtDigitsDec('fxstock', decMul(pD, nD, rD), homeDec) + unitWord(), expr: typed ? `${pE} × ${nE} × ${rE}` : `${pE} ${cur} × ${nE} to ${home}` },
          { name: trf('t.in.ebba36', 'In {0}', '{0} で', cur), value: seenExact(groupedNum(roundDigits(decText(decMul(pD, nD)), 'dec', 4, false)), decText(decMul(pD, nD))) + ' ' + cur, expr: `${pE} ${cur} × ${nE}`, exact: { input: decText(decMul(pD, nD)) + ' ' + cur, value: decText(decMul(pD, nD)) } }]; // ((2.3.1, T-10) with its currency: #n of 1,500 EUR was 1500
        if (v.bought !== '' || v.boughtRate !== '') {
          const bD = boxDec(v.bought, FP.money), rbD = boxDec(v.boughtRate, FP.money);
          if (!decIs(bD, '>=', 0)) return { msg: tr('t.the-price-bought-at-must-be.953c30', 'The buying price must be a number', '買値は数にしてください'), bad: 'bought' };
          if (!decIs(rbD, '>', 0)) return { msg: tr('t.enter-the-rate-when-bought.c2f15f', 'Enter the rate when bought too', '買ったときのレートも入れてください'), bad: 'boughtRate' };
          const bE = boxExpr(v.bought, FP.money), rbE = boxExpr(v.boughtRate, FP.money);
          const pl = decMul(nD, decAdd(decMul(pD, rD), decNeg(decMul(bD, rbD)))), byPrice = decMul(nD, decAdd(pD, decNeg(bD)), rbD), byRate = decMul(nD, pD, decAdd(rD, decNeg(rbD)));
          rows.push({ name: trf('t.profit-or-loss-in.02968d', 'Profit or loss in {0}', '損益（{0}）', homeName), value: signedD(fmtDigitsDec('fxstock', pl, homeDec) + unitWord(), pl), expr: `${nE} × (${pE} × ${rE} − ${bE} × ${rbE})` },
            { name: tr('t.from-the-price.2d0b9b', 'From the price', 'うち株価の分'), value: signedD(fmtDigitsDec('fxstock', byPrice, homeDec) + unitWord(), byPrice), expr: `${nE} × (${pE} − ${bE}) × ${rbE}` },
            { name: tr('t.from-the-exchange-rate.848f94', 'From the exchange rate', 'うち為替の分'), value: signedD(fmtDigitsDec('fxstock', byRate, homeDec) + unitWord(), byRate), expr: `${nE} × ${pE} × (${rE} − ${rbE})` });
        }
        return { rows };
      }
    });
  }
  // ---- Dates: days between, a date after n days, an age; in Japanese also the era and the zodiac
  // (the eras from their first day: 1989-01-07 is Shōwa 64, 1989-01-08 Heisei 1)
  const ERAS = [['令和', 'Reiwa', 2019, 5, 1], ['平成', 'Heisei', 1989, 1, 8], ['昭和', 'Shōwa', 1926, 12, 25], ['大正', 'Taishō', 1912, 7, 30], ['明治', 'Meiji', 1868, 1, 25]];
  const ETO = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'], ETO10 = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  function eraOf(y, m, d) {
    for (const [ja, en, ey, em, ed] of ERAS) if (y > ey || (y === ey && (m > em || (m === em && d >= ed)))) { const n = y - ey + 1; return { name: JA ? ja : en, n, text: (JA ? ja : en + ' ') + (n === 1 ? (JA ? '元' : '1') : n) + (JA ? '年' : '') }; }
    return null;
  }
  // the word for today in the languages of the app: typed in any of them, or put by the chip of the date box. ((2.1.0, R4-10) The chip
  // of French (aujourd’hui, its apostrophe curly), Italian, Indonesian and Portuguese put a word this did not know: "Write the date as …")
  const TODAY_WORDS = ['today', 'heute', 'hoy', "aujourd'hui", 'oggi', 'hari ini', 'hoje', '오늘', '今日', '今天'];
  const isToday = (t) => { const k = (s) => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim(); return TODAY_WORDS.concat([tr('t.today.2dd2be', 'today', '今日')]).some((w) => k(w) === k(t)); };
  // a date typed: 2026-11-19, 2026/11/19, 2026.11.19, 19.11.2026, today; in Japanese also 令和8年11月19日, R8.11.19
  // ((2.6.0, L75, the owner's decision of 2027-01-02) 1/6, 1月6日: the 6th of January of this year, where the month is written first and in one way only: in Japanese, Korean and Chinese. In
  // the other languages 1/6 is that day or the 1st of June, and is not read. What it was read as is said beside the box (readAs)
  /** @param {any} t @returns {number[] | null} */
  function noYear(t) {
    const m = /^(?:ja|ko|zh)/.test(LANG) ? /^(\d{1,2})\s*(?:[/-]|[月월])\s*(\d{1,2})\s*[日일]?$/.exec(String(t || '').trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))) : null;
    return m ? [Number(m[1]), Number(m[2])] : null; // num-ok: count (a month and a day)
  }
  /** @param {any} t */
  const readAs = (t) => { const o = noYear(t) ? parseDate(t) : null; return o && !o.bad ? '→ ' + dateText(o) : ''; };
  function parseDate(t) {
    t = String(t || '').trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
    if (!t) return null;
    if (isToday(t)) { const d = clock.date(); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }; }
    let m = t.match(/^(\d{4})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})\s*日?$/);
    if (!m && (m = t.match(/^(\d{1,2})\s*[./-]\s*(\d{1,2})\s*[./-]\s*(\d{4})$/))) m = [m[0], m[3], LANG === 'en' && /\//.test(t) ? m[1] : m[2], LANG === 'en' && /\//.test(t) ? m[2] : m[1]];
    let y, mo, d;
    const short = m ? null : noYear(t); // (L75)
    if (short) { y = clock.date().getFullYear(); mo = short[0]; d = short[1]; } else if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; }
    else {
      const e = t.match(/^(令和|平成|昭和|大正|明治|[RHSTMrhstm])\s*(元|\d{1,2})\s*[年.]\s*(\d{1,2})\s*[月.]\s*(\d{1,2})\s*日?$/);
      if (!e) return null;
      const k = { 令和: 0, R: 0, r: 0, 平成: 1, H: 1, h: 1, 昭和: 2, S: 2, s: 2, 大正: 3, T: 3, t: 3, 明治: 4, M: 4, m: 4 }[e[1]];
      y = ERAS[k][2] + (e[2] === '元' ? 1 : +e[2]) - 1; mo = +e[3]; d = +e[4];
      const era = eraOf(y, mo, d);
      if (!era || era.name !== (JA ? ERAS[k][0] : ERAS[k][1])) return { bad: 'era' };
    }
    const dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null; // clock-ok: calendar (whole days counted from 1970 in UTC, not the time now)
    return { y, m: mo, d };
  }
  const dayNum = (o) => Math.round(Date.UTC(o.y, o.m - 1, o.d) / 86400000);
  const fromDay = (n) => { const d = new Date(n * 86400000); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; }; // clock-ok: calendar (whole days counted from 1970 in UTC, not the time now)
  const WEEK = () => [tr('t.sun.48c98c', 'Sun', '日'), tr('t.mon.24b2a0', 'Mon', '月'), tr('t.tue.529541', 'Tue', '火'), tr('t.wed.23408b', 'Wed', '水'), tr('t.thu.3593cc', 'Thu', '木'), tr('t.fri.bbd6e3', 'Fri', '金'), tr('t.sat.6b782d', 'Sat', '土')];
  // ((2.1.0, A09) the year with four digits (0500-06-15), as a date box reads it again)
  const dateText = (o) => { const w = WEEK()[new Date(Date.UTC(o.y, o.m - 1, o.d)).getUTCDay()]; const z = (n) => String(n).padStart(2, '0'); return JA ? `${o.y}年${o.m}月${o.d}日（${w}）` : `${String(o.y).padStart(4, '0')}-${z(o.m)}-${z(o.d)} (${w})`; }; // clock-ok: calendar (whole days counted from 1970 in UTC, not the time now)
  // ((2.1.0, A09) the dates a date box reads (the years 100 to 9999: four digits; Date.UTC takes 0–99 as 1900–1999): a date worked out
  // outside them is said, not shown as "NaN-NaN-NaN (undefined)" (2026-12-13 + 100,000,000 days, past what a Date holds) or as "0-11-24")
  const dateIn = (o) => !!o && Number.isInteger(o.y) && o.y >= 100 && o.y <= 9999;
  function openDateTool() {
    const today = () => QalcCore.clock.localDay(clock.date()); // ((2.2.1, K10) the day of the phone's own zone, as the core writes it
    const modes = [['after', tr('t.n-days-after.f6b1b5', 'n days later', '○日後')], ['between', tr('t.days-between.866a32', 'Days between', '日数の差')], ['age', tr('t.age.ff9f1f', 'Age', '年齢')]].concat(JA ? [['era', '和暦・干支']] : []);
    return simpleTool('date', tr('t.dates.842b7b', 'Dates', '日付'), {
      reads: (v) => ({ d1: v.mode === 'age' ? '' : readAs(v.d1), d2: readAs(v.d2) }),
      chips: [[tr('t.100-days-from-today.db4141', '100 days from today', '今日から 100 日後'), { mode: 'after', d1: today(), n: '100' }], [tr('t.days-to-2027-01-01.2f0e79', 'Days to 2027-01-01', '2027 年 1 月 1 日までの日数'), { mode: 'between', d1: today(), d2: '2027-01-01' }]].concat(JA ? [['昭和64年1月7日', { mode: 'era', d1: '1989-01-07' }]] : []),
      fields: [
        { k: 'mode', label: tr('t.find.df251b', 'Find', '求めるもの'), opts: modes, def: 'after' },
        { k: 'd1', label: tr('t.date.eb9a4b', 'Date', '日付'), labelFor: (v) => (v.mode === 'age' ? tr('t.birthday.a6b9d6', 'Birthday', '誕生日') : tr('t.date.eb9a4b', 'Date', '日付')), def: today, ph: JA ? '2026-11-19、令和8年11月19日' : '2026-11-19', kind: 'date', chips: () => [tr('t.today.2dd2be', 'today', '今日')] },
        { k: 'n', more1: '−', read: FP.count, label: tr('t.days.f6bb0f', 'Days', '日数'), def: '100', ph: tr('t.e-g-100-or-30.596d89', 'e.g. 100 or −30', '例：100、−30'), when: (v) => v.mode === 'after' },
        { k: 'd2', label: tr('t.second-date.b48b6e', 'Second date', 'もう 1 つの日付'), labelFor: (v) => (v.mode === 'age' ? tr('t.age-on-this-date-empty-today.fc6ba3', 'Age on this date (empty: today)', 'この日の年齢（空なら今日）') : tr('t.second-date.b48b6e', 'Second date', 'もう 1 つの日付')), def: '', ph: '2027-01-01', kind: 'date', when: (v) => v.mode === 'between' || v.mode === 'age' }
      ],
      hint: tr('t.dates-as-2026-11-19-or-today.c64791', 'Dates as 2026-11-19 (or "today"). Days between counts the days from the first date to the second; an age is in full years on the second date (today if empty).', '日付は 2026-11-19 か「今日」（日本語では 令和8年11月19日 も）。日数の差は 1 つめから 2 つめまでの日数、年齢は 2 つめの日（空なら今日）の満年齢です。'),
      run: async (v) => {
        const a = v.mode === 'age' && noYear(v.d1) ? null : parseDate(v.d1); // (a birthday has its year)
        if (!v.d1) return { msg: tr('t.enter-a-date.64ceee', 'Enter a date', '日付を入れてください') };
        if (!a || a.bad) return { msg: a && a.bad ? tr('t.that-date-is-not-in-that-era.09579e', 'That date is not in that era', 'その日付は、その元号の期間にありません（例：昭和64年は1月7日まで）') : tr('t.write-the-date-as-2026-11-19.8fe7f0', 'Write the date as 2026-11-19', '日付は 2026-11-19 のように書いてください'), bad: 'd1' };
        if (v.mode === 'after') {
          const afterD = boxDec(v.n, FP.count), n = decWhole(afterD) && decIs(decAbs(afterD), '<=', 1e7) ? Number(decText(afterD)) : 1e8; // num-ok: count (more than any date here)
          if (countRatio(v.n)) return countMsg(tr('t.days.f6bb0f', 'Days', '日数'), '100', 'n');
          if (!decWhole(afterD)) return { msg: tr('t.the-days-must-be-a-whole.177436', 'The number of days must be a whole number, such as 100 or −30', '日数は 100 や −30 のような整数にしてください'), bad: 'n' };
          const r = fromDay(dayNum(a) + n);
          if (!dateIn(r)) return { msg: tr('t.that-date-would-be-outside.d7e9cf', 'That date would be outside the years 100 to 9999', 'その日付は 100〜9999 年の範囲の外になります'), bad: 'n' };
          return { rows: [{ name: n >= 0 ? trf('t.days-after.13dc64', '{0} days later', '{0} 日後', fmtNum(n)) : trf('t.days-before.f88725', '{0} days earlier', '{0} 日前', fmtNum(-n)), value: dateText(r) + (JA && eraOf(r.y, r.m, r.d) ? '　' + eraOf(r.y, r.m, r.d).text : ''), expr: '' }] };
        }
        if (v.mode === 'era') {
          const e = eraOf(a.y, a.m, a.d), k = ((a.y - 4) % 12 + 12) % 12, k10 = ((a.y - 4) % 10 + 10) % 10;
          return { rows: [{ name: '和暦', value: e ? e.text + a.m + '月' + a.d + '日' : '明治より前', expr: '' }, { name: '干支（その年）', small: '1 月 1 日で替わるものとします', value: ETO10[k10] + ETO[k] + '（' + ETO[k] + '年）', expr: '' }, { name: '曜日', value: WEEK()[new Date(Date.UTC(a.y, a.m - 1, a.d)).getUTCDay()] + '曜日', expr: '' }] }; // clock-ok: calendar (whole days counted from 1970 in UTC, not the time now)
        }
        const b = v.d2 ? parseDate(v.d2) : v.mode === 'age' ? parseDate('today') : null;
        if (!v.d2 && v.mode === 'between') return { msg: tr('t.enter-the-second-date.3beeee', 'Enter the second date', 'もう 1 つの日付を入れてください') };
        if (!b || b.bad) return { msg: tr('t.write-the-second-date-as.602479', 'Write the second date as 2027-01-01', 'もう 1 つの日付は 2027-01-01 のように書いてください'), bad: 'd2' };
        if (v.mode === 'between') {
          const n = dayNum(b) - dayNum(a);
          return { rows: [{ name: tr('t.days.f6bb0f', 'Days', '日数'), small: tr('t.from-the-first-date-to-the.c868bd', 'from the first date to the second', '1 つめから 2 つめまで'), value: fmtNum(n) + tr('t.days.e72d54', ' days', ' 日'), expr: '' }, { name: tr('t.weeks.7d7526', 'Weeks', '週'), value: trf('t.weeks-days.d8d968', '{0} weeks {1} days', '{0} 週 {1} 日', (n < 0 ? '−' : '') + fmtNum(Math.trunc(Math.abs(n) / 7)), (n < 0 && n % 7 ? '−' : '') + Math.abs(n % 7)), expr: '' }] };
        }
        let age = b.y - a.y;
        if (b.m < a.m || (b.m === a.m && b.d < a.d)) age--;
        if (age < 0) return { msg: tr('t.the-birthday-must-be-before.bc8831', 'The birthday must be before the second date', '誕生日は 2 つめの日付より前にしてください'), bad: 'd1' };
        const nb = { y: b.y + ((b.m > a.m || (b.m === a.m && b.d >= a.d)) ? 1 : 0), m: a.m, d: a.d };
        const nbOk = parseDate(String(nb.y).padStart(4, '0') + '-' + nb.m + '-' + nb.d) || { y: nb.y, m: 3, d: 1 }; // (29 February: 1 March in other years)
        // ((A09) no next birthday after 9999)
        return { rows: [{ name: tr('t.age.ff9f1f', 'Age', '満年齢'), value: trf('t.years.278c09', '{0} years', '{0} 歳', age), expr: '' }].concat(dateIn(nbOk) ? [{ name: tr('t.next-birthday.edbef9', 'Next birthday', '次の誕生日'), small: trf('t.in-days.0e70e6', 'in {0} days', 'あと {0} 日', dayNum(nbOk) - dayNum(b)), value: dateText(nbOk), expr: '' }] : []) };
      }
    });
  }
  // ---- Times: h:mm plus or minus h:mm, the hours worked (end − start − break) × the pay an hour
  function parseHM(t) {
    const s = String(t || '').trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/[：]/g, ':');
    let m = s.match(/^(\d{1,3}):(\d{1,2})$/);
    if (m && +m[2] < 60) return +m[1] * 60 + +m[2];
    // (2.6.0, D-278: 5pm, 5:30 pm, 9 a.m.; 12am is midnight)
    const ap = /^(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?$/i.exec(s);
    if (ap) return +ap[1] >= 1 && +ap[1] <= 12 && +(ap[2] || 0) < 60 ? (+ap[1] % 12 + (/p/i.test(ap[3]) ? 12 : 0)) * 60 + +(ap[2] || 0) : NaN; // num-ok: count (hours and minutes of two figures)
    // (1.16.0, T3: 17時半, 午後5時, 午前9時30分 as times)
    const pm = /^午後/.test(s) ? 12 * 60 : 0;
    const s2 = s.replace(/^午[前後]\s*/, '');
    m = s2.match(/^(\d{1,2})\s*時半$/);
    if (m) return +m[1] * 60 + 30 + (+m[1] < 12 ? pm : 0);
    m = s2.match(/^(\d{1,3})\s*(h|時間?)\s*(?:(\d{1,2})\s*(m|min|分)?)?$/i);
    if (m && (!m[3] || +m[3] < 60)) return +m[1] * 60 + (m[3] ? +m[3] : 0) + (+m[1] < 12 ? pm : 0);
    m = s.match(/^(\d{1,4})\s*(m|min|分)$/i);
    if (m) return +m[1];
    return NaN;
  }
  const hmText = (min) => { const neg = min < 0; min = Math.abs(Math.round(min)); return (neg ? '−' : '') + Math.floor(min / 60) + ':' + String(min % 60).padStart(2, '0'); };
  // ((2.1.0, fix/time-ampm-twelve, B-10 C2: ChatGPT's sixth review of 12-14, the owner's choice) 午前12時 and 午後12時 (and 12時半,
  // 12時30分) are read two ways, midnight or noon: the minutes after 12 when a time is written so, else null. Both were 12:00 (an end
  // at 1:00 gave 13 hours). "12時間" is a length, not a time of the day: not this
  function ampm12(t) {
    const s = String(t || '').trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
    const m = /^午[前後]\s*12\s*時(?!間)\s*(?:(半)|(\d{1,2})\s*分?)?$/.exec(s);
    return m && (!m[2] || +m[2] < 60) ? (m[1] ? 30 : m[2] ? +m[2] : 0) : null;
  }
  // the message and the two choices for a box with such a time (k): midnight 0:mm or noon 12:mm
  function ampm12Ask(v, k) {
    const mm = ampm12(v[k]);
    if (mm === null) return null;
    return { msg: trf('t.is-read-two-ways-midnight-or.e469cd', '“{0}” is read two ways: midnight {1} or noon {2}. Which one?', '「{0}」は、深夜 {1} とも正午 {2} とも読めます。どちらですか？', String(v[k]).trim(), hmText(mm), hmText(720 + mm)), bad: k,
      choices: [[trf('t.midnight.c61bee', 'Midnight {0}', '深夜 {0}', hmText(mm)), k, hmText(mm)], [trf('t.noon.ce34da', 'Noon {0}', '正午 {0}', hmText(720 + mm)), k, hmText(720 + mm)]] };
  }
  // ((2.6.0, L76, the owner's decision of 2027-01-02) a break written 45 is of 45 minutes, and the box says so)
  /** @param {any} t */
  const bareMin = (t) => /^\s*[1-9１-９][\d０-９]{0,2}\s*$/.test(t || '');
  function openTimeTool() {
    return simpleTool('time', tr('t.times.4b0f91', 'Times', '時間'), {
      reads: (v) => (v.mode === 'work' && bareMin(v.brk) ? { brk: '→ ' + trf('t.minutes.24a671', '{0} minutes', '{0} 分', v.brk.trim()) } : {}),
      chips: [[tr('t.worked-9-00-17-30-break-1-00.2304a8', 'Worked 9:00–17:30, break 1:00', '9:00〜17:30・休憩 1:00'), { mode: 'work', t1: '9:00', t2: '17:30', brk: '1:00', wage: '' }], [tr('t.1-45-2-30.588add', '1:45 + 2:30', '1:45 ＋ 2:30'), { mode: 'add', t1: '1:45', t2: '2:30', op: 'plus' }]],
      fields: [
        { k: 'mode', label: tr('t.find.df251b', 'Find', '求めるもの'), opts: [['work', tr('t.hours-worked.dfa740', 'Hours worked', '勤務時間')], ['add', tr('t.h-mm-h-mm.19aadc', 'h:mm ± h:mm', '時:分の足し引き')]], def: 'work' },
        { k: 't1', only1: LANG === 'ja' ? '午前 午後 時 分 半' : 'am pm h min', label: tr('t.start-first.7b0e14', 'Start / first', '始め・1 つめ'), def: '9:00', ph: '9:00', kind: 'time' },
        { k: 'op', label: tr('t.operation.430d32', 'Operation', '計算'), opts: [['plus', '＋'], ['minus', '−']], def: 'plus', when: (v) => v.mode === 'add' },
        { k: 't2', only1: LANG === 'ja' ? '午前 午後 時 分 半' : 'am pm h min', label: tr('t.end-second.7f40c5', 'End / second', '終わり・2 つめ'), def: '17:30', ph: '17:30', kind: 'time' },
        { k: 'brk', only1: LANG === 'ja' ? '分 時間 h m' : 'min h m', label: tr('t.break.7c9d6b', 'Break', '休憩'), def: '1:00', ph: '1:00', kind: 'time', when: (v) => v.mode === 'work', chips: () => [['0:00', tr('t.no-break.829055', 'No break', 'なし')], ['0:45', trf('t.min.e802d4', '{0} min', '{0}分', 45)], ['1:00', trf('t.min.e802d4', '{0} min', '{0}分', 60)]] },
        { k: 'wage', read: FP.money, label: tr('t.pay-an-hour.7febb8', 'Hourly pay', '時給'), def: '', ph: tr('t.e-g-1200.446472', 'e.g. 1200', '例：1200'), when: (v) => v.mode === 'work' }
      ],
      hint: tr('t.times-as-9-00-or-1-45-also.807e01', 'Times as 9:00 or 1:45 (also 2h 30m). An end before the start is taken as the next day (a night shift).', '時刻・時間は 9:00、1:45 のように（2時間30分 も可）。終わりが始めより前なら、次の日として数えます（夜勤）。'),
      run: async (v) => {
        const a = parseHM(v.t1), b = parseHM(v.t2);
        if (!v.t1 || !v.t2) return { msg: tr('t.enter-two-times-such-as-9-00.681ec1', 'Enter two times, such as 9:00 and 17:30', '9:00 と 17:30 のように、2 つの時刻を入れてください') };
        const ask = ampm12Ask(v, 't1') || ampm12Ask(v, 't2');
        if (ask) return ask;
        if (!isFinite(a)) return { msg: tr('t.write-the-time-as-9-00.c5141b', 'Write the time as 9:00', '時刻は 9:00 のように書いてください'), bad: 't1' };
        if (!isFinite(b)) return { msg: tr('t.write-the-time-as-17-30.024ad1', 'Write the time as 17:30', '時刻は 17:30 のように書いてください'), bad: 't2' };
        if (v.mode === 'add') {
          const r = v.op === 'plus' ? a + b : a - b;
          return { rows: [{ name: tr('t.result.5faa59', 'Result', '結果'), small: trf('t.hours.6c204c', '{0} hours', '{0} 時間', fmtNum(r / 60, 4)), value: hmText(r), expr: `${a} min ${v.op === 'plus' ? '+' : '−'} ${b} min to h` }] };
        }
        const br = v.brk && !/^\s*[0０]+\s*$/.test(v.brk) ? parseHM(bareMin(v.brk) ? v.brk + '分' : v.brk) : 0; // ((2.4.0, TL-3) no break, written 0)
        if (!isFinite(br)) return { msg: tr('t.write-the-break-as-1-00-or.d1f298', 'Write the break as 1:00 or 45 min', '休憩は 1:00 や 45分 のように書いてください'), bad: 'brk' };
        let w = b - a; if (w < 0) w += 24 * 60;
        w -= br;
        if (w < 0) return { msg: tr('t.the-break-is-longer-than-the.101a43', 'The break is longer than the time worked', '休憩が勤務時間より長くなっています'), bad: 'brk' };
        const rows = [{ name: tr('t.hours-worked.dfa740', 'Hours worked', '勤務時間'), small: trf('t.hours.6c204c', '{0} hours', '{0} 時間', fmtNum(w / 60, 4)), value: hmText(w), expr: '' }];
        if (v.wage) {
          const wageD = boxDec(v.wage, FP.money);
          if (!decIs(wageD, '>=', 0)) return { msg: tr('t.the-pay-must-be-a-number.6e092f', 'The pay must be a number', '時給は数にしてください'), bad: 'wage' };
          rows.push({ name: tr('t.pay.80c375', 'Pay', '給料'), value: fmtMoney({ n: decMul(wageD, decOf(w)), d: { m: 60n, e: 0 } }) + unitWord(), expr: `${boxExpr(v.wage, FP.money)} × ${w} / 60` });
        }
        return { rows };
      }
    });
  }

