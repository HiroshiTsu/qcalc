# app.js の部品のつながり（core/tools/parts.mjs で作った。手で直さない）

2.2.0 の D-056【３】：部品を本当の script にするための数。部品の外の名前（ページの関数 start() の名前でほかの部品にあるもの）を使う数 **2444**、start() の let（共有の状態）**119**。どちらも下がるだけ（core/tools/parts-limits.json、CI）。
名前空間 QC の script から start() に入る名前（今は 40：decAlign、decAdd、decMul、decNeg、decCmp、decDivText、decText、decIs、decWhole、clip、numberPart、engineNum、onSize、onScreen、debounce、own、quotNum、niceNumber、viridis、insertText、shownValue、kindOf、cellsOf、numberOf、numberOr、textOr、came、firstForm、lastForm、lastPlain、noted、isNote、rotAzEl、rotMul、rotAxis、rotFix、flipZ、rotQuat、quatRot、quatSlerp）は数えない。

## 部品ごと

| 部品 | 行 | ほかの部品から使う名前 | この部品の名前を使う部品 | ほかの部品の名前（10 まで） |
|---|---|---|---|---|
| 0010-start-of-app-js.js | 1〜6 | 0 | 0 |  |
| 0020-helpers.js | 7〜545 | 4 | 56 | S, msgEl, panel, tapButton |
| 0030-bridge.js | 546〜910 | 5 | 35 | tr, commaMode, trf, toDisplay, ansAgain |
| 0040-settings.js | 911〜1058 | 7 | 28 | placeNumbers, autosize, applyCompactKeys, pinch, fitMatrices, histEl, previewEl |
| 0050-number-format.js | 1059〜1329 | 8 | 40 | S, normalizeExpr, statsAmbiguous, trf, normalizeJa, givenRead, definedVars, treeProblem |
| 0060-pro.js | 1330〜1696 | 9 | 41 | S, lastSaved, PRO_INFO, proPrompt, trf, tr, Q3, toast, DEFAULTS |
| 0070-history.js | 1697〜1948 | 12 | 23 | Bridge, hasHistoryRoom, setAnsFromPage, ansBack, ansLater, ANS_NONE, unkeptAns, ansLaterGiven, askUsesOf, keptStillNewest |
| 0080-elements-1.js | 1949〜3448 | 91 | 29 | KM, tr, S, histEdit, histSel, histFiltered, history, revealHistLine, setTextFactor, applyTextSize |
| 0085-key-tabs-fit.js | 3449〜3520 | 1 | 1 | applyCompactKeys |
| 0086-key-modes.js | 3521〜3617 | 21 | 7 | tr, tgt, insert, endsWithValue, boxSelected, tapButton, openToolId, openForm, sheet, CF |
| 0090-elements-2.js | 3618〜5117 | 73 | 42 | editTarget, liveCellOn, histEdit, tgt, givenExpr, toInternal, definedVars, Bridge, dotInComma, exprEl |
| 0100-giac-1.js | 5118〜6617 | 135 | 29 | Bridge, S, engineOpts, tr, MAX_RESULT, settleLoss, plainerForms, trf, ansPutIn, TAIL_RESULT |
| 0110-giac-2.js | 6618〜8114 | 78 | 30 | history, referenceParts, ansOf, toast, tr, Bridge, proChanged, fileSaved, reviewMoment, reviewDone |
| 0120-giac-3.js | 8115〜9613 | 140 | 22 | formGraphable, CF, FORMS, formValue, toast, tr, matrixExpr, boxText, resultNumbers, askText |
| 0130-next-steps-and-details-1.js | 9614〜10363 | 73 | 11 | hasX, stepJob, tr, parseMatrix, plainNumber, MONEY, toolFresh, answerNumber, openConverter, loadCatalog |
| 0140-next-steps-and-details-2.js | 10364〜11769 | 28 | 8 | STEPX, tr, trf, Bridge, engineOpts, toast, sheetResolve, closeSheet, kept, releaseKept |
| 0145-sideways-mark.js | 11770〜11854 | 1 | 0 | trf |
| 0150-a-line-of-the.js | 11855〜13353 | 133 | 44 | tr, commit, fromBand, trf, history, exprEl, exprChanged, engineOpts, S, kept |
| 0160-examples.js | 13354〜13567 | 15 | 8 | tr, setExpr, exprEl, commit, toolWith, decSign, openLoanTool, openPlotWith, panelStack, closePanel |
| 0170-catalogs.js | 13568〜14493 | 31 | 13 | Bridge, tr, I18N, regionCurrency, fxRateText, panel, listTabs, toolNorm, trf, FN_CARD |
| 0180-plot.js | 14494〜14749 | 8 | 13 | tr, commaMode, isDigit, normalizeExpr, hasVar, Bridge, engineOpts, localMessage |
| 0190-sliders.js | 14750〜16233 | 82 | 25 | normalizeExpr, boxKind, definedVars, decSign, tr, trf, promptSheet, Bridge, toast, sheetResolve |
| 0200-calculus-in-the-2d.js | 16234〜16451 | 20 | 2 | tr, P, toast, toDisplay, tapButton, shownExpr, normalizeExpr, Bridge, engineOpts, displayResult |
| 0210-integrals-for-lengths-areas.js | 16452〜16748 | 12 | 9 | engineOpts, digitsPrecision, S, Bridge, timeLimit, numberPartVec, parseMatrix, VOL_N, roundedSigns, digitsText |
| 0220-only-where-the-functions.js | 16749〜17259 | 24 | 6 | Bridge, sampleOpts, subXY, iOpts, askNumber, askEngine, engineOpts, P, parseMatrix, tr |
| 0230-area.js | 17260〜17964 | 41 | 10 | tr, tapButton, buildRevolution, openShapes, P, useExample, resultSheet, valueShown, syncCurveMode, draw |
| 0240-solids-of-revolution.js | 17965〜19464 | 65 | 3 | tr, Bridge, symInfo, arcText, sumVector, subXY, engineOpts, splitRoots, P, sampleOpts |
| 0250-partial-derivatives.js | 19465〜19521 | 8 | 1 | askText, hasVar, toDisplay, tr, Q3, toast, normalizeExpr, tapButton |
| 0260-volume.js | 19522〜20460 | 48 | 6 | GEO, openShapes, tr, tapButton, CUS_KINDS, CUS_DEF, Q3, toDisplay, CUS_ROWS, AND_WORD |
| 0270-regions-given-by-formulas.js | 20461〜20924 | 43 | 5 | tr, topParts, normalizeExpr, askNumber, Bridge, fullTurn, shiftSq, S, askText, trf |
| 0280-samples-for-the-graphs.js | 20925〜21351 | 30 | 3 | tr, S, gridAxis, marchCells, COLORS, VIEW3D, ZS, hexRgb, triBuf, surfacePaint |
| 0290-3d-plot-1.js | 21352〜22832 | 64 | 20 | tr, draw3d, Bridge, fkLetters, shareGraph3d, sliderBox, SL_KEY3D, PRO_GATES, hasPro, sliderGif |
| 0300-3d-plot-2.js | 22833〜24129 | 7 | 8 | Q3, hslRgb, VOL_FADE, toDisplay, tr, openTech, trf |
| 0310-3d-plot-3.js | 24130〜25307 | 16 | 6 | Q3, rasterTri, hslRgb, EXPT, draw3d, cssRgb, mixRgb, stlProfilePoly, headTank, tankTop |
| 0320-3d-plot-4.js | 25308〜26264 | 54 | 5 | Q3, shadowCrossFade, turnShadow, gl3dHide, VIEW3D, ZS, equal3dNow, niceStep, gridValues, fmt |
| 0330-shapes-area-length-volume.js | 26265〜27287 | 47 | 6 | tr, Bridge, askNumber, rowDigits, valueShown, normalizeExpr, scanBox, commaMode, askEngine, engineOpts |
| 0340-solid-from-a-profile.js | 27288〜27687 | 37 | 4 | tr, PRO, devFlag, statPlain, trf, statVal, glPiece, DENSITIES, panel, decSign |
| 0350-sharing-the-graphs.js | 27688〜27928 | 17 | 6 | S, hasPro, PRO_GATES, Q3, GL3D, draw3d, requestDraw3d, seenExpr, resultLines, displayResult |
| 0360-stl-for-3d-printers.js | 27929〜28204 | 7 | 3 | tr, PRO_GATES, hasPro, Bridge, sampleOpts, noRealText, pfShape |
| 0370-volume-from-measured-values.js | 28205〜28474 | 23 | 2 | proGate, panel, tr, tapButton, tableIn, toast, trf, resultSheet, Bridge, iOpts |
| 0380-user-definitions.js | 28475〜28844 | 35 | 6 | Bridge, hasVar, tempFuncs, loadCatalog, tr, localMessage, engineOpts, trf, toast, refreshDefined |
| 0390-exchange-rates.js | 28845〜28875 | 6 | 8 | tr, I18N, Bridge, lineMessage, trf, digitsRefresh |
| 0400-history-search-selection.js | 28876〜29386 | 40 | 10 | histEl, vibrate, histQuery, tr, toast, trf, drawAllOlder, proGate, toolNorm, toDisplay |
| 0405-wide-history.js | 29387〜29394 | 14 | 0 | drawAllOlder, histEl, hsBar, hsInput, hsSel, history, histFiltered, filterHistory, closeHistSearch, closeHistSelect |
| 0410-memory-keys.js | 29395〜29500 | 21 | 2 | S, bindPress, vibrate, tr, askEngine, engineOpts, memory, displayText, proGate, Bridge |
| 0420-what-is-new.js | 29501〜29703 | 21 | 3 | tr, kept, releaseKept, setExpr, focusExpr, histEl, trf, setPage, openIT, openPlot |
| 0430-display-digits-per-screen.js | 29704〜30231 | 26 | 19 | tr, digits, digitsGroupChanged, maxPrecision, deviceLocale, NF, GROUP3, trf, statNum, toInternal |
| 0440-everyday-calculations.js | 30232〜31298 | 51 | 12 | GROUP3, NF, NUMFMTS, buyLine, trf, countRatio, deviceRegion, groupedNum, roundDigits, MONEY |
| 0445-everyday-calculations-2.js | 31299〜32082 | 35 | 4 | joinSentences, tr, MONEY, fmtDigits, unitWord, fmtDigitsDec, seenExact, groupedNum, boxDec, FP |
| 0450-conversion.js | 32083〜32096 | 2 | 1 | regionCurrency, tr |
| 0460-statistics-1.js | 32097〜33596 | 62 | 15 | tr, GROUP3, NF, nfKey, swapNumFmt, NUMFMTS, CODECS, csvText, csvRead, approxExpr |
| 0470-statistics-2.js | 33597〜35079 | 85 | 9 | tr, Bridge, settingsNow, statNum, PRO_GATES, hasPro, nfKey, NF, nfOf, statsTextsTo |
| 0480-tools-1.js | 35080〜36539 | 105 | 12 | tr, openConverter, openProgKeys, openNotesTool, openStatsTool, openPriceTool, openPercentTool, openUnitPriceTool, openSplitTool, openLoanTool |
| 0490-tools-2.js | 36540〜37454 | 78 | 9 | tr, TOOLS, openIT, IT_FIELDS, PR_IT_UNITS, toolNorm, tapButton, panel, PR_UNITS, PR_LEVELS |
| 0500-lists.js | 37455〜37473 | 5 | 3 | tr, tapButton, closePanel, openDefs, openCatalog |
| 0510-result-actions.js | 37474〜37597 | 21 | 12 | trf, tr, sheet, copyText, ungroupText, reviewMoment, displayText, useExample, NF, commaMode |
| 0520-settings.js | 37598〜38165 | 95 | 6 | tr, LANG_TITLE, langAutoLabel, langAutoNote, trf, localeFormat, deviceLocale, proOffered, maxPrecision, MAX_PRECISION |
| 0530-about.js | 38166〜38289 | 11 | 3 | reviewNote, tr, copyText, trf, openUrl, panel, openExamples, openManual, TERMS_READY, openTerms |
| 0540-pro.js | 38290〜38606 | 34 | 13 | tr, sheetResolve, closeSheet, tapButton, openManual, PRO_HELP, try3dLeft, trycadLeft, PRO, trf |
| 0550-export.js | 38607〜39150 | 40 | 5 | commaMode, tr, history, displayResult, toDisplay, decSign, hasPro, proPrompt, openImportFile, TOOLS |
| 0560-quick-ways-into-the.js | 39151〜39304 | 24 | 9 | tr, history, toDisplay, displayResult, tapButton, toolNorm, varPopEl, closeVarPop, closeSheet, closeHistSelect |
| 0570-back-pause.js | 39305〜39999 | 54 | 6 | varPopEl, closeVarPop, wvCancel, EK, closeSheet, panelStack, closeHistSelect, endHistEdit, closeDrawer, closePanel |
| 0580-boot.js | 40000〜40448 | 61 | 6 | S, tr, hasPro, openSettings, backupTip, newsCard, kept, exprEl, reviewRec, histEl |

