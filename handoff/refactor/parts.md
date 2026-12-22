# app.js の部品のつながり（core/tools/parts.mjs で作った。手で直さない）

2.2.0 の D-056【３】：部品を本当の script にするための数。部品の外の名前（ページの関数 start() の名前でほかの部品にあるもの）を使う数 **2439**、start() の let（共有の状態）**124**。どちらも下がるだけ（core/tools/parts-limits.json、CI）。
名前空間 QC の script から start() に入る名前（今は 19：decAlign、decAdd、decMul、decNeg、decCmp、decDivText、decText、clip、numberPart、debounce、own、rotAzEl、rotMul、rotAxis、rotFix、flipZ、rotQuat、quatRot、quatSlerp）は数えない。

## 部品ごと

| 部品 | 行 | ほかの部品から使う名前 | この部品の名前を使う部品 | ほかの部品の名前（10 まで） |
|---|---|---|---|---|
| 0010-start-of-app-js.js | 1〜6 | 0 | 0 |  |
| 0020-helpers.js | 7〜494 | 4 | 54 | S, msgEl, panel, tapButton |
| 0030-bridge.js | 495〜614 | 1 | 35 | tr |
| 0040-settings.js | 615〜764 | 9 | 29 | placeNumbers, autosize, applyCompactKeys, pinch, fitMatrices, histEl, previewEl, kept, releaseKept |
| 0050-number-format.js | 765〜1026 | 3 | 43 | S, statsAmbiguous, trf |
| 0060-pro.js | 1027〜1386 | 9 | 42 | S, lastSaved, PRO_INFO, proPrompt, trf, tr, Q3, toast, DEFAULTS |
| 0070-history.js | 1387〜1583 | 10 | 22 | hasHistoryRoom, setAnsFromPage, ansBack, Bridge, ansLater, ANS_NONE, askUsesOf, keptStillNewest, syncWidget, knowSure |
| 0080-elements-1.js | 1584〜3072 | 86 | 26 | S, histEdit, histSel, histFiltered, setTextFactor, applyTextSize, history, syncLiveRow, textFactor, clampText |
| 0085-key-tabs-fit.js | 3073〜3108 | 0 | 0 |  |
| 0086-key-modes.js | 3109〜3177 | 18 | 5 | tr, tgt, insert, endsWithValue, boxSelected, bindPress, vibrate, CF, histEdit, convertPane |
| 0090-elements-2.js | 3178〜4235 | 68 | 38 | toInternal, exprEl, kept, releaseKept, ML, mlFromField, pruneTapMarks, wholeBtn, fromBand, history |
| 0100-giac-1.js | 4236〜5735 | 128 | 28 | Bridge, S, engineOpts, tr, MAX_RESULT, settleLoss, plainerForms, trf, TAIL_RESULT, ansAgain |
| 0110-giac-2.js | 5736〜7219 | 86 | 26 | history, referenceParts, ansOf, insertText, setAnsFromPage, ansLaterGiven, ansLater, Bridge, ansNowIndex, setAnsNos |
| 0120-giac-3.js | 7220〜8594 | 131 | 22 | formGraphable, CF, FORMS, formValue, toast, tr, matrixExpr, boxText, resultNumbers, exactText |
| 0130-next-steps-and-details-1.js | 8595〜9301 | 79 | 11 | stepJob, tr, insertText, parseMatrix, functionOfX, outerParens, plainNumber, MONEY, toolFresh, answerNumber |
| 0140-next-steps-and-details-2.js | 9302〜10719 | 28 | 8 | STEPX, tr, trf, engineOpts, Bridge, toast, sheetResolve, closeSheet, kept, releaseKept |
| 0150-a-line-of-the.js | 10720〜11821 | 134 | 46 | tr, fromBand, trf, history, exprEl, exprChanged, engineOpts, S, kept, releaseKept |
| 0160-examples.js | 11822〜12034 | 15 | 8 | tr, setExpr, exprEl, commit, toolWith, decSign, openLoanTool, openPlotWith, panelStack, closePanel |
| 0170-catalogs.js | 12035〜12766 | 26 | 12 | Bridge, tr, regionCurrency, fxRate, I18N, panel, listTabs, trf, FN_CARD, openCard |
| 0180-plot.js | 12767〜13049 | 13 | 13 | tr, commaMode, isDigit, normalizeExpr, hasVar, Bridge, engineNum, engineOpts, localMessage, sliderLetters |
| 0190-sliders.js | 13050〜14362 | 85 | 26 | definedVars, decSign, tr, trf, promptSheet, normalizeExpr, toast, sheetResolve, closeSheet, PRO_GATES |
| 0200-calculus-in-the-2d.js | 14363〜14559 | 20 | 2 | tr, P, toast, toDisplay, tapButton, shownExpr, normalizeExpr, Bridge, engineOpts, displayResult |
| 0210-integrals-for-lengths-areas.js | 14560〜14808 | 11 | 9 | engineOpts, digitsPrecision, S, Bridge, timeLimit, numberPartVec, parseMatrix, VOL_N, digitsText, displayText |
| 0220-only-where-the-functions.js | 14809〜15064 | 26 | 6 | Bridge, sampleOpts, subXY, iOpts, engineNum, engineOpts, parseMatrix, tr, trf, recipSqrt |
| 0230-area.js | 15065〜15711 | 41 | 10 | tr, tapButton, buildRevolution, openShapes, P, useExample, resultSheet, valueShown, syncCurveMode, draw |
| 0240-solids-of-revolution.js | 15712〜17115 | 68 | 3 | tr, Bridge, symInfo, recipSqrt, sumVector, subXY, engineOpts, splitRoots, engineNum, niceNumber |
| 0250-partial-derivatives.js | 17116〜17172 | 8 | 1 | exactText, hasVar, toDisplay, tr, Q3, toast, normalizeExpr, tapButton |
| 0260-volume.js | 17173〜18099 | 50 | 6 | GEO, openShapes, tr, tapButton, CUS_KINDS, CUS_DEF, Q3, toDisplay, CUS_ROWS, AND_WORD |
| 0270-regions-given-by-formulas.js | 18100〜18559 | 46 | 4 | tr, topParts, normalizeExpr, numValue, fullTurn, shiftSq, S, exactText, engineNum, trf |
| 0280-samples-for-the-graphs.js | 18560〜18912 | 29 | 3 | tr, S, gridAxis, marchCells, COLORS, VIEW3D, ZS, hexRgb, viridis, triBuf |
| 0290-3d-plot-1.js | 18913〜20384 | 65 | 20 | tr, draw3d, Bridge, shareGraph3d, sliderBox, SL_KEY3D, PRO_GATES, hasPro, sliderGif, legendWords |
| 0300-3d-plot-2.js | 20385〜21675 | 8 | 8 | Q3, viridis, hslRgb, VOL_FADE, toDisplay, tr, openTech, trf |
| 0310-3d-plot-3.js | 21676〜22852 | 16 | 6 | Q3, rasterTri, hslRgb, EXPT, draw3d, cssRgb, mixRgb, stlProfilePoly, headTank, tankTop |
| 0320-3d-plot-4.js | 22853〜23803 | 57 | 5 | Q3, shadowCrossFade, turnShadow, gl3dHide, VIEW3D, ZS, equal3dNow, niceStep, gridValues, LAMP |
| 0330-shapes-area-length-volume.js | 23804〜24757 | 47 | 6 | tr, Bridge, numValue, rowDigits, trustedDigits, valueShown, normalizeExpr, scanBox, commaMode, engineOpts |
| 0340-solid-from-a-profile.js | 24758〜25078 | 32 | 3 | tr, PRO, devFlag, trf, statVal, statPlain, glPiece, DENSITIES, panel, decSign |
| 0350-sharing-the-graphs.js | 25079〜25319 | 19 | 6 | S, hasPro, PRO_GATES, Q3, GL3D, draw3d, requestDraw3d, groupText, prettyExpr, toDisplay |
| 0360-stl-for-3d-printers.js | 25320〜25652 | 17 | 3 | tr, PRO_GATES, hasPro, Bridge, sampleOpts, noRealText, pfShape, proGate, sheetResolve, closeSheet |
| 0370-volume-from-measured-values.js | 25653〜25887 | 24 | 2 | proGate, panel, tr, tapButton, pastedDecimals, commaMode, trf, toast, resultSheet, Bridge |
| 0380-user-definitions.js | 25888〜26146 | 33 | 7 | Bridge, hasVar, tempFuncs, loadCatalog, NOTE_ASSIGN, localMessage, tr, engineOpts, trf, panel |
| 0390-exchange-rates.js | 26147〜26186 | 8 | 8 | tr, I18N, panel, Bridge, trf, localMessage, invalidateCatalogs, exprChanged |
| 0400-history-search-selection.js | 26187〜26636 | 43 | 13 | histQuery, tr, histEl, toast, trf, proGate, kept, releaseKept, drawAllOlder, focusExpr |
| 0410-memory-keys.js | 26637〜26699 | 17 | 1 | S, bindPress, vibrate, tr, memory, displayText, proGate, memValue, toast, engineReady |
| 0420-what-is-new.js | 26700〜26806 | 17 | 3 | tr, kept, releaseKept, setExpr, focusExpr, commit, openStatsTool, S, settingsChanged, toast |
| 0430-display-digits-per-screen.js | 26807〜27303 | 26 | 17 | tr, digits, digitsGroupChanged, maxPrecision, deviceLocale, NF, GROUP3, statNum, toInternal, S |
| 0440-everyday-calculations.js | 27304〜28203 | 47 | 14 | GROUP3, NF, NUMFMTS, buyLine, trf, groupedNum, roundDigits, MONEY, S, hasPro |
| 0445-everyday-calculations-2.js | 28204〜28913 | 26 | 3 | joinSentences, tr, MONEY, fmtDigits, unitWord, fmtDigitsDec, seenExact, fmtNum, groupedNum, boxAmount |
| 0450-conversion.js | 28914〜28933 | 2 | 2 | regionCurrency, tr |
| 0460-statistics-1.js | 28934〜30405 | 64 | 16 | tr, GROUP3, NF, nfKey, swapNumFmt, NUMFMTS, CODECS, csvText, csvRead, approxExpr |
| 0470-statistics-2.js | 30406〜31613 | 87 | 9 | Bridge, settingsNow, statNum, tr, PRO_GATES, hasPro, nfKey, NF, nfOf, statsTextsTo |
| 0480-tools-1.js | 31614〜33014 | 110 | 12 | tr, openConverter, openProgKeys, openNotesTool, openStatsTool, openPriceTool, openPercentTool, openUnitPriceTool, openSplitTool, openLoanTool |
| 0490-tools-2.js | 33015〜33895 | 79 | 8 | tr, TOOLS, openIT, IT_FIELDS, PR_IT_UNITS, toolNorm, tapButton, panel, PR_UNITS, PR_LEVELS |
| 0500-lists.js | 33896〜33966 | 30 | 4 | tr, tapButton, closePanel, openDefs, openCatalog, history, sheet, trf, promptSheet, S |
| 0510-result-actions.js | 33967〜34079 | 21 | 12 | trf, tr, sheet, copyText, ungroupText, reviewMoment, displayText, useExample, NF, commaMode |
| 0520-settings.js | 34080〜34538 | 88 | 4 | tr, LANG_TITLE, langAutoLabel, langAutoNote, trf, localeFormat, deviceLocale, proOffered, maxPrecision, MAX_PRECISION |
| 0530-about.js | 34539〜34661 | 11 | 3 | reviewNote, tr, copyText, trf, openUrl, panel, openExamples, openManual, TERMS_READY, openTerms |
| 0540-pro.js | 34662〜34978 | 34 | 14 | tr, sheetResolve, closeSheet, tapButton, openManual, PRO_HELP, try3dLeft, trycadLeft, PRO, trf |
| 0550-export.js | 34979〜35537 | 39 | 5 | commaMode, tr, history, displayResult, toDisplay, decSign, hasPro, proPrompt, openImportFile, TOOLS |
| 0560-quick-ways-into-the.js | 35538〜35674 | 25 | 8 | tr, history, toDisplay, displayResult, tapButton, varPopEl, closeVarPop, closeSheet, closeHistSelect, closeHistSearch |
| 0570-back-pause.js | 35675〜36367 | 53 | 6 | varPopEl, closeVarPop, closeSheet, wvCancel, endHistEdit, closeHistSelect, closeHistSearch, closeDrawer, panelStack, closePanel |
| 0580-boot.js | 36368〜36712 | 62 | 7 | S, tr, hasPro, openSettings, backupTip, newsCard, kept, exprEl, reviewRec, histEl |

