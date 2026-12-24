# app.js の部品のつながり（core/tools/parts.mjs で作った。手で直さない）

2.2.0 の D-056【３】：部品を本当の script にするための数。部品の外の名前（ページの関数 start() の名前でほかの部品にあるもの）を使う数 **2458**、start() の let（共有の状態）**124**。どちらも下がるだけ（core/tools/parts-limits.json、CI）。
名前空間 QC の script から start() に入る名前（今は 35：decAlign、decAdd、decMul、decNeg、decCmp、decDivText、decText、decIs、decWhole、clip、numberPart、engineNum、debounce、own、onSize、onScreen、kindOf、cellsOf、numberOf、numberOr、textOr、came、firstForm、lastForm、lastPlain、noted、isNote、rotAzEl、rotMul、rotAxis、rotFix、flipZ、rotQuat、quatRot、quatSlerp）は数えない。

## 部品ごと

| 部品 | 行 | ほかの部品から使う名前 | この部品の名前を使う部品 | ほかの部品の名前（10 まで） |
|---|---|---|---|---|
| 0010-start-of-app-js.js | 1〜6 | 0 | 0 |  |
| 0020-helpers.js | 7〜519 | 4 | 54 | S, msgEl, panel, tapButton |
| 0030-bridge.js | 520〜748 | 3 | 37 | tr, commaMode, ansAgain |
| 0040-settings.js | 749〜898 | 9 | 29 | placeNumbers, autosize, applyCompactKeys, pinch, fitMatrices, histEl, previewEl, kept, releaseKept |
| 0050-number-format.js | 899〜1194 | 5 | 43 | S, statsAmbiguous, trf, treeProblem, givenExpr |
| 0060-pro.js | 1195〜1555 | 9 | 43 | S, lastSaved, PRO_INFO, proPrompt, trf, tr, Q3, toast, DEFAULTS |
| 0070-history.js | 1556〜1784 | 12 | 23 | hasHistoryRoom, Bridge, setAnsFromPage, ansBack, ansLater, ANS_NONE, insertText, unkeptAns, askUsesOf, keptStillNewest |
| 0080-elements-1.js | 1785〜3287 | 85 | 26 | S, histEdit, histSel, histFiltered, setTextFactor, applyTextSize, history, syncLiveRow, textFactor, clampText |
| 0085-key-tabs-fit.js | 3288〜3324 | 0 | 0 |  |
| 0086-key-modes.js | 3325〜3395 | 19 | 5 | tr, tgt, insert, endsWithValue, boxSelected, tapButton, sheet, CF, histEdit, convertPane |
| 0090-elements-2.js | 3396〜4606 | 69 | 39 | toInternal, Bridge, exprEl, kept, releaseKept, ML, mlFromField, pruneTapMarks, wholeBtn, fromBand |
| 0100-giac-1.js | 4607〜5881 | 128 | 28 | Bridge, S, engineOpts, tr, MAX_RESULT, settleLoss, plainerForms, trf, ansPutIn, TAIL_RESULT |
| 0110-giac-2.js | 5882〜7370 | 82 | 29 | history, referenceParts, ansOf, insertText, setAnsFromPage, ansLaterGiven, ansLater, Bridge, ansNowIndex, setAnsNos |
| 0120-giac-3.js | 7371〜8812 | 132 | 22 | CF, matrixExpr, boxText, resultNumbers, askText, hasX, openPlotWith, around, eqSide, solveExpr |
| 0130-next-steps-and-details-1.js | 8813〜9527 | 80 | 12 | stepJob, tr, insertText, parseMatrix, functionOfX, outerParens, plainNumber, MONEY, toolFresh, answerNumber |
| 0140-next-steps-and-details-2.js | 9528〜10930 | 29 | 8 | STEPX, tr, trf, STEPS, Bridge, engineOpts, toast, sheetResolve, closeSheet, kept |
| 0150-a-line-of-the.js | 10931〜12128 | 133 | 46 | tr, fromBand, trf, history, exprEl, exprChanged, engineOpts, S, kept, releaseKept |
| 0160-examples.js | 12129〜12343 | 16 | 13 | tr, setExpr, exprEl, commit, toolWith, decSign, openLoanTool, openPlotWith, panelStack, closePanel |
| 0170-catalogs.js | 12344〜13119 | 30 | 23 | tr, catalogs, regionCurrency, fxRateText, I18N, panel, listTabs, trf, loadCatalog, FN_CARD |
| 0180-plot.js | 13120〜13403 | 14 | 6 | tr, commaMode, isDigit, normalizeExpr, hasVar, P, Bridge, engineOpts, localMessage, COLORS |
| 0190-sliders.js | 13404〜14729 | 81 | 26 | definedVars, decSign, tr, trf, promptSheet, normalizeExpr, Bridge, toast, sheetResolve, closeSheet |
| 0200-calculus-in-the-2d.js | 14730〜14925 | 19 | 2 | tr, P, toast, toDisplay, tapButton, shownExpr, normalizeExpr, Bridge, engineOpts, displayResult |
| 0210-integrals-for-lengths-areas.js | 14926〜15171 | 11 | 9 | engineOpts, digitsPrecision, S, Bridge, timeLimit, numberPartVec, parseMatrix, VOL_N, digitsText, displayText |
| 0220-only-where-the-functions.js | 15172〜15420 | 25 | 6 | Bridge, sampleOpts, subXY, iOpts, engineOpts, parseMatrix, tr, trf, recipSqrt, askNumber |
| 0230-area.js | 15421〜16096 | 40 | 10 | tr, tapButton, buildRevolution, openShapes, P, useExample, resultSheet, valueShown, syncCurveMode, draw |
| 0240-solids-of-revolution.js | 16097〜17504 | 67 | 3 | tr, Bridge, symInfo, recipSqrt, sumVector, subXY, engineOpts, splitRoots, niceNumber, sampleOpts |
| 0250-partial-derivatives.js | 17505〜17561 | 8 | 1 | askText, hasVar, toDisplay, tr, Q3, toast, normalizeExpr, tapButton |
| 0260-volume.js | 17562〜18489 | 49 | 6 | GEO, openShapes, tr, tapButton, CUS_KINDS, CUS_DEF, Q3, toDisplay, CUS_ROWS, AND_WORD |
| 0270-regions-given-by-formulas.js | 18490〜18951 | 45 | 4 | tr, topParts, normalizeExpr, askNumber, Bridge, fullTurn, shiftSq, S, askText, trf |
| 0280-samples-for-the-graphs.js | 18952〜19378 | 31 | 3 | tr, S, gridAxis, marchCells, COLORS, VIEW3D, ZS, hexRgb, viridis, triBuf |
| 0290-3d-plot-1.js | 19379〜20853 | 63 | 20 | tr, draw3d, Bridge, shareGraph3d, sliderBox, SL_KEY3D, PRO_GATES, hasPro, sliderGif, legendWords |
| 0300-3d-plot-2.js | 20854〜22150 | 8 | 8 | Q3, viridis, hslRgb, VOL_FADE, toDisplay, tr, openTech, trf |
| 0310-3d-plot-3.js | 22151〜23328 | 15 | 9 | Q3, rasterTri, hslRgb, EXPT, cssRgb, mixRgb, stlProfilePoly, headTank, tankTop, TANK_V |
| 0320-3d-plot-4.js | 23329〜24283 | 56 | 1 | Q3, shadowCrossFade, turnShadow, gl3dHide, VIEW3D, ZS, equal3dNow, niceStep, gridValues, LAMP |
| 0330-shapes-area-length-volume.js | 24284〜25246 | 48 | 6 | tr, Bridge, askNumber, rowDigits, trustedDigits, valueShown, normalizeExpr, scanBox, commaMode, askEngine |
| 0340-solid-from-a-profile.js | 25247〜25570 | 32 | 3 | tr, PRO, devFlag, trf, statVal, statPlain, glPiece, DENSITIES, panel, decSign |
| 0350-sharing-the-graphs.js | 25571〜25811 | 19 | 6 | S, hasPro, PRO_GATES, Q3, GL3D, draw3d, requestDraw3d, groupText, prettyExpr, toDisplay |
| 0360-stl-for-3d-printers.js | 25812〜26144 | 17 | 3 | tr, PRO_GATES, hasPro, Bridge, sampleOpts, noRealText, pfShape, proGate, sheetResolve, closeSheet |
| 0370-volume-from-measured-values.js | 26145〜26386 | 24 | 2 | proGate, panel, tr, tapButton, pastedDecimals, commaMode, trf, toast, resultSheet, Bridge |
| 0380-user-definitions.js | 26387〜26681 | 32 | 12 | Bridge, hasVar, tempFuncs, loadCatalog, tr, localMessage, engineOpts, trf, refreshDefined, toast |
| 0390-exchange-rates.js | 26682〜26721 | 10 | 3 | I18N, panel, tr, fmtTime, ratesTime, Bridge, trf, localMessage, invalidateCatalogs, exprChanged |
| 0400-history-search-selection.js | 26722〜27172 | 43 | 13 | histQuery, tr, histEl, toast, trf, proGate, kept, releaseKept, drawAllOlder, focusExpr |
| 0410-memory-keys.js | 27173〜27264 | 19 | 1 | S, bindPress, vibrate, tr, askEngine, engineOpts, memory, displayText, proGate, Bridge |
| 0420-what-is-new.js | 27265〜27401 | 17 | 3 | tr, kept, releaseKept, setExpr, focusExpr, commit, openStatsTool, S, settingsChanged, toast |
| 0430-display-digits-per-screen.js | 27402〜27898 | 26 | 18 | tr, digits, digitsGroupChanged, maxPrecision, deviceLocale, NF, GROUP3, statNum, toInternal, S |
| 0440-everyday-calculations.js | 27899〜28806 | 48 | 14 | GROUP3, NF, NUMFMTS, buyLine, trf, groupedNum, roundDigits, MONEY, S, hasPro |
| 0445-everyday-calculations-2.js | 28807〜29496 | 27 | 3 | joinSentences, tr, MONEY, fmtDigits, unitWord, fmtDigitsDec, seenExact, groupedNum, boxDec, FP |
| 0450-conversion.js | 29497〜29516 | 2 | 2 | regionCurrency, tr |
| 0460-statistics-1.js | 29517〜30994 | 65 | 16 | tr, GROUP3, NF, nfKey, swapNumFmt, NUMFMTS, CODECS, csvText, csvRead, approxExpr |
| 0470-statistics-2.js | 30995〜32220 | 88 | 9 | statNum, tr, PRO_GATES, hasPro, nfKey, NF, nfOf, statsTextsTo, toDisplay, statTableOk |
| 0480-tools-1.js | 32221〜33626 | 110 | 12 | tr, openConverter, openProgKeys, openNotesTool, openStatsTool, openPriceTool, openPercentTool, openUnitPriceTool, openSplitTool, openLoanTool |
| 0490-tools-2.js | 33627〜34516 | 79 | 10 | tr, IT_MODE_NAMES, TOOLS, openIT, IT_FIELDS, PR_IT_UNITS, toolNorm, tapButton, panel, PR_UNITS |
| 0500-lists.js | 34517〜34588 | 30 | 2 | tr, LIST_TABS, tapButton, closePanel, openDefs, openCatalog, history, sheet, trf, promptSheet |
| 0510-result-actions.js | 34589〜34702 | 21 | 13 | trf, tr, sheet, copyText, ungroupText, reviewMoment, displayText, useExample, NF, commaMode |
| 0520-settings.js | 34703〜35223 | 96 | 7 | tr, LANG_TITLE, langAutoLabel, langAutoNote, trf, NUMFMT_SAMPLE, localeFormat, deviceLocale, proOffered, maxPrecision |
| 0530-about.js | 35224〜35346 | 14 | 3 | reviewNote, tr, copyText, trf, openUrl, panel, engineName, openExamples, openManual, PRIVACY_URL |
| 0540-pro.js | 35347〜35663 | 35 | 14 | sheetResolve, closeSheet, tapButton, tr, openManual, PRO_HELP, try3dLeft, TRY3D_LINE, trycadLeft, PRO |
| 0550-export.js | 35664〜36202 | 40 | 5 | commaMode, tr, history, displayResult, toDisplay, decSign, hasPro, proPrompt, openImportFile, TOOLS |
| 0560-quick-ways-into-the.js | 36203〜36339 | 26 | 8 | tr, history, toDisplay, displayResult, tapButton, varPopEl, closeVarPop, closeSheet, closeHistSelect, closeHistSearch |
| 0570-back-pause.js | 36340〜37034 | 51 | 6 | endHistEdit, closeHistSelect, closeHistSearch, closeDrawer, panelStack, closePanel, CF, closeForm, exprEl, toggleKeyboard |
| 0580-boot.js | 37035〜37379 | 62 | 7 | tr, hasPro, S, openSettings, backupTip, newsCard, kept, exprEl, reviewRec, histEl |

