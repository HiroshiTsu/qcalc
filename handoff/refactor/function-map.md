# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,200、ページの関数の一番上の関数 1,800、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24735 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32860 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31897 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26155 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5739 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33774 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24479 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27609 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29707 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14804 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36628 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18181 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26824 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23564 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9708 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20870 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34920 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22557 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21642 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18404 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12223 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23356 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31493 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28038 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18968 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34616 | 146 | tools | 0480-tools-1.js |
| revShells | 17660 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17924 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5045 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15508 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12393 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1874 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2869 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1696 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11450 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1881 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2374 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28219 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8823 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2836 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28332 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31769 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1878 | 57 | 2 | keepLine, releaseKept |
| histSel | 1856 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1883 | 8 | 2 | liveCell, liveCellOff |
| page | 2165 | 8 | 2 | setPage, settingsChanged |
| sugData | 13554 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1858 | 5 | 2 | memAdd, memOp |
| backupTip | 38821 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1856 | 4 | 2 | closeNews, showNews |
| fromBand | 1884 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5668 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5668 | 3 | 2 | commit, commitWork |
| skinTip | 38886 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1856 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1883 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1954 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1882 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3592 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5668 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12882 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13554 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37519 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38129 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3592 | 11 | 1 | startEngine |
| ansNos | 1714 | 10 | 1 | setAnsNos |
| PRO | 1256 | 6 | 1 | proChanged |
| dualKeys | 2374 | 6 | 1 | applyDualKeys |
| keysFolded | 2418 | 6 | 1 | foldKeys |
| rpnKeys | 2329 | 5 | 1 | buildKeypad |
| histTouching | 1897 | 4 | 1 | histTouchEnd |
| digitsSeen | 29129 | 4 | 1 | digitsMark |
| histReveal | 1887 | 3 | 1 | revealHistLine |
| pinch | 2014 | 3 | 1 | bindPinch |
| engineName | 37033 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1882 | 2 | 1 | showPreview |
| progEl | 2546 | 2 | 1 | progBand |
| rpnEl | 2746 | 2 | 1 | rpnPaint |
| previewTimer | 3592 | 2 | 1 | exprChanged |
| busyTimer | 5668 | 2 | 1 | commitWork |
| flashTimer | 6032 | 2 | 1 | flashRecorded |
| iRad | 15919 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3556 | 26 | — | 0090-elements-2.js |
| normalizeField | 3582 | 7 | — | 0090-elements-2.js |
| noteField | 3599 | 9 | — | 0090-elements-2.js |
| stepField | 3608 | 13 | — | 0090-elements-2.js |
| syncTyping | 3623 | 1 | — | 0090-elements-2.js |
| exprChanged | 3624 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3645 | 1 | — | 0090-elements-2.js |
| asRead | 3646 | 1 | — | 0090-elements-2.js |
| treeProblem | 3648 | 23 | — | 0090-elements-2.js |
| isOpen | 3672 | 1 | — | 0090-elements-2.js |
| updateMathView | 3676 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3709 | 9 | — | 0090-elements-2.js |
| mathMarks | 3721 | 9 | — | 0090-elements-2.js |
| naturalSource | 3734 | 8 | — | 0090-elements-2.js |
| revealAt | 3742 | 10 | — | 0090-elements-2.js |
| revealIn | 3753 | 5 | — | 0090-elements-2.js |
| inputNotes | 3804 | 72 | — | 0090-elements-2.js |
| withNotes | 3878 | 10 | — | 0090-elements-2.js |
| previewFor | 3890 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3915 | 9 | — | 0090-elements-2.js |
| previewRefs | 3927 | 9 | — | 0090-elements-2.js |
| stopPreview | 3938 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3939 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3978 | 17 | — | 0090-elements-2.js |
| resultOf | 3997 | 1 | — | 0090-elements-2.js |
| shownText | 3998 | 6 | — | 0090-elements-2.js |
| displayResult | 4004 | 7 | — | 0090-elements-2.js |
| typedAgain | 4015 | 5 | — | 0090-elements-2.js |
| copyResultText | 4020 | 5 | — | 0090-elements-2.js |
| latexOf | 4028 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4062 | 20 | — | 0090-elements-2.js |
| ungroupText | 4084 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4090 | 4 | — | 0090-elements-2.js |
| resultText | 4094 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4105 | 40 | — | 0090-elements-2.js |
| supText | 4158 | 1 | — | 0090-elements-2.js |
| topApprox | 4160 | 13 | — | 0090-elements-2.js |
| answerWords | 4176 | 6 | — | 0090-elements-2.js |
| resultLines | 4183 | 7 | — | 0090-elements-2.js |
| hasUnits | 4191 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4199 | 7 | — | 0090-elements-2.js |
| numberNodes | 4209 | 41 | — | 0090-elements-2.js |
| plainInto | 4251 | 14 | — | 0090-elements-2.js |
| groupText | 4271 | 14 | — | 0090-elements-2.js |
| mathWords | 4289 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4353 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4384 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4421 | 7 | — | 0090-elements-2.js |
| showResult | 4428 | 20 | — | 0090-elements-2.js |
| showReply | 4448 | 1 | — | 0090-elements-2.js |
| fitLines | 4451 | 34 | — | 0090-elements-2.js |
| isMathWord | 4488 | 1 | — | 0090-elements-2.js |
| mathResult | 4491 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4702 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4703 | 6 | — | 0090-elements-2.js |
| argName | 4789 | 8 | — | 0090-elements-2.js |
| argNames | 4797 | 1 | — | 0090-elements-2.js |
| kindText | 4798 | 7 | — | 0090-elements-2.js |
| localMessage | 4807 | 16 | — | 0090-elements-2.js |
| sayable | 4831 | 1 | — | 0090-elements-2.js |
| POLE | 4832 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4833 | 1 | — | 0090-elements-2.js |
| typedCall | 4835 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4839 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4850 | 1 | — | 0100-giac-1.js |
| casKind | 4854 | 4 | — | 0100-giac-1.js |
| lateReply | 4858 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4860 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4873 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4874 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4884 | 7 | — | 0100-giac-1.js |
| casHint | 4892 | 13 | — | 0100-giac-1.js |
| casLoad | 4908 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4912 | 9 | — | 0100-giac-1.js |
| casFailText | 4923 | 1 | — | 0100-giac-1.js |
| casPlain | 4930 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4931 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4936 | 6 | — | 0100-giac-1.js |
| casChecks | 4945 | 1 | — | 0100-giac-1.js |
| casSame | 4946 | 1 | — | 0100-giac-1.js |
| casClose | 4946 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4947 | 1 | — | 0100-giac-1.js |
| casCheck | 4947 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4954 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4984 | 21 | — | 0100-giac-1.js |
| casAngled | 5010 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5016 | 16 | — | 0100-giac-1.js |
| casSigned | 5035 | 9 | — | 0100-giac-1.js |
| casTry | 5045 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5193 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5216 | 64 | — | 0100-giac-1.js |
| whyNone | 5281 | 6 | — | 0100-giac-1.js |
| topArgs | 5288 | 10 | — | 0100-giac-1.js |
| orderNote | 5300 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5303 | 1 | — | 0100-giac-1.js |
| engineForm | 5304 | 1 | — | 0100-giac-1.js |
| exactAgain | 5315 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5326 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5364 | 15 | — | 0100-giac-1.js |
| quantityName | 5379 | 1 | — | 0100-giac-1.js |
| dimText | 5381 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5393 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5403 | 11 | — | 0100-giac-1.js |
| targetOf | 5415 | 19 | — | 0100-giac-1.js |
| dimSum | 5435 | 1 | — | 0100-giac-1.js |
| powersOf | 5436 | 1 | — | 0100-giac-1.js |
| sourceOf | 5438 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5457 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5458 | 1 | — | 0100-giac-1.js |
| otherKind | 5459 | 1 | — | 0100-giac-1.js |
| nearKind | 5462 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5518 | 25 | — | 0100-giac-1.js |
| showPreview | 5551 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5563 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5564 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5565 | 39 | — | 0100-giac-1.js |
| inchHint | 5607 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5621 | 1 | — | 0100-giac-1.js |
| symbolNote | 5624 | 21 | — | 0100-giac-1.js |
| inNote | 5646 | 4 | — | 0100-giac-1.js |
| inchNote | 5650 | 10 | — | 0100-giac-1.js |
| cutMessage | 5661 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5683 | 1 | — | 0100-giac-1.js |
| fieldStep | 5684 | 1 | — | 0100-giac-1.js |
| later | 5685 | 1 | — | 0100-giac-1.js |
| waits | 5686 | 1 | — | 0100-giac-1.js |
| commit | 5707 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5726 | 7 | — | 0100-giac-1.js |
| exactCame | 5736 | 3 | — | 0100-giac-1.js |
| commitWork | 5739 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6024 | 1 | — | 0100-giac-1.js |
| keptStale | 6025 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6029 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6033 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6043 | 12 | — | 0100-giac-1.js |
| keepLine | 6055 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6096 | 20 | — | 0100-giac-1.js |
| releaseKept | 6118 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6150 | 1 | — | 0100-giac-1.js |
| keptCut | 6157 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6208 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6233 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6266 | 16 | — | 0100-giac-1.js |
| definitionKept | 6284 | 23 | — | 0100-giac-1.js |
| definitionMade | 6307 | 11 | — | 0100-giac-1.js |
| setInput | 6318 | 12 | — | 0100-giac-1.js |
| hasAns | 6336 | 1 | — | 0110-giac-2.js |
| ansResolved | 6337 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6358 | 7 | — | 0110-giac-2.js |
| announce | 6390 | 7 | — | 0110-giac-2.js |
| formBoxes | 6423 | 1 | — | 0110-giac-2.js |
| cfRow | 6425 | 1 | — | 0110-giac-2.js |
| cfCol | 6426 | 1 | — | 0110-giac-2.js |
| cfOp | 6427 | 1 | — | 0110-giac-2.js |
| cfBig | 6428 | 1 | — | 0110-giac-2.js |
| cfT | 6429 | 1 | — | 0110-giac-2.js |
| cfLbl | 6430 | 1 | — | 0110-giac-2.js |
| textWidth | 6530 | 1 | — | 0110-giac-2.js |
| cfTeX | 6532 | 1 | — | 0110-giac-2.js |
| renderTeX | 6533 | 4 | — | 0110-giac-2.js |
| scanBox | 6541 | 11 | — | 0110-giac-2.js |
| boxText | 6553 | 5 | — | 0110-giac-2.js |
| asUnknown | 6561 | 5 | — | 0110-giac-2.js |
| formUnknown | 6569 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6571 | 9 | — | 0110-giac-2.js |
| formVar | 6581 | 5 | — | 0110-giac-2.js |
| formValue | 6586 | 10 | — | 0110-giac-2.js |
| eqNames | 6597 | 4 | — | 0110-giac-2.js |
| countEq | 6601 | 1 | — | 0110-giac-2.js |
| formProblems | 6603 | 36 | — | 0110-giac-2.js |
| formMissing | 6640 | 9 | — | 0110-giac-2.js |
| openForm | 6650 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6773 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6835 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6859 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6909 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6913 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6948 | 7 | — | 0110-giac-2.js |
| showCellPos | 6955 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6960 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6989 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6999 | 1 | — | 0110-giac-2.js |
| buildEquations | 7000 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7034 | 2 | — | 0110-giac-2.js |
| removeEquation | 7036 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7047 | 6 | — | 0110-giac-2.js |
| eqSide | 7054 | 5 | — | 0110-giac-2.js |
| solveExpr | 7059 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7073 | 4 | — | 0110-giac-2.js |
| closeForm | 7077 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7089 | 4 | — | 0110-giac-2.js |
| focusBox | 7096 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7105 | 11 | — | 0110-giac-2.js |
| formEnter | 7119 | 17 | — | 0110-giac-2.js |
| formChanged | 7136 | 68 | — | 0110-giac-2.js |
| revealResult | 7208 | 14 | — | 0110-giac-2.js |
| formInsert | 7223 | 17 | — | 0110-giac-2.js |
| formCalculate | 7240 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7273 | 8 | — | 0110-giac-2.js |
| formRestore | 7281 | 8 | — | 0110-giac-2.js |
| formRemember | 7290 | 19 | — | 0110-giac-2.js |
| keepDraft | 7312 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7317 | 5 | — | 0110-giac-2.js |
| formStep | 7323 | 14 | — | 0110-giac-2.js |
| formClear | 7337 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7348 | 23 | — | 0110-giac-2.js |
| matrixCells | 7372 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7382 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7395 | 8 | — | 0110-giac-2.js |
| tableIn | 7412 | 18 | — | 0110-giac-2.js |
| splitRow | 7430 | 1 | — | 0110-giac-2.js |
| pasteValue | 7446 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7454 | 10 | — | 0110-giac-2.js |
| pastedValues | 7465 | 7 | — | 0110-giac-2.js |
| pastedCells | 7473 | 8 | — | 0110-giac-2.js |
| pasteText | 7483 | 6 | — | 0110-giac-2.js |
| clipApi | 7492 | 1 | — | 0110-giac-2.js |
| clipShow | 7495 | 4 | — | 0110-giac-2.js |
| clipLook | 7499 | 8 | — | 0110-giac-2.js |
| clipPaste | 7507 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7520 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7589 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7598 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7627 | 27 | — | 0110-giac-2.js |
| parseBlock | 7655 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7669 | 21 | — | 0110-giac-2.js |
| formPaste | 7690 | 28 | — | 0110-giac-2.js |
| splitTop | 7720 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7731 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7774 | 9 | — | 0110-giac-2.js |
| hasX | 7789 | 1 | — | 0110-giac-2.js |
| r6 | 7790 | 1 | — | 0110-giac-2.js |
| eqVars | 7791 | 4 | — | 0110-giac-2.js |
| formGraphable | 7795 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7815 | 12 | — | 0110-giac-2.js |
| around | 7827 | 1 | — | 0110-giac-2.js |
| pairText | 7828 | 1 | — | 0110-giac-2.js |
| formGraph | 7829 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7913 | 11 | — | 0120-giac-3.js |
| plotSystem | 7925 | 15 | — | 0120-giac-3.js |
| matrixRows | 7951 | 15 | — | 0120-giac-3.js |
| graphRoute | 7966 | 39 | — | 0120-giac-3.js |
| graphOf | 8005 | 23 | — | 0120-giac-3.js |
| graphLabel | 8029 | 2 | — | 0120-giac-3.js |
| plottable | 8036 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8045 | 1 | — | 0120-giac-3.js |
| beforeClose | 8047 | 4 | — | 0120-giac-3.js |
| selectBox | 8053 | 17 | — | 0120-giac-3.js |
| firstPart | 8072 | 1 | — | 0120-giac-3.js |
| referenceParts | 8086 | 1 | — | 0120-giac-3.js |
| referenceText | 8087 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8088 | 1 | — | 0120-giac-3.js |
| lineRefs | 8090 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8091 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8118 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8140 | 1 | — | 0120-giac-3.js |
| asValue | 8143 | 1 | — | 0120-giac-3.js |
| refsPut | 8145 | 23 | — | 0120-giac-3.js |
| putAns | 8174 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8185 | 1 | — | 0120-giac-3.js |
| isOwnName | 8196 | 1 | — | 0120-giac-3.js |
| ansApart | 8197 | 1 | — | 0120-giac-3.js |
| ansFixed | 8198 | 12 | — | 0120-giac-3.js |
| ansNot | 8210 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8224 | 1 | — | 0120-giac-3.js |
| hasConstant | 8257 | 4 | — | 0120-giac-3.js |
| rowValue | 8262 | 9 | — | 0120-giac-3.js |
| insertText | 8275 | 1 | — | 0120-giac-3.js |
| wrapValue | 8276 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8279 | 7 | — | 0120-giac-3.js |
| roundHowText | 8287 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8293 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8299 | 1 | — | 0120-giac-3.js |
| sureZeros | 8304 | 5 | — | 0120-giac-3.js |
| farFrom | 8310 | 8 | — | 0120-giac-3.js |
| halfUlp | 8319 | 1 | — | 0120-giac-3.js |
| keptValue | 8327 | 10 | — | 0120-giac-3.js |
| applyUnc | 8339 | 1 | — | 0120-giac-3.js |
| settlePM | 8344 | 1 | — | 0120-giac-3.js |
| settleUnc | 8349 | 23 | — | 0120-giac-3.js |
| pmRight | 8389 | 1 | — | 0120-giac-3.js |
| lossKind | 8390 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8405 | 1 | — | 0120-giac-3.js |
| lossFound | 8409 | 18 | — | 0120-giac-3.js |
| settleLoss | 8429 | 35 | — | 0120-giac-3.js |
| lossPreview | 8466 | 6 | — | 0120-giac-3.js |
| decParts | 8474 | 1 | — | 0120-giac-3.js |
| sigDigits | 8476 | 1 | — | 0120-giac-3.js |
| roundSig | 8478 | 1 | — | 0120-giac-3.js |
| decAgree | 8480 | 1 | — | 0120-giac-3.js |
| curPrecision | 8482 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8486 | 1 | — | 0120-giac-3.js |
| ansBack | 8502 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8520 | 1 | — | 0120-giac-3.js |
| bigGet | 8526 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8529 | 1 | — | 0120-giac-3.js |
| bigTried | 8530 | 1 | — | 0120-giac-3.js |
| hpGet | 8531 | 1 | — | 0120-giac-3.js |
| selUnc | 8535 | 5 | — | 0120-giac-3.js |
| lineUsable | 8541 | 1 | — | 0120-giac-3.js |
| refApprox | 8543 | 7 | — | 0120-giac-3.js |
| refineRefs | 8554 | 36 | — | 0120-giac-3.js |
| askExact | 8600 | 8 | — | 0120-giac-3.js |
| askValue | 8608 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8622 | 23 | — | 0120-giac-3.js |
| knowSure | 8647 | 26 | — | 0120-giac-3.js |
| sureRefs | 8674 | 6 | — | 0120-giac-3.js |
| lineAgain | 8685 | 1 | — | 0120-giac-3.js |
| ungrouped | 8686 | 1 | — | 0120-giac-3.js |
| bigExact | 8687 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8728 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8740 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8746 | 4 | — | 0120-giac-3.js |
| insertResult | 8751 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8790 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8799 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8801 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8807 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8808 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8816 | 1 | — | 0120-giac-3.js |
| renderHistory | 8824 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8863 | 4 | — | 0120-giac-3.js |
| drawOlder | 8867 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8882 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8886 | 12 | — | 0120-giac-3.js |
| historyItem | 8899 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8962 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8988 | 16 | — | 0120-giac-3.js |
| oneItems | 9011 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9012 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9013 | 11 | — | 0120-giac-3.js |
| oneLines | 9024 | 14 | — | 0120-giac-3.js |
| edgeFade | 9040 | 6 | — | 0120-giac-3.js |
| fadeSel | 9050 | 1 | — | 0120-giac-3.js |
| fadesIn | 9051 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9064 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9076 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9107 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9159 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9160 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9168 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9203 | 1 | — | 0120-giac-3.js |
| historyMenu | 9204 | 93 | — | 0120-giac-3.js |
| functionOfX | 9300 | 8 | — | 0120-giac-3.js |
| outerParens | 9309 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9328 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9387 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9397 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9407 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9420 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9425 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9437 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9439 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9452 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9455 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9475 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9481 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9482 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9489 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9519 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9520 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9524 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9542 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9660 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9708 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9899 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9961 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9996 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10017 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11131 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11145 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11148 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11154 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11155 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11172 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11176 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11177 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11189 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11199 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11261 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11301 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11434 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11476 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11483 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11484 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11496 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11497 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11498 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11499 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11505 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11531 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11545 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11552 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11568 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11637 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11679 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11688 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11697 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11706 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11716 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11732 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11740 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11746 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11762 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11767 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11779 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11780 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11782 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11785 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11791 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11804 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11805 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11807 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11814 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11832 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11843 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11848 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11869 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11879 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11889 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11896 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11904 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11905 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11954 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11958 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11968 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12017 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12035 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12036 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12037 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12038 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12041 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12046 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12053 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12056 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12069 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12071 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12082 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12090 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12118 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12120 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12134 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12150 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12184 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12198 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12205 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12206 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12218 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12223 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12385 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12395 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12413 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12422 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12443 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12449 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12470 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12476 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12486 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12501 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12533 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12538 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12577 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12607 | 4 | — | 0150-a-line-of-the.js |
| layers | 12611 | 17 | — | 0150-a-line-of-the.js |
| panel | 12630 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12675 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12750 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12758 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12775 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12826 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12856 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12883 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12888 | 14 | — | 0160-examples.js |
| runStarter | 12902 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12912 | 1 | — | 0160-examples.js |
| useExample | 13054 | 4 | — | 0160-examples.js |
| openExamples | 13058 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13094 | 8 | — | 0170-catalogs.js |
| readCatalog | 13102 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13167 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13175 | 7 | — | 0170-catalogs.js |
| catName | 13223 | 1 | — | 0170-catalogs.js |
| openCatalog | 13393 | 68 | — | 0170-catalogs.js |
| localName | 13466 | 8 | — | 0170-catalogs.js |
| catalogRow | 13474 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13514 | 6 | — | 0170-catalogs.js |
| argSep | 13522 | 1 | — | 0170-catalogs.js |
| syntaxText | 13523 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13534 | 4 | — | 0170-catalogs.js |
| useItem | 13538 | 5 | — | 0170-catalogs.js |
| unitText | 13581 | 5 | — | 0170-catalogs.js |
| loadSugData | 13586 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13593 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13621 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13637 | 15 | — | 0170-catalogs.js |
| unitsIn | 13654 | 14 | — | 0170-catalogs.js |
| unitNote | 13668 | 1 | — | 0170-catalogs.js |
| conversionChips | 13698 | 13 | — | 0170-catalogs.js |
| nameChips | 13713 | 40 | — | 0170-catalogs.js |
| unitCategory | 13754 | 4 | — | 0170-catalogs.js |
| showSuggest | 13758 | 11 | — | 0170-catalogs.js |
| applySuggest | 13770 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13797 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13839 | 62 | — | 0170-catalogs.js |
| argContext | 13907 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13925 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13962 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13994 | 1 | — | 0180-plot.js |
| topParts | 13996 | 12 | — | 0180-plot.js |
| topEquals | 14009 | 9 | — | 0180-plot.js |
| polarText | 14019 | 1 | — | 0180-plot.js |
| lineItems | 14021 | 28 | — | 0180-plot.js |
| equal2dKey | 14053 | 1 | — | 0180-plot.js |
| equal2dFor | 14054 | 9 | — | 0180-plot.js |
| plotItems | 14063 | 7 | — | 0180-plot.js |
| itemDefines | 14073 | 1 | — | 0180-plot.js |
| boxKind | 14088 | 1 | — | 0180-plot.js |
| tRange | 14090 | 1 | — | 0180-plot.js |
| sampleCurve | 14092 | 28 | — | 0180-plot.js |
| marchCells | 14122 | 48 | — | 0180-plot.js |
| gridAxis | 14170 | 1 | — | 0180-plot.js |
| computeImplicit | 14172 | 50 | — | 0180-plot.js |
| implicitWindow | 14223 | 8 | — | 0180-plot.js |
| shownExpr | 14234 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14246 | 1 | — | 0190-sliders.js |
| fkLetters | 14249 | 4 | — | 0190-sliders.js |
| sliderLetters | 14253 | 10 | — | 0190-sliders.js |
| withSliders | 14264 | 4 | — | 0190-sliders.js |
| sliderOf | 14271 | 9 | — | 0190-sliders.js |
| sliderSet | 14280 | 5 | — | 0190-sliders.js |
| sliderValues | 14285 | 5 | — | 0190-sliders.js |
| sliderShown | 14290 | 1 | — | 0190-sliders.js |
| sliderBox | 14293 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14421 | 22 | — | 0190-sliders.js |
| sliderGif | 14445 | 39 | — | 0190-sliders.js |
| frameWithBand | 14485 | 12 | — | 0190-sliders.js |
| closedCurve | 14499 | 6 | — | 0190-sliders.js |
| selfCrossings | 14511 | 35 | — | 0190-sliders.js |
| crossesItself | 14546 | 40 | — | 0190-sliders.js |
| polarCover | 14595 | 42 | — | 0190-sliders.js |
| overlapShare | 14637 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14677 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14708 | 1 | — | 0190-sliders.js |
| curveValue | 14709 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14730 | 23 | — | 0190-sliders.js |
| computeCurves | 14753 | 12 | — | 0190-sliders.js |
| curvesBox | 14766 | 8 | — | 0190-sliders.js |
| drawCurves | 14774 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14794 | 10 | — | 0190-sliders.js |
| openPlot | 14804 | 213 | — | 0190-sliders.js |
| openPlotWith | 15025 | 30 | — | 0190-sliders.js |
| askEngine | 15060 | 4 | — | 0190-sliders.js |
| askNumber | 15069 | 4 | — | 0190-sliders.js |
| askText | 15075 | 1 | — | 0190-sliders.js |
| withoutC | 15079 | 8 | — | 0190-sliders.js |
| applyPending | 15088 | 45 | — | 0190-sliders.js |
| compute | 15133 | 98 | — | 0190-sliders.js |
| autoView | 15231 | 50 | — | 0190-sliders.js |
| ctlRoom | 15282 | 4 | — | 0190-sliders.js |
| withoutRoom | 15287 | 5 | — | 0190-sliders.js |
| gifRoom | 15293 | 5 | — | 0190-sliders.js |
| niceStep | 15298 | 6 | — | 0190-sliders.js |
| fmt | 15305 | 7 | — | 0190-sliders.js |
| gridValues | 15314 | 8 | — | 0190-sliders.js |
| viewOk | 15323 | 4 | — | 0190-sliders.js |
| draw | 15327 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15438 | 27 | — | 0190-sliders.js |
| shortValue | 15467 | 10 | — | 0190-sliders.js |
| zoom | 15477 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15508 | 134 | — | 0190-sliders.js |
| showPoint | 15642 | 22 | — | 0190-sliders.js |
| setItems | 15665 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15697 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15745 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15746 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15751 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15767 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15771 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15772 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15787 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15816 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15830 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15855 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15917 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15922 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15925 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15929 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15941 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15955 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15961 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15970 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15996 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16014 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16038 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16050 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16059 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16062 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16064 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16072 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16092 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16115 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16123 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16125 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16139 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16167 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16173 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16188 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16198 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16218 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16241 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16247 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16254 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16276 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16307 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16313 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16323 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16355 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16375 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16377 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16387 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16405 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16413 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16420 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16437 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16449 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16462 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16464 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16469 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16475 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16476 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16478 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16479 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16486 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16496 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16504 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16556 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16561 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16569 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16584 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16616 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16685 | 65 | — | 0230-area.js |
| syncAreaBox | 16751 | 8 | — | 0230-area.js |
| setAreaOpen | 16761 | 11 | — | 0230-area.js |
| revToggled | 16774 | 11 | — | 0230-area.js |
| revFailed | 16793 | 6 | — | 0230-area.js |
| revLit | 16799 | 1 | — | 0230-area.js |
| revTo3d | 16800 | 25 | — | 0230-area.js |
| revHint | 16827 | 13 | — | 0230-area.js |
| revReady | 16842 | 7 | — | 0230-area.js |
| buildShapes | 16853 | 27 | — | 0230-area.js |
| buildShapes2d | 16880 | 1 | — | 0230-area.js |
| drawShape2d | 16883 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16895 | 23 | — | 0230-area.js |
| areaG | 16918 | 1 | — | 0230-area.js |
| areaTyped | 16922 | 1 | — | 0230-area.js |
| areaPairChanged | 16923 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16995 | 16 | — | 0230-area.js |
| findCrossings | 17015 | 44 | — | 0230-area.js |
| crossingsOver | 17062 | 12 | — | 0230-area.js |
| niceNumber | 17076 | 14 | — | 0230-area.js |
| short | 17090 | 1 | — | 0230-area.js |
| splitRoots | 17092 | 8 | — | 0230-area.js |
| computeArea | 17103 | 12 | — | 0230-area.js |
| areaNotDrawn | 17116 | 10 | — | 0230-area.js |
| areaKey | 17127 | 4 | — | 0230-area.js |
| showAreaMode | 17131 | 7 | — | 0230-area.js |
| setAreaMode | 17138 | 11 | — | 0230-area.js |
| revealArea | 17150 | 9 | — | 0230-area.js |
| computeAreaOnly | 17160 | 95 | — | 0230-area.js |
| seriesY | 17257 | 11 | — | 0230-area.js |
| drawArea | 17268 | 88 | — | 0230-area.js |
| fmtK | 17357 | 5 | — | 0230-area.js |
| revState | 17363 | 4 | — | 0230-area.js |
| revUndoable | 17367 | 12 | — | 0230-area.js |
| revRestore | 17379 | 7 | — | 0230-area.js |
| revOpen | 17387 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17406 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17407 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17409 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17414 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17426 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17429 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17442 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17457 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17506 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17513 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17520 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17531 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17554 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17575 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17589 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17599 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17603 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17658 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17660 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17806 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17833 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17924 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18070 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18102 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18115 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18131 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18132 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18134 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18146 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18159 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18166 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18170 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18181 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18387 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18404 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18570 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18588 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18591 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18615 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18635 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18642 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18667 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18680 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18746 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18859 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18894 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18907 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18937 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18959 | 1 | — | 0260-volume.js |
| shapeTo3d | 18961 | 7 | — | 0260-volume.js |
| buildVolume3d | 18968 | 146 | — | 0260-volume.js |
| volumeAuto | 19116 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19128 | 7 | — | 0260-volume.js |
| drawSphere | 19137 | 26 | — | 0260-volume.js |
| clearVolume | 19164 | 8 | — | 0260-volume.js |
| setVolumeShade | 19174 | 15 | — | 0260-volume.js |
| solidNow | 19197 | 7 | — | 0260-volume.js |
| showSolidValues | 19204 | 17 | — | 0260-volume.js |
| solidRefresh | 19222 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19227 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19234 | 30 | — | 0260-volume.js |
| volumeSetup | 19265 | 10 | — | 0260-volume.js |
| realRegion | 19285 | 10 | — | 0260-volume.js |
| findRealRegion | 19295 | 58 | — | 0260-volume.js |
| signChanges | 19354 | 9 | — | 0260-volume.js |
| polar | 19363 | 1 | — | 0260-volume.js |
| regionExpr | 19366 | 6 | — | 0260-volume.js |
| regionNumeric | 19374 | 10 | — | 0260-volume.js |
| regionDigits | 19385 | 1 | — | 0260-volume.js |
| regionExact | 19391 | 1 | — | 0260-volume.js |
| regionIntegral | 19394 | 8 | — | 0260-volume.js |
| aboutValue | 19403 | 1 | — | 0260-volume.js |
| computeVolume | 19406 | 32 | — | 0260-volume.js |
| encOffer | 19441 | 9 | — | 0260-volume.js |
| computeSurface | 19452 | 71 | — | 0260-volume.js |
| encD | 19546 | 1 | — | 0260-volume.js |
| encGrid | 19548 | 5 | — | 0260-volume.js |
| encParts | 19554 | 22 | — | 0260-volume.js |
| encEdge | 19578 | 14 | — | 0260-volume.js |
| nearSimples | 19593 | 12 | — | 0260-volume.js |
| nearSimple | 19605 | 1 | — | 0260-volume.js |
| shiftSq | 19607 | 1 | — | 0260-volume.js |
| encValues | 19609 | 1 | — | 0260-volume.js |
| encRound | 19611 | 39 | — | 0260-volume.js |
| encRect | 19652 | 33 | — | 0260-volume.js |
| encSum | 19687 | 28 | — | 0260-volume.js |
| encNumeric | 19717 | 6 | — | 0260-volume.js |
| encText | 19724 | 12 | — | 0260-volume.js |
| encExpr | 19738 | 13 | — | 0260-volume.js |
| encIntegral | 19753 | 20 | — | 0260-volume.js |
| encRegion | 19776 | 34 | — | 0260-volume.js |
| computeEnclosed | 19811 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19901 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19902 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19915 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19927 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19948 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19950 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20050 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20123 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20140 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20140 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20142 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20150 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20165 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20173 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20179 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20214 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20224 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20236 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20320 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20326 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20335 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20414 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20416 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20425 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20450 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20481 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20547 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20567 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20580 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20591 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20592 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20598 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20657 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20657 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20660 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20661 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20698 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20712 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20713 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20719 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20743 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20752 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20787 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20794 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20797 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20804 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20822 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20829 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20857 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20864 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20869 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20870 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21060 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21073 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21123 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21131 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21147 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21181 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21199 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21200 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21207 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21213 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21225 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21230 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21245 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21264 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21285 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21335 | 10 | — | 0290-3d-plot-1.js |
| labText | 21346 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21349 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21350 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21361 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21376 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21381 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21400 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21415 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21444 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21446 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21448 | 1 | — | 0290-3d-plot-1.js |
| digits | 21450 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21460 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21464 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21471 | 29 | — | 0290-3d-plot-1.js |
| digText | 21501 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21510 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21512 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21514 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21518 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21530 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21610 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21619 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21635 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21642 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21815 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21842 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21871 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21892 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21904 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21917 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21930 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21988 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21991 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22020 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22098 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22129 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22170 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22215 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22222 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22228 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22237 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22242 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22248 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22249 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22250 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22254 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22255 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22256 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22264 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22316 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22340 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22397 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22427 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22460 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22484 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22491 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22550 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22557 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22768 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22787 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22830 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22833 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22834 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22836 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22840 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22846 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22961 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23010 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23030 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23165 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23178 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23235 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23356 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23521 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23564 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23765 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23786 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23788 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23799 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23818 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23849 | 1 | — | 0310-3d-plot-3.js |
| pp | 23851 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23854 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23861 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23871 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23878 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23916 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23956 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23964 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23971 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24001 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24003 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24010 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24027 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24041 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24116 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24231 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24301 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24330 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24383 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24408 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24467 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24479 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24731 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24735 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25522 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25535 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25556 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25587 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25807 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25808 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25810 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25819 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25820 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25822 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25825 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25826 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25832 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25843 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25844 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25857 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25890 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25904 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25924 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25947 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25971 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25991 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26008 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26013 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26019 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26033 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26034 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26051 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26077 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26091 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26115 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26128 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26155 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26698 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26704 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26708 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26709 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26710 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26716 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26735 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26793 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26797 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26803 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26811 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26824 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27029 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27086 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27089 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27092 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27093 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27094 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27120 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27127 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27139 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27148 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27168 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27191 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27197 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27201 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27220 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27258 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27302 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27336 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27338 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27339 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27345 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27347 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27359 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27372 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27384 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27395 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27414 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27427 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27449 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27456 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27468 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27473 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27518 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27546 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27561 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27609 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27857 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27882 | 14 | — | 0380-user-definitions.js |
| noteNames | 27897 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27916 | 8 | — | 0380-user-definitions.js |
| noArgument | 27925 | 1 | — | 0380-user-definitions.js |
| savedForm | 27927 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27932 | 30 | — | 0380-user-definitions.js |
| renameDef | 27966 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27977 | 5 | — | 0380-user-definitions.js |
| defsNow | 28015 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28021 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28037 | 1 | — | 0380-user-definitions.js |
| openDefs | 28038 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28193 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28201 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28220 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28248 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28258 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28259 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28268 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28279 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28289 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28333 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28354 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28366 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28379 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28392 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28393 | 28 | — | 0400-history-search-selection.js |
| selKey | 28426 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28427 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28451 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28476 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28484 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28513 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28521 | 12 | — | 0400-history-search-selection.js |
| selMore | 28533 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28606 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28611 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28623 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28624 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28640 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28649 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28679 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28693 | 7 | — | 0410-memory-keys.js |
| showMemory | 28700 | 10 | — | 0410-memory-keys.js |
| memOp | 28716 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28735 | 1 | — | 0410-memory-keys.js |
| memRecall | 28744 | 3 | — | 0410-memory-keys.js |
| memAdd | 28749 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28819 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28833 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28850 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28855 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28872 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28882 | 5 | — | 0420-what-is-new.js |
| CARDS | 28889 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28897 | 5 | — | 0420-what-is-new.js |
| closeNews | 28904 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28905 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28949 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28972 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28973 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28976 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28987 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28989 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29018 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29028 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29033 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29042 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29092 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29094 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29110 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29120 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29130 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29138 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29140 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29161 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29183 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29201 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29210 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29227 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29230 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29236 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29245 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29255 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29266 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29291 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29295 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29302 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29323 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29324 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29338 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29344 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29350 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29365 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29469 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29476 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29504 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29510 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29519 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29526 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29533 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29535 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29541 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29546 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29551 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29552 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29553 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29562 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29567 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29578 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29585 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29609 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29612 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29629 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29660 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29667 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29670 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29673 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29677 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29688 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29707 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29929 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29946 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29948 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29956 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29960 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29967 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29976 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29983 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29990 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30013 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30014 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30018 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30030 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30044 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30106 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30139 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30226 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30239 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30276 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30278 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30280 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30283 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30290 | 1 | — | 0440-everyday-calculations.js |
| grown | 30293 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30295 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30374 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30376 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30415 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30425 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30434 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30446 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30463 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30468 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30527 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30537 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30547 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30645 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30719 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30768 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30845 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30889 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30899 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30959 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30966 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30968 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30988 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30989 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30996 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31042 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31057 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31061 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31067 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31073 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31120 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31136 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31138 | 5 | — | 0460-statistics-1.js |
| statNum | 31144 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31159 | 5 | — | 0460-statistics-1.js |
| statVal | 31168 | 4 | — | 0460-statistics-1.js |
| statPlain | 31180 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31191 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31203 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31215 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31228 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31235 | 4 | — | 0460-statistics-1.js |
| statMedian | 31245 | 1 | — | 0460-statistics-1.js |
| statSum | 31249 | 5 | — | 0460-statistics-1.js |
| statOne | 31255 | 17 | — | 0460-statistics-1.js |
| allSame | 31275 | 1 | — | 0460-statistics-1.js |
| statLine | 31278 | 17 | — | 0460-statistics-1.js |
| statR2 | 31297 | 10 | — | 0460-statistics-1.js |
| statModels | 31308 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31425 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31439 | 1 | — | 0460-statistics-1.js |
| notePut | 31440 | 1 | — | 0460-statistics-1.js |
| noteSum | 31441 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31442 | 21 | — | 0460-statistics-1.js |
| slipKey | 31491 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31493 | 155 | — | 0460-statistics-1.js |
| importDecode | 31663 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31681 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31702 | 7 | — | 0460-statistics-1.js |
| importParse | 31710 | 33 | — | 0460-statistics-1.js |
| importFailText | 31743 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31756 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31771 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31847 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31871 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31877 | 2 | — | 0460-statistics-1.js |
| noteWord | 31881 | 1 | — | 0460-statistics-1.js |
| noteUses | 31883 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31897 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32586 | 9 | — | 0470-statistics-2.js |
| DISTS | 32596 | 7 | — | 0470-statistics-2.js |
| distCheck | 32605 | 7 | — | 0470-statistics-2.js |
| distPdf | 32613 | 14 | — | 0470-statistics-2.js |
| distMoments | 32648 | 7 | — | 0470-statistics-2.js |
| distRange | 32655 | 8 | — | 0470-statistics-2.js |
| distExpr | 32669 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32686 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32729 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32757 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32773 | 8 | — | 0470-statistics-2.js |
| tickNum | 32781 | 1 | — | 0470-statistics-2.js |
| binStep | 32785 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32796 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32798 | 1 | — | 0470-statistics-2.js |
| statsNow | 32804 | 1 | — | 0470-statistics-2.js |
| statsWith | 32811 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32823 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32846 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32860 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33611 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33617 | 5 | — | 0470-statistics-2.js |
| unitKind | 33635 | 1 | — | 0470-statistics-2.js |
| convUnits | 33638 | 1 | — | 0470-statistics-2.js |
| unitShort | 33640 | 1 | — | 0470-statistics-2.js |
| unitName | 33642 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33644 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33645 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33647 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33649 | 4 | — | 0470-statistics-2.js |
| plainText | 33659 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33661 | 6 | — | 0470-statistics-2.js |
| currencySign | 33668 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33675 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33677 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33680 | 1 | — | 0470-statistics-2.js |
| unitParts | 33682 | 13 | — | 0470-statistics-2.js |
| unitWords | 33696 | 1 | — | 0470-statistics-2.js |
| unitFind | 33698 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33720 | 33 | — | 0470-statistics-2.js |
| openConverter | 33755 | 5 | — | 0470-statistics-2.js |
| convertPane | 33767 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33774 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34235 | 1 | — | 0480-tools-1.js |
| toolMatches | 34236 | 6 | — | 0480-tools-1.js |
| toolTexts | 34247 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34260 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34269 | 4 | — | 0480-tools-1.js |
| toolMoment | 34278 | 1 | — | 0480-tools-1.js |
| toolCopy | 34279 | 1 | — | 0480-tools-1.js |
| toolKeep | 34280 | 1 | — | 0480-tools-1.js |
| toolMemo | 34282 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34283 | 1 | — | 0480-tools-1.js |
| itApi | 34284 | 8 | — | 0480-tools-1.js |
| loadCAD | 34293 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34299 | 4 | — | 0480-tools-1.js |
| cadApi | 34303 | 12 | — | 0480-tools-1.js |
| openCAD | 34315 | 4 | — | 0480-tools-1.js |
| pickCad | 34321 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34346 | 8 | — | 0480-tools-1.js |
| cadArrived | 34354 | 26 | — | 0480-tools-1.js |
| loadAR | 34381 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34384 | 4 | — | 0480-tools-1.js |
| arApi | 34390 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34397 | 3 | — | 0480-tools-1.js |
| loadTech | 34403 | 4 | — | 0480-tools-1.js |
| jsonOf | 34407 | 1 | — | 0480-tools-1.js |
| techApi | 34408 | 23 | — | 0480-tools-1.js |
| openTech | 34431 | 3 | — | 0480-tools-1.js |
| openToolLine | 34435 | 1 | — | 0480-tools-1.js |
| itKindOf | 34440 | 17 | — | 0480-tools-1.js |
| itWork | 34457 | 4 | — | 0480-tools-1.js |
| itPreview | 34462 | 8 | — | 0480-tools-1.js |
| itCommit | 34471 | 13 | — | 0480-tools-1.js |
| updateItBand | 34487 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34503 | 3 | — | 0480-tools-1.js |
| useTool | 34506 | 11 | — | 0480-tools-1.js |
| toolRow | 34517 | 5 | — | 0480-tools-1.js |
| openTools | 34522 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34588 | 2 | — | 0480-tools-1.js |
| PV | 34591 | 23 | — | 0480-tools-1.js |
| PHYS | 34616 | 146 | — | 0480-tools-1.js |
| sigDigits | 34763 | 8 | — | 0480-tools-1.js |
| sigRound | 34775 | 17 | — | 0480-tools-1.js |
| unitShow | 34793 | 1 | — | 0480-tools-1.js |
| supNum | 34794 | 1 | — | 0480-tools-1.js |
| unitDim | 34797 | 8 | — | 0480-tools-1.js |
| closedExpr | 34808 | 1 | — | 0480-tools-1.js |
| physValue | 34809 | 16 | — | 0480-tools-1.js |
| physParse | 34826 | 6 | — | 0480-tools-1.js |
| physAsk | 34845 | 1 | — | 0480-tools-1.js |
| physGate | 34847 | 21 | — | 0480-tools-1.js |
| physSolve | 34868 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34920 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35117 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35118 | 1 | — | 0480-tools-1.js |
| prRng | 35121 | 5 | — | 0480-tools-1.js |
| prGcd | 35126 | 1 | — | 0480-tools-1.js |
| prQ | 35127 | 1 | — | 0480-tools-1.js |
| prQtext | 35128 | 1 | — | 0480-tools-1.js |
| prPoly | 35131 | 9 | — | 0480-tools-1.js |
| prMake | 35141 | 75 | — | 0480-tools-1.js |
| prSteps | 35217 | 1 | — | 0480-tools-1.js |
| prAsk | 35218 | 6 | — | 0480-tools-1.js |
| prAnswer | 35225 | 8 | — | 0480-tools-1.js |
| prParts | 35234 | 7 | — | 0480-tools-1.js |
| prJudge | 35242 | 23 | — | 0480-tools-1.js |
| prHint | 35266 | 11 | — | 0480-tools-1.js |
| prRedo | 35277 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35278 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35279 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35283 | 2 | — | 0480-tools-1.js |
| prIsIT | 35285 | 1 | — | 0480-tools-1.js |
| prSub | 35286 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35287 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35288 | 76 | — | 0480-tools-1.js |
| prAskIT | 35364 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35390 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35402 | 18 | — | 0480-tools-1.js |
| prHintIT | 35421 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35449 | 32 | — | 0480-tools-1.js |
| itGoName | 35597 | 6 | — | 0490-tools-2.js |
| itGo | 35603 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35608 | 23 | — | 0490-tools-2.js |
| openITIndex | 35631 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35645 | 13 | — | 0490-tools-2.js |
| prPrint | 35658 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35668 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35778 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35862 | 1 | — | 0490-tools-2.js |
| cardOf | 35871 | 1 | — | 0490-tools-2.js |
| levelName | 35872 | 1 | — | 0490-tools-2.js |
| openLearn | 35873 | 30 | — | 0490-tools-2.js |
| cardGraph | 35904 | 37 | — | 0490-tools-2.js |
| cardExample | 35945 | 18 | — | 0490-tools-2.js |
| cardSection | 35963 | 1 | — | 0490-tools-2.js |
| symLearned | 35980 | 1 | — | 0490-tools-2.js |
| symDictInto | 35981 | 25 | — | 0490-tools-2.js |
| symExample | 36010 | 7 | — | 0490-tools-2.js |
| symSlider | 36018 | 28 | — | 0490-tools-2.js |
| openSymCard | 36047 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36074 | 33 | — | 0490-tools-2.js |
| openCard | 36108 | 34 | — | 0490-tools-2.js |
| autoArgs | 36143 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36144 | 27 | — | 0490-tools-2.js |
| keyWhere | 36175 | 8 | — | 0490-tools-2.js |
| howShown | 36183 | 1 | — | 0490-tools-2.js |
| howGo | 36184 | 1 | — | 0490-tools-2.js |
| howRow | 36185 | 9 | — | 0490-tools-2.js |
| cardForLine | 36195 | 24 | — | 0490-tools-2.js |
| cardKeys | 36220 | 1 | — | 0490-tools-2.js |
| cardHow | 36225 | 7 | — | 0490-tools-2.js |
| lsE | 36233 | 1 | — | 0490-tools-2.js |
| lsS | 36234 | 1 | — | 0490-tools-2.js |
| ownText | 36236 | 1 | — | 0490-tools-2.js |
| lessonFill | 36247 | 10 | — | 0490-tools-2.js |
| prHow | 36259 | 1 | — | 0490-tools-2.js |
| unitSheet | 36262 | 10 | — | 0490-tools-2.js |
| newestLine | 36275 | 1 | — | 0490-tools-2.js |
| openToolId | 36276 | 1 | — | 0490-tools-2.js |
| open3dTry | 36277 | 7 | — | 0490-tools-2.js |
| needLine | 36284 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36285 | 36 | — | 0490-tools-2.js |
| openAppCard | 36321 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36340 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36345 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36353 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36365 | 8 | — | 0500-lists.js |
| openLists | 36373 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36397 | 2 | — | 0510-result-actions.js |
| copyActs | 36399 | 1 | — | 0510-result-actions.js |
| valueSheet | 36400 | 6 | — | 0510-result-actions.js |
| resultSheet | 36414 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36427 | 7 | — | 0510-result-actions.js |
| keepResult | 36442 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36452 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36628 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36836 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36878 | 1 | — | 0520-settings.js |
| updateChips | 36879 | 12 | — | 0520-settings.js |
| fitBar | 36899 | 6 | — | 0520-settings.js |
| fitEntry | 36924 | 27 | — | 0520-settings.js |
| fieldInSight | 36953 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36963 | 10 | — | 0520-settings.js |
| precisionOther | 36974 | 6 | — | 0520-settings.js |
| cycle | 36980 | 7 | — | 0520-settings.js |
| quickNow | 36991 | 1 | — | 0520-settings.js |
| quickSheet | 36992 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37014 | 6 | — | 0520-settings.js |
| saveSettings | 37025 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37043 | 5 | — | 0530-about.js |
| shareApp | 37049 | 6 | — | 0530-about.js |
| sendFeedback | 37057 | 9 | — | 0530-about.js |
| openAbout | 37066 | 51 | — | 0530-about.js |
| loadLicenses | 37118 | 10 | — | 0530-about.js |
| openLicenses | 37128 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37157 | 1 | — | 0540-pro.js |
| proPrompt | 37163 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37200 | 5 | — | 0540-pro.js |
| openTerms | 37208 | 1 | — | 0540-pro.js |
| cautionLine | 37214 | 4 | — | 0540-pro.js |
| joinSentences | 37219 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37224 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37236 | 1 | — | 0540-pro.js |
| PRO_LINE | 37238 | 24 | — | 0540-pro.js |
| PRO_INFO | 37263 | 32 | — | 0540-pro.js |
| proFeatures | 37299 | 7 | — | 0540-pro.js |
| proIco | 37329 | 6 | — | 0540-pro.js |
| freeFeatures | 37336 | 6 | — | 0540-pro.js |
| openPro | 37342 | 7 | — | 0540-pro.js |
| proStrip | 37353 | 18 | — | 0540-pro.js |
| fillPro | 37371 | 78 | — | 0540-pro.js |
| buyPro | 37449 | 4 | — | 0540-pro.js |
| restorePro | 37453 | 5 | — | 0540-pro.js |
| proChanged | 37459 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37475 | 30 | — | 0550-export.js |
| plainNumber | 37510 | 4 | — | 0550-export.js |
| clearHistImport | 37522 | 4 | histImport | 0550-export.js |
| importHistory | 37526 | 6 | histImport | 0550-export.js |
| csvContext | 37547 | 6 | — | 0550-export.js |
| readContext | 37553 | 13 | — | 0550-export.js |
| mapSnapshot | 37566 | 1 | — | 0550-export.js |
| fitFormOk | 37571 | 1 | — | 0550-export.js |
| histArith | 37572 | 1 | — | 0550-export.js |
| histValueOk | 37573 | 1 | — | 0550-export.js |
| saysExact | 37576 | 1 | — | 0550-export.js |
| keptValueOk | 37577 | 1 | — | 0550-export.js |
| histDec | 37585 | 1 | — | 0550-export.js |
| histKindCell | 37593 | 1 | — | 0550-export.js |
| histValueCell | 37601 | 1 | — | 0550-export.js |
| histSolFits | 37604 | 9 | — | 0550-export.js |
| histValueFits | 37616 | 21 | — | 0550-export.js |
| histToolFromFile | 37641 | 15 | — | 0550-export.js |
| exprForm | 37660 | 1 | — | 0550-export.js |
| histKeyExpr | 37661 | 1 | — | 0550-export.js |
| histFromComma | 37663 | 7 | — | 0550-export.js |
| histFromFile | 37674 | 6 | — | 0550-export.js |
| histExprFromFile | 37683 | 4 | — | 0550-export.js |
| histMinute | 37689 | 1 | — | 0550-export.js |
| histFileSame | 37702 | 23 | — | 0550-export.js |
| histAnswerKey | 37728 | 6 | — | 0550-export.js |
| histSameLine | 37737 | 2 | — | 0550-export.js |
| renumberRead | 37743 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37758 | 6 | — | 0550-export.js |
| parseHistoryFile | 37765 | 94 | — | 0550-export.js |
| histCsvKey | 37884 | 1 | — | 0550-export.js |
| readHistoryFile | 37893 | 85 | histPinned | 0550-export.js |
| historyFileText | 37982 | 1 | — | 0550-export.js |
| exportHistory | 37985 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38009 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38014 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38022 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38032 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38038 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38047 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38065 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38095 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38118 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38130 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38141 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38179 | 7 | — | 0570-back-pause.js |
| resetKeys | 38190 | 5 | — | 0570-back-pause.js |
| resetSheet | 38195 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38220 | 12 | — | 0570-back-pause.js |
| undoReady | 38234 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38238 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38240 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38243 | 7 | — | 0570-back-pause.js |
| resetAll | 38250 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38280 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38289 | 23 | — | 0570-back-pause.js |
| defsOf | 38312 | 1 | — | 0570-back-pause.js |
| namesGone | 38314 | 10 | — | 0570-back-pause.js |
| putBackLater | 38327 | 7 | — | 0570-back-pause.js |
| lostSheet | 38336 | 10 | — | 0570-back-pause.js |
| resetUndo | 38346 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38407 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38416 | 4 | — | 0570-back-pause.js |
| plainObj | 38420 | 1 | — | 0570-back-pause.js |
| keptInner | 38422 | 1 | — | 0570-back-pause.js |
| nameOk | 38424 | 1 | — | 0570-back-pause.js |
| textOk | 38425 | 1 | — | 0570-back-pause.js |
| defVarOk | 38426 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38427 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38430 | 2 | — | 0570-back-pause.js |
| backupValue | 38433 | 57 | — | 0570-back-pause.js |
| backupCheck | 38493 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38542 | 4 | — | 0570-back-pause.js |
| utf8Size | 38567 | 10 | — | 0570-back-pause.js |
| megabytes | 38577 | 1 | — | 0570-back-pause.js |
| groupedInt | 38578 | 1 | — | 0570-back-pause.js |
| backupOver | 38580 | 35 | — | 0570-back-pause.js |
| backupData | 38616 | 24 | — | 0570-back-pause.js |
| backupExport | 38640 | 31 | — | 0570-back-pause.js |
| backupSaved | 38672 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38686 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38704 | 13 | — | 0570-back-pause.js |
| backupArrived | 38718 | 7 | — | 0570-back-pause.js |
| backupSheet | 38726 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38756 | 1 | — | 0570-back-pause.js |
| defineEach | 38758 | 13 | — | 0570-back-pause.js |
| backupApply | 38771 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38822 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38823 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38856 | 3 | — | 0580-boot.js |
| activeSkin | 38859 | 1 | — | 0580-boot.js |
| skinFace | 38861 | 6 | — | 0580-boot.js |
| openSettingAt | 38868 | 8 | — | 0580-boot.js |
| openThemes | 38877 | 5 | — | 0580-boot.js |
| closeSkinTip | 38887 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38888 | 21 | skinTip | 0580-boot.js |
| tellBars | 38912 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38922 | 7 | — | 0580-boot.js |
| addKeyHint | 38930 | 4 | — | 0580-boot.js |
| syncKeyHints | 38934 | 6 | — | 0580-boot.js |
| fitKeyHints | 38942 | 13 | — | 0580-boot.js |
| applyTheme | 38956 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38987 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39012 | 19 | — | 0580-boot.js |
| chooseLanguage | 39034 | 5 | — | 0580-boot.js |
| langAutoLabel | 39040 | 5 | — | 0580-boot.js |
| langAutoNote | 39045 | 1 | — | 0580-boot.js |
| setLanguage | 39046 | 25 | — | 0580-boot.js |
| boot | 39095 | 29 | — | 0580-boot.js |
| startupMark | 39129 | 8 | — | 0580-boot.js |
| startEngine | 39137 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
