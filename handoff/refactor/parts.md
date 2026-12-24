# app.js の部品のつながり（core/tools/parts.mjs で作った。手で直さない）

2.2.0 の D-056【３】：部品を本当の script にするための数。部品の外の名前（ページの関数 start() の名前でほかの部品にあるもの）を使う数 **2441**、start() の let（共有の状態）**124**。どちらも下がるだけ（core/tools/parts-limits.json、CI）。
名前空間 QC の script から start() に入る名前（今は 33：decAlign、decAdd、decMul、decNeg、decCmp、decDivText、decText、decIs、decWhole、clip、numberPart、engineNum、debounce、own、kindOf、cellsOf、numberOf、numberOr、textOr、came、firstForm、lastForm、lastPlain、noted、isNote、rotAzEl、rotMul、rotAxis、rotFix、flipZ、rotQuat、quatRot、quatSlerp）は数えない。

## 部品ごと

| 部品 | 行 | ほかの部品から使う名前 | この部品の名前を使う部品 | ほかの部品の名前（10 まで） |
|---|---|---|---|---|
| 0010-start-of-app-js.js | 1〜6 | 0 | 0 |  |
| 0020-helpers.js | 7〜518 | 4 | 54 | S, msgEl, panel, tapButton |
<<<<<<< HEAD
| 0030-bridge.js | 519〜747 | 3 | 36 | tr, commaMode, ansAgain |
| 0040-settings.js | 748〜897 | 9 | 29 | placeNumbers, autosize, applyCompactKeys, pinch, fitMatrices, histEl, previewEl, kept, releaseKept |
| 0050-number-format.js | 898〜1191 | 5 | 43 | S, statsAmbiguous, trf, treeProblem, dollarTeX |
| 0060-pro.js | 1192〜1552 | 9 | 43 | S, lastSaved, PRO_INFO, proPrompt, trf, tr, Q3, toast, DEFAULTS |
| 0070-history.js | 1553〜1781 | 12 | 23 | hasHistoryRoom, Bridge, setAnsFromPage, ansBack, ansLater, ANS_NONE, insertText, unkeptAns, askUsesOf, keptStillNewest |
| 0080-elements-1.js | 1782〜3274 | 85 | 26 | S, histEdit, histSel, histFiltered, setTextFactor, applyTextSize, history, syncLiveRow, textFactor, clampText |
| 0085-key-tabs-fit.js | 3275〜3311 | 0 | 0 |  |
| 0086-key-modes.js | 3312〜3382 | 19 | 6 | tr, tgt, insert, endsWithValue, boxSelected, tapButton, sheet, CF, histEdit, convertPane |
| 0090-elements-2.js | 3383〜4456 | 69 | 39 | toInternal, Bridge, exprEl, kept, releaseKept, ML, mlFromField, pruneTapMarks, wholeBtn, fromBand |
| 0100-giac-1.js | 4457〜5719 | 128 | 28 | Bridge, S, engineOpts, tr, MAX_RESULT, settleLoss, plainerForms, trf, ansPutIn, TAIL_RESULT |
| 0110-giac-2.js | 5720〜7208 | 83 | 29 | history, referenceParts, ansOf, insertText, setAnsFromPage, ansLaterGiven, ansLater, Bridge, ansNowIndex, setAnsNos |
| 0120-giac-3.js | 7209〜8645 | 135 | 22 | formGraphable, CF, FORMS, formValue, toast, tr, matrixExpr, boxText, resultNumbers, askText |
| 0130-next-steps-and-details-1.js | 8646〜9355 | 80 | 11 | stepJob, tr, insertText, parseMatrix, functionOfX, outerParens, plainNumber, MONEY, toolFresh, answerNumber |
| 0140-next-steps-and-details-2.js | 9356〜10757 | 28 | 8 | STEPX, tr, trf, Bridge, engineOpts, toast, sheetResolve, closeSheet, kept, releaseKept |
| 0150-a-line-of-the.js | 10758〜11952 | 133 | 46 | tr, fromBand, trf, history, exprEl, exprChanged, engineOpts, S, kept, releaseKept |
| 0160-examples.js | 11953〜12167 | 15 | 8 | tr, setExpr, exprEl, commit, toolWith, decSign, openLoanTool, openPlotWith, panelStack, closePanel |
| 0170-catalogs.js | 12168〜12942 | 28 | 12 | Bridge, tr, regionCurrency, fxRateText, I18N, panel, listTabs, trf, FN_CARD, openCard |
| 0180-plot.js | 12943〜13226 | 12 | 13 | tr, commaMode, isDigit, normalizeExpr, hasVar, Bridge, engineOpts, localMessage, sliderLetters, sliderValues |
| 0190-sliders.js | 13227〜14552 | 82 | 26 | definedVars, decSign, tr, trf, promptSheet, normalizeExpr, Bridge, toast, sheetResolve, closeSheet |
| 0200-calculus-in-the-2d.js | 14553〜14748 | 19 | 2 | tr, P, toast, toDisplay, tapButton, shownExpr, normalizeExpr, Bridge, engineOpts, displayResult |
| 0210-integrals-for-lengths-areas.js | 14749〜14994 | 11 | 9 | engineOpts, digitsPrecision, S, Bridge, timeLimit, numberPartVec, parseMatrix, VOL_N, digitsText, displayText |
| 0220-only-where-the-functions.js | 14995〜15243 | 25 | 6 | Bridge, sampleOpts, subXY, iOpts, engineOpts, parseMatrix, tr, trf, recipSqrt, askNumber |
| 0230-area.js | 15244〜15919 | 40 | 10 | tr, tapButton, buildRevolution, openShapes, P, useExample, resultSheet, valueShown, syncCurveMode, draw |
| 0240-solids-of-revolution.js | 15920〜17327 | 67 | 3 | tr, Bridge, symInfo, recipSqrt, sumVector, subXY, engineOpts, splitRoots, niceNumber, sampleOpts |
| 0250-partial-derivatives.js | 17328〜17384 | 8 | 1 | askText, hasVar, toDisplay, tr, Q3, toast, normalizeExpr, tapButton |
| 0260-volume.js | 17385〜18312 | 49 | 6 | GEO, openShapes, tr, tapButton, CUS_KINDS, CUS_DEF, Q3, toDisplay, CUS_ROWS, AND_WORD |
| 0270-regions-given-by-formulas.js | 18313〜18774 | 45 | 4 | tr, topParts, normalizeExpr, askNumber, Bridge, fullTurn, shiftSq, S, askText, trf |
| 0280-samples-for-the-graphs.js | 18775〜19201 | 31 | 3 | tr, S, gridAxis, marchCells, COLORS, VIEW3D, ZS, hexRgb, viridis, triBuf |
| 0290-3d-plot-1.js | 19202〜20674 | 63 | 20 | tr, draw3d, Bridge, shareGraph3d, sliderBox, SL_KEY3D, PRO_GATES, hasPro, sliderGif, legendWords |
| 0300-3d-plot-2.js | 20675〜21965 | 8 | 8 | Q3, viridis, hslRgb, VOL_FADE, toDisplay, tr, openTech, trf |
| 0310-3d-plot-3.js | 21966〜23142 | 16 | 6 | Q3, rasterTri, hslRgb, EXPT, draw3d, cssRgb, mixRgb, stlProfilePoly, headTank, tankTop |
| 0320-3d-plot-4.js | 23143〜24093 | 55 | 5 | Q3, shadowCrossFade, turnShadow, gl3dHide, VIEW3D, ZS, equal3dNow, niceStep, gridValues, LAMP |
| 0330-shapes-area-length-volume.js | 24094〜25056 | 48 | 6 | tr, Bridge, askNumber, rowDigits, trustedDigits, valueShown, normalizeExpr, scanBox, commaMode, askEngine |
| 0340-solid-from-a-profile.js | 25057〜25380 | 32 | 3 | tr, PRO, devFlag, trf, statVal, statPlain, glPiece, DENSITIES, panel, decSign |
| 0350-sharing-the-graphs.js | 25381〜25621 | 19 | 6 | S, hasPro, PRO_GATES, Q3, GL3D, draw3d, requestDraw3d, groupText, prettyExpr, toDisplay |
| 0360-stl-for-3d-printers.js | 25622〜25954 | 17 | 3 | tr, PRO_GATES, hasPro, Bridge, sampleOpts, noRealText, pfShape, proGate, sheetResolve, closeSheet |
| 0370-volume-from-measured-values.js | 25955〜26196 | 24 | 2 | proGate, panel, tr, tapButton, pastedDecimals, commaMode, trf, toast, resultSheet, Bridge |
| 0380-user-definitions.js | 26197〜26491 | 32 | 7 | Bridge, hasVar, tempFuncs, loadCatalog, tr, localMessage, engineOpts, trf, refreshDefined, toast |
| 0390-exchange-rates.js | 26492〜26531 | 8 | 8 | tr, I18N, panel, Bridge, trf, localMessage, invalidateCatalogs, exprChanged |
| 0400-history-search-selection.js | 26532〜26982 | 43 | 13 | histQuery, tr, histEl, toast, trf, proGate, kept, releaseKept, drawAllOlder, focusExpr |
| 0410-memory-keys.js | 26983〜27074 | 19 | 1 | S, bindPress, vibrate, tr, askEngine, engineOpts, memory, displayText, proGate, Bridge |
| 0420-what-is-new.js | 27075〜27195 | 17 | 3 | tr, kept, releaseKept, setExpr, focusExpr, commit, openStatsTool, S, settingsChanged, toast |
| 0430-display-digits-per-screen.js | 27196〜27692 | 26 | 18 | tr, digits, digitsGroupChanged, maxPrecision, deviceLocale, NF, GROUP3, statNum, toInternal, S |
| 0440-everyday-calculations.js | 27693〜28600 | 48 | 14 | GROUP3, NF, NUMFMTS, buyLine, trf, groupedNum, roundDigits, MONEY, S, hasPro |
| 0445-everyday-calculations-2.js | 28601〜29290 | 27 | 3 | joinSentences, tr, MONEY, fmtDigits, unitWord, fmtDigitsDec, seenExact, groupedNum, boxDec, FP |
| 0450-conversion.js | 29291〜29310 | 2 | 2 | regionCurrency, tr |
| 0460-statistics-1.js | 29311〜30788 | 64 | 16 | tr, GROUP3, NF, nfKey, swapNumFmt, NUMFMTS, CODECS, csvText, csvRead, approxExpr |
| 0470-statistics-2.js | 30789〜32001 | 88 | 9 | Bridge, settingsNow, statNum, tr, PRO_GATES, hasPro, nfKey, NF, nfOf, statsTextsTo |
| 0480-tools-1.js | 32002〜33407 | 110 | 12 | tr, openConverter, openProgKeys, openNotesTool, openStatsTool, openPriceTool, openPercentTool, openUnitPriceTool, openSplitTool, openLoanTool |
| 0490-tools-2.js | 33408〜34291 | 78 | 8 | tr, TOOLS, openIT, IT_FIELDS, PR_IT_UNITS, toolNorm, tapButton, panel, PR_UNITS, PR_LEVELS |
| 0500-lists.js | 34292〜34363 | 29 | 4 | tr, tapButton, closePanel, openDefs, openCatalog, history, sheet, trf, promptSheet, S |
| 0510-result-actions.js | 34364〜34477 | 21 | 12 | trf, tr, sheet, copyText, ungroupText, reviewMoment, displayText, useExample, NF, commaMode |
| 0520-settings.js | 34478〜34974 | 90 | 5 | tr, LANG_TITLE, langAutoLabel, langAutoNote, trf, localeFormat, deviceLocale, proOffered, maxPrecision, MAX_PRECISION |
| 0530-about.js | 34975〜35097 | 11 | 3 | reviewNote, tr, copyText, trf, openUrl, panel, openExamples, openManual, TERMS_READY, openTerms |
| 0540-pro.js | 35098〜35414 | 34 | 14 | tr, sheetResolve, closeSheet, tapButton, openManual, PRO_HELP, try3dLeft, trycadLeft, PRO, trf |
| 0550-export.js | 35415〜35953 | 39 | 5 | commaMode, tr, history, displayResult, toDisplay, decSign, hasPro, proPrompt, openImportFile, TOOLS |
| 0560-quick-ways-into-the.js | 35954〜36090 | 25 | 8 | tr, history, toDisplay, displayResult, tapButton, varPopEl, closeVarPop, closeSheet, closeHistSelect, closeHistSearch |
| 0570-back-pause.js | 36091〜36785 | 53 | 6 | varPopEl, closeVarPop, closeSheet, wvCancel, endHistEdit, closeHistSelect, closeHistSearch, closeDrawer, panelStack, closePanel |
| 0580-boot.js | 36786〜37129 | 61 | 7 | S, tr, hasPro, openSettings, backupTip, newsCard, kept, exprEl, reviewRec, histEl |
=======
| 0030-bridge.js | 519〜746 | 3 | 36 | tr, commaMode, ansAgain |
| 0040-settings.js | 747〜896 | 9 | 29 | placeNumbers, autosize, applyCompactKeys, pinch, fitMatrices, histEl, previewEl, kept, releaseKept |
| 0050-number-format.js | 897〜1186 | 5 | 43 | S, statsAmbiguous, trf, treeProblem, dollarTeX |
| 0060-pro.js | 1187〜1547 | 9 | 43 | S, lastSaved, PRO_INFO, proPrompt, trf, tr, Q3, toast, DEFAULTS |
| 0070-history.js | 1548〜1774 | 12 | 23 | hasHistoryRoom, Bridge, setAnsFromPage, ansBack, ansLater, ANS_NONE, insertText, unkeptAns, askUsesOf, keptStillNewest |
| 0080-elements-1.js | 1775〜3267 | 85 | 26 | S, histEdit, histSel, histFiltered, setTextFactor, applyTextSize, history, syncLiveRow, textFactor, clampText |
| 0085-key-tabs-fit.js | 3268〜3304 | 0 | 0 |  |
| 0086-key-modes.js | 3305〜3373 | 18 | 5 | tr, tgt, insert, endsWithValue, boxSelected, bindPress, vibrate, CF, histEdit, convertPane |
| 0090-elements-2.js | 3374〜4446 | 69 | 39 | toInternal, Bridge, exprEl, kept, releaseKept, ML, mlFromField, pruneTapMarks, wholeBtn, fromBand |
| 0100-giac-1.js | 4447〜5705 | 129 | 28 | Bridge, S, engineOpts, tr, MAX_RESULT, settleLoss, plainerForms, trf, ansPutIn, TAIL_RESULT |
| 0110-giac-2.js | 5706〜7193 | 83 | 29 | history, referenceParts, ansOf, insertText, setAnsFromPage, ansLaterGiven, ansLater, Bridge, ansNowIndex, setAnsNos |
| 0120-giac-3.js | 7194〜8572 | 135 | 22 | formGraphable, CF, FORMS, formValue, toast, tr, matrixExpr, boxText, resultNumbers, askText |
| 0130-next-steps-and-details-1.js | 8573〜9279 | 80 | 11 | stepJob, tr, insertText, parseMatrix, functionOfX, outerParens, plainNumber, MONEY, toolFresh, answerNumber |
| 0140-next-steps-and-details-2.js | 9280〜10681 | 28 | 8 | STEPX, tr, trf, Bridge, engineOpts, toast, sheetResolve, closeSheet, kept, releaseKept |
| 0150-a-line-of-the.js | 10682〜11874 | 133 | 46 | tr, fromBand, trf, history, exprEl, exprChanged, engineOpts, S, kept, releaseKept |
| 0160-examples.js | 11875〜12089 | 15 | 8 | tr, setExpr, exprEl, commit, toolWith, decSign, openLoanTool, openPlotWith, panelStack, closePanel |
| 0170-catalogs.js | 12090〜12864 | 28 | 12 | Bridge, tr, regionCurrency, fxRateText, I18N, panel, listTabs, trf, FN_CARD, openCard |
| 0180-plot.js | 12865〜13148 | 12 | 13 | tr, commaMode, isDigit, normalizeExpr, hasVar, Bridge, engineOpts, localMessage, sliderLetters, sliderValues |
| 0190-sliders.js | 13149〜14477 | 86 | 26 | definedVars, decSign, tr, trf, promptSheet, normalizeExpr, Bridge, toast, sheetResolve, closeSheet |
| 0200-calculus-in-the-2d.js | 14478〜14673 | 19 | 2 | tr, P, toast, toDisplay, tapButton, shownExpr, normalizeExpr, Bridge, engineOpts, displayResult |
| 0210-integrals-for-lengths-areas.js | 14674〜14919 | 11 | 9 | engineOpts, digitsPrecision, S, Bridge, timeLimit, numberPartVec, parseMatrix, VOL_N, digitsText, displayText |
| 0220-only-where-the-functions.js | 14920〜15168 | 25 | 6 | Bridge, sampleOpts, subXY, iOpts, engineOpts, parseMatrix, tr, trf, recipSqrt, askNumber |
| 0230-area.js | 15169〜15844 | 40 | 10 | tr, tapButton, buildRevolution, openShapes, P, useExample, resultSheet, valueShown, syncCurveMode, draw |
| 0240-solids-of-revolution.js | 15845〜17252 | 67 | 3 | tr, Bridge, symInfo, recipSqrt, sumVector, subXY, engineOpts, splitRoots, niceNumber, sampleOpts |
| 0250-partial-derivatives.js | 17253〜17309 | 8 | 1 | askText, hasVar, toDisplay, tr, Q3, toast, normalizeExpr, tapButton |
| 0260-volume.js | 17310〜18237 | 49 | 6 | GEO, openShapes, tr, tapButton, CUS_KINDS, CUS_DEF, Q3, toDisplay, CUS_ROWS, AND_WORD |
| 0270-regions-given-by-formulas.js | 18238〜18699 | 45 | 4 | tr, topParts, normalizeExpr, askNumber, Bridge, fullTurn, shiftSq, S, askText, trf |
| 0280-samples-for-the-graphs.js | 18700〜19051 | 29 | 3 | tr, S, gridAxis, marchCells, COLORS, VIEW3D, ZS, hexRgb, viridis, triBuf |
| 0290-3d-plot-1.js | 19052〜20523 | 65 | 20 | tr, draw3d, Bridge, shareGraph3d, sliderBox, SL_KEY3D, PRO_GATES, hasPro, sliderGif, legendWords |
| 0300-3d-plot-2.js | 20524〜21814 | 8 | 8 | Q3, viridis, hslRgb, VOL_FADE, toDisplay, tr, openTech, trf |
| 0310-3d-plot-3.js | 21815〜22991 | 16 | 6 | Q3, rasterTri, hslRgb, EXPT, draw3d, cssRgb, mixRgb, stlProfilePoly, headTank, tankTop |
| 0320-3d-plot-4.js | 22992〜23942 | 55 | 5 | Q3, shadowCrossFade, turnShadow, gl3dHide, VIEW3D, ZS, equal3dNow, niceStep, gridValues, LAMP |
| 0330-shapes-area-length-volume.js | 23943〜24905 | 48 | 6 | tr, Bridge, askNumber, rowDigits, trustedDigits, valueShown, normalizeExpr, scanBox, commaMode, askEngine |
| 0340-solid-from-a-profile.js | 24906〜25229 | 32 | 3 | tr, PRO, devFlag, trf, statVal, statPlain, glPiece, DENSITIES, panel, decSign |
| 0350-sharing-the-graphs.js | 25230〜25470 | 19 | 6 | S, hasPro, PRO_GATES, Q3, GL3D, draw3d, requestDraw3d, groupText, prettyExpr, toDisplay |
| 0360-stl-for-3d-printers.js | 25471〜25803 | 17 | 3 | tr, PRO_GATES, hasPro, Bridge, sampleOpts, noRealText, pfShape, proGate, sheetResolve, closeSheet |
| 0370-volume-from-measured-values.js | 25804〜26045 | 24 | 2 | proGate, panel, tr, tapButton, pastedDecimals, commaMode, trf, toast, resultSheet, Bridge |
| 0380-user-definitions.js | 26046〜26340 | 32 | 7 | Bridge, hasVar, tempFuncs, loadCatalog, tr, localMessage, engineOpts, trf, refreshDefined, toast |
| 0390-exchange-rates.js | 26341〜26380 | 8 | 8 | tr, I18N, panel, Bridge, trf, localMessage, invalidateCatalogs, exprChanged |
| 0400-history-search-selection.js | 26381〜26831 | 43 | 13 | histQuery, tr, histEl, toast, trf, proGate, kept, releaseKept, drawAllOlder, focusExpr |
| 0410-memory-keys.js | 26832〜26913 | 18 | 1 | S, bindPress, vibrate, tr, askEngine, engineOpts, memory, displayText, proGate, memValue |
| 0420-what-is-new.js | 26914〜27034 | 17 | 3 | tr, kept, releaseKept, setExpr, focusExpr, commit, openStatsTool, S, settingsChanged, toast |
| 0430-display-digits-per-screen.js | 27035〜27531 | 26 | 17 | tr, digits, digitsGroupChanged, maxPrecision, deviceLocale, NF, GROUP3, statNum, toInternal, S |
| 0440-everyday-calculations.js | 27532〜28439 | 48 | 14 | GROUP3, NF, NUMFMTS, buyLine, trf, groupedNum, roundDigits, MONEY, S, hasPro |
| 0445-everyday-calculations-2.js | 28440〜29129 | 27 | 3 | joinSentences, tr, MONEY, fmtDigits, unitWord, fmtDigitsDec, seenExact, groupedNum, boxDec, FP |
| 0450-conversion.js | 29130〜29149 | 2 | 2 | regionCurrency, tr |
| 0460-statistics-1.js | 29150〜30627 | 64 | 16 | tr, GROUP3, NF, nfKey, swapNumFmt, NUMFMTS, CODECS, csvText, csvRead, approxExpr |
| 0470-statistics-2.js | 30628〜31840 | 88 | 9 | Bridge, settingsNow, statNum, tr, PRO_GATES, hasPro, nfKey, NF, nfOf, statsTextsTo |
| 0480-tools-1.js | 31841〜33253 | 110 | 12 | tr, openConverter, openProgKeys, openNotesTool, openStatsTool, openPriceTool, openPercentTool, openUnitPriceTool, openSplitTool, openLoanTool |
| 0490-tools-2.js | 33254〜34137 | 78 | 8 | tr, TOOLS, openIT, IT_FIELDS, PR_IT_UNITS, toolNorm, tapButton, panel, PR_UNITS, PR_LEVELS |
| 0500-lists.js | 34138〜34209 | 29 | 4 | tr, tapButton, closePanel, openDefs, openCatalog, history, sheet, trf, promptSheet, S |
| 0510-result-actions.js | 34210〜34323 | 21 | 12 | trf, tr, sheet, copyText, ungroupText, reviewMoment, displayText, useExample, NF, commaMode |
| 0520-settings.js | 34324〜34798 | 88 | 4 | tr, LANG_TITLE, langAutoLabel, langAutoNote, trf, localeFormat, deviceLocale, proOffered, maxPrecision, MAX_PRECISION |
| 0530-about.js | 34799〜34921 | 11 | 3 | reviewNote, tr, copyText, trf, openUrl, panel, openExamples, openManual, TERMS_READY, openTerms |
| 0540-pro.js | 34922〜35238 | 34 | 14 | tr, sheetResolve, closeSheet, tapButton, openManual, PRO_HELP, try3dLeft, trycadLeft, PRO, trf |
| 0550-export.js | 35239〜35774 | 39 | 5 | commaMode, tr, history, displayResult, toDisplay, decSign, hasPro, proPrompt, openImportFile, TOOLS |
| 0560-quick-ways-into-the.js | 35775〜35911 | 25 | 8 | tr, history, toDisplay, displayResult, tapButton, varPopEl, closeVarPop, closeSheet, closeHistSelect, closeHistSearch |
| 0570-back-pause.js | 35912〜36606 | 53 | 6 | varPopEl, closeVarPop, closeSheet, wvCancel, endHistEdit, closeHistSelect, closeHistSearch, closeDrawer, panelStack, closePanel |
| 0580-boot.js | 36607〜36951 | 61 | 7 | S, tr, hasPro, openSettings, backupTip, newsCard, kept, exprEl, reviewRec, histEl |
>>>>>>> origin/fix/ui-gate-230