## start() の名前を使わない名前（QC の script に先に移せるもの：1205）

- 関数と const。let（状態）は入れない。値の const（要素の取得など）は、読み込みの時に動くので、移す前に確かめる。

| 部品 | 数 | 名前（12 まで） |
|---|---|---|
| 0120-giac-3.js | 66 | matrixRows, graphLabel, plotBtnEl, nextBoxEl, lastNumB, lastNumEl, lastNumRoom, beforeClose, firstPart, LINE_REF, referenceParts, referenceText |
| 0100-giac-1.js | 52 | GIAC_ONLY, casOn, casKind, lateReply, typedDecimal, casLoading, casLoad, CAS_FAIL, casFailText, CAS_PLAIN, casShownPlain, casAngled |
| 0080-elements-1.js | 49 | exprEl, parsedEl, previewEl, msgEl, unitEl, histEl, histFlash, histToEnd, TWO_COLS, pinchTip, LONG_PINCH, freezeLong |
| 0110-giac-2.js | 46 | hasAns, sessionEntries, earlyInputs, unkeptAns, cformEl, CF, formBoxes, cfRow, cfCol, cfOp, cfBig, cfT |
| 0290-3d-plot-1.js | 46 | ZS, VIEW3D, VIEWS3D, resetView3d, VIEW_ICON, closeViewMenu3d, Q3, keptLines, hexRgb, zRange3d, endRev3d, showBack3d |
| 0480-tools-1.js | 46 | TOOL_GROUPS, toolMatches, itLoading, loadIT0, cadLoading, loadCAD0, cadGen, arLoading, loadAR0, techLoading, loadTech, jsonOf |
| 0470-statistics-2.js | 45 | statLgamma, DISTS, DIST_DEF, distCheck, distPdf, CONV_HIDE, distMoments, distRange, distExpr, chisqQuantile, distDiscreteQuantile, binomExactAtLeast |
| 0090-elements-2.js | 44 | normalizeJa, TEX_IN, stopped, partOnly, leftOver, normalizeField, typedWas, withoutOpenTo, mathEl, mvMarks, mathMarks, revealIn |
| 0300-3d-plot-2.js | 40 | volumeColor, CV, CT, triBuf, LAMP, lampMap, lampLit, boxBlur, floorShadow, lampInBox, floorLayer, smoothStep |
| 0460-statistics-1.js | 40 | STAT_MAX, statTableOk, STAT_EX, statMedian, statSum, statDevs, statOne, allSame, statLine, statR2, NOTE_MAX, NOTE_TOTAL |
| 0170-catalogs.js | 39 | catalogs, TYPED_AS, ownLists, CURRENCY_TITLES, PREFIXED, PREFIX_EN, PREFIX_OWN, addPrefixed, CATALOG_TITLE, JA_UNIT_TEXT, HIDDEN_ITEMS, SHOWN_HIDDEN |
| 0440-everyday-calculations.js | 39 | rowExact, FP, monthsOf, decOf, nfKey, nfOf, swapNumFmt, numBox, plainNum, boxLines, notNumber, approxExpr |
| 0445-everyday-calculations-2.js | 34 | investLine, INVEST, pctAuto, signed, signedD, HUNDRED, ONE, decExpr, D0, decAbs, decPct, decFrac |
| 0150-a-line-of-the.js | 32 | editBand, fromEl, angleIn, ANGLE_NAME, toolLinePassed, cellSpot, caretDown, defName, escRe, ansUses, usesTries, mayHide |
| 0330-shapes-area-length-volume.js | 32 | GEO_TRI, GEO_S, HEAD_TYPES, HEAD_MORE, headGeo, glPiece, glSum, circleSeg, headVolume, headStanding, headLying, headTank |
| 0550-export.js | 31 | plainNumber, HIST_HEAD, HIST_KIND, HIST_VALUE, HIST_CONTEXT, csvContext, readContext, mapSnapshot, HIST_FORM, FIT_FORM, fitFormOk, histArith |
| 0190-sliders.js | 30 | SL_KEY2D, SL_KEY3D, SL_MAX, SL_NOT, slIsLetter, sliderLetters, withSliders, SL_DEF, SLV, sliderOf, sliderSet, sliderValues |
| 0310-3d-plot-3.js | 29 | showAngle3d, shadowCrossFade, turnShadow, MV, newMesh, pp, lineSeg, curveSeg, arcSeg, earClip, revolve, profileOutline |
| 0060-pro.js | 28 | MAX_PRECISION, FREE_MAX_PRECISION, readPro, PRO_GATES, TRY3D, TRYCAD, showTry3d, trycadMark, trycadWasOn, DAY_MS, REVIEW, reviewApi |
| 0570-back-pause.js | 26 | RESET_PARTS, RESET_UNDO_MS, resetKeys, undoKept, undoReady, UNDO_FULL, ENGINE_WAIT, defsOf, BACKUP_FORMAT, BACKUP_VERSION, BACKUP_MAX, BACKUP_KEY_MAX |
| 0520-settings.js | 23 | NUMFMT_SAMPLE, ANGLE_LABEL, APPROX_LABEL, THEMES, ADV_SETTINGS, settingsSearch, chipShown, chipNeeded, BAR_STEPS, fitBar, barFit, barChips |
| 0430-display-digits-per-screen.js | 22 | DIGITS_GUARD, ENGINE_GUARD, JS_DIGITS, INT_DIGITS, INT_PRECISION, DIGIT_SCREENS, DIGIT_GROUP, inGroup, digitScreen, DIGITS_MIN, REGION_CURRENCY, deviceRegion |
| 0260-volume.js | 21 | VOL_N, clearVolume, solidNow, closeVolumeBox, realRegionCache, signChanges, polar, regionDigits, VOLUME_EXACT_MS, SURFACE_EXACT_MS, ENC_N, encD |
| 0490-tools-2.js | 21 | IT_MODE_NAMES, PR_FIELD, LEARN_CARDS, FN_CARD, LEARN_LEVELS, SECTION_CARD, CARD_SECTION, levelName, cardSection, symDictLoad, symLearned, autoArgs |
| 0020-helpers.js | 19 | I18N, TEXTS, tr, trf, LANG_TITLE, placeToast, openUrl, MANUAL_URL, MANUAL_LANGS, manualLang, manualUrl, manualPdf |
| 0240-solids-of-revolution.js | 19 | REV_AXES, revParen, revMinus, revPretty, revArcCache, revSolveCache, revPieces, pieceCuts, SEC_SHAPES, revCurves, canTurn, noFnReason |
| 0540-pro.js | 19 | TRY3D_LINE, TERMS_READY, TERMS_URL, openTerms, cautionLine, joinSentences, PRO_FIXED, PRO_PHOTO, PRO_PHOTO_LANG, PRO_LINE, PRO_INFO, PRO_ORDER |
| 0130-next-steps-and-details-1.js | 18 | functionOfX, outerParens, POLY_X, UNIT_RES, percentStep, MONEY_SYM, toolWith, SMALL_BESIDE, formSays, VT_MAX, vtDec, vtScale |
| 0280-samples-for-the-graphs.js | 18 | hyp, SAMPLES2D, SAMPLES3D, THUMB_W, THUMB_H, thumbContext, thumbCurve, thumb2d, thumb3d, seeGraphFrom, lessonDot, fact |
| 0230-area.js | 16 | syncAreaBox, revLit, PARAM_NAMES, SHAPES2D, areaG, areaTyped, placeDigits, short, splitRoots, showAreaMode, revealArea, seriesY |
| 0360-stl-for-3d-printers.js | 15 | STL_LIMIT, STL_TURNS, meshNew, meshPt, meshTri, meshRevolve, meshLoft, meshDone, meshVolume, meshCheck, stlText, polySimplify |
| 0050-number-format.js | 14 | NUMFMTS, deviceLocale, localeFormat, groupLike, GROUP3, GROUP3_END, GROUP4_HEX_END, TYPED, mapSeps, isDigit, GROUP_DOTS, APART |
| 0580-boot.js | 14 | SKINS, skinFace, addKeyHint, syncKeyHints, fitKeyHints, RATES_AGE, RATES_RETRY, RATES_TELL, localizeStatic, langAutoLabel, langAutoNote, LATER |
| 0350-sharing-the-graphs.js | 13 | shareApi, SHARE_FREE_W, GIF_W, GIF_FRAMES, GIF_DELAY, GIF_MAX, legendWords, drawMark, wrapText, cardCanvas, shareData, gifEncode |
| 0400-history-search-selection.js | 13 | hsInput, hsCount, foundLines, hsNone, filterJob, selBar, selInfo, selKindOf, ANGLE, selParts, selJudged, VALUE_DIGITS |
| 0040-settings.js | 12 | DEFAULTS, TEXT_SCALE, SYS_FONT, TEXT_MIN, textMax, clampText, textFactor, WRAP_MIN, WRAP_MAX, WRAP_DEF, angle221, touched |
| 0070-history.js | 12 | MAX_RESULT, TAIL_RESULT, HISTORY_BUDGET, SHORT_RESULT, MAX_INPUT, histLineCheck, validAnsNo, histNoOf, ansSkip, asking, trimHistory, selGen |
| 0180-plot.js | 12 | COLORS, P, KIND_IDS, kindName, topEquals, polarText, itemDefines, tRange, marchCells, gridAxis, implicitWindow, shownExpr |
| 0210-integrals-for-lengths-areas.js | 12 | subXY, absBars, exactCache, EXACT_CACHE_MAX, tsResult, trustedDigits, nothing, trusted, GK_X, GK_W, fmtV, bestValue |
| 0270-regions-given-by-formulas.js | 12 | CUS_KINDS, AND_WORD, CUS_DEF, CUS_ROWS, splitAtE, cusP, TS2_N, TS_T, TS_W, pieceText, cusBest, encFits |
| 0140-next-steps-and-details-2.js | 10 | STEPS, stepRaw, stepFits, factoredAnswer, stepJobs, stepCommand, stepJob, stepNum, STEP_PTS, stepGen |
| 0145-sideways-mark.js | 9 | SIDE_SEL, SIDE_QUIET, sideBoxes, leftMore, rightMore, sideDraw, sideSoon, sideRO, sideFind |
| 0220-only-where-the-functions.js | 9 | simpleIn, intersectParts, realPartsCache, numberPartVec, partsText, realNote, noRealText, infiniteText, arcByValues |
| 0340-solid-from-a-profile.js | 8 | PF_UNITS, PF_CM3, PF_CM3T, PF_ROWS200, pfRises, pfShape, pfExact, pfSurfaceExact |
| 0530-about.js | 8 | PRIVACY_URL, SOURCE_URL, PLAY_URL, PLAY_APP_URL, FEEDBACK_TO, rateApp, sendFeedback, loadLicenses |
| 0030-bridge.js | 6 | Bridge, written, passed, pass, treeForm, ANS_NONE |
| 0380-user-definitions.js | 6 | DEF_TIMEOUT, noteNames, saveDefinition, noArgument, savedForm, deletedNotSaved |
| 0085-key-tabs-fit.js | 5 | TAB_SIGNS, fitKeyTabs, LOW_SCREEN, LOW_KEEP, lowScreen |
| 0160-examples.js | 4 | STARTERS, inRadians, EXAMPLES, TIPS |
| 0560-quick-ways-into-the.js | 4 | quickApi, quickLabels, QUICK_WORDS, quickMatches |
| 0086-key-modes.js | 3 | KM, KM_NAMES, kmTitle |
| 0410-memory-keys.js | 3 | memDec, memQueue, memGen |
| 0200-calculus-in-the-2d.js | 2 | measRound, measSeen |
| 0420-what-is-new.js | 2 | NEWS_VERSION, newsOlder |
| 0450-conversion.js | 2 | MY_CURRENCY, CONV_KINDS |
| 0510-result-actions.js | 2 | beforeNote, copyActs |
| 0370-volume-from-measured-values.js | 1 | SEC_UNITS |
| 0390-exchange-rates.js | 1 | fmtTime |
| 0500-lists.js | 1 | LIST_TABS |
