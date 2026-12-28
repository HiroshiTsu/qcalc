# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,225、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24760 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32885 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31922 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26180 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5764 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33799 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24504 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27634 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29732 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14829 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36653 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18206 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26849 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23589 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9733 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20895 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34945 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22582 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21667 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18429 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12248 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23381 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31518 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28063 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18993 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34641 | 146 | tools | 0480-tools-1.js |
| revShells | 17685 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17949 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5070 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15533 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12418 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1874 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2869 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1696 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11475 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1881 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2374 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28244 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8848 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2836 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28357 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31794 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1878 | 57 | 2 | keepLine, releaseKept |
| histSel | 1856 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1883 | 8 | 2 | liveCell, liveCellOff |
| page | 2165 | 8 | 2 | setPage, settingsChanged |
| sugData | 13579 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1858 | 5 | 2 | memAdd, memOp |
| backupTip | 38846 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1856 | 4 | 2 | closeNews, showNews |
| fromBand | 1884 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5693 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5693 | 3 | 2 | commit, commitWork |
| skinTip | 38911 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1856 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1883 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1954 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1882 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3617 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5693 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12907 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13579 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37544 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38154 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3617 | 11 | 1 | startEngine |
| ansNos | 1714 | 10 | 1 | setAnsNos |
| PRO | 1256 | 6 | 1 | proChanged |
| dualKeys | 2374 | 6 | 1 | applyDualKeys |
| keysFolded | 2418 | 6 | 1 | foldKeys |
| rpnKeys | 2329 | 5 | 1 | buildKeypad |
| histTouching | 1897 | 4 | 1 | histTouchEnd |
| digitsSeen | 29154 | 4 | 1 | digitsMark |
| histReveal | 1887 | 3 | 1 | revealHistLine |
| pinch | 2014 | 3 | 1 | bindPinch |
| engineName | 37058 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1882 | 2 | 1 | showPreview |
| progEl | 2546 | 2 | 1 | progBand |
| rpnEl | 2746 | 2 | 1 | rpnPaint |
| previewTimer | 3617 | 2 | 1 | exprChanged |
| busyTimer | 5693 | 2 | 1 | commitWork |
| flashTimer | 6057 | 2 | 1 | flashRecorded |
| iRad | 15944 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 830 | 1 | — | 0040-settings.js |
| clampText | 831 | 1 | — | 0040-settings.js |
| textFactor | 832 | 1 | — | 0040-settings.js |
| textScale | 833 | 1 | — | 0040-settings.js |
| histScale | 834 | 1 | — | 0040-settings.js |
| wrapMode | 842 | 1 | — | 0040-settings.js |
| wrapChars | 843 | 1 | — | 0040-settings.js |
| applyWrap | 844 | 5 | — | 0040-settings.js |
| applyTextSize | 853 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 869 | 5 | refitT | 0040-settings.js |
| setTextFactor | 876 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 950 | 4 | — | 0050-number-format.js |
| localeFormat | 957 | 11 | — | 0050-number-format.js |
| groupLike | 975 | 14 | — | 0050-number-format.js |
| applyNumFmt | 990 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1029 | 14 | — | 0050-number-format.js |
| isDigit | 1043 | 1 | — | 0050-number-format.js |
| dotInComma | 1045 | 1 | — | 0050-number-format.js |
| ungroupDots | 1051 | 5 | — | 0050-number-format.js |
| unApart | 1059 | 1 | — | 0050-number-format.js |
| toInternal | 1060 | 12 | — | 0050-number-format.js |
| basedPoint | 1073 | 1 | — | 0050-number-format.js |
| toDisplay | 1078 | 1 | — | 0050-number-format.js |
| answerDisplay | 1080 | 1 | — | 0050-number-format.js |
| withSigns | 1081 | 7 | — | 0050-number-format.js |
| displayed | 1088 | 8 | — | 0050-number-format.js |
| mathSource | 1113 | 13 | — | 0050-number-format.js |
| commaMath | 1127 | 17 | — | 0050-number-format.js |
| decSign | 1145 | 1 | — | 0050-number-format.js |
| digitSpaces | 1157 | 27 | — | 0050-number-format.js |
| groupedRun | 1187 | 11 | — | 0050-number-format.js |
| barsProblem | 1201 | 5 | — | 0050-number-format.js |
| formatProblem | 1207 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1257 | 8 | — | 0060-pro.js |
| proOffered | 1265 | 1 | — | 0060-pro.js |
| hasPro | 1266 | 1 | — | 0060-pro.js |
| proGate | 1337 | 6 | — | 0060-pro.js |
| maxPrecision | 1343 | 1 | — | 0060-pro.js |
| try3dLeft | 1353 | 4 | — | 0060-pro.js |
| can3d | 1357 | 1 | — | 0060-pro.js |
| may3d | 1359 | 1 | — | 0060-pro.js |
| open3dOk | 1361 | 6 | — | 0060-pro.js |
| startTry3d | 1367 | 6 | — | 0060-pro.js |
| endTry3d | 1374 | 7 | — | 0060-pro.js |
| showTry3d | 1381 | 1 | — | 0060-pro.js |
| trycadLeft | 1386 | 1 | — | 0060-pro.js |
| trycadMark | 1390 | 1 | — | 0060-pro.js |
| trycadWasOn | 1391 | 1 | — | 0060-pro.js |
| cadOk | 1392 | 12 | — | 0060-pro.js |
| endTrycad | 1404 | 6 | — | 0060-pro.js |
| left3d | 1412 | 6 | — | 0060-pro.js |
| reviewApi | 1442 | 4 | — | 0060-pro.js |
| reviewRec | 1446 | 1 | — | 0060-pro.js |
| installTime | 1454 | 6 | — | 0060-pro.js |
| reviewWhy | 1461 | 22 | — | 0060-pro.js |
| reviewMoment | 1484 | 6 | — | 0060-pro.js |
| askReview | 1490 | 6 | — | 0060-pro.js |
| reviewNote | 1496 | 1 | — | 0060-pro.js |
| noteUse | 1502 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1507 | 9 | — | 0060-pro.js |
| reviewDone | 1517 | 7 | — | 0060-pro.js |
| decimalsOnly | 1531 | 1 | — | 0060-pro.js |
| withFraction | 1533 | 1 | — | 0060-pro.js |
| optsFor | 1534 | 4 | — | 0060-pro.js |
| addNotes | 1541 | 4 | — | 0060-pro.js |
| exactBeside | 1548 | 4 | — | 0060-pro.js |
| plainerForms | 1552 | 18 | — | 0060-pro.js |
| engineOpts | 1570 | 7 | — | 0060-pro.js |
| timeLimit | 1601 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1619 | 14 | — | 0070-history.js |
| histLineCheck | 1661 | 16 | — | 0070-history.js |
| validAnsNo | 1677 | 1 | — | 0070-history.js |
| histNoOf | 1695 | 1 | — | 0070-history.js |
| numberLines | 1698 | 6 | histNo | 0070-history.js |
| ansSkip | 1713 | 1 | — | 0070-history.js |
| setAnsNos | 1722 | 4 | ansNos | 0070-history.js |
| ansOf | 1728 | 13 | — | 0070-history.js |
| ansFollowHistory | 1743 | 9 | — | 0070-history.js |
| ansOfNow | 1753 | 7 | — | 0070-history.js |
| keepAsAns | 1762 | 15 | — | 0070-history.js |
| ansAgain | 1777 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1800 | 6 | — | 0070-history.js |
| ansNowAt | 1807 | 6 | — | 0070-history.js |
| toAsk | 1828 | 1 | — | 0070-history.js |
| askUses | 1829 | 16 | — | 0070-history.js |
| saveHistoryNow | 1846 | 1 | — | 0070-history.js |
| trimHistory | 1849 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1908 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1914 | 1 | — | 0080-elements-1.js |
| histUser | 1915 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1916 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1942 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1957 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1968 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1990 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1996 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2015 | 1 | — | 0080-elements-1.js |
| pinchApply | 2018 | 9 | — | 0080-elements-1.js |
| freezeLong | 2031 | 9 | — | 0080-elements-1.js |
| thawLong | 2040 | 1 | — | 0080-elements-1.js |
| bindPinch | 2041 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2151 | 1 | — | 0080-elements-1.js |
| makeKey | 2190 | 46 | — | 0080-elements-1.js |
| bindPress | 2239 | 25 | — | 0080-elements-1.js |
| openVarPop | 2267 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2279 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2285 | 1 | — | 0080-elements-1.js |
| symPage | 2289 | 23 | — | 0080-elements-1.js |
| symFields | 2313 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2330 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2376 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2399 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2400 | 12 | — | 0080-elements-1.js |
| foldKeys | 2419 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2435 | 35 | — | 0080-elements-1.js |
| setPage | 2470 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2483 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2496 | 9 | — | 0080-elements-1.js |
| progOn | 2516 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2517 | 4 | — | 0080-elements-1.js |
| progType | 2522 | 7 | — | 0080-elements-1.js |
| progInt | 2530 | 5 | — | 0080-elements-1.js |
| progParts | 2535 | 11 | — | 0080-elements-1.js |
| progBand | 2547 | 10 | progEl | 0080-elements-1.js |
| progSave | 2557 | 1 | — | 0080-elements-1.js |
| rpnClean | 2573 | 10 | — | 0080-elements-1.js |
| rpnItem | 2584 | 8 | — | 0080-elements-1.js |
| rpnLine | 2593 | 1 | — | 0080-elements-1.js |
| rpnFill | 2595 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2602 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2609 | 1 | — | 0080-elements-1.js |
| rpnSave | 2611 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2612 | 1 | — | 0080-elements-1.js |
| rpnKey | 2616 | 7 | — | 0080-elements-1.js |
| rpnArg | 2626 | 14 | — | 0080-elements-1.js |
| rpnWork | 2643 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2653 | 1 | — | 0080-elements-1.js |
| rpnTake | 2654 | 16 | — | 0080-elements-1.js |
| rpnOp | 2670 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2695 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2706 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2717 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2723 | 7 | — | 0080-elements-1.js |
| rpnShown | 2734 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2747 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2776 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2779 | 6 | — | 0080-elements-1.js |
| progRefresh | 2786 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2791 | 37 | — | 0080-elements-1.js |
| offerUndo | 2837 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2842 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2860 | 6 | — | 0080-elements-1.js |
| nfOpts | 2870 | 1 | — | 0080-elements-1.js |
| tgt | 2874 | 1 | — | 0080-elements-1.js |
| boxed | 2874 | 1 | — | 0080-elements-1.js |
| targetChanged | 2877 | 1 | — | 0080-elements-1.js |
| boxSelected | 2879 | 1 | — | 0080-elements-1.js |
| stepOver | 2881 | 1 | — | 0080-elements-1.js |
| insert | 2882 | 34 | — | 0080-elements-1.js |
| naturalKey | 2921 | 17 | — | 0080-elements-1.js |
| naturalMove | 2940 | 11 | — | 0080-elements-1.js |
| mlOn | 2959 | 1 | — | 0080-elements-1.js |
| mlSetup | 2970 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3001 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3003 | 1 | — | 0080-elements-1.js |
| mlFromField | 3007 | 22 | — | 0080-elements-1.js |
| mlPlain | 3029 | 5 | — | 0080-elements-1.js |
| mlChanged | 3036 | 9 | — | 0080-elements-1.js |
| mlText | 3045 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3046 | 2 | — | 0080-elements-1.js |
| mlWords | 3049 | 5 | — | 0080-elements-1.js |
| mlInsert | 3055 | 14 | — | 0080-elements-1.js |
| mlAction | 3070 | 8 | — | 0080-elements-1.js |
| action | 3078 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3168 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3287 | 14 | — | 0080-elements-1.js |
| autosize | 3301 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3323 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3330 | 15 | — | 0080-elements-1.js |
| revealX | 3345 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3368 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3403 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3404 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3440 | 1 | — | 0086-key-modes.js |
| kmParen | 3442 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3448 | 5 | — | 0086-key-modes.js |
| kmBuild | 3453 | 12 | — | 0086-key-modes.js |
| firstModes | 3466 | 5 | — | 0086-key-modes.js |
| kmTitle | 3471 | 1 | — | 0086-key-modes.js |
| kmChoose | 3472 | 5 | — | 0086-key-modes.js |
| kmSet | 3477 | 4 | — | 0086-key-modes.js |
| kmSync | 3482 | 23 | — | 0086-key-modes.js |
| kmLeave | 3506 | 1 | — | 0086-key-modes.js |
| focusExpr | 3507 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3521 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3540 | 9 | — | 0090-elements-2.js |
| givenExpr | 3556 | 31 | — | 0090-elements-2.js |
| stopped | 3588 | 1 | — | 0090-elements-2.js |
| partOnly | 3590 | 12 | — | 0090-elements-2.js |
| leftOver | 3603 | 4 | — | 0090-elements-2.js |
| normalizeField | 3607 | 7 | — | 0090-elements-2.js |
| noteField | 3624 | 9 | — | 0090-elements-2.js |
| stepField | 3633 | 13 | — | 0090-elements-2.js |
| syncTyping | 3648 | 1 | — | 0090-elements-2.js |
| exprChanged | 3649 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3670 | 1 | — | 0090-elements-2.js |
| asRead | 3671 | 1 | — | 0090-elements-2.js |
| treeProblem | 3673 | 23 | — | 0090-elements-2.js |
| isOpen | 3697 | 1 | — | 0090-elements-2.js |
| updateMathView | 3701 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3734 | 9 | — | 0090-elements-2.js |
| mathMarks | 3746 | 9 | — | 0090-elements-2.js |
| naturalSource | 3759 | 8 | — | 0090-elements-2.js |
| revealAt | 3767 | 10 | — | 0090-elements-2.js |
| revealIn | 3778 | 5 | — | 0090-elements-2.js |
| inputNotes | 3829 | 72 | — | 0090-elements-2.js |
| withNotes | 3903 | 10 | — | 0090-elements-2.js |
| previewFor | 3915 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3940 | 9 | — | 0090-elements-2.js |
| previewRefs | 3952 | 9 | — | 0090-elements-2.js |
| stopPreview | 3963 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3964 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4003 | 17 | — | 0090-elements-2.js |
| resultOf | 4022 | 1 | — | 0090-elements-2.js |
| shownText | 4023 | 6 | — | 0090-elements-2.js |
| displayResult | 4029 | 7 | — | 0090-elements-2.js |
| typedAgain | 4040 | 5 | — | 0090-elements-2.js |
| copyResultText | 4045 | 5 | — | 0090-elements-2.js |
| latexOf | 4053 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4087 | 20 | — | 0090-elements-2.js |
| ungroupText | 4109 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4115 | 4 | — | 0090-elements-2.js |
| resultText | 4119 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4130 | 40 | — | 0090-elements-2.js |
| supText | 4183 | 1 | — | 0090-elements-2.js |
| topApprox | 4185 | 13 | — | 0090-elements-2.js |
| answerWords | 4201 | 6 | — | 0090-elements-2.js |
| resultLines | 4208 | 7 | — | 0090-elements-2.js |
| hasUnits | 4216 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4224 | 7 | — | 0090-elements-2.js |
| numberNodes | 4234 | 41 | — | 0090-elements-2.js |
| plainInto | 4276 | 14 | — | 0090-elements-2.js |
| groupText | 4296 | 14 | — | 0090-elements-2.js |
| mathWords | 4314 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4378 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4409 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4446 | 7 | — | 0090-elements-2.js |
| showResult | 4453 | 20 | — | 0090-elements-2.js |
| showReply | 4473 | 1 | — | 0090-elements-2.js |
| fitLines | 4476 | 34 | — | 0090-elements-2.js |
| isMathWord | 4513 | 1 | — | 0090-elements-2.js |
| mathResult | 4516 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4727 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4728 | 6 | — | 0090-elements-2.js |
| argName | 4814 | 8 | — | 0090-elements-2.js |
| argNames | 4822 | 1 | — | 0090-elements-2.js |
| kindText | 4823 | 7 | — | 0090-elements-2.js |
| localMessage | 4832 | 16 | — | 0090-elements-2.js |
| sayable | 4856 | 1 | — | 0090-elements-2.js |
| POLE | 4857 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4858 | 1 | — | 0090-elements-2.js |
| typedCall | 4860 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4864 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4875 | 1 | — | 0100-giac-1.js |
| casKind | 4879 | 4 | — | 0100-giac-1.js |
| lateReply | 4883 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4885 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4898 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4899 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4909 | 7 | — | 0100-giac-1.js |
| casHint | 4917 | 13 | — | 0100-giac-1.js |
| casLoad | 4933 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4937 | 9 | — | 0100-giac-1.js |
| casFailText | 4948 | 1 | — | 0100-giac-1.js |
| casPlain | 4955 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4956 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4961 | 6 | — | 0100-giac-1.js |
| casChecks | 4970 | 1 | — | 0100-giac-1.js |
| casSame | 4971 | 1 | — | 0100-giac-1.js |
| casClose | 4971 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4972 | 1 | — | 0100-giac-1.js |
| casCheck | 4972 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4979 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5009 | 21 | — | 0100-giac-1.js |
| casAngled | 5035 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5041 | 16 | — | 0100-giac-1.js |
| casSigned | 5060 | 9 | — | 0100-giac-1.js |
| casTry | 5070 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5218 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5241 | 64 | — | 0100-giac-1.js |
| whyNone | 5306 | 6 | — | 0100-giac-1.js |
| topArgs | 5313 | 10 | — | 0100-giac-1.js |
| orderNote | 5325 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5328 | 1 | — | 0100-giac-1.js |
| engineForm | 5329 | 1 | — | 0100-giac-1.js |
| exactAgain | 5340 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5351 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5389 | 15 | — | 0100-giac-1.js |
| quantityName | 5404 | 1 | — | 0100-giac-1.js |
| dimText | 5406 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5418 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5428 | 11 | — | 0100-giac-1.js |
| targetOf | 5440 | 19 | — | 0100-giac-1.js |
| dimSum | 5460 | 1 | — | 0100-giac-1.js |
| powersOf | 5461 | 1 | — | 0100-giac-1.js |
| sourceOf | 5463 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5482 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5483 | 1 | — | 0100-giac-1.js |
| otherKind | 5484 | 1 | — | 0100-giac-1.js |
| nearKind | 5487 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5543 | 25 | — | 0100-giac-1.js |
| showPreview | 5576 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5588 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5589 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5590 | 39 | — | 0100-giac-1.js |
| inchHint | 5632 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5646 | 1 | — | 0100-giac-1.js |
| symbolNote | 5649 | 21 | — | 0100-giac-1.js |
| inNote | 5671 | 4 | — | 0100-giac-1.js |
| inchNote | 5675 | 10 | — | 0100-giac-1.js |
| cutMessage | 5686 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5708 | 1 | — | 0100-giac-1.js |
| fieldStep | 5709 | 1 | — | 0100-giac-1.js |
| later | 5710 | 1 | — | 0100-giac-1.js |
| waits | 5711 | 1 | — | 0100-giac-1.js |
| commit | 5732 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5751 | 7 | — | 0100-giac-1.js |
| exactCame | 5761 | 3 | — | 0100-giac-1.js |
| commitWork | 5764 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6049 | 1 | — | 0100-giac-1.js |
| keptStale | 6050 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6054 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6058 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6068 | 12 | — | 0100-giac-1.js |
| keepLine | 6080 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6121 | 20 | — | 0100-giac-1.js |
| releaseKept | 6143 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6175 | 1 | — | 0100-giac-1.js |
| keptCut | 6182 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6233 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6258 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6291 | 16 | — | 0100-giac-1.js |
| definitionKept | 6309 | 23 | — | 0100-giac-1.js |
| definitionMade | 6332 | 11 | — | 0100-giac-1.js |
| setInput | 6343 | 12 | — | 0100-giac-1.js |
| hasAns | 6361 | 1 | — | 0110-giac-2.js |
| ansResolved | 6362 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6383 | 7 | — | 0110-giac-2.js |
| announce | 6415 | 7 | — | 0110-giac-2.js |
| formBoxes | 6448 | 1 | — | 0110-giac-2.js |
| cfRow | 6450 | 1 | — | 0110-giac-2.js |
| cfCol | 6451 | 1 | — | 0110-giac-2.js |
| cfOp | 6452 | 1 | — | 0110-giac-2.js |
| cfBig | 6453 | 1 | — | 0110-giac-2.js |
| cfT | 6454 | 1 | — | 0110-giac-2.js |
| cfLbl | 6455 | 1 | — | 0110-giac-2.js |
| textWidth | 6555 | 1 | — | 0110-giac-2.js |
| cfTeX | 6557 | 1 | — | 0110-giac-2.js |
| renderTeX | 6558 | 4 | — | 0110-giac-2.js |
| scanBox | 6566 | 11 | — | 0110-giac-2.js |
| boxText | 6578 | 5 | — | 0110-giac-2.js |
| asUnknown | 6586 | 5 | — | 0110-giac-2.js |
| formUnknown | 6594 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6596 | 9 | — | 0110-giac-2.js |
| formVar | 6606 | 5 | — | 0110-giac-2.js |
| formValue | 6611 | 10 | — | 0110-giac-2.js |
| eqNames | 6622 | 4 | — | 0110-giac-2.js |
| countEq | 6626 | 1 | — | 0110-giac-2.js |
| formProblems | 6628 | 36 | — | 0110-giac-2.js |
| formMissing | 6665 | 9 | — | 0110-giac-2.js |
| openForm | 6675 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6798 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6860 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6884 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6934 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6938 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6973 | 7 | — | 0110-giac-2.js |
| showCellPos | 6980 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6985 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7014 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7024 | 1 | — | 0110-giac-2.js |
| buildEquations | 7025 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7059 | 2 | — | 0110-giac-2.js |
| removeEquation | 7061 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7072 | 6 | — | 0110-giac-2.js |
| eqSide | 7079 | 5 | — | 0110-giac-2.js |
| solveExpr | 7084 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7098 | 4 | — | 0110-giac-2.js |
| closeForm | 7102 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7114 | 4 | — | 0110-giac-2.js |
| focusBox | 7121 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7130 | 11 | — | 0110-giac-2.js |
| formEnter | 7144 | 17 | — | 0110-giac-2.js |
| formChanged | 7161 | 68 | — | 0110-giac-2.js |
| revealResult | 7233 | 14 | — | 0110-giac-2.js |
| formInsert | 7248 | 17 | — | 0110-giac-2.js |
| formCalculate | 7265 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7298 | 8 | — | 0110-giac-2.js |
| formRestore | 7306 | 8 | — | 0110-giac-2.js |
| formRemember | 7315 | 19 | — | 0110-giac-2.js |
| keepDraft | 7337 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7342 | 5 | — | 0110-giac-2.js |
| formStep | 7348 | 14 | — | 0110-giac-2.js |
| formClear | 7362 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7373 | 23 | — | 0110-giac-2.js |
| matrixCells | 7397 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7407 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7420 | 8 | — | 0110-giac-2.js |
| tableIn | 7437 | 18 | — | 0110-giac-2.js |
| splitRow | 7455 | 1 | — | 0110-giac-2.js |
| pasteValue | 7471 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7479 | 10 | — | 0110-giac-2.js |
| pastedValues | 7490 | 7 | — | 0110-giac-2.js |
| pastedCells | 7498 | 8 | — | 0110-giac-2.js |
| pasteText | 7508 | 6 | — | 0110-giac-2.js |
| clipApi | 7517 | 1 | — | 0110-giac-2.js |
| clipShow | 7520 | 4 | — | 0110-giac-2.js |
| clipLook | 7524 | 8 | — | 0110-giac-2.js |
| clipPaste | 7532 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7545 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7614 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7623 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7652 | 27 | — | 0110-giac-2.js |
| parseBlock | 7680 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7694 | 21 | — | 0110-giac-2.js |
| formPaste | 7715 | 28 | — | 0110-giac-2.js |
| splitTop | 7745 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7756 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7799 | 9 | — | 0110-giac-2.js |
| hasX | 7814 | 1 | — | 0110-giac-2.js |
| r6 | 7815 | 1 | — | 0110-giac-2.js |
| eqVars | 7816 | 4 | — | 0110-giac-2.js |
| formGraphable | 7820 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7840 | 12 | — | 0110-giac-2.js |
| around | 7852 | 1 | — | 0110-giac-2.js |
| pairText | 7853 | 1 | — | 0110-giac-2.js |
| formGraph | 7854 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7938 | 11 | — | 0120-giac-3.js |
| plotSystem | 7950 | 15 | — | 0120-giac-3.js |
| matrixRows | 7976 | 15 | — | 0120-giac-3.js |
| graphRoute | 7991 | 39 | — | 0120-giac-3.js |
| graphOf | 8030 | 23 | — | 0120-giac-3.js |
| graphLabel | 8054 | 2 | — | 0120-giac-3.js |
| plottable | 8061 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8070 | 1 | — | 0120-giac-3.js |
| beforeClose | 8072 | 4 | — | 0120-giac-3.js |
| selectBox | 8078 | 17 | — | 0120-giac-3.js |
| firstPart | 8097 | 1 | — | 0120-giac-3.js |
| referenceParts | 8111 | 1 | — | 0120-giac-3.js |
| referenceText | 8112 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8113 | 1 | — | 0120-giac-3.js |
| lineRefs | 8115 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8116 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8143 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8165 | 1 | — | 0120-giac-3.js |
| asValue | 8168 | 1 | — | 0120-giac-3.js |
| refsPut | 8170 | 23 | — | 0120-giac-3.js |
| putAns | 8199 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8210 | 1 | — | 0120-giac-3.js |
| isOwnName | 8221 | 1 | — | 0120-giac-3.js |
| ansApart | 8222 | 1 | — | 0120-giac-3.js |
| ansFixed | 8223 | 12 | — | 0120-giac-3.js |
| ansNot | 8235 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8249 | 1 | — | 0120-giac-3.js |
| hasConstant | 8282 | 4 | — | 0120-giac-3.js |
| rowValue | 8287 | 9 | — | 0120-giac-3.js |
| insertText | 8300 | 1 | — | 0120-giac-3.js |
| wrapValue | 8301 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8304 | 7 | — | 0120-giac-3.js |
| roundHowText | 8312 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8318 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8324 | 1 | — | 0120-giac-3.js |
| sureZeros | 8329 | 5 | — | 0120-giac-3.js |
| farFrom | 8335 | 8 | — | 0120-giac-3.js |
| halfUlp | 8344 | 1 | — | 0120-giac-3.js |
| keptValue | 8352 | 10 | — | 0120-giac-3.js |
| applyUnc | 8364 | 1 | — | 0120-giac-3.js |
| settlePM | 8369 | 1 | — | 0120-giac-3.js |
| settleUnc | 8374 | 23 | — | 0120-giac-3.js |
| pmRight | 8414 | 1 | — | 0120-giac-3.js |
| lossKind | 8415 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8430 | 1 | — | 0120-giac-3.js |
| lossFound | 8434 | 18 | — | 0120-giac-3.js |
| settleLoss | 8454 | 35 | — | 0120-giac-3.js |
| lossPreview | 8491 | 6 | — | 0120-giac-3.js |
| decParts | 8499 | 1 | — | 0120-giac-3.js |
| sigDigits | 8501 | 1 | — | 0120-giac-3.js |
| roundSig | 8503 | 1 | — | 0120-giac-3.js |
| decAgree | 8505 | 1 | — | 0120-giac-3.js |
| curPrecision | 8507 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8511 | 1 | — | 0120-giac-3.js |
| ansBack | 8527 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8545 | 1 | — | 0120-giac-3.js |
| bigGet | 8551 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8554 | 1 | — | 0120-giac-3.js |
| bigTried | 8555 | 1 | — | 0120-giac-3.js |
| hpGet | 8556 | 1 | — | 0120-giac-3.js |
| selUnc | 8560 | 5 | — | 0120-giac-3.js |
| lineUsable | 8566 | 1 | — | 0120-giac-3.js |
| refApprox | 8568 | 7 | — | 0120-giac-3.js |
| refineRefs | 8579 | 36 | — | 0120-giac-3.js |
| askExact | 8625 | 8 | — | 0120-giac-3.js |
| askValue | 8633 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8647 | 23 | — | 0120-giac-3.js |
| knowSure | 8672 | 26 | — | 0120-giac-3.js |
| sureRefs | 8699 | 6 | — | 0120-giac-3.js |
| lineAgain | 8710 | 1 | — | 0120-giac-3.js |
| ungrouped | 8711 | 1 | — | 0120-giac-3.js |
| bigExact | 8712 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8753 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8765 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8771 | 4 | — | 0120-giac-3.js |
| insertResult | 8776 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8815 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8824 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8826 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8832 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8833 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8841 | 1 | — | 0120-giac-3.js |
| renderHistory | 8849 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8888 | 4 | — | 0120-giac-3.js |
| drawOlder | 8892 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8907 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8911 | 12 | — | 0120-giac-3.js |
| historyItem | 8924 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8987 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9013 | 16 | — | 0120-giac-3.js |
| oneItems | 9036 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9037 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9038 | 11 | — | 0120-giac-3.js |
| oneLines | 9049 | 14 | — | 0120-giac-3.js |
| edgeFade | 9065 | 6 | — | 0120-giac-3.js |
| fadeSel | 9075 | 1 | — | 0120-giac-3.js |
| fadesIn | 9076 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9089 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9101 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9132 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9184 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9185 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9193 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9228 | 1 | — | 0120-giac-3.js |
| historyMenu | 9229 | 93 | — | 0120-giac-3.js |
| functionOfX | 9325 | 8 | — | 0120-giac-3.js |
| outerParens | 9334 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9353 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9412 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9422 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9432 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9445 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9450 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9462 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9464 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9477 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9480 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9500 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9506 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9507 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9514 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9544 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9545 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9549 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9567 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9685 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9733 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9924 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9986 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10021 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10042 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11156 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11170 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11173 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11179 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11180 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11197 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11202 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11214 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11224 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11286 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11326 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11459 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11501 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11508 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11509 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11521 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11522 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11523 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11524 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11530 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11556 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11570 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11577 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11593 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11662 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11704 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11713 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11722 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11731 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11741 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11757 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11765 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11771 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11787 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11792 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11804 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11805 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11807 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11810 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11816 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11829 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11830 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11832 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11839 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11857 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11868 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11873 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11894 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11904 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11914 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11921 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11929 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11930 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11979 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11983 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11993 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12042 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12060 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12061 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12062 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12063 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12066 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12071 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12078 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12081 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12094 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12096 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12107 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12115 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12143 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12145 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12159 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12175 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12209 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12223 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12230 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12231 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12243 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12248 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12410 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12420 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12438 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12447 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12468 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12474 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12495 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12501 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12511 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12526 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12558 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12563 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12602 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12632 | 4 | — | 0150-a-line-of-the.js |
| layers | 12636 | 17 | — | 0150-a-line-of-the.js |
| panel | 12655 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12700 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12775 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12783 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12800 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12851 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12881 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12908 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12913 | 14 | — | 0160-examples.js |
| runStarter | 12927 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12937 | 1 | — | 0160-examples.js |
| useExample | 13079 | 4 | — | 0160-examples.js |
| openExamples | 13083 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13119 | 8 | — | 0170-catalogs.js |
| readCatalog | 13127 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13192 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13200 | 7 | — | 0170-catalogs.js |
| catName | 13248 | 1 | — | 0170-catalogs.js |
| openCatalog | 13418 | 68 | — | 0170-catalogs.js |
| localName | 13491 | 8 | — | 0170-catalogs.js |
| catalogRow | 13499 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13539 | 6 | — | 0170-catalogs.js |
| argSep | 13547 | 1 | — | 0170-catalogs.js |
| syntaxText | 13548 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13559 | 4 | — | 0170-catalogs.js |
| useItem | 13563 | 5 | — | 0170-catalogs.js |
| unitText | 13606 | 5 | — | 0170-catalogs.js |
| loadSugData | 13611 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13618 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13646 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13662 | 15 | — | 0170-catalogs.js |
| unitsIn | 13679 | 14 | — | 0170-catalogs.js |
| unitNote | 13693 | 1 | — | 0170-catalogs.js |
| conversionChips | 13723 | 13 | — | 0170-catalogs.js |
| nameChips | 13738 | 40 | — | 0170-catalogs.js |
| unitCategory | 13779 | 4 | — | 0170-catalogs.js |
| showSuggest | 13783 | 11 | — | 0170-catalogs.js |
| applySuggest | 13795 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13822 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13864 | 62 | — | 0170-catalogs.js |
| argContext | 13932 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13950 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13987 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14019 | 1 | — | 0180-plot.js |
| topParts | 14021 | 12 | — | 0180-plot.js |
| topEquals | 14034 | 9 | — | 0180-plot.js |
| polarText | 14044 | 1 | — | 0180-plot.js |
| lineItems | 14046 | 28 | — | 0180-plot.js |
| equal2dKey | 14078 | 1 | — | 0180-plot.js |
| equal2dFor | 14079 | 9 | — | 0180-plot.js |
| plotItems | 14088 | 7 | — | 0180-plot.js |
| itemDefines | 14098 | 1 | — | 0180-plot.js |
| boxKind | 14113 | 1 | — | 0180-plot.js |
| tRange | 14115 | 1 | — | 0180-plot.js |
| sampleCurve | 14117 | 28 | — | 0180-plot.js |
| marchCells | 14147 | 48 | — | 0180-plot.js |
| gridAxis | 14195 | 1 | — | 0180-plot.js |
| computeImplicit | 14197 | 50 | — | 0180-plot.js |
| implicitWindow | 14248 | 8 | — | 0180-plot.js |
| shownExpr | 14259 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14271 | 1 | — | 0190-sliders.js |
| fkLetters | 14274 | 4 | — | 0190-sliders.js |
| sliderLetters | 14278 | 10 | — | 0190-sliders.js |
| withSliders | 14289 | 4 | — | 0190-sliders.js |
| sliderOf | 14296 | 9 | — | 0190-sliders.js |
| sliderSet | 14305 | 5 | — | 0190-sliders.js |
| sliderValues | 14310 | 5 | — | 0190-sliders.js |
| sliderShown | 14315 | 1 | — | 0190-sliders.js |
| sliderBox | 14318 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14446 | 22 | — | 0190-sliders.js |
| sliderGif | 14470 | 39 | — | 0190-sliders.js |
| frameWithBand | 14510 | 12 | — | 0190-sliders.js |
| closedCurve | 14524 | 6 | — | 0190-sliders.js |
| selfCrossings | 14536 | 35 | — | 0190-sliders.js |
| crossesItself | 14571 | 40 | — | 0190-sliders.js |
| polarCover | 14620 | 42 | — | 0190-sliders.js |
| overlapShare | 14662 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14702 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14733 | 1 | — | 0190-sliders.js |
| curveValue | 14734 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14755 | 23 | — | 0190-sliders.js |
| computeCurves | 14778 | 12 | — | 0190-sliders.js |
| curvesBox | 14791 | 8 | — | 0190-sliders.js |
| drawCurves | 14799 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14819 | 10 | — | 0190-sliders.js |
| openPlot | 14829 | 213 | — | 0190-sliders.js |
| openPlotWith | 15050 | 30 | — | 0190-sliders.js |
| askEngine | 15085 | 4 | — | 0190-sliders.js |
| askNumber | 15094 | 4 | — | 0190-sliders.js |
| askText | 15100 | 1 | — | 0190-sliders.js |
| withoutC | 15104 | 8 | — | 0190-sliders.js |
| applyPending | 15113 | 45 | — | 0190-sliders.js |
| compute | 15158 | 98 | — | 0190-sliders.js |
| autoView | 15256 | 50 | — | 0190-sliders.js |
| ctlRoom | 15307 | 4 | — | 0190-sliders.js |
| withoutRoom | 15312 | 5 | — | 0190-sliders.js |
| gifRoom | 15318 | 5 | — | 0190-sliders.js |
| niceStep | 15323 | 6 | — | 0190-sliders.js |
| fmt | 15330 | 7 | — | 0190-sliders.js |
| gridValues | 15339 | 8 | — | 0190-sliders.js |
| viewOk | 15348 | 4 | — | 0190-sliders.js |
| draw | 15352 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15463 | 27 | — | 0190-sliders.js |
| shortValue | 15492 | 10 | — | 0190-sliders.js |
| zoom | 15502 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15533 | 134 | — | 0190-sliders.js |
| showPoint | 15667 | 22 | — | 0190-sliders.js |
| setItems | 15690 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15722 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15770 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15771 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15776 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15792 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15796 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15797 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15812 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15841 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15855 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15880 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15942 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15947 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15948 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15950 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15954 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15966 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15980 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15986 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15995 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16021 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16039 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16063 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16075 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16084 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16087 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16089 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16097 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16117 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16140 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16148 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16150 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16164 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16192 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16198 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16213 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16221 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16223 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16243 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16266 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16272 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16279 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16301 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16332 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16338 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16348 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16380 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16400 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16402 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16412 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16430 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16438 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16445 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16462 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16474 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16487 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16489 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16494 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16500 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16501 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16503 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16504 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16511 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16521 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16529 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16581 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16586 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16594 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16609 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16641 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16710 | 65 | — | 0230-area.js |
| syncAreaBox | 16776 | 8 | — | 0230-area.js |
| setAreaOpen | 16786 | 11 | — | 0230-area.js |
| revToggled | 16799 | 11 | — | 0230-area.js |
| revFailed | 16818 | 6 | — | 0230-area.js |
| revLit | 16824 | 1 | — | 0230-area.js |
| revTo3d | 16825 | 25 | — | 0230-area.js |
| revHint | 16852 | 13 | — | 0230-area.js |
| revReady | 16867 | 7 | — | 0230-area.js |
| buildShapes | 16878 | 27 | — | 0230-area.js |
| buildShapes2d | 16905 | 1 | — | 0230-area.js |
| drawShape2d | 16908 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16920 | 23 | — | 0230-area.js |
| areaG | 16943 | 1 | — | 0230-area.js |
| areaTyped | 16947 | 1 | — | 0230-area.js |
| areaPairChanged | 16948 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17020 | 16 | — | 0230-area.js |
| findCrossings | 17040 | 44 | — | 0230-area.js |
| crossingsOver | 17087 | 12 | — | 0230-area.js |
| niceNumber | 17101 | 14 | — | 0230-area.js |
| short | 17115 | 1 | — | 0230-area.js |
| splitRoots | 17117 | 8 | — | 0230-area.js |
| computeArea | 17128 | 12 | — | 0230-area.js |
| areaNotDrawn | 17141 | 10 | — | 0230-area.js |
| areaKey | 17152 | 4 | — | 0230-area.js |
| showAreaMode | 17156 | 7 | — | 0230-area.js |
| setAreaMode | 17163 | 11 | — | 0230-area.js |
| revealArea | 17175 | 9 | — | 0230-area.js |
| computeAreaOnly | 17185 | 95 | — | 0230-area.js |
| seriesY | 17282 | 11 | — | 0230-area.js |
| drawArea | 17293 | 88 | — | 0230-area.js |
| fmtK | 17382 | 5 | — | 0230-area.js |
| revState | 17388 | 4 | — | 0230-area.js |
| revUndoable | 17392 | 12 | — | 0230-area.js |
| revRestore | 17404 | 7 | — | 0230-area.js |
| revOpen | 17412 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17431 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17432 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17434 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17439 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17451 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17454 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17467 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17482 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17531 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17538 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17545 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17556 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17579 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17600 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17614 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17624 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17628 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17683 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17685 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17831 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17858 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17949 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18095 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18127 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18140 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18156 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18157 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18159 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18171 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18184 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18191 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18195 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18206 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18412 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18429 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18595 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18613 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18616 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18640 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18660 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18667 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18692 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18705 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18771 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18884 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18919 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18932 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18962 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18984 | 1 | — | 0260-volume.js |
| shapeTo3d | 18986 | 7 | — | 0260-volume.js |
| buildVolume3d | 18993 | 146 | — | 0260-volume.js |
| volumeAuto | 19141 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19153 | 7 | — | 0260-volume.js |
| drawSphere | 19162 | 26 | — | 0260-volume.js |
| clearVolume | 19189 | 8 | — | 0260-volume.js |
| setVolumeShade | 19199 | 15 | — | 0260-volume.js |
| solidNow | 19222 | 7 | — | 0260-volume.js |
| showSolidValues | 19229 | 17 | — | 0260-volume.js |
| solidRefresh | 19247 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19252 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19259 | 30 | — | 0260-volume.js |
| volumeSetup | 19290 | 10 | — | 0260-volume.js |
| realRegion | 19310 | 10 | — | 0260-volume.js |
| findRealRegion | 19320 | 58 | — | 0260-volume.js |
| signChanges | 19379 | 9 | — | 0260-volume.js |
| polar | 19388 | 1 | — | 0260-volume.js |
| regionExpr | 19391 | 6 | — | 0260-volume.js |
| regionNumeric | 19399 | 10 | — | 0260-volume.js |
| regionDigits | 19410 | 1 | — | 0260-volume.js |
| regionExact | 19416 | 1 | — | 0260-volume.js |
| regionIntegral | 19419 | 8 | — | 0260-volume.js |
| aboutValue | 19428 | 1 | — | 0260-volume.js |
| computeVolume | 19431 | 32 | — | 0260-volume.js |
| encOffer | 19466 | 9 | — | 0260-volume.js |
| computeSurface | 19477 | 71 | — | 0260-volume.js |
| encD | 19571 | 1 | — | 0260-volume.js |
| encGrid | 19573 | 5 | — | 0260-volume.js |
| encParts | 19579 | 22 | — | 0260-volume.js |
| encEdge | 19603 | 14 | — | 0260-volume.js |
| nearSimples | 19618 | 12 | — | 0260-volume.js |
| nearSimple | 19630 | 1 | — | 0260-volume.js |
| shiftSq | 19632 | 1 | — | 0260-volume.js |
| encValues | 19634 | 1 | — | 0260-volume.js |
| encRound | 19636 | 39 | — | 0260-volume.js |
| encRect | 19677 | 33 | — | 0260-volume.js |
| encSum | 19712 | 28 | — | 0260-volume.js |
| encNumeric | 19742 | 6 | — | 0260-volume.js |
| encText | 19749 | 12 | — | 0260-volume.js |
| encExpr | 19763 | 13 | — | 0260-volume.js |
| encIntegral | 19778 | 20 | — | 0260-volume.js |
| encRegion | 19801 | 34 | — | 0260-volume.js |
| computeEnclosed | 19836 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19926 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19927 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19940 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19952 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19973 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19975 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20075 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20148 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20165 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20165 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20167 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20175 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20190 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20198 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20204 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20239 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20249 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20261 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20345 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20351 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20360 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20439 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20441 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20450 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20475 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20506 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20572 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20592 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20605 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20616 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20617 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20623 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20685 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20686 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20723 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20737 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20738 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20744 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20768 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20777 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20812 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20819 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20822 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20829 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20847 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20854 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20882 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20889 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20894 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20895 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21085 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21098 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21148 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21156 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21172 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21206 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21224 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21225 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21232 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21238 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21250 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21255 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21270 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21289 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21310 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21360 | 10 | — | 0290-3d-plot-1.js |
| labText | 21371 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21374 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21375 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21386 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21401 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21406 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21425 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21440 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21469 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21471 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21473 | 1 | — | 0290-3d-plot-1.js |
| digits | 21475 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21485 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21489 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21496 | 29 | — | 0290-3d-plot-1.js |
| digText | 21526 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21535 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21537 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21539 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21543 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21555 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21635 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21644 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21660 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21667 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21840 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21867 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21896 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21917 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21929 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21942 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21955 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22013 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22016 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22045 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22123 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22154 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22195 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22240 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22247 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22253 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22262 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22267 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22273 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22274 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22275 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22279 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22280 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22281 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22289 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22341 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22365 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22422 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22452 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22485 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22509 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22516 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22575 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22582 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22793 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22812 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22855 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22858 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22859 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22861 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22865 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22871 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22986 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23035 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23055 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23190 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23203 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23260 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23381 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23546 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23589 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23790 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23811 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23813 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23824 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23843 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23874 | 1 | — | 0310-3d-plot-3.js |
| pp | 23876 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23879 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23886 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23896 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23903 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23941 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23981 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23989 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23996 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24026 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24028 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24035 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24052 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24066 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24141 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24256 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24326 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24355 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24408 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24433 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24492 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24504 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24756 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24760 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25547 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25560 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25581 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25612 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25832 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25833 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25835 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25844 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25845 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25847 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25850 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25851 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25857 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25868 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25869 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25882 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25915 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25929 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25949 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25972 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25996 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26016 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26033 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26038 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26044 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26058 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26059 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26076 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26102 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26116 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26140 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26153 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26180 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26723 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26729 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26733 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26734 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26735 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26741 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26760 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26818 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26822 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26828 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26836 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26849 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27054 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27111 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27114 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27117 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27118 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27119 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27145 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27152 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27164 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27173 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27193 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27216 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27222 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27226 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27245 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27283 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27327 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27361 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27363 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27364 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27370 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27372 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27384 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27397 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27409 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27420 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27439 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27452 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27474 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27481 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27493 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27498 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27543 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27571 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27586 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27634 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27882 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27907 | 14 | — | 0380-user-definitions.js |
| noteNames | 27922 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27941 | 8 | — | 0380-user-definitions.js |
| noArgument | 27950 | 1 | — | 0380-user-definitions.js |
| savedForm | 27952 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27957 | 30 | — | 0380-user-definitions.js |
| renameDef | 27991 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28002 | 5 | — | 0380-user-definitions.js |
| defsNow | 28040 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28046 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28062 | 1 | — | 0380-user-definitions.js |
| openDefs | 28063 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28218 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28226 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28245 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28273 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28283 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28284 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28293 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28304 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28314 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28358 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28379 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28391 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28404 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28417 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28418 | 28 | — | 0400-history-search-selection.js |
| selKey | 28451 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28452 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28476 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28501 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28509 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28538 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28546 | 12 | — | 0400-history-search-selection.js |
| selMore | 28558 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28631 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28636 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28648 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28649 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28665 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28674 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28704 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28718 | 7 | — | 0410-memory-keys.js |
| showMemory | 28725 | 10 | — | 0410-memory-keys.js |
| memOp | 28741 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28760 | 1 | — | 0410-memory-keys.js |
| memRecall | 28769 | 3 | — | 0410-memory-keys.js |
| memAdd | 28774 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28844 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28858 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28875 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28880 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28897 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28907 | 5 | — | 0420-what-is-new.js |
| CARDS | 28914 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28922 | 5 | — | 0420-what-is-new.js |
| closeNews | 28929 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28930 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28974 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28997 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28998 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29001 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29012 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29014 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29043 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29053 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29058 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29067 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29117 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29119 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29135 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29145 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29155 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29163 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29165 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29186 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29208 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29226 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29235 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29252 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29255 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29261 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29270 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29280 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29291 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29316 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29320 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29327 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29348 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29349 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29363 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29369 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29375 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29390 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29494 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29501 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29529 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29535 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29544 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29551 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29558 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29560 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29566 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29571 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29576 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29577 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29578 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29587 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29592 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29603 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29610 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29634 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29637 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29654 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29685 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29692 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29695 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29698 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29702 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29713 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29732 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29954 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29971 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29973 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29981 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29985 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29992 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30001 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30008 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30015 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30038 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30039 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30043 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30055 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30069 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30131 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30164 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30251 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30264 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30301 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30303 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30305 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30308 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30315 | 1 | — | 0440-everyday-calculations.js |
| grown | 30318 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30320 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30399 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30401 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30440 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30447 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30456 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30463 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30463 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30467 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30471 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30484 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30488 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30493 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30552 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30562 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30572 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30670 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30744 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30793 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30870 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30914 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30924 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30984 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30993 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31015 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31017 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31021 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31067 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31082 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31086 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31092 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31098 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31145 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31161 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31163 | 5 | — | 0460-statistics-1.js |
| statNum | 31169 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31184 | 5 | — | 0460-statistics-1.js |
| statVal | 31193 | 4 | — | 0460-statistics-1.js |
| statPlain | 31205 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31216 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31228 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31240 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31253 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31260 | 4 | — | 0460-statistics-1.js |
| statMedian | 31270 | 1 | — | 0460-statistics-1.js |
| statSum | 31274 | 5 | — | 0460-statistics-1.js |
| statOne | 31280 | 17 | — | 0460-statistics-1.js |
| allSame | 31300 | 1 | — | 0460-statistics-1.js |
| statLine | 31303 | 17 | — | 0460-statistics-1.js |
| statR2 | 31322 | 10 | — | 0460-statistics-1.js |
| statModels | 31333 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31450 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31464 | 1 | — | 0460-statistics-1.js |
| notePut | 31465 | 1 | — | 0460-statistics-1.js |
| noteSum | 31466 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31467 | 21 | — | 0460-statistics-1.js |
| slipKey | 31516 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31518 | 155 | — | 0460-statistics-1.js |
| importDecode | 31688 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31706 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31727 | 7 | — | 0460-statistics-1.js |
| importParse | 31735 | 33 | — | 0460-statistics-1.js |
| importFailText | 31768 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31781 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31796 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31872 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31896 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31902 | 2 | — | 0460-statistics-1.js |
| noteWord | 31906 | 1 | — | 0460-statistics-1.js |
| noteUses | 31908 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31922 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32611 | 9 | — | 0470-statistics-2.js |
| DISTS | 32621 | 7 | — | 0470-statistics-2.js |
| distCheck | 32630 | 7 | — | 0470-statistics-2.js |
| distPdf | 32638 | 14 | — | 0470-statistics-2.js |
| distMoments | 32673 | 7 | — | 0470-statistics-2.js |
| distRange | 32680 | 8 | — | 0470-statistics-2.js |
| distExpr | 32694 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32711 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32754 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32782 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32798 | 8 | — | 0470-statistics-2.js |
| tickNum | 32806 | 1 | — | 0470-statistics-2.js |
| binStep | 32810 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32821 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32823 | 1 | — | 0470-statistics-2.js |
| statsNow | 32829 | 1 | — | 0470-statistics-2.js |
| statsWith | 32836 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32848 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32871 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32885 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33636 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33642 | 5 | — | 0470-statistics-2.js |
| unitKind | 33660 | 1 | — | 0470-statistics-2.js |
| convUnits | 33663 | 1 | — | 0470-statistics-2.js |
| unitShort | 33665 | 1 | — | 0470-statistics-2.js |
| unitName | 33667 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33669 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33670 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33672 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33674 | 4 | — | 0470-statistics-2.js |
| plainText | 33684 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33686 | 6 | — | 0470-statistics-2.js |
| currencySign | 33693 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33700 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33702 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33705 | 1 | — | 0470-statistics-2.js |
| unitParts | 33707 | 13 | — | 0470-statistics-2.js |
| unitWords | 33721 | 1 | — | 0470-statistics-2.js |
| unitFind | 33723 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33745 | 33 | — | 0470-statistics-2.js |
| openConverter | 33780 | 5 | — | 0470-statistics-2.js |
| convertPane | 33792 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33799 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34260 | 1 | — | 0480-tools-1.js |
| toolMatches | 34261 | 6 | — | 0480-tools-1.js |
| toolTexts | 34272 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34285 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34294 | 4 | — | 0480-tools-1.js |
| toolMoment | 34303 | 1 | — | 0480-tools-1.js |
| toolCopy | 34304 | 1 | — | 0480-tools-1.js |
| toolKeep | 34305 | 1 | — | 0480-tools-1.js |
| toolMemo | 34307 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34308 | 1 | — | 0480-tools-1.js |
| itApi | 34309 | 8 | — | 0480-tools-1.js |
| loadCAD | 34318 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34324 | 4 | — | 0480-tools-1.js |
| cadApi | 34328 | 12 | — | 0480-tools-1.js |
| openCAD | 34340 | 4 | — | 0480-tools-1.js |
| pickCad | 34346 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34371 | 8 | — | 0480-tools-1.js |
| cadArrived | 34379 | 26 | — | 0480-tools-1.js |
| loadAR | 34406 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34409 | 4 | — | 0480-tools-1.js |
| arApi | 34415 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34422 | 3 | — | 0480-tools-1.js |
| loadTech | 34428 | 4 | — | 0480-tools-1.js |
| jsonOf | 34432 | 1 | — | 0480-tools-1.js |
| techApi | 34433 | 23 | — | 0480-tools-1.js |
| openTech | 34456 | 3 | — | 0480-tools-1.js |
| openToolLine | 34460 | 1 | — | 0480-tools-1.js |
| itKindOf | 34465 | 17 | — | 0480-tools-1.js |
| itWork | 34482 | 4 | — | 0480-tools-1.js |
| itPreview | 34487 | 8 | — | 0480-tools-1.js |
| itCommit | 34496 | 13 | — | 0480-tools-1.js |
| updateItBand | 34512 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34528 | 3 | — | 0480-tools-1.js |
| useTool | 34531 | 11 | — | 0480-tools-1.js |
| toolRow | 34542 | 5 | — | 0480-tools-1.js |
| openTools | 34547 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34613 | 2 | — | 0480-tools-1.js |
| PV | 34616 | 23 | — | 0480-tools-1.js |
| PHYS | 34641 | 146 | — | 0480-tools-1.js |
| sigDigits | 34788 | 8 | — | 0480-tools-1.js |
| sigRound | 34800 | 17 | — | 0480-tools-1.js |
| unitShow | 34818 | 1 | — | 0480-tools-1.js |
| supNum | 34819 | 1 | — | 0480-tools-1.js |
| unitDim | 34822 | 8 | — | 0480-tools-1.js |
| closedExpr | 34833 | 1 | — | 0480-tools-1.js |
| physValue | 34834 | 16 | — | 0480-tools-1.js |
| physParse | 34851 | 6 | — | 0480-tools-1.js |
| physAsk | 34870 | 1 | — | 0480-tools-1.js |
| physGate | 34872 | 21 | — | 0480-tools-1.js |
| physSolve | 34893 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34945 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35142 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35143 | 1 | — | 0480-tools-1.js |
| prRng | 35146 | 5 | — | 0480-tools-1.js |
| prGcd | 35151 | 1 | — | 0480-tools-1.js |
| prQ | 35152 | 1 | — | 0480-tools-1.js |
| prQtext | 35153 | 1 | — | 0480-tools-1.js |
| prPoly | 35156 | 9 | — | 0480-tools-1.js |
| prMake | 35166 | 75 | — | 0480-tools-1.js |
| prSteps | 35242 | 1 | — | 0480-tools-1.js |
| prAsk | 35243 | 6 | — | 0480-tools-1.js |
| prAnswer | 35250 | 8 | — | 0480-tools-1.js |
| prParts | 35259 | 7 | — | 0480-tools-1.js |
| prJudge | 35267 | 23 | — | 0480-tools-1.js |
| prHint | 35291 | 11 | — | 0480-tools-1.js |
| prRedo | 35302 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35303 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35304 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35308 | 2 | — | 0480-tools-1.js |
| prIsIT | 35310 | 1 | — | 0480-tools-1.js |
| prSub | 35311 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35312 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35313 | 76 | — | 0480-tools-1.js |
| prAskIT | 35389 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35415 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35427 | 18 | — | 0480-tools-1.js |
| prHintIT | 35446 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35474 | 32 | — | 0480-tools-1.js |
| itGoName | 35622 | 6 | — | 0490-tools-2.js |
| itGo | 35628 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35633 | 23 | — | 0490-tools-2.js |
| openITIndex | 35656 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35670 | 13 | — | 0490-tools-2.js |
| prPrint | 35683 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35693 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35803 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35887 | 1 | — | 0490-tools-2.js |
| cardOf | 35896 | 1 | — | 0490-tools-2.js |
| levelName | 35897 | 1 | — | 0490-tools-2.js |
| openLearn | 35898 | 30 | — | 0490-tools-2.js |
| cardGraph | 35929 | 37 | — | 0490-tools-2.js |
| cardExample | 35970 | 18 | — | 0490-tools-2.js |
| cardSection | 35988 | 1 | — | 0490-tools-2.js |
| symLearned | 36005 | 1 | — | 0490-tools-2.js |
| symDictInto | 36006 | 25 | — | 0490-tools-2.js |
| symExample | 36035 | 7 | — | 0490-tools-2.js |
| symSlider | 36043 | 28 | — | 0490-tools-2.js |
| openSymCard | 36072 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36099 | 33 | — | 0490-tools-2.js |
| openCard | 36133 | 34 | — | 0490-tools-2.js |
| autoArgs | 36168 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36169 | 27 | — | 0490-tools-2.js |
| keyWhere | 36200 | 8 | — | 0490-tools-2.js |
| howShown | 36208 | 1 | — | 0490-tools-2.js |
| howGo | 36209 | 1 | — | 0490-tools-2.js |
| howRow | 36210 | 9 | — | 0490-tools-2.js |
| cardForLine | 36220 | 24 | — | 0490-tools-2.js |
| cardKeys | 36245 | 1 | — | 0490-tools-2.js |
| cardHow | 36250 | 7 | — | 0490-tools-2.js |
| lsE | 36258 | 1 | — | 0490-tools-2.js |
| lsS | 36259 | 1 | — | 0490-tools-2.js |
| ownText | 36261 | 1 | — | 0490-tools-2.js |
| lessonFill | 36272 | 10 | — | 0490-tools-2.js |
| prHow | 36284 | 1 | — | 0490-tools-2.js |
| unitSheet | 36287 | 10 | — | 0490-tools-2.js |
| newestLine | 36300 | 1 | — | 0490-tools-2.js |
| openToolId | 36301 | 1 | — | 0490-tools-2.js |
| open3dTry | 36302 | 7 | — | 0490-tools-2.js |
| needLine | 36309 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36310 | 36 | — | 0490-tools-2.js |
| openAppCard | 36346 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36365 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36370 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36378 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36390 | 8 | — | 0500-lists.js |
| openLists | 36398 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36422 | 2 | — | 0510-result-actions.js |
| copyActs | 36424 | 1 | — | 0510-result-actions.js |
| valueSheet | 36425 | 6 | — | 0510-result-actions.js |
| resultSheet | 36439 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36452 | 7 | — | 0510-result-actions.js |
| keepResult | 36467 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36477 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36653 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36861 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36903 | 1 | — | 0520-settings.js |
| updateChips | 36904 | 12 | — | 0520-settings.js |
| fitBar | 36924 | 6 | — | 0520-settings.js |
| fitEntry | 36949 | 27 | — | 0520-settings.js |
| fieldInSight | 36978 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36988 | 10 | — | 0520-settings.js |
| precisionOther | 36999 | 6 | — | 0520-settings.js |
| cycle | 37005 | 7 | — | 0520-settings.js |
| quickNow | 37016 | 1 | — | 0520-settings.js |
| quickSheet | 37017 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37039 | 6 | — | 0520-settings.js |
| saveSettings | 37050 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37068 | 5 | — | 0530-about.js |
| shareApp | 37074 | 6 | — | 0530-about.js |
| sendFeedback | 37082 | 9 | — | 0530-about.js |
| openAbout | 37091 | 51 | — | 0530-about.js |
| loadLicenses | 37143 | 10 | — | 0530-about.js |
| openLicenses | 37153 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37182 | 1 | — | 0540-pro.js |
| proPrompt | 37188 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37225 | 5 | — | 0540-pro.js |
| openTerms | 37233 | 1 | — | 0540-pro.js |
| cautionLine | 37239 | 4 | — | 0540-pro.js |
| joinSentences | 37244 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37249 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37261 | 1 | — | 0540-pro.js |
| PRO_LINE | 37263 | 24 | — | 0540-pro.js |
| PRO_INFO | 37288 | 32 | — | 0540-pro.js |
| proFeatures | 37324 | 7 | — | 0540-pro.js |
| proIco | 37354 | 6 | — | 0540-pro.js |
| freeFeatures | 37361 | 6 | — | 0540-pro.js |
| openPro | 37367 | 7 | — | 0540-pro.js |
| proStrip | 37378 | 18 | — | 0540-pro.js |
| fillPro | 37396 | 78 | — | 0540-pro.js |
| buyPro | 37474 | 4 | — | 0540-pro.js |
| restorePro | 37478 | 5 | — | 0540-pro.js |
| proChanged | 37484 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37500 | 30 | — | 0550-export.js |
| plainNumber | 37535 | 4 | — | 0550-export.js |
| clearHistImport | 37547 | 4 | histImport | 0550-export.js |
| importHistory | 37551 | 6 | histImport | 0550-export.js |
| csvContext | 37572 | 6 | — | 0550-export.js |
| readContext | 37578 | 13 | — | 0550-export.js |
| mapSnapshot | 37591 | 1 | — | 0550-export.js |
| fitFormOk | 37596 | 1 | — | 0550-export.js |
| histArith | 37597 | 1 | — | 0550-export.js |
| histValueOk | 37598 | 1 | — | 0550-export.js |
| saysExact | 37601 | 1 | — | 0550-export.js |
| keptValueOk | 37602 | 1 | — | 0550-export.js |
| histDec | 37610 | 1 | — | 0550-export.js |
| histKindCell | 37618 | 1 | — | 0550-export.js |
| histValueCell | 37626 | 1 | — | 0550-export.js |
| histSolFits | 37629 | 9 | — | 0550-export.js |
| histValueFits | 37641 | 21 | — | 0550-export.js |
| histToolFromFile | 37666 | 15 | — | 0550-export.js |
| exprForm | 37685 | 1 | — | 0550-export.js |
| histKeyExpr | 37686 | 1 | — | 0550-export.js |
| histFromComma | 37688 | 7 | — | 0550-export.js |
| histFromFile | 37699 | 6 | — | 0550-export.js |
| histExprFromFile | 37708 | 4 | — | 0550-export.js |
| histMinute | 37714 | 1 | — | 0550-export.js |
| histFileSame | 37727 | 23 | — | 0550-export.js |
| histAnswerKey | 37753 | 6 | — | 0550-export.js |
| histSameLine | 37762 | 2 | — | 0550-export.js |
| renumberRead | 37768 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37783 | 6 | — | 0550-export.js |
| parseHistoryFile | 37790 | 94 | — | 0550-export.js |
| histCsvKey | 37909 | 1 | — | 0550-export.js |
| readHistoryFile | 37918 | 85 | histPinned | 0550-export.js |
| historyFileText | 38007 | 1 | — | 0550-export.js |
| exportHistory | 38010 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38034 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38039 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38047 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38057 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38063 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38072 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38090 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38120 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38143 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38155 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38166 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38204 | 7 | — | 0570-back-pause.js |
| resetKeys | 38215 | 5 | — | 0570-back-pause.js |
| resetSheet | 38220 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38245 | 12 | — | 0570-back-pause.js |
| undoReady | 38259 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38263 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38265 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38268 | 7 | — | 0570-back-pause.js |
| resetAll | 38275 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38305 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38314 | 23 | — | 0570-back-pause.js |
| defsOf | 38337 | 1 | — | 0570-back-pause.js |
| namesGone | 38339 | 10 | — | 0570-back-pause.js |
| putBackLater | 38352 | 7 | — | 0570-back-pause.js |
| lostSheet | 38361 | 10 | — | 0570-back-pause.js |
| resetUndo | 38371 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38432 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38441 | 4 | — | 0570-back-pause.js |
| plainObj | 38445 | 1 | — | 0570-back-pause.js |
| keptInner | 38447 | 1 | — | 0570-back-pause.js |
| nameOk | 38449 | 1 | — | 0570-back-pause.js |
| textOk | 38450 | 1 | — | 0570-back-pause.js |
| defVarOk | 38451 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38452 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38455 | 2 | — | 0570-back-pause.js |
| backupValue | 38458 | 57 | — | 0570-back-pause.js |
| backupCheck | 38518 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38567 | 4 | — | 0570-back-pause.js |
| utf8Size | 38592 | 10 | — | 0570-back-pause.js |
| megabytes | 38602 | 1 | — | 0570-back-pause.js |
| groupedInt | 38603 | 1 | — | 0570-back-pause.js |
| backupOver | 38605 | 35 | — | 0570-back-pause.js |
| backupData | 38641 | 24 | — | 0570-back-pause.js |
| backupExport | 38665 | 31 | — | 0570-back-pause.js |
| backupSaved | 38697 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38711 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38729 | 13 | — | 0570-back-pause.js |
| backupArrived | 38743 | 7 | — | 0570-back-pause.js |
| backupSheet | 38751 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38781 | 1 | — | 0570-back-pause.js |
| defineEach | 38783 | 13 | — | 0570-back-pause.js |
| backupApply | 38796 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38847 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38848 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38881 | 3 | — | 0580-boot.js |
| activeSkin | 38884 | 1 | — | 0580-boot.js |
| skinFace | 38886 | 6 | — | 0580-boot.js |
| openSettingAt | 38893 | 8 | — | 0580-boot.js |
| openThemes | 38902 | 5 | — | 0580-boot.js |
| closeSkinTip | 38912 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38913 | 21 | skinTip | 0580-boot.js |
| tellBars | 38937 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38947 | 7 | — | 0580-boot.js |
| addKeyHint | 38955 | 4 | — | 0580-boot.js |
| syncKeyHints | 38959 | 6 | — | 0580-boot.js |
| fitKeyHints | 38967 | 13 | — | 0580-boot.js |
| applyTheme | 38981 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39012 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39037 | 19 | — | 0580-boot.js |
| chooseLanguage | 39059 | 5 | — | 0580-boot.js |
| langAutoLabel | 39065 | 5 | — | 0580-boot.js |
| langAutoNote | 39070 | 1 | — | 0580-boot.js |
| setLanguage | 39071 | 25 | — | 0580-boot.js |
| boot | 39120 | 29 | — | 0580-boot.js |
| startupMark | 39154 | 8 | — | 0580-boot.js |
| startEngine | 39162 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