## start() の名前を使わない名前（QC の script に先に移せるもの：1070）

- 関数と const。let（状態）は入れない。値の const（要素の取得など）は、読み込みの時に動くので、移す前に確かめる。

| 部品 | 数 | 名前（12 まで） |
|---|---|---|
| 0120-giac-3.js | 61 | matrixRows, graphLabel, plotBtnEl, nextBoxEl, updateNextBox, beforeClose, firstPart, LINE_REF, referenceParts, referenceText, replaceRefs, lineRefs |
| 0290-3d-plot-1.js | 48 | ZS, VIEW3D, VIEWS3D, resetView3d, VIEW_ICON, closeViewMenu3d, Q3, keptLines, VIRIDIS, viridis, hexRgb, zRange3d |
| 0110-giac-2.js | 47 | hasAns, sessionEntries, earlyInputs, unkeptAns, cformEl, CF, formBoxes, cfRow, cfCol, cfOp, cfBig, cfT |
| 0480-tools-1.js | 45 | TOOL_GROUPS, toolNorm, toolMatches, itLoading, loadIT0, cadLoading, loadCAD0, cadGen, arLoading, loadAR0, techLoading, loadTech |
| 0080-elements-1.js | 44 | exprEl, parsedEl, previewEl, msgEl, unitEl, histEl, histFlash, histToEnd, TWO_COLS, pinchTip, LONG_PINCH, freezeLong |
| 0300-3d-plot-2.js | 40 | volumeColor, CV, CT, triBuf, LAMP, lampMap, lampLit, boxBlur, floorShadow, lampInBox, floorLayer, smoothStep |
| 0460-statistics-1.js | 39 | STAT_MAX, statTableOk, STAT_EX, statMedian, statSum, statOne, allSame, statLine, statR2, NOTE_MAX, NOTE_TOTAL, NOTE_EX |
| 0100-giac-1.js | 35 | GIAC_ONLY, casOn, casKind, lateReply, typedDecimal, casLoading, casLoad, CAS_FAIL, casFailText, CAS_PLAIN, casShownPlain, casAngled |
| 0445-everyday-calculations-2.js | 34 | investLine, INVEST, pctAuto, signed, signedD, HUNDRED, ONE, decExpr, D0, decAbs, decPct, decFrac |
| 0550-export.js | 33 | plainNumber, HIST_HEAD, HIST_KIND, HIST_VALUE, HIST_CONTEXT, csvContext, readContext, mapSnapshot, HIST_FORM, FIT_FORM, fitFormOk, histArith |
| 0090-elements-2.js | 30 | normalizeJa, normalizeField, fieldSteps, noteField, withoutOpenTo, mathEl, mvMarks, mathMarks, revealIn, callKind, SUP_TO_DIGIT, UNIT_SIGNS |
| 0170-catalogs.js | 30 | catalogs, CURRENCY_TITLES, CATALOG_TITLE, JA_UNIT_TEXT, HIDDEN_ITEMS, SHOWN_HIDDEN, CATEGORY_JA, CATEGORIES, UNIT_NAMES, catName, JA_NAMES, FUNC_JA |
| 0310-3d-plot-3.js | 29 | showAngle3d, shadowCrossFade, turnShadow, MV, newMesh, pp, lineSeg, curveSeg, arcSeg, earClip, revolve, profileOutline |
| 0330-shapes-area-length-volume.js | 29 | GEO_TRI, GEO_S, HEAD_TYPES, HEAD_MORE, headGeo, glPiece, glSum, circleSeg, headVolume, headStanding, headLying, headTank |
| 0190-sliders.js | 28 | SL_KEY2D, SL_KEY3D, SL_MAX, SL_NOT, slIsLetter, sliderLetters, withSliders, SL_DEF, SLV, sliderOf, sliderSet, sliderValues |
| 0440-everyday-calculations.js | 28 | rowExact, FP, quotNum, monthsOf, decOf, nfKey, nfOf, swapNumFmt, numBox, plainNum, boxLines, approxExpr |
| 0060-pro.js | 27 | MAX_PRECISION, FREE_MAX_PRECISION, readPro, PRO_GATES, TRY3D, TRYCAD, showTry3d, trycadMark, trycadWasOn, DAY_MS, REVIEW, reviewApi |
| 0570-back-pause.js | 26 | RESET_PARTS, RESET_UNDO_MS, resetKeys, undoKept, undoReady, UNDO_FULL, ENGINE_WAIT, defsOf, BACKUP_FORMAT, BACKUP_VERSION, BACKUP_MAX, BACKUP_KEY_MAX |
| 0150-a-line-of-the.js | 22 | editBand, fromEl, angleIn, ANGLE_NAME, cellSpot, defName, escRe, ansUses, usesTries, mayHide, ENTRY_KEYS, snapEntry |
| 0260-volume.js | 21 | VOL_N, clearVolume, solidNow, closeVolumeBox, realRegionCache, signChanges, polar, regionDigits, VOLUME_EXACT_MS, SURFACE_EXACT_MS, ENC_N, encD |
| 0490-tools-2.js | 20 | IT_MODE_NAMES, PR_FIELD, LEARN_CARDS, FN_CARD, LEARN_LEVELS, SECTION_CARD, CARD_SECTION, levelName, cardSection, symDictLoad, symLearned, autoArgs |
| 0240-solids-of-revolution.js | 19 | REV_AXES, revParen, revMinus, revPretty, revArcCache, revSolveCache, revPieces, pieceCuts, SEC_SHAPES, revCurves, canTurn, noFnReason |
| 0430-display-digits-per-screen.js | 19 | DIGITS_GUARD, ENGINE_GUARD, JS_DIGITS, INT_DIGITS, INT_PRECISION, DIGIT_SCREENS, DIGIT_GROUP, inGroup, digitScreen, DIGITS_MIN, REGION_CURRENCY, regionCurrency |
| 0520-settings.js | 19 | NUMFMT_SAMPLE, ANGLE_LABEL, APPROX_LABEL, THEMES, ADV_SETTINGS, chipShown, chipNeeded, BAR_STEPS, fitBar, barFit, barChips, entryBox |
| 0540-pro.js | 19 | TRY3D_LINE, TERMS_READY, TERMS_URL, openTerms, cautionLine, joinSentences, PRO_FIXED, PRO_PHOTO, PRO_PHOTO_LANG, PRO_LINE, PRO_INFO, PRO_ORDER |
| 0280-samples-for-the-graphs.js | 18 | hyp, SAMPLES2D, SAMPLES3D, THUMB_W, THUMB_H, thumbContext, thumbCurve, thumb2d, thumb3d, seeGraphFrom, lessonDot, fact |
| 0020-helpers.js | 17 | I18N, TEXTS, tr, trf, LANG_TITLE, openUrl, MANUAL_URL, MANUAL_LANGS, manualLang, manualUrl, manualPdf, loadManual |
| 0230-area.js | 16 | syncAreaBox, revLit, PARAM_NAMES, SHAPES2D, areaG, areaTyped, niceNumber, short, splitRoots, showAreaMode, revealArea, seriesY |
| 0360-stl-for-3d-printers.js | 15 | STL_LIMIT, STL_TURNS, meshNew, meshPt, meshTri, meshRevolve, meshLoft, meshDone, meshVolume, meshCheck, stlText, polySimplify |
| 0050-number-format.js | 14 | NUMFMTS, deviceLocale, localeFormat, groupLike, GROUP3, GROUP3_END, GROUP4_HEX_END, mapSeps, isDigit, GROUP_DOTS, APART, unApart |
| 0130-next-steps-and-details-1.js | 14 | POLY_X, UNIT_RES, MONEY_SYM, toolWith, formSays, VT_MAX, vtDec, vtScale, vtText, vtAsk, detailGen, UNIT_FAMILIES |
| 0470-statistics-2.js | 14 | CONV_HIDE, distMoments, distRange, distExpr, distDiscreteQuantile, binomExactAtLeast, chartCanvas, niceTicks, binStep, statPoly, STAT_CURVE_SHORT, STAT_PRO_CURVES |
| 0350-sharing-the-graphs.js | 13 | shareApi, SHARE_FREE_W, GIF_W, GIF_FRAMES, GIF_DELAY, GIF_MAX, legendWords, drawMark, wrapText, cardCanvas, shareData, gifEncode |
| 0580-boot.js | 13 | SKINS, skinFace, addKeyHint, syncKeyHints, fitKeyHints, RATES_AGE, RATES_RETRY, RATES_TELL, localizeStatic, langAutoLabel, langAutoNote, startup |
| 0040-settings.js | 12 | DEFAULTS, TEXT_SCALE, SYS_FONT, TEXT_MIN, textMax, clampText, textFactor, WRAP_MIN, WRAP_MAX, WRAP_DEF, angle221, touched |
| 0070-history.js | 12 | MAX_RESULT, TAIL_RESULT, HISTORY_BUDGET, SHORT_RESULT, MAX_INPUT, histLineCheck, validAnsNo, histNoOf, ansSkip, asking, trimHistory, selGen |
| 0180-plot.js | 12 | COLORS, P, KIND_IDS, kindName, topEquals, polarText, itemDefines, tRange, marchCells, gridAxis, implicitWindow, shownExpr |
| 0210-integrals-for-lengths-areas.js | 12 | subXY, absBars, recipSqrt, exactCache, EXACT_CACHE_MAX, tsResult, trustedDigits, GK_X, GK_W, fmtV, bestValue, shownValue |
| 0270-regions-given-by-formulas.js | 12 | CUS_KINDS, AND_WORD, CUS_DEF, CUS_ROWS, splitAtE, cusP, TS2_N, TS_T, TS_W, pieceText, cusBest, encFits |
| 0140-next-steps-and-details-2.js | 10 | STEPS, stepRaw, stepFits, factoredAnswer, stepJobs, stepCommand, stepJob, stepNum, STEP_PTS, stepGen |
| 0400-history-search-selection.js | 10 | hsInput, hsCount, foundLines, selBar, selInfo, selKindOf, selJudged, VALUE_DIGITS, numbersOf, sheetNumber |
| 0220-only-where-the-functions.js | 8 | simpleIn, intersectParts, realPartsCache, numberPartVec, partsText, realNote, noRealText, infiniteText |
| 0530-about.js | 8 | PRIVACY_URL, SOURCE_URL, PLAY_URL, PLAY_APP_URL, FEEDBACK_TO, rateApp, sendFeedback, loadLicenses |
| 0340-solid-from-a-profile.js | 7 | PF_UNITS, PF_CM3, PF_CM3T, PF_ROWS200, pfShape, pfExact, pfSurfaceExact |
| 0450-conversion.js | 7 | FUEL, fuelTo, fuelFrom, MY_CURRENCY, CONV_KINDS, KIND_ALIASES, JP_UNIT_KIND |
| 0380-user-definitions.js | 5 | DEF_TIMEOUT, noteNames, saveDefinition, noArgument, deletedNotSaved |
| 0030-bridge.js | 4 | Bridge, written, treeForm, ANS_NONE |
| 0160-examples.js | 4 | STARTERS, inRadians, EXAMPLES, TIPS |
| 0560-quick-ways-into-the.js | 4 | quickApi, quickLabels, QUICK_WORDS, quickMatches |
| 0086-key-modes.js | 3 | KM, KM_NAMES, kmTitle |
| 0410-memory-keys.js | 3 | memDec, memQueue, memGen |
| 0085-key-tabs-fit.js | 2 | TAB_SIGNS, fitKeyTabs |
| 0200-calculus-in-the-2d.js | 2 | measRound, measSeen |
| 0420-what-is-new.js | 2 | NEWS_VERSION, newsOlder |
| 0510-result-actions.js | 2 | beforeNote, copyActs |
| 0370-volume-from-measured-values.js | 1 | SEC_UNITS |
| 0390-exchange-rates.js | 1 | fmtTime |
| 0500-lists.js | 1 | LIST_TABS |
