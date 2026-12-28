# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,526、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24890 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33081 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32099 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26310 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5857 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34004 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24634 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27765 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29902 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14960 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36870 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18342 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26980 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23719 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9840 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21025 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35154 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22712 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21797 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18565 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12364 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23511 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31692 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28194 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19129 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34849 | 146 | tools | 0480-tools-1.js |
| revShells | 17821 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18085 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5153 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15664 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12534 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1923 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2918 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1744 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11582 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1930 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28375 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8952 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2885 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28488 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31971 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1927 | 60 | 2 | keepLine, releaseKept |
| histSel | 1904 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1932 | 8 | 2 | liveCell, liveCellOff |
| page | 2214 | 8 | 2 | setPage, settingsChanged |
| sugData | 13702 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1906 | 5 | 2 | memAdd, memOp |
| backupTip | 39070 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1904 | 4 | 2 | closeNews, showNews |
| fromBand | 1933 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5779 | 4 | 2 | commit, commitWork |
| stopping | 5779 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39135 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1904 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1932 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2003 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 981 | 1 | 2 | openSettings, saveSettings |
| livePending | 1931 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3686 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5779 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13023 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13702 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37764 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38378 | 1 | 2 | fileSaved, saveText |
| S | 944 | 81 | 1 | openSettings |
| NF | 1013 | 46 | 1 | applyNumFmt |
| commaMode | 1013 | 30 | 1 | applyNumFmt |
| engineReady | 3686 | 13 | 1 | tryEngine |
| ansNos | 1762 | 10 | 1 | setAnsNos |
| PRO | 1302 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| keysFolded | 2467 | 6 | 1 | foldKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| histTouching | 1946 | 4 | 1 | histTouchEnd |
| digitsSeen | 29318 | 4 | 1 | digitsMark |
| histReveal | 1936 | 3 | 1 | revealHistLine |
| pinch | 2063 | 3 | 1 | bindPinch |
| engineName | 37276 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1931 | 2 | 1 | showPreview |
| progEl | 2595 | 2 | 1 | progBand |
| rpnEl | 2795 | 2 | 1 | rpnPaint |
| previewTimer | 3686 | 2 | 1 | exprChanged |
| busyTimer | 5779 | 2 | 1 | commitWork |
| flashTimer | 6150 | 2 | 1 | flashRecorded |
| iRad | 16075 | 2 | 1 | computeCurveSolid |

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
| textMax | 873 | 1 | — | 0040-settings.js |
| clampText | 874 | 1 | — | 0040-settings.js |
| textFactor | 875 | 1 | — | 0040-settings.js |
| textScale | 876 | 1 | — | 0040-settings.js |
| histScale | 877 | 1 | — | 0040-settings.js |
| wrapMode | 885 | 1 | — | 0040-settings.js |
| wrapChars | 886 | 1 | — | 0040-settings.js |
| applyWrap | 887 | 5 | — | 0040-settings.js |
| applyTextSize | 896 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 912 | 5 | refitT | 0040-settings.js |
| setTextFactor | 919 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 995 | 4 | — | 0050-number-format.js |
| localeFormat | 1002 | 11 | — | 0050-number-format.js |
| groupLike | 1020 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1035 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1075 | 14 | — | 0050-number-format.js |
| isDigit | 1089 | 1 | — | 0050-number-format.js |
| dotInComma | 1091 | 1 | — | 0050-number-format.js |
| ungroupDots | 1097 | 5 | — | 0050-number-format.js |
| unApart | 1105 | 1 | — | 0050-number-format.js |
| toInternal | 1106 | 12 | — | 0050-number-format.js |
| basedPoint | 1119 | 1 | — | 0050-number-format.js |
| toDisplay | 1124 | 1 | — | 0050-number-format.js |
| answerDisplay | 1126 | 1 | — | 0050-number-format.js |
| withSigns | 1127 | 7 | — | 0050-number-format.js |
| displayed | 1134 | 8 | — | 0050-number-format.js |
| mathSource | 1159 | 13 | — | 0050-number-format.js |
| commaMath | 1173 | 17 | — | 0050-number-format.js |
| decSign | 1191 | 1 | — | 0050-number-format.js |
| digitSpaces | 1203 | 27 | — | 0050-number-format.js |
| groupedRun | 1233 | 11 | — | 0050-number-format.js |
| barsProblem | 1247 | 5 | — | 0050-number-format.js |
| formatProblem | 1253 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1303 | 8 | — | 0060-pro.js |
| proOffered | 1311 | 1 | — | 0060-pro.js |
| hasPro | 1312 | 1 | — | 0060-pro.js |
| proGate | 1383 | 6 | — | 0060-pro.js |
| maxPrecision | 1389 | 1 | — | 0060-pro.js |
| try3dLeft | 1399 | 4 | — | 0060-pro.js |
| can3d | 1403 | 1 | — | 0060-pro.js |
| may3d | 1405 | 1 | — | 0060-pro.js |
| open3dOk | 1407 | 6 | — | 0060-pro.js |
| startTry3d | 1413 | 6 | — | 0060-pro.js |
| endTry3d | 1420 | 7 | — | 0060-pro.js |
| showTry3d | 1427 | 1 | — | 0060-pro.js |
| trycadLeft | 1432 | 1 | — | 0060-pro.js |
| trycadMark | 1436 | 1 | — | 0060-pro.js |
| trycadWasOn | 1437 | 1 | — | 0060-pro.js |
| cadOk | 1438 | 12 | — | 0060-pro.js |
| endTrycad | 1450 | 6 | — | 0060-pro.js |
| left3d | 1458 | 6 | — | 0060-pro.js |
| reviewApi | 1488 | 4 | — | 0060-pro.js |
| reviewRec | 1492 | 1 | — | 0060-pro.js |
| installTime | 1500 | 6 | — | 0060-pro.js |
| reviewWhy | 1507 | 22 | — | 0060-pro.js |
| reviewMoment | 1530 | 6 | — | 0060-pro.js |
| askReview | 1536 | 6 | — | 0060-pro.js |
| reviewNote | 1542 | 1 | — | 0060-pro.js |
| noteUse | 1548 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1553 | 9 | — | 0060-pro.js |
| reviewDone | 1563 | 7 | — | 0060-pro.js |
| decimalsOnly | 1577 | 1 | — | 0060-pro.js |
| withFraction | 1579 | 1 | — | 0060-pro.js |
| optsFor | 1580 | 4 | — | 0060-pro.js |
| addNotes | 1587 | 4 | — | 0060-pro.js |
| exactBeside | 1594 | 4 | — | 0060-pro.js |
| plainerForms | 1598 | 19 | — | 0060-pro.js |
| engineOpts | 1617 | 7 | — | 0060-pro.js |
| timeLimit | 1649 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1667 | 14 | — | 0070-history.js |
| histLineCheck | 1709 | 16 | — | 0070-history.js |
| validAnsNo | 1725 | 1 | — | 0070-history.js |
| histNoOf | 1743 | 1 | — | 0070-history.js |
| numberLines | 1746 | 6 | histNo | 0070-history.js |
| ansSkip | 1761 | 1 | — | 0070-history.js |
| setAnsNos | 1770 | 4 | ansNos | 0070-history.js |
| ansOf | 1776 | 13 | — | 0070-history.js |
| ansFollowHistory | 1791 | 9 | — | 0070-history.js |
| ansOfNow | 1801 | 7 | — | 0070-history.js |
| keepAsAns | 1810 | 15 | — | 0070-history.js |
| ansAgain | 1825 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1848 | 6 | — | 0070-history.js |
| ansNowAt | 1855 | 6 | — | 0070-history.js |
| toAsk | 1876 | 1 | — | 0070-history.js |
| askUses | 1877 | 16 | — | 0070-history.js |
| saveHistoryNow | 1894 | 1 | — | 0070-history.js |
| trimHistory | 1897 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1957 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1963 | 1 | — | 0080-elements-1.js |
| histUser | 1964 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1965 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1991 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2006 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2017 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2039 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2045 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2064 | 1 | — | 0080-elements-1.js |
| pinchApply | 2067 | 9 | — | 0080-elements-1.js |
| freezeLong | 2080 | 9 | — | 0080-elements-1.js |
| thawLong | 2089 | 1 | — | 0080-elements-1.js |
| bindPinch | 2090 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2200 | 1 | — | 0080-elements-1.js |
| makeKey | 2239 | 46 | — | 0080-elements-1.js |
| bindPress | 2288 | 25 | — | 0080-elements-1.js |
| openVarPop | 2316 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2328 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2334 | 1 | — | 0080-elements-1.js |
| symPage | 2338 | 23 | — | 0080-elements-1.js |
| symFields | 2362 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2379 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2425 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2448 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2449 | 12 | — | 0080-elements-1.js |
| foldKeys | 2468 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2484 | 35 | — | 0080-elements-1.js |
| setPage | 2519 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2532 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2545 | 9 | — | 0080-elements-1.js |
| progOn | 2565 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2566 | 4 | — | 0080-elements-1.js |
| progType | 2571 | 7 | — | 0080-elements-1.js |
| progInt | 2579 | 5 | — | 0080-elements-1.js |
| progParts | 2584 | 11 | — | 0080-elements-1.js |
| progBand | 2596 | 10 | progEl | 0080-elements-1.js |
| progSave | 2606 | 1 | — | 0080-elements-1.js |
| rpnClean | 2622 | 10 | — | 0080-elements-1.js |
| rpnItem | 2633 | 8 | — | 0080-elements-1.js |
| rpnLine | 2642 | 1 | — | 0080-elements-1.js |
| rpnFill | 2644 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2651 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2658 | 1 | — | 0080-elements-1.js |
| rpnSave | 2660 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2661 | 1 | — | 0080-elements-1.js |
| rpnKey | 2665 | 7 | — | 0080-elements-1.js |
| rpnArg | 2675 | 14 | — | 0080-elements-1.js |
| rpnWork | 2692 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2702 | 1 | — | 0080-elements-1.js |
| rpnTake | 2703 | 16 | — | 0080-elements-1.js |
| rpnOp | 2719 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2744 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2755 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2766 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2772 | 7 | — | 0080-elements-1.js |
| rpnShown | 2783 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2796 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2825 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2828 | 6 | — | 0080-elements-1.js |
| progRefresh | 2835 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2840 | 37 | — | 0080-elements-1.js |
| offerUndo | 2886 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2891 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2909 | 6 | — | 0080-elements-1.js |
| nfOpts | 2919 | 1 | — | 0080-elements-1.js |
| tgt | 2923 | 1 | — | 0080-elements-1.js |
| boxed | 2923 | 1 | — | 0080-elements-1.js |
| targetChanged | 2926 | 1 | — | 0080-elements-1.js |
| boxSelected | 2928 | 1 | — | 0080-elements-1.js |
| stepOver | 2930 | 1 | — | 0080-elements-1.js |
| insert | 2931 | 34 | — | 0080-elements-1.js |
| naturalKey | 2970 | 17 | — | 0080-elements-1.js |
| naturalMove | 2989 | 11 | — | 0080-elements-1.js |
| mlOn | 3008 | 1 | — | 0080-elements-1.js |
| mlSetup | 3019 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3050 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3052 | 1 | — | 0080-elements-1.js |
| mlFromField | 3056 | 22 | — | 0080-elements-1.js |
| mlPlain | 3078 | 5 | — | 0080-elements-1.js |
| mlChanged | 3085 | 9 | — | 0080-elements-1.js |
| mlText | 3094 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3095 | 2 | — | 0080-elements-1.js |
| mlWords | 3098 | 5 | — | 0080-elements-1.js |
| mlInsert | 3104 | 14 | — | 0080-elements-1.js |
| mlAction | 3119 | 8 | — | 0080-elements-1.js |
| action | 3127 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3217 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3336 | 14 | — | 0080-elements-1.js |
| autosize | 3350 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3372 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3379 | 15 | — | 0080-elements-1.js |
| revealX | 3394 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3417 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3452 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3453 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3489 | 1 | — | 0086-key-modes.js |
| kmParen | 3491 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3497 | 5 | — | 0086-key-modes.js |
| kmBuild | 3502 | 12 | — | 0086-key-modes.js |
| firstModes | 3515 | 5 | — | 0086-key-modes.js |
| kmTitle | 3528 | 1 | — | 0086-key-modes.js |
| kmChoose | 3529 | 5 | — | 0086-key-modes.js |
| kmSet | 3534 | 4 | — | 0086-key-modes.js |
| kmSync | 3539 | 23 | — | 0086-key-modes.js |
| kmLeave | 3563 | 1 | — | 0086-key-modes.js |
| focusExpr | 3564 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3578 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3597 | 9 | — | 0090-elements-2.js |
| givenExpr | 3613 | 42 | — | 0090-elements-2.js |
| stopped | 3655 | 1 | — | 0090-elements-2.js |
| partOnly | 3657 | 14 | — | 0090-elements-2.js |
| leftOver | 3672 | 4 | — | 0090-elements-2.js |
| normalizeField | 3676 | 7 | — | 0090-elements-2.js |
| noteField | 3693 | 9 | — | 0090-elements-2.js |
| stepField | 3702 | 13 | — | 0090-elements-2.js |
| syncTyping | 3717 | 1 | — | 0090-elements-2.js |
| exprChanged | 3718 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3739 | 1 | — | 0090-elements-2.js |
| asRead | 3740 | 1 | — | 0090-elements-2.js |
| treeProblem | 3748 | 26 | — | 0090-elements-2.js |
| isOpen | 3775 | 1 | — | 0090-elements-2.js |
| updateMathView | 3779 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3812 | 9 | — | 0090-elements-2.js |
| mathMarks | 3824 | 9 | — | 0090-elements-2.js |
| naturalSource | 3839 | 8 | — | 0090-elements-2.js |
| revealAt | 3847 | 10 | — | 0090-elements-2.js |
| revealIn | 3858 | 5 | — | 0090-elements-2.js |
| inputNotes | 3909 | 72 | — | 0090-elements-2.js |
| withNotes | 3983 | 10 | — | 0090-elements-2.js |
| previewFor | 3995 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4020 | 9 | — | 0090-elements-2.js |
| previewRefs | 4032 | 9 | — | 0090-elements-2.js |
| stopPreview | 4043 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4044 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4083 | 17 | — | 0090-elements-2.js |
| resultOf | 4102 | 1 | — | 0090-elements-2.js |
| shownText | 4103 | 6 | — | 0090-elements-2.js |
| displayResult | 4109 | 7 | — | 0090-elements-2.js |
| typedAgain | 4120 | 5 | — | 0090-elements-2.js |
| copyResultText | 4125 | 5 | — | 0090-elements-2.js |
| latexOf | 4133 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4167 | 20 | — | 0090-elements-2.js |
| ungroupText | 4189 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4195 | 4 | — | 0090-elements-2.js |
| resultText | 4199 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4210 | 40 | — | 0090-elements-2.js |
| supText | 4263 | 1 | — | 0090-elements-2.js |
| topApprox | 4265 | 13 | — | 0090-elements-2.js |
| answerWords | 4281 | 6 | — | 0090-elements-2.js |
| resultLines | 4288 | 7 | — | 0090-elements-2.js |
| hasUnits | 4296 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4304 | 7 | — | 0090-elements-2.js |
| numberNodes | 4314 | 41 | — | 0090-elements-2.js |
| plainInto | 4356 | 14 | — | 0090-elements-2.js |
| groupText | 4376 | 14 | — | 0090-elements-2.js |
| mathWords | 4394 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4458 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4489 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4526 | 7 | — | 0090-elements-2.js |
| showResult | 4533 | 20 | — | 0090-elements-2.js |
| showReply | 4553 | 1 | — | 0090-elements-2.js |
| fitLines | 4556 | 34 | — | 0090-elements-2.js |
| isMathWord | 4593 | 1 | — | 0090-elements-2.js |
| mathResult | 4596 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4810 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4811 | 6 | — | 0090-elements-2.js |
| argName | 4897 | 8 | — | 0090-elements-2.js |
| argNames | 4905 | 1 | — | 0090-elements-2.js |
| kindText | 4906 | 7 | — | 0090-elements-2.js |
| localMessage | 4915 | 16 | — | 0090-elements-2.js |
| sayable | 4939 | 1 | — | 0090-elements-2.js |
| POLE | 4940 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4941 | 1 | — | 0090-elements-2.js |
| typedCall | 4943 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4947 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4958 | 1 | — | 0100-giac-1.js |
| casKind | 4962 | 4 | — | 0100-giac-1.js |
| lateReply | 4966 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4968 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4981 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4982 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4992 | 7 | — | 0100-giac-1.js |
| casHint | 5000 | 13 | — | 0100-giac-1.js |
| casLoad | 5016 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5020 | 9 | — | 0100-giac-1.js |
| casFailText | 5031 | 1 | — | 0100-giac-1.js |
| casPlain | 5038 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5039 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5044 | 6 | — | 0100-giac-1.js |
| casChecks | 5053 | 1 | — | 0100-giac-1.js |
| casSame | 5054 | 1 | — | 0100-giac-1.js |
| casClose | 5054 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5055 | 1 | — | 0100-giac-1.js |
| casCheck | 5055 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5062 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5092 | 21 | — | 0100-giac-1.js |
| casAngled | 5118 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5124 | 16 | — | 0100-giac-1.js |
| casSigned | 5143 | 9 | — | 0100-giac-1.js |
| casTry | 5153 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5301 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5324 | 65 | — | 0100-giac-1.js |
| whyNone | 5390 | 6 | — | 0100-giac-1.js |
| topArgs | 5397 | 10 | — | 0100-giac-1.js |
| orderNote | 5409 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5412 | 1 | — | 0100-giac-1.js |
| engineForm | 5413 | 1 | — | 0100-giac-1.js |
| exactAgain | 5424 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5435 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5473 | 15 | — | 0100-giac-1.js |
| quantityName | 5488 | 1 | — | 0100-giac-1.js |
| dimText | 5490 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5502 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5512 | 11 | — | 0100-giac-1.js |
| targetOf | 5524 | 19 | — | 0100-giac-1.js |
| dimSum | 5544 | 1 | — | 0100-giac-1.js |
| powersOf | 5545 | 1 | — | 0100-giac-1.js |
| sourceOf | 5547 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5566 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5567 | 1 | — | 0100-giac-1.js |
| otherKind | 5568 | 1 | — | 0100-giac-1.js |
| nearKind | 5571 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5629 | 25 | — | 0100-giac-1.js |
| showPreview | 5662 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5674 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5675 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5676 | 39 | — | 0100-giac-1.js |
| inchHint | 5718 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5732 | 1 | — | 0100-giac-1.js |
| symbolNote | 5735 | 21 | — | 0100-giac-1.js |
| inNote | 5757 | 4 | — | 0100-giac-1.js |
| inchNote | 5761 | 10 | — | 0100-giac-1.js |
| cutMessage | 5772 | 6 | — | 0100-giac-1.js |
| STARTING | 5779 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5794 | 1 | — | 0100-giac-1.js |
| fieldStep | 5795 | 1 | — | 0100-giac-1.js |
| later | 5796 | 1 | — | 0100-giac-1.js |
| waits | 5797 | 1 | — | 0100-giac-1.js |
| commit | 5818 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5837 | 5 | — | 0100-giac-1.js |
| unanswered | 5844 | 7 | — | 0100-giac-1.js |
| exactCame | 5854 | 3 | — | 0100-giac-1.js |
| commitWork | 5857 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6142 | 1 | — | 0100-giac-1.js |
| keptStale | 6143 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6147 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6151 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6162 | 11 | — | 0100-giac-1.js |
| keepLine | 6173 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6214 | 20 | — | 0100-giac-1.js |
| releaseKept | 6236 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6268 | 1 | — | 0100-giac-1.js |
| keptCut | 6275 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6326 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6351 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6384 | 16 | — | 0100-giac-1.js |
| definitionKept | 6402 | 23 | — | 0100-giac-1.js |
| definitionMade | 6425 | 11 | — | 0100-giac-1.js |
| setInput | 6436 | 12 | — | 0100-giac-1.js |
| hasAns | 6454 | 1 | — | 0110-giac-2.js |
| ansResolved | 6455 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6476 | 7 | — | 0110-giac-2.js |
| announce | 6508 | 7 | — | 0110-giac-2.js |
| formBoxes | 6541 | 1 | — | 0110-giac-2.js |
| cfRow | 6543 | 1 | — | 0110-giac-2.js |
| cfCol | 6544 | 1 | — | 0110-giac-2.js |
| cfOp | 6545 | 1 | — | 0110-giac-2.js |
| cfBig | 6546 | 1 | — | 0110-giac-2.js |
| cfT | 6547 | 1 | — | 0110-giac-2.js |
| cfLbl | 6548 | 1 | — | 0110-giac-2.js |
| textWidth | 6648 | 1 | — | 0110-giac-2.js |
| cfTeX | 6650 | 1 | — | 0110-giac-2.js |
| renderTeX | 6651 | 4 | — | 0110-giac-2.js |
| scanBox | 6659 | 11 | — | 0110-giac-2.js |
| boxText | 6671 | 5 | — | 0110-giac-2.js |
| asUnknown | 6679 | 5 | — | 0110-giac-2.js |
| formUnknown | 6687 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6689 | 9 | — | 0110-giac-2.js |
| formVar | 6699 | 5 | — | 0110-giac-2.js |
| formValue | 6704 | 10 | — | 0110-giac-2.js |
| eqNames | 6715 | 4 | — | 0110-giac-2.js |
| countEq | 6719 | 1 | — | 0110-giac-2.js |
| formProblems | 6721 | 36 | — | 0110-giac-2.js |
| formMissing | 6758 | 9 | — | 0110-giac-2.js |
| openForm | 6768 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6891 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6953 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6977 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7027 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7031 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7066 | 7 | — | 0110-giac-2.js |
| showCellPos | 7073 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7078 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7107 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7117 | 1 | — | 0110-giac-2.js |
| buildEquations | 7118 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7152 | 2 | — | 0110-giac-2.js |
| removeEquation | 7154 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7165 | 6 | — | 0110-giac-2.js |
| eqSide | 7172 | 5 | — | 0110-giac-2.js |
| solveExpr | 7177 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7191 | 4 | — | 0110-giac-2.js |
| closeForm | 7195 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7207 | 4 | — | 0110-giac-2.js |
| focusBox | 7214 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7223 | 11 | — | 0110-giac-2.js |
| formEnter | 7237 | 17 | — | 0110-giac-2.js |
| formChanged | 7254 | 68 | — | 0110-giac-2.js |
| revealResult | 7326 | 14 | — | 0110-giac-2.js |
| formInsert | 7341 | 17 | — | 0110-giac-2.js |
| formCalculate | 7358 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7391 | 8 | — | 0110-giac-2.js |
| formRestore | 7399 | 8 | — | 0110-giac-2.js |
| formRemember | 7408 | 19 | — | 0110-giac-2.js |
| keepDraft | 7430 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7435 | 5 | — | 0110-giac-2.js |
| formStep | 7441 | 14 | — | 0110-giac-2.js |
| formClear | 7455 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7466 | 23 | — | 0110-giac-2.js |
| matrixCells | 7490 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7500 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7513 | 8 | — | 0110-giac-2.js |
| tableIn | 7530 | 18 | — | 0110-giac-2.js |
| splitRow | 7548 | 1 | — | 0110-giac-2.js |
| pasteValue | 7564 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7572 | 10 | — | 0110-giac-2.js |
| pastedValues | 7583 | 7 | — | 0110-giac-2.js |
| pastedCells | 7591 | 8 | — | 0110-giac-2.js |
| pasteText | 7601 | 6 | — | 0110-giac-2.js |
| clipApi | 7610 | 1 | — | 0110-giac-2.js |
| clipShow | 7613 | 4 | — | 0110-giac-2.js |
| clipLook | 7617 | 8 | — | 0110-giac-2.js |
| clipPaste | 7625 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7638 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7707 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7716 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7745 | 27 | — | 0110-giac-2.js |
| parseBlock | 7773 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7787 | 21 | — | 0110-giac-2.js |
| formPaste | 7808 | 28 | — | 0110-giac-2.js |
| splitTop | 7838 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7849 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7892 | 9 | — | 0110-giac-2.js |
| hasX | 7907 | 1 | — | 0110-giac-2.js |
| r6 | 7908 | 1 | — | 0110-giac-2.js |
| eqVars | 7909 | 4 | — | 0110-giac-2.js |
| formGraphable | 7913 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7933 | 12 | — | 0110-giac-2.js |
| around | 7945 | 1 | — | 0110-giac-2.js |
| pairText | 7947 | 1 | — | 0110-giac-2.js |
| formGraph | 7948 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8032 | 11 | — | 0120-giac-3.js |
| plotSystem | 8044 | 15 | — | 0120-giac-3.js |
| matrixRows | 8070 | 15 | — | 0120-giac-3.js |
| graphRoute | 8085 | 39 | — | 0120-giac-3.js |
| graphOf | 8124 | 23 | — | 0120-giac-3.js |
| graphLabel | 8148 | 2 | — | 0120-giac-3.js |
| plottable | 8155 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8164 | 1 | — | 0120-giac-3.js |
| beforeClose | 8166 | 4 | — | 0120-giac-3.js |
| selectBox | 8172 | 17 | — | 0120-giac-3.js |
| firstPart | 8191 | 1 | — | 0120-giac-3.js |
| referenceParts | 8205 | 1 | — | 0120-giac-3.js |
| referenceText | 8206 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8207 | 1 | — | 0120-giac-3.js |
| lineRefs | 8209 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8210 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8237 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8259 | 1 | — | 0120-giac-3.js |
| asValue | 8262 | 1 | — | 0120-giac-3.js |
| refsPut | 8264 | 23 | — | 0120-giac-3.js |
| putAns | 8293 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8304 | 1 | — | 0120-giac-3.js |
| isOwnName | 8315 | 1 | — | 0120-giac-3.js |
| ansApart | 8316 | 1 | — | 0120-giac-3.js |
| ansFixed | 8317 | 12 | — | 0120-giac-3.js |
| ansNot | 8329 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8343 | 1 | — | 0120-giac-3.js |
| hasConstant | 8376 | 4 | — | 0120-giac-3.js |
| rowValue | 8381 | 9 | — | 0120-giac-3.js |
| wrapValue | 8395 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8398 | 7 | — | 0120-giac-3.js |
| roundHowText | 8406 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8412 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8418 | 1 | — | 0120-giac-3.js |
| sureZeros | 8423 | 6 | — | 0120-giac-3.js |
| endsOf | 8430 | 4 | — | 0120-giac-3.js |
| farFrom | 8435 | 8 | — | 0120-giac-3.js |
| halfUlp | 8444 | 1 | — | 0120-giac-3.js |
| keptValue | 8452 | 11 | — | 0120-giac-3.js |
| applyUnc | 8465 | 1 | — | 0120-giac-3.js |
| settlePM | 8470 | 1 | — | 0120-giac-3.js |
| settleUnc | 8475 | 24 | — | 0120-giac-3.js |
| pmRight | 8516 | 1 | — | 0120-giac-3.js |
| lossKind | 8517 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8532 | 1 | — | 0120-giac-3.js |
| lossFound | 8536 | 18 | — | 0120-giac-3.js |
| settleLoss | 8556 | 35 | — | 0120-giac-3.js |
| lossPreview | 8593 | 6 | — | 0120-giac-3.js |
| decParts | 8601 | 1 | — | 0120-giac-3.js |
| sigDigits | 8603 | 1 | — | 0120-giac-3.js |
| roundSig | 8605 | 1 | — | 0120-giac-3.js |
| decAgree | 8607 | 1 | — | 0120-giac-3.js |
| curPrecision | 8609 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8613 | 1 | — | 0120-giac-3.js |
| ansBack | 8629 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8647 | 1 | — | 0120-giac-3.js |
| bigGet | 8653 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8656 | 1 | — | 0120-giac-3.js |
| bigTried | 8657 | 1 | — | 0120-giac-3.js |
| hpGet | 8658 | 1 | — | 0120-giac-3.js |
| selUnc | 8662 | 5 | — | 0120-giac-3.js |
| lineUsable | 8668 | 1 | — | 0120-giac-3.js |
| refApprox | 8670 | 7 | — | 0120-giac-3.js |
| refineRefs | 8681 | 36 | — | 0120-giac-3.js |
| askExact | 8727 | 8 | — | 0120-giac-3.js |
| askValue | 8735 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8751 | 23 | — | 0120-giac-3.js |
| knowSure | 8776 | 26 | — | 0120-giac-3.js |
| sureRefs | 8803 | 6 | — | 0120-giac-3.js |
| lineAgain | 8814 | 1 | — | 0120-giac-3.js |
| ungrouped | 8815 | 1 | — | 0120-giac-3.js |
| bigExact | 8816 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8857 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8869 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8875 | 4 | — | 0120-giac-3.js |
| insertResult | 8880 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8919 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8928 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8930 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8936 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8937 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8945 | 1 | — | 0120-giac-3.js |
| renderHistory | 8953 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8992 | 6 | — | 0120-giac-3.js |
| drawOlder | 8998 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9016 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9020 | 12 | — | 0120-giac-3.js |
| historyItem | 9033 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9096 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9122 | 16 | — | 0120-giac-3.js |
| oneItems | 9145 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9146 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9147 | 11 | — | 0120-giac-3.js |
| oneLines | 9158 | 14 | — | 0120-giac-3.js |
| edgeFade | 9174 | 6 | — | 0120-giac-3.js |
| fadeSel | 9184 | 1 | — | 0120-giac-3.js |
| fadesIn | 9185 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9198 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9211 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9242 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9294 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9295 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9303 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9338 | 1 | — | 0120-giac-3.js |
| historyMenu | 9339 | 93 | — | 0120-giac-3.js |
| functionOfX | 9434 | 8 | — | 0120-giac-3.js |
| outerParens | 9443 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9458 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9517 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9527 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9537 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9550 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9555 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9568 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9570 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9583 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9586 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9607 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9613 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9614 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9621 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9651 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9652 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9656 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9674 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9792 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9840 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10031 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10093 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10128 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10149 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11263 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11277 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11280 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11286 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11287 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11304 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11308 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11309 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11321 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11331 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11393 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11433 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11566 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11608 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11615 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11616 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11628 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11629 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11630 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11631 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11637 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11663 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11677 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11684 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11700 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11769 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11811 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11820 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11829 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11838 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11848 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11864 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11872 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11878 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11894 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11899 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11911 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11912 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11914 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11917 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11923 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11936 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11937 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11939 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11946 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11967 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11978 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11989 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12010 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12020 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12030 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12037 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12045 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12046 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12095 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12099 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12109 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12158 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12176 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12177 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12178 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12179 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12182 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12187 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12194 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12197 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12210 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12212 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12223 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12231 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12259 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12261 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12275 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12291 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12325 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12339 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12346 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12347 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12359 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12364 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12526 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12536 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12554 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12563 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12584 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12590 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12611 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12617 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12627 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12642 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12674 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12679 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12718 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12748 | 4 | — | 0150-a-line-of-the.js |
| layers | 12752 | 17 | — | 0150-a-line-of-the.js |
| panel | 12771 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12816 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12891 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12899 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12916 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12967 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12997 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13024 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13029 | 14 | — | 0160-examples.js |
| runStarter | 13043 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13053 | 1 | — | 0160-examples.js |
| useExample | 13195 | 4 | — | 0160-examples.js |
| openExamples | 13199 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13235 | 8 | — | 0170-catalogs.js |
| readCatalog | 13250 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13316 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13324 | 7 | — | 0170-catalogs.js |
| catName | 13372 | 1 | — | 0170-catalogs.js |
| openCatalog | 13542 | 67 | — | 0170-catalogs.js |
| localName | 13614 | 8 | — | 0170-catalogs.js |
| catalogRow | 13622 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13662 | 6 | — | 0170-catalogs.js |
| argSep | 13670 | 1 | — | 0170-catalogs.js |
| syntaxText | 13671 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13682 | 4 | — | 0170-catalogs.js |
| useItem | 13686 | 5 | — | 0170-catalogs.js |
| unitText | 13729 | 5 | — | 0170-catalogs.js |
| loadSugData | 13734 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13741 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13769 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13785 | 15 | — | 0170-catalogs.js |
| unitsIn | 13802 | 14 | — | 0170-catalogs.js |
| unitNote | 13816 | 1 | — | 0170-catalogs.js |
| conversionChips | 13854 | 13 | — | 0170-catalogs.js |
| nameChips | 13869 | 40 | — | 0170-catalogs.js |
| unitCategory | 13910 | 4 | — | 0170-catalogs.js |
| showSuggest | 13914 | 11 | — | 0170-catalogs.js |
| applySuggest | 13926 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13953 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13995 | 62 | — | 0170-catalogs.js |
| argContext | 14063 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14081 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14118 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14150 | 1 | — | 0180-plot.js |
| topParts | 14152 | 12 | — | 0180-plot.js |
| topEquals | 14165 | 9 | — | 0180-plot.js |
| polarText | 14175 | 1 | — | 0180-plot.js |
| lineItems | 14177 | 28 | — | 0180-plot.js |
| equal2dKey | 14209 | 1 | — | 0180-plot.js |
| equal2dFor | 14210 | 9 | — | 0180-plot.js |
| plotItems | 14219 | 7 | — | 0180-plot.js |
| itemDefines | 14229 | 1 | — | 0180-plot.js |
| boxKind | 14244 | 1 | — | 0180-plot.js |
| tRange | 14246 | 1 | — | 0180-plot.js |
| sampleCurve | 14248 | 28 | — | 0180-plot.js |
| marchCells | 14278 | 48 | — | 0180-plot.js |
| gridAxis | 14326 | 1 | — | 0180-plot.js |
| computeImplicit | 14328 | 50 | — | 0180-plot.js |
| implicitWindow | 14379 | 8 | — | 0180-plot.js |
| shownExpr | 14390 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14402 | 1 | — | 0190-sliders.js |
| fkLetters | 14405 | 4 | — | 0190-sliders.js |
| sliderLetters | 14409 | 10 | — | 0190-sliders.js |
| withSliders | 14420 | 4 | — | 0190-sliders.js |
| sliderOf | 14427 | 9 | — | 0190-sliders.js |
| sliderSet | 14436 | 5 | — | 0190-sliders.js |
| sliderValues | 14441 | 5 | — | 0190-sliders.js |
| sliderShown | 14446 | 1 | — | 0190-sliders.js |
| sliderBox | 14449 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14577 | 22 | — | 0190-sliders.js |
| sliderGif | 14601 | 39 | — | 0190-sliders.js |
| frameWithBand | 14641 | 12 | — | 0190-sliders.js |
| closedCurve | 14655 | 6 | — | 0190-sliders.js |
| selfCrossings | 14667 | 35 | — | 0190-sliders.js |
| crossesItself | 14702 | 40 | — | 0190-sliders.js |
| polarCover | 14751 | 42 | — | 0190-sliders.js |
| overlapShare | 14793 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14833 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14864 | 1 | — | 0190-sliders.js |
| curveValue | 14865 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14886 | 23 | — | 0190-sliders.js |
| computeCurves | 14909 | 12 | — | 0190-sliders.js |
| curvesBox | 14922 | 8 | — | 0190-sliders.js |
| drawCurves | 14930 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14950 | 10 | — | 0190-sliders.js |
| openPlot | 14960 | 213 | — | 0190-sliders.js |
| openPlotWith | 15181 | 30 | — | 0190-sliders.js |
| askEngine | 15216 | 4 | — | 0190-sliders.js |
| askNumber | 15225 | 4 | — | 0190-sliders.js |
| askText | 15231 | 1 | — | 0190-sliders.js |
| withoutC | 15235 | 8 | — | 0190-sliders.js |
| applyPending | 15244 | 45 | — | 0190-sliders.js |
| compute | 15289 | 98 | — | 0190-sliders.js |
| autoView | 15387 | 50 | — | 0190-sliders.js |
| ctlRoom | 15438 | 4 | — | 0190-sliders.js |
| withoutRoom | 15443 | 5 | — | 0190-sliders.js |
| gifRoom | 15449 | 5 | — | 0190-sliders.js |
| niceStep | 15454 | 6 | — | 0190-sliders.js |
| fmt | 15461 | 7 | — | 0190-sliders.js |
| gridValues | 15470 | 8 | — | 0190-sliders.js |
| viewOk | 15479 | 4 | — | 0190-sliders.js |
| draw | 15483 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15594 | 27 | — | 0190-sliders.js |
| shortValue | 15623 | 10 | — | 0190-sliders.js |
| zoom | 15633 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15664 | 134 | — | 0190-sliders.js |
| showPoint | 15798 | 22 | — | 0190-sliders.js |
| setItems | 15821 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15853 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15901 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15902 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15907 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15923 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15927 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15928 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15943 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15972 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15986 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16011 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16073 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16078 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16079 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16081 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16085 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16097 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16111 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16117 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16126 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16152 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16170 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16194 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16206 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16215 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16218 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16220 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16228 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16248 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16271 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16281 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16295 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16321 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16323 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16329 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16351 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16353 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16373 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16396 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16402 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16409 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16431 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16462 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16468 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16478 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16510 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16530 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16532 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16542 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16560 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16568 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16575 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16592 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16604 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16617 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16619 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16624 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16630 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16631 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16633 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16634 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16641 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16651 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16659 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16711 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16732 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16737 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16745 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16760 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16792 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16861 | 65 | — | 0230-area.js |
| syncAreaBox | 16927 | 8 | — | 0230-area.js |
| setAreaOpen | 16937 | 11 | — | 0230-area.js |
| revToggled | 16950 | 11 | — | 0230-area.js |
| revFailed | 16969 | 6 | — | 0230-area.js |
| revLit | 16975 | 1 | — | 0230-area.js |
| revTo3d | 16976 | 25 | — | 0230-area.js |
| revHint | 17003 | 13 | — | 0230-area.js |
| revReady | 17018 | 7 | — | 0230-area.js |
| buildShapes | 17029 | 27 | — | 0230-area.js |
| buildShapes2d | 17056 | 1 | — | 0230-area.js |
| drawShape2d | 17059 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17071 | 23 | — | 0230-area.js |
| areaG | 17094 | 1 | — | 0230-area.js |
| areaTyped | 17098 | 1 | — | 0230-area.js |
| areaPairChanged | 17099 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17171 | 16 | — | 0230-area.js |
| findCrossings | 17191 | 44 | — | 0230-area.js |
| crossingsOver | 17238 | 12 | — | 0230-area.js |
| short | 17251 | 1 | — | 0230-area.js |
| splitRoots | 17253 | 8 | — | 0230-area.js |
| computeArea | 17264 | 12 | — | 0230-area.js |
| areaNotDrawn | 17277 | 10 | — | 0230-area.js |
| areaKey | 17288 | 4 | — | 0230-area.js |
| showAreaMode | 17292 | 7 | — | 0230-area.js |
| setAreaMode | 17299 | 11 | — | 0230-area.js |
| revealArea | 17311 | 9 | — | 0230-area.js |
| computeAreaOnly | 17321 | 95 | — | 0230-area.js |
| seriesY | 17418 | 11 | — | 0230-area.js |
| drawArea | 17429 | 88 | — | 0230-area.js |
| fmtK | 17518 | 5 | — | 0230-area.js |
| revState | 17524 | 4 | — | 0230-area.js |
| revUndoable | 17528 | 12 | — | 0230-area.js |
| revRestore | 17540 | 7 | — | 0230-area.js |
| revOpen | 17548 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17567 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17568 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17570 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17575 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17587 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17590 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17603 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17618 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17667 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17674 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17681 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17692 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17715 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17736 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17750 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17760 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17764 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17819 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17821 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17967 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17994 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18085 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18231 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18263 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18276 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18292 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18293 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18295 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18307 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18320 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18327 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18331 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18342 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18548 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18565 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18731 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18749 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18752 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18776 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18796 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18803 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18828 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18841 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18907 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19020 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19055 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19068 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19098 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19120 | 1 | — | 0260-volume.js |
| shapeTo3d | 19122 | 7 | — | 0260-volume.js |
| buildVolume3d | 19129 | 146 | — | 0260-volume.js |
| volumeAuto | 19277 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19289 | 7 | — | 0260-volume.js |
| drawSphere | 19298 | 26 | — | 0260-volume.js |
| clearVolume | 19325 | 8 | — | 0260-volume.js |
| setVolumeShade | 19335 | 15 | — | 0260-volume.js |
| solidNow | 19358 | 7 | — | 0260-volume.js |
| showSolidValues | 19365 | 17 | — | 0260-volume.js |
| solidRefresh | 19383 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19388 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19395 | 30 | — | 0260-volume.js |
| volumeSetup | 19426 | 10 | — | 0260-volume.js |
| realRegion | 19446 | 10 | — | 0260-volume.js |
| findRealRegion | 19456 | 58 | — | 0260-volume.js |
| signChanges | 19515 | 9 | — | 0260-volume.js |
| polar | 19524 | 1 | — | 0260-volume.js |
| regionExpr | 19527 | 6 | — | 0260-volume.js |
| regionNumeric | 19535 | 10 | — | 0260-volume.js |
| regionDigits | 19546 | 1 | — | 0260-volume.js |
| regionExact | 19552 | 1 | — | 0260-volume.js |
| regionIntegral | 19555 | 8 | — | 0260-volume.js |
| aboutValue | 19564 | 1 | — | 0260-volume.js |
| computeVolume | 19567 | 32 | — | 0260-volume.js |
| encOffer | 19602 | 9 | — | 0260-volume.js |
| computeSurface | 19613 | 71 | — | 0260-volume.js |
| encD | 19707 | 1 | — | 0260-volume.js |
| encGrid | 19709 | 5 | — | 0260-volume.js |
| encParts | 19715 | 22 | — | 0260-volume.js |
| encEdge | 19739 | 14 | — | 0260-volume.js |
| nearSimples | 19754 | 12 | — | 0260-volume.js |
| nearSimple | 19766 | 1 | — | 0260-volume.js |
| shiftSq | 19768 | 1 | — | 0260-volume.js |
| encValues | 19770 | 1 | — | 0260-volume.js |
| encRound | 19772 | 39 | — | 0260-volume.js |
| encRect | 19813 | 33 | — | 0260-volume.js |
| encSum | 19848 | 28 | — | 0260-volume.js |
| encNumeric | 19878 | 6 | — | 0260-volume.js |
| encText | 19885 | 12 | — | 0260-volume.js |
| encExpr | 19899 | 13 | — | 0260-volume.js |
| encIntegral | 19914 | 20 | — | 0260-volume.js |
| encRegion | 19937 | 34 | — | 0260-volume.js |
| computeEnclosed | 19972 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20062 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20063 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20076 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20088 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20109 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20111 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20211 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20284 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20301 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20301 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20303 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20311 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20326 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20334 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20340 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20375 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20385 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20397 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20481 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20487 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20496 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20575 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20577 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20586 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20611 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20642 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20708 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20728 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20741 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20752 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20753 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20759 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20817 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20818 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20818 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20819 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20820 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20821 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20822 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20859 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20873 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20874 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20880 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20904 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20913 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20948 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20955 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20958 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20965 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20983 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20990 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21018 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21024 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21025 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21215 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21228 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21278 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21286 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21302 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21336 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21354 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21355 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21362 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21368 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21380 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21385 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21400 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21419 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21440 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21490 | 10 | — | 0290-3d-plot-1.js |
| labText | 21501 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21504 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21505 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21516 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21531 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21536 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21555 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21570 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21599 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21601 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21603 | 1 | — | 0290-3d-plot-1.js |
| digits | 21605 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21615 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21619 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21626 | 29 | — | 0290-3d-plot-1.js |
| digText | 21656 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21665 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21667 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21669 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21673 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21685 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21765 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21774 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21790 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21797 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21970 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21997 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22026 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22047 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22059 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22072 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22085 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22143 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22146 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22175 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22253 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22284 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22325 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22370 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22377 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22383 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22392 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22397 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22403 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22404 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22405 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22409 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22410 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22411 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22419 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22471 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22495 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22552 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22582 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22615 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22639 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22646 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22705 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22712 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22923 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22942 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22985 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22988 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22989 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22991 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22995 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23001 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23116 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23165 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23185 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23320 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23333 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23390 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23511 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23676 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23719 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23920 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23941 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23943 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23954 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23973 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24004 | 1 | — | 0310-3d-plot-3.js |
| pp | 24006 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24009 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24016 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24026 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24033 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24071 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24111 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24119 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24126 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24156 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24158 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24165 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24182 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24196 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24271 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24386 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24456 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24485 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24538 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24563 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24622 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24634 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24886 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24890 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25677 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25690 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25711 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25742 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25962 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25963 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25965 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25974 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25975 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25977 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25980 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25981 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25987 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25998 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25999 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26012 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26045 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26059 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26079 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26102 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26126 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26146 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26163 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26168 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26174 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26188 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26189 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26206 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26232 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26246 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26270 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26283 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26310 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26854 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26860 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26864 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26865 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26866 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26872 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26891 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26949 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26953 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26959 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26967 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26980 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27185 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27242 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27245 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27248 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27249 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27250 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27276 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27283 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27295 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27304 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27324 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27347 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27353 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27357 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27376 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27414 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27458 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27492 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27494 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27495 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27501 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27503 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27515 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27528 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27540 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27551 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27570 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27583 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27605 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27612 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27624 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27629 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27674 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27702 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27717 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27765 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28013 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28038 | 14 | — | 0380-user-definitions.js |
| noteNames | 28053 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28072 | 8 | — | 0380-user-definitions.js |
| noArgument | 28081 | 1 | — | 0380-user-definitions.js |
| savedForm | 28083 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28088 | 30 | — | 0380-user-definitions.js |
| renameDef | 28122 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28133 | 5 | — | 0380-user-definitions.js |
| defsNow | 28171 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28177 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28193 | 1 | — | 0380-user-definitions.js |
| openDefs | 28194 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28349 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28357 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28376 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28404 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28414 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28415 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28424 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28435 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28445 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28489 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28510 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28522 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28535 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28548 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28549 | 28 | — | 0400-history-search-selection.js |
| selKey | 28582 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28583 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28607 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28632 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28640 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28669 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28676 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28690 | 15 | — | 0400-history-search-selection.js |
| selMore | 28705 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28778 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28783 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28795 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28796 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28812 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28821 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28851 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28865 | 7 | — | 0410-memory-keys.js |
| showMemory | 28872 | 11 | — | 0410-memory-keys.js |
| memOp | 28889 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28909 | 1 | — | 0410-memory-keys.js |
| memRecall | 28918 | 3 | — | 0410-memory-keys.js |
| memAdd | 28923 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28994 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 29004 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29018 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29035 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29040 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29057 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29067 | 5 | — | 0420-what-is-new.js |
| CARDS | 29074 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29083 | 5 | — | 0420-what-is-new.js |
| closeNews | 29090 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29091 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29135 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29158 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29159 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29162 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29173 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29175 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29203 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29209 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29217 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29222 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29231 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29281 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29283 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29299 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29309 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29319 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29327 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29329 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29350 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29372 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29390 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29399 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29416 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29419 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29425 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29434 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29444 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29455 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29480 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29484 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29491 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29512 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29513 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29527 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29533 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29539 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29554 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29658 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29665 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29693 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29699 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29708 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29715 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29722 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29728 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29733 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29738 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29739 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29740 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29749 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29754 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29765 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29772 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29796 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29799 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29816 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29847 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29857 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29862 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29865 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29868 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29872 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29883 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29902 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30124 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30141 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30143 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30151 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30155 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30162 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30171 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30178 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30185 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30208 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30209 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30213 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30225 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30239 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30301 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30334 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30421 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30434 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30471 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30473 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30475 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30478 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30485 | 1 | — | 0440-everyday-calculations.js |
| grown | 30488 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30490 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30569 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30571 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30610 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30617 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30619 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30620 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30622 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30622 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30624 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30626 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30629 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30633 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30633 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30635 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30636 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30641 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30654 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30658 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30659 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30663 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30722 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30732 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30742 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30840 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30914 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30963 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31040 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31084 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31094 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31154 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31161 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31163 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31183 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31184 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31185 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31187 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31190 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31191 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31237 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31252 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31256 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31262 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31268 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31315 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31331 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31333 | 5 | — | 0460-statistics-1.js |
| statNum | 31339 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31354 | 5 | — | 0460-statistics-1.js |
| statVal | 31363 | 4 | — | 0460-statistics-1.js |
| statPlain | 31375 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31386 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31398 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31410 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31423 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31430 | 4 | — | 0460-statistics-1.js |
| statMedian | 31440 | 1 | — | 0460-statistics-1.js |
| statSum | 31444 | 5 | — | 0460-statistics-1.js |
| statOne | 31450 | 17 | — | 0460-statistics-1.js |
| allSame | 31470 | 1 | — | 0460-statistics-1.js |
| statLine | 31473 | 17 | — | 0460-statistics-1.js |
| statR2 | 31492 | 10 | — | 0460-statistics-1.js |
| statModels | 31503 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31620 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31634 | 1 | — | 0460-statistics-1.js |
| notePut | 31635 | 1 | — | 0460-statistics-1.js |
| noteSum | 31636 | 1 | — | 0460-statistics-1.js |
| cellPut | 31639 | 1 | — | 0460-statistics-1.js |
| cellSum | 31640 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31641 | 21 | — | 0460-statistics-1.js |
| slipKey | 31690 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31692 | 155 | — | 0460-statistics-1.js |
| importDecode | 31864 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31882 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31903 | 7 | — | 0460-statistics-1.js |
| importParse | 31911 | 33 | — | 0460-statistics-1.js |
| importFailText | 31944 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31958 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31973 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32049 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32073 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32079 | 2 | — | 0460-statistics-1.js |
| noteWord | 32083 | 1 | — | 0460-statistics-1.js |
| noteUses | 32085 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32099 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32789 | 9 | — | 0470-statistics-2.js |
| DISTS | 32799 | 7 | — | 0470-statistics-2.js |
| distCheck | 32808 | 7 | — | 0470-statistics-2.js |
| distPdf | 32816 | 14 | — | 0470-statistics-2.js |
| distMoments | 32851 | 7 | — | 0470-statistics-2.js |
| distRange | 32858 | 8 | — | 0470-statistics-2.js |
| distExpr | 32872 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32887 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32907 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32950 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32978 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32994 | 8 | — | 0470-statistics-2.js |
| tickNum | 33002 | 1 | — | 0470-statistics-2.js |
| binStep | 33006 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33017 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33019 | 1 | — | 0470-statistics-2.js |
| statsNow | 33025 | 1 | — | 0470-statistics-2.js |
| statsWith | 33032 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33044 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33067 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33081 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33835 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33841 | 5 | — | 0470-statistics-2.js |
| unitKind | 33859 | 1 | — | 0470-statistics-2.js |
| convUnits | 33862 | 1 | — | 0470-statistics-2.js |
| unitShort | 33864 | 1 | — | 0470-statistics-2.js |
| unitName | 33866 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33868 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33869 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33871 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33873 | 4 | — | 0470-statistics-2.js |
| plainText | 33883 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33885 | 6 | — | 0470-statistics-2.js |
| currencySign | 33892 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33899 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33905 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33907 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33910 | 1 | — | 0470-statistics-2.js |
| unitParts | 33912 | 13 | — | 0470-statistics-2.js |
| unitWords | 33926 | 1 | — | 0470-statistics-2.js |
| unitFind | 33928 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33950 | 33 | — | 0470-statistics-2.js |
| openConverter | 33985 | 5 | — | 0470-statistics-2.js |
| convertPane | 33997 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34004 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34466 | 6 | — | 0480-tools-1.js |
| toolTexts | 34477 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34490 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34499 | 4 | — | 0480-tools-1.js |
| toolMoment | 34508 | 1 | — | 0480-tools-1.js |
| toolCopy | 34509 | 1 | — | 0480-tools-1.js |
| toolKeep | 34510 | 1 | — | 0480-tools-1.js |
| toolMemo | 34512 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34513 | 1 | — | 0480-tools-1.js |
| itApi | 34514 | 8 | — | 0480-tools-1.js |
| loadCAD | 34523 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34529 | 4 | — | 0480-tools-1.js |
| cadApi | 34533 | 12 | — | 0480-tools-1.js |
| openCAD | 34545 | 4 | — | 0480-tools-1.js |
| pickCad | 34551 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34576 | 8 | — | 0480-tools-1.js |
| cadArrived | 34584 | 26 | — | 0480-tools-1.js |
| loadAR | 34611 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34614 | 4 | — | 0480-tools-1.js |
| arApi | 34620 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34627 | 3 | — | 0480-tools-1.js |
| loadTech | 34633 | 4 | — | 0480-tools-1.js |
| jsonOf | 34637 | 1 | — | 0480-tools-1.js |
| techApi | 34638 | 23 | — | 0480-tools-1.js |
| openTech | 34661 | 3 | — | 0480-tools-1.js |
| openToolLine | 34665 | 1 | — | 0480-tools-1.js |
| itKindOf | 34670 | 17 | — | 0480-tools-1.js |
| itWork | 34687 | 4 | — | 0480-tools-1.js |
| itPreview | 34692 | 8 | — | 0480-tools-1.js |
| itCommit | 34701 | 13 | — | 0480-tools-1.js |
| updateItBand | 34717 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34733 | 3 | — | 0480-tools-1.js |
| useTool | 34736 | 11 | — | 0480-tools-1.js |
| toolRow | 34747 | 5 | — | 0480-tools-1.js |
| openTools | 34753 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34821 | 2 | — | 0480-tools-1.js |
| PV | 34824 | 23 | — | 0480-tools-1.js |
| PHYS | 34849 | 146 | — | 0480-tools-1.js |
| typedSig | 34997 | 8 | — | 0480-tools-1.js |
| sigRound | 35009 | 17 | — | 0480-tools-1.js |
| unitShow | 35027 | 1 | — | 0480-tools-1.js |
| supNum | 35028 | 1 | — | 0480-tools-1.js |
| unitDim | 35031 | 8 | — | 0480-tools-1.js |
| closedExpr | 35042 | 1 | — | 0480-tools-1.js |
| physValue | 35043 | 16 | — | 0480-tools-1.js |
| physParse | 35060 | 6 | — | 0480-tools-1.js |
| physAsk | 35079 | 1 | — | 0480-tools-1.js |
| physGate | 35081 | 21 | — | 0480-tools-1.js |
| physSolve | 35102 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35154 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35351 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35352 | 1 | — | 0480-tools-1.js |
| prRng | 35355 | 5 | — | 0480-tools-1.js |
| prGcd | 35360 | 1 | — | 0480-tools-1.js |
| prQ | 35361 | 1 | — | 0480-tools-1.js |
| prQtext | 35362 | 1 | — | 0480-tools-1.js |
| prPoly | 35365 | 9 | — | 0480-tools-1.js |
| prMake | 35375 | 75 | — | 0480-tools-1.js |
| prSteps | 35451 | 1 | — | 0480-tools-1.js |
| prAsk | 35452 | 6 | — | 0480-tools-1.js |
| prAnswer | 35459 | 8 | — | 0480-tools-1.js |
| prParts | 35468 | 7 | — | 0480-tools-1.js |
| prJudge | 35476 | 23 | — | 0480-tools-1.js |
| prHint | 35500 | 11 | — | 0480-tools-1.js |
| prRedo | 35511 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35512 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35513 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35517 | 2 | — | 0480-tools-1.js |
| prIsIT | 35519 | 1 | — | 0480-tools-1.js |
| prSub | 35520 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35521 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35522 | 76 | — | 0480-tools-1.js |
| prAskIT | 35598 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35624 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35636 | 18 | — | 0480-tools-1.js |
| prHintIT | 35655 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35683 | 32 | — | 0480-tools-1.js |
| itGoName | 35831 | 6 | — | 0490-tools-2.js |
| itGo | 35837 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35842 | 23 | — | 0490-tools-2.js |
| openITIndex | 35865 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35879 | 13 | — | 0490-tools-2.js |
| prPrint | 35892 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35902 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36012 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36096 | 1 | — | 0490-tools-2.js |
| cardOf | 36105 | 1 | — | 0490-tools-2.js |
| levelName | 36106 | 1 | — | 0490-tools-2.js |
| openLearn | 36107 | 31 | — | 0490-tools-2.js |
| cardGraph | 36139 | 37 | — | 0490-tools-2.js |
| cardExample | 36180 | 18 | — | 0490-tools-2.js |
| cardSection | 36198 | 1 | — | 0490-tools-2.js |
| symLearned | 36215 | 1 | — | 0490-tools-2.js |
| symDictInto | 36216 | 25 | — | 0490-tools-2.js |
| symExample | 36245 | 7 | — | 0490-tools-2.js |
| symSlider | 36253 | 28 | — | 0490-tools-2.js |
| openSymCard | 36282 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36309 | 33 | — | 0490-tools-2.js |
| openCard | 36343 | 34 | — | 0490-tools-2.js |
| autoArgs | 36378 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36379 | 27 | — | 0490-tools-2.js |
| keyWhere | 36410 | 8 | — | 0490-tools-2.js |
| howShown | 36418 | 1 | — | 0490-tools-2.js |
| howGo | 36419 | 1 | — | 0490-tools-2.js |
| howRow | 36420 | 9 | — | 0490-tools-2.js |
| cardForLine | 36430 | 24 | — | 0490-tools-2.js |
| cardKeys | 36455 | 1 | — | 0490-tools-2.js |
| cardHow | 36460 | 7 | — | 0490-tools-2.js |
| lsE | 36468 | 1 | — | 0490-tools-2.js |
| lsS | 36469 | 1 | — | 0490-tools-2.js |
| ownText | 36471 | 1 | — | 0490-tools-2.js |
| lessonFill | 36482 | 10 | — | 0490-tools-2.js |
| prHow | 36494 | 1 | — | 0490-tools-2.js |
| unitSheet | 36497 | 10 | — | 0490-tools-2.js |
| newestLine | 36510 | 1 | — | 0490-tools-2.js |
| openToolId | 36511 | 1 | — | 0490-tools-2.js |
| open3dTry | 36519 | 7 | — | 0490-tools-2.js |
| needLine | 36526 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36527 | 36 | — | 0490-tools-2.js |
| openAppCard | 36563 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36582 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36587 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36595 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36607 | 8 | — | 0500-lists.js |
| openLists | 36615 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36639 | 2 | — | 0510-result-actions.js |
| copyActs | 36641 | 1 | — | 0510-result-actions.js |
| valueSheet | 36642 | 6 | — | 0510-result-actions.js |
| resultSheet | 36656 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36669 | 7 | — | 0510-result-actions.js |
| keepResult | 36684 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36694 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36870 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37078 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37120 | 1 | — | 0520-settings.js |
| updateChips | 37121 | 12 | — | 0520-settings.js |
| fitBar | 37141 | 6 | — | 0520-settings.js |
| fitEntry | 37166 | 28 | — | 0520-settings.js |
| fieldInSight | 37196 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37206 | 10 | — | 0520-settings.js |
| precisionOther | 37217 | 6 | — | 0520-settings.js |
| cycle | 37223 | 7 | — | 0520-settings.js |
| quickNow | 37234 | 1 | — | 0520-settings.js |
| quickSheet | 37235 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37257 | 6 | — | 0520-settings.js |
| saveSettings | 37268 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37286 | 5 | — | 0530-about.js |
| shareApp | 37292 | 6 | — | 0530-about.js |
| sendFeedback | 37300 | 9 | — | 0530-about.js |
| openAbout | 37309 | 53 | — | 0530-about.js |
| loadLicenses | 37363 | 10 | — | 0530-about.js |
| openLicenses | 37373 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37402 | 1 | — | 0540-pro.js |
| proPrompt | 37408 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37445 | 5 | — | 0540-pro.js |
| openTerms | 37453 | 1 | — | 0540-pro.js |
| cautionLine | 37459 | 4 | — | 0540-pro.js |
| joinSentences | 37464 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37469 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37481 | 1 | — | 0540-pro.js |
| PRO_LINE | 37483 | 24 | — | 0540-pro.js |
| PRO_INFO | 37508 | 32 | — | 0540-pro.js |
| proFeatures | 37544 | 7 | — | 0540-pro.js |
| proIco | 37574 | 6 | — | 0540-pro.js |
| freeFeatures | 37581 | 6 | — | 0540-pro.js |
| openPro | 37587 | 7 | — | 0540-pro.js |
| proStrip | 37598 | 18 | — | 0540-pro.js |
| fillPro | 37616 | 78 | — | 0540-pro.js |
| buyPro | 37694 | 4 | — | 0540-pro.js |
| restorePro | 37698 | 5 | — | 0540-pro.js |
| proChanged | 37704 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37720 | 30 | — | 0550-export.js |
| plainNumber | 37755 | 4 | — | 0550-export.js |
| clearHistImport | 37767 | 4 | histImport | 0550-export.js |
| importHistory | 37771 | 6 | histImport | 0550-export.js |
| csvContext | 37792 | 6 | — | 0550-export.js |
| readContext | 37798 | 13 | — | 0550-export.js |
| mapSnapshot | 37811 | 1 | — | 0550-export.js |
| fitFormOk | 37816 | 1 | — | 0550-export.js |
| histArith | 37817 | 1 | — | 0550-export.js |
| histValueOk | 37818 | 1 | — | 0550-export.js |
| saysExact | 37821 | 1 | — | 0550-export.js |
| keptValueOk | 37822 | 1 | — | 0550-export.js |
| histDec | 37830 | 1 | — | 0550-export.js |
| histKindCell | 37838 | 1 | — | 0550-export.js |
| histValueCell | 37846 | 1 | — | 0550-export.js |
| histSolFits | 37849 | 9 | — | 0550-export.js |
| histValueFits | 37861 | 21 | — | 0550-export.js |
| histToolFromFile | 37886 | 15 | — | 0550-export.js |
| exprForm | 37905 | 1 | — | 0550-export.js |
| histKeyExpr | 37906 | 1 | — | 0550-export.js |
| histFromComma | 37908 | 7 | — | 0550-export.js |
| histFromFile | 37919 | 6 | — | 0550-export.js |
| histExprFromFile | 37928 | 4 | — | 0550-export.js |
| histMinute | 37934 | 1 | — | 0550-export.js |
| histFileSame | 37947 | 23 | — | 0550-export.js |
| histAnswerKey | 37973 | 6 | — | 0550-export.js |
| histSameLine | 37982 | 2 | — | 0550-export.js |
| renumberRead | 37988 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38003 | 6 | — | 0550-export.js |
| parseHistoryFile | 38010 | 98 | — | 0550-export.js |
| histCsvKey | 38133 | 1 | — | 0550-export.js |
| readHistoryFile | 38142 | 85 | histPinned | 0550-export.js |
| historyFileText | 38231 | 1 | — | 0550-export.js |
| exportHistory | 38234 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38258 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38263 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38271 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38281 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38287 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38296 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38314 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38344 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38367 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38379 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38390 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38428 | 7 | — | 0570-back-pause.js |
| resetKeys | 38439 | 5 | — | 0570-back-pause.js |
| resetSheet | 38444 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38469 | 12 | — | 0570-back-pause.js |
| undoReady | 38483 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38487 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38489 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38492 | 7 | — | 0570-back-pause.js |
| resetAll | 38499 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38529 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38538 | 23 | — | 0570-back-pause.js |
| defsOf | 38561 | 1 | — | 0570-back-pause.js |
| namesGone | 38563 | 10 | — | 0570-back-pause.js |
| putBackLater | 38576 | 7 | — | 0570-back-pause.js |
| lostSheet | 38585 | 10 | — | 0570-back-pause.js |
| resetUndo | 38595 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38656 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38665 | 4 | — | 0570-back-pause.js |
| plainObj | 38669 | 1 | — | 0570-back-pause.js |
| keptInner | 38671 | 1 | — | 0570-back-pause.js |
| nameOk | 38673 | 1 | — | 0570-back-pause.js |
| textOk | 38674 | 1 | — | 0570-back-pause.js |
| defVarOk | 38675 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38676 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38679 | 2 | — | 0570-back-pause.js |
| backupValue | 38682 | 57 | — | 0570-back-pause.js |
| backupCheck | 38742 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38791 | 4 | — | 0570-back-pause.js |
| utf8Size | 38816 | 10 | — | 0570-back-pause.js |
| megabytes | 38826 | 1 | — | 0570-back-pause.js |
| groupedInt | 38827 | 1 | — | 0570-back-pause.js |
| backupOver | 38829 | 35 | — | 0570-back-pause.js |
| backupData | 38865 | 24 | — | 0570-back-pause.js |
| backupExport | 38889 | 31 | — | 0570-back-pause.js |
| backupSaved | 38921 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38935 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38953 | 13 | — | 0570-back-pause.js |
| backupArrived | 38967 | 7 | — | 0570-back-pause.js |
| backupSheet | 38975 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39005 | 1 | — | 0570-back-pause.js |
| defineEach | 39007 | 13 | — | 0570-back-pause.js |
| backupApply | 39020 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39071 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39072 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39105 | 3 | — | 0580-boot.js |
| activeSkin | 39108 | 1 | — | 0580-boot.js |
| skinFace | 39110 | 6 | — | 0580-boot.js |
| openSettingAt | 39117 | 8 | — | 0580-boot.js |
| openThemes | 39126 | 5 | — | 0580-boot.js |
| closeSkinTip | 39136 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39137 | 21 | skinTip | 0580-boot.js |
| tellBars | 39161 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39171 | 7 | — | 0580-boot.js |
| addKeyHint | 39179 | 4 | — | 0580-boot.js |
| syncKeyHints | 39183 | 6 | — | 0580-boot.js |
| fitKeyHints | 39191 | 13 | — | 0580-boot.js |
| applyTheme | 39205 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39236 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39261 | 19 | — | 0580-boot.js |
| chooseLanguage | 39283 | 5 | — | 0580-boot.js |
| langAutoLabel | 39289 | 5 | — | 0580-boot.js |
| langAutoNote | 39294 | 1 | — | 0580-boot.js |
| setLanguage | 39295 | 25 | — | 0580-boot.js |
| laterScript | 39348 | 21 | — | 0580-boot.js |
| holdTaps | 39371 | 18 | — | 0580-boot.js |
| readKatex | 39390 | 19 | — | 0580-boot.js |
| afterStart | 39410 | 1 | — | 0580-boot.js |
| boot | 39411 | 33 | — | 0580-boot.js |
| startEngine | 39446 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39448 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39493 | 7 | — | 0580-boot.js |