## start() の名前を使わない名前（QC の script に先に移せるもの：1054）

- 関数と const。let（状態）は入れない。値の const（要素の取得など）は、読み込みの時に動くので、移す前に確かめる。

| 部品 | 数 | 名前（12 まで） |
|---|---|---|
| 0120-giac-3.js | 59 | matrixRows, graphLabel, plotBtnEl, nextBoxEl, updateNextBox, beforeClose, firstPart, LINE_REF, referenceParts, referenceText, replaceRefs, lineRefs |
| 0290-3d-plot-1.js | 48 | ZS, VIEW3D, VIEWS3D, resetView3d, VIEW_ICON, closeViewMenu3d, Q3, keptLines, VIRIDIS, viridis, hexRgb, zRange3d |
| 0110-giac-2.js | 47 | hasAns, sessionEntries, earlyInputs, unkeptAns, cformEl, CF, formBoxes, cfRow, cfCol, cfOp, cfBig, cfT |
| 0480-tools-1.js | 45 | TOOL_GROUPS, toolNorm, toolMatches, itLoading, loadIT0, cadLoading, loadCAD0, cadGen, arLoading, loadAR0, techLoading, loadTech |
| 0080-elements-1.js | 44 | exprEl, parsedEl, previewEl, msgEl, unitEl, histEl, histFlash, histToEnd, TWO_COLS, pinchTip, LONG_PINCH, freezeLong |
| 0100-giac-1.js | 40 | GIAC_ONLY, GIAC_ONLY_RE, casOn, casKind, casRuleForm, casLoading, casLoad, CAS_FAIL, casFailText, CAS_PLAIN, casShownPlain, CK_PTS |
| 0300-3d-plot-2.js | 40 | volumeColor, CV, CT, triBuf, LAMP, lampMap, lampLit, boxBlur, floorShadow, lampInBox, floorLayer, smoothStep |
| 0460-statistics-1.js | 39 | STAT_MAX, statTableOk, STAT_EX, statMedian, statSum, statOne, allSame, statLine, statR2, NOTE_MAX, NOTE_TOTAL, NOTE_NAME_CH |
| 0090-elements-2.js | 33 | normalizeJa, normalizeField, fieldSteps, noteField, withoutOpenTo, mathEl, mvMarks, mathMarks, revealIn, callKind, SUP_TO_DIGIT, UNIT_SIGNS |
| 0445-everyday-calculations-2.js | 33 | investLine, INVEST, pctAuto, signed, signedD, HUNDRED, ONE, decExpr, D0, decAbs, decPct, decFrac |
| 0190-sliders.js | 30 | SL_KEY2D, SL_KEY3D, SL_MAX, SL_NOT, SL_TOKEN, slIsLetter, sliderLetters, withSliders, SL_DEF, SLV, sliderOf, sliderSet |
| 0170-catalogs.js | 29 | catalogs, CURRENCY_TITLES, CATALOG_TITLE, JA_UNIT_TEXT, HIDDEN_ITEMS, SHOWN_HIDDEN, CATEGORY_JA, CATEGORIES, catName, JA_NAMES, FUNC_JA, VAR_JA |
| 0310-3d-plot-3.js | 29 | showAngle3d, shadowCrossFade, turnShadow, MV, newMesh, pp, lineSeg, curveSeg, arcSeg, earClip, revolve, profileOutline |
| 0330-shapes-area-length-volume.js | 29 | GEO_TRI, GEO_S, HEAD_TYPES, HEAD_MORE, headGeo, glPiece, glSum, circleSeg, headVolume, headStanding, headLying, headTank |
| 0550-export.js | 29 | plainNumber, HIST_HEAD, HIST_KIND, HIST_VALUE, HIST_CONTEXT, csvContext, readContext, mapSnapshot, HIST_FORM, FIT_FORM, fitFormOk, histArith |
| 0060-pro.js | 27 | MAX_PRECISION, FREE_MAX_PRECISION, readPro, PRO_GATES, TRY3D, TRYCAD, showTry3d, trycadMark, trycadWasOn, DAY_MS, REVIEW, reviewApi |
| 0440-everyday-calculations.js | 26 | rowExact, FP, decOf, nfKey, nfOf, swapNumFmt, numBox, plainNum, boxLines, approxExpr, TAX_RATES, CODECS |
| 0570-back-pause.js | 26 | RESET_PARTS, RESET_UNDO_MS, resetKeys, undoKept, undoReady, UNDO_FULL, ENGINE_WAIT, defsOf, BACKUP_FORMAT, BACKUP_VERSION, BACKUP_MAX, BACKUP_KEY_MAX |
| 0150-a-line-of-the.js | 21 | editBand, fromEl, ANGLE_FN, ANGLE_NAME, cellSpot, defName, escRe, usesName, ansUses, USES_NO_REPLY, usesTries, mayHide |
| 0260-volume.js | 21 | VOL_N, clearVolume, solidNow, closeVolumeBox, realRegionCache, signChanges, polar, regionDigits, VOLUME_EXACT_MS, SURFACE_EXACT_MS, ENC_N, encD |
| 0490-tools-2.js | 21 | IT_MODE_NAMES, PR_FIELD, LEARN_CARDS, FN_CARD, LEARN_LEVELS, SECTION_CARD, CARD_SECTION, levelName, cardSection, symDictLoad, symLearned, autoArgs |
| 0240-solids-of-revolution.js | 19 | REV_AXES, revParen, revMinus, revPretty, revArcCache, revSolveCache, revPieces, pieceCuts, SEC_SHAPES, revCurves, canTurn, noFnReason |
| 0430-display-digits-per-screen.js | 19 | DIGITS_GUARD, ENGINE_GUARD, JS_DIGITS, INT_DIGITS, INT_PRECISION, DIGIT_SCREENS, DIGIT_GROUP, inGroup, digitScreen, DIGITS_MIN, REGION_CURRENCY, regionCurrency |
| 0540-pro.js | 19 | TRY3D_LINE, TERMS_READY, TERMS_URL, openTerms, cautionLine, joinSentences, PRO_FIXED, PRO_PHOTO, PRO_PHOTO_LANG, PRO_LINE, PRO_INFO, PRO_ORDER |
| 0020-helpers.js | 17 | I18N, TEXTS, tr, trf, LANG_TITLE, openUrl, MANUAL_URL, MANUAL_LANGS, manualLang, manualUrl, manualPdf, loadManual |
| 0230-area.js | 16 | syncAreaBox, revLit, PARAM_NAMES, SHAPES2D, areaG, areaTyped, niceNumber, short, splitRoots, showAreaMode, revealArea, seriesY |
| 0360-stl-for-3d-printers.js | 15 | STL_LIMIT, STL_TURNS, meshNew, meshPt, meshTri, meshRevolve, meshLoft, meshDone, meshVolume, meshCheck, stlText, polySimplify |
| 0520-settings.js | 15 | NUMFMT_SAMPLE, ANGLE_LABEL, APPROX_LABEL, THEMES, ADV_SETTINGS, chipShown, chipNeeded, BAR_STEPS, fitBar, barFit, barChips, entryBox |
| 0470-statistics-2.js | 14 | CONV_HIDE, distMoments, distRange, distExpr, distDiscreteQuantile, binomExactAtLeast, chartCanvas, niceTicks, binStep, statPoly, STAT_CURVE_SHORT, STAT_PRO_CURVES |
| 0130-next-steps-and-details-1.js | 13 | POLY_X, UNIT_RES, MONEY_SYM, toolWith, VT_MAX, vtDec, vtScale, vtText, vtAsk, detailGen, UNIT_FAMILIES, wholeGen |
| 0350-sharing-the-graphs.js | 13 | shareApi, SHARE_FREE_W, GIF_W, GIF_FRAMES, GIF_DELAY, GIF_MAX, legendWords, drawMark, wrapText, cardCanvas, shareData, gifEncode |
| 0580-boot.js | 13 | SKINS, skinFace, addKeyHint, syncKeyHints, fitKeyHints, RATES_AGE, RATES_RETRY, RATES_TELL, localizeStatic, langAutoLabel, langAutoNote, startup |
| 0040-settings.js | 12 | DEFAULTS, TEXT_SCALE, SYS_FONT, TEXT_MIN, textMax, clampText, textFactor, WRAP_MIN, WRAP_MAX, WRAP_DEF, angle221, touched |
| 0050-number-format.js | 12 | NUMFMTS, deviceLocale, localeFormat, groupLike, GROUP3, GROUP3_END, GROUP4_HEX_END, mapSeps, isDigit, GROUP_DOTS, groupedRun, inverseProblem |
| 0070-history.js | 12 | MAX_RESULT, TAIL_RESULT, HISTORY_BUDGET, SHORT_RESULT, MAX_INPUT, histLineCheck, validAnsNo, histNoOf, ansSkip, asking, trimHistory, selGen |
| 0180-plot.js | 12 | COLORS, P, KIND_IDS, kindName, topEquals, POLAR_VAR, itemDefines, tRange, marchCells, gridAxis, implicitWindow, shownExpr |
| 0210-integrals-for-lengths-areas.js | 12 | subXY, absBars, recipSqrt, exactCache, EXACT_CACHE_MAX, tsResult, trustedDigits, GK_X, GK_W, fmtV, bestValue, shownValue |
| 0270-regions-given-by-formulas.js | 12 | CUS_KINDS, AND_WORD, CUS_DEF, CUS_ROWS, splitAtE, cusP, TS2_N, TS_T, TS_W, pieceText, cusBest, encFits |
| 0280-samples-for-the-graphs.js | 12 | hyp, SAMPLES2D, SAMPLES3D, THUMB_W, THUMB_H, thumbContext, thumbCurve, thumb2d, thumb3d, seeGraphFrom, lessonDot, fact |
| 0140-next-steps-and-details-2.js | 10 | STEPS, stepSplit, stepRaw, stepFits, factoredAnswer, stepJobs, stepJob, stepNum, STEP_PTS, stepGen |
| 0400-history-search-selection.js | 10 | hsInput, hsCount, foundLines, selBar, selInfo, selKindOf, selJudged, VALUE_DIGITS, numbersOf, sheetNumber |
| 0220-only-where-the-functions.js | 8 | simpleIn, intersectParts, realPartsCache, numberPartVec, partsText, realNote, noRealText, infiniteText |
| 0530-about.js | 8 | PRIVACY_URL, SOURCE_URL, PLAY_URL, PLAY_APP_URL, FEEDBACK_TO, rateApp, sendFeedback, loadLicenses |
| 0340-solid-from-a-profile.js | 7 | PF_UNITS, PF_CM3, PF_CM3T, PF_ROWS200, pfShape, pfExact, pfSurfaceExact |
| 0450-conversion.js | 7 | FUEL, fuelTo, fuelFrom, MY_CURRENCY, CONV_KINDS, KIND_ALIASES, JP_UNIT_KIND |
| 0086-key-modes.js | 4 | KM, KM_NAMES, kmLow, kmPlace |
| 0200-calculus-in-the-2d.js | 4 | MEAS_X, MEAS_Y, measRound, measSeen |
| 0560-quick-ways-into-the.js | 4 | quickApi, quickLabels, QUICK_WORDS, quickMatches |
| 0160-examples.js | 3 | STARTERS, EXAMPLES, TIPS |
| 0380-user-definitions.js | 3 | DEF_TIMEOUT, noteNames, deletedNotSaved |
| 0030-bridge.js | 2 | Bridge, ANS_NONE |
| 0085-key-tabs-fit.js | 2 | TAB_SIGNS, fitKeyTabs |
| 0410-memory-keys.js | 2 | memQueue, memGen |
| 0420-what-is-new.js | 2 | NEWS_VERSION, newsOlder |
| 0510-result-actions.js | 2 | beforeNote, copyActs |
| 0370-volume-from-measured-values.js | 1 | SEC_UNITS |
| 0390-exchange-rates.js | 1 | fmtTime |
| 0500-lists.js | 1 | LIST_TABS |
