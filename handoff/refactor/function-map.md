# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,501、ページの関数の一番上の関数 1,812、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24875 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33066 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32084 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26295 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5838 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33989 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24619 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27750 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29887 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14945 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36847 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18327 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26965 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23704 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9825 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21010 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35138 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22697 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21782 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18550 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12349 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23496 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31677 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28179 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19114 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34833 | 146 | tools | 0480-tools-1.js |
| revShells | 17806 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18070 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5134 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15649 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12519 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1923 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2918 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1744 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11567 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1930 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28360 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8933 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2885 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28473 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31956 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1927 | 60 | 2 | keepLine, releaseKept |
| histSel | 1904 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1932 | 8 | 2 | liveCell, liveCellOff |
| page | 2214 | 8 | 2 | setPage, settingsChanged |
| sugData | 13687 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1906 | 5 | 2 | memAdd, memOp |
| backupTip | 39047 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1904 | 4 | 2 | closeNews, showNews |
| fromBand | 1933 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5760 | 4 | 2 | commit, commitWork |
| stopping | 5760 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39112 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1904 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1932 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2003 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 981 | 1 | 2 | openSettings, saveSettings |
| livePending | 1931 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3667 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5760 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13008 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13687 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37741 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38355 | 1 | 2 | fileSaved, saveText |
| S | 944 | 81 | 1 | openSettings |
| NF | 1013 | 46 | 1 | applyNumFmt |
| commaMode | 1013 | 30 | 1 | applyNumFmt |
| engineReady | 3667 | 13 | 1 | tryEngine |
| ansNos | 1762 | 10 | 1 | setAnsNos |
| PRO | 1302 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| keysFolded | 2467 | 6 | 1 | foldKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| histTouching | 1946 | 4 | 1 | histTouchEnd |
| digitsSeen | 29303 | 4 | 1 | digitsMark |
| histReveal | 1936 | 3 | 1 | revealHistLine |
| pinch | 2063 | 3 | 1 | bindPinch |
| engineName | 37253 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1931 | 2 | 1 | showPreview |
| progEl | 2595 | 2 | 1 | progBand |
| rpnEl | 2795 | 2 | 1 | rpnPaint |
| previewTimer | 3667 | 2 | 1 | exprChanged |
| busyTimer | 5760 | 2 | 1 | commitWork |
| flashTimer | 6131 | 2 | 1 | flashRecorded |
| iRad | 16060 | 2 | 1 | computeCurveSolid |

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
| kmTitle | 3535 | 1 | — | 0086-key-modes.js |
| kmChoose | 3536 | 5 | — | 0086-key-modes.js |
| kmSet | 3541 | 4 | — | 0086-key-modes.js |
| kmSync | 3546 | 23 | — | 0086-key-modes.js |
| kmLeave | 3570 | 1 | — | 0086-key-modes.js |
| focusExpr | 3571 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3585 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3604 | 9 | — | 0090-elements-2.js |
| givenExpr | 3620 | 37 | — | 0090-elements-2.js |
| normalizeField | 3657 | 7 | — | 0090-elements-2.js |
| noteField | 3674 | 9 | — | 0090-elements-2.js |
| stepField | 3683 | 13 | — | 0090-elements-2.js |
| syncTyping | 3698 | 1 | — | 0090-elements-2.js |
| exprChanged | 3699 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3720 | 1 | — | 0090-elements-2.js |
| asRead | 3721 | 1 | — | 0090-elements-2.js |
| treeProblem | 3729 | 26 | — | 0090-elements-2.js |
| isOpen | 3756 | 1 | — | 0090-elements-2.js |
| updateMathView | 3760 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3793 | 9 | — | 0090-elements-2.js |
| mathMarks | 3805 | 9 | — | 0090-elements-2.js |
| naturalSource | 3820 | 8 | — | 0090-elements-2.js |
| revealAt | 3828 | 10 | — | 0090-elements-2.js |
| revealIn | 3839 | 5 | — | 0090-elements-2.js |
| inputNotes | 3890 | 72 | — | 0090-elements-2.js |
| withNotes | 3964 | 10 | — | 0090-elements-2.js |
| previewFor | 3976 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4001 | 9 | — | 0090-elements-2.js |
| previewRefs | 4013 | 9 | — | 0090-elements-2.js |
| stopPreview | 4024 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4025 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4064 | 17 | — | 0090-elements-2.js |
| resultOf | 4083 | 1 | — | 0090-elements-2.js |
| shownText | 4084 | 6 | — | 0090-elements-2.js |
| displayResult | 4090 | 7 | — | 0090-elements-2.js |
| typedAgain | 4101 | 5 | — | 0090-elements-2.js |
| copyResultText | 4106 | 5 | — | 0090-elements-2.js |
| latexOf | 4114 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4148 | 20 | — | 0090-elements-2.js |
| ungroupText | 4170 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4176 | 4 | — | 0090-elements-2.js |
| resultText | 4180 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4191 | 40 | — | 0090-elements-2.js |
| supText | 4244 | 1 | — | 0090-elements-2.js |
| topApprox | 4246 | 13 | — | 0090-elements-2.js |
| answerWords | 4262 | 6 | — | 0090-elements-2.js |
| resultLines | 4269 | 7 | — | 0090-elements-2.js |
| hasUnits | 4277 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4285 | 7 | — | 0090-elements-2.js |
| numberNodes | 4295 | 41 | — | 0090-elements-2.js |
| plainInto | 4337 | 14 | — | 0090-elements-2.js |
| groupText | 4357 | 14 | — | 0090-elements-2.js |
| mathWords | 4375 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4439 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4470 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4507 | 7 | — | 0090-elements-2.js |
| showResult | 4514 | 20 | — | 0090-elements-2.js |
| showReply | 4534 | 1 | — | 0090-elements-2.js |
| fitLines | 4537 | 34 | — | 0090-elements-2.js |
| isMathWord | 4574 | 1 | — | 0090-elements-2.js |
| mathResult | 4577 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4791 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4792 | 6 | — | 0090-elements-2.js |
| argName | 4878 | 8 | — | 0090-elements-2.js |
| argNames | 4886 | 1 | — | 0090-elements-2.js |
| kindText | 4887 | 7 | — | 0090-elements-2.js |
| localMessage | 4896 | 16 | — | 0090-elements-2.js |
| sayable | 4920 | 1 | — | 0090-elements-2.js |
| POLE | 4921 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4922 | 1 | — | 0090-elements-2.js |
| typedCall | 4924 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4928 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4939 | 1 | — | 0100-giac-1.js |
| casKind | 4943 | 4 | — | 0100-giac-1.js |
| lateReply | 4947 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4949 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4962 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4963 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4973 | 7 | — | 0100-giac-1.js |
| casHint | 4981 | 13 | — | 0100-giac-1.js |
| casLoad | 4997 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5001 | 9 | — | 0100-giac-1.js |
| casFailText | 5012 | 1 | — | 0100-giac-1.js |
| casPlain | 5019 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5020 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5025 | 6 | — | 0100-giac-1.js |
| casChecks | 5034 | 1 | — | 0100-giac-1.js |
| casSame | 5035 | 1 | — | 0100-giac-1.js |
| casClose | 5035 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5036 | 1 | — | 0100-giac-1.js |
| casCheck | 5036 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5043 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5073 | 21 | — | 0100-giac-1.js |
| casAngled | 5099 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5105 | 16 | — | 0100-giac-1.js |
| casSigned | 5124 | 9 | — | 0100-giac-1.js |
| casTry | 5134 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5282 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5305 | 65 | — | 0100-giac-1.js |
| whyNone | 5371 | 6 | — | 0100-giac-1.js |
| topArgs | 5378 | 10 | — | 0100-giac-1.js |
| orderNote | 5390 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5393 | 1 | — | 0100-giac-1.js |
| engineForm | 5394 | 1 | — | 0100-giac-1.js |
| exactAgain | 5405 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5416 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5454 | 15 | — | 0100-giac-1.js |
| quantityName | 5469 | 1 | — | 0100-giac-1.js |
| dimText | 5471 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5483 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5493 | 11 | — | 0100-giac-1.js |
| targetOf | 5505 | 19 | — | 0100-giac-1.js |
| dimSum | 5525 | 1 | — | 0100-giac-1.js |
| powersOf | 5526 | 1 | — | 0100-giac-1.js |
| sourceOf | 5528 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5547 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5548 | 1 | — | 0100-giac-1.js |
| otherKind | 5549 | 1 | — | 0100-giac-1.js |
| nearKind | 5552 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5610 | 25 | — | 0100-giac-1.js |
| showPreview | 5643 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5655 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5656 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5657 | 39 | — | 0100-giac-1.js |
| inchHint | 5699 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5713 | 1 | — | 0100-giac-1.js |
| symbolNote | 5716 | 21 | — | 0100-giac-1.js |
| inNote | 5738 | 4 | — | 0100-giac-1.js |
| inchNote | 5742 | 10 | — | 0100-giac-1.js |
| cutMessage | 5753 | 6 | — | 0100-giac-1.js |
| STARTING | 5760 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5775 | 1 | — | 0100-giac-1.js |
| fieldStep | 5776 | 1 | — | 0100-giac-1.js |
| later | 5777 | 1 | — | 0100-giac-1.js |
| waits | 5778 | 1 | — | 0100-giac-1.js |
| commit | 5799 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5818 | 5 | — | 0100-giac-1.js |
| unanswered | 5825 | 7 | — | 0100-giac-1.js |
| exactCame | 5835 | 3 | — | 0100-giac-1.js |
| commitWork | 5838 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6123 | 1 | — | 0100-giac-1.js |
| keptStale | 6124 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6128 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6132 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6142 | 12 | — | 0100-giac-1.js |
| keepLine | 6154 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6195 | 20 | — | 0100-giac-1.js |
| releaseKept | 6217 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6249 | 1 | — | 0100-giac-1.js |
| keptCut | 6256 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6307 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6332 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6365 | 16 | — | 0100-giac-1.js |
| definitionKept | 6383 | 23 | — | 0100-giac-1.js |
| definitionMade | 6406 | 11 | — | 0100-giac-1.js |
| setInput | 6417 | 12 | — | 0100-giac-1.js |
| hasAns | 6435 | 1 | — | 0110-giac-2.js |
| ansResolved | 6436 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6457 | 7 | — | 0110-giac-2.js |
| announce | 6489 | 7 | — | 0110-giac-2.js |
| formBoxes | 6522 | 1 | — | 0110-giac-2.js |
| cfRow | 6524 | 1 | — | 0110-giac-2.js |
| cfCol | 6525 | 1 | — | 0110-giac-2.js |
| cfOp | 6526 | 1 | — | 0110-giac-2.js |
| cfBig | 6527 | 1 | — | 0110-giac-2.js |
| cfT | 6528 | 1 | — | 0110-giac-2.js |
| cfLbl | 6529 | 1 | — | 0110-giac-2.js |
| textWidth | 6629 | 1 | — | 0110-giac-2.js |
| cfTeX | 6631 | 1 | — | 0110-giac-2.js |
| renderTeX | 6632 | 4 | — | 0110-giac-2.js |
| scanBox | 6640 | 11 | — | 0110-giac-2.js |
| boxText | 6652 | 5 | — | 0110-giac-2.js |
| asUnknown | 6660 | 5 | — | 0110-giac-2.js |
| formUnknown | 6668 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6670 | 9 | — | 0110-giac-2.js |
| formVar | 6680 | 5 | — | 0110-giac-2.js |
| formValue | 6685 | 10 | — | 0110-giac-2.js |
| eqNames | 6696 | 4 | — | 0110-giac-2.js |
| countEq | 6700 | 1 | — | 0110-giac-2.js |
| formProblems | 6702 | 36 | — | 0110-giac-2.js |
| formMissing | 6739 | 9 | — | 0110-giac-2.js |
| openForm | 6749 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6872 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6934 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6958 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7008 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7012 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7047 | 7 | — | 0110-giac-2.js |
| showCellPos | 7054 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7059 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7088 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7098 | 1 | — | 0110-giac-2.js |
| buildEquations | 7099 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7133 | 2 | — | 0110-giac-2.js |
| removeEquation | 7135 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7146 | 6 | — | 0110-giac-2.js |
| eqSide | 7153 | 5 | — | 0110-giac-2.js |
| solveExpr | 7158 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7172 | 4 | — | 0110-giac-2.js |
| closeForm | 7176 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7188 | 4 | — | 0110-giac-2.js |
| focusBox | 7195 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7204 | 11 | — | 0110-giac-2.js |
| formEnter | 7218 | 17 | — | 0110-giac-2.js |
| formChanged | 7235 | 68 | — | 0110-giac-2.js |
| revealResult | 7307 | 14 | — | 0110-giac-2.js |
| formInsert | 7322 | 17 | — | 0110-giac-2.js |
| formCalculate | 7339 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7372 | 8 | — | 0110-giac-2.js |
| formRestore | 7380 | 8 | — | 0110-giac-2.js |
| formRemember | 7389 | 19 | — | 0110-giac-2.js |
| keepDraft | 7411 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7416 | 5 | — | 0110-giac-2.js |
| formStep | 7422 | 14 | — | 0110-giac-2.js |
| formClear | 7436 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7447 | 23 | — | 0110-giac-2.js |
| matrixCells | 7471 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7481 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7494 | 8 | — | 0110-giac-2.js |
| tableIn | 7511 | 18 | — | 0110-giac-2.js |
| splitRow | 7529 | 1 | — | 0110-giac-2.js |
| pasteValue | 7545 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7553 | 10 | — | 0110-giac-2.js |
| pastedValues | 7564 | 7 | — | 0110-giac-2.js |
| pastedCells | 7572 | 8 | — | 0110-giac-2.js |
| pasteText | 7582 | 6 | — | 0110-giac-2.js |
| clipApi | 7591 | 1 | — | 0110-giac-2.js |
| clipShow | 7594 | 4 | — | 0110-giac-2.js |
| clipLook | 7598 | 8 | — | 0110-giac-2.js |
| clipPaste | 7606 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7619 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7688 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7697 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7726 | 27 | — | 0110-giac-2.js |
| parseBlock | 7754 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7768 | 21 | — | 0110-giac-2.js |
| formPaste | 7789 | 28 | — | 0110-giac-2.js |
| splitTop | 7819 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7830 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7873 | 9 | — | 0110-giac-2.js |
| hasX | 7888 | 1 | — | 0110-giac-2.js |
| r6 | 7889 | 1 | — | 0110-giac-2.js |
| eqVars | 7890 | 4 | — | 0110-giac-2.js |
| formGraphable | 7894 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7914 | 12 | — | 0110-giac-2.js |
| around | 7926 | 1 | — | 0110-giac-2.js |
| pairText | 7928 | 1 | — | 0110-giac-2.js |
| formGraph | 7929 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8013 | 11 | — | 0120-giac-3.js |
| plotSystem | 8025 | 15 | — | 0120-giac-3.js |
| matrixRows | 8051 | 15 | — | 0120-giac-3.js |
| graphRoute | 8066 | 39 | — | 0120-giac-3.js |
| graphOf | 8105 | 23 | — | 0120-giac-3.js |
| graphLabel | 8129 | 2 | — | 0120-giac-3.js |
| plottable | 8136 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8145 | 1 | — | 0120-giac-3.js |
| beforeClose | 8147 | 4 | — | 0120-giac-3.js |
| selectBox | 8153 | 17 | — | 0120-giac-3.js |
| firstPart | 8172 | 1 | — | 0120-giac-3.js |
| referenceParts | 8186 | 1 | — | 0120-giac-3.js |
| referenceText | 8187 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8188 | 1 | — | 0120-giac-3.js |
| lineRefs | 8190 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8191 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8218 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8240 | 1 | — | 0120-giac-3.js |
| asValue | 8243 | 1 | — | 0120-giac-3.js |
| refsPut | 8245 | 23 | — | 0120-giac-3.js |
| putAns | 8274 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8285 | 1 | — | 0120-giac-3.js |
| isOwnName | 8296 | 1 | — | 0120-giac-3.js |
| ansApart | 8297 | 1 | — | 0120-giac-3.js |
| ansFixed | 8298 | 12 | — | 0120-giac-3.js |
| ansNot | 8310 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8324 | 1 | — | 0120-giac-3.js |
| hasConstant | 8357 | 4 | — | 0120-giac-3.js |
| rowValue | 8362 | 9 | — | 0120-giac-3.js |
| wrapValue | 8376 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8379 | 7 | — | 0120-giac-3.js |
| roundHowText | 8387 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8393 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8399 | 1 | — | 0120-giac-3.js |
| sureZeros | 8404 | 6 | — | 0120-giac-3.js |
| endsOf | 8411 | 4 | — | 0120-giac-3.js |
| farFrom | 8416 | 8 | — | 0120-giac-3.js |
| halfUlp | 8425 | 1 | — | 0120-giac-3.js |
| keptValue | 8433 | 11 | — | 0120-giac-3.js |
| applyUnc | 8446 | 1 | — | 0120-giac-3.js |
| settlePM | 8451 | 1 | — | 0120-giac-3.js |
| settleUnc | 8456 | 24 | — | 0120-giac-3.js |
| pmRight | 8497 | 1 | — | 0120-giac-3.js |
| lossKind | 8498 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8513 | 1 | — | 0120-giac-3.js |
| lossFound | 8517 | 18 | — | 0120-giac-3.js |
| settleLoss | 8537 | 35 | — | 0120-giac-3.js |
| lossPreview | 8574 | 6 | — | 0120-giac-3.js |
| decParts | 8582 | 1 | — | 0120-giac-3.js |
| sigDigits | 8584 | 1 | — | 0120-giac-3.js |
| roundSig | 8586 | 1 | — | 0120-giac-3.js |
| decAgree | 8588 | 1 | — | 0120-giac-3.js |
| curPrecision | 8590 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8594 | 1 | — | 0120-giac-3.js |
| ansBack | 8610 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8628 | 1 | — | 0120-giac-3.js |
| bigGet | 8634 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8637 | 1 | — | 0120-giac-3.js |
| bigTried | 8638 | 1 | — | 0120-giac-3.js |
| hpGet | 8639 | 1 | — | 0120-giac-3.js |
| selUnc | 8643 | 5 | — | 0120-giac-3.js |
| lineUsable | 8649 | 1 | — | 0120-giac-3.js |
| refApprox | 8651 | 7 | — | 0120-giac-3.js |
| refineRefs | 8662 | 36 | — | 0120-giac-3.js |
| askExact | 8708 | 8 | — | 0120-giac-3.js |
| askValue | 8716 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8732 | 23 | — | 0120-giac-3.js |
| knowSure | 8757 | 26 | — | 0120-giac-3.js |
| sureRefs | 8784 | 6 | — | 0120-giac-3.js |
| lineAgain | 8795 | 1 | — | 0120-giac-3.js |
| ungrouped | 8796 | 1 | — | 0120-giac-3.js |
| bigExact | 8797 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8838 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8850 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8856 | 4 | — | 0120-giac-3.js |
| insertResult | 8861 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8900 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8909 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8911 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8917 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8918 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8926 | 1 | — | 0120-giac-3.js |
| renderHistory | 8934 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8973 | 6 | — | 0120-giac-3.js |
| drawOlder | 8979 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8997 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9001 | 12 | — | 0120-giac-3.js |
| historyItem | 9014 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9077 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9103 | 16 | — | 0120-giac-3.js |
| oneItems | 9126 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9127 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9128 | 11 | — | 0120-giac-3.js |
| oneLines | 9139 | 14 | — | 0120-giac-3.js |
| edgeFade | 9155 | 6 | — | 0120-giac-3.js |
| fadeSel | 9165 | 1 | — | 0120-giac-3.js |
| fadesIn | 9166 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9179 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9191 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9222 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9274 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9275 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9283 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9318 | 1 | — | 0120-giac-3.js |
| historyMenu | 9319 | 93 | — | 0120-giac-3.js |
| functionOfX | 9415 | 8 | — | 0120-giac-3.js |
| outerParens | 9424 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9443 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9502 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9512 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9522 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9535 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9540 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9553 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9555 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9568 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9571 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9592 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9598 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9599 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9606 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9636 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9637 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9641 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9659 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9777 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9825 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10016 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10078 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10113 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10134 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11248 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11262 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11265 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11271 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11272 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11289 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11293 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11294 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11306 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11316 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11378 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11418 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11551 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11593 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11600 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11601 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11613 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11614 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11615 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11616 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11622 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11648 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11662 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11669 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11685 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11754 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11796 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11805 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11814 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11823 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11833 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11849 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11857 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11863 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11879 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11884 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11896 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11897 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11899 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11902 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11908 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11921 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11922 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11924 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11931 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11952 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11963 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11974 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11995 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12005 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12015 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12022 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12030 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12031 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12080 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12084 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12094 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12143 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12161 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12162 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12163 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12164 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12167 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12172 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12179 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12182 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12195 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12197 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12208 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12216 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12244 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12246 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12260 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12276 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12310 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12324 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12331 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12332 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12344 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12349 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12511 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12521 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12539 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12548 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12569 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12575 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12596 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12602 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12612 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12627 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12659 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12664 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12703 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12733 | 4 | — | 0150-a-line-of-the.js |
| layers | 12737 | 17 | — | 0150-a-line-of-the.js |
| panel | 12756 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12801 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12876 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12884 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12901 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12952 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12982 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13009 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13014 | 14 | — | 0160-examples.js |
| runStarter | 13028 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13038 | 1 | — | 0160-examples.js |
| useExample | 13180 | 4 | — | 0160-examples.js |
| openExamples | 13184 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13220 | 8 | — | 0170-catalogs.js |
| readCatalog | 13235 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13301 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13309 | 7 | — | 0170-catalogs.js |
| catName | 13357 | 1 | — | 0170-catalogs.js |
| openCatalog | 13527 | 67 | — | 0170-catalogs.js |
| localName | 13599 | 8 | — | 0170-catalogs.js |
| catalogRow | 13607 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13647 | 6 | — | 0170-catalogs.js |
| argSep | 13655 | 1 | — | 0170-catalogs.js |
| syntaxText | 13656 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13667 | 4 | — | 0170-catalogs.js |
| useItem | 13671 | 5 | — | 0170-catalogs.js |
| unitText | 13714 | 5 | — | 0170-catalogs.js |
| loadSugData | 13719 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13726 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13754 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13770 | 15 | — | 0170-catalogs.js |
| unitsIn | 13787 | 14 | — | 0170-catalogs.js |
| unitNote | 13801 | 1 | — | 0170-catalogs.js |
| conversionChips | 13839 | 13 | — | 0170-catalogs.js |
| nameChips | 13854 | 40 | — | 0170-catalogs.js |
| unitCategory | 13895 | 4 | — | 0170-catalogs.js |
| showSuggest | 13899 | 11 | — | 0170-catalogs.js |
| applySuggest | 13911 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13938 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13980 | 62 | — | 0170-catalogs.js |
| argContext | 14048 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14066 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14103 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14135 | 1 | — | 0180-plot.js |
| topParts | 14137 | 12 | — | 0180-plot.js |
| topEquals | 14150 | 9 | — | 0180-plot.js |
| polarText | 14160 | 1 | — | 0180-plot.js |
| lineItems | 14162 | 28 | — | 0180-plot.js |
| equal2dKey | 14194 | 1 | — | 0180-plot.js |
| equal2dFor | 14195 | 9 | — | 0180-plot.js |
| plotItems | 14204 | 7 | — | 0180-plot.js |
| itemDefines | 14214 | 1 | — | 0180-plot.js |
| boxKind | 14229 | 1 | — | 0180-plot.js |
| tRange | 14231 | 1 | — | 0180-plot.js |
| sampleCurve | 14233 | 28 | — | 0180-plot.js |
| marchCells | 14263 | 48 | — | 0180-plot.js |
| gridAxis | 14311 | 1 | — | 0180-plot.js |
| computeImplicit | 14313 | 50 | — | 0180-plot.js |
| implicitWindow | 14364 | 8 | — | 0180-plot.js |
| shownExpr | 14375 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14387 | 1 | — | 0190-sliders.js |
| fkLetters | 14390 | 4 | — | 0190-sliders.js |
| sliderLetters | 14394 | 10 | — | 0190-sliders.js |
| withSliders | 14405 | 4 | — | 0190-sliders.js |
| sliderOf | 14412 | 9 | — | 0190-sliders.js |
| sliderSet | 14421 | 5 | — | 0190-sliders.js |
| sliderValues | 14426 | 5 | — | 0190-sliders.js |
| sliderShown | 14431 | 1 | — | 0190-sliders.js |
| sliderBox | 14434 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14562 | 22 | — | 0190-sliders.js |
| sliderGif | 14586 | 39 | — | 0190-sliders.js |
| frameWithBand | 14626 | 12 | — | 0190-sliders.js |
| closedCurve | 14640 | 6 | — | 0190-sliders.js |
| selfCrossings | 14652 | 35 | — | 0190-sliders.js |
| crossesItself | 14687 | 40 | — | 0190-sliders.js |
| polarCover | 14736 | 42 | — | 0190-sliders.js |
| overlapShare | 14778 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14818 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14849 | 1 | — | 0190-sliders.js |
| curveValue | 14850 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14871 | 23 | — | 0190-sliders.js |
| computeCurves | 14894 | 12 | — | 0190-sliders.js |
| curvesBox | 14907 | 8 | — | 0190-sliders.js |
| drawCurves | 14915 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14935 | 10 | — | 0190-sliders.js |
| openPlot | 14945 | 213 | — | 0190-sliders.js |
| openPlotWith | 15166 | 30 | — | 0190-sliders.js |
| askEngine | 15201 | 4 | — | 0190-sliders.js |
| askNumber | 15210 | 4 | — | 0190-sliders.js |
| askText | 15216 | 1 | — | 0190-sliders.js |
| withoutC | 15220 | 8 | — | 0190-sliders.js |
| applyPending | 15229 | 45 | — | 0190-sliders.js |
| compute | 15274 | 98 | — | 0190-sliders.js |
| autoView | 15372 | 50 | — | 0190-sliders.js |
| ctlRoom | 15423 | 4 | — | 0190-sliders.js |
| withoutRoom | 15428 | 5 | — | 0190-sliders.js |
| gifRoom | 15434 | 5 | — | 0190-sliders.js |
| niceStep | 15439 | 6 | — | 0190-sliders.js |
| fmt | 15446 | 7 | — | 0190-sliders.js |
| gridValues | 15455 | 8 | — | 0190-sliders.js |
| viewOk | 15464 | 4 | — | 0190-sliders.js |
| draw | 15468 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15579 | 27 | — | 0190-sliders.js |
| shortValue | 15608 | 10 | — | 0190-sliders.js |
| zoom | 15618 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15649 | 134 | — | 0190-sliders.js |
| showPoint | 15783 | 22 | — | 0190-sliders.js |
| setItems | 15806 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15838 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15886 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15887 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15892 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15908 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15912 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15913 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15928 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15957 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15971 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15996 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16058 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16063 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16064 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16066 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16070 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16082 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16096 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16102 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16111 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16137 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16155 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16179 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16191 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16200 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16203 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16205 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16213 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16233 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16256 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16264 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16266 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16280 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16306 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16308 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16314 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16336 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16338 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16358 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16381 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16387 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16394 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16416 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16447 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16453 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16463 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16495 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16515 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16517 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16527 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16545 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16553 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16560 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16577 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16589 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16602 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16604 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16609 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16615 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16616 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16618 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16619 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16626 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16636 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16644 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16696 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16717 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16722 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16730 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16745 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16777 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16846 | 65 | — | 0230-area.js |
| syncAreaBox | 16912 | 8 | — | 0230-area.js |
| setAreaOpen | 16922 | 11 | — | 0230-area.js |
| revToggled | 16935 | 11 | — | 0230-area.js |
| revFailed | 16954 | 6 | — | 0230-area.js |
| revLit | 16960 | 1 | — | 0230-area.js |
| revTo3d | 16961 | 25 | — | 0230-area.js |
| revHint | 16988 | 13 | — | 0230-area.js |
| revReady | 17003 | 7 | — | 0230-area.js |
| buildShapes | 17014 | 27 | — | 0230-area.js |
| buildShapes2d | 17041 | 1 | — | 0230-area.js |
| drawShape2d | 17044 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17056 | 23 | — | 0230-area.js |
| areaG | 17079 | 1 | — | 0230-area.js |
| areaTyped | 17083 | 1 | — | 0230-area.js |
| areaPairChanged | 17084 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17156 | 16 | — | 0230-area.js |
| findCrossings | 17176 | 44 | — | 0230-area.js |
| crossingsOver | 17223 | 12 | — | 0230-area.js |
| short | 17236 | 1 | — | 0230-area.js |
| splitRoots | 17238 | 8 | — | 0230-area.js |
| computeArea | 17249 | 12 | — | 0230-area.js |
| areaNotDrawn | 17262 | 10 | — | 0230-area.js |
| areaKey | 17273 | 4 | — | 0230-area.js |
| showAreaMode | 17277 | 7 | — | 0230-area.js |
| setAreaMode | 17284 | 11 | — | 0230-area.js |
| revealArea | 17296 | 9 | — | 0230-area.js |
| computeAreaOnly | 17306 | 95 | — | 0230-area.js |
| seriesY | 17403 | 11 | — | 0230-area.js |
| drawArea | 17414 | 88 | — | 0230-area.js |
| fmtK | 17503 | 5 | — | 0230-area.js |
| revState | 17509 | 4 | — | 0230-area.js |
| revUndoable | 17513 | 12 | — | 0230-area.js |
| revRestore | 17525 | 7 | — | 0230-area.js |
| revOpen | 17533 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17552 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17553 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17555 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17560 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17572 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17575 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17588 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17603 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17652 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17659 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17666 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17677 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17700 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17721 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17735 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17745 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17749 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17804 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17806 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17952 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17979 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18070 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18216 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18248 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18261 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18277 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18278 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18280 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18292 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18305 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18312 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18316 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18327 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18533 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18550 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18716 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18734 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18737 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18761 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18781 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18788 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18813 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18826 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18892 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19005 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19040 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19053 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19083 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19105 | 1 | — | 0260-volume.js |
| shapeTo3d | 19107 | 7 | — | 0260-volume.js |
| buildVolume3d | 19114 | 146 | — | 0260-volume.js |
| volumeAuto | 19262 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19274 | 7 | — | 0260-volume.js |
| drawSphere | 19283 | 26 | — | 0260-volume.js |
| clearVolume | 19310 | 8 | — | 0260-volume.js |
| setVolumeShade | 19320 | 15 | — | 0260-volume.js |
| solidNow | 19343 | 7 | — | 0260-volume.js |
| showSolidValues | 19350 | 17 | — | 0260-volume.js |
| solidRefresh | 19368 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19373 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19380 | 30 | — | 0260-volume.js |
| volumeSetup | 19411 | 10 | — | 0260-volume.js |
| realRegion | 19431 | 10 | — | 0260-volume.js |
| findRealRegion | 19441 | 58 | — | 0260-volume.js |
| signChanges | 19500 | 9 | — | 0260-volume.js |
| polar | 19509 | 1 | — | 0260-volume.js |
| regionExpr | 19512 | 6 | — | 0260-volume.js |
| regionNumeric | 19520 | 10 | — | 0260-volume.js |
| regionDigits | 19531 | 1 | — | 0260-volume.js |
| regionExact | 19537 | 1 | — | 0260-volume.js |
| regionIntegral | 19540 | 8 | — | 0260-volume.js |
| aboutValue | 19549 | 1 | — | 0260-volume.js |
| computeVolume | 19552 | 32 | — | 0260-volume.js |
| encOffer | 19587 | 9 | — | 0260-volume.js |
| computeSurface | 19598 | 71 | — | 0260-volume.js |
| encD | 19692 | 1 | — | 0260-volume.js |
| encGrid | 19694 | 5 | — | 0260-volume.js |
| encParts | 19700 | 22 | — | 0260-volume.js |
| encEdge | 19724 | 14 | — | 0260-volume.js |
| nearSimples | 19739 | 12 | — | 0260-volume.js |
| nearSimple | 19751 | 1 | — | 0260-volume.js |
| shiftSq | 19753 | 1 | — | 0260-volume.js |
| encValues | 19755 | 1 | — | 0260-volume.js |
| encRound | 19757 | 39 | — | 0260-volume.js |
| encRect | 19798 | 33 | — | 0260-volume.js |
| encSum | 19833 | 28 | — | 0260-volume.js |
| encNumeric | 19863 | 6 | — | 0260-volume.js |
| encText | 19870 | 12 | — | 0260-volume.js |
| encExpr | 19884 | 13 | — | 0260-volume.js |
| encIntegral | 19899 | 20 | — | 0260-volume.js |
| encRegion | 19922 | 34 | — | 0260-volume.js |
| computeEnclosed | 19957 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20047 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20048 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20061 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20073 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20094 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20096 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20196 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20269 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20286 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20286 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20288 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20296 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20311 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20319 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20325 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20360 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20370 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20382 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20466 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20472 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20481 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20560 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20562 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20571 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20596 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20627 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20693 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20713 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20726 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20737 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20738 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20744 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20802 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20803 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20803 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20804 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20805 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20806 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20807 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20844 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20858 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20859 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20865 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20889 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20898 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20933 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20940 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20943 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20950 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20968 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20975 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21003 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21009 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21010 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21200 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21213 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21263 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21271 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21287 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21321 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21339 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21340 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21347 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21353 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21365 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21370 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21385 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21404 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21425 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21475 | 10 | — | 0290-3d-plot-1.js |
| labText | 21486 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21489 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21490 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21501 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21516 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21521 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21540 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21555 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21584 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21586 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21588 | 1 | — | 0290-3d-plot-1.js |
| digits | 21590 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21600 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21604 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21611 | 29 | — | 0290-3d-plot-1.js |
| digText | 21641 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21650 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21652 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21654 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21658 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21670 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21750 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21759 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21775 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21782 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21955 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21982 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22011 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22032 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22044 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22057 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22070 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22128 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22131 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22160 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22238 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22269 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22310 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22355 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22362 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22368 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22377 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22382 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22388 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22389 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22390 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22394 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22395 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22396 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22404 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22456 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22480 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22537 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22567 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22600 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22624 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22631 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22690 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22697 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22908 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22927 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22970 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22973 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22974 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22976 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22980 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22986 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23101 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23150 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23170 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23305 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23318 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23375 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23496 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23661 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23704 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23905 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23926 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23928 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23939 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23958 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23989 | 1 | — | 0310-3d-plot-3.js |
| pp | 23991 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23994 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24001 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24011 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24018 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24056 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24096 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24104 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24111 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24141 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24143 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24150 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24167 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24181 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24256 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24371 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24441 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24470 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24523 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24548 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24607 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24619 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24871 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24875 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25662 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25675 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25696 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25727 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25947 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25948 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25950 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25959 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25960 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25962 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25965 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25966 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25972 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25983 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25984 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25997 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26030 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26044 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26064 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26087 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26111 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26131 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26148 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26153 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26159 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26173 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26174 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26191 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26217 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26231 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26255 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26268 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26295 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26839 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26845 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26849 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26850 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26851 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26857 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26876 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26934 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26938 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26944 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26952 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26965 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27170 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27227 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27230 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27233 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27234 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27235 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27261 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27268 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27280 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27289 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27309 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27332 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27338 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27342 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27361 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27399 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27443 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27477 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27479 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27480 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27486 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27488 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27500 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27513 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27525 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27536 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27555 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27568 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27590 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27597 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27609 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27614 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27659 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27687 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27702 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27750 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27998 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28023 | 14 | — | 0380-user-definitions.js |
| noteNames | 28038 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28057 | 8 | — | 0380-user-definitions.js |
| noArgument | 28066 | 1 | — | 0380-user-definitions.js |
| savedForm | 28068 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28073 | 30 | — | 0380-user-definitions.js |
| renameDef | 28107 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28118 | 5 | — | 0380-user-definitions.js |
| defsNow | 28156 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28162 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28178 | 1 | — | 0380-user-definitions.js |
| openDefs | 28179 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28334 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28342 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28361 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28389 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28399 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28400 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28409 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28420 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28430 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28474 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28495 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28507 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28520 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28533 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28534 | 28 | — | 0400-history-search-selection.js |
| selKey | 28567 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28568 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28592 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28617 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28625 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28654 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28661 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28675 | 15 | — | 0400-history-search-selection.js |
| selMore | 28690 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28763 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28768 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28780 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28781 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28797 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28806 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28836 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28850 | 7 | — | 0410-memory-keys.js |
| showMemory | 28857 | 11 | — | 0410-memory-keys.js |
| memOp | 28874 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28894 | 1 | — | 0410-memory-keys.js |
| memRecall | 28903 | 3 | — | 0410-memory-keys.js |
| memAdd | 28908 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28979 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28989 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29003 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29020 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29025 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29042 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29052 | 5 | — | 0420-what-is-new.js |
| CARDS | 29059 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29068 | 5 | — | 0420-what-is-new.js |
| closeNews | 29075 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29076 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29120 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29143 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29144 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29147 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29158 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29160 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29188 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29194 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29202 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29207 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29216 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29266 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29268 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29284 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29294 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29304 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29312 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29314 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29335 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29357 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29375 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29384 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29401 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29404 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29410 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29419 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29429 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29440 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29465 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29469 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29476 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29497 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29498 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29512 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29518 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29524 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29539 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29643 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29650 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29678 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29684 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29693 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29700 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29707 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29713 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29718 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29723 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29724 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29725 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29734 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29739 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29750 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29757 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29781 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29784 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29801 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29832 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29842 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29847 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29850 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29853 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29857 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29868 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29887 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30109 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30126 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30128 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30136 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30140 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30147 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30156 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30163 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30170 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30193 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30194 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30198 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30210 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30224 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30286 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30319 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30406 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30419 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30456 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30458 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30460 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30463 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30470 | 1 | — | 0440-everyday-calculations.js |
| grown | 30473 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30475 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30554 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30556 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30595 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30602 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30604 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30605 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30607 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30607 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30609 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30611 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30614 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30618 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30618 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30620 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30621 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30622 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30624 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30626 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30643 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30644 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30648 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30707 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30717 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30727 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30825 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30899 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30948 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31025 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31069 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31079 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31139 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31146 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31148 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31168 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31169 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31170 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31172 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31175 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31176 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31222 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31237 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31241 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31247 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31253 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31300 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31316 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31318 | 5 | — | 0460-statistics-1.js |
| statNum | 31324 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31339 | 5 | — | 0460-statistics-1.js |
| statVal | 31348 | 4 | — | 0460-statistics-1.js |
| statPlain | 31360 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31371 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31383 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31395 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31408 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31415 | 4 | — | 0460-statistics-1.js |
| statMedian | 31425 | 1 | — | 0460-statistics-1.js |
| statSum | 31429 | 5 | — | 0460-statistics-1.js |
| statOne | 31435 | 17 | — | 0460-statistics-1.js |
| allSame | 31455 | 1 | — | 0460-statistics-1.js |
| statLine | 31458 | 17 | — | 0460-statistics-1.js |
| statR2 | 31477 | 10 | — | 0460-statistics-1.js |
| statModels | 31488 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31605 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31619 | 1 | — | 0460-statistics-1.js |
| notePut | 31620 | 1 | — | 0460-statistics-1.js |
| noteSum | 31621 | 1 | — | 0460-statistics-1.js |
| cellPut | 31624 | 1 | — | 0460-statistics-1.js |
| cellSum | 31625 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31626 | 21 | — | 0460-statistics-1.js |
| slipKey | 31675 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31677 | 155 | — | 0460-statistics-1.js |
| importDecode | 31849 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31867 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31888 | 7 | — | 0460-statistics-1.js |
| importParse | 31896 | 33 | — | 0460-statistics-1.js |
| importFailText | 31929 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31943 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31958 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32034 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32058 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32064 | 2 | — | 0460-statistics-1.js |
| noteWord | 32068 | 1 | — | 0460-statistics-1.js |
| noteUses | 32070 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32084 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32774 | 9 | — | 0470-statistics-2.js |
| DISTS | 32784 | 7 | — | 0470-statistics-2.js |
| distCheck | 32793 | 7 | — | 0470-statistics-2.js |
| distPdf | 32801 | 14 | — | 0470-statistics-2.js |
| distMoments | 32836 | 7 | — | 0470-statistics-2.js |
| distRange | 32843 | 8 | — | 0470-statistics-2.js |
| distExpr | 32857 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32872 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32892 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32935 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32963 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32979 | 8 | — | 0470-statistics-2.js |
| tickNum | 32987 | 1 | — | 0470-statistics-2.js |
| binStep | 32991 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33002 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33004 | 1 | — | 0470-statistics-2.js |
| statsNow | 33010 | 1 | — | 0470-statistics-2.js |
| statsWith | 33017 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33029 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33052 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33066 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33820 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33826 | 5 | — | 0470-statistics-2.js |
| unitKind | 33844 | 1 | — | 0470-statistics-2.js |
| convUnits | 33847 | 1 | — | 0470-statistics-2.js |
| unitShort | 33849 | 1 | — | 0470-statistics-2.js |
| unitName | 33851 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33853 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33854 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33856 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33858 | 4 | — | 0470-statistics-2.js |
| plainText | 33868 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33870 | 6 | — | 0470-statistics-2.js |
| currencySign | 33877 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33884 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33890 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33892 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33895 | 1 | — | 0470-statistics-2.js |
| unitParts | 33897 | 13 | — | 0470-statistics-2.js |
| unitWords | 33911 | 1 | — | 0470-statistics-2.js |
| unitFind | 33913 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33935 | 33 | — | 0470-statistics-2.js |
| openConverter | 33970 | 5 | — | 0470-statistics-2.js |
| convertPane | 33982 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33989 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34451 | 6 | — | 0480-tools-1.js |
| toolTexts | 34462 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34475 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34484 | 4 | — | 0480-tools-1.js |
| toolMoment | 34493 | 1 | — | 0480-tools-1.js |
| toolCopy | 34494 | 1 | — | 0480-tools-1.js |
| toolKeep | 34495 | 1 | — | 0480-tools-1.js |
| toolMemo | 34497 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34498 | 1 | — | 0480-tools-1.js |
| itApi | 34499 | 8 | — | 0480-tools-1.js |
| loadCAD | 34508 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34514 | 4 | — | 0480-tools-1.js |
| cadApi | 34518 | 12 | — | 0480-tools-1.js |
| openCAD | 34530 | 4 | — | 0480-tools-1.js |
| pickCad | 34536 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34561 | 8 | — | 0480-tools-1.js |
| cadArrived | 34569 | 26 | — | 0480-tools-1.js |
| loadAR | 34596 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34599 | 4 | — | 0480-tools-1.js |
| arApi | 34605 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34612 | 3 | — | 0480-tools-1.js |
| loadTech | 34618 | 4 | — | 0480-tools-1.js |
| jsonOf | 34622 | 1 | — | 0480-tools-1.js |
| techApi | 34623 | 23 | — | 0480-tools-1.js |
| openTech | 34646 | 3 | — | 0480-tools-1.js |
| openToolLine | 34650 | 1 | — | 0480-tools-1.js |
| itKindOf | 34655 | 17 | — | 0480-tools-1.js |
| itWork | 34672 | 4 | — | 0480-tools-1.js |
| itPreview | 34677 | 8 | — | 0480-tools-1.js |
| itCommit | 34686 | 13 | — | 0480-tools-1.js |
| updateItBand | 34702 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34718 | 3 | — | 0480-tools-1.js |
| useTool | 34721 | 11 | — | 0480-tools-1.js |
| toolRow | 34732 | 5 | — | 0480-tools-1.js |
| openTools | 34737 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34805 | 2 | — | 0480-tools-1.js |
| PV | 34808 | 23 | — | 0480-tools-1.js |
| PHYS | 34833 | 146 | — | 0480-tools-1.js |
| typedSig | 34981 | 8 | — | 0480-tools-1.js |
| sigRound | 34993 | 17 | — | 0480-tools-1.js |
| unitShow | 35011 | 1 | — | 0480-tools-1.js |
| supNum | 35012 | 1 | — | 0480-tools-1.js |
| unitDim | 35015 | 8 | — | 0480-tools-1.js |
| closedExpr | 35026 | 1 | — | 0480-tools-1.js |
| physValue | 35027 | 16 | — | 0480-tools-1.js |
| physParse | 35044 | 6 | — | 0480-tools-1.js |
| physAsk | 35063 | 1 | — | 0480-tools-1.js |
| physGate | 35065 | 21 | — | 0480-tools-1.js |
| physSolve | 35086 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35138 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35335 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35336 | 1 | — | 0480-tools-1.js |
| prRng | 35339 | 5 | — | 0480-tools-1.js |
| prGcd | 35344 | 1 | — | 0480-tools-1.js |
| prQ | 35345 | 1 | — | 0480-tools-1.js |
| prQtext | 35346 | 1 | — | 0480-tools-1.js |
| prPoly | 35349 | 9 | — | 0480-tools-1.js |
| prMake | 35359 | 75 | — | 0480-tools-1.js |
| prSteps | 35435 | 1 | — | 0480-tools-1.js |
| prAsk | 35436 | 6 | — | 0480-tools-1.js |
| prAnswer | 35443 | 8 | — | 0480-tools-1.js |
| prParts | 35452 | 7 | — | 0480-tools-1.js |
| prJudge | 35460 | 23 | — | 0480-tools-1.js |
| prHint | 35484 | 11 | — | 0480-tools-1.js |
| prRedo | 35495 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35496 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35497 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35501 | 2 | — | 0480-tools-1.js |
| prIsIT | 35503 | 1 | — | 0480-tools-1.js |
| prSub | 35504 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35505 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35506 | 76 | — | 0480-tools-1.js |
| prAskIT | 35582 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35608 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35620 | 18 | — | 0480-tools-1.js |
| prHintIT | 35639 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35667 | 32 | — | 0480-tools-1.js |
| itGoName | 35815 | 6 | — | 0490-tools-2.js |
| itGo | 35821 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35826 | 23 | — | 0490-tools-2.js |
| openITIndex | 35849 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35863 | 13 | — | 0490-tools-2.js |
| prPrint | 35876 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35886 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35996 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36080 | 1 | — | 0490-tools-2.js |
| cardOf | 36089 | 1 | — | 0490-tools-2.js |
| levelName | 36090 | 1 | — | 0490-tools-2.js |
| openLearn | 36091 | 31 | — | 0490-tools-2.js |
| cardGraph | 36123 | 37 | — | 0490-tools-2.js |
| cardExample | 36164 | 18 | — | 0490-tools-2.js |
| cardSection | 36182 | 1 | — | 0490-tools-2.js |
| symLearned | 36199 | 1 | — | 0490-tools-2.js |
| symDictInto | 36200 | 25 | — | 0490-tools-2.js |
| symExample | 36229 | 7 | — | 0490-tools-2.js |
| symSlider | 36237 | 28 | — | 0490-tools-2.js |
| openSymCard | 36266 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36293 | 33 | — | 0490-tools-2.js |
| openCard | 36327 | 34 | — | 0490-tools-2.js |
| autoArgs | 36362 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36363 | 27 | — | 0490-tools-2.js |
| keyWhere | 36394 | 8 | — | 0490-tools-2.js |
| howShown | 36402 | 1 | — | 0490-tools-2.js |
| howGo | 36403 | 1 | — | 0490-tools-2.js |
| howRow | 36404 | 9 | — | 0490-tools-2.js |
| cardForLine | 36414 | 24 | — | 0490-tools-2.js |
| cardKeys | 36439 | 1 | — | 0490-tools-2.js |
| cardHow | 36444 | 7 | — | 0490-tools-2.js |
| lsE | 36452 | 1 | — | 0490-tools-2.js |
| lsS | 36453 | 1 | — | 0490-tools-2.js |
| ownText | 36455 | 1 | — | 0490-tools-2.js |
| lessonFill | 36466 | 10 | — | 0490-tools-2.js |
| prHow | 36478 | 1 | — | 0490-tools-2.js |
| unitSheet | 36481 | 10 | — | 0490-tools-2.js |
| newestLine | 36494 | 1 | — | 0490-tools-2.js |
| openToolId | 36495 | 1 | — | 0490-tools-2.js |
| open3dTry | 36496 | 7 | — | 0490-tools-2.js |
| needLine | 36503 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36504 | 36 | — | 0490-tools-2.js |
| openAppCard | 36540 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36559 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36564 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36572 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36584 | 8 | — | 0500-lists.js |
| openLists | 36592 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36616 | 2 | — | 0510-result-actions.js |
| copyActs | 36618 | 1 | — | 0510-result-actions.js |
| valueSheet | 36619 | 6 | — | 0510-result-actions.js |
| resultSheet | 36633 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36646 | 7 | — | 0510-result-actions.js |
| keepResult | 36661 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36671 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36847 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37055 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37097 | 1 | — | 0520-settings.js |
| updateChips | 37098 | 12 | — | 0520-settings.js |
| fitBar | 37118 | 6 | — | 0520-settings.js |
| fitEntry | 37143 | 28 | — | 0520-settings.js |
| fieldInSight | 37173 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37183 | 10 | — | 0520-settings.js |
| precisionOther | 37194 | 6 | — | 0520-settings.js |
| cycle | 37200 | 7 | — | 0520-settings.js |
| quickNow | 37211 | 1 | — | 0520-settings.js |
| quickSheet | 37212 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37234 | 6 | — | 0520-settings.js |
| saveSettings | 37245 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37263 | 5 | — | 0530-about.js |
| shareApp | 37269 | 6 | — | 0530-about.js |
| sendFeedback | 37277 | 9 | — | 0530-about.js |
| openAbout | 37286 | 53 | — | 0530-about.js |
| loadLicenses | 37340 | 10 | — | 0530-about.js |
| openLicenses | 37350 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37379 | 1 | — | 0540-pro.js |
| proPrompt | 37385 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37422 | 5 | — | 0540-pro.js |
| openTerms | 37430 | 1 | — | 0540-pro.js |
| cautionLine | 37436 | 4 | — | 0540-pro.js |
| joinSentences | 37441 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37446 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37458 | 1 | — | 0540-pro.js |
| PRO_LINE | 37460 | 24 | — | 0540-pro.js |
| PRO_INFO | 37485 | 32 | — | 0540-pro.js |
| proFeatures | 37521 | 7 | — | 0540-pro.js |
| proIco | 37551 | 6 | — | 0540-pro.js |
| freeFeatures | 37558 | 6 | — | 0540-pro.js |
| openPro | 37564 | 7 | — | 0540-pro.js |
| proStrip | 37575 | 18 | — | 0540-pro.js |
| fillPro | 37593 | 78 | — | 0540-pro.js |
| buyPro | 37671 | 4 | — | 0540-pro.js |
| restorePro | 37675 | 5 | — | 0540-pro.js |
| proChanged | 37681 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37697 | 30 | — | 0550-export.js |
| plainNumber | 37732 | 4 | — | 0550-export.js |
| clearHistImport | 37744 | 4 | histImport | 0550-export.js |
| importHistory | 37748 | 6 | histImport | 0550-export.js |
| csvContext | 37769 | 6 | — | 0550-export.js |
| readContext | 37775 | 13 | — | 0550-export.js |
| mapSnapshot | 37788 | 1 | — | 0550-export.js |
| fitFormOk | 37793 | 1 | — | 0550-export.js |
| histArith | 37794 | 1 | — | 0550-export.js |
| histValueOk | 37795 | 1 | — | 0550-export.js |
| saysExact | 37798 | 1 | — | 0550-export.js |
| keptValueOk | 37799 | 1 | — | 0550-export.js |
| histDec | 37807 | 1 | — | 0550-export.js |
| histKindCell | 37815 | 1 | — | 0550-export.js |
| histValueCell | 37823 | 1 | — | 0550-export.js |
| histSolFits | 37826 | 9 | — | 0550-export.js |
| histValueFits | 37838 | 21 | — | 0550-export.js |
| histToolFromFile | 37863 | 15 | — | 0550-export.js |
| exprForm | 37882 | 1 | — | 0550-export.js |
| histKeyExpr | 37883 | 1 | — | 0550-export.js |
| histFromComma | 37885 | 7 | — | 0550-export.js |
| histFromFile | 37896 | 6 | — | 0550-export.js |
| histExprFromFile | 37905 | 4 | — | 0550-export.js |
| histMinute | 37911 | 1 | — | 0550-export.js |
| histFileSame | 37924 | 23 | — | 0550-export.js |
| histAnswerKey | 37950 | 6 | — | 0550-export.js |
| histSameLine | 37959 | 2 | — | 0550-export.js |
| renumberRead | 37965 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37980 | 6 | — | 0550-export.js |
| parseHistoryFile | 37987 | 98 | — | 0550-export.js |
| histCsvKey | 38110 | 1 | — | 0550-export.js |
| readHistoryFile | 38119 | 85 | histPinned | 0550-export.js |
| historyFileText | 38208 | 1 | — | 0550-export.js |
| exportHistory | 38211 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38235 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38240 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38248 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38258 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38264 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38273 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38291 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38321 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38344 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38356 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38367 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38405 | 7 | — | 0570-back-pause.js |
| resetKeys | 38416 | 5 | — | 0570-back-pause.js |
| resetSheet | 38421 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38446 | 12 | — | 0570-back-pause.js |
| undoReady | 38460 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38464 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38466 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38469 | 7 | — | 0570-back-pause.js |
| resetAll | 38476 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38506 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38515 | 23 | — | 0570-back-pause.js |
| defsOf | 38538 | 1 | — | 0570-back-pause.js |
| namesGone | 38540 | 10 | — | 0570-back-pause.js |
| putBackLater | 38553 | 7 | — | 0570-back-pause.js |
| lostSheet | 38562 | 10 | — | 0570-back-pause.js |
| resetUndo | 38572 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38633 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38642 | 4 | — | 0570-back-pause.js |
| plainObj | 38646 | 1 | — | 0570-back-pause.js |
| keptInner | 38648 | 1 | — | 0570-back-pause.js |
| nameOk | 38650 | 1 | — | 0570-back-pause.js |
| textOk | 38651 | 1 | — | 0570-back-pause.js |
| defVarOk | 38652 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38653 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38656 | 2 | — | 0570-back-pause.js |
| backupValue | 38659 | 57 | — | 0570-back-pause.js |
| backupCheck | 38719 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38768 | 4 | — | 0570-back-pause.js |
| utf8Size | 38793 | 10 | — | 0570-back-pause.js |
| megabytes | 38803 | 1 | — | 0570-back-pause.js |
| groupedInt | 38804 | 1 | — | 0570-back-pause.js |
| backupOver | 38806 | 35 | — | 0570-back-pause.js |
| backupData | 38842 | 24 | — | 0570-back-pause.js |
| backupExport | 38866 | 31 | — | 0570-back-pause.js |
| backupSaved | 38898 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38912 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38930 | 13 | — | 0570-back-pause.js |
| backupArrived | 38944 | 7 | — | 0570-back-pause.js |
| backupSheet | 38952 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38982 | 1 | — | 0570-back-pause.js |
| defineEach | 38984 | 13 | — | 0570-back-pause.js |
| backupApply | 38997 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39048 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39049 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39082 | 3 | — | 0580-boot.js |
| activeSkin | 39085 | 1 | — | 0580-boot.js |
| skinFace | 39087 | 6 | — | 0580-boot.js |
| openSettingAt | 39094 | 8 | — | 0580-boot.js |
| openThemes | 39103 | 5 | — | 0580-boot.js |
| closeSkinTip | 39113 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39114 | 21 | skinTip | 0580-boot.js |
| tellBars | 39138 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39148 | 7 | — | 0580-boot.js |
| addKeyHint | 39156 | 4 | — | 0580-boot.js |
| syncKeyHints | 39160 | 6 | — | 0580-boot.js |
| fitKeyHints | 39168 | 13 | — | 0580-boot.js |
| applyTheme | 39182 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39213 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39238 | 19 | — | 0580-boot.js |
| chooseLanguage | 39260 | 5 | — | 0580-boot.js |
| langAutoLabel | 39266 | 5 | — | 0580-boot.js |
| langAutoNote | 39271 | 1 | — | 0580-boot.js |
| setLanguage | 39272 | 25 | — | 0580-boot.js |
| laterScript | 39325 | 19 | — | 0580-boot.js |
| holdTaps | 39346 | 18 | — | 0580-boot.js |
| readKatex | 39365 | 19 | — | 0580-boot.js |
| afterStart | 39385 | 1 | — | 0580-boot.js |
| boot | 39386 | 33 | — | 0580-boot.js |
| startEngine | 39421 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39423 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39468 | 7 | — | 0580-boot.js |
