# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,536、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24899 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33091 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32109 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26319 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5864 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34014 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24643 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27774 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29912 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14969 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36880 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18351 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26989 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23728 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9847 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21034 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35164 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22721 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21806 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18574 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12371 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23520 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31702 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28203 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19138 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34859 | 146 | tools | 0480-tools-1.js |
| revShells | 17830 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18094 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5160 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15673 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12541 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1929 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2924 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1750 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11589 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1936 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2429 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28384 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8959 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2891 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28497 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31981 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1933 | 60 | 2 | keepLine, releaseKept |
| histSel | 1910 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1938 | 8 | 2 | liveCell, liveCellOff |
| page | 2220 | 8 | 2 | setPage, settingsChanged |
| sugData | 13709 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1912 | 5 | 2 | memAdd, memOp |
| backupTip | 39080 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1910 | 4 | 2 | closeNews, showNews |
| fromBand | 1939 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5786 | 4 | 2 | commit, commitWork |
| stopping | 5786 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39145 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1910 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1938 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2009 | 2 | 2 | autoFold, foldKeys |
| refitT | 901 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 987 | 1 | 2 | openSettings, saveSettings |
| livePending | 1937 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3693 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5786 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13030 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13709 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37774 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38388 | 1 | 2 | fileSaved, saveText |
| S | 950 | 81 | 1 | openSettings |
| NF | 1019 | 46 | 1 | applyNumFmt |
| commaMode | 1019 | 30 | 1 | applyNumFmt |
| engineReady | 3693 | 13 | 1 | tryEngine |
| ansNos | 1768 | 10 | 1 | setAnsNos |
| PRO | 1308 | 6 | 1 | proChanged |
| dualKeys | 2429 | 6 | 1 | applyDualKeys |
| keysFolded | 2473 | 6 | 1 | foldKeys |
| rpnKeys | 2384 | 5 | 1 | buildKeypad |
| histTouching | 1952 | 4 | 1 | histTouchEnd |
| digitsSeen | 29328 | 4 | 1 | digitsMark |
| histReveal | 1942 | 3 | 1 | revealHistLine |
| pinch | 2069 | 3 | 1 | bindPinch |
| engineName | 37286 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1937 | 2 | 1 | showPreview |
| progEl | 2601 | 2 | 1 | progBand |
| rpnEl | 2801 | 2 | 1 | rpnPaint |
| previewTimer | 3693 | 2 | 1 | exprChanged |
| busyTimer | 5786 | 2 | 1 | commitWork |
| flashTimer | 6157 | 2 | 1 | flashRecorded |
| iRad | 16084 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 879 | 1 | — | 0040-settings.js |
| clampText | 880 | 1 | — | 0040-settings.js |
| textFactor | 881 | 1 | — | 0040-settings.js |
| textScale | 882 | 1 | — | 0040-settings.js |
| histScale | 883 | 1 | — | 0040-settings.js |
| wrapMode | 891 | 1 | — | 0040-settings.js |
| wrapChars | 892 | 1 | — | 0040-settings.js |
| applyWrap | 893 | 5 | — | 0040-settings.js |
| applyTextSize | 902 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 918 | 5 | refitT | 0040-settings.js |
| setTextFactor | 925 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1001 | 4 | — | 0050-number-format.js |
| localeFormat | 1008 | 11 | — | 0050-number-format.js |
| groupLike | 1026 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1041 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1081 | 14 | — | 0050-number-format.js |
| isDigit | 1095 | 1 | — | 0050-number-format.js |
| dotInComma | 1097 | 1 | — | 0050-number-format.js |
| ungroupDots | 1103 | 5 | — | 0050-number-format.js |
| unApart | 1111 | 1 | — | 0050-number-format.js |
| toInternal | 1112 | 12 | — | 0050-number-format.js |
| basedPoint | 1125 | 1 | — | 0050-number-format.js |
| toDisplay | 1130 | 1 | — | 0050-number-format.js |
| answerDisplay | 1132 | 1 | — | 0050-number-format.js |
| withSigns | 1133 | 7 | — | 0050-number-format.js |
| displayed | 1140 | 8 | — | 0050-number-format.js |
| mathSource | 1165 | 13 | — | 0050-number-format.js |
| commaMath | 1179 | 17 | — | 0050-number-format.js |
| decSign | 1197 | 1 | — | 0050-number-format.js |
| digitSpaces | 1209 | 27 | — | 0050-number-format.js |
| groupedRun | 1239 | 11 | — | 0050-number-format.js |
| barsProblem | 1253 | 5 | — | 0050-number-format.js |
| formatProblem | 1259 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1309 | 8 | — | 0060-pro.js |
| proOffered | 1317 | 1 | — | 0060-pro.js |
| hasPro | 1318 | 1 | — | 0060-pro.js |
| proGate | 1389 | 6 | — | 0060-pro.js |
| maxPrecision | 1395 | 1 | — | 0060-pro.js |
| try3dLeft | 1405 | 4 | — | 0060-pro.js |
| can3d | 1409 | 1 | — | 0060-pro.js |
| may3d | 1411 | 1 | — | 0060-pro.js |
| open3dOk | 1413 | 6 | — | 0060-pro.js |
| startTry3d | 1419 | 6 | — | 0060-pro.js |
| endTry3d | 1426 | 7 | — | 0060-pro.js |
| showTry3d | 1433 | 1 | — | 0060-pro.js |
| trycadLeft | 1438 | 1 | — | 0060-pro.js |
| trycadMark | 1442 | 1 | — | 0060-pro.js |
| trycadWasOn | 1443 | 1 | — | 0060-pro.js |
| cadOk | 1444 | 12 | — | 0060-pro.js |
| endTrycad | 1456 | 6 | — | 0060-pro.js |
| left3d | 1464 | 6 | — | 0060-pro.js |
| reviewApi | 1494 | 4 | — | 0060-pro.js |
| reviewRec | 1498 | 1 | — | 0060-pro.js |
| installTime | 1506 | 6 | — | 0060-pro.js |
| reviewWhy | 1513 | 22 | — | 0060-pro.js |
| reviewMoment | 1536 | 6 | — | 0060-pro.js |
| askReview | 1542 | 6 | — | 0060-pro.js |
| reviewNote | 1548 | 1 | — | 0060-pro.js |
| noteUse | 1554 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1559 | 9 | — | 0060-pro.js |
| reviewDone | 1569 | 7 | — | 0060-pro.js |
| decimalsOnly | 1583 | 1 | — | 0060-pro.js |
| withFraction | 1585 | 1 | — | 0060-pro.js |
| optsFor | 1586 | 4 | — | 0060-pro.js |
| addNotes | 1593 | 4 | — | 0060-pro.js |
| exactBeside | 1600 | 4 | — | 0060-pro.js |
| plainerForms | 1604 | 19 | — | 0060-pro.js |
| engineOpts | 1623 | 7 | — | 0060-pro.js |
| timeLimit | 1655 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1673 | 14 | — | 0070-history.js |
| histLineCheck | 1715 | 16 | — | 0070-history.js |
| validAnsNo | 1731 | 1 | — | 0070-history.js |
| histNoOf | 1749 | 1 | — | 0070-history.js |
| numberLines | 1752 | 6 | histNo | 0070-history.js |
| ansSkip | 1767 | 1 | — | 0070-history.js |
| setAnsNos | 1776 | 4 | ansNos | 0070-history.js |
| ansOf | 1782 | 13 | — | 0070-history.js |
| ansFollowHistory | 1797 | 9 | — | 0070-history.js |
| ansOfNow | 1807 | 7 | — | 0070-history.js |
| keepAsAns | 1816 | 15 | — | 0070-history.js |
| ansAgain | 1831 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1854 | 6 | — | 0070-history.js |
| ansNowAt | 1861 | 6 | — | 0070-history.js |
| toAsk | 1882 | 1 | — | 0070-history.js |
| askUses | 1883 | 16 | — | 0070-history.js |
| saveHistoryNow | 1900 | 1 | — | 0070-history.js |
| trimHistory | 1903 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1963 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1969 | 1 | — | 0080-elements-1.js |
| histUser | 1970 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1971 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1997 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2012 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2023 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2045 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2051 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2070 | 1 | — | 0080-elements-1.js |
| pinchApply | 2073 | 9 | — | 0080-elements-1.js |
| freezeLong | 2086 | 9 | — | 0080-elements-1.js |
| thawLong | 2095 | 1 | — | 0080-elements-1.js |
| bindPinch | 2096 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2206 | 1 | — | 0080-elements-1.js |
| makeKey | 2245 | 46 | — | 0080-elements-1.js |
| bindPress | 2294 | 25 | — | 0080-elements-1.js |
| openVarPop | 2322 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2334 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2340 | 1 | — | 0080-elements-1.js |
| symPage | 2344 | 23 | — | 0080-elements-1.js |
| symFields | 2368 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2385 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2431 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2454 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2455 | 12 | — | 0080-elements-1.js |
| foldKeys | 2474 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2490 | 35 | — | 0080-elements-1.js |
| setPage | 2525 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2538 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2551 | 9 | — | 0080-elements-1.js |
| progOn | 2571 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2572 | 4 | — | 0080-elements-1.js |
| progType | 2577 | 7 | — | 0080-elements-1.js |
| progInt | 2585 | 5 | — | 0080-elements-1.js |
| progParts | 2590 | 11 | — | 0080-elements-1.js |
| progBand | 2602 | 10 | progEl | 0080-elements-1.js |
| progSave | 2612 | 1 | — | 0080-elements-1.js |
| rpnClean | 2628 | 10 | — | 0080-elements-1.js |
| rpnItem | 2639 | 8 | — | 0080-elements-1.js |
| rpnLine | 2648 | 1 | — | 0080-elements-1.js |
| rpnFill | 2650 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2657 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2664 | 1 | — | 0080-elements-1.js |
| rpnSave | 2666 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2667 | 1 | — | 0080-elements-1.js |
| rpnKey | 2671 | 7 | — | 0080-elements-1.js |
| rpnArg | 2681 | 14 | — | 0080-elements-1.js |
| rpnWork | 2698 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2708 | 1 | — | 0080-elements-1.js |
| rpnTake | 2709 | 16 | — | 0080-elements-1.js |
| rpnOp | 2725 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2750 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2761 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2772 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2778 | 7 | — | 0080-elements-1.js |
| rpnShown | 2789 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2802 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2831 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2834 | 6 | — | 0080-elements-1.js |
| progRefresh | 2841 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2846 | 37 | — | 0080-elements-1.js |
| offerUndo | 2892 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2897 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2915 | 6 | — | 0080-elements-1.js |
| nfOpts | 2925 | 1 | — | 0080-elements-1.js |
| tgt | 2929 | 1 | — | 0080-elements-1.js |
| boxed | 2929 | 1 | — | 0080-elements-1.js |
| targetChanged | 2932 | 1 | — | 0080-elements-1.js |
| boxSelected | 2934 | 1 | — | 0080-elements-1.js |
| stepOver | 2936 | 1 | — | 0080-elements-1.js |
| insert | 2937 | 34 | — | 0080-elements-1.js |
| naturalKey | 2976 | 17 | — | 0080-elements-1.js |
| naturalMove | 2995 | 11 | — | 0080-elements-1.js |
| mlOn | 3014 | 1 | — | 0080-elements-1.js |
| mlSetup | 3025 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3056 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3058 | 1 | — | 0080-elements-1.js |
| mlFromField | 3062 | 22 | — | 0080-elements-1.js |
| mlPlain | 3084 | 5 | — | 0080-elements-1.js |
| mlChanged | 3091 | 9 | — | 0080-elements-1.js |
| mlText | 3100 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3101 | 2 | — | 0080-elements-1.js |
| mlWords | 3104 | 5 | — | 0080-elements-1.js |
| mlInsert | 3110 | 14 | — | 0080-elements-1.js |
| mlAction | 3125 | 8 | — | 0080-elements-1.js |
| action | 3133 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3223 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3342 | 14 | — | 0080-elements-1.js |
| autosize | 3356 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3378 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3385 | 15 | — | 0080-elements-1.js |
| revealX | 3400 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3423 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3458 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3459 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3495 | 1 | — | 0086-key-modes.js |
| kmParen | 3497 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3503 | 5 | — | 0086-key-modes.js |
| kmBuild | 3508 | 12 | — | 0086-key-modes.js |
| firstModes | 3521 | 5 | — | 0086-key-modes.js |
| kmTitle | 3534 | 1 | — | 0086-key-modes.js |
| kmChoose | 3535 | 5 | — | 0086-key-modes.js |
| kmSet | 3540 | 4 | — | 0086-key-modes.js |
| kmSync | 3545 | 23 | — | 0086-key-modes.js |
| kmLeave | 3569 | 1 | — | 0086-key-modes.js |
| focusExpr | 3570 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3584 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3603 | 9 | — | 0090-elements-2.js |
| givenExpr | 3619 | 42 | — | 0090-elements-2.js |
| stopped | 3662 | 1 | — | 0090-elements-2.js |
| partOnly | 3664 | 14 | — | 0090-elements-2.js |
| leftOver | 3679 | 4 | — | 0090-elements-2.js |
| normalizeField | 3683 | 7 | — | 0090-elements-2.js |
| noteField | 3700 | 9 | — | 0090-elements-2.js |
| stepField | 3709 | 13 | — | 0090-elements-2.js |
| syncTyping | 3724 | 1 | — | 0090-elements-2.js |
| exprChanged | 3725 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3746 | 1 | — | 0090-elements-2.js |
| asRead | 3747 | 1 | — | 0090-elements-2.js |
| treeProblem | 3755 | 26 | — | 0090-elements-2.js |
| isOpen | 3782 | 1 | — | 0090-elements-2.js |
| updateMathView | 3786 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3819 | 9 | — | 0090-elements-2.js |
| mathMarks | 3831 | 9 | — | 0090-elements-2.js |
| naturalSource | 3846 | 8 | — | 0090-elements-2.js |
| revealAt | 3854 | 10 | — | 0090-elements-2.js |
| revealIn | 3865 | 5 | — | 0090-elements-2.js |
| inputNotes | 3916 | 72 | — | 0090-elements-2.js |
| withNotes | 3990 | 10 | — | 0090-elements-2.js |
| previewFor | 4002 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4027 | 9 | — | 0090-elements-2.js |
| previewRefs | 4039 | 9 | — | 0090-elements-2.js |
| stopPreview | 4050 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4051 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4090 | 17 | — | 0090-elements-2.js |
| resultOf | 4109 | 1 | — | 0090-elements-2.js |
| shownText | 4110 | 6 | — | 0090-elements-2.js |
| displayResult | 4116 | 7 | — | 0090-elements-2.js |
| typedAgain | 4127 | 5 | — | 0090-elements-2.js |
| copyResultText | 4132 | 5 | — | 0090-elements-2.js |
| latexOf | 4140 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4174 | 20 | — | 0090-elements-2.js |
| ungroupText | 4196 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4202 | 4 | — | 0090-elements-2.js |
| resultText | 4206 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4217 | 40 | — | 0090-elements-2.js |
| supText | 4270 | 1 | — | 0090-elements-2.js |
| topApprox | 4272 | 13 | — | 0090-elements-2.js |
| answerWords | 4288 | 6 | — | 0090-elements-2.js |
| resultLines | 4295 | 7 | — | 0090-elements-2.js |
| hasUnits | 4303 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4311 | 7 | — | 0090-elements-2.js |
| numberNodes | 4321 | 41 | — | 0090-elements-2.js |
| plainInto | 4363 | 14 | — | 0090-elements-2.js |
| groupText | 4383 | 14 | — | 0090-elements-2.js |
| mathWords | 4401 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4465 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4496 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4533 | 7 | — | 0090-elements-2.js |
| showResult | 4540 | 20 | — | 0090-elements-2.js |
| showReply | 4560 | 1 | — | 0090-elements-2.js |
| fitLines | 4563 | 34 | — | 0090-elements-2.js |
| isMathWord | 4600 | 1 | — | 0090-elements-2.js |
| mathResult | 4603 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4817 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4818 | 6 | — | 0090-elements-2.js |
| argName | 4904 | 8 | — | 0090-elements-2.js |
| argNames | 4912 | 1 | — | 0090-elements-2.js |
| kindText | 4913 | 7 | — | 0090-elements-2.js |
| localMessage | 4922 | 16 | — | 0090-elements-2.js |
| sayable | 4946 | 1 | — | 0090-elements-2.js |
| POLE | 4947 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4948 | 1 | — | 0090-elements-2.js |
| typedCall | 4950 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4954 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4965 | 1 | — | 0100-giac-1.js |
| casKind | 4969 | 4 | — | 0100-giac-1.js |
| lateReply | 4973 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4975 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4988 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4989 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4999 | 7 | — | 0100-giac-1.js |
| casHint | 5007 | 13 | — | 0100-giac-1.js |
| casLoad | 5023 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5027 | 9 | — | 0100-giac-1.js |
| casFailText | 5038 | 1 | — | 0100-giac-1.js |
| casPlain | 5045 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5046 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5051 | 6 | — | 0100-giac-1.js |
| casChecks | 5060 | 1 | — | 0100-giac-1.js |
| casSame | 5061 | 1 | — | 0100-giac-1.js |
| casClose | 5061 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5062 | 1 | — | 0100-giac-1.js |
| casCheck | 5062 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5069 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5099 | 21 | — | 0100-giac-1.js |
| casAngled | 5125 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5131 | 16 | — | 0100-giac-1.js |
| casSigned | 5150 | 9 | — | 0100-giac-1.js |
| casTry | 5160 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5308 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5331 | 65 | — | 0100-giac-1.js |
| whyNone | 5397 | 6 | — | 0100-giac-1.js |
| topArgs | 5404 | 10 | — | 0100-giac-1.js |
| orderNote | 5416 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5419 | 1 | — | 0100-giac-1.js |
| engineForm | 5420 | 1 | — | 0100-giac-1.js |
| exactAgain | 5431 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5442 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5480 | 15 | — | 0100-giac-1.js |
| quantityName | 5495 | 1 | — | 0100-giac-1.js |
| dimText | 5497 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5509 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5519 | 11 | — | 0100-giac-1.js |
| targetOf | 5531 | 19 | — | 0100-giac-1.js |
| dimSum | 5551 | 1 | — | 0100-giac-1.js |
| powersOf | 5552 | 1 | — | 0100-giac-1.js |
| sourceOf | 5554 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5573 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5574 | 1 | — | 0100-giac-1.js |
| otherKind | 5575 | 1 | — | 0100-giac-1.js |
| nearKind | 5578 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5636 | 25 | — | 0100-giac-1.js |
| showPreview | 5669 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5681 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5682 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5683 | 39 | — | 0100-giac-1.js |
| inchHint | 5725 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5739 | 1 | — | 0100-giac-1.js |
| symbolNote | 5742 | 21 | — | 0100-giac-1.js |
| inNote | 5764 | 4 | — | 0100-giac-1.js |
| inchNote | 5768 | 10 | — | 0100-giac-1.js |
| cutMessage | 5779 | 6 | — | 0100-giac-1.js |
| STARTING | 5786 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5801 | 1 | — | 0100-giac-1.js |
| fieldStep | 5802 | 1 | — | 0100-giac-1.js |
| later | 5803 | 1 | — | 0100-giac-1.js |
| waits | 5804 | 1 | — | 0100-giac-1.js |
| commit | 5825 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5844 | 5 | — | 0100-giac-1.js |
| unanswered | 5851 | 7 | — | 0100-giac-1.js |
| exactCame | 5861 | 3 | — | 0100-giac-1.js |
| commitWork | 5864 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6149 | 1 | — | 0100-giac-1.js |
| keptStale | 6150 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6154 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6158 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6169 | 11 | — | 0100-giac-1.js |
| keepLine | 6180 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6221 | 20 | — | 0100-giac-1.js |
| releaseKept | 6243 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6275 | 1 | — | 0100-giac-1.js |
| keptCut | 6282 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6333 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6358 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6391 | 16 | — | 0100-giac-1.js |
| definitionKept | 6409 | 23 | — | 0100-giac-1.js |
| definitionMade | 6432 | 11 | — | 0100-giac-1.js |
| setInput | 6443 | 12 | — | 0100-giac-1.js |
| hasAns | 6461 | 1 | — | 0110-giac-2.js |
| ansResolved | 6462 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6483 | 7 | — | 0110-giac-2.js |
| announce | 6515 | 7 | — | 0110-giac-2.js |
| formBoxes | 6548 | 1 | — | 0110-giac-2.js |
| cfRow | 6550 | 1 | — | 0110-giac-2.js |
| cfCol | 6551 | 1 | — | 0110-giac-2.js |
| cfOp | 6552 | 1 | — | 0110-giac-2.js |
| cfBig | 6553 | 1 | — | 0110-giac-2.js |
| cfT | 6554 | 1 | — | 0110-giac-2.js |
| cfLbl | 6555 | 1 | — | 0110-giac-2.js |
| textWidth | 6655 | 1 | — | 0110-giac-2.js |
| cfTeX | 6657 | 1 | — | 0110-giac-2.js |
| renderTeX | 6658 | 4 | — | 0110-giac-2.js |
| scanBox | 6666 | 11 | — | 0110-giac-2.js |
| boxText | 6678 | 5 | — | 0110-giac-2.js |
| asUnknown | 6686 | 5 | — | 0110-giac-2.js |
| formUnknown | 6694 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6696 | 9 | — | 0110-giac-2.js |
| formVar | 6706 | 5 | — | 0110-giac-2.js |
| formValue | 6711 | 10 | — | 0110-giac-2.js |
| eqNames | 6722 | 4 | — | 0110-giac-2.js |
| countEq | 6726 | 1 | — | 0110-giac-2.js |
| formProblems | 6728 | 36 | — | 0110-giac-2.js |
| formMissing | 6765 | 9 | — | 0110-giac-2.js |
| openForm | 6775 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6898 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6960 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6984 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7034 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7038 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7073 | 7 | — | 0110-giac-2.js |
| showCellPos | 7080 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7085 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7114 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7124 | 1 | — | 0110-giac-2.js |
| buildEquations | 7125 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7159 | 2 | — | 0110-giac-2.js |
| removeEquation | 7161 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7172 | 6 | — | 0110-giac-2.js |
| eqSide | 7179 | 5 | — | 0110-giac-2.js |
| solveExpr | 7184 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7198 | 4 | — | 0110-giac-2.js |
| closeForm | 7202 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7214 | 4 | — | 0110-giac-2.js |
| focusBox | 7221 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7230 | 11 | — | 0110-giac-2.js |
| formEnter | 7244 | 17 | — | 0110-giac-2.js |
| formChanged | 7261 | 68 | — | 0110-giac-2.js |
| revealResult | 7333 | 14 | — | 0110-giac-2.js |
| formInsert | 7348 | 17 | — | 0110-giac-2.js |
| formCalculate | 7365 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7398 | 8 | — | 0110-giac-2.js |
| formRestore | 7406 | 8 | — | 0110-giac-2.js |
| formRemember | 7415 | 19 | — | 0110-giac-2.js |
| keepDraft | 7437 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7442 | 5 | — | 0110-giac-2.js |
| formStep | 7448 | 14 | — | 0110-giac-2.js |
| formClear | 7462 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7473 | 23 | — | 0110-giac-2.js |
| matrixCells | 7497 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7507 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7520 | 8 | — | 0110-giac-2.js |
| tableIn | 7537 | 18 | — | 0110-giac-2.js |
| splitRow | 7555 | 1 | — | 0110-giac-2.js |
| pasteValue | 7571 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7579 | 10 | — | 0110-giac-2.js |
| pastedValues | 7590 | 7 | — | 0110-giac-2.js |
| pastedCells | 7598 | 8 | — | 0110-giac-2.js |
| pasteText | 7608 | 6 | — | 0110-giac-2.js |
| clipApi | 7617 | 1 | — | 0110-giac-2.js |
| clipShow | 7620 | 4 | — | 0110-giac-2.js |
| clipLook | 7624 | 8 | — | 0110-giac-2.js |
| clipPaste | 7632 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7645 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7714 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7723 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7752 | 27 | — | 0110-giac-2.js |
| parseBlock | 7780 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7794 | 21 | — | 0110-giac-2.js |
| formPaste | 7815 | 28 | — | 0110-giac-2.js |
| splitTop | 7845 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7856 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7899 | 9 | — | 0110-giac-2.js |
| hasX | 7914 | 1 | — | 0110-giac-2.js |
| r6 | 7915 | 1 | — | 0110-giac-2.js |
| eqVars | 7916 | 4 | — | 0110-giac-2.js |
| formGraphable | 7920 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7940 | 12 | — | 0110-giac-2.js |
| around | 7952 | 1 | — | 0110-giac-2.js |
| pairText | 7954 | 1 | — | 0110-giac-2.js |
| formGraph | 7955 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8039 | 11 | — | 0120-giac-3.js |
| plotSystem | 8051 | 15 | — | 0120-giac-3.js |
| matrixRows | 8077 | 15 | — | 0120-giac-3.js |
| graphRoute | 8092 | 39 | — | 0120-giac-3.js |
| graphOf | 8131 | 23 | — | 0120-giac-3.js |
| graphLabel | 8155 | 2 | — | 0120-giac-3.js |
| plottable | 8162 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8171 | 1 | — | 0120-giac-3.js |
| beforeClose | 8173 | 4 | — | 0120-giac-3.js |
| selectBox | 8179 | 17 | — | 0120-giac-3.js |
| firstPart | 8198 | 1 | — | 0120-giac-3.js |
| referenceParts | 8212 | 1 | — | 0120-giac-3.js |
| referenceText | 8213 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8214 | 1 | — | 0120-giac-3.js |
| lineRefs | 8216 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8217 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8244 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8266 | 1 | — | 0120-giac-3.js |
| asValue | 8269 | 1 | — | 0120-giac-3.js |
| refsPut | 8271 | 23 | — | 0120-giac-3.js |
| putAns | 8300 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8311 | 1 | — | 0120-giac-3.js |
| isOwnName | 8322 | 1 | — | 0120-giac-3.js |
| ansApart | 8323 | 1 | — | 0120-giac-3.js |
| ansFixed | 8324 | 12 | — | 0120-giac-3.js |
| ansNot | 8336 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8350 | 1 | — | 0120-giac-3.js |
| hasConstant | 8383 | 4 | — | 0120-giac-3.js |
| rowValue | 8388 | 9 | — | 0120-giac-3.js |
| wrapValue | 8402 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8405 | 7 | — | 0120-giac-3.js |
| roundHowText | 8413 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8419 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8425 | 1 | — | 0120-giac-3.js |
| sureZeros | 8430 | 6 | — | 0120-giac-3.js |
| endsOf | 8437 | 4 | — | 0120-giac-3.js |
| farFrom | 8442 | 8 | — | 0120-giac-3.js |
| halfUlp | 8451 | 1 | — | 0120-giac-3.js |
| keptValue | 8459 | 11 | — | 0120-giac-3.js |
| applyUnc | 8472 | 1 | — | 0120-giac-3.js |
| settlePM | 8477 | 1 | — | 0120-giac-3.js |
| settleUnc | 8482 | 24 | — | 0120-giac-3.js |
| pmRight | 8523 | 1 | — | 0120-giac-3.js |
| lossKind | 8524 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8539 | 1 | — | 0120-giac-3.js |
| lossFound | 8543 | 18 | — | 0120-giac-3.js |
| settleLoss | 8563 | 35 | — | 0120-giac-3.js |
| lossPreview | 8600 | 6 | — | 0120-giac-3.js |
| decParts | 8608 | 1 | — | 0120-giac-3.js |
| sigDigits | 8610 | 1 | — | 0120-giac-3.js |
| roundSig | 8612 | 1 | — | 0120-giac-3.js |
| decAgree | 8614 | 1 | — | 0120-giac-3.js |
| curPrecision | 8616 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8620 | 1 | — | 0120-giac-3.js |
| ansBack | 8636 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8654 | 1 | — | 0120-giac-3.js |
| bigGet | 8660 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8663 | 1 | — | 0120-giac-3.js |
| bigTried | 8664 | 1 | — | 0120-giac-3.js |
| hpGet | 8665 | 1 | — | 0120-giac-3.js |
| selUnc | 8669 | 5 | — | 0120-giac-3.js |
| lineUsable | 8675 | 1 | — | 0120-giac-3.js |
| refApprox | 8677 | 7 | — | 0120-giac-3.js |
| refineRefs | 8688 | 36 | — | 0120-giac-3.js |
| askExact | 8734 | 8 | — | 0120-giac-3.js |
| askValue | 8742 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8758 | 23 | — | 0120-giac-3.js |
| knowSure | 8783 | 26 | — | 0120-giac-3.js |
| sureRefs | 8810 | 6 | — | 0120-giac-3.js |
| lineAgain | 8821 | 1 | — | 0120-giac-3.js |
| ungrouped | 8822 | 1 | — | 0120-giac-3.js |
| bigExact | 8823 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8864 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8876 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8882 | 4 | — | 0120-giac-3.js |
| insertResult | 8887 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8926 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8935 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8937 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8943 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8944 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8952 | 1 | — | 0120-giac-3.js |
| renderHistory | 8960 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8999 | 6 | — | 0120-giac-3.js |
| drawOlder | 9005 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9023 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9027 | 12 | — | 0120-giac-3.js |
| historyItem | 9040 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9103 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9129 | 16 | — | 0120-giac-3.js |
| oneItems | 9152 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9153 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9154 | 11 | — | 0120-giac-3.js |
| oneLines | 9165 | 14 | — | 0120-giac-3.js |
| edgeFade | 9181 | 6 | — | 0120-giac-3.js |
| fadeSel | 9191 | 1 | — | 0120-giac-3.js |
| fadesIn | 9192 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9205 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9218 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9249 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9301 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9302 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9310 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9345 | 1 | — | 0120-giac-3.js |
| historyMenu | 9346 | 93 | — | 0120-giac-3.js |
| functionOfX | 9441 | 8 | — | 0120-giac-3.js |
| outerParens | 9450 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9465 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9524 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9534 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9544 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9557 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9562 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9575 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9577 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9590 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9593 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9614 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9620 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9621 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9628 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9658 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9659 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9663 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9681 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9799 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9847 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10038 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10100 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10135 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10156 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11270 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11284 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11287 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11293 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11294 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11311 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11315 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11316 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11328 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11338 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11400 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11440 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11573 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11615 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11622 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11623 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11635 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11636 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11637 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11638 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11644 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11670 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11684 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11691 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11707 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11776 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11818 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11827 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11836 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11845 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11855 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11871 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11879 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11885 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11901 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11906 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11918 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11919 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11921 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11924 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11930 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11943 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11944 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11946 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11953 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11974 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11985 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11996 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12017 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12027 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12037 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12044 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12052 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12053 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12102 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12106 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12116 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12165 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12183 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12184 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12185 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12186 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12189 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12194 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12201 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12204 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12217 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12219 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12230 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12238 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12266 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12268 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12282 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12298 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12332 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12346 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12353 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12354 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12366 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12371 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12533 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12543 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12561 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12570 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12591 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12597 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12618 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12624 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12634 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12649 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12681 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12686 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12725 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12755 | 4 | — | 0150-a-line-of-the.js |
| layers | 12759 | 17 | — | 0150-a-line-of-the.js |
| panel | 12778 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12823 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12898 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12906 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12923 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12974 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13004 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13031 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13036 | 14 | — | 0160-examples.js |
| runStarter | 13050 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13060 | 1 | — | 0160-examples.js |
| useExample | 13202 | 4 | — | 0160-examples.js |
| openExamples | 13206 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13242 | 8 | — | 0170-catalogs.js |
| readCatalog | 13257 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13323 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13331 | 7 | — | 0170-catalogs.js |
| catName | 13379 | 1 | — | 0170-catalogs.js |
| openCatalog | 13549 | 67 | — | 0170-catalogs.js |
| localName | 13621 | 8 | — | 0170-catalogs.js |
| catalogRow | 13629 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13669 | 6 | — | 0170-catalogs.js |
| argSep | 13677 | 1 | — | 0170-catalogs.js |
| syntaxText | 13678 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13689 | 4 | — | 0170-catalogs.js |
| useItem | 13693 | 5 | — | 0170-catalogs.js |
| unitText | 13736 | 5 | — | 0170-catalogs.js |
| loadSugData | 13741 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13748 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13776 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13792 | 15 | — | 0170-catalogs.js |
| unitsIn | 13809 | 14 | — | 0170-catalogs.js |
| unitNote | 13823 | 1 | — | 0170-catalogs.js |
| conversionChips | 13863 | 13 | — | 0170-catalogs.js |
| nameChips | 13878 | 40 | — | 0170-catalogs.js |
| unitCategory | 13919 | 4 | — | 0170-catalogs.js |
| showSuggest | 13923 | 11 | — | 0170-catalogs.js |
| applySuggest | 13935 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13962 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14004 | 62 | — | 0170-catalogs.js |
| argContext | 14072 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14090 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14127 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14159 | 1 | — | 0180-plot.js |
| topParts | 14161 | 12 | — | 0180-plot.js |
| topEquals | 14174 | 9 | — | 0180-plot.js |
| polarText | 14184 | 1 | — | 0180-plot.js |
| lineItems | 14186 | 28 | — | 0180-plot.js |
| equal2dKey | 14218 | 1 | — | 0180-plot.js |
| equal2dFor | 14219 | 9 | — | 0180-plot.js |
| plotItems | 14228 | 7 | — | 0180-plot.js |
| itemDefines | 14238 | 1 | — | 0180-plot.js |
| boxKind | 14253 | 1 | — | 0180-plot.js |
| tRange | 14255 | 1 | — | 0180-plot.js |
| sampleCurve | 14257 | 28 | — | 0180-plot.js |
| marchCells | 14287 | 48 | — | 0180-plot.js |
| gridAxis | 14335 | 1 | — | 0180-plot.js |
| computeImplicit | 14337 | 50 | — | 0180-plot.js |
| implicitWindow | 14388 | 8 | — | 0180-plot.js |
| shownExpr | 14399 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14411 | 1 | — | 0190-sliders.js |
| fkLetters | 14414 | 4 | — | 0190-sliders.js |
| sliderLetters | 14418 | 10 | — | 0190-sliders.js |
| withSliders | 14429 | 4 | — | 0190-sliders.js |
| sliderOf | 14436 | 9 | — | 0190-sliders.js |
| sliderSet | 14445 | 5 | — | 0190-sliders.js |
| sliderValues | 14450 | 5 | — | 0190-sliders.js |
| sliderShown | 14455 | 1 | — | 0190-sliders.js |
| sliderBox | 14458 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14586 | 22 | — | 0190-sliders.js |
| sliderGif | 14610 | 39 | — | 0190-sliders.js |
| frameWithBand | 14650 | 12 | — | 0190-sliders.js |
| closedCurve | 14664 | 6 | — | 0190-sliders.js |
| selfCrossings | 14676 | 35 | — | 0190-sliders.js |
| crossesItself | 14711 | 40 | — | 0190-sliders.js |
| polarCover | 14760 | 42 | — | 0190-sliders.js |
| overlapShare | 14802 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14842 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14873 | 1 | — | 0190-sliders.js |
| curveValue | 14874 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14895 | 23 | — | 0190-sliders.js |
| computeCurves | 14918 | 12 | — | 0190-sliders.js |
| curvesBox | 14931 | 8 | — | 0190-sliders.js |
| drawCurves | 14939 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14959 | 10 | — | 0190-sliders.js |
| openPlot | 14969 | 213 | — | 0190-sliders.js |
| openPlotWith | 15190 | 30 | — | 0190-sliders.js |
| askEngine | 15225 | 4 | — | 0190-sliders.js |
| askNumber | 15234 | 4 | — | 0190-sliders.js |
| askText | 15240 | 1 | — | 0190-sliders.js |
| withoutC | 15244 | 8 | — | 0190-sliders.js |
| applyPending | 15253 | 45 | — | 0190-sliders.js |
| compute | 15298 | 98 | — | 0190-sliders.js |
| autoView | 15396 | 50 | — | 0190-sliders.js |
| ctlRoom | 15447 | 4 | — | 0190-sliders.js |
| withoutRoom | 15452 | 5 | — | 0190-sliders.js |
| gifRoom | 15458 | 5 | — | 0190-sliders.js |
| niceStep | 15463 | 6 | — | 0190-sliders.js |
| fmt | 15470 | 7 | — | 0190-sliders.js |
| gridValues | 15479 | 8 | — | 0190-sliders.js |
| viewOk | 15488 | 4 | — | 0190-sliders.js |
| draw | 15492 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15603 | 27 | — | 0190-sliders.js |
| shortValue | 15632 | 10 | — | 0190-sliders.js |
| zoom | 15642 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15673 | 134 | — | 0190-sliders.js |
| showPoint | 15807 | 22 | — | 0190-sliders.js |
| setItems | 15830 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15862 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15910 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15911 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15916 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15932 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15936 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15937 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15952 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15981 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15995 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16020 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16082 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16087 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16088 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16090 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16094 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16106 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16120 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16126 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16135 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16161 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16179 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16203 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16215 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16224 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16227 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16229 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16237 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16257 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16280 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16288 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16290 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16304 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16330 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16332 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16338 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16362 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16382 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16405 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16411 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16418 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16440 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16471 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16477 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16487 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16519 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16539 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16541 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16551 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16569 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16577 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16584 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16601 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16613 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16626 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16628 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16633 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16639 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16640 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16642 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16643 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16650 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16660 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16668 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16720 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16741 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16746 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16754 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16769 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16801 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16870 | 65 | — | 0230-area.js |
| syncAreaBox | 16936 | 8 | — | 0230-area.js |
| setAreaOpen | 16946 | 11 | — | 0230-area.js |
| revToggled | 16959 | 11 | — | 0230-area.js |
| revFailed | 16978 | 6 | — | 0230-area.js |
| revLit | 16984 | 1 | — | 0230-area.js |
| revTo3d | 16985 | 25 | — | 0230-area.js |
| revHint | 17012 | 13 | — | 0230-area.js |
| revReady | 17027 | 7 | — | 0230-area.js |
| buildShapes | 17038 | 27 | — | 0230-area.js |
| buildShapes2d | 17065 | 1 | — | 0230-area.js |
| drawShape2d | 17068 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17080 | 23 | — | 0230-area.js |
| areaG | 17103 | 1 | — | 0230-area.js |
| areaTyped | 17107 | 1 | — | 0230-area.js |
| areaPairChanged | 17108 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17180 | 16 | — | 0230-area.js |
| findCrossings | 17200 | 44 | — | 0230-area.js |
| crossingsOver | 17247 | 12 | — | 0230-area.js |
| short | 17260 | 1 | — | 0230-area.js |
| splitRoots | 17262 | 8 | — | 0230-area.js |
| computeArea | 17273 | 12 | — | 0230-area.js |
| areaNotDrawn | 17286 | 10 | — | 0230-area.js |
| areaKey | 17297 | 4 | — | 0230-area.js |
| showAreaMode | 17301 | 7 | — | 0230-area.js |
| setAreaMode | 17308 | 11 | — | 0230-area.js |
| revealArea | 17320 | 9 | — | 0230-area.js |
| computeAreaOnly | 17330 | 95 | — | 0230-area.js |
| seriesY | 17427 | 11 | — | 0230-area.js |
| drawArea | 17438 | 88 | — | 0230-area.js |
| fmtK | 17527 | 5 | — | 0230-area.js |
| revState | 17533 | 4 | — | 0230-area.js |
| revUndoable | 17537 | 12 | — | 0230-area.js |
| revRestore | 17549 | 7 | — | 0230-area.js |
| revOpen | 17557 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17576 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17577 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17579 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17584 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17596 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17599 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17612 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17627 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17676 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17683 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17690 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17701 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17724 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17745 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17759 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17769 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17773 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17828 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17830 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17976 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18003 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18094 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18240 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18272 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18285 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18301 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18302 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18304 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18316 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18329 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18336 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18340 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18351 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18557 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18574 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18740 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18758 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18761 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18785 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18805 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18812 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18837 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18850 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18916 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19029 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19064 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19077 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19107 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19129 | 1 | — | 0260-volume.js |
| shapeTo3d | 19131 | 7 | — | 0260-volume.js |
| buildVolume3d | 19138 | 146 | — | 0260-volume.js |
| volumeAuto | 19286 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19298 | 7 | — | 0260-volume.js |
| drawSphere | 19307 | 26 | — | 0260-volume.js |
| clearVolume | 19334 | 8 | — | 0260-volume.js |
| setVolumeShade | 19344 | 15 | — | 0260-volume.js |
| solidNow | 19367 | 7 | — | 0260-volume.js |
| showSolidValues | 19374 | 17 | — | 0260-volume.js |
| solidRefresh | 19392 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19397 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19404 | 30 | — | 0260-volume.js |
| volumeSetup | 19435 | 10 | — | 0260-volume.js |
| realRegion | 19455 | 10 | — | 0260-volume.js |
| findRealRegion | 19465 | 58 | — | 0260-volume.js |
| signChanges | 19524 | 9 | — | 0260-volume.js |
| polar | 19533 | 1 | — | 0260-volume.js |
| regionExpr | 19536 | 6 | — | 0260-volume.js |
| regionNumeric | 19544 | 10 | — | 0260-volume.js |
| regionDigits | 19555 | 1 | — | 0260-volume.js |
| regionExact | 19561 | 1 | — | 0260-volume.js |
| regionIntegral | 19564 | 8 | — | 0260-volume.js |
| aboutValue | 19573 | 1 | — | 0260-volume.js |
| computeVolume | 19576 | 32 | — | 0260-volume.js |
| encOffer | 19611 | 9 | — | 0260-volume.js |
| computeSurface | 19622 | 71 | — | 0260-volume.js |
| encD | 19716 | 1 | — | 0260-volume.js |
| encGrid | 19718 | 5 | — | 0260-volume.js |
| encParts | 19724 | 22 | — | 0260-volume.js |
| encEdge | 19748 | 14 | — | 0260-volume.js |
| nearSimples | 19763 | 12 | — | 0260-volume.js |
| nearSimple | 19775 | 1 | — | 0260-volume.js |
| shiftSq | 19777 | 1 | — | 0260-volume.js |
| encValues | 19779 | 1 | — | 0260-volume.js |
| encRound | 19781 | 39 | — | 0260-volume.js |
| encRect | 19822 | 33 | — | 0260-volume.js |
| encSum | 19857 | 28 | — | 0260-volume.js |
| encNumeric | 19887 | 6 | — | 0260-volume.js |
| encText | 19894 | 12 | — | 0260-volume.js |
| encExpr | 19908 | 13 | — | 0260-volume.js |
| encIntegral | 19923 | 20 | — | 0260-volume.js |
| encRegion | 19946 | 34 | — | 0260-volume.js |
| computeEnclosed | 19981 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20071 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20072 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20085 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20097 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20118 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20120 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20220 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20293 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20310 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20310 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20312 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20320 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20335 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20343 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20349 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20384 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20394 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20406 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20490 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20496 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20505 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20584 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20586 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20595 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20620 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20651 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20717 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20737 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20750 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20761 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20762 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20768 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20826 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20827 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20827 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20828 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20829 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20830 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20831 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20868 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20882 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20883 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20889 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20913 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20922 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20957 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20964 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20967 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20974 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20992 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20999 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21027 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21033 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21034 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21224 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21237 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21287 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21295 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21311 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21345 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21363 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21364 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21371 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21377 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21389 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21394 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21409 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21428 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21449 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21499 | 10 | — | 0290-3d-plot-1.js |
| labText | 21510 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21513 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21514 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21525 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21540 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21545 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21564 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21579 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21608 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21610 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21612 | 1 | — | 0290-3d-plot-1.js |
| digits | 21614 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21624 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21628 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21635 | 29 | — | 0290-3d-plot-1.js |
| digText | 21665 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21674 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21676 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21678 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21682 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21694 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21774 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21783 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21799 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21806 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21979 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22006 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22035 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22056 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22068 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22081 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22094 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22152 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22155 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22184 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22262 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22293 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22334 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22379 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22386 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22392 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22401 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22406 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22412 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22413 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22414 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22418 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22419 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22420 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22428 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22480 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22504 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22561 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22591 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22624 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22648 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22655 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22714 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22721 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22932 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22951 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22994 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22997 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22998 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23000 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23004 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23010 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23125 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23174 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23194 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23329 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23342 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23399 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23520 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23685 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23728 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23929 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23950 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23952 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23963 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23982 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24013 | 1 | — | 0310-3d-plot-3.js |
| pp | 24015 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24018 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24025 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24035 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24042 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24080 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24120 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24128 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24135 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24165 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24167 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24174 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24191 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24205 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24280 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24395 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24465 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24494 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24547 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24572 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24631 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24643 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24895 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24899 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25686 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25699 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25720 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25751 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25971 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25972 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25974 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25983 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25984 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25986 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25989 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25990 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25996 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26007 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26008 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26021 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26054 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26068 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26088 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26111 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26135 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26155 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26172 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26177 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26183 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26197 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26198 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26215 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26241 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26255 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26279 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26292 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26319 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26863 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26869 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26873 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26874 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26875 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26881 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26900 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26958 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26962 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26968 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26976 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26989 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27194 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27251 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27254 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27257 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27258 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27259 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27285 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27292 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27304 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27313 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27333 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27356 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27362 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27366 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27385 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27423 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27467 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27501 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27503 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27504 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27510 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27512 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27524 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27537 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27549 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27560 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27579 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27592 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27614 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27621 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27633 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27638 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27683 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27711 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27726 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27774 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28022 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28047 | 14 | — | 0380-user-definitions.js |
| noteNames | 28062 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28081 | 8 | — | 0380-user-definitions.js |
| noArgument | 28090 | 1 | — | 0380-user-definitions.js |
| savedForm | 28092 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28097 | 30 | — | 0380-user-definitions.js |
| renameDef | 28131 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28142 | 5 | — | 0380-user-definitions.js |
| defsNow | 28180 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28186 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28202 | 1 | — | 0380-user-definitions.js |
| openDefs | 28203 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28358 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28366 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28385 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28413 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28423 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28424 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28433 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28444 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28454 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28498 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28519 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28531 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28544 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28557 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28558 | 28 | — | 0400-history-search-selection.js |
| selKey | 28591 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28592 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28616 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28641 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28649 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28678 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28685 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28699 | 15 | — | 0400-history-search-selection.js |
| selMore | 28714 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28787 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28792 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28804 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28805 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28821 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28830 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28860 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28874 | 7 | — | 0410-memory-keys.js |
| showMemory | 28881 | 12 | — | 0410-memory-keys.js |
| memOp | 28899 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28919 | 1 | — | 0410-memory-keys.js |
| memRecall | 28928 | 3 | — | 0410-memory-keys.js |
| memAdd | 28933 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29004 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 29014 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29028 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29045 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29050 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29067 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29077 | 5 | — | 0420-what-is-new.js |
| CARDS | 29084 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29093 | 5 | — | 0420-what-is-new.js |
| closeNews | 29100 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29101 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29145 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29168 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29169 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29172 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29183 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29185 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29213 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29219 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29227 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29232 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29241 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29291 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29293 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29309 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29319 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29329 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29337 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29339 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29360 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29382 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29400 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29409 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29426 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29429 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29435 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29444 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29454 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29465 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29490 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29494 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29501 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29522 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29523 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29537 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29543 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29549 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29564 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29668 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29675 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29703 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29709 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29718 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29725 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29732 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29738 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29743 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29748 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29749 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29750 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29759 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29764 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29775 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29782 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29806 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29809 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29826 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29857 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29867 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29872 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29875 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29878 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29882 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29893 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29912 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30134 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30151 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30153 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30161 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30165 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30172 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30181 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30188 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30195 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30218 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30219 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30223 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30235 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30249 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30311 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30344 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30431 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30444 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30481 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30483 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30485 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30488 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30495 | 1 | — | 0440-everyday-calculations.js |
| grown | 30498 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30500 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30579 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30581 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30620 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30627 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30629 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30630 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30632 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30632 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30634 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30636 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30643 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30643 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30645 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30646 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30647 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30649 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30651 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30664 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30668 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30673 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30732 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30742 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30752 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30850 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30924 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30973 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31050 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31094 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31104 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31164 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31171 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31173 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31193 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31194 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31195 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31197 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31200 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31201 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31247 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31262 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31266 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31272 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31278 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31325 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31341 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31343 | 5 | — | 0460-statistics-1.js |
| statNum | 31349 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31364 | 5 | — | 0460-statistics-1.js |
| statVal | 31373 | 4 | — | 0460-statistics-1.js |
| statPlain | 31385 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31396 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31408 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31420 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31433 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31440 | 4 | — | 0460-statistics-1.js |
| statMedian | 31450 | 1 | — | 0460-statistics-1.js |
| statSum | 31454 | 5 | — | 0460-statistics-1.js |
| statOne | 31460 | 17 | — | 0460-statistics-1.js |
| allSame | 31480 | 1 | — | 0460-statistics-1.js |
| statLine | 31483 | 17 | — | 0460-statistics-1.js |
| statR2 | 31502 | 10 | — | 0460-statistics-1.js |
| statModels | 31513 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31630 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31644 | 1 | — | 0460-statistics-1.js |
| notePut | 31645 | 1 | — | 0460-statistics-1.js |
| noteSum | 31646 | 1 | — | 0460-statistics-1.js |
| cellPut | 31649 | 1 | — | 0460-statistics-1.js |
| cellSum | 31650 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31651 | 21 | — | 0460-statistics-1.js |
| slipKey | 31700 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31702 | 155 | — | 0460-statistics-1.js |
| importDecode | 31874 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31892 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31913 | 7 | — | 0460-statistics-1.js |
| importParse | 31921 | 33 | — | 0460-statistics-1.js |
| importFailText | 31954 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31968 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31983 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32059 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32083 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32089 | 2 | — | 0460-statistics-1.js |
| noteWord | 32093 | 1 | — | 0460-statistics-1.js |
| noteUses | 32095 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32109 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32799 | 9 | — | 0470-statistics-2.js |
| DISTS | 32809 | 7 | — | 0470-statistics-2.js |
| distCheck | 32818 | 7 | — | 0470-statistics-2.js |
| distPdf | 32826 | 14 | — | 0470-statistics-2.js |
| distMoments | 32861 | 7 | — | 0470-statistics-2.js |
| distRange | 32868 | 8 | — | 0470-statistics-2.js |
| distExpr | 32882 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32897 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32917 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32960 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32988 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33004 | 8 | — | 0470-statistics-2.js |
| tickNum | 33012 | 1 | — | 0470-statistics-2.js |
| binStep | 33016 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33027 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33029 | 1 | — | 0470-statistics-2.js |
| statsNow | 33035 | 1 | — | 0470-statistics-2.js |
| statsWith | 33042 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33054 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33077 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33091 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33845 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33851 | 5 | — | 0470-statistics-2.js |
| unitKind | 33869 | 1 | — | 0470-statistics-2.js |
| convUnits | 33872 | 1 | — | 0470-statistics-2.js |
| unitShort | 33874 | 1 | — | 0470-statistics-2.js |
| unitName | 33876 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33878 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33879 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33881 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33883 | 4 | — | 0470-statistics-2.js |
| plainText | 33893 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33895 | 6 | — | 0470-statistics-2.js |
| currencySign | 33902 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33909 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33915 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33917 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33920 | 1 | — | 0470-statistics-2.js |
| unitParts | 33922 | 13 | — | 0470-statistics-2.js |
| unitWords | 33936 | 1 | — | 0470-statistics-2.js |
| unitFind | 33938 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33960 | 33 | — | 0470-statistics-2.js |
| openConverter | 33995 | 5 | — | 0470-statistics-2.js |
| convertPane | 34007 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34014 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34476 | 6 | — | 0480-tools-1.js |
| toolTexts | 34487 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34500 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34509 | 4 | — | 0480-tools-1.js |
| toolMoment | 34518 | 1 | — | 0480-tools-1.js |
| toolCopy | 34519 | 1 | — | 0480-tools-1.js |
| toolKeep | 34520 | 1 | — | 0480-tools-1.js |
| toolMemo | 34522 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34523 | 1 | — | 0480-tools-1.js |
| itApi | 34524 | 8 | — | 0480-tools-1.js |
| loadCAD | 34533 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34539 | 4 | — | 0480-tools-1.js |
| cadApi | 34543 | 12 | — | 0480-tools-1.js |
| openCAD | 34555 | 4 | — | 0480-tools-1.js |
| pickCad | 34561 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34586 | 8 | — | 0480-tools-1.js |
| cadArrived | 34594 | 26 | — | 0480-tools-1.js |
| loadAR | 34621 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34624 | 4 | — | 0480-tools-1.js |
| arApi | 34630 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34637 | 3 | — | 0480-tools-1.js |
| loadTech | 34643 | 4 | — | 0480-tools-1.js |
| jsonOf | 34647 | 1 | — | 0480-tools-1.js |
| techApi | 34648 | 23 | — | 0480-tools-1.js |
| openTech | 34671 | 3 | — | 0480-tools-1.js |
| openToolLine | 34675 | 1 | — | 0480-tools-1.js |
| itKindOf | 34680 | 17 | — | 0480-tools-1.js |
| itWork | 34697 | 4 | — | 0480-tools-1.js |
| itPreview | 34702 | 8 | — | 0480-tools-1.js |
| itCommit | 34711 | 13 | — | 0480-tools-1.js |
| updateItBand | 34727 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34743 | 3 | — | 0480-tools-1.js |
| useTool | 34746 | 11 | — | 0480-tools-1.js |
| toolRow | 34757 | 5 | — | 0480-tools-1.js |
| openTools | 34763 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34831 | 2 | — | 0480-tools-1.js |
| PV | 34834 | 23 | — | 0480-tools-1.js |
| PHYS | 34859 | 146 | — | 0480-tools-1.js |
| typedSig | 35007 | 8 | — | 0480-tools-1.js |
| sigRound | 35019 | 17 | — | 0480-tools-1.js |
| unitShow | 35037 | 1 | — | 0480-tools-1.js |
| supNum | 35038 | 1 | — | 0480-tools-1.js |
| unitDim | 35041 | 8 | — | 0480-tools-1.js |
| closedExpr | 35052 | 1 | — | 0480-tools-1.js |
| physValue | 35053 | 16 | — | 0480-tools-1.js |
| physParse | 35070 | 6 | — | 0480-tools-1.js |
| physAsk | 35089 | 1 | — | 0480-tools-1.js |
| physGate | 35091 | 21 | — | 0480-tools-1.js |
| physSolve | 35112 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35164 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35361 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35362 | 1 | — | 0480-tools-1.js |
| prRng | 35365 | 5 | — | 0480-tools-1.js |
| prGcd | 35370 | 1 | — | 0480-tools-1.js |
| prQ | 35371 | 1 | — | 0480-tools-1.js |
| prQtext | 35372 | 1 | — | 0480-tools-1.js |
| prPoly | 35375 | 9 | — | 0480-tools-1.js |
| prMake | 35385 | 75 | — | 0480-tools-1.js |
| prSteps | 35461 | 1 | — | 0480-tools-1.js |
| prAsk | 35462 | 6 | — | 0480-tools-1.js |
| prAnswer | 35469 | 8 | — | 0480-tools-1.js |
| prParts | 35478 | 7 | — | 0480-tools-1.js |
| prJudge | 35486 | 23 | — | 0480-tools-1.js |
| prHint | 35510 | 11 | — | 0480-tools-1.js |
| prRedo | 35521 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35522 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35523 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35527 | 2 | — | 0480-tools-1.js |
| prIsIT | 35529 | 1 | — | 0480-tools-1.js |
| prSub | 35530 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35531 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35532 | 76 | — | 0480-tools-1.js |
| prAskIT | 35608 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35634 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35646 | 18 | — | 0480-tools-1.js |
| prHintIT | 35665 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35693 | 32 | — | 0480-tools-1.js |
| itGoName | 35841 | 6 | — | 0490-tools-2.js |
| itGo | 35847 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35852 | 23 | — | 0490-tools-2.js |
| openITIndex | 35875 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35889 | 13 | — | 0490-tools-2.js |
| prPrint | 35902 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35912 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36022 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36106 | 1 | — | 0490-tools-2.js |
| cardOf | 36115 | 1 | — | 0490-tools-2.js |
| levelName | 36116 | 1 | — | 0490-tools-2.js |
| openLearn | 36117 | 31 | — | 0490-tools-2.js |
| cardGraph | 36149 | 37 | — | 0490-tools-2.js |
| cardExample | 36190 | 18 | — | 0490-tools-2.js |
| cardSection | 36208 | 1 | — | 0490-tools-2.js |
| symLearned | 36225 | 1 | — | 0490-tools-2.js |
| symDictInto | 36226 | 25 | — | 0490-tools-2.js |
| symExample | 36255 | 7 | — | 0490-tools-2.js |
| symSlider | 36263 | 28 | — | 0490-tools-2.js |
| openSymCard | 36292 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36319 | 33 | — | 0490-tools-2.js |
| openCard | 36353 | 34 | — | 0490-tools-2.js |
| autoArgs | 36388 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36389 | 27 | — | 0490-tools-2.js |
| keyWhere | 36420 | 8 | — | 0490-tools-2.js |
| howShown | 36428 | 1 | — | 0490-tools-2.js |
| howGo | 36429 | 1 | — | 0490-tools-2.js |
| howRow | 36430 | 9 | — | 0490-tools-2.js |
| cardForLine | 36440 | 24 | — | 0490-tools-2.js |
| cardKeys | 36465 | 1 | — | 0490-tools-2.js |
| cardHow | 36470 | 7 | — | 0490-tools-2.js |
| lsE | 36478 | 1 | — | 0490-tools-2.js |
| lsS | 36479 | 1 | — | 0490-tools-2.js |
| ownText | 36481 | 1 | — | 0490-tools-2.js |
| lessonFill | 36492 | 10 | — | 0490-tools-2.js |
| prHow | 36504 | 1 | — | 0490-tools-2.js |
| unitSheet | 36507 | 10 | — | 0490-tools-2.js |
| newestLine | 36520 | 1 | — | 0490-tools-2.js |
| openToolId | 36521 | 1 | — | 0490-tools-2.js |
| open3dTry | 36529 | 7 | — | 0490-tools-2.js |
| needLine | 36536 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36537 | 36 | — | 0490-tools-2.js |
| openAppCard | 36573 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36592 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36597 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36605 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36617 | 8 | — | 0500-lists.js |
| openLists | 36625 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36649 | 2 | — | 0510-result-actions.js |
| copyActs | 36651 | 1 | — | 0510-result-actions.js |
| valueSheet | 36652 | 6 | — | 0510-result-actions.js |
| resultSheet | 36666 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36679 | 7 | — | 0510-result-actions.js |
| keepResult | 36694 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36704 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36880 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37088 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37130 | 1 | — | 0520-settings.js |
| updateChips | 37131 | 12 | — | 0520-settings.js |
| fitBar | 37151 | 6 | — | 0520-settings.js |
| fitEntry | 37176 | 28 | — | 0520-settings.js |
| fieldInSight | 37206 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37216 | 10 | — | 0520-settings.js |
| precisionOther | 37227 | 6 | — | 0520-settings.js |
| cycle | 37233 | 7 | — | 0520-settings.js |
| quickNow | 37244 | 1 | — | 0520-settings.js |
| quickSheet | 37245 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37267 | 6 | — | 0520-settings.js |
| saveSettings | 37278 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37296 | 5 | — | 0530-about.js |
| shareApp | 37302 | 6 | — | 0530-about.js |
| sendFeedback | 37310 | 9 | — | 0530-about.js |
| openAbout | 37319 | 53 | — | 0530-about.js |
| loadLicenses | 37373 | 10 | — | 0530-about.js |
| openLicenses | 37383 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37412 | 1 | — | 0540-pro.js |
| proPrompt | 37418 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37455 | 5 | — | 0540-pro.js |
| openTerms | 37463 | 1 | — | 0540-pro.js |
| cautionLine | 37469 | 4 | — | 0540-pro.js |
| joinSentences | 37474 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37479 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37491 | 1 | — | 0540-pro.js |
| PRO_LINE | 37493 | 24 | — | 0540-pro.js |
| PRO_INFO | 37518 | 32 | — | 0540-pro.js |
| proFeatures | 37554 | 7 | — | 0540-pro.js |
| proIco | 37584 | 6 | — | 0540-pro.js |
| freeFeatures | 37591 | 6 | — | 0540-pro.js |
| openPro | 37597 | 7 | — | 0540-pro.js |
| proStrip | 37608 | 18 | — | 0540-pro.js |
| fillPro | 37626 | 78 | — | 0540-pro.js |
| buyPro | 37704 | 4 | — | 0540-pro.js |
| restorePro | 37708 | 5 | — | 0540-pro.js |
| proChanged | 37714 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37730 | 30 | — | 0550-export.js |
| plainNumber | 37765 | 4 | — | 0550-export.js |
| clearHistImport | 37777 | 4 | histImport | 0550-export.js |
| importHistory | 37781 | 6 | histImport | 0550-export.js |
| csvContext | 37802 | 6 | — | 0550-export.js |
| readContext | 37808 | 13 | — | 0550-export.js |
| mapSnapshot | 37821 | 1 | — | 0550-export.js |
| fitFormOk | 37826 | 1 | — | 0550-export.js |
| histArith | 37827 | 1 | — | 0550-export.js |
| histValueOk | 37828 | 1 | — | 0550-export.js |
| saysExact | 37831 | 1 | — | 0550-export.js |
| keptValueOk | 37832 | 1 | — | 0550-export.js |
| histDec | 37840 | 1 | — | 0550-export.js |
| histKindCell | 37848 | 1 | — | 0550-export.js |
| histValueCell | 37856 | 1 | — | 0550-export.js |
| histSolFits | 37859 | 9 | — | 0550-export.js |
| histValueFits | 37871 | 21 | — | 0550-export.js |
| histToolFromFile | 37896 | 15 | — | 0550-export.js |
| exprForm | 37915 | 1 | — | 0550-export.js |
| histKeyExpr | 37916 | 1 | — | 0550-export.js |
| histFromComma | 37918 | 7 | — | 0550-export.js |
| histFromFile | 37929 | 6 | — | 0550-export.js |
| histExprFromFile | 37938 | 4 | — | 0550-export.js |
| histMinute | 37944 | 1 | — | 0550-export.js |
| histFileSame | 37957 | 23 | — | 0550-export.js |
| histAnswerKey | 37983 | 6 | — | 0550-export.js |
| histSameLine | 37992 | 2 | — | 0550-export.js |
| renumberRead | 37998 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38013 | 6 | — | 0550-export.js |
| parseHistoryFile | 38020 | 98 | — | 0550-export.js |
| histCsvKey | 38143 | 1 | — | 0550-export.js |
| readHistoryFile | 38152 | 85 | histPinned | 0550-export.js |
| historyFileText | 38241 | 1 | — | 0550-export.js |
| exportHistory | 38244 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38268 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38273 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38281 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38291 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38297 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38306 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38324 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38354 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38377 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38389 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38400 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38438 | 7 | — | 0570-back-pause.js |
| resetKeys | 38449 | 5 | — | 0570-back-pause.js |
| resetSheet | 38454 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38479 | 12 | — | 0570-back-pause.js |
| undoReady | 38493 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38497 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38499 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38502 | 7 | — | 0570-back-pause.js |
| resetAll | 38509 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38539 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38548 | 23 | — | 0570-back-pause.js |
| defsOf | 38571 | 1 | — | 0570-back-pause.js |
| namesGone | 38573 | 10 | — | 0570-back-pause.js |
| putBackLater | 38586 | 7 | — | 0570-back-pause.js |
| lostSheet | 38595 | 10 | — | 0570-back-pause.js |
| resetUndo | 38605 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38666 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38675 | 4 | — | 0570-back-pause.js |
| plainObj | 38679 | 1 | — | 0570-back-pause.js |
| keptInner | 38681 | 1 | — | 0570-back-pause.js |
| nameOk | 38683 | 1 | — | 0570-back-pause.js |
| textOk | 38684 | 1 | — | 0570-back-pause.js |
| defVarOk | 38685 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38686 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38689 | 2 | — | 0570-back-pause.js |
| backupValue | 38692 | 57 | — | 0570-back-pause.js |
| backupCheck | 38752 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38801 | 4 | — | 0570-back-pause.js |
| utf8Size | 38826 | 10 | — | 0570-back-pause.js |
| megabytes | 38836 | 1 | — | 0570-back-pause.js |
| groupedInt | 38837 | 1 | — | 0570-back-pause.js |
| backupOver | 38839 | 35 | — | 0570-back-pause.js |
| backupData | 38875 | 24 | — | 0570-back-pause.js |
| backupExport | 38899 | 31 | — | 0570-back-pause.js |
| backupSaved | 38931 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38945 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38963 | 13 | — | 0570-back-pause.js |
| backupArrived | 38977 | 7 | — | 0570-back-pause.js |
| backupSheet | 38985 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39015 | 1 | — | 0570-back-pause.js |
| defineEach | 39017 | 13 | — | 0570-back-pause.js |
| backupApply | 39030 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39081 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39082 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39115 | 3 | — | 0580-boot.js |
| activeSkin | 39118 | 1 | — | 0580-boot.js |
| skinFace | 39120 | 6 | — | 0580-boot.js |
| openSettingAt | 39127 | 8 | — | 0580-boot.js |
| openThemes | 39136 | 5 | — | 0580-boot.js |
| closeSkinTip | 39146 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39147 | 21 | skinTip | 0580-boot.js |
| tellBars | 39171 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39181 | 7 | — | 0580-boot.js |
| addKeyHint | 39189 | 4 | — | 0580-boot.js |
| syncKeyHints | 39193 | 6 | — | 0580-boot.js |
| fitKeyHints | 39201 | 13 | — | 0580-boot.js |
| applyTheme | 39215 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39246 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39271 | 19 | — | 0580-boot.js |
| chooseLanguage | 39293 | 5 | — | 0580-boot.js |
| langAutoLabel | 39299 | 5 | — | 0580-boot.js |
| langAutoNote | 39304 | 1 | — | 0580-boot.js |
| setLanguage | 39305 | 25 | — | 0580-boot.js |
| laterScript | 39358 | 21 | — | 0580-boot.js |
| holdTaps | 39381 | 18 | — | 0580-boot.js |
| readKatex | 39400 | 19 | — | 0580-boot.js |
| afterStart | 39420 | 1 | — | 0580-boot.js |
| boot | 39421 | 33 | — | 0580-boot.js |
| startEngine | 39456 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39458 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39503 | 7 | — | 0580-boot.js |
