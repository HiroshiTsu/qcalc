# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,527、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24891 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33082 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32100 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26311 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5858 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34005 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24635 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27766 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29903 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14961 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36871 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18343 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26981 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23720 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9841 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21026 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35155 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22713 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21798 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18566 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12365 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23512 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31693 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28195 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19130 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34850 | 146 | tools | 0480-tools-1.js |
| revShells | 17822 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18086 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5154 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15665 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12535 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1923 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2918 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1744 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11583 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1930 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28376 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8953 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2885 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28489 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31972 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1927 | 60 | 2 | keepLine, releaseKept |
| histSel | 1904 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1932 | 8 | 2 | liveCell, liveCellOff |
| page | 2214 | 8 | 2 | setPage, settingsChanged |
| sugData | 13703 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1906 | 5 | 2 | memAdd, memOp |
| backupTip | 39071 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1904 | 4 | 2 | closeNews, showNews |
| fromBand | 1933 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5780 | 4 | 2 | commit, commitWork |
| stopping | 5780 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39136 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1904 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1932 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2003 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 981 | 1 | 2 | openSettings, saveSettings |
| livePending | 1931 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3687 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5780 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13024 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13703 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37765 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38379 | 1 | 2 | fileSaved, saveText |
| S | 944 | 81 | 1 | openSettings |
| NF | 1013 | 46 | 1 | applyNumFmt |
| commaMode | 1013 | 30 | 1 | applyNumFmt |
| engineReady | 3687 | 13 | 1 | tryEngine |
| ansNos | 1762 | 10 | 1 | setAnsNos |
| PRO | 1302 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| keysFolded | 2467 | 6 | 1 | foldKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| histTouching | 1946 | 4 | 1 | histTouchEnd |
| digitsSeen | 29319 | 4 | 1 | digitsMark |
| histReveal | 1936 | 3 | 1 | revealHistLine |
| pinch | 2063 | 3 | 1 | bindPinch |
| engineName | 37277 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1931 | 2 | 1 | showPreview |
| progEl | 2595 | 2 | 1 | progBand |
| rpnEl | 2795 | 2 | 1 | rpnPaint |
| previewTimer | 3687 | 2 | 1 | exprChanged |
| busyTimer | 5780 | 2 | 1 | commitWork |
| flashTimer | 6151 | 2 | 1 | flashRecorded |
| iRad | 16076 | 2 | 1 | computeCurveSolid |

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
| stopped | 3656 | 1 | — | 0090-elements-2.js |
| partOnly | 3658 | 14 | — | 0090-elements-2.js |
| leftOver | 3673 | 4 | — | 0090-elements-2.js |
| normalizeField | 3677 | 7 | — | 0090-elements-2.js |
| noteField | 3694 | 9 | — | 0090-elements-2.js |
| stepField | 3703 | 13 | — | 0090-elements-2.js |
| syncTyping | 3718 | 1 | — | 0090-elements-2.js |
| exprChanged | 3719 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3740 | 1 | — | 0090-elements-2.js |
| asRead | 3741 | 1 | — | 0090-elements-2.js |
| treeProblem | 3749 | 26 | — | 0090-elements-2.js |
| isOpen | 3776 | 1 | — | 0090-elements-2.js |
| updateMathView | 3780 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3813 | 9 | — | 0090-elements-2.js |
| mathMarks | 3825 | 9 | — | 0090-elements-2.js |
| naturalSource | 3840 | 8 | — | 0090-elements-2.js |
| revealAt | 3848 | 10 | — | 0090-elements-2.js |
| revealIn | 3859 | 5 | — | 0090-elements-2.js |
| inputNotes | 3910 | 72 | — | 0090-elements-2.js |
| withNotes | 3984 | 10 | — | 0090-elements-2.js |
| previewFor | 3996 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4021 | 9 | — | 0090-elements-2.js |
| previewRefs | 4033 | 9 | — | 0090-elements-2.js |
| stopPreview | 4044 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4045 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4084 | 17 | — | 0090-elements-2.js |
| resultOf | 4103 | 1 | — | 0090-elements-2.js |
| shownText | 4104 | 6 | — | 0090-elements-2.js |
| displayResult | 4110 | 7 | — | 0090-elements-2.js |
| typedAgain | 4121 | 5 | — | 0090-elements-2.js |
| copyResultText | 4126 | 5 | — | 0090-elements-2.js |
| latexOf | 4134 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4168 | 20 | — | 0090-elements-2.js |
| ungroupText | 4190 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4196 | 4 | — | 0090-elements-2.js |
| resultText | 4200 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4211 | 40 | — | 0090-elements-2.js |
| supText | 4264 | 1 | — | 0090-elements-2.js |
| topApprox | 4266 | 13 | — | 0090-elements-2.js |
| answerWords | 4282 | 6 | — | 0090-elements-2.js |
| resultLines | 4289 | 7 | — | 0090-elements-2.js |
| hasUnits | 4297 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4305 | 7 | — | 0090-elements-2.js |
| numberNodes | 4315 | 41 | — | 0090-elements-2.js |
| plainInto | 4357 | 14 | — | 0090-elements-2.js |
| groupText | 4377 | 14 | — | 0090-elements-2.js |
| mathWords | 4395 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4459 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4490 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4527 | 7 | — | 0090-elements-2.js |
| showResult | 4534 | 20 | — | 0090-elements-2.js |
| showReply | 4554 | 1 | — | 0090-elements-2.js |
| fitLines | 4557 | 34 | — | 0090-elements-2.js |
| isMathWord | 4594 | 1 | — | 0090-elements-2.js |
| mathResult | 4597 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4811 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4812 | 6 | — | 0090-elements-2.js |
| argName | 4898 | 8 | — | 0090-elements-2.js |
| argNames | 4906 | 1 | — | 0090-elements-2.js |
| kindText | 4907 | 7 | — | 0090-elements-2.js |
| localMessage | 4916 | 16 | — | 0090-elements-2.js |
| sayable | 4940 | 1 | — | 0090-elements-2.js |
| POLE | 4941 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4942 | 1 | — | 0090-elements-2.js |
| typedCall | 4944 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4948 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4959 | 1 | — | 0100-giac-1.js |
| casKind | 4963 | 4 | — | 0100-giac-1.js |
| lateReply | 4967 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4969 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4982 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4983 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4993 | 7 | — | 0100-giac-1.js |
| casHint | 5001 | 13 | — | 0100-giac-1.js |
| casLoad | 5017 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5021 | 9 | — | 0100-giac-1.js |
| casFailText | 5032 | 1 | — | 0100-giac-1.js |
| casPlain | 5039 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5040 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5045 | 6 | — | 0100-giac-1.js |
| casChecks | 5054 | 1 | — | 0100-giac-1.js |
| casSame | 5055 | 1 | — | 0100-giac-1.js |
| casClose | 5055 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5056 | 1 | — | 0100-giac-1.js |
| casCheck | 5056 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5063 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5093 | 21 | — | 0100-giac-1.js |
| casAngled | 5119 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5125 | 16 | — | 0100-giac-1.js |
| casSigned | 5144 | 9 | — | 0100-giac-1.js |
| casTry | 5154 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5302 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5325 | 65 | — | 0100-giac-1.js |
| whyNone | 5391 | 6 | — | 0100-giac-1.js |
| topArgs | 5398 | 10 | — | 0100-giac-1.js |
| orderNote | 5410 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5413 | 1 | — | 0100-giac-1.js |
| engineForm | 5414 | 1 | — | 0100-giac-1.js |
| exactAgain | 5425 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5436 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5474 | 15 | — | 0100-giac-1.js |
| quantityName | 5489 | 1 | — | 0100-giac-1.js |
| dimText | 5491 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5503 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5513 | 11 | — | 0100-giac-1.js |
| targetOf | 5525 | 19 | — | 0100-giac-1.js |
| dimSum | 5545 | 1 | — | 0100-giac-1.js |
| powersOf | 5546 | 1 | — | 0100-giac-1.js |
| sourceOf | 5548 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5567 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5568 | 1 | — | 0100-giac-1.js |
| otherKind | 5569 | 1 | — | 0100-giac-1.js |
| nearKind | 5572 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5630 | 25 | — | 0100-giac-1.js |
| showPreview | 5663 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5675 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5676 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5677 | 39 | — | 0100-giac-1.js |
| inchHint | 5719 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5733 | 1 | — | 0100-giac-1.js |
| symbolNote | 5736 | 21 | — | 0100-giac-1.js |
| inNote | 5758 | 4 | — | 0100-giac-1.js |
| inchNote | 5762 | 10 | — | 0100-giac-1.js |
| cutMessage | 5773 | 6 | — | 0100-giac-1.js |
| STARTING | 5780 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5795 | 1 | — | 0100-giac-1.js |
| fieldStep | 5796 | 1 | — | 0100-giac-1.js |
| later | 5797 | 1 | — | 0100-giac-1.js |
| waits | 5798 | 1 | — | 0100-giac-1.js |
| commit | 5819 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5838 | 5 | — | 0100-giac-1.js |
| unanswered | 5845 | 7 | — | 0100-giac-1.js |
| exactCame | 5855 | 3 | — | 0100-giac-1.js |
| commitWork | 5858 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6143 | 1 | — | 0100-giac-1.js |
| keptStale | 6144 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6148 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6152 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6163 | 11 | — | 0100-giac-1.js |
| keepLine | 6174 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6215 | 20 | — | 0100-giac-1.js |
| releaseKept | 6237 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6269 | 1 | — | 0100-giac-1.js |
| keptCut | 6276 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6327 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6352 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6385 | 16 | — | 0100-giac-1.js |
| definitionKept | 6403 | 23 | — | 0100-giac-1.js |
| definitionMade | 6426 | 11 | — | 0100-giac-1.js |
| setInput | 6437 | 12 | — | 0100-giac-1.js |
| hasAns | 6455 | 1 | — | 0110-giac-2.js |
| ansResolved | 6456 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6477 | 7 | — | 0110-giac-2.js |
| announce | 6509 | 7 | — | 0110-giac-2.js |
| formBoxes | 6542 | 1 | — | 0110-giac-2.js |
| cfRow | 6544 | 1 | — | 0110-giac-2.js |
| cfCol | 6545 | 1 | — | 0110-giac-2.js |
| cfOp | 6546 | 1 | — | 0110-giac-2.js |
| cfBig | 6547 | 1 | — | 0110-giac-2.js |
| cfT | 6548 | 1 | — | 0110-giac-2.js |
| cfLbl | 6549 | 1 | — | 0110-giac-2.js |
| textWidth | 6649 | 1 | — | 0110-giac-2.js |
| cfTeX | 6651 | 1 | — | 0110-giac-2.js |
| renderTeX | 6652 | 4 | — | 0110-giac-2.js |
| scanBox | 6660 | 11 | — | 0110-giac-2.js |
| boxText | 6672 | 5 | — | 0110-giac-2.js |
| asUnknown | 6680 | 5 | — | 0110-giac-2.js |
| formUnknown | 6688 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6690 | 9 | — | 0110-giac-2.js |
| formVar | 6700 | 5 | — | 0110-giac-2.js |
| formValue | 6705 | 10 | — | 0110-giac-2.js |
| eqNames | 6716 | 4 | — | 0110-giac-2.js |
| countEq | 6720 | 1 | — | 0110-giac-2.js |
| formProblems | 6722 | 36 | — | 0110-giac-2.js |
| formMissing | 6759 | 9 | — | 0110-giac-2.js |
| openForm | 6769 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6892 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6954 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6978 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7028 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7032 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7067 | 7 | — | 0110-giac-2.js |
| showCellPos | 7074 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7079 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7108 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7118 | 1 | — | 0110-giac-2.js |
| buildEquations | 7119 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7153 | 2 | — | 0110-giac-2.js |
| removeEquation | 7155 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7166 | 6 | — | 0110-giac-2.js |
| eqSide | 7173 | 5 | — | 0110-giac-2.js |
| solveExpr | 7178 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7192 | 4 | — | 0110-giac-2.js |
| closeForm | 7196 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7208 | 4 | — | 0110-giac-2.js |
| focusBox | 7215 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7224 | 11 | — | 0110-giac-2.js |
| formEnter | 7238 | 17 | — | 0110-giac-2.js |
| formChanged | 7255 | 68 | — | 0110-giac-2.js |
| revealResult | 7327 | 14 | — | 0110-giac-2.js |
| formInsert | 7342 | 17 | — | 0110-giac-2.js |
| formCalculate | 7359 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7392 | 8 | — | 0110-giac-2.js |
| formRestore | 7400 | 8 | — | 0110-giac-2.js |
| formRemember | 7409 | 19 | — | 0110-giac-2.js |
| keepDraft | 7431 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7436 | 5 | — | 0110-giac-2.js |
| formStep | 7442 | 14 | — | 0110-giac-2.js |
| formClear | 7456 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7467 | 23 | — | 0110-giac-2.js |
| matrixCells | 7491 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7501 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7514 | 8 | — | 0110-giac-2.js |
| tableIn | 7531 | 18 | — | 0110-giac-2.js |
| splitRow | 7549 | 1 | — | 0110-giac-2.js |
| pasteValue | 7565 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7573 | 10 | — | 0110-giac-2.js |
| pastedValues | 7584 | 7 | — | 0110-giac-2.js |
| pastedCells | 7592 | 8 | — | 0110-giac-2.js |
| pasteText | 7602 | 6 | — | 0110-giac-2.js |
| clipApi | 7611 | 1 | — | 0110-giac-2.js |
| clipShow | 7614 | 4 | — | 0110-giac-2.js |
| clipLook | 7618 | 8 | — | 0110-giac-2.js |
| clipPaste | 7626 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7639 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7708 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7717 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7746 | 27 | — | 0110-giac-2.js |
| parseBlock | 7774 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7788 | 21 | — | 0110-giac-2.js |
| formPaste | 7809 | 28 | — | 0110-giac-2.js |
| splitTop | 7839 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7850 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7893 | 9 | — | 0110-giac-2.js |
| hasX | 7908 | 1 | — | 0110-giac-2.js |
| r6 | 7909 | 1 | — | 0110-giac-2.js |
| eqVars | 7910 | 4 | — | 0110-giac-2.js |
| formGraphable | 7914 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7934 | 12 | — | 0110-giac-2.js |
| around | 7946 | 1 | — | 0110-giac-2.js |
| pairText | 7948 | 1 | — | 0110-giac-2.js |
| formGraph | 7949 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8033 | 11 | — | 0120-giac-3.js |
| plotSystem | 8045 | 15 | — | 0120-giac-3.js |
| matrixRows | 8071 | 15 | — | 0120-giac-3.js |
| graphRoute | 8086 | 39 | — | 0120-giac-3.js |
| graphOf | 8125 | 23 | — | 0120-giac-3.js |
| graphLabel | 8149 | 2 | — | 0120-giac-3.js |
| plottable | 8156 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8165 | 1 | — | 0120-giac-3.js |
| beforeClose | 8167 | 4 | — | 0120-giac-3.js |
| selectBox | 8173 | 17 | — | 0120-giac-3.js |
| firstPart | 8192 | 1 | — | 0120-giac-3.js |
| referenceParts | 8206 | 1 | — | 0120-giac-3.js |
| referenceText | 8207 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8208 | 1 | — | 0120-giac-3.js |
| lineRefs | 8210 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8211 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8238 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8260 | 1 | — | 0120-giac-3.js |
| asValue | 8263 | 1 | — | 0120-giac-3.js |
| refsPut | 8265 | 23 | — | 0120-giac-3.js |
| putAns | 8294 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8305 | 1 | — | 0120-giac-3.js |
| isOwnName | 8316 | 1 | — | 0120-giac-3.js |
| ansApart | 8317 | 1 | — | 0120-giac-3.js |
| ansFixed | 8318 | 12 | — | 0120-giac-3.js |
| ansNot | 8330 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8344 | 1 | — | 0120-giac-3.js |
| hasConstant | 8377 | 4 | — | 0120-giac-3.js |
| rowValue | 8382 | 9 | — | 0120-giac-3.js |
| wrapValue | 8396 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8399 | 7 | — | 0120-giac-3.js |
| roundHowText | 8407 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8413 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8419 | 1 | — | 0120-giac-3.js |
| sureZeros | 8424 | 6 | — | 0120-giac-3.js |
| endsOf | 8431 | 4 | — | 0120-giac-3.js |
| farFrom | 8436 | 8 | — | 0120-giac-3.js |
| halfUlp | 8445 | 1 | — | 0120-giac-3.js |
| keptValue | 8453 | 11 | — | 0120-giac-3.js |
| applyUnc | 8466 | 1 | — | 0120-giac-3.js |
| settlePM | 8471 | 1 | — | 0120-giac-3.js |
| settleUnc | 8476 | 24 | — | 0120-giac-3.js |
| pmRight | 8517 | 1 | — | 0120-giac-3.js |
| lossKind | 8518 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8533 | 1 | — | 0120-giac-3.js |
| lossFound | 8537 | 18 | — | 0120-giac-3.js |
| settleLoss | 8557 | 35 | — | 0120-giac-3.js |
| lossPreview | 8594 | 6 | — | 0120-giac-3.js |
| decParts | 8602 | 1 | — | 0120-giac-3.js |
| sigDigits | 8604 | 1 | — | 0120-giac-3.js |
| roundSig | 8606 | 1 | — | 0120-giac-3.js |
| decAgree | 8608 | 1 | — | 0120-giac-3.js |
| curPrecision | 8610 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8614 | 1 | — | 0120-giac-3.js |
| ansBack | 8630 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8648 | 1 | — | 0120-giac-3.js |
| bigGet | 8654 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8657 | 1 | — | 0120-giac-3.js |
| bigTried | 8658 | 1 | — | 0120-giac-3.js |
| hpGet | 8659 | 1 | — | 0120-giac-3.js |
| selUnc | 8663 | 5 | — | 0120-giac-3.js |
| lineUsable | 8669 | 1 | — | 0120-giac-3.js |
| refApprox | 8671 | 7 | — | 0120-giac-3.js |
| refineRefs | 8682 | 36 | — | 0120-giac-3.js |
| askExact | 8728 | 8 | — | 0120-giac-3.js |
| askValue | 8736 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8752 | 23 | — | 0120-giac-3.js |
| knowSure | 8777 | 26 | — | 0120-giac-3.js |
| sureRefs | 8804 | 6 | — | 0120-giac-3.js |
| lineAgain | 8815 | 1 | — | 0120-giac-3.js |
| ungrouped | 8816 | 1 | — | 0120-giac-3.js |
| bigExact | 8817 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8858 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8870 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8876 | 4 | — | 0120-giac-3.js |
| insertResult | 8881 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8920 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8929 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8931 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8937 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8938 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8946 | 1 | — | 0120-giac-3.js |
| renderHistory | 8954 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8993 | 6 | — | 0120-giac-3.js |
| drawOlder | 8999 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9017 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9021 | 12 | — | 0120-giac-3.js |
| historyItem | 9034 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9097 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9123 | 16 | — | 0120-giac-3.js |
| oneItems | 9146 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9147 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9148 | 11 | — | 0120-giac-3.js |
| oneLines | 9159 | 14 | — | 0120-giac-3.js |
| edgeFade | 9175 | 6 | — | 0120-giac-3.js |
| fadeSel | 9185 | 1 | — | 0120-giac-3.js |
| fadesIn | 9186 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9199 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9212 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9243 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9295 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9296 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9304 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9339 | 1 | — | 0120-giac-3.js |
| historyMenu | 9340 | 93 | — | 0120-giac-3.js |
| functionOfX | 9435 | 8 | — | 0120-giac-3.js |
| outerParens | 9444 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9459 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9518 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9528 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9538 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9551 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9556 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9569 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9571 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9584 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9587 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9608 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9614 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9615 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9622 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9652 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9653 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9657 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9675 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9793 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9841 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10032 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10094 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10129 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10150 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11264 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11278 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11281 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11287 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11288 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11305 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11309 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11310 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11322 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11332 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11394 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11434 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11567 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11609 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11616 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11617 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11629 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11630 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11631 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11632 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11638 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11664 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11678 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11685 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11701 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11770 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11812 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11821 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11830 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11839 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11849 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11865 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11873 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11879 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11895 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11900 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11912 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11913 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11915 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11918 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11924 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11937 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11938 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11940 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11947 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11968 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11979 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11990 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12011 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12021 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12031 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12038 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12046 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12047 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12096 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12100 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12110 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12159 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12177 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12178 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12179 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12180 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12183 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12188 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12195 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12198 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12211 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12213 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12224 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12232 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12260 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12262 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12276 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12292 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12326 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12340 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12347 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12348 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12360 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12365 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12527 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12537 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12555 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12564 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12585 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12591 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12612 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12618 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12628 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12643 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12675 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12680 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12719 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12749 | 4 | — | 0150-a-line-of-the.js |
| layers | 12753 | 17 | — | 0150-a-line-of-the.js |
| panel | 12772 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12817 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12892 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12900 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12917 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12968 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12998 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13025 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13030 | 14 | — | 0160-examples.js |
| runStarter | 13044 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13054 | 1 | — | 0160-examples.js |
| useExample | 13196 | 4 | — | 0160-examples.js |
| openExamples | 13200 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13236 | 8 | — | 0170-catalogs.js |
| readCatalog | 13251 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13317 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13325 | 7 | — | 0170-catalogs.js |
| catName | 13373 | 1 | — | 0170-catalogs.js |
| openCatalog | 13543 | 67 | — | 0170-catalogs.js |
| localName | 13615 | 8 | — | 0170-catalogs.js |
| catalogRow | 13623 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13663 | 6 | — | 0170-catalogs.js |
| argSep | 13671 | 1 | — | 0170-catalogs.js |
| syntaxText | 13672 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13683 | 4 | — | 0170-catalogs.js |
| useItem | 13687 | 5 | — | 0170-catalogs.js |
| unitText | 13730 | 5 | — | 0170-catalogs.js |
| loadSugData | 13735 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13742 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13770 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13786 | 15 | — | 0170-catalogs.js |
| unitsIn | 13803 | 14 | — | 0170-catalogs.js |
| unitNote | 13817 | 1 | — | 0170-catalogs.js |
| conversionChips | 13855 | 13 | — | 0170-catalogs.js |
| nameChips | 13870 | 40 | — | 0170-catalogs.js |
| unitCategory | 13911 | 4 | — | 0170-catalogs.js |
| showSuggest | 13915 | 11 | — | 0170-catalogs.js |
| applySuggest | 13927 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13954 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13996 | 62 | — | 0170-catalogs.js |
| argContext | 14064 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14082 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14119 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14151 | 1 | — | 0180-plot.js |
| topParts | 14153 | 12 | — | 0180-plot.js |
| topEquals | 14166 | 9 | — | 0180-plot.js |
| polarText | 14176 | 1 | — | 0180-plot.js |
| lineItems | 14178 | 28 | — | 0180-plot.js |
| equal2dKey | 14210 | 1 | — | 0180-plot.js |
| equal2dFor | 14211 | 9 | — | 0180-plot.js |
| plotItems | 14220 | 7 | — | 0180-plot.js |
| itemDefines | 14230 | 1 | — | 0180-plot.js |
| boxKind | 14245 | 1 | — | 0180-plot.js |
| tRange | 14247 | 1 | — | 0180-plot.js |
| sampleCurve | 14249 | 28 | — | 0180-plot.js |
| marchCells | 14279 | 48 | — | 0180-plot.js |
| gridAxis | 14327 | 1 | — | 0180-plot.js |
| computeImplicit | 14329 | 50 | — | 0180-plot.js |
| implicitWindow | 14380 | 8 | — | 0180-plot.js |
| shownExpr | 14391 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14403 | 1 | — | 0190-sliders.js |
| fkLetters | 14406 | 4 | — | 0190-sliders.js |
| sliderLetters | 14410 | 10 | — | 0190-sliders.js |
| withSliders | 14421 | 4 | — | 0190-sliders.js |
| sliderOf | 14428 | 9 | — | 0190-sliders.js |
| sliderSet | 14437 | 5 | — | 0190-sliders.js |
| sliderValues | 14442 | 5 | — | 0190-sliders.js |
| sliderShown | 14447 | 1 | — | 0190-sliders.js |
| sliderBox | 14450 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14578 | 22 | — | 0190-sliders.js |
| sliderGif | 14602 | 39 | — | 0190-sliders.js |
| frameWithBand | 14642 | 12 | — | 0190-sliders.js |
| closedCurve | 14656 | 6 | — | 0190-sliders.js |
| selfCrossings | 14668 | 35 | — | 0190-sliders.js |
| crossesItself | 14703 | 40 | — | 0190-sliders.js |
| polarCover | 14752 | 42 | — | 0190-sliders.js |
| overlapShare | 14794 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14834 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14865 | 1 | — | 0190-sliders.js |
| curveValue | 14866 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14887 | 23 | — | 0190-sliders.js |
| computeCurves | 14910 | 12 | — | 0190-sliders.js |
| curvesBox | 14923 | 8 | — | 0190-sliders.js |
| drawCurves | 14931 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14951 | 10 | — | 0190-sliders.js |
| openPlot | 14961 | 213 | — | 0190-sliders.js |
| openPlotWith | 15182 | 30 | — | 0190-sliders.js |
| askEngine | 15217 | 4 | — | 0190-sliders.js |
| askNumber | 15226 | 4 | — | 0190-sliders.js |
| askText | 15232 | 1 | — | 0190-sliders.js |
| withoutC | 15236 | 8 | — | 0190-sliders.js |
| applyPending | 15245 | 45 | — | 0190-sliders.js |
| compute | 15290 | 98 | — | 0190-sliders.js |
| autoView | 15388 | 50 | — | 0190-sliders.js |
| ctlRoom | 15439 | 4 | — | 0190-sliders.js |
| withoutRoom | 15444 | 5 | — | 0190-sliders.js |
| gifRoom | 15450 | 5 | — | 0190-sliders.js |
| niceStep | 15455 | 6 | — | 0190-sliders.js |
| fmt | 15462 | 7 | — | 0190-sliders.js |
| gridValues | 15471 | 8 | — | 0190-sliders.js |
| viewOk | 15480 | 4 | — | 0190-sliders.js |
| draw | 15484 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15595 | 27 | — | 0190-sliders.js |
| shortValue | 15624 | 10 | — | 0190-sliders.js |
| zoom | 15634 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15665 | 134 | — | 0190-sliders.js |
| showPoint | 15799 | 22 | — | 0190-sliders.js |
| setItems | 15822 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15854 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15902 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15903 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15908 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15924 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15928 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15929 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15944 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15973 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15987 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16012 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16074 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16079 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16080 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16082 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16086 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16098 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16112 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16118 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16127 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16153 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16171 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16195 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16207 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16216 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16219 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16221 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16229 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16249 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16272 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16280 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16282 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16296 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16322 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16324 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16330 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16352 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16354 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16374 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16397 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16403 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16410 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16432 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16463 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16469 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16479 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16511 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16531 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16533 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16543 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16561 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16569 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16576 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16593 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16605 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16618 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16620 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16625 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16631 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16632 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16634 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16635 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16642 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16652 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16660 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16712 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16733 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16738 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16746 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16761 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16793 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16862 | 65 | — | 0230-area.js |
| syncAreaBox | 16928 | 8 | — | 0230-area.js |
| setAreaOpen | 16938 | 11 | — | 0230-area.js |
| revToggled | 16951 | 11 | — | 0230-area.js |
| revFailed | 16970 | 6 | — | 0230-area.js |
| revLit | 16976 | 1 | — | 0230-area.js |
| revTo3d | 16977 | 25 | — | 0230-area.js |
| revHint | 17004 | 13 | — | 0230-area.js |
| revReady | 17019 | 7 | — | 0230-area.js |
| buildShapes | 17030 | 27 | — | 0230-area.js |
| buildShapes2d | 17057 | 1 | — | 0230-area.js |
| drawShape2d | 17060 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17072 | 23 | — | 0230-area.js |
| areaG | 17095 | 1 | — | 0230-area.js |
| areaTyped | 17099 | 1 | — | 0230-area.js |
| areaPairChanged | 17100 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17172 | 16 | — | 0230-area.js |
| findCrossings | 17192 | 44 | — | 0230-area.js |
| crossingsOver | 17239 | 12 | — | 0230-area.js |
| short | 17252 | 1 | — | 0230-area.js |
| splitRoots | 17254 | 8 | — | 0230-area.js |
| computeArea | 17265 | 12 | — | 0230-area.js |
| areaNotDrawn | 17278 | 10 | — | 0230-area.js |
| areaKey | 17289 | 4 | — | 0230-area.js |
| showAreaMode | 17293 | 7 | — | 0230-area.js |
| setAreaMode | 17300 | 11 | — | 0230-area.js |
| revealArea | 17312 | 9 | — | 0230-area.js |
| computeAreaOnly | 17322 | 95 | — | 0230-area.js |
| seriesY | 17419 | 11 | — | 0230-area.js |
| drawArea | 17430 | 88 | — | 0230-area.js |
| fmtK | 17519 | 5 | — | 0230-area.js |
| revState | 17525 | 4 | — | 0230-area.js |
| revUndoable | 17529 | 12 | — | 0230-area.js |
| revRestore | 17541 | 7 | — | 0230-area.js |
| revOpen | 17549 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17568 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17569 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17571 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17576 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17588 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17591 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17604 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17619 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17668 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17675 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17682 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17693 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17716 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17737 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17751 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17761 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17765 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17820 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17822 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17968 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17995 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18086 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18232 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18264 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18277 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18293 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18294 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18296 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18308 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18321 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18328 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18332 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18343 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18549 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18566 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18732 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18750 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18753 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18777 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18797 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18804 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18829 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18842 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18908 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19021 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19056 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19069 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19099 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19121 | 1 | — | 0260-volume.js |
| shapeTo3d | 19123 | 7 | — | 0260-volume.js |
| buildVolume3d | 19130 | 146 | — | 0260-volume.js |
| volumeAuto | 19278 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19290 | 7 | — | 0260-volume.js |
| drawSphere | 19299 | 26 | — | 0260-volume.js |
| clearVolume | 19326 | 8 | — | 0260-volume.js |
| setVolumeShade | 19336 | 15 | — | 0260-volume.js |
| solidNow | 19359 | 7 | — | 0260-volume.js |
| showSolidValues | 19366 | 17 | — | 0260-volume.js |
| solidRefresh | 19384 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19389 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19396 | 30 | — | 0260-volume.js |
| volumeSetup | 19427 | 10 | — | 0260-volume.js |
| realRegion | 19447 | 10 | — | 0260-volume.js |
| findRealRegion | 19457 | 58 | — | 0260-volume.js |
| signChanges | 19516 | 9 | — | 0260-volume.js |
| polar | 19525 | 1 | — | 0260-volume.js |
| regionExpr | 19528 | 6 | — | 0260-volume.js |
| regionNumeric | 19536 | 10 | — | 0260-volume.js |
| regionDigits | 19547 | 1 | — | 0260-volume.js |
| regionExact | 19553 | 1 | — | 0260-volume.js |
| regionIntegral | 19556 | 8 | — | 0260-volume.js |
| aboutValue | 19565 | 1 | — | 0260-volume.js |
| computeVolume | 19568 | 32 | — | 0260-volume.js |
| encOffer | 19603 | 9 | — | 0260-volume.js |
| computeSurface | 19614 | 71 | — | 0260-volume.js |
| encD | 19708 | 1 | — | 0260-volume.js |
| encGrid | 19710 | 5 | — | 0260-volume.js |
| encParts | 19716 | 22 | — | 0260-volume.js |
| encEdge | 19740 | 14 | — | 0260-volume.js |
| nearSimples | 19755 | 12 | — | 0260-volume.js |
| nearSimple | 19767 | 1 | — | 0260-volume.js |
| shiftSq | 19769 | 1 | — | 0260-volume.js |
| encValues | 19771 | 1 | — | 0260-volume.js |
| encRound | 19773 | 39 | — | 0260-volume.js |
| encRect | 19814 | 33 | — | 0260-volume.js |
| encSum | 19849 | 28 | — | 0260-volume.js |
| encNumeric | 19879 | 6 | — | 0260-volume.js |
| encText | 19886 | 12 | — | 0260-volume.js |
| encExpr | 19900 | 13 | — | 0260-volume.js |
| encIntegral | 19915 | 20 | — | 0260-volume.js |
| encRegion | 19938 | 34 | — | 0260-volume.js |
| computeEnclosed | 19973 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20063 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20064 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20077 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20089 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20110 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20112 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20212 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20285 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20302 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20302 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20304 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20312 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20327 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20335 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20341 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20376 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20386 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20398 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20482 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20488 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20497 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20576 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20578 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20587 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20612 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20643 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20709 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20729 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20742 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20753 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20754 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20760 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20818 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20819 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20819 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20820 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20821 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20822 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20823 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20860 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20874 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20875 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20881 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20905 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20914 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20949 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20956 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20959 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20966 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20984 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20991 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21019 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21025 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21026 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21216 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21229 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21279 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21287 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21303 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21337 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21355 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21356 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21363 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21369 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21381 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21386 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21401 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21420 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21441 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21491 | 10 | — | 0290-3d-plot-1.js |
| labText | 21502 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21505 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21506 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21517 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21532 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21537 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21556 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21571 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21600 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21602 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21604 | 1 | — | 0290-3d-plot-1.js |
| digits | 21606 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21616 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21620 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21627 | 29 | — | 0290-3d-plot-1.js |
| digText | 21657 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21666 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21668 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21670 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21674 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21686 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21766 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21775 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21791 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21798 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21971 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21998 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22027 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22048 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22060 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22073 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22086 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22144 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22147 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22176 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22254 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22285 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22326 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22371 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22378 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22384 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22393 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22398 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22404 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22405 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22406 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22410 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22411 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22412 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22420 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22472 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22496 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22553 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22583 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22616 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22640 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22647 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22706 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22713 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22924 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22943 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22986 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22989 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22990 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22992 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22996 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23002 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23117 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23166 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23186 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23321 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23334 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23391 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23512 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23677 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23720 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23921 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23942 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23944 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23955 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23974 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24005 | 1 | — | 0310-3d-plot-3.js |
| pp | 24007 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24010 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24017 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24027 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24034 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24072 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24112 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24120 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24127 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24157 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24159 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24166 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24183 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24197 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24272 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24387 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24457 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24486 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24539 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24564 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24623 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24635 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24887 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24891 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25678 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25691 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25712 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25743 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25963 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25964 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25966 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25975 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25976 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25978 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25981 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25982 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25988 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25999 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26000 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26013 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26046 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26060 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26080 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26103 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26127 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26147 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26164 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26169 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26175 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26190 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26207 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26233 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26247 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26271 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26284 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26311 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26855 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26861 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26865 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26866 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26867 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26873 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26892 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26950 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26954 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26960 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26968 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26981 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27186 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27243 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27246 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27249 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27250 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27251 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27277 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27284 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27296 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27305 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27325 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27348 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27354 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27358 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27377 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27415 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27459 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27493 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27495 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27496 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27502 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27504 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27516 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27529 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27541 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27552 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27571 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27584 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27606 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27613 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27625 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27630 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27675 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27703 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27718 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27766 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28014 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28039 | 14 | — | 0380-user-definitions.js |
| noteNames | 28054 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28073 | 8 | — | 0380-user-definitions.js |
| noArgument | 28082 | 1 | — | 0380-user-definitions.js |
| savedForm | 28084 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28089 | 30 | — | 0380-user-definitions.js |
| renameDef | 28123 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28134 | 5 | — | 0380-user-definitions.js |
| defsNow | 28172 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28178 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28194 | 1 | — | 0380-user-definitions.js |
| openDefs | 28195 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28350 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28358 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28377 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28405 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28415 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28416 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28425 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28436 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28446 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28490 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28511 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28523 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28536 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28549 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28550 | 28 | — | 0400-history-search-selection.js |
| selKey | 28583 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28584 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28608 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28633 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28641 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28670 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28677 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28691 | 15 | — | 0400-history-search-selection.js |
| selMore | 28706 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28779 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28784 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28796 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28797 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28813 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28822 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28852 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28866 | 7 | — | 0410-memory-keys.js |
| showMemory | 28873 | 11 | — | 0410-memory-keys.js |
| memOp | 28890 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28910 | 1 | — | 0410-memory-keys.js |
| memRecall | 28919 | 3 | — | 0410-memory-keys.js |
| memAdd | 28924 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28995 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 29005 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29019 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29036 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29041 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29058 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29068 | 5 | — | 0420-what-is-new.js |
| CARDS | 29075 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29084 | 5 | — | 0420-what-is-new.js |
| closeNews | 29091 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29092 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29136 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29159 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29160 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29163 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29174 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29176 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29204 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29210 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29218 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29223 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29232 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29282 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29284 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29300 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29310 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29320 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29328 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29330 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29351 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29373 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29391 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29400 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29417 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29420 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29426 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29435 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29445 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29456 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29481 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29485 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29492 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29513 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29514 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29528 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29534 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29540 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29555 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29659 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29666 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29694 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29700 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29709 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29716 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29723 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29729 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29734 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29739 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29740 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29741 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29750 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29755 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29766 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29773 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29797 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29800 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29817 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29848 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29858 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29863 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29866 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29869 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29873 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29884 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29903 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30125 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30142 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30144 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30152 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30156 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30163 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30172 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30179 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30186 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30209 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30210 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30214 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30226 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30240 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30302 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30335 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30422 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30435 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30472 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30474 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30476 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30479 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30486 | 1 | — | 0440-everyday-calculations.js |
| grown | 30489 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30491 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30570 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30572 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30611 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30618 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30620 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30621 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30623 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30623 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30625 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30627 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30630 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30634 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30634 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30636 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30638 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30640 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30642 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30655 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30659 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30660 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30664 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30723 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30733 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30743 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30841 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30915 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30964 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31041 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31085 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31095 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31155 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31162 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31164 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31184 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31185 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31186 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31188 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31191 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31192 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31238 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31253 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31257 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31263 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31269 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31316 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31332 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31334 | 5 | — | 0460-statistics-1.js |
| statNum | 31340 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31355 | 5 | — | 0460-statistics-1.js |
| statVal | 31364 | 4 | — | 0460-statistics-1.js |
| statPlain | 31376 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31387 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31399 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31411 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31424 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31431 | 4 | — | 0460-statistics-1.js |
| statMedian | 31441 | 1 | — | 0460-statistics-1.js |
| statSum | 31445 | 5 | — | 0460-statistics-1.js |
| statOne | 31451 | 17 | — | 0460-statistics-1.js |
| allSame | 31471 | 1 | — | 0460-statistics-1.js |
| statLine | 31474 | 17 | — | 0460-statistics-1.js |
| statR2 | 31493 | 10 | — | 0460-statistics-1.js |
| statModels | 31504 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31621 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31635 | 1 | — | 0460-statistics-1.js |
| notePut | 31636 | 1 | — | 0460-statistics-1.js |
| noteSum | 31637 | 1 | — | 0460-statistics-1.js |
| cellPut | 31640 | 1 | — | 0460-statistics-1.js |
| cellSum | 31641 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31642 | 21 | — | 0460-statistics-1.js |
| slipKey | 31691 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31693 | 155 | — | 0460-statistics-1.js |
| importDecode | 31865 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31883 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31904 | 7 | — | 0460-statistics-1.js |
| importParse | 31912 | 33 | — | 0460-statistics-1.js |
| importFailText | 31945 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31959 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31974 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32050 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32074 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32080 | 2 | — | 0460-statistics-1.js |
| noteWord | 32084 | 1 | — | 0460-statistics-1.js |
| noteUses | 32086 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32100 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32790 | 9 | — | 0470-statistics-2.js |
| DISTS | 32800 | 7 | — | 0470-statistics-2.js |
| distCheck | 32809 | 7 | — | 0470-statistics-2.js |
| distPdf | 32817 | 14 | — | 0470-statistics-2.js |
| distMoments | 32852 | 7 | — | 0470-statistics-2.js |
| distRange | 32859 | 8 | — | 0470-statistics-2.js |
| distExpr | 32873 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32888 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32908 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32951 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32979 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32995 | 8 | — | 0470-statistics-2.js |
| tickNum | 33003 | 1 | — | 0470-statistics-2.js |
| binStep | 33007 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33018 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33020 | 1 | — | 0470-statistics-2.js |
| statsNow | 33026 | 1 | — | 0470-statistics-2.js |
| statsWith | 33033 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33045 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33068 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33082 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33836 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33842 | 5 | — | 0470-statistics-2.js |
| unitKind | 33860 | 1 | — | 0470-statistics-2.js |
| convUnits | 33863 | 1 | — | 0470-statistics-2.js |
| unitShort | 33865 | 1 | — | 0470-statistics-2.js |
| unitName | 33867 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33869 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33870 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33872 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33874 | 4 | — | 0470-statistics-2.js |
| plainText | 33884 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33886 | 6 | — | 0470-statistics-2.js |
| currencySign | 33893 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33900 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33906 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33908 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33911 | 1 | — | 0470-statistics-2.js |
| unitParts | 33913 | 13 | — | 0470-statistics-2.js |
| unitWords | 33927 | 1 | — | 0470-statistics-2.js |
| unitFind | 33929 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33951 | 33 | — | 0470-statistics-2.js |
| openConverter | 33986 | 5 | — | 0470-statistics-2.js |
| convertPane | 33998 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34005 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34467 | 6 | — | 0480-tools-1.js |
| toolTexts | 34478 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34491 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34500 | 4 | — | 0480-tools-1.js |
| toolMoment | 34509 | 1 | — | 0480-tools-1.js |
| toolCopy | 34510 | 1 | — | 0480-tools-1.js |
| toolKeep | 34511 | 1 | — | 0480-tools-1.js |
| toolMemo | 34513 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34514 | 1 | — | 0480-tools-1.js |
| itApi | 34515 | 8 | — | 0480-tools-1.js |
| loadCAD | 34524 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34530 | 4 | — | 0480-tools-1.js |
| cadApi | 34534 | 12 | — | 0480-tools-1.js |
| openCAD | 34546 | 4 | — | 0480-tools-1.js |
| pickCad | 34552 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34577 | 8 | — | 0480-tools-1.js |
| cadArrived | 34585 | 26 | — | 0480-tools-1.js |
| loadAR | 34612 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34615 | 4 | — | 0480-tools-1.js |
| arApi | 34621 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34628 | 3 | — | 0480-tools-1.js |
| loadTech | 34634 | 4 | — | 0480-tools-1.js |
| jsonOf | 34638 | 1 | — | 0480-tools-1.js |
| techApi | 34639 | 23 | — | 0480-tools-1.js |
| openTech | 34662 | 3 | — | 0480-tools-1.js |
| openToolLine | 34666 | 1 | — | 0480-tools-1.js |
| itKindOf | 34671 | 17 | — | 0480-tools-1.js |
| itWork | 34688 | 4 | — | 0480-tools-1.js |
| itPreview | 34693 | 8 | — | 0480-tools-1.js |
| itCommit | 34702 | 13 | — | 0480-tools-1.js |
| updateItBand | 34718 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34734 | 3 | — | 0480-tools-1.js |
| useTool | 34737 | 11 | — | 0480-tools-1.js |
| toolRow | 34748 | 5 | — | 0480-tools-1.js |
| openTools | 34754 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34822 | 2 | — | 0480-tools-1.js |
| PV | 34825 | 23 | — | 0480-tools-1.js |
| PHYS | 34850 | 146 | — | 0480-tools-1.js |
| typedSig | 34998 | 8 | — | 0480-tools-1.js |
| sigRound | 35010 | 17 | — | 0480-tools-1.js |
| unitShow | 35028 | 1 | — | 0480-tools-1.js |
| supNum | 35029 | 1 | — | 0480-tools-1.js |
| unitDim | 35032 | 8 | — | 0480-tools-1.js |
| closedExpr | 35043 | 1 | — | 0480-tools-1.js |
| physValue | 35044 | 16 | — | 0480-tools-1.js |
| physParse | 35061 | 6 | — | 0480-tools-1.js |
| physAsk | 35080 | 1 | — | 0480-tools-1.js |
| physGate | 35082 | 21 | — | 0480-tools-1.js |
| physSolve | 35103 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35155 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35352 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35353 | 1 | — | 0480-tools-1.js |
| prRng | 35356 | 5 | — | 0480-tools-1.js |
| prGcd | 35361 | 1 | — | 0480-tools-1.js |
| prQ | 35362 | 1 | — | 0480-tools-1.js |
| prQtext | 35363 | 1 | — | 0480-tools-1.js |
| prPoly | 35366 | 9 | — | 0480-tools-1.js |
| prMake | 35376 | 75 | — | 0480-tools-1.js |
| prSteps | 35452 | 1 | — | 0480-tools-1.js |
| prAsk | 35453 | 6 | — | 0480-tools-1.js |
| prAnswer | 35460 | 8 | — | 0480-tools-1.js |
| prParts | 35469 | 7 | — | 0480-tools-1.js |
| prJudge | 35477 | 23 | — | 0480-tools-1.js |
| prHint | 35501 | 11 | — | 0480-tools-1.js |
| prRedo | 35512 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35513 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35514 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35518 | 2 | — | 0480-tools-1.js |
| prIsIT | 35520 | 1 | — | 0480-tools-1.js |
| prSub | 35521 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35522 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35523 | 76 | — | 0480-tools-1.js |
| prAskIT | 35599 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35625 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35637 | 18 | — | 0480-tools-1.js |
| prHintIT | 35656 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35684 | 32 | — | 0480-tools-1.js |
| itGoName | 35832 | 6 | — | 0490-tools-2.js |
| itGo | 35838 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35843 | 23 | — | 0490-tools-2.js |
| openITIndex | 35866 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35880 | 13 | — | 0490-tools-2.js |
| prPrint | 35893 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35903 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36013 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36097 | 1 | — | 0490-tools-2.js |
| cardOf | 36106 | 1 | — | 0490-tools-2.js |
| levelName | 36107 | 1 | — | 0490-tools-2.js |
| openLearn | 36108 | 31 | — | 0490-tools-2.js |
| cardGraph | 36140 | 37 | — | 0490-tools-2.js |
| cardExample | 36181 | 18 | — | 0490-tools-2.js |
| cardSection | 36199 | 1 | — | 0490-tools-2.js |
| symLearned | 36216 | 1 | — | 0490-tools-2.js |
| symDictInto | 36217 | 25 | — | 0490-tools-2.js |
| symExample | 36246 | 7 | — | 0490-tools-2.js |
| symSlider | 36254 | 28 | — | 0490-tools-2.js |
| openSymCard | 36283 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36310 | 33 | — | 0490-tools-2.js |
| openCard | 36344 | 34 | — | 0490-tools-2.js |
| autoArgs | 36379 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36380 | 27 | — | 0490-tools-2.js |
| keyWhere | 36411 | 8 | — | 0490-tools-2.js |
| howShown | 36419 | 1 | — | 0490-tools-2.js |
| howGo | 36420 | 1 | — | 0490-tools-2.js |
| howRow | 36421 | 9 | — | 0490-tools-2.js |
| cardForLine | 36431 | 24 | — | 0490-tools-2.js |
| cardKeys | 36456 | 1 | — | 0490-tools-2.js |
| cardHow | 36461 | 7 | — | 0490-tools-2.js |
| lsE | 36469 | 1 | — | 0490-tools-2.js |
| lsS | 36470 | 1 | — | 0490-tools-2.js |
| ownText | 36472 | 1 | — | 0490-tools-2.js |
| lessonFill | 36483 | 10 | — | 0490-tools-2.js |
| prHow | 36495 | 1 | — | 0490-tools-2.js |
| unitSheet | 36498 | 10 | — | 0490-tools-2.js |
| newestLine | 36511 | 1 | — | 0490-tools-2.js |
| openToolId | 36512 | 1 | — | 0490-tools-2.js |
| open3dTry | 36520 | 7 | — | 0490-tools-2.js |
| needLine | 36527 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36528 | 36 | — | 0490-tools-2.js |
| openAppCard | 36564 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36583 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36588 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36596 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36608 | 8 | — | 0500-lists.js |
| openLists | 36616 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36640 | 2 | — | 0510-result-actions.js |
| copyActs | 36642 | 1 | — | 0510-result-actions.js |
| valueSheet | 36643 | 6 | — | 0510-result-actions.js |
| resultSheet | 36657 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36670 | 7 | — | 0510-result-actions.js |
| keepResult | 36685 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36695 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36871 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37079 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37121 | 1 | — | 0520-settings.js |
| updateChips | 37122 | 12 | — | 0520-settings.js |
| fitBar | 37142 | 6 | — | 0520-settings.js |
| fitEntry | 37167 | 28 | — | 0520-settings.js |
| fieldInSight | 37197 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37207 | 10 | — | 0520-settings.js |
| precisionOther | 37218 | 6 | — | 0520-settings.js |
| cycle | 37224 | 7 | — | 0520-settings.js |
| quickNow | 37235 | 1 | — | 0520-settings.js |
| quickSheet | 37236 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37258 | 6 | — | 0520-settings.js |
| saveSettings | 37269 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37287 | 5 | — | 0530-about.js |
| shareApp | 37293 | 6 | — | 0530-about.js |
| sendFeedback | 37301 | 9 | — | 0530-about.js |
| openAbout | 37310 | 53 | — | 0530-about.js |
| loadLicenses | 37364 | 10 | — | 0530-about.js |
| openLicenses | 37374 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37403 | 1 | — | 0540-pro.js |
| proPrompt | 37409 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37446 | 5 | — | 0540-pro.js |
| openTerms | 37454 | 1 | — | 0540-pro.js |
| cautionLine | 37460 | 4 | — | 0540-pro.js |
| joinSentences | 37465 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37470 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37482 | 1 | — | 0540-pro.js |
| PRO_LINE | 37484 | 24 | — | 0540-pro.js |
| PRO_INFO | 37509 | 32 | — | 0540-pro.js |
| proFeatures | 37545 | 7 | — | 0540-pro.js |
| proIco | 37575 | 6 | — | 0540-pro.js |
| freeFeatures | 37582 | 6 | — | 0540-pro.js |
| openPro | 37588 | 7 | — | 0540-pro.js |
| proStrip | 37599 | 18 | — | 0540-pro.js |
| fillPro | 37617 | 78 | — | 0540-pro.js |
| buyPro | 37695 | 4 | — | 0540-pro.js |
| restorePro | 37699 | 5 | — | 0540-pro.js |
| proChanged | 37705 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37721 | 30 | — | 0550-export.js |
| plainNumber | 37756 | 4 | — | 0550-export.js |
| clearHistImport | 37768 | 4 | histImport | 0550-export.js |
| importHistory | 37772 | 6 | histImport | 0550-export.js |
| csvContext | 37793 | 6 | — | 0550-export.js |
| readContext | 37799 | 13 | — | 0550-export.js |
| mapSnapshot | 37812 | 1 | — | 0550-export.js |
| fitFormOk | 37817 | 1 | — | 0550-export.js |
| histArith | 37818 | 1 | — | 0550-export.js |
| histValueOk | 37819 | 1 | — | 0550-export.js |
| saysExact | 37822 | 1 | — | 0550-export.js |
| keptValueOk | 37823 | 1 | — | 0550-export.js |
| histDec | 37831 | 1 | — | 0550-export.js |
| histKindCell | 37839 | 1 | — | 0550-export.js |
| histValueCell | 37847 | 1 | — | 0550-export.js |
| histSolFits | 37850 | 9 | — | 0550-export.js |
| histValueFits | 37862 | 21 | — | 0550-export.js |
| histToolFromFile | 37887 | 15 | — | 0550-export.js |
| exprForm | 37906 | 1 | — | 0550-export.js |
| histKeyExpr | 37907 | 1 | — | 0550-export.js |
| histFromComma | 37909 | 7 | — | 0550-export.js |
| histFromFile | 37920 | 6 | — | 0550-export.js |
| histExprFromFile | 37929 | 4 | — | 0550-export.js |
| histMinute | 37935 | 1 | — | 0550-export.js |
| histFileSame | 37948 | 23 | — | 0550-export.js |
| histAnswerKey | 37974 | 6 | — | 0550-export.js |
| histSameLine | 37983 | 2 | — | 0550-export.js |
| renumberRead | 37989 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38004 | 6 | — | 0550-export.js |
| parseHistoryFile | 38011 | 98 | — | 0550-export.js |
| histCsvKey | 38134 | 1 | — | 0550-export.js |
| readHistoryFile | 38143 | 85 | histPinned | 0550-export.js |
| historyFileText | 38232 | 1 | — | 0550-export.js |
| exportHistory | 38235 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38259 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38264 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38272 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38282 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38288 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38297 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38315 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38345 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38368 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38380 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38391 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38429 | 7 | — | 0570-back-pause.js |
| resetKeys | 38440 | 5 | — | 0570-back-pause.js |
| resetSheet | 38445 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38470 | 12 | — | 0570-back-pause.js |
| undoReady | 38484 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38488 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38490 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38493 | 7 | — | 0570-back-pause.js |
| resetAll | 38500 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38530 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38539 | 23 | — | 0570-back-pause.js |
| defsOf | 38562 | 1 | — | 0570-back-pause.js |
| namesGone | 38564 | 10 | — | 0570-back-pause.js |
| putBackLater | 38577 | 7 | — | 0570-back-pause.js |
| lostSheet | 38586 | 10 | — | 0570-back-pause.js |
| resetUndo | 38596 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38657 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38666 | 4 | — | 0570-back-pause.js |
| plainObj | 38670 | 1 | — | 0570-back-pause.js |
| keptInner | 38672 | 1 | — | 0570-back-pause.js |
| nameOk | 38674 | 1 | — | 0570-back-pause.js |
| textOk | 38675 | 1 | — | 0570-back-pause.js |
| defVarOk | 38676 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38677 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38680 | 2 | — | 0570-back-pause.js |
| backupValue | 38683 | 57 | — | 0570-back-pause.js |
| backupCheck | 38743 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38792 | 4 | — | 0570-back-pause.js |
| utf8Size | 38817 | 10 | — | 0570-back-pause.js |
| megabytes | 38827 | 1 | — | 0570-back-pause.js |
| groupedInt | 38828 | 1 | — | 0570-back-pause.js |
| backupOver | 38830 | 35 | — | 0570-back-pause.js |
| backupData | 38866 | 24 | — | 0570-back-pause.js |
| backupExport | 38890 | 31 | — | 0570-back-pause.js |
| backupSaved | 38922 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38936 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38954 | 13 | — | 0570-back-pause.js |
| backupArrived | 38968 | 7 | — | 0570-back-pause.js |
| backupSheet | 38976 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39006 | 1 | — | 0570-back-pause.js |
| defineEach | 39008 | 13 | — | 0570-back-pause.js |
| backupApply | 39021 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39072 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39073 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39106 | 3 | — | 0580-boot.js |
| activeSkin | 39109 | 1 | — | 0580-boot.js |
| skinFace | 39111 | 6 | — | 0580-boot.js |
| openSettingAt | 39118 | 8 | — | 0580-boot.js |
| openThemes | 39127 | 5 | — | 0580-boot.js |
| closeSkinTip | 39137 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39138 | 21 | skinTip | 0580-boot.js |
| tellBars | 39162 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39172 | 7 | — | 0580-boot.js |
| addKeyHint | 39180 | 4 | — | 0580-boot.js |
| syncKeyHints | 39184 | 6 | — | 0580-boot.js |
| fitKeyHints | 39192 | 13 | — | 0580-boot.js |
| applyTheme | 39206 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39237 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39262 | 19 | — | 0580-boot.js |
| chooseLanguage | 39284 | 5 | — | 0580-boot.js |
| langAutoLabel | 39290 | 5 | — | 0580-boot.js |
| langAutoNote | 39295 | 1 | — | 0580-boot.js |
| setLanguage | 39296 | 25 | — | 0580-boot.js |
| laterScript | 39349 | 21 | — | 0580-boot.js |
| holdTaps | 39372 | 18 | — | 0580-boot.js |
| readKatex | 39391 | 19 | — | 0580-boot.js |
| afterStart | 39411 | 1 | — | 0580-boot.js |
| boot | 39412 | 33 | — | 0580-boot.js |
| startEngine | 39447 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39449 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39494 | 7 | — | 0580-boot.js |