## start() の名前を使わない名前（QC の script に先に移せるもの：1077）

- 関数と const。let（状態）は入れない。値の const（要素の取得など）は、読み込みの時に動くので、移す前に確かめる。

| 部品 | 数 | 名前（12 まで） |
|---|---|---|
| 0120-giac-3.js | 61 | matrixRows, graphLabel, plotBtnEl, nextBoxEl, updateNextBox, beforeClose, firstPart, LINE_REF, referenceParts, referenceText, replaceRefs, lineRefs |
| 0290-3d-plot-1.js | 49 | ZS, VIEW3D, VIEWS3D, resetView3d, VIEW_ICON, closeViewMenu3d, Q3, keptLines, VIRIDIS, viridis, hexRgb, zRange3d |
| 0110-giac-2.js | 47 | hasAns, sessionEntries, earlyInputs, unkeptAns, cformEl, CF, formBoxes, cfRow, cfCol, cfOp, cfBig, cfT |
| 0480-tools-1.js | 46 | TOOL_GROUPS, toolNorm, toolMatches, itLoading, loadIT0, cadLoading, loadCAD0, cadGen, arLoading, loadAR0, techLoading, loadTech |
| 0080-elements-1.js | 45 | exprEl, parsedEl, previewEl, msgEl, unitEl, histEl, histFlash, histToEnd, TWO_COLS, pinchTip, LONG_PINCH, freezeLong |
| 0300-3d-plot-2.js | 39 | CV, CT, triBuf, LAMP, lampMap, lampLit, boxBlur, floorShadow, lampInBox, floorLayer, smoothStep, surfacePaint |
| 0460-statistics-1.js | 39 | STAT_MAX, statTableOk, STAT_EX, statMedian, statSum, statOne, allSame, statLine, statR2, NOTE_MAX, NOTE_TOTAL, NOTE_EX |
| 0100-giac-1.js | 36 | GIAC_ONLY, casOn, casKind, lateReply, typedDecimal, casLoading, casLoad, CAS_FAIL, casFailText, CAS_PLAIN, casShownPlain, casAngled |
| 0090-elements-2.js | 34 | normalizeJa, TEX_IN, normalizeField, fieldSteps, noteField, withoutOpenTo, mathEl, mvMarks, mathMarks, revealIn, callKind, SUP_TO_DIGIT |
| 0445-everyday-calculations-2.js | 34 | investLine, INVEST, pctAuto, signed, signedD, HUNDRED, ONE, decExpr, D0, decAbs, decPct, decFrac |
| 0550-export.js | 33 | plainNumber, HIST_HEAD, HIST_KIND, HIST_VALUE, HIST_CONTEXT, csvContext, readContext, mapSnapshot, HIST_FORM, FIT_FORM, fitFormOk, histArith |
| 0170-catalogs.js | 31 | CURRENCY_TITLES, CATALOG_TITLE, JA_UNIT_TEXT, HIDDEN_ITEMS, SHOWN_HIDDEN, CATEGORY_JA, CATEGORIES, UNIT_NAMES, catName, JA_NAMES, FUNC_JA, VAR_JA |
| 0310-3d-plot-3.js | 29 | showAngle3d, shadowCrossFade, turnShadow, MV, newMesh, pp, lineSeg, curveSeg, arcSeg, earClip, revolve, profileOutline |
| 0330-shapes-area-length-volume.js | 29 | GEO_TRI, GEO_S, HEAD_TYPES, HEAD_MORE, headGeo, glPiece, glSum, circleSeg, headVolume, headStanding, headLying, headTank |
| 0190-sliders.js | 28 | SL_KEY2D, SL_KEY3D, SL_MAX, SL_NOT, slIsLetter, sliderLetters, withSliders, SL_DEF, SLV, sliderOf, sliderSet, sliderValues |
| 0440-everyday-calculations.js | 28 | rowExact, FP, quotNum, monthsOf, decOf, nfKey, nfOf, swapNumFmt, numBox, plainNum, boxLines, approxExpr |
| 0060-pro.js | 27 | MAX_PRECISION, FREE_MAX_PRECISION, readPro, PRO_GATES, TRY3D, TRYCAD, showTry3d, trycadMark, trycadWasOn, DAY_MS, REVIEW, reviewApi |
| 0570-back-pause.js | 26 | RESET_PARTS, RESET_UNDO_MS, resetKeys, undoKept, undoReady, UNDO_FULL, ENGINE_WAIT, defsOf, BACKUP_FORMAT, BACKUP_VERSION, BACKUP_MAX, BACKUP_KEY_MAX |
| 0150-a-line-of-the.js | 22 | editBand, fromEl, angleIn, ANGLE_NAME, cellSpot, defName, escRe, ansUses, usesTries, mayHide, ENTRY_KEYS, snapEntry |
| 0260-volume.js | 21 | VOL_N, clearVolume, solidNow, closeVolumeBox, realRegionCache, signChanges, polar, regionDigits, VOLUME_EXACT_MS, SURFACE_EXACT_MS, ENC_N, encD |
| 0490-tools-2.js | 20 | PR_FIELD, LEARN_CARDS, FN_CARD, LEARN_LEVELS, SECTION_CARD, CARD_SECTION, levelName, cardSection, symDictLoad, symLearned, autoArgs, cardForLine |
| 0240-solids-of-revolution.js | 19 | REV_AXES, revParen, revMinus, revPretty, revArcCache, revSolveCache, revPieces, pieceCuts, SEC_SHAPES, revCurves, canTurn, noFnReason |
| 0430-display-digits-per-screen.js | 19 | DIGITS_GUARD, ENGINE_GUARD, JS_DIGITS, INT_DIGITS, INT_PRECISION, DIGIT_SCREENS, DIGIT_GROUP, inGroup, digitScreen, DIGITS_MIN, REGION_CURRENCY, regionCurrency |
| 0520-settings.js | 19 | THEMES, ADV_SETTINGS, chipShown, chipNeeded, BAR_STEPS, fitBar, barFit, barChips, entryBox, keysEl, ENTRY_LEAST, NAMES_LEAST |
| 0280-samples-for-the-graphs.js | 18 | hyp, SAMPLES2D, SAMPLES3D, THUMB_W, THUMB_H, thumbContext, thumbCurve, thumb2d, thumb3d, seeGraphFrom, lessonDot, fact |
| 0540-pro.js | 18 | TERMS_READY, TERMS_URL, openTerms, cautionLine, joinSentences, PRO_FIXED, PRO_PHOTO, PRO_PHOTO_LANG, PRO_LINE, PRO_INFO, PRO_ORDER, proFeatures |
| 0020-helpers.js | 17 | I18N, TEXTS, tr, trf, LANG_TITLE, openUrl, MANUAL_URL, MANUAL_LANGS, manualLang, manualUrl, manualPdf, loadManual |
| 0230-area.js | 16 | syncAreaBox, revLit, PARAM_NAMES, SHAPES2D, areaG, areaTyped, niceNumber, short, splitRoots, showAreaMode, revealArea, seriesY |
| 0130-next-steps-and-details-1.js | 15 | POLY_X, UNIT_RES, MONEY_SYM, toolWith, formSays, VT_MAX, vtDec, vtScale, vtText, vtAsk, detailGen, UNIT_FAMILIES |
| 0360-stl-for-3d-printers.js | 15 | STL_LIMIT, STL_TURNS, meshNew, meshPt, meshTri, meshRevolve, meshLoft, meshDone, meshVolume, meshCheck, stlText, polySimplify |
| 0050-number-format.js | 14 | NUMFMTS, deviceLocale, localeFormat, groupLike, GROUP3, GROUP3_END, GROUP4_HEX_END, mapSeps, isDigit, GROUP_DOTS, APART, unApart |
| 0470-statistics-2.js | 14 | CONV_HIDE, distMoments, distRange, distExpr, distDiscreteQuantile, binomExactAtLeast, chartCanvas, niceTicks, binStep, statPoly, STAT_CURVE_SHORT, STAT_PRO_CURVES |
| 0350-sharing-the-graphs.js | 13 | shareApi, SHARE_FREE_W, GIF_W, GIF_FRAMES, GIF_DELAY, GIF_MAX, legendWords, drawMark, wrapText, cardCanvas, shareData, gifEncode |
| 0580-boot.js | 13 | SKINS, skinFace, addKeyHint, syncKeyHints, fitKeyHints, RATES_AGE, RATES_RETRY, RATES_TELL, localizeStatic, langAutoLabel, langAutoNote, startup |
| 0040-settings.js | 12 | DEFAULTS, TEXT_SCALE, SYS_FONT, TEXT_MIN, textMax, clampText, textFactor, WRAP_MIN, WRAP_MAX, WRAP_DEF, angle221, touched |
| 0070-history.js | 12 | MAX_RESULT, TAIL_RESULT, HISTORY_BUDGET, SHORT_RESULT, MAX_INPUT, histLineCheck, validAnsNo, histNoOf, ansSkip, asking, trimHistory, selGen |
| 0210-integrals-for-lengths-areas.js | 12 | subXY, absBars, recipSqrt, exactCache, EXACT_CACHE_MAX, tsResult, trustedDigits, GK_X, GK_W, fmtV, bestValue, shownValue |
| 0270-regions-given-by-formulas.js | 12 | CUS_KINDS, AND_WORD, CUS_DEF, CUS_ROWS, splitAtE, cusP, TS2_N, TS_T, TS_W, pieceText, cusBest, encFits |
| 0180-plot.js | 10 | KIND_IDS, kindName, topEquals, polarText, itemDefines, tRange, marchCells, gridAxis, implicitWindow, shownExpr |
| 0400-history-search-selection.js | 10 | hsInput, hsCount, foundLines, selBar, selInfo, selKindOf, selJudged, VALUE_DIGITS, numbersOf, sheetNumber |
| 0140-next-steps-and-details-2.js | 9 | stepRaw, stepFits, factoredAnswer, stepJobs, stepCommand, stepJob, stepNum, STEP_PTS, stepGen |
| 0220-only-where-the-functions.js | 8 | simpleIn, intersectParts, realPartsCache, numberPartVec, partsText, realNote, noRealText, infiniteText |
| 0340-solid-from-a-profile.js | 7 | PF_UNITS, PF_CM3, PF_CM3T, PF_ROWS200, pfShape, pfExact, pfSurfaceExact |
| 0450-conversion.js | 7 | FUEL, fuelTo, fuelFrom, MY_CURRENCY, CONV_KINDS, KIND_ALIASES, JP_UNIT_KIND |
| 0530-about.js | 7 | PLAY_URL, PLAY_APP_URL, FEEDBACK_TO, rateApp, sendFeedback, loadLicenses, TRY3D_LINE |
| 0380-user-definitions.js | 6 | DEF_TIMEOUT, noteNames, saveDefinition, noArgument, deletedNotSaved, fmtTime |
| 0160-examples.js | 5 | STARTERS, inRadians, EXAMPLES, TIPS, catalogs |
| 0510-result-actions.js | 5 | beforeNote, copyActs, NUMFMT_SAMPLE, ANGLE_LABEL, APPROX_LABEL |
| 0030-bridge.js | 4 | Bridge, written, treeForm, ANS_NONE |
| 0560-quick-ways-into-the.js | 4 | quickApi, quickLabels, QUICK_WORDS, quickMatches |
| 0086-key-modes.js | 3 | KM, KM_NAMES, kmTitle |
| 0410-memory-keys.js | 3 | memDec, memQueue, memGen |
| 0085-key-tabs-fit.js | 2 | TAB_SIGNS, fitKeyTabs |
| 0200-calculus-in-the-2d.js | 2 | measRound, measSeen |
| 0420-what-is-new.js | 2 | NEWS_VERSION, newsOlder |
| 0370-volume-from-measured-values.js | 1 | SEC_UNITS |
